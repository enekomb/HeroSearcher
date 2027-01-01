import React from "react";
import useTranslate from "../i18n/useTranslate";
import { designPortrait } from "../portraits";
import "./HeroPortrait.css";

const MASKS = {
  domino: <path d="M112 132q48-20 96 0q-2 32-32 30q-10-2-16-12q-6 10-16 12q-30 2-32-30z" />,
  cowl: <path d="M104 150V96q10-44 56-44t56 44v54q-12 16-36 14l-20-16l-20 16q-24 2-36-14z" />,
  visor: <path d="M104 126h112v20q-24 16-56 16t-56-16z" />,
  hood: <path d="M88 214q-14-170 72-178q86 8 72 178q-14-14-18-40V120q-10-40-54-40t-54 40v54q-4 26-18 40z" />,
};
const EMBLEMS = {
  shield: <path d="M160 296l46 14q0 50-46 74q-46-24-46-74z" />,
  star: <path d="M160 292l14 32l35 4l-26 24l7 34l-30-17l-30 17l7-34l-26-24l35-4z" />,
  hexagon: <path d="M160 290l42 24v48l-42 24l-42-24v-48z" />,
  diamond: <path d="M160 290l44 48l-44 48l-44-48z" />,
  circle: <circle cx="160" cy="338" r="44" />,
};
const RAY_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

/** Invented drawing of a hero. It depends on the English name, so it is the same in every language. */
export default function HeroPortrait({ name }) {
  const translate = useTranslate();
  const { colours, mask, emblem, hasCape, hasEars } = designPortrait(name.en);
  return (
    <svg
      className="hero-portrait"
      viewBox="0 0 320 427"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
    >
      <rect width="320" height="427" fill={colours.background} />
      <g fill={colours.rays}>
        {RAY_ANGLES.map((angle) => (
          <path key={angle} d="M160 170L128-260h64z" transform={`rotate(${angle} 160 170)`} />
        ))}
      </g>
      {hasCape && <path d="M92 214q68 34 136 0q58 70 72 213H20q14-143 72-213z" fill={colours.cape} />}
      <path d="M50 427q0-160 56-184q54 22 108 0q56 24 56 184z" fill={colours.suit} />
      <path d="M134 196h52v44q-26 26-52 0z" fill={colours.skinShadow} />
      <path d="M108 116q4-58 52-58t52 58q2 64-24 88q-28 20-56 0q-26-24-24-88z" fill={colours.skin} />
      <g fill={colours.mask}>
        {hasEars && <path d="M106 104l-4-68l34 30zM214 104l4-68l-34 30z" />}
        {MASKS[mask]}
      </g>
      <g fill="#fff">
        <path d="M122 140q14-8 30 6q-18 10-30-6zM198 140q-14-8-30 6q18 10 30-6z" />
      </g>
      <path
        d="M144 190q16 6 32 0"
        fill="none"
        stroke={colours.skinShadow}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <g fill={colours.emblem}>{EMBLEMS[emblem]}</g>
      <text x="160" y="354" className="hero-initial" fill={colours.suit}>
        {translate(name).charAt(0)}
      </text>
    </svg>
  );
}
