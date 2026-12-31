import { randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { database, runTransaction } from "./database.js";
import { DECK_SIZE, STARTING_COINS, dealCards } from "./game.js";
import { RequestError } from "./http.js";

const NICKNAME_PATTERN = /^[a-zA-Z0-9_-]{3,20}$/;
const DEFAULT_GUEST_NICKNAME = "Guest";
const SESSION_DAYS = 7;
const DAY = 24 * 60 * 60 * 1000;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_BYTES = 72; // bcrypt ignores the rest
const HASH_ROUNDS = 10;
// Compared when the player does not exist, so that the answer takes the same time.
const UNUSED_HASH = bcrypt.hashSync(randomBytes(12).toString("hex"), HASH_ROUNDS);

export function describeUser({ id, nickname, isGuest, coins }) {
  return { id, nickname, isGuest, coins };
}

export function createSession(user, sessionSecret) {
  const token = jwt.sign({ userId: user.id }, sessionSecret, { expiresIn: `${SESSION_DAYS}d` });
  return { token, user: describeUser(user) };
}

/** A player always starts with a full deck: both things are saved or neither is. */
function createPlayer(player) {
  return runTransaction(async (transaction) => {
    const user = await transaction.user.create({ data: { ...player, coins: STARTING_COINS } });
    await dealCards(transaction, user.id, DECK_SIZE, { inDeck: true });
    return user;
  });
}

export async function registerPlayer(nickname, password) {
  if (!NICKNAME_PATTERN.test(nickname)) throw new RequestError(400, "invalidNickname");
  if (password.length < MIN_PASSWORD_LENGTH) {
    throw new RequestError(400, "shortPassword", { min: MIN_PASSWORD_LENGTH });
  }
  if (Buffer.byteLength(password) > MAX_PASSWORD_BYTES) throw new RequestError(400, "longPassword");
  if (await database.user.findUnique({ where: { nickname } })) {
    throw new RequestError(409, "nicknameTaken");
  }
  return createPlayer({ nickname, passwordHash: await bcrypt.hash(password, HASH_ROUNDS) });
}

export async function checkPassword(nickname, password) {
  const user = await database.user.findUnique({ where: { nickname } });
  const isCorrect = await bcrypt.compare(password, user?.passwordHash ?? UNUSED_HASH);
  if (!user?.passwordHash || !isCorrect) throw new RequestError(401, "wrongPassword");
  return user;
}

/** Nobody can go back to the account of a guest once the session expires, so it is deleted. */
export async function deleteExpiredGuests() {
  const oldestSession = new Date(Date.now() - SESSION_DAYS * DAY);
  await database.user.deleteMany({ where: { isGuest: true, createdAt: { lt: oldestSession } } });
}

export async function createGuest(chosenNickname) {
  await deleteExpiredGuests();
  const base = NICKNAME_PATTERN.test(chosenNickname) ? chosenNickname : DEFAULT_GUEST_NICKNAME;
  return createPlayer({ nickname: `${base}-${randomBytes(3).toString("hex")}`, isGuest: true });
}

/** Lets through only requests with a session and notes who the player is. */
export function requirePlayer(sessionSecret) {
  return async (request, _response, next) => {
    const token = String(request.headers.authorization ?? "").replace(/^Bearer /, "");
    try {
      const { userId } = jwt.verify(token, sessionSecret);
      request.user = await database.user.findUnique({ where: { id: String(userId) } });
      next(request.user ? undefined : new RequestError(401, "sessionExpired"));
    } catch (error) {
      const isWrongToken = error instanceof jwt.JsonWebTokenError;
      next(isWrongToken ? new RequestError(401, "sessionExpired") : error);
    }
  };
}
