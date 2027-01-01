import React from "react";
import { LANGUAGES, getLanguage, setLanguage } from "./language";
import useTranslate from "./useTranslate";
import "./LanguageSwitch.css";

const LABEL = { es: "Idioma", eu: "Hizkuntza", en: "Language" };

function LanguageSwitch() {
  const translate = useTranslate();
  return (
    <div className="language-switch" role="group" aria-label={translate(LABEL)}>
      {LANGUAGES.map(({ code, name }) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={name}
          aria-pressed={code === getLanguage()}
          onClick={() => setLanguage(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default LanguageSwitch;
