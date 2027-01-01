import React from "react";
import "./HeroGrid.css";

/** Shows a list of heroes; `renderHero` draws the card of each one. */
export default function HeroGrid({ heroes, renderHero, isSmall = false }) {
  return (
    <ul className={`hero-grid ${isSmall ? "small" : ""}`}>
      {heroes.map((hero) => (
        <li key={hero.id}>{renderHero(hero)}</li>
      ))}
    </ul>
  );
}
