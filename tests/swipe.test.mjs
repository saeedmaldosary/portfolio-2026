// The challenge page's reading of a link (public/swipe). Run: npm test
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { compare, options, parseCode } from "../public/swipe/swipe.js";
import { STRINGS } from "../public/swipe/strings.js";

// The worked example of docs/challenge-link.md in the game's repository.
const GOOD = "1enq012m045e101o007s0334038";

test("reads the worked example, and ignores what messengers add", () => {
  for (const search of [`?c=${GOOD}`, `?fbclid=x%3Cb%3E&c=${GOOD}&utm_source=y`]) {
    assert.deepEqual(parseCode(search), {
      code: GOOD,
      lang: "en",
      cards: [
        { type: "quiz", number: 12 },
        { type: "math", number: 45 },
        { type: "emoji", number: 101 },
        { type: "odd", number: 7 },
        { type: "scramble", number: 33 },
      ],
      score: 4,
      seconds: 38,
    });
  }
});

test("refuses everything else", () => {
  const bad = {
    nothing: "",
    empty: "?c=",
    twice: `?c=${GOOD}&c=${GOOD}`,
    "newer version": `?c=2${GOOD.slice(1)}`,
    "other language": `?c=${GOOD.replace("en", "xx")}`,
    "same type twice": `?c=${GOOD.replace("m045", "q045")}`,
    "card 000": `?c=${GOOD.replace("m045", "m000")}`,
    "score 6": `?c=${GOOD.replace("4038", "6038")}`,
    "0 seconds": `?c=${GOOD.replace("4038", "4000")}`,
    "101 seconds": `?c=${GOOD.replace("4038", "4101")}`,
    "not as the game writes it": `?c=%31${GOOD.slice(1)}`,
    capitals: `?c=${GOOD.toUpperCase()}`,
    "line break at the end": `?c=${GOOD}%0A`,
    longer: `?c=${GOOD}0`,
    markup: `?c=${GOOD}%3Cimg%20src=x%20onerror=alert(1)%3E`,
    "other digits": `?c=${GOOD.replace("4038", "4٠٣٨")}`,
  };
  for (const [name, search] of Object.entries(bad)) assert.equal(parseCode(search), null, name);
});

test("a c without a value is not a second code", () => {
  assert.equal(parseCode(`?c&c=${GOOD}`)?.code, GOOD);
});

test("assetlinks.json names the game and one SHA-256 fingerprint", () => {
  const links = JSON.parse(readFileSync(new URL("../public/.well-known/assetlinks.json", import.meta.url), "utf8"));
  assert.equal(links.length, 1);
  assert.deepEqual(links[0].relation, ["delegate_permission/common.handle_all_urls"]);
  assert.equal(links[0].target.namespace, "android_app");
  assert.equal(links[0].target.package_name, "com.saldosary.sahba");
  assert.equal(links[0].target.sha256_cert_fingerprints.length, 1);
  assert.match(links[0].target.sha256_cert_fingerprints[0], /^[0-9A-F]{2}(:[0-9A-F]{2}){31}$/);
});

test("more right answers win, then fewer seconds", () => {
  assert.ok(compare({ score: 5, seconds: 99 }, { score: 4, seconds: 3 }) > 0);
  assert.ok(compare({ score: 4, seconds: 39 }, { score: 4, seconds: 38 }) < 0);
  assert.equal(compare({ score: 4, seconds: 38 }, { score: 4, seconds: 38 }), 0);
});

test("every card shows its four answers once, always in the same order", () => {
  for (const lang of Object.keys(STRINGS)) {
    const cards = JSON.parse(readFileSync(new URL(`../src/data/swipe/cards-${lang}.json`, import.meta.url), "utf8"));
    const first = [0, 0, 0, 0];
    for (const c of cards) {
      const o = options(c);
      assert.deepEqual([...o].sort(), [c.answer, ...c.wrong].sort());
      assert.equal(new Set(o).size, 4, c.id);
      assert.deepEqual(options(c), o);
      first[o.indexOf(c.answer)]++;
    }
    assert.ok(Math.min(...first) > cards.length / 6, `${lang}: ${first}`);
  }
});

test("all languages have the same texts", () => {
  const keys = Object.keys(STRINGS.en).sort();
  assert.equal(Object.keys(STRINGS).length, 10);
  for (const [lang, t] of Object.entries(STRINGS)) {
    assert.deepEqual(Object.keys(t).sort(), keys, lang);
    if (lang !== "ar") assert.doesNotMatch(JSON.stringify(t) + t.friend(String, 4, 38) + t.answer("x"), /[\u0600-\u06ff]/, lang);
  }
});
