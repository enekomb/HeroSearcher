// Language of the application. The key is shared with the portfolio and its other applications,
// so the language chosen in one of them is kept in all the others.
const STORAGE_KEY = "i18n:lang";
const DEFAULT_LANGUAGE = "en";
// Some browsers have no Basque formats: the Spanish ones, with the same numbers, are used instead.
export const LANGUAGES = [
  { code: "es", name: "Castellano", locale: "es-ES" },
  { code: "eu", name: "Euskara", locale: ["eu-ES", "es-ES"] },
  { code: "en", name: "English", locale: "en-GB" },
];

const listeners = new Set();
let currentLanguage = detectLanguage();
document.documentElement.lang = currentLanguage;

function isSupported(code) {
  return LANGUAGES.some((language) => language.code === code);
}

function detectLanguage() {
  let storedLanguage = null;
  try {
    storedLanguage = localStorage.getItem(STORAGE_KEY);
  } catch {
    // Private browsing may forbid storage: the language of the browser is used.
  }
  const browserLanguages = navigator.languages.map((code) => code.slice(0, 2));
  return [storedLanguage, ...browserLanguages].find(isSupported) ?? DEFAULT_LANGUAGE;
}

function applyLanguage(code) {
  if (!isSupported(code) || code === currentLanguage) return;
  currentLanguage = code;
  document.documentElement.lang = code;
  listeners.forEach((notify) => notify());
}

export function getLanguage() {
  return currentLanguage;
}

export function getLocale() {
  return LANGUAGES.find((language) => language.code === currentLanguage).locale;
}

export function setLanguage(code) {
  try {
    localStorage.setItem(STORAGE_KEY, code);
  } catch {
    // The choice simply lasts until the page is closed.
  }
  applyLanguage(code);
}

export function onLanguageChange(notify) {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

/** Chooses the version of a { es, eu, en } message and fills in its {variables}. */
export function translate(message, variables = {}) {
  const text = message[currentLanguage] ?? message[DEFAULT_LANGUAGE];
  return text.replace(/\{(\w+)\}/g, (placeholder, name) => variables[name] ?? placeholder);
}

// Another tab of the portfolio may change the language.
window.addEventListener("storage", (event) => {
  if (event.key === STORAGE_KEY && event.newValue) applyLanguage(event.newValue);
});
