import React from "react";
import { Link } from "react-router-dom";
import { TEXTS } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";
import { useSession } from "../session";
import "./HomePage.css";

export default function HomePage() {
  const translate = useTranslate();
  const { user } = useSession();
  const [mainAction, secondAction] = user
    ? [
        { page: "/play", text: TEXTS.home.playMatch },
        { page: "/cards", text: TEXTS.home.seeCards },
      ]
    : [
        { page: "/login", text: TEXTS.home.start },
        { page: "/about", text: TEXTS.home.learnMore },
      ];

  return (
    <div className="page home-page">
      <section className="welcome">
        <p className="badge">{translate(TEXTS.home.badge)}</p>
        <h1>HeroSearcher</h1>
        <p className="introduction">{translate(TEXTS.home.introduction)}</p>
        <p className="actions">
          <Link className="primary-button" to={mainAction.page}>
            {translate(mainAction.text)}
          </Link>
          <Link className="secondary-button" to={secondAction.page}>
            {translate(secondAction.text)}
          </Link>
        </p>
      </section>

      <section aria-labelledby="features-title">
        <h2 id="features-title">{translate(TEXTS.home.featuresTitle)}</h2>
        <ul className="features">
          {TEXTS.features.map(({ icon, title, description }) => (
            <li key={icon}>
              <span aria-hidden="true">{icon}</span>
              <h3>{translate(title)}</h3>
              <p>{translate(description)}</p>
            </li>
          ))}
        </ul>
      </section>

      <p className="small-print">{translate(TEXTS.home.note)}</p>
    </div>
  );
}
