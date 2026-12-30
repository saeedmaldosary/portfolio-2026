import type { Metadata } from "next";

// Privacy policy for the Android app "Daily Facts" (لمحة, "Lamha", in Arabic), bite-size facts in English and Arabic in a swipe feed.
// Linked from the app and its Google Play listing, so the name here has to be the one the store shows.
export const metadata: Metadata = {
  title: "Daily Facts – Privacy Policy",
  description: "Privacy policy for Daily Facts (Lamha), an app of short surprising facts in English and Arabic.",
  robots: { index: true, follow: true },
};

const updated = "30 December 2026";
const email = "saeedmaldosary@gmail.com";
const googleAds = "https://policies.google.com/technologies/partner-sites";

export default function LamhaPrivacy() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12 space-y-12 leading-7">
      <section className="space-y-4">
        <h1 className="text-2xl font-semibold">Daily Facts – Privacy Policy</h1>
        <p className="text-sm text-muted-foreground">Last updated: {updated}</p>
        <p>
          Daily Facts (in Arabic: لمحة, &quot;Lamha&quot;) is an Android app of short, surprising facts in English and
          Arabic that you read one card at a time by swiping. It is made by Saeed Mohammed Saad Aldosari. This policy
          explains what data the app uses.
        </p>

        <h2 className="text-lg font-semibold">No account, nothing collected by us</h2>
        <p>
          The app has no account and no sign-up. We do not collect, store or share any personal information. Your likes,
          saved facts, reading position, day streak, unlocked bonus packs and language choice are saved only on your
          device and are deleted when you uninstall the app. All facts are built into the app; reading them needs no
          internet connection.
        </p>

        <h2 className="text-lg font-semibold">Sharing a fact</h2>
        <p>
          When you tap Share, the app draws the fact as a picture on your device and opens Android&apos;s system share
          sheet. You choose where it goes; the app does not upload the picture or see what you share it with.
        </p>

        <h2 className="text-lg font-semibold">Permissions</h2>
        <p>
          The app does not use the camera, microphone, contacts, location or your files. It uses vibration for small
          haptic feedback when you tap buttons.
        </p>

        <h2 className="text-lg font-semibold">Ads (Google AdMob)</h2>
        <p>
          The free app shows ads from Google AdMob: an ad card, clearly marked &quot;Ad&quot;, between some fact cards; an
          occasional full-screen ad at natural breaks; and optional ads you choose to watch to unlock a bonus pack of
          facts. To show and measure ads and to prevent fraud, Google may collect your device&apos;s advertising ID, IP
          address (from which Google can infer an approximate location), and information about how the app and ads are
          used. In the EU, UK and similar regions the app asks for your consent first, and you can change your choice
          later from the app&apos;s settings. You can reset your advertising ID or turn off ad personalization in your
          Android settings. Learn more:{" "}
          <a className="underline" href={googleAds}>
            {googleAds}
          </a>
          .
        </p>

        <h2 className="text-lg font-semibold">Children</h2>
        <p>The app is made for a general audience aged 13 and over and is not directed at children under 13.</p>

        <h2 className="text-lg font-semibold">Changes and contact</h2>
        <p>
          If this policy changes, the new version will be posted on this page with a new date. Questions, or a fact you
          think is wrong:{" "}
          <a className="underline" href={`mailto:${email}`}>
            {email}
          </a>
        </p>
      </section>

      <section dir="rtl" lang="ar" className="space-y-4 border-t pt-10" style={{ fontFamily: "var(--font-arabic)" }}>
        <h2 className="text-2xl font-semibold">لمحة – سياسة الخصوصية</h2>
        <p className="text-sm text-muted-foreground">آخر تحديث: ٣٠ ديسمبر ٢٠٢٦</p>
        <p>
          «لمحة» (واسمه بالإنجليزي Daily Facts) تطبيق أندرويد فيه معلومات قصيرة ومدهشة بالعربي والإنجليزي، تقراها بطاقة
          بطاقة بالسحب، من تطوير سعيد محمد سعد الدوسري. توضح هذه الصفحة البيانات التي يستخدمها التطبيق.
        </p>

        <h3 className="text-lg font-semibold">بدون حساب، ولا نجمع أي بيانات</h3>
        <p>
          التطبيق بدون حساب أو تسجيل، ولا نجمع أي معلومات شخصية ولا نشاركها. اللي يعجبك واللي تحفظه ومكانك في القراءة وأيامك
          المتتالية والباقات الإضافية المفتوحة واللغة كلها محفوظة على جهازك فقط، وتنحذف عند حذف التطبيق. كل المعلومات موجودة
          داخل التطبيق، وقراءتها ما تحتاج إنترنت.
        </p>

        <h3 className="text-lg font-semibold">مشاركة المعلومة</h3>
        <p>
          لما تضغط «شارك» يرسم التطبيق المعلومة كصورة على جهازك ويفتح قائمة المشاركة حقت أندرويد. أنت تختار وين ترسلها،
          والتطبيق ما يرفع الصورة ولا يعرف لمين شاركتها.
        </p>

        <h3 className="text-lg font-semibold">الأذونات</h3>
        <p>
          التطبيق لا يستخدم الكاميرا أو الميكروفون أو جهات الاتصال أو الموقع أو ملفاتك. يستخدم الاهتزاز الخفيف فقط عند
          الضغط على الأزرار.
        </p>

        <h3 className="text-lg font-semibold">الإعلانات (Google AdMob)</h3>
        <p>
          تعرض النسخة المجانية إعلانات من Google AdMob: بطاقة إعلان مكتوب عليها «إعلان» بين بعض بطاقات المعلومات، وإعلان
          بملء الشاشة أحيانًا عند الاستراحات الطبيعية، وإعلانات اختيارية تشاهدها إذا حبيت لفتح باقة معلومات إضافية. لعرض
          الإعلانات وقياسها ومنع الاحتيال قد تجمع Google معرّف الإعلانات في جهازك وعنوان IP (اللي تستنتج منه Google موقعًا
          تقريبيًا) ومعلومات عن استخدام التطبيق والإعلانات. في الاتحاد الأوروبي والمملكة المتحدة يطلب التطبيق موافقتك
          أولًا، وتقدر تغيّر اختيارك لاحقًا من الإعدادات. يمكنك إعادة ضبط معرّف الإعلانات أو إيقاف تخصيص الإعلانات من
          إعدادات أندرويد. للمزيد:{" "}
          <a className="underline" href={googleAds} dir="ltr">
            {googleAds}
          </a>
        </p>

        <h3 className="text-lg font-semibold">الأطفال</h3>
        <p>التطبيق موجّه لجمهور عام من عمر ١٣ سنة فأكثر، وليس موجّهًا للأطفال دون ١٣ سنة.</p>

        <h3 className="text-lg font-semibold">التعديلات والتواصل</h3>
        <p>
          عند تعديل هذه السياسة تُنشر النسخة الجديدة في هذه الصفحة بتاريخ جديد. للاستفسار أو إذا لقيت معلومة غلط:{" "}
          <a className="underline" href={`mailto:${email}`} dir="ltr">
            {email}
          </a>
        </p>
      </section>
    </main>
  );
}
