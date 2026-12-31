import express from "express";
import helmet from "helmet";
import { describeUser, requirePlayer } from "./accounts.js";
import { HEROES } from "./heroes.js";
import { rejectUnknownRoute, sendError } from "./http.js";
import { favouriteRouter } from "./routes/favourites.js";
import { gameRouter } from "./routes/game.js";
import { heroRouter } from "./routes/heroes.js";
import { createSessionRouter } from "./routes/sessions.js";

export function createApp(sessionSecret) {
  const app = express();
  app.use(helmet());
  app.use(express.json({ limit: "20kb" }));

  app.get("/api/health", (_request, response) => {
    response.json({ status: "ok", heroes: HEROES.length });
  });
  app.use("/api/auth", createSessionRouter(sessionSecret));

  app.use("/api", requirePlayer(sessionSecret));
  app.get("/api/me", ({ user }, response) => response.json(describeUser(user)));
  app.use("/api/heroes", heroRouter);
  app.use("/api/favourites", favouriteRouter);
  app.use("/api", gameRouter);

  app.use(rejectUnknownRoute);
  app.use(sendError);
  return app;
}
