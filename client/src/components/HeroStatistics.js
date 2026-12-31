import React from "react";
import { STATISTICS } from "../game";
import { TEXTS } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";
import "./HeroStatistics.css";

export default function HeroStatistics({ hero }) {
  const translate = useTranslate();
  return (
    <dl className="hero-statistics">
      {STATISTICS.map((statistic) => (
        <div key={statistic}>
          <dt>
            <abbr title={translate(TEXTS.statistics[statistic].name)}>
              {translate(TEXTS.statistics[statistic].short)}
            </abbr>
          </dt>
          <dd>
            <span className="bar">
              <span style={{ width: `${hero[statistic]}%` }} />
            </span>
            {hero[statistic]}
          </dd>
        </div>
      ))}
    </dl>
  );
}
