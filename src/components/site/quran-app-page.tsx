import { Check } from "lucide-react";
import Image from "next/image";
import { isRtl, quranLangs, quranPages, quranPlayUrl, returnDays, type QuranLang, type QuranPage } from "@/lib/quran-app";
import { cn } from "@/lib/utils";

const siteUrl = process.env.SITE_URL ?? "https://saeedmaldosary.com";
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// The app's own colors: green #1F6B52, ink #17201B, grey #5E6A63, mint #E2EFE8 (strong), sand #F6EDD8 (okay), rose #F7E5DF (weak).
// Urdu is set in Nastaliq, which slopes down along the line and needs far more room between lines.
const text = "leading-relaxed [&:lang(ur)]:leading-[2.15]";
const heading =
  "font-(family-name:--font-heading) font-semibold tracking-tight text-balance [&:is(:lang(ar),:lang(ur),:lang(bn))]:tracking-normal [&:lang(ur)]:leading-[1.9]";
const h2 = cn(heading, "text-2xl leading-snug md:text-3xl");
const wrap = "mx-auto max-w-5xl px-5";
const link = "text-[#1F6B52] underline underline-offset-4 hover:text-[#17201B]";

const DAYS = 35;

/** Keeps names such as "Al-Mulk" and "al-Quran" on one line: an invisible word joiner after the hyphen. */
const joined = (s: string) => s.replace(/\b([Aa]l-)(?=[A-Z])/g, "$1\u2060");

// Written out in full so that Tailwind finds every class. Order: weak, okay, strong.
const ratings = [
  {
    key: "weak",
    label: "border-[#B0462C] bg-[#F7E5DF] text-[#B0462C] has-checked:bg-[#B0462C]",
    panel: "group-has-[[value=weak]:checked]:block",
    due: "bg-[#B0462C] text-white",
  },
  {
    key: "okay",
    label: "border-[#8A5F0B] bg-[#F6EDD8] text-[#8A5F0B] has-checked:bg-[#8A5F0B]",
    panel: "group-has-[[value=okay]:checked]:block",
    due: "bg-[#8A5F0B] text-white",
  },
  {
    key: "strong",
    label: "border-[#1F6B52] bg-[#E2EFE8] text-[#1F6B52] has-checked:bg-[#1F6B52]",
    panel: "group-has-[[value=strong]:checked]:block",
    due: "bg-[#1F6B52] text-white",
  },
] as const;

