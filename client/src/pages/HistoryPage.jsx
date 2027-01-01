import React from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import { formatCoinChange } from "../game";
import { getLocale } from "../i18n/language";
import { TEXTS, describeError } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";
import useLoadedData from "../useLoadedData";
import "./HistoryPage.css";

function formatDate(date) {
  return new Date(date).toLocaleString(getLocale(), { dateStyle: "short", timeStyle: "short" });
}

function RoundTable({ rounds }) {
  const translate = useTranslate();
  return (
    <table>
      <thead>
        <tr>
          <th scope="col">{translate(TEXTS.history.round)}</th>
          <th scope="col">{translate(TEXTS.history.you)}</th>
          <th scope="col">{translate(TEXTS.history.rival)}</th>
        </tr>
      </thead>
      <tbody>
        {rounds.map(({ player, rival, winner }, index) => (
          <tr key={index}>
            <th scope="row">{index + 1}</th>
            <td className={winner === "player" ? "winner" : ""}>
              {translate(player.name)} · {player.score}
            </td>
            <td className={winner === "rival" ? "winner" : ""}>
              {translate(rival.name)} · {rival.score}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function PlayedMatch({ match }) {
  const translate = useTranslate();
  return (
    <li>
      <details className={match.result}>
        <summary>
          <strong>{translate(TEXTS.history[match.result])}</strong>
          <span>
            {match.playerWins} – {match.rivalWins}
          </span>
          <span>{formatCoinChange(match.coinChange)} 🪙</span>
          <time dateTime={match.createdAt}>{formatDate(match.createdAt)}</time>
        </summary>
        <RoundTable rounds={match.rounds} />
      </details>
    </li>
  );
}

export default function HistoryPage() {
  const translate = useTranslate();
  const { data: matches, error } = useLoadedData(api.fetchMatches);
  const wins = matches?.filter((match) => match.result === "win").length;

  return (
    <div className="page history-page">
      <header className="page-header">
        <h1>{translate(TEXTS.history.title)}</h1>
        {matches?.length > 0 && (
          <p className="summary">
            <span className="win">{translate(TEXTS.history.wins, { count: wins })}</span>
            <span className="loss">{translate(TEXTS.history.losses, { count: matches.length - wins })}</span>
          </p>
        )}
      </header>

      {error && (
        <p className="notice error" role="alert">
          {describeError(error, translate)}
        </p>
      )}
      {!matches && !error && <p role="status">{translate(TEXTS.app.loading)}</p>}
      {matches?.length === 0 && (
        <div className="notice">
          <p>{translate(TEXTS.history.empty)}</p>
          <Link className="primary-button" to="/play">
            {translate(TEXTS.home.playMatch)}
          </Link>
        </div>
      )}
      <ol className="matches">
        {matches?.map((match) => (
          <PlayedMatch key={match.id} match={match} />
        ))}
      </ol>
    </div>
  );
}
