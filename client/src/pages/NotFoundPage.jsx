import React from "react";
import { Link } from "react-router-dom";
import { TEXTS } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";

export default function NotFoundPage() {
  const translate = useTranslate();
  return (
    <div className="page">
      <div className="notice">
        <h1>{translate(TEXTS.notFound.title)}</h1>
        <Link className="primary-button" to="/">
          {translate(TEXTS.notFound.goHome)}
        </Link>
      </div>
    </div>
  );
}
