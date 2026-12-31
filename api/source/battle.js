import { STATISTICS } from "./heroes.js";

// Luck changes the strength of a card up to 15 %, so the best deck does not always win.
const MIN_LUCK = 0.85;
const LUCK_RANGE = 0.3;

function scoreCard(card, random) {
  const strength = STATISTICS.reduce((sum, statistic) => sum + card[statistic], 0);
  return Math.round(strength * (MIN_LUCK + random() * LUCK_RANGE));
}

function sortByAverage(cards) {
  return [...cards].sort((first, second) => second.average - first.average);
}

function playRound(playerCard, rivalCard, random) {
  const playerScore = scoreCard(playerCard, random);
  const rivalScore = scoreCard(rivalCard, random);
  return {
    player: { heroId: playerCard.heroId, score: playerScore },
    rival: { heroId: rivalCard.id, score: rivalScore },
    winner: playerScore >= rivalScore ? "player" : "rival",
  };
}

/** Plays a match: the best card of one deck against the best of the other, and so on. */
export function playBattle(playerDeck, rivalDeck, random = Math.random) {
  const rivals = sortByAverage(rivalDeck);
  const rounds = sortByAverage(playerDeck).map((card, index) => playRound(card, rivals[index], random));
  const playerWins = rounds.filter(({ winner }) => winner === "player").length;
  const rivalWins = rounds.length - playerWins;
  return { result: playerWins > rivalWins ? "win" : "loss", playerWins, rivalWins, rounds };
}
