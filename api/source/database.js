import { PrismaClient } from "@prisma/client";

export const database = new PrismaClient();

// SQLite writes one thing at a time: the transactions wait here for their turn.
let lastTransaction = Promise.resolve();

export function runTransaction(work) {
  const transaction = lastTransaction.then(() => database.$transaction(work));
  lastTransaction = transaction.catch(() => {}); // The next one runs even if this one fails.
  return transaction;
}
