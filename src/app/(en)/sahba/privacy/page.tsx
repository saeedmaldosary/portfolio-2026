import type { Metadata } from "next";

// Privacy policy for the Android game "Swipe Puzzles" (سحبة, "Sahba", in Arabic), a swipe-through quick puzzle game.
// Linked from the app and its Google Play listing, so the name here has to be the one the store shows.
// The list under "Data collected and shared for ads" has to say the same as the app's Data safety form on Google Play.
export const metadata: Metadata = {
  title: "Swipe Puzzles – Privacy Policy",
  description: "Privacy policy for Swipe Puzzles (Sahba), a quick puzzle game.",
  robots: { index: true, follow: true },
};

const updated = "30 December 2026";
const email = "saeedmaldosary@gmail.com";
const googleAds = "https://policies.google.com/technologies/partner-sites";

export default function SahbaPrivacy() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12 space-y-12 leading-7">
      <section className="space-y-4">
        <h1 className="text-2xl font-semibold">Swipe Puzzles – Privacy Policy</h1>
        <p className="text-sm text-muted-foreground">Last updated: {updated}</p>
        <p>
          Swipe Puzzles (in Arabic: سحبة, &quot;Sahba&quot;) is an Android puzzle game in English, Arabic and other
          languages: you swipe up through short puzzles (emoji guesses, quick quiz questions, odd one out, word
          scrambles and mental math) and tap an answer. It is made by Saeed Mohammed Saad Aldosari. This policy explains
          what data the app uses.
        </p>

        <h2 className="text-lg font-semibold">No account</h2>
        <p>
          The game has no account and no sign-up, and it never asks for your name, email or phone number. Your progress
          (score, streaks, results of the day&apos;s rounds and settings) is saved on your device, not with us, and is
          deleted from it when you uninstall the app. If you use Android&apos;s backup, Android may keep a copy in your
          Google account. All puzzles are built into the app; the game itself needs no internet connection.
        </p>

        <h2 className="text-lg font-semibold">Challenging a friend</h2>
        <p>
          When you share a round, the game makes a link that holds only the language, the five puzzles, your score and
          your time, and opens Android&apos;s system share sheet. You choose where it goes; the game does not see who
          you send it to.
        </p>

        <h2 className="text-lg font-semibold">Permissions</h2>
        <p>
          The game does not ask for access to the camera, microphone, contacts, location or your files. It uses
          vibration for small haptic feedback, which you can turn off in the game&apos;s settings. If you ask the game to
          tell you when a new round opens, it asks for permission to show notifications. Your phone makes these
          reminders itself: no push service is used and nothing is sent anywhere.
        </p>

        <h2 className="text-lg font-semibold">Ads (Google AdMob)</h2>
        <p>
          The free game shows ads from Google AdMob: a clearly labelled ad card between puzzles in the feed, an occasional
          full-screen ad at natural breaks, and optional ads you choose to watch for a hint or to keep your streak. In
          the EU, UK and similar regions the game asks for your consent first, and you can change your choice later from
          the game&apos;s settings.
        </p>

        <h2 className="text-lg font-semibold">Data collected and shared for ads</h2>
        <p>
          Through Google&apos;s ad kit and consent kit, which are part of the game, the game collects the data below and
          shares it with Google:
        </p>
        <ul className="list-disc space-y-1 ps-5">
          <li>your approximate location, worked out from your internet (IP) address</li>
          <li>
            your device&apos;s advertising ID, its app set ID and, if there are any, identifiers linked to accounts signed
            in on the device
          </li>
          <li>how you use the game and its ads: app opens, taps and video views</li>
          <li>crash logs</li>
          <li>other diagnostic data, such as launch time and energy use</li>
        </ul>
        <p>
          Google uses this data to show and measure ads, for analytics and to prevent fraud. It is sent encrypted, and
          Google keeps and deletes it under its own privacy policy. Apart from this, the game collects nothing. We run
          no server for this game, so none of this data comes to us; we see only totals in Google&apos;s ad reports. You
          can reset or delete your advertising ID, or turn off ad personalization, in your Android settings. Learn more:{" "}
          <a className="underline break-words" href={googleAds}>
            {googleAds}
          </a>
        </p>

        <h2 className="text-lg font-semibold">Rating the game</h2>
        <p>
          If you rate the game, in Google Play&apos;s rating card inside the game or on its Google Play page, your rating
          and what you write go to Google Play. The game itself does not see them.
        </p>

        <h2 className="text-lg font-semibold">Children</h2>
        <p>The game is made for a general audience aged 13 and over and is not directed at children under 13.</p>

        <h2 className="text-lg font-semibold">Changes and contact</h2>
        <p>
          If this policy changes, the new version will be posted on this page with a new date. Questions:{" "}
          <a className="underline" href={`mailto:${email}`}>
            {email}
          </a>
        </p>
      </section>

      <section dir="rtl" lang="ar" className="space-y-4 border-t pt-10" style={{ fontFamily: "var(--font-arabic)" }}>
        <h2 className="text-2xl font-semibold">سحبة – سياسة الخصوصية</h2>
        <p className="text-sm text-muted-foreground">آخر تحديث: ٣٠ ديسمبر ٢٠٢٦</p>
        <p>
          «سحبة» (واسمها بالإنجليزي Swipe Puzzles) لعبة ألغاز سريعة على أندرويد بالعربي والإنجليزي ولغات أخرى: تسحب لفوق
          وتطلع لك ألغاز قصيرة (خمّن من الإيموجي، أسئلة معلومات سريعة، مين المختلف، ترتيب الحروف، وحساب ذهني) وتختار الجواب
          بلمسة. من تطوير سعيد محمد سعد الدوسري. توضح هذه الصفحة البيانات التي يستخدمها التطبيق.
        </p>

        <h3 className="text-lg font-semibold">بدون حساب</h3>
        <p>
          اللعبة بدون حساب أو تسجيل، ولا تطلب اسمك أو بريدك أو رقم جوالك. تقدّمك (النقاط والسلاسل ونتائج جولات اليوم
          والإعدادات) محفوظ على جهازك وليس عندنا، ويُحذف منه عند حذف التطبيق. وإذا كنت مفعّل النسخ الاحتياطي في أندرويد،
          ممكن يحفظ أندرويد نسخة منه في حسابك في Google. كل الألغاز موجودة داخل التطبيق، واللعبة نفسها ما تحتاج إنترنت.
        </p>

        <h3 className="text-lg font-semibold">تحدّي صديق</h3>
        <p>
          لما تشارك جولة تسوي اللعبة رابط فيه فقط اللغة والألغاز الخمسة ونتيجتك ووقتك، وتفتح قائمة المشاركة حقت أندرويد.
          أنت تختار وين ترسله، واللعبة ما تعرف لمين أرسلته.
        </p>

        <h3 className="text-lg font-semibold">الأذونات</h3>
        <p>
          اللعبة لا تطلب الوصول إلى الكاميرا أو الميكروفون أو جهات الاتصال أو الموقع أو ملفاتك. تستخدم الاهتزاز الخفيف فقط،
          وتقدر توقفه من الإعدادات. وإذا طلبت من اللعبة تنبّهك مع كل جولة جديدة، تطلب منك إذن الإشعارات. هذي التنبيهات
          يسويها جوالك نفسه: بدون خدمة إشعارات خارجية وبدون إرسال أي شي لأي مكان.
        </p>

        <h3 className="text-lg font-semibold">الإعلانات (Google AdMob)</h3>
        <p>
          تعرض النسخة المجانية إعلانات من Google AdMob: بطاقة إعلان واضحة بين الألغاز، وإعلان بملء الشاشة أحيانًا في
          الاستراحات الطبيعية، وإعلانات اختيارية تشاهدها إذا حبيت للحصول على تلميح أو للحفاظ على سلسلتك. في الاتحاد
          الأوروبي والمملكة المتحدة تطلب اللعبة موافقتك أولًا، وتقدر تغيّر اختيارك لاحقًا من الإعدادات.
        </p>

        <h3 className="text-lg font-semibold">البيانات التي تُجمع وتُشارك من أجل الإعلانات</h3>
        <p>
          عن طريق أداة الإعلانات وأداة الموافقة من Google، وهما جزء من اللعبة، تجمع اللعبة البيانات التالية وتشاركها مع
          Google:
        </p>
        <ul className="list-disc space-y-1 ps-5">
          <li>موقعك التقريبي من عنوان الإنترنت (IP)</li>
          <li>معرّف الإعلانات ومعرّف مجموعة التطبيقات في جهازك، ومعرّفات مرتبطة بالحسابات المسجّلة في الجهاز إن وُجدت</li>
          <li>طريقة استخدامك للعبة والإعلانات: فتح اللعبة والضغطات ومشاهدات الفيديو</li>
          <li>سجلات الأعطال</li>
          <li>بيانات تشخيص أخرى، مثل سرعة فتح اللعبة واستهلاك الطاقة</li>
        </ul>
        <p>
          تستخدم Google هذه البيانات لعرض الإعلانات وقياسها وللإحصاءات ومنع الاحتيال. تُرسل مشفّرة، وتحتفظ بها Google
          وتحذفها حسب سياسة الخصوصية عندها. وغير ذلك لا تجمع اللعبة أي شيء. وما عندنا خادم لهذي اللعبة، فما يوصلنا شيء من
          هذه البيانات، ونشوف فقط الأرقام الإجمالية في تقارير إعلانات Google. تقدر تعيد ضبط معرّف الإعلانات أو تحذفه أو توقف
          تخصيص الإعلانات من إعدادات أندرويد. للمزيد:{" "}
          <a className="underline break-words" href={googleAds} dir="ltr">
            {googleAds}
          </a>
        </p>

        <h3 className="text-lg font-semibold">تقييم اللعبة</h3>
        <p>
          إذا قيّمت اللعبة، من بطاقة التقييم حقت Google Play داخل اللعبة أو من صفحتها في Google Play، يروح تقييمك واللي
          تكتبه إلى Google Play. واللعبة نفسها ما تشوفه.
        </p>

        <h3 className="text-lg font-semibold">الأطفال</h3>
        <p>اللعبة موجّهة لجمهور عام من عمر ١٣ سنة فأكثر، وليست موجّهة للأطفال دون ١٣ سنة.</p>

        <h3 className="text-lg font-semibold">التعديلات والتواصل</h3>
        <p>
          عند تعديل هذه السياسة تُنشر النسخة الجديدة في هذه الصفحة بتاريخ جديد. للاستفسار:{" "}
          <a className="underline" href={`mailto:${email}`} dir="ltr">
            {email}
          </a>
        </p>
      </section>
    </main>
  );
}
