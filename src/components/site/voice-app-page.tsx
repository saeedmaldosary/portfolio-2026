import { Check, Play } from "lucide-react";
import Image from "next/image";
import { Fragment } from "react";
import { cn } from "@/lib/utils";
import { playUrl, voiceLangs, voicePages, type VoiceLang, type VoicePage } from "@/lib/voice-app";

const siteUrl = process.env.SITE_URL ?? "https://saeedmaldosary.com";
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// The app's own colors: sun #FFC633, ink #2A1840, grape #6A35C9, lilac #EEE6FF, pale sun #FFEFB8
const heading = "font-(family-name:--font-heading) font-semibold tracking-tight rtl:tracking-normal text-balance";
const h2 = cn(heading, "text-2xl leading-snug md:text-3xl");
const wrap = "mx-auto max-w-5xl px-5";

/** Heights of the sound bars, as in the store pictures. */
const bars = [10, 18, 28, 16, 34, 24, 40, 30, 20, 36, 26, 14, 30, 22, 38, 18];

function InstallButton({ lang, label }: { lang: VoiceLang; label: string }) {
  return (
    <a
      href={playUrl(lang)}
      className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#6A35C9] px-7 py-3 text-lg font-semibold text-white outline-offset-4 outline-[#2A1840] hover:bg-[#5727AD] focus-visible:outline-3"
    >
      {label}
    </a>
  );
}

/** A voice message and the text it becomes: what the app does, in the shapes of the app. */
function Example({ label, time, text }: VoicePage["example"]) {
  return (
    <figure className="w-full max-w-md justify-self-center">
      <figcaption className="mb-3 text-sm">{label}</figcaption>
      <div
        aria-hidden
        className="flex w-fit items-center gap-4 rounded-full rounded-es-lg bg-white py-3 ps-3 pe-6 shadow-[0_10px_24px_rgb(42_24_64/0.16)]"
      >
        <span className="grid size-12 place-items-center rounded-full bg-[#6A35C9] text-white">
          <Play className="size-5 fill-current rtl:-scale-x-100" />
        </span>
        <span className="flex items-center gap-1">
          {bars.map((height, i) => (
            <i key={i} className="w-1 rounded-full bg-[#2A1840]" style={{ height }} />
          ))}
        </span>
        <span className="text-sm font-medium">{time}</span>
      </div>
      <blockquote className="ms-6 mt-4 rounded-3xl rounded-se-md bg-[#2A1840] p-6 text-lg leading-relaxed text-white">
        {text}
      </blockquote>
    </figure>
  );
}

