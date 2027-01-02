import type { Metadata } from "next";

const title = "Toydle – Support";
const description = "Help for parents with the Toydle toy sorting game, and how to reach its developer.";

// Support page for the game "Toydle". It is the Support URL of its App Store listing.
// The facts come from the game's code (toydle-app repo: src/lib/store.tsx, ads.ts, sound.ts, src/app/settings.tsx): change both together.
// The iPhone and iPad version differs (no ads, no year of birth): branch ios-kids, src/lib/ads.ios.ts and edition.ios.ts.
export const metadata: Metadata = {
  title,
  description,
  robots: { index: true, follow: true },
  // Without these two, the page would take over the home page's address and preview from the layout.
  alternates: { canonical: "/toydle/support/" },
  openGraph: { type: "website", title, description, url: "/toydle/support/" },
};

const email = "saeedmaldosary@gmail.com";
const privacy = "/toydle/privacy/";

export default function ToydleSupport() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12 space-y-12 leading-7">
      <section className="space-y-4">
        <h1 className="text-2xl font-semibold">Toydle – Support</h1>
        <p>
          Toydle is a game for children and families: you tidy toys on the shelves of a toy shop. It is made by Saeed Mohammed Saad Aldosari. This page is for parents. Where the Android version and the iPhone and iPad version differ, it says so.
        </p>

        <h2 className="text-lg font-semibold">Contact</h2>
        <p>
          For a problem or a question, a grown-up can write to{" "}
          <a className="underline" href={`mailto:${email}`}>
            {email}
          </a>
          . Please tell us:
        </p>
        <ul className="list-disc space-y-1 ps-5">
          <li>which phone or tablet you have</li>
          <li>the version of the game, if you can find it in your device&apos;s settings</li>
          <li>what happened, and in which level</li>
        </ul>
        <p>Please do not send your child&apos;s name, age or photo. We do not need them to help you.</p>

        <h2 className="text-lg font-semibold">Where is my child&apos;s progress kept?</h2>
        <p>
          On your device. There is no account. Updating the game keeps the progress, but deleting the game deletes it. If your device makes its own backups, a copy may be in there. We have no copy, so we cannot bring it back.
        </p>

        <h2 className="text-lg font-semibold">How do I open the settings?</h2>
        <p>
          Tap the gear at the top of the game&apos;s first screen and answer the multiplication question. The question is there to keep small children out of the settings.
        </p>

        <h2 className="text-lg font-semibold">How do I turn off the sound, the music or the vibration?</h2>
        <p>
          Open the settings. Sounds and music each have their own switch. The switch for sounds also turns off the vibration. On an iPhone, the game is silent too when the phone is in silent mode.
        </p>

        <h2 className="text-lg font-semibold">Which languages does the game have?</h2>
        <p>
          English and Arabic. The game starts in Arabic if your device is set to Arabic, and in English otherwise. You can change the language in the settings.
        </p>

        <h2 className="text-lg font-semibold">Does the game cost anything?</h2>
        <p>
          No. It is free, and there is nothing to buy. The Android version has ads. Some of its video ads are optional and give something in the game, such as a hint. The iPhone and iPad version has no ads.
        </p>

        <h2 className="text-lg font-semibold">Why does the game ask for a year of birth?</h2>
        <p>
          Only the Android version asks, the first time it opens, so that ads are handled correctly for children. The year is not saved and not sent to us. Only the age group (child, teen or adult) is kept on the device. The iPhone and iPad version does not ask.
        </p>

        <h2 className="text-lg font-semibold">My child is stuck in a level</h2>
        <p>
          Tap the owl at the top of the level, then &ldquo;Mix the toys&rdquo;. It is free and can be used as often as needed. There is no timer, and a level cannot be lost.
        </p>

        <h2 className="text-lg font-semibold">The game stops, or an ad on Android does not close</h2>
        <p>
          Close the game completely and open it again. Finished levels are saved. A level that was not finished starts again from its beginning. Levels do not need an internet connection. If it happens again, write to us before you delete the game, because deleting it also deletes the progress.
        </p>

        <h2 className="text-lg font-semibold">Privacy</h2>
        <p>
          Read the{" "}
          <a className="underline" href={privacy}>
            Toydle privacy policy
          </a>
          .
        </p>
      </section>

      <section dir="rtl" lang="ar" className="space-y-4 border-t pt-10" style={{ fontFamily: "var(--font-arabic)" }}>
        <h2 className="text-2xl font-semibold">Toydle – الدعم والمساعدة</h2>
        <p>
          لعبة Toydle للأطفال والعائلة: ترتب الألعاب على رفوف محل الألعاب. من تطوير سعيد محمد سعد الدوسري. هذه الصفحة للأهل. وإذا اختلفت نسخة أندرويد عن نسخة الآيفون والآيباد، نوضح لك الفرق.
        </p>

        <h3 className="text-lg font-semibold">التواصل</h3>
        <p>
          إذا واجهتكم مشكلة أو عندكم سؤال، يقدر أحد الكبار يراسلنا على{" "}
          <a className="underline" href={`mailto:${email}`} dir="ltr">
            {email}
          </a>{" "}
          ويكتب لنا:
        </p>
        <ul className="list-disc space-y-1 ps-5">
          <li>نوع الجوال أو الجهاز اللوحي عندكم</li>
          <li>رقم إصدار اللعبة، إذا لقيته في إعدادات جهازك</li>
          <li>وش صار معكم، وفي أي مرحلة</li>
        </ul>
        <p>لا ترسل اسم طفلك أو عمره أو صورته من فضلك. ما نحتاجها عشان نساعدك.</p>

        <h3 className="text-lg font-semibold">وين ينحفظ تقدّم طفلي؟</h3>
        <p>
          على جهازك. وما فيه حساب. تحديث اللعبة ما يأثر على التقدّم، لكن إذا حذفت اللعبة ينحذف معها. وإذا كان جهازك يسوي نسخ احتياطي، ممكن تكون فيه نسخة من التقدّم. إحنا ما عندنا نسخة منه، فما نقدر نرجّعه لك.
        </p>

        <h3 className="text-lg font-semibold">كيف أفتح الإعدادات؟</h3>
        <p>
          اضغط على الترس فوق في أول شاشة في اللعبة، وجاوب على سؤال الضرب. السؤال موجود عشان ما يدخل الأطفال الصغار على الإعدادات.
        </p>

        <h3 className="text-lg font-semibold">كيف أوقف الصوت أو الموسيقى أو الاهتزاز؟</h3>
        <p>
          افتح الإعدادات، وتلقى مفتاح للأصوات ومفتاح للموسيقى. ومفتاح الأصوات يوقف الاهتزاز بعد. وعلى الآيفون، تسكت اللعبة أيضًا إذا كان الجوال على الوضع الصامت.
        </p>

        <h3 className="text-lg font-semibold">وش اللغات الموجودة في اللعبة؟</h3>
        <p>
          الإنجليزي والعربي. تبدأ اللعبة بالعربي إذا كان جهازك بالعربي، وغير كذا تبدأ بالإنجليزي. وتقدر تغيّر اللغة من الإعدادات.
        </p>

        <h3 className="text-lg font-semibold">هل اللعبة بفلوس؟</h3>
        <p>
          لا. اللعبة مجانية، وما فيها أي شي للشراء. نسخة أندرويد فيها إعلانات. وبعض إعلانات الفيديو فيها اختيارية وتعطي شي داخل اللعبة، مثل تلميح. أما نسخة الآيفون والآيباد فما فيها إعلانات.
        </p>

        <h3 className="text-lg font-semibold">ليش تسأل اللعبة عن سنة الميلاد؟</h3>
        <p>
          نسخة أندرويد فقط هي اللي تسأل، أول ما تفتحها، عشان تكون الإعلانات مضبوطة للأطفال. السنة ما تنحفظ وما تنرسل لنا. تبقى على الجهاز الفئة العمرية فقط (طفل أو مراهق أو بالغ). أما نسخة الآيفون والآيباد فما تسأل.
        </p>

        <h3 className="text-lg font-semibold">طفلي علّق في مرحلة</h3>
        <p>
          اضغط على البومة فوق في المرحلة، وبعدها «اخلط الألعاب». هذا مجاني، وتقدر تستخدمه كل ما احتجت. ما فيه وقت محدد، وما فيه خسارة في المراحل.
        </p>

        <h3 className="text-lg font-semibold">اللعبة توقفت، أو إعلان على أندرويد ما يتقفل</h3>
        <p>
          أغلق اللعبة تمامًا وافتحها من جديد. المراحل اللي خلصت محفوظة. والمرحلة اللي ما خلصت تبدأ من أولها. والمراحل ما تحتاج إنترنت. إذا تكررت المشكلة، راسلنا قبل ما تحذف اللعبة، لأن حذفها يحذف التقدّم بعد.
        </p>

        <h3 className="text-lg font-semibold">الخصوصية</h3>
        <p>
          اقرأ{" "}
          <a className="underline" href={privacy}>
            سياسة خصوصية Toydle
          </a>
          .
        </p>
      </section>
    </main>
  );
}