/** The app's page card, working: pick a rating and see on which days the page comes back. CSS only, no script. */
function Demo({ demo, num }: { demo: QuranPage["demo"]; num: (n: number) => string }) {
  return (
    <fieldset className="group w-full max-w-md min-w-0 justify-self-center rounded-3xl bg-white p-5 shadow-[0_10px_28px_rgb(31_107_82/0.14)] sm:p-6">
      <legend className="sr-only">{demo.ask}</legend>
      <p aria-hidden className={text}>
        {demo.ask}
      </p>
      <p className={cn(heading, "mt-3 text-xl")}>{demo.page}</p>
      <p className={cn(text, "text-[#5E6A63]")}>{demo.place}</p>

      <div className="mt-4 flex gap-2">
        {ratings.map(({ key, label }, i) => (
          <label
            key={key}
            className={cn(
              "flex min-h-12 grow cursor-pointer items-center justify-center rounded-xl border-2 px-2 text-center font-semibold outline-offset-2 outline-[#17201B] has-checked:text-white has-focus-visible:outline-3",
              label,
            )}
          >
            <input type="radio" name="rating" value={key} defaultChecked={key === "okay"} className="sr-only" />
            {demo.ratings[i]}
          </label>
        ))}
      </div>

      <div aria-live="polite">
        {ratings.map(({ key, panel, due }, i) => {
          const back = new Set(returnDays(key, DAYS));
          return (
            <div key={key} className={cn("hidden", panel)}>
              {/* Two lines kept free, so the card does not jump when the rating changes */}
              <p className={cn(text, "mt-4 min-h-[2lh] font-medium")}>{demo.results[i]}</p>
              <div aria-hidden className="mt-4 grid grid-cols-7 gap-1.5">
                {Array.from({ length: DAYS }, (_, d) => d + 1).map((d) => (
                  <span
                    key={d}
                    className={cn(
                      "grid h-8 place-items-center rounded-lg text-sm leading-none tabular-nums",
                      back.has(d) ? cn("font-semibold", due) : "bg-[#F5F6F3] text-[#5E6A63]",
                    )}
                  >
                    {num(d)}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <p className={cn(text, "mt-3 text-sm text-[#5E6A63]")}>{demo.caption}</p>
    </fieldset>
  );
}

function Checks({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((item) => (
        <li key={item} className={cn(text, "flex gap-3")}>
          <span className="flex h-[1lh] shrink-0 items-center">
            <Check aria-hidden className="size-5 text-[#1F6B52]" />
          </span>
          <span>{joined(item)}</span>
        </li>
      ))}
    </ul>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <table className="mt-6 w-full max-w-xl border-collapse text-start">
      <thead>
        <tr className="border-b-2 border-[#1F6B52]">
          {head.map((cell) => (
            <th key={cell} scope="col" className="py-2.5 pe-3 text-start align-bottom text-sm font-semibold last:pe-0 sm:text-base">
              {cell}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([first, ...rest]) => (
          <tr key={first} className="border-b border-[#17201B]/15">
            <th scope="row" className="py-3 pe-3 text-start font-semibold">
              {joined(first)}
            </th>
            {rest.map((cell, i) => (
              <td key={i} className="py-3 pe-3 last:pe-0">
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function QuranAppPage({ lang }: { lang: QuranLang }) {
  const p: QuranPage = quranPages[lang];
  const pictures = `${base}/quran-revision/${lang}`;
  const num = (n: number) => n.toLocaleString(lang === "ar" ? "ar-SA" : lang === "bn" ? "bn-BD" : "en");

  // Only facts that stay true: no price, version, rating or review.
  const app = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: p.appName,
    description: p.description,
    operatingSystem: "Android",
    applicationCategory: "EducationalApplication",
    inLanguage: quranLangs.map((l) => quranPages[l].hreflang),
    url: `${siteUrl}${pictures}/`,
    installUrl: `https://play.google.com/store/apps/details?id=com.saldosary.murajaah&hl=${p.hreflang}`,
    image: `${siteUrl}${pictures}/og.jpg`,
    author: { "@type": "Person", name: "Saeed Aldosary", url: siteUrl },
  };

  return (
    <div className="text-[#17201B]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(app) }} />
      <main>
        <section className="bg-[#E2EFE8]">
          <div className={cn(wrap, "pt-6 pb-14 md:pb-20")}>
            <p className="flex items-center gap-3 font-medium">
              <Image src={`${base}/quran-revision/icon.webp`} alt="" width={96} height={96} className="size-10 rounded-lg" />
              {p.appName}
            </p>
            <div className="mt-8 grid items-center gap-12 md:mt-12 md:grid-cols-[1.15fr_1fr]">
              <div>
                <h1 className={cn(heading, "text-3xl leading-tight min-[360px]:text-4xl lg:text-[2.6rem] rtl:leading-snug [&:lang(bn)]:leading-snug")}>
                  {joined(p.h1)}
                </h1>
                <p className={cn(text, "mt-5 max-w-xl text-lg")}>{joined(p.lead)}</p>
                <a
                  href={quranPlayUrl(lang)}
                  className="mt-7 inline-flex min-h-13 items-center justify-center rounded-full bg-[#1F6B52] px-8 py-3 text-lg font-semibold text-white outline-offset-4 outline-[#17201B] hover:bg-[#185642] focus-visible:outline-3"
                >
                  {p.install}
                </a>
                <p className={cn(text, "mt-3 text-sm")}>{p.installNote}</p>
              </div>
              <Demo demo={p.demo} num={num} />
            </div>
          </div>
        </section>

        <section className={cn(wrap, "grid items-center gap-12 py-16 md:grid-cols-[1fr_20rem] md:py-20")}>
          <div>
            <h2 className={h2}>{p.routineTitle}</h2>
            <ol className="mt-8 grid gap-6">
              {p.routine.map((step, i) => (
                <li key={step} className={cn(text, "flex items-start gap-4 text-lg")}>
                  <span aria-hidden className="flex h-[1lh] shrink-0 items-center">
                    <span className="grid size-9 place-items-center rounded-full bg-[#E2EFE8] text-base leading-none font-semibold text-[#1F6B52]">
                      {num(i + 1)}
                    </span>
                  </span>
                  <span className="min-w-0">{step}</span>
                </li>
              ))}
            </ol>
            <p className={cn(text, "mt-8 max-w-prose")}>{p.routineMore}</p>
          </div>
          <Image src={`${pictures}/setup.webp`} alt={p.setupAlt} width={640} height={817} className="mx-auto w-full max-w-xs rounded-3xl" />
        </section>

        <section className="bg-[#F6EDD8]">
          <div className={cn(wrap, "grid items-center gap-12 py-16 md:grid-cols-[20rem_1fr] md:py-20")}>
            <Image
              src={`${pictures}/progress.webp`}
              alt={p.progressAlt}
              width={640}
              height={794}
              className="mx-auto w-full max-w-xs rounded-3xl max-md:order-last"
            />
            <div className="min-w-0">
              <h2 className={h2}>{joined(p.guideTitle)}</h2>
              <p className={cn(text, "mt-5 max-w-prose")}>{p.guide}</p>
              {p.guideTable && <Table {...p.guideTable} />}
              {p.guideList && <Checks items={p.guideList} />}
              <p className={cn(text, "mt-6 max-w-prose")}>{p.guideMore}</p>
            </div>
          </div>
        </section>

        <section className={cn(wrap, "grid gap-12 py-16 md:grid-cols-2 md:py-20")}>
          <div>
            <h2 className={h2}>{p.givesTitle}</h2>
            <Checks items={p.gives} />
          </div>
          <div>
            <h2 className={h2}>{p.knowTitle}</h2>
            <Checks items={p.know} />
            <a href={`${base}/murajaah/privacy/`} className={cn(link, text, "mt-5 inline-block py-1 font-medium")}>
              {p.privacyLink}
            </a>
          </div>
        </section>

        <section className={cn(wrap, "pb-16 md:pb-20")}>
          <h2 className={h2}>{p.faqTitle}</h2>
          <dl className="mt-6 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {p.faq.map(({ q, a }) => (
              <div key={q}>
                <dt className={cn(text, "text-lg font-semibold")}>{q}</dt>
                <dd className={cn(text, "mt-1.5")}>{a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer className="bg-[#E2EFE8]">
        <div className={cn(wrap, "space-y-6 py-10")}>
          <nav aria-label={p.languagesTitle}>
            <p className="font-medium">{p.languagesTitle}</p>
            <ul className="mt-2 flex flex-wrap gap-x-5">
              {quranLangs
                .filter((l) => l !== lang)
                .map((l) => (
                  <li key={l}>
                    <a
                      href={`${base}/quran-revision/${l}/`}
                      hrefLang={quranPages[l].hreflang}
                      lang={quranPages[l].hreflang}
                      dir={isRtl(l) ? "rtl" : "ltr"}
                      className={cn(link, "inline-block py-2")}
                    >
                      {quranPages[l].langName}
                    </a>
                  </li>
                ))}
            </ul>
          </nav>
          <p>
            <a href={lang === "ar" ? `${base}/ar/` : `${base}/`} className={cn(link, "inline-block py-2")}>
              {p.madeBy}
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
