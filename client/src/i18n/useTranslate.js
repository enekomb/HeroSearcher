import { useSyncExternalStore } from "react";
import { getLanguage, onLanguageChange, translate } from "./language";

/** Returns `translate` and draws the component again when the language changes. */
export default function useTranslate() {
  useSyncExternalStore(onLanguageChange, getLanguage);
  return translate;
}
