// Tests of the API with a temporary database. Run them with: npm test
import assert from "node:assert";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, before, test } from "node:test";

const apiFolder = path.join(import.meta.dirname, "..");
const temporaryFolder = fs.mkdtempSync(path.join(os.tmpdir(), "herosearcher-"));
process.env.DATABASE_URL = `file:${path.join(temporaryFolder, "test.db")}`;

const PASSWORD = "a-long-password";
const DAY = 24 * 60 * 60 * 1000;
let database;
let server;

async function send(method, route, token, body) {
  const response = await fetch(`http://127.0.0.1:${server.address().port}/api${route}`, {
    method,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: body && JSON.stringify(body),
  });
  const isJson = response.headers.get("Content-Type")?.includes("json");
  return { status: response.status, data: isJson ? await response.json() : null };
}

async function createGuest(coins = 200) {
  const { data } = await send("POST", "/auth/guest", null, {});
  await database.user.update({ where: { id: data.user.id }, data: { coins } });
  return { token: data.token, id: data.user.id };
}

async function readCoins(id) {
  return (await database.user.findUnique({ where: { id } })).coins;
}

before(async () => {
  execFileSync("node_modules/.bin/prisma", ["db", "push", "--skip-generate"], {
    cwd: apiFolder,
    stdio: "ignore",
  });
  ({ database } = await import("../source/database.js"));
  const { createApp } = await import("../source/app.js");
  await new Promise((resolve) => {
    server = createApp("only-for-tests").listen(0, "127.0.0.1", resolve);
  });
});

after(async () => {
  server.close();
  await database.$disconnect();
  fs.rmSync(temporaryFolder, { recursive: true, force: true });
});

test("accounts need a long password and signing in does not tell who exists", async () => {
  const register = (nickname, password) => send("POST", "/auth/register", null, { nickname, password });
  assert.equal((await register("eneko", "short")).data.code, "shortPassword");
  assert.equal((await register("a b", PASSWORD)).data.code, "invalidNickname");
  assert.equal((await register("eneko", PASSWORD)).status, 201);
  assert.equal((await register("eneko", PASSWORD)).data.code, "nicknameTaken");
  const wrongPassword = await send("POST", "/auth/login", null, { nickname: "eneko", password: "wrong" });
  const unknownPlayer = await send("POST", "/auth/login", null, { nickname: "nobody", password: "wrong" });
  assert.deepEqual(wrongPassword, unknownPlayer);
  assert.equal(wrongPassword.data.code, "wrongPassword");
});

test("without a session only signing in is possible", async () => {
  for (const route of [
    "/me",
    "/cards",
    "/matches",
    "/favourites",
    "/heroes/random",
    "/heroes/search?name=thor",
  ]) {
    assert.equal((await send("GET", route, "false")).data.code, "sessionExpired");
  }
});

test("the catalogue is complete: three names and six statistics for each hero", async () => {
  const { HEROES, STATISTICS } = await import("../source/heroes.js");
  assert.equal(new Set(HEROES.map(({ id }) => id)).size, HEROES.length);
  for (const { name, average, ...hero } of HEROES) {
    assert.deepEqual(Object.keys(name), ["es", "eu", "en"]);
    assert.ok(Object.values(name).every((version) => version.trim() === version && version !== ""));
    const values = STATISTICS.map((statistic) => hero[statistic]);
    assert.ok([...values, average].every((value) => Number.isInteger(value) && value > 0 && value <= 100));
  }
});

test("the search works in the three languages and without accents", async () => {
  const { token } = await createGuest();
  const search = async (text) =>
    (await send("GET", `/heroes/search?name=${encodeURIComponent(text)}`, token)).data.map(
      ({ name }) => name.en,
    );
  assert.deepEqual(await search("aquiles"), ["Achilles"]);
  assert.deepEqual(await search("Akiles"), ["Achilles"]);
  assert.deepEqual(await search("ACHILLES"), ["Achilles"]);
  assert.deepEqual(await search(" cu chulainn "), ["Cú Chulainn"]);
  assert.deepEqual(await search("batman"), []);
  assert.deepEqual(await search("a"), []);
});

test("a wrong body is rejected", async () => {
  const { token } = await createGuest();
  assert.equal((await send("PUT", "/deck", token, { cardIds: ["x"] })).data.code, "badRequest");
});

