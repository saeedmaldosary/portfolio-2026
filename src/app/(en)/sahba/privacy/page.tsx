import type { Metadata } from "next";

// Privacy policy for the Android game "Sahba" (سحبة), a swipe-through quick puzzle game. Linked from the app and its Google Play listing.
export const metadata: Metadata = {
  title: "Sahba – Privacy Policy",
  description: "Privacy policy for the Sahba quick puzzle game.",
  robots: { index: true, follow: true },
};

const updated = "13 December 2026";
const email = "saeedmaldosary@gmail.com";
const googleAds = "https://policies.google.com/technologies/partner-sites";

export default function SahbaPrivacy() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12 space-y-12 leading-7">
      <section className="space-y-4">
        <h1 className="text-2xl font-semibold">Sahba – Privacy Policy</h1>
        <p className="text-sm text-muted-foreground">Last updated: {updated}</p>
        <p>
          Sahba (سحبة) is an Android puzzle game in Arabic and English: you swipe up through short puzzles (emoji
          guesses, quick quiz questions, odd one out, word scrambles and mental math) and tap an answer. It is made by
          Saeed Mohammed Saad Aldosari. This policy explains what data the app uses.
        </p>

        <h2 className="text-lg font-semibold">No account, nothing collected by us</h2>
        <p>
          The game has no account and no sign-up. We do not collect, store or share any personal information. Your
          progress (score, streaks, daily challenge results and settings) is saved only on your device and is deleted
          when you uninstall the app. All puzzles are built into the app; the game itself needs no internet connection.
        </p>

        <h2 className="text-lg font-semibold">Permissions</h2>
        <p>
          The game does not use the camera, microphone, contacts, location or your files. It uses vibration for small
          haptic feedback, which you can turn off in the game&apos;s settings.
        </p>

        <h2 className="text-lg font-semibold">Ads (Google AdMob)</h2>
        <p>
          The free game shows ads from Google AdMob: a clearly labelled ad card between puzzles in the feed, an occasional
          full-screen ad at natural breaks (for example after the daily challenge), and optional ads you choose to watch
          for a hint or to keep your streak. To show and measure ads and to prevent fraud, Google may collect your
          device&apos;s advertising ID, IP address (which gives an approximate location), and information about how the
          app and ads are used. In the EU, UK and similar regions the game asks for your consent first, and you can
          change your choice later from the game&apos;s settings. You can reset your advertising ID or turn off ad
          personalization in your Android settings. Learn more:{" "}
          <a className="underline" href={googleAds}>
            {googleAds}
          </a>
          .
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
        <p className="text-sm text-muted-foreground">آخر تحديث: ١٣ ديسمبر ٢٠٢٦</p>
        <p>
          «سحبة» لعبة ألغاز سريعة على أندرويد بالعربي والإنجليزي: تسحب لفوق وتطلع لك ألغاز قصيرة (خمّن من الإيموجي، أسئلة
          معلومات سريعة، الشاذ بينهم، ترتيب الحروف، وحساب ذهني) وتختار الجواب بلمسة. من تطوير سعيد محمد سعد الدوسري. توضح
          هذه الصفحة البيانات التي يستخدمها التطبيق.
        </p>

        <h3 className="text-lg font-semibold">بدون حساب، ولا نجمع أي بيانات</h3>
        <p>
          اللعبة بدون حساب أو تسجيل، ولا نجمع أي معلومات شخصية ولا نشاركها. تقدّمك (النقاط والسلاسل ونتائج تحدي اليوم
          والإعدادات) محفوظ على جهازك فقط، ويُحذف عند حذف التطبيق. كل الألغاز موجودة داخل التطبيق، واللعبة نفسها ما تحتاج
          إنترنت.
        </p>

        <h3 className="text-lg font-semibold">الأذونات</h3>
        <p>
          اللعبة لا تستخدم الكاميرا أو الميكروفون أو جهات الاتصال أو الموقع أو ملفاتك. تستخدم الاهتزاز الخفيف فقط، وتقدر
          توقفه من الإعدادات.
        </p>

        <h3 className="text-lg font-semibold">الإعلانات (Google AdMob)</h3>
        <p>
          تعرض النسخة المجانية إعلانات من Google AdMob: بطاقة إعلان واضحة بين الألغاز، وإعلان بملء الشاشة أحيانًا في
          الاستراحات الطبيعية (مثل نهاية تحدي اليوم)، وإعلانات اختيارية تشاهدها إذا حبيت للحصول على تلميح أو للحفاظ على
          سلسلتك. لعرض الإعلانات وقياسها ومنع الاحتيال قد تجمع Google معرّف الإعلانات في جهازك وعنوان IP (الذي يدل على موقع
          تقريبي) ومعلومات عن استخدام التطبيق والإعلانات. في الاتحاد الأوروبي والمملكة المتحدة تطلب اللعبة موافقتك أولًا،
          وتقدر تغيّر اختيارك لاحقًا من الإعدادات. يمكنك إعادة ضبط معرّف الإعلانات أو إيقاف تخصيص الإعلانات من إعدادات
          أندرويد. للمزيد:{" "}
          <a className="underline" href={googleAds} dir="ltr">
            {googleAds}
          </a>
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
