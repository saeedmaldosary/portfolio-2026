// The page behind a friend's challenge link of the game Swipe Puzzles: /swipe/?c=<code>.
// The code's format is described in docs/challenge-link.md of the game's repository.
//
// Anybody can type a code, so only what parseCode() lets through is used, and text reaches the page as text only.
// Nothing is stored and nothing is sent; the only requests are for the files in this folder.

import { STRINGS } from "./strings.js";

const PACKAGE = "com.saldosary.sahba";
const STORE = `https://play.google.com/store/apps/details?id=${PACKAGE}`;
const HOME = "sahba:///"; // the game's home screen, in every version
const CARD_SECONDS = 20;
const TYPES = { e: "emoji", q: "quiz", o: "odd", s: "scramble", m: "math" };
const CODE = /^1(ar|de|en|es|fr|it|ja|ko|pt|tr)((?:[eqosm][0-9]{3}){5})([0-5])([0-9]{3})$/;

/** The challenge in the page's address, or null when anything about it is wrong. */
export function parseCode(search) {
  // Read as the game reads it (codeFromLink in src/game/challenge.ts): as written, without decoding %-signs.
  const all = search.replace(/^\?/, "").split("&").filter((p) => p.startsWith("c="));
  const m = all.length === 1 ? CODE.exec(all[0].slice(2)) : null;
  if (!m) return null;
  const cards = m[2].match(/.{4}/g).map((c) => ({ type: TYPES[c[0]], number: Number(c.slice(1)) }));
  const seconds = Number(m[4]);
  if (new Set(cards.map((c) => c.type)).size !== 5 || cards.some((c) => c.number === 0)) return null;
  if (seconds < 1 || seconds > 100) return null;
  return { code: m[0], lang: m[1], cards, score: Number(m[3]), seconds };
}

/** Above 0 when `a` is ahead of `b`: more right answers, then fewer seconds. 0 is a draw. */
export function compare(a, b) {
  return a.score - b.score || b.seconds - a.seconds;
}

/** The game's fixed order of the four answers of a card (src/game/cards.ts), so both players see the same card. */
export function options(card) {
  let h = 2166136261;
  for (let i = 0; i < card.id.length; i++) h = Math.imul(h ^ card.id.charCodeAt(i), 16777619);
  let a = h >>> 0;
  const random = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const out = [card.answer, ...card.wrong];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

async function json(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`${res.status} ${path}`);
  return res.json();
}

/** One card, or the one that replaces it when its number is no longer in the deck. */
async function loadCard(lang, { type, number }) {
  const file = (n) => `cards/${lang}-${type}-${String(n).padStart(3, "0")}.json`;
  try {
    return await json(file(number));
  } catch {
    const numbers = (await json(`cards/${lang}.json`))[type];
    return json(file(numbers[(number - 1) % numbers.length]));
  }
}

if (typeof document !== "undefined") start();

