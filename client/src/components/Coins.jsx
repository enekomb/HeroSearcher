import React from "react";
import { TEXTS } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";

export default function Coins({ amount }) {
  const label = useTranslate()(TEXTS.navigation.coins, { coins: amount });
  return (
    <span className="coins" role="img" aria-label={label} title={label}>
      🪙 {amount}
    </span>
  );
}
