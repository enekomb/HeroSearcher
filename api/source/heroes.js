// Catalogue of heroes. All of them belong to the public domain: myths, legends and classic books.
import { readFileSync } from "node:fs";

export const STATISTICS = ["intelligence", "strength", "speed", "durability", "power", "combat"];

function calculateAverage(hero) {
  return Math.round(STATISTICS.reduce((sum, statistic) => sum + hero[statistic], 0) / STATISTICS.length);
}

const catalogue = JSON.parse(readFileSync(new URL("./catalogue.json", import.meta.url), "utf8"));

/** `name` has the Spanish, Basque and English versions: the browser shows the one of its language. */
export const HEROES = catalogue.map((hero) => ({ ...hero, average: calculateAverage(hero) }));

const heroesById = new Map(HEROES.map((hero) => [hero.id, hero]));

/** Without accents or capital letters, so that "cu chulainn" finds "Cú Chulainn". */
function simplify(text) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

/** Looks for the name in the three languages. */
export function searchHeroes(text) {
  const wanted = simplify(text);
  return HEROES.filter(({ name }) =>
    Object.values(name).some((version) => simplify(version).includes(wanted)),
  );
}

export function findHero(id) {
  return heroesById.get(id);
}

/** Completes something stored in the database, such as a card, with the data of its hero. */
export function addHero({ heroId, ...record }) {
  return { ...findHero(heroId), ...record, heroId };
}