test("ten purchases at once with coins for one: only one is made", async () => {
  const { token, id } = await createGuest(150);
  const purchases = await Promise.all(Array.from({ length: 10 }, () => send("POST", "/cards/buy", token)));
  assert.equal(purchases.filter(({ status }) => status === 201).length, 1);
  assert.equal(purchases.filter(({ data }) => data.code === "notEnoughCoins").length, 9);
  assert.equal(await readCoins(id), 30);
  assert.equal(await database.card.count({ where: { userId: id } }), 6);
});

test("a card is paid only once, and neither the deck nor the last cards can be sold", async () => {
  const { token, id } = await createGuest(500);
  const { data: deck } = await send("GET", "/cards", token);
  assert.equal((await send("POST", `/cards/${deck[0].id}/sell`, token)).data.code, "cardInDeck");
  await send("PUT", "/deck", token, { cardIds: [] });
  assert.equal((await send("POST", `/cards/${deck[0].id}/sell`, token)).data.code, "tooFewCards");
  assert.equal((await send("POST", "/matches", token)).data.code, "incompleteDeck");

  const { data: purchase } = await send("POST", "/cards/buy", token);
  await send("POST", "/cards/buy", token);
  const sales = await Promise.all(
    [1, 2, 3].map(() => send("POST", `/cards/${purchase.card.id}/sell`, token)),
  );
  assert.deepEqual(sales.map(({ status }) => status).sort(), [200, 404, 404]);
  assert.equal(await readCoins(id), 500 - 240 + purchase.card.sellingPrice);
});

test("a deck has at most five cards, all of the player", async () => {
  const { token } = await createGuest();
  const { token: otherToken } = await createGuest();
  const { data: cards } = await send("GET", "/cards", token);
  const { data: otherCards } = await send("GET", "/cards", otherToken);
  assert.equal((await send("PUT", "/deck", token, { cardIds: [otherCards[0].id] })).data.code, "notYourCard");
  assert.equal((await send("GET", "/cards", token)).data.filter((card) => card.inDeck).length, 5);
  const tooManyCards = [...cards, otherCards[0]].map((card) => card.id);
  assert.equal((await send("PUT", "/deck", token, { cardIds: tooManyCards })).data.code, "deckFull");
});

test("the history shows what the coins really change", async () => {
  const { token, id } = await createGuest(10);
  for (let match = 0; match < 8; match++) assert.equal((await send("POST", "/matches", token)).status, 201);
  const { data: matches } = await send("GET", "/matches", token);
  let coins = 10;
  for (const match of matches.reverse()) {
    assert.equal(match.coinsAfter, match.result === "win" ? coins + 100 : Math.max(0, coins - 50));
    assert.equal(match.coinChange, match.coinsAfter - coins);
    assert.equal(match.rounds.length, 5);
    assert.ok(match.rounds.every(({ player, rival }) => player.name.en && rival.name.en && rival.score > 0));
    coins = match.coinsAfter;
  }
  assert.equal(await readCoins(id), coins);
});

test("a favourite takes everything from the catalogue, not from the browser", async () => {
  const { token } = await createGuest();
  const [first, second] = (await send("GET", "/heroes/random", token)).data;
  const invented = { heroId: first.id, name: "<script>", strength: 999 };
  const { data: favourite } = await send("POST", "/favourites", token, invented);
  assert.deepEqual(favourite.name, first.name);
  assert.equal(favourite.strength, first.strength);
  assert.equal((await send("POST", "/favourites", token, { heroId: second.id })).status, 201);
  assert.equal((await send("POST", "/favourites", token, { heroId: second.id })).status, 201);
  const { data: favourites } = await send("GET", "/favourites", token);
  assert.equal(favourites.length, 2);
  assert.equal((await send("DELETE", `/favourites/${favourites[0].id}`, token)).status, 204);
  assert.equal((await send("GET", "/favourites", token)).data.length, 1);
  assert.equal((await send("POST", "/favourites", token, { heroId: "x" })).status, 400);
  assert.equal((await send("POST", "/favourites", token, { heroId: 1 })).data.code, "unknownHero");
});

test("old guests are deleted with their cards", async () => {
  const { token, id } = await createGuest();
  await database.user.update({ where: { id }, data: { createdAt: new Date(Date.now() - 8 * DAY) } });
  await createGuest();
  assert.equal(await database.card.count({ where: { userId: id } }), 0);
  assert.equal((await send("GET", "/me", token)).status, 401);
});
