// Runs after `next build`: writes one small file per card to out/swipe/cards, so a visitor of a challenge link
// (public/swipe) downloads only the five cards of that challenge and never the answers of others.
//
// src/data/swipe/cards-<lang>.json are copies of src/data/cards-<lang>.json in the game's repository. When the game's
// decks change, copy them again; a card's number must never move to another card.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LANGS = ["ar", "de", "en", "es", "fr", "it", "ja", "ko", "pt", "tr"];
const root = new URL("../", import.meta.url);
const out = new URL("out/swipe/cards/", root);
mkdirSync(out, { recursive: true });

let files = 0;
for (const lang of LANGS) {
  const numbers = {}; // per type, in deck order: to replace a card that is no longer there
  for (const { id, type, q, big, answer, wrong, why } of JSON.parse(readFileSync(new URL(`src/data/swipe/cards-${lang}.json`, root), "utf8"))) {
    const m = /^([a-z]{2})-(emoji|quiz|odd|scramble|math)-(\d{3})$/.exec(id);
    if (!m || m[1] !== lang || m[2] !== type || wrong.length !== 3) throw new Error(`cards-${lang}.json: unexpected card ${id}`);
    (numbers[type] ??= []).push(Number(m[3]));
    writeFileSync(new URL(`${id}.json`, out), JSON.stringify({ id, type, q, big, answer, wrong, why }));
    files++;
  }
  if (Object.keys(numbers).length !== 5) throw new Error(`cards-${lang}.json: a card type is missing`);
  writeFileSync(new URL(`${lang}.json`, out), JSON.stringify(numbers));
}
console.log(`swipe: ${files} cards`);
