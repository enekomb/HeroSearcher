import express from "express";
import { shuffle } from "../game.js";
import { HEROES, searchHeroes } from "../heroes.js";

const FEATURED_HEROES = 6;
const MIN_SEARCH_LENGTH = 2;
const MAX_SEARCH_LENGTH = 60;

export const heroRouter = express.Router();

heroRouter.get("/search", ({ query }, response) => {
  const name = String(query.name ?? "")
    .trim()
    .slice(0, MAX_SEARCH_LENGTH);
  response.json(name.length < MIN_SEARCH_LENGTH ? [] : searchHeroes(name));
});

heroRouter.get("/random", (_request, response) => {
  response.json(shuffle(HEROES).slice(0, FEATURED_HEROES));
});
