// Rules of the game that the screens need. The server has the last word on all of them.
export const DECK_SIZE = 5;
export const PACK_PRICE = 120;
export const STATISTICS = ["intelligence", "strength", "speed", "durability", "power", "combat"];

/** What counts in battle. */
export function calculateTotalPower(hero) {
  return STATISTICS.reduce((sum, statistic) => sum + hero[statistic], 0);
}

/** "+100" or "−50". */
export function formatCoinChange(coinChange) {
  return coinChange < 0 ? `−${Math.abs(coinChange)}` : `+${coinChange}`;
}
