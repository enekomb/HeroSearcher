import express from "express";
import { buyPack, listCards, listMatches, playMatch, saveDeck, sellCard } from "../game.js";
import { RequestError, asyncRoute } from "../http.js";

const LISTED_MATCHES = 30;
const MAX_CARD_IDS = 100;

function readCardIds({ cardIds }) {
  const isList = Array.isArray(cardIds) && cardIds.length <= MAX_CARD_IDS;
  if (!isList || !cardIds.every(Number.isInteger)) throw new RequestError(400, "badRequest");
  return [...new Set(cardIds)];
}

export const gameRouter = express.Router();

gameRouter.get(
  "/cards",
  asyncRoute(async ({ user }, response) => {
    response.json(await listCards(user.id));
  }),
);

gameRouter.post(
  "/cards/buy",
  asyncRoute(async ({ user }, response) => {
    response.status(201).json(await buyPack(user.id));
  }),
);

gameRouter.post(
  "/cards/:id/sell",
  asyncRoute(async ({ params, user }, response) => {
    const cardId = Number(params.id);
    if (!Number.isInteger(cardId)) throw new RequestError(404, "notYourCard");
    response.json(await sellCard(user.id, cardId));
  }),
);

gameRouter.put(
  "/deck",
  asyncRoute(async ({ body, user }, response) => {
    await saveDeck(user.id, readCardIds(body));
    response.json(await listCards(user.id));
  }),
);

gameRouter.post(
  "/matches",
  asyncRoute(async ({ user }, response) => {
    response.status(201).json(await playMatch(user.id));
  }),
);

gameRouter.get(
  "/matches",
  asyncRoute(async ({ user }, response) => {
    response.json(await listMatches(user.id, LISTED_MATCHES));
  }),
);