function start() {
  const app = document.getElementById("app");
  const challenge = parseCode(location.search);
  const lang =
    challenge?.lang ?? navigator.languages.map((l) => l.slice(0, 2).toLowerCase()).find((l) => Object.hasOwn(STRINGS, l)) ?? "en";
  const t = STRINGS[lang];
  const num = (n) => (lang === "ar" ? String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]) : String(n));
  const android = /Android/.test(navigator.userAgent);
  // Browsers inside other apps do not know intent links; there the button goes to Google Play.
  const inApp = /; wv\)|FBAN|FBAV|Instagram|Line\//.test(navigator.userAgent);

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = t.appName;

  /** An element with a class and children; strings become text, never HTML. */
  function el(tag, className, ...children) {
    const e = document.createElement(tag);
    if (className) e.className = className;
    e.append(...children.filter((c) => c !== null));
    return e;
  }
  function button(className, text, onClick) {
    const b = el("button", `tile ${className}`, text);
    b.type = "button";
    b.addEventListener("click", onClick);
    return b;
  }
  /** Opens the installed game, or its page in Google Play when nothing on the phone answers to `address`. */
  function appButton(text, address, className = "sun") {
    const intent = android && !inApp;
    const [scheme, rest] = address.split("://");
    const a = el("a", `tile ${className}`, intent ? text : t.store);
    a.href = intent
      ? `intent://${rest}#Intent;scheme=${scheme};package=${PACKAGE};S.browser_fallback_url=${encodeURIComponent(STORE)};end`
      : STORE;
    return a;
  }
  function deck() {
    const d = el("div", "deck", ...Array.from({ length: 5 }, () => el("i")));
    d.setAttribute("aria-hidden", "true");
    return d;
  }
  function show(theme, ...children) {
    document.body.className = theme;
    app.replaceChildren(...children);
    scrollTo(0, 0);
    const h = app.querySelector("h1");
    if (h) {
      h.tabIndex = -1;
      h.focus({ preventScroll: true });
    }
  }

  if (!challenge) {
    show(
      "",
      el("div", "middle screen", deck(), el("p", "soft", t.appName), el("h1", "", t.today), el("p", "soft", t.tagline)),
      el("div", "actions", appButton(t.play, HOME), el("p", "soft small", t.free)),
    );
    return;
  }

  // The web address, not sahba://swipe: only versions that know challenges (1.2.0 and later) answer to it. An older one
  // would show an error screen for sahba://swipe; this way its player gets to Google Play and the update.
  const link = `https://saeedmaldosary.com/swipe/?c=${challenge.code}`;
  const here = button(android ? "" : "sun", t.here, () => play(cards));
  let cards = null;
  here.classList.add("wait"); // keeps its place until the cards are here
  const intro = el("div", "actions");
  if (android) intro.append(appButton(t.play, link), here, el("p", "soft small", t.again));
  else intro.append(here, appButton(t.play, link, ""), el("p", "soft small", t.free));
  show("", el("div", "middle screen", deck(), el("p", "soft", t.appName), el("p", "", t.friend(num, challenge.score, challenge.seconds)), el("h1", "", t.beat)), intro);

  // Only these five cards are fetched. Without them the page is still a page with a button to the game.
  Promise.all(challenge.cards.map((c) => loadCard(lang, c))).then(
    (loaded) => {
      cards = loaded;
      here.classList.remove("wait");
    },
    () => here.remove(),
  );

  function play(list) {
    let score = 0;
    let ms = 0;
    const next = (i) => (i < list.length ? card(i) : finish(score, Math.min(100, Math.max(1, Math.ceil(ms / 1000)))));
    const card = (i) => {
      const c = list[i];
      const last = i === list.length - 1;
      const clue = !c.big
        ? null
        : c.type === "scramble"
          ? el("div", "letters", ...c.big.split(" ").map((x) => el("span", "", x)))
          : el("div", "clue", c.big);
      // A sum reads from left to right in every language.
      if (clue && c.type === "math") clue.dir = "ltr";
      const question = el("h1", "question", c.q);
      const middle = el("div", "middle screen", clue, question);
      const answers = options(c).map((text) => {
        const b = button("", text, () => answer(b));
        b.dir = "auto";
        return b;
      });
      const actions = el("div", "actions options", ...answers);
      const timer = el("div", "timer", el("i"));
      timer.setAttribute("aria-hidden", "true");
      show(c.type, el("div", "top", el("span", "chip", t.types[c.type]), el("span", "chip", t.progress(num(i + 1), num(5)))), timer, middle, actions);

      const opened = performance.now();
      const timeout = setTimeout(() => answer(null), CARD_SECONDS * 1000);
      let done = false;
      function answer(picked) {
        if (done) return;
        done = true;
        clearTimeout(timeout);
        ms += Math.min(CARD_SECONDS * 1000, performance.now() - opened);
        const right = picked?.textContent === c.answer;
        if (right) score++;
        for (const b of answers) {
          b.disabled = true;
          if (b.textContent === c.answer) b.classList.add("right");
          else if (b === picked) b.classList.add("missed");
        }
        document.body.classList.add("answered");
        const result = el(
          "div",
          right ? "result ok" : "result",
          el("h2", "", right ? `✓ ${t.correct}` : picked ? `✗ ${t.wrong}` : t.timeUp),
          right ? null : el("p", "", t.answer(c.answer)),
          el("p", "soft small", c.why),
        );
        result.setAttribute("role", "status");
        if (clue) question.remove();
        middle.append(result);
        const go = button("sun", last ? t.seeResult : t.next, () => next(i + 1));
        actions.append(go);
        go.focus({ preventScroll: true });
        go.scrollIntoView({ block: "nearest" });
      }
    };
    next(0);
  }

  function finish(score, seconds) {
    const order = compare({ score, seconds }, challenge);
    const tile = (label, s, ahead) =>
      el("div", ahead ? "score ahead" : "score", label, el("b", "", t.progress(num(s.score), num(5))), el("span", "soft", t.seconds(num, s.seconds)));
    show(
      "",
      el(
        "div",
        "middle screen",
        deck(),
        el("h1", "", order > 0 ? t.win : order < 0 ? t.lose : t.draw),
        el("div", "scores", tile(t.you, { score, seconds }, order > 0), tile(t.them, challenge, order < 0)),
      ),
      el("div", "actions", appButton(t.more, HOME), el("p", "soft small", t.free)),
    );
  }
}
