import React from "react";
import { TEXTS } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";

export default function AboutPage() {
  const translate = useTranslate();
  return (
    <article className="page text-page">
      <h1>{translate(TEXTS.about.title)}</h1>
      <p>{translate(TEXTS.about.description)}</p>
      <p>{translate(TEXTS.about.technology)}</p>

      <h2>{translate(TEXTS.about.battleTitle)}</h2>
      <p>{translate(TEXTS.about.battle)}</p>

      <h2>{translate(TEXTS.about.contactTitle)}</h2>
      <address>
        Eneko Muñoz Bordona
        <ul>
          <li>
            <a href="https://github.com/enekomb" target="_blank" rel="noopener noreferrer">
              {translate(TEXTS.about.github)}
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/eneko-munoz-bordona"
              target="_blank"
              rel="noopener noreferrer"
            >
              {translate(TEXTS.about.linkedin)}
            </a>
          </li>
        </ul>
      </address>
    </article>
  );
}
