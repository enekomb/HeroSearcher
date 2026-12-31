import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import Coins from "../components/Coins";
import HeroCard from "../components/HeroCard";
import HeroGrid from "../components/HeroGrid";
import { DECK_SIZE, formatCoinChange } from "../game";
import { TEXTS, describeError } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";
import { useSession } from "../session";
import useLoadedData from "../useLoadedData";
import "./PlayPage.css";

const TIME_BETWEEN_ROUNDS = 650;

function DeckPreview({ deck }) {
  const translate = useTranslate();
  return (
    <section aria-labelledby="deck-title">
      <h2 id="deck-title">{translate(TEXTS.play.yourDeck)}</h2>
      {deck.length < DECK_SIZE && (
        <p>{translate(TEXTS.play.incompleteDeck, { size: DECK_SIZE, count: deck.length })}</p>
      )}
      <HeroGrid heroes={deck} renderHero={(card) => <HeroCard hero={card} isInDeck />} />
    </section>
  );
}

function RoundCard({ card, isWinner, isRevealed }) {
  if (!isRevealed) return <HeroCard hero={card} />;
  return <HeroCard hero={card} score={card.score} outcome={isWinner ? "winner" : "loser"} />;
}

function Round({ round, number, isRevealed }) {
  const translate = useTranslate();
  return (
    <li className={isRevealed ? "revealed" : ""}>
      <h3>{translate(TEXTS.play.round, { number })}</h3>
      <div className="duel">
        <RoundCard card={round.player} isWinner={round.winner === "player"} isRevealed={isRevealed} />
        <span className="versus" aria-hidden="true">
          VS
        </span>
        <RoundCard card={round.rival} isWinner={round.winner === "rival"} isRevealed={isRevealed} />
      </div>
    </li>
  );
}

function MatchResult({ match }) {
  const translate = useTranslate();
  return (
    <p className={`match-result ${match.result}`} role="status">
      <strong>{translate(match.result === "win" ? TEXTS.play.victory : TEXTS.play.defeat)}</strong>
      <span>
        {match.playerWins} – {match.rivalWins}
      </span>
      <span>{formatCoinChange(match.coinChange)} 🪙</span>
    </p>
  );
}

function MatchRounds({ match, revealedRounds }) {
  const translate = useTranslate();
  return (
    <section aria-labelledby="rounds-title">
      <h2 id="rounds-title">{translate(TEXTS.play.rounds)}</h2>
      <ol className="rounds">
        {match.rounds.map((round, index) => (
          <Round key={index} round={round} number={index + 1} isRevealed={index < revealedRounds} />
        ))}
      </ol>
    </section>
  );
}

export default function PlayPage() {
  const translate = useTranslate();
  const { user, setCoins } = useSession();
  const { data: cards, error: loadingError } = useLoadedData(api.fetchCards);
  const [match, setMatch] = useState(null);
  const [revealedRounds, setRevealedRounds] = useState(0);
  const [isStarting, setIsStarting] = useState(false);
  const [matchError, setMatchError] = useState(null);
  const deck = cards?.filter((card) => card.inDeck);
  const isFinished = match !== null && revealedRounds === match.rounds.length;
  const isFighting = isStarting || (match !== null && !isFinished);
  const error = matchError ?? loadingError;

  // The rounds are shown one by one. The coins change after the last, so they do not spoil the result.
  useEffect(() => {
    if (!match) return undefined;
    if (isFinished) {
      setCoins(match.coinsAfter);
      return undefined;
    }
    const timer = setTimeout(() => setRevealedRounds(revealedRounds + 1), TIME_BETWEEN_ROUNDS);
    return () => clearTimeout(timer);
  }, [match, revealedRounds, isFinished, setCoins]);

  const startMatch = async () => {
    setMatchError(null);
    setMatch(null);
    setRevealedRounds(0);
    setIsStarting(true);
    try {
      setMatch(await api.playMatch());
    } catch (failure) {
      setMatchError(failure);
    }
    setIsStarting(false);
  };

  let buttonText = match ? TEXTS.play.again : TEXTS.play.start;
  if (isFighting) buttonText = TEXTS.play.fighting;

  return (
    <div className="page play-page">
      <header>
        <h1>{translate(TEXTS.play.title)}</h1>
        <p>{translate(TEXTS.play.introduction)}</p>
        <div className="actions">
          <Coins amount={user.coins} />
          <button
            type="button"
            className="primary-button"
            disabled={isFighting || deck?.length !== DECK_SIZE}
            onClick={startMatch}
          >
            {translate(buttonText)}
          </button>
          <Link className="secondary-button" to="/cards">
            {translate(TEXTS.play.editDeck)}
          </Link>
        </div>
      </header>

      {error && (
        <p className="notice error" role="alert">
          {describeError(error, translate)}
        </p>
      )}
      {isFinished && <MatchResult match={match} />}
      {match && <MatchRounds match={match} revealedRounds={revealedRounds} />}
      {!match && deck && <DeckPreview deck={deck} />}
    </div>
  );
}
