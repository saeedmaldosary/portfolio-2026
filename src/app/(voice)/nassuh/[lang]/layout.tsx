import "../../../globals.css";
import type { Metadata } from "next";
import { Almarai, Geist, Readex_Pro } from "next/font/google";
import { voiceLangs, voicePages, type VoiceLang, type VoicePage } from "@/lib/voice-app";

const siteUrl = process.env.SITE_URL ?? "https://saeedmaldosary.com";
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// The site's text fonts, and for headings Readex Pro, the lettering of the app's store pictures (Latin and Arabic).
// One layout serves every language, so nothing is preloaded: a page downloads only the letters it shows.
// Japanese and Korean use the visitor's own system font.
const geist = Geist({ preload: false });
const almarai = Almarai({ weight: ["400", "700"], preload: false });
const readex = Readex_Pro({ preload: false });

type Props = { params: Promise<{ lang: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => voiceLangs.map((lang) => ({ lang }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as VoiceLang;
  const p: VoicePage = voicePages[lang];
  const url = `${base}/nassuh/${lang}/`;
  const languages = Object.fromEntries(voiceLangs.map((l) => [voicePages[l].hreflang, `${base}/nassuh/${l}/`]));
  return {
    metadataBase: new URL(siteUrl),
    title: p.title,
    description: p.description,
    icons: { icon: `${base}/favicon.svg` },
    alternates: { canonical: url, languages: { ...languages, "x-default": `${base}/nassuh/en/` } },
    openGraph: {
      type: "website",
      title: p.title,
      description: p.description,
      url,
      locale: p.ogLocale,
      images: [{ url: `${base}/nassuh/${lang}/og.jpg`, width: 1024, height: 500, alt: p.appName }],
    },
    twitter: { card: "summary_large_image" },
  };
}

// Always the light look, like the app itself: no theme switch here, so no script of ours runs on these pages.
export default async function Layout({ children, params }: Props & { children: React.ReactNode }) {
  const lang = (await params).lang as VoiceLang;
  const ar = lang === "ar";
  return (
    <html
      lang={voicePages[lang].hreflang}
      dir={ar ? "rtl" : "ltr"}
      className="antialiased [&:lang(ja)]:[word-break:auto-phrase] [&:lang(ko)]:break-keep"
      style={
        {
          "--font-main": ar ? almarai.style.fontFamily : geist.style.fontFamily,
          "--font-heading": readex.style.fontFamily,
        } as React.CSSProperties
      }
    >
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
