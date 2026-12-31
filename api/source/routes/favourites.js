import express from "express";
import { database } from "../database.js";
import { addHero, findHero } from "../heroes.js";
import { RequestError, asyncRoute } from "../http.js";

export const favouriteRouter = express.Router();

favouriteRouter.get(
  "/",
  asyncRoute(async ({ user }, response) => {
    const favourites = await database.favourite.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
    });
    response.json(favourites.map(addHero));
  }),
);

/** The browser only says which hero it is: the rest of the data comes from the catalogue. */
favouriteRouter.post(
  "/",
  asyncRoute(async ({ body, user }, response) => {
    const heroId = Number(body.heroId);
    if (!Number.isInteger(heroId) || heroId < 1) throw new RequestError(400, "badRequest");
    if (!findHero(heroId)) throw new RequestError(404, "unknownHero");
    const favourite = await database.favourite.upsert({
      where: { userId_heroId: { userId: user.id, heroId } },
      update: {},
      create: { userId: user.id, heroId },
    });
    response.status(201).json(addHero(favourite));
  }),
);

favouriteRouter.delete(
  "/:id",
  asyncRoute(async ({ params, user }, response) => {
    const id = Number(params.id);
    if (Number.isInteger(id)) await database.favourite.deleteMany({ where: { id, userId: user.id } });
    response.sendStatus(204);
  }),
);
