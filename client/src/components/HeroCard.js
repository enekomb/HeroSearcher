import React from "react";
import { calculateTotalPower } from "../game";
import { TEXTS } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";
import HeroPortrait from "./HeroPortrait";
import HeroStatistics from "./HeroStatistics";
import "./HeroCard.css";

/**
 * Card of a hero. `children` are its buttons; `score` and `outcome` ("winner" or "loser")
 * are only known once its round has been played.
 */
export default function HeroCard({ hero, isInDeck = false, score, outcome = "", children }) {
  const translate = useTranslate();
  const totalPower = calculateTotalPower(hero);
  const averageLabel = translate(TEXTS.card.average, { average: hero.average });
  const powerLabel = translate(TEXTS.card.totalPower, { power: totalPower });

  return (
    <article className={`hero-card ${outcome} ${isInDeck ? "in-deck" : ""}`}>
      <div className="hero-card-picture">
        <HeroPortrait name={hero.name} />
        <span className="hero-average" role="img" aria-label={averageLabel} title={averageLabel}>
          {hero.average}
        </span>
        {isInDeck && <span className="deck-label">{translate(TEXTS.card.inDeck)}</span>}
        {score !== undefined && <span className="hero-score">{translate(TEXTS.card.score, { score })}</span>}
      </div>
      <header>
        <h3>{translate(hero.name)}</h3>
        <span className="total-power" role="img" aria-label={powerLabel} title={powerLabel}>
          ⚡{totalPower}
        </span>
      </header>
      <HeroStatistics hero={hero} />
      {children && <footer>{children}</footer>}
    </article>
  );
}
