import "../../../globals.css";
import type { Metadata } from "next";
import { Almarai, Anek_Bangla, Geist, Noto_Nastaliq_Urdu, Readex_Pro } from "next/font/google";
import { isRtl, quranLangs, quranPages, type QuranLang, type QuranPage } from "@/lib/quran-app";

const siteUrl = process.env.SITE_URL ?? "https://saeedmaldosary.com";
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// The site's text fonts, and for headings Readex Pro, the lettering of the app's store pictures (Latin and Arabic).
// Urdu and Bengali have one font each for text and headings: Nastaliq is the hand Urdu readers are used to.
// One layout serves every language, so nothing is preloaded: a page downloads only the letters it shows.
const geist = Geist({ preload: false });
const almarai = Almarai({ weight: ["400", "700"], preload: false });
const readex = Readex_Pro({ preload: false });
const nastaliq = Noto_Nastaliq_Urdu({ preload: false });
const bangla = Anek_Bangla({ preload: false });

const latin = { main: geist.style.fontFamily, heading: readex.style.fontFamily };
const fonts: Partial<Record<QuranLang, typeof latin>> = {
  ar: { main: almarai.style.fontFamily, heading: readex.style.fontFamily },
  ur: { main: nastaliq.style.fontFamily, heading: nastaliq.style.fontFamily },
  bn: { main: bangla.style.fontFamily, heading: bangla.style.fontFamily },
};

type Props = { params: Promise<{ lang: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => quranLangs.map((lang) => ({ lang }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as QuranLang;
  const p: QuranPage = quranPages[lang];
  const url = `${base}/quran-revision/${lang}/`;
  const languages = Object.fromEntries(quranLangs.map((l) => [quranPages[l].hreflang, `${base}/quran-revision/${l}/`]));
  return {
    metadataBase: new URL(siteUrl),
    title: p.title,
    description: p.description,
    icons: { icon: `${base}/favicon.svg` },
    alternates: { canonical: url, languages: { ...languages, "x-default": `${base}/quran-revision/en/` } },
    openGraph: {
      type: "website",
      title: p.title,
      description: p.description,
      url,
      locale: p.ogLocale,
      images: [{ url: `${base}/quran-revision/${lang}/og.jpg`, width: 1024, height: 500, alt: p.appName }],
    },
    twitter: { card: "summary_large_image" },
  };
}

// Always the light look: no theme switch here, so no script of ours runs on these pages.
export default async function Layout({ children, params }: Props & { children: React.ReactNode }) {
  const lang = (await params).lang as QuranLang;
  const { main, heading } = fonts[lang] ?? latin;
  return (
    <html
      lang={quranPages[lang].hreflang}
      dir={isRtl(lang) ? "rtl" : "ltr"}
      className="antialiased [&:is(:lang(bn),:lang(ur))]:[word-spacing:0.12em]"
      style={{ "--font-main": main, "--font-heading": heading } as React.CSSProperties}
    >
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
