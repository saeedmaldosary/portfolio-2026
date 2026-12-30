import type { Metadata } from "next";

const title = "Needlia – Support";
const description = "Help with the Needlia thread puzzle game, and how to reach its developer.";

// Support page for the game "Needlia" (Android, iPhone, iPad). It is the Support URL of its App Store listing.
// The facts come from the game's code (needlia-app repo: src/lib/store.tsx, ads.ts, sound.ts): change both together.
export const metadata: Metadata = {
  title,
  description,
  robots: { index: true, follow: true },
  // Without these two, the page would take over the home page's address and preview from the layout.
  alternates: { canonical: "/needlia/support/" },
  openGraph: { type: "website", title, description, url: "/needlia/support/" },
};

const email = "saeedmaldosary@gmail.com";
const privacy = "/needlia/privacy/";

export default function NeedliaSupport() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12 space-y-12 leading-7">
      <section className="space-y-4">
        <h1 className="text-2xl font-semibold">Needlia – Support</h1>
        <p>
          Needlia is a puzzle game for Android, iPhone and iPad: you pull threads off a cloth to uncover the cross-stitch picture under them. It is made by Saeed Mohammed Saad Aldosari.
        </p>

        <h2 className="text-lg font-semibold">Contact</h2>
        <p>
          For a problem or a question, write to{" "}
          <a className="underline" href={`mailto:${email}`}>
            {email}
          </a>
          . Please tell us:
        </p>
        <ul className="list-disc space-y-1 ps-5">
          <li>which iPhone, iPad or Android device you have</li>
          <li>the version of the game, if you can find it in your device&apos;s settings</li>
          <li>what happened, and in which level</li>
        </ul>

        <h2 className="text-lg font-semibold">Where is my progress kept?</h2>
        <p>
          Only on your device. There is no account. Updating the game keeps your progress, but deleting the game deletes it. We have no copy, so we cannot bring it back.
        </p>

        <h2 className="text-lg font-semibold">How do I turn off the sound or the vibration?</h2>
        <p>
          Open Settings in the game. Sounds, music and vibration each have their own switch. If you hear nothing on an iPhone, check that it is not in silent mode: the game is silent then too.
        </p>

        <h2 className="text-lg font-semibold">Does the game cost anything?</h2>
        <p>
          No. It is free with ads, and there is nothing to buy. Some video ads are optional and give you something in the game, such as a hint.
        </p>

        <h2 className="text-lg font-semibold">A level does not load</h2>
        <p>
          Close the game completely and open it again. The threads you already pulled stay pulled. Levels do not need an internet connection. If it happens again, write to us before you delete the game, because deleting it also deletes your progress.
        </p>

        <h2 className="text-lg font-semibold">An ad does not close</h2>
        <p>
          The close button of some ads appears only after a few seconds. If it does not appear, close the game completely and open it again: your progress is saved. If you can, send us a screenshot of the ad.
        </p>

        <h2 className="text-lg font-semibold">Privacy</h2>
        <p>
          Read the{" "}
          <a className="underline" href={privacy}>
            Needlia privacy policy
          </a>
          .
        </p>
      </section>

      <section dir="rtl" lang="ar" className="space-y-4 border-t pt-10" style={{ fontFamily: "var(--font-arabic)" }}>
        <h2 className="text-2xl font-semibold">نيدليا (Needlia) – الدعم والمساعدة</h2>
        <p>
          «نيدليا» لعبة ألغاز على أندرويد والآيفون والآيباد: تسحب الخيوط عن القماش وتطلع لك الصورة المطرزة تحتها. من تطوير سعيد محمد سعد الدوسري.
        </p>

        <h3 className="text-lg font-semibold">التواصل</h3>
        <p>
          إذا واجهتك مشكلة أو عندك سؤال، راسلنا على{" "}
          <a className="underline" href={`mailto:${email}`} dir="ltr">
            {email}
          </a>{" "}
          واكتب لنا:
        </p>
        <ul className="list-disc space-y-1 ps-5">
          <li>نوع جهازك: أي آيفون أو آيباد أو جهاز أندرويد</li>
          <li>رقم إصدار اللعبة، إذا لقيته في إعدادات جهازك</li>
          <li>وش صار معك، وفي أي مرحلة</li>
        </ul>

        <h3 className="text-lg font-semibold">وين ينحفظ تقدّمي؟</h3>
        <p>
          على جهازك فقط، وبدون حساب. تحديث اللعبة ما يأثر على تقدّمك، لكن إذا حذفت اللعبة ينحذف معها. ما عندنا نسخة منه، فما نقدر نرجّعه لك.
        </p>

        <h3 className="text-lg font-semibold">كيف أوقف الصوت أو الاهتزاز؟</h3>
        <p>
          افتح الإعدادات داخل اللعبة، وتلقى مفتاح للأصوات ومفتاح للموسيقى ومفتاح للاهتزاز. وإذا ما تسمع شي على الآيفون، تأكد إنه مو على الوضع الصامت، لأن اللعبة تسكت معه.
        </p>

        <h3 className="text-lg font-semibold">هل اللعبة بفلوس؟</h3>
        <p>
          لا. اللعبة مجانية وفيها إعلانات، وما فيها أي شي للشراء. وبعض إعلانات الفيديو اختيارية وتعطيك شي داخل اللعبة، مثل تلميح.
        </p>

        <h3 className="text-lg font-semibold">المرحلة ما تفتح</h3>
        <p>
          أغلق اللعبة تمامًا وافتحها من جديد. الخيوط اللي سحبتها تبقى مسحوبة. والمراحل ما تحتاج إنترنت. إذا تكررت المشكلة، راسلنا قبل ما تحذف اللعبة، لأن حذفها يحذف تقدّمك.
        </p>

        <h3 className="text-lg font-semibold">الإعلان ما يتقفل</h3>
        <p>
          بعض الإعلانات ما يطلع فيها زر الإغلاق إلا بعد ثواني. إذا ما طلع، أغلق اللعبة تمامًا وافتحها من جديد، وتقدّمك محفوظ. وإذا قدرت، أرسل لنا صورة للشاشة وفيها الإعلان.
        </p>

        <h3 className="text-lg font-semibold">الخصوصية</h3>
        <p>
          اقرأ{" "}
          <a className="underline" href={privacy}>
            سياسة خصوصية نيدليا
          </a>
          .
        </p>
      </section>
    </main>
  );
}
