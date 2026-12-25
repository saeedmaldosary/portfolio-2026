import { Mail } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { links, t, type Lang } from "@/lib/content";
import { Section } from "./section";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function Contact({ lang }: { lang: Lang }) {
  const c = t[lang];

  return (
    <Section id="contact" title={c.contactTitle} subtitle={c.contactBody}>
      <a href={links.email} dir="ltr" className={buttonVariants({ size: "lg" })}>
        <Mail /> {links.emailText}
      </a>
      {/* The way from the home page to the voice-note pages, for visitors and for search engines */}
      <p className="mt-10 text-sm text-muted-foreground">
        <a href={`${base}/nassuh/${lang}/`} className="inline-block py-2 underline underline-offset-4 hover:text-foreground">
          {c.appLink}
        </a>
      </p>
    </Section>
  );
}
