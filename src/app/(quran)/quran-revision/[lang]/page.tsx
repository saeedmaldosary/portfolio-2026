import { QuranAppPage } from "@/components/site/quran-app-page";
import type { QuranLang } from "@/lib/quran-app";

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  return <QuranAppPage lang={(await params).lang as QuranLang} />;
}
