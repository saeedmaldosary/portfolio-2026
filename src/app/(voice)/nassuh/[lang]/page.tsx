import { VoiceAppPage } from "@/components/site/voice-app-page";
import type { VoiceLang } from "@/lib/voice-app";

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  return <VoiceAppPage lang={(await params).lang as VoiceLang} />;
}
