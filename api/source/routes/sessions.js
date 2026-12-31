import express from "express";
import { checkPassword, createGuest, createSession, registerPlayer } from "../accounts.js";
import { asyncRoute } from "../http.js";

function readCredentials({ nickname, password }) {
  return [String(nickname ?? "").trim(), String(password ?? "")];
}

export function createSessionRouter(sessionSecret) {
  const router = express.Router();

  function openSession(findPlayer) {
    return asyncRoute(async ({ body }, response) => {
      const player = await findPlayer(...readCredentials(body));
      response.status(201).json(createSession(player, sessionSecret));
    });
  }

  router.post("/register", openSession(registerPlayer));
  router.post("/login", openSession(checkPassword));
  router.post("/guest", openSession(createGuest));
  return router;
}
