// Chooses how each hero looks. The portraits are invented: they do not copy any film, comic or book.
const MASKS = ["domino", "cowl", "visor", "hood"];
const EMBLEMS = ["shield", "star", "hexagon", "diamond", "circle"];
/** Nobody's skin: tones of statues, robots and visitors from other planets. */
const SKINS = [
  ["#d9c7a8", "#b39a74"],
  ["#a9c4d6", "#7b9bb0"],
  ["#b9d3a5", "#8aa873"],
  ["#cdb6dd", "#a088b5"],
  ["#e3b39a", "#bd8568"],
  ["#c9ced6", "#969eab"],
];
const COLOURS_APART = 137;

/** The same text always gives the same number, and similar texts give very different ones (FNV-1a). */
function hash(text) {
  let result = 0x811c9dc5;
  for (const character of text) {
    result = Math.imul(result ^ character.codePointAt(0), 0x01000193) >>> 0;
  }
  return result;
}

export function designPortrait(name) {
  /** Each trait has its own number, so that they do not change together. */
  const choose = (trait, options) => options[hash(`${trait}:${name}`) % options.length];
  const hue = hash(`hue:${name}`) % 360;
  const secondHue = hue + choose("second hue", [COLOURS_APART, 180, 30, -COLOURS_APART]);
  const [skin, skinShadow] = choose("skin", SKINS);
  const mask = choose("mask", MASKS);
  return {
    mask,
    emblem: choose("emblem", EMBLEMS),
    hasCape: choose("cape", [true, true, false]),
    hasEars: mask === "cowl" && choose("ears", [true, false]),
    colours: {
      skin,
      skinShadow,
      background: `hsl(${secondHue} 45% 20%)`,
      rays: `hsl(${secondHue} 50% 27%)`,
      suit: `hsl(${hue} 62% 38%)`,
      mask: `hsl(${hue} 60% 26%)`,
      cape: `hsl(${secondHue} 65% 45%)`,
      emblem: `hsl(${secondHue} 85% 70%)`,
    },
  };
}
