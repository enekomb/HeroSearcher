import { deleteExpiredGuests } from "./accounts.js";
import { createApp } from "./app.js";
import { database } from "./database.js";

const { JWT_SECRET, HOST = "127.0.0.1", PORT = "3001" } = process.env;

if (!JWT_SECRET) {
  console.error("JWT_SECRET is missing: the server does not start without a key for the sessions.");
  process.exit(1);
}

await deleteExpiredGuests();
const server = createApp(JWT_SECRET).listen(Number(PORT), HOST, () => {
  console.log(`HeroSearcher API listening on http://${HOST}:${PORT}`);
});

process.on("SIGTERM", () => server.close(() => database.$disconnect()));