function Checks({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed">
          <Check aria-hidden className="mt-1 size-5 shrink-0 text-[#6A35C9]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function VoiceAppPage({ lang }: { lang: VoiceLang }) {
  const p: VoicePage = voicePages[lang];
  const pictures = `${base}/nassuh/${lang}`;

  // Only facts that stay true: no price, version, rating or review.
  const app = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: p.appName,
    description: p.does.join(" "),
    operatingSystem: "Android",
    applicationCategory: "UtilitiesApplication",
    inLanguage: voiceLangs.map((l) => voicePages[l].hreflang),
    url: `${siteUrl}${base}/nassuh/${lang}/`,
    installUrl: `https://play.google.com/store/apps/details?id=com.saldosary.nassuh&hl=${p.hreflang}`,
    image: `${siteUrl}${pictures}/og.jpg`,
    author: { "@type": "Person", name: "Saeed Aldosary", url: siteUrl },
  };

  return (
    <div className="text-[#2A1840]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(app) }} />
      <main>
        <section className="bg-[#FFC633]">
          <div className={cn(wrap, "pt-6 pb-14 md:pb-20")}>
            <p className="flex items-center gap-3 font-medium">
              <Image src={`${base}/nassuh/icon.webp`} alt="" width={96} height={96} className="size-10 rounded-lg shadow-sm" />
              {p.appName}
            </p>
            <div className="mt-10 grid items-center gap-12 md:mt-14 md:grid-cols-2">
              <div>
                <h1 className={cn(heading, "text-3xl leading-tight min-[360px]:text-4xl rtl:leading-snug md:text-5xl")}>{p.h1}</h1>
                <p className="mt-5 max-w-xl text-lg leading-relaxed">{p.lead}</p>
                <div className="mt-8">
                  <InstallButton lang={lang} label={p.install} />
                </div>
                <p className="mt-3 text-sm">{p.installNote}</p>
              </div>
              <Example {...p.example} />
            </div>
          </div>
        </section>

        <section className={cn(wrap, "py-16 md:py-20")}>
          <h2 className={h2}>{p.waysTitle}</h2>
          <p className="mt-4 max-w-prose text-lg leading-relaxed">{p.waysIntro}</p>
          <div className="mt-10 grid gap-x-12 gap-y-9 md:grid-cols-2">
            {p.ways.map(({ name, text }) => (
              <div key={name} className="border-t-2 border-[#FFC633] pt-4">
                <h3 className="text-lg leading-snug font-semibold text-balance">{name}</h3>
                <p className="mt-2 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 max-w-prose space-y-2 text-sm leading-relaxed">
            <p>
              {p.sourcesTitle}{" "}
              {p.sources.map(({ name, url }, i) => (
                <Fragment key={url}>
                  {i > 0 && (lang === "ar" ? "، " : lang === "ja" ? "、" : ", ")}
                  <a href={url} className="text-[#6A35C9] underline underline-offset-4 hover:text-[#2A1840]">
                    {name}
                  </a>
                </Fragment>
              ))}
            </p>
            <p>{p.independent}</p>
          </div>
        </section>

        <section className="bg-[#FFF8E3]">
          <div className={cn(wrap, "grid items-center gap-12 py-16 md:grid-cols-[1fr_20rem] md:py-20")}>
            <div>
              <h2 className={h2}>{p.stepsTitle}</h2>
              <ol className="mt-8 grid gap-6">
                {p.steps.map((step, i) => (
                  <li key={step} className="flex items-start gap-4 text-lg leading-relaxed">
                    <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-[#FFC633] font-semibold">
                      {(i + 1).toLocaleString(lang === "ar" ? "ar-SA" : "en")}
                    </span>
                    <span className="pt-1.5">{step}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-8 leading-relaxed">{p.stepsMore}</p>

              <h2 className={cn(h2, "mt-14")}>{p.doesTitle}</h2>
              <Checks items={p.does} />
            </div>
            <Image src={`${pictures}/steps.webp`} alt={p.stepsAlt} width={640} height={827} className="mx-auto w-full max-w-xs rounded-3xl" />
          </div>
        </section>

        <section className="bg-[#EEE6FF]">
          <div className={cn(wrap, "grid items-center gap-12 py-16 md:grid-cols-[20rem_1fr] md:py-20")}>
            <Image
              src={`${pictures}/plus.webp`}
              alt={p.plusAlt}
              width={640}
              height={971}
              className="mx-auto w-full max-w-xs rounded-3xl max-md:order-last"
            />
            <div className="grid gap-12">
              <div>
                <h2 className={h2}>{p.freeTitle}</h2>
                <Checks items={p.free} />
              </div>
              <div>
                <h2 className={h2}>{p.plusTitle}</h2>
                <Checks items={p.plus} />
                <p className="mt-5 leading-relaxed">{p.plusPay}</p>
              </div>
            </div>
          </div>
        </section>

        <section className={cn(wrap, "grid gap-12 py-16 md:grid-cols-2 md:py-20")}>
          <div>
            <h2 className={h2}>{p.privacyTitle}</h2>
            <Checks items={p.privacy} />
            <a href={`${base}/nassuh/privacy/`} className="mt-5 inline-block py-1 font-medium text-[#6A35C9] underline underline-offset-4">
              {p.privacyLink}
            </a>
          </div>
          <div>
            <h2 className={h2}>{p.faqTitle}</h2>
            <dl className="mt-6 space-y-7">
              {p.faq.map(({ q, a }) => (
                <div key={q}>
                  <dt className="text-lg font-semibold">{q}</dt>
                  <dd className="mt-1.5 leading-relaxed">{a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="bg-[#FFC633]">
          <div className={cn(wrap, "py-14 text-center")}>
            <p className={h2}>{p.closing}</p>
            <div className="mt-6">
              <InstallButton lang={lang} label={p.install} />
            </div>
            <p className="mt-3 text-sm">{p.installNote}</p>
          </div>
        </section>
      </main>

      <footer className={cn(wrap, "space-y-6 py-10")}>
        <nav aria-label={p.languagesTitle}>
          <p className="font-medium">{p.languagesTitle}</p>
          <ul className="mt-2 flex flex-wrap gap-x-5">
            {voiceLangs
              .filter((l) => l !== lang)
              .map((l) => (
                <li key={l}>
                  <a
                    href={`${base}/nassuh/${l}/`}
                    hrefLang={voicePages[l].hreflang}
                    lang={voicePages[l].hreflang}
                    className="inline-block py-2 underline underline-offset-4 hover:text-[#6A35C9]"
                  >
                    {voicePages[l].langName}
                  </a>
                </li>
              ))}
          </ul>
        </nav>
        <p>
          <a href={lang === "ar" ? `${base}/ar/` : `${base}/`} className="inline-block py-2 underline underline-offset-4 hover:text-[#6A35C9]">
            {p.madeBy}
          </a>
        </p>
      </footer>
    </div>
  );
}
