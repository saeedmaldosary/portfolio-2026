# portfolio-2026

Personal site of Saeed Aldosary — **Next.js 16 (App Router) + shadcn/ui + Tailwind CSS 4**, statically exported.
English at `/`, Arabic (RTL) at `/ar/`, dark/light themes.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint       # ESLint
npm run typecheck  # TypeScript
npm test           # challenge links (public/swipe)
npm run build      # static export in out/
```

- Content (from the CV: summary, case studies, experience, skills, certifications, links): `src/lib/content.ts`
- Page: `src/components/site/portfolio.tsx` puts the sections in order. Each section is one small file:
  `hero.tsx`, `selected-work.tsx`, `experience.tsx`, `skills.tsx`, `certifications.tsx`, `contact.tsx`
  (shared pieces: `section.tsx`, `theme-toggle.tsx`)
- Routes: `src/app/(en)/page.tsx` (English) and `src/app/(ar)/ar/page.tsx` (Arabic, RTL). Each has its own layout,
  which picks that language's font (Geist for English, Almarai for Arabic) and passes it to `root-shell.tsx`,
  so a page only downloads the fonts it uses
- Voice-note app pages in fifteen languages, `/nassuh/<lang>/`: texts in `src/lib/voice-app.ts`, page in
  `src/components/site/voice-app-page.tsx`, pictures in `public/nassuh/<lang>/`. The facts come from the app's store texts
  (`store/listing.md` and `store/listing-languages.md` in the nassuh-app repo): change both together. Each page starts with every
  way to read a voice message, also in other companies' apps: check those statements in the linked `sources` now and then
- Quran revision app pages in eight languages, `/quran-revision/<lang>/`: texts in `src/lib/quran-app.ts`, page in
  `src/components/site/quran-app-page.tsx`, pictures in `public/quran-revision/<lang>/`. The facts come from the app itself
  (`src/lib/review.ts`, `src/lib/i18n*.ts` and `store/listing-languages.md` in the murajaah-app repo): change both together
- Challenge page of the game Swipe Puzzles, `/swipe/?c=<code>`: plain files in `public/swipe/` (no framework, no trackers; the
  link format is `docs/challenge-link.md` in the game's repo). `scripts/swipe-cards.mjs` runs after the build and writes one file
  per card from `src/data/swipe/`, copies of the game's decks: copy them again when the game's decks change. `npm test` checks the
  reading of links. Nothing else may live under `/swipe`: the app takes those addresses
- `public/.well-known/assetlinks.json` lets Android open those links in the game: it holds the SHA-256 of the app signing key
  (Play Console, App integrity)
- Page metadata, link-preview tags and structured data: `root-shell.tsx`
- Static files in `public/`: `favicon.svg`, the link-preview cards `og-en.jpg` / `og-ar.jpg`
  (shown when the link is shared; regenerate them if the name, title or photo changes), `robots.txt`, `sitemap.xml`
  (when a page's text changes, set its `lastmod` there to that day)
- shadcn components: `src/components/ui/` (add more with `npx shadcn add <name>`)
- Theme colors: `src/app/globals.css`

## Deploy

Every push to `main` runs lint, type-check and build, then deploys to GitHub Pages (`.github/workflows/deploy.yml`)
at https://saeedmaldosary.com (custom domain set in Settings -> Pages; DNS points at GitHub Pages).
If lint or the type-check fails, nothing is deployed and the live site keeps the last good version.
