// Rules of the game: the cards, the coins and the matches.
import { playBattle } from "./battle.js";
import { database, runTransaction } from "./database.js";
import { HEROES, addHero } from "./heroes.js";
import { RequestError } from "./http.js";

export const STARTING_COINS = 200;
export const DECK_SIZE = 5;
const PACK_PRICE = 120;
const WIN_PRIZE = 100;
const LOSS_PENALTY = 50;
const COINS_PER_AVERAGE_POINT = 1.5;
// How far the average of the rivals can be. It grows until there are enough of them.
const RIVAL_DISTANCES = [10, 20, 35, 60, 100];

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

export function shuffle(list) {
  return list
    .map((item) => ({ item, position: Math.random() }))
    .sort((first, second) => first.position - second.position)
    .map(({ item }) => item);
}

/** A card as the player sees it: with its hero and what it is worth. */
function describeCard(card) {
  const hero = addHero(card);
  return { ...hero, sellingPrice: Math.round(hero.average * COINS_PER_AVERAGE_POINT) };
}

function sortByAverage(cards) {
  return cards.sort((first, second) => second.average - first.average);
}

/** Gives random heroes to a player as cards. */
export async function dealCards(transaction, userId, count, { inDeck = false } = {}) {
  const cards = Array.from({ length: count }, () => ({ userId, heroId: pickRandom(HEROES).id, inDeck }));
  await transaction.card.createMany({ data: cards });
}

export async function listCards(userId) {
  const cards = await database.card.findMany({ where: { userId } });
  return sortByAverage(cards.map(describeCard));
}

/** The coins are checked and paid in one step, so the same ones cannot be spent twice. */
export function buyPack(userId) {
  return runTransaction(async (transaction) => {
    const payment = await transaction.user.updateMany({
      where: { id: userId, coins: { gte: PACK_PRICE } },
      data: { coins: { decrement: PACK_PRICE } },
    });
    if (payment.count === 0) throw new RequestError(409, "notEnoughCoins", { price: PACK_PRICE });
    await dealCards(transaction, userId, 1);
    const card = await transaction.card.findFirst({ where: { userId }, orderBy: { id: "desc" } });
    const { coins } = await transaction.user.findUnique({ where: { id: userId } });
    return { card: describeCard(card), coins };
  });
}

/** If a card is sold twice at the same time, only one of the sales finds it. */
export function sellCard(userId, cardId) {
  return runTransaction(async (transaction) => {
    const card = await transaction.card.findFirst({ where: { id: cardId, userId } });
    if (!card) throw new RequestError(404, "notYourCard");
    if (card.inDeck) throw new RequestError(409, "cardInDeck");
    if ((await transaction.card.count({ where: { userId } })) <= DECK_SIZE) {
      throw new RequestError(409, "tooFewCards", { size: DECK_SIZE });
    }
    await transaction.card.delete({ where: { id: cardId } });
    const { sellingPrice } = describeCard(card);
    const user = await transaction.user.update({
      where: { id: userId },
      data: { coins: { increment: sellingPrice } },
    });
    return { coins: user.coins, price: sellingPrice };
  });
}

/** Chooses the cards that the player fights with. The deck can be incomplete until a match starts. */
export async function saveDeck(userId, cardIds) {
  if (cardIds.length > DECK_SIZE) throw new RequestError(409, "deckFull", { size: DECK_SIZE });
  await runTransaction(async (transaction) => {
    await transaction.card.updateMany({ where: { userId }, data: { inDeck: false } });
    const chosenCards = await transaction.card.updateMany({
      where: { userId, id: { in: cardIds } },
      data: { inDeck: true },
    });
    if (chosenCards.count !== cardIds.length) throw new RequestError(404, "notYourCard");
  });
}

function pickRivals(deck) {
  const average = deck.reduce((sum, card) => sum + card.average, 0) / deck.length;
  const findSimilar = (distance) => HEROES.filter((hero) => Math.abs(hero.average - average) <= distance);
  const similarHeroes = RIVAL_DISTANCES.map(findSimilar).find((heroes) => heroes.length >= DECK_SIZE);
  return shuffle(similarHeroes).slice(0, DECK_SIZE);
}

function saveMatch(userId, battle) {
  const prize = battle.result === "win" ? WIN_PRIZE : -LOSS_PENALTY;
  return runTransaction(async (transaction) => {
    const { coins: coinsBefore } = await transaction.user.findUnique({ where: { id: userId } });
    const coinsAfter = Math.max(0, coinsBefore + prize);
    await transaction.user.update({ where: { id: userId }, data: { coins: coinsAfter } });
    return transaction.match.create({
      data: {
        ...battle,
        rounds: JSON.stringify(battle.rounds),
        userId,
        coinChange: coinsAfter - coinsBefore,
        coinsAfter,
      },
    });
  });
}

function readRound({ player, rival, winner }) {
  return { player: addHero(player), rival: addHero(rival), winner };
}

function readMatch({ userId, rounds, ...match }) {
  return { ...match, rounds: JSON.parse(rounds).map(readRound) };
}

export async function playMatch(userId) {
  const cards = await database.card.findMany({ where: { userId, inDeck: true } });
  const deck = cards.map(describeCard);
  if (deck.length !== DECK_SIZE) throw new RequestError(409, "incompleteDeck", { size: DECK_SIZE });
  return readMatch(await saveMatch(userId, playBattle(deck, pickRivals(deck))));
}

export async function listMatches(userId, limit) {
  const matches = await database.match.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: limit,
  });
  return matches.map(readMatch);
}
