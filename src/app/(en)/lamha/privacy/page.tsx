import type { Metadata } from "next";

// Privacy policy for the Android app "Daily Facts" (لمحة, "Lamha", in Arabic), bite-size facts in English and Arabic in a swipe feed.
// Linked from the app and its Google Play listing, so the name here has to be the one the store shows.
// The list under "Data collected and shared for ads" has to say the same as the app's Data safety form on Google Play.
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

        <h2 className="text-lg font-semibold">No account</h2>
        <p>
          The app has no account and no sign-up, and it never asks for your name, email or phone number. Your likes,
          saved facts, reading position, day streak, unlocked bonus packs and language choice are saved on your device,
          not with us. So are the number of facts you have seen, the day you first used the app (or first opened it after
          the update that added this), and whether the app has already asked you for a rating. All of it is deleted from
          the device when you uninstall the app. If you use Android&apos;s backup, Android may keep a copy in your Google
          account. All facts are built into the app; reading them needs no internet connection.
        </p>

        <h2 className="text-lg font-semibold">Sharing a fact</h2>
        <p>
          When you tap Share, the app draws the fact as a picture on your device and opens Android&apos;s system share
          sheet. You choose where it goes; the app does not upload the picture or see what you share it with.
        </p>

        <h2 className="text-lg font-semibold">Permissions</h2>
        <p>
          The app does not ask for access to the camera, microphone, contacts, location or your files. It uses vibration
          for small haptic feedback when you tap buttons.
        </p>

        <h2 className="text-lg font-semibold">Ads (Google AdMob)</h2>
        <p>
          The free app shows ads from Google AdMob: an ad card, clearly marked &quot;Ad&quot;, between some fact cards; an
          occasional full-screen ad at natural breaks; and optional ads you choose to watch to unlock a bonus pack of
          facts. In the EU, UK and similar regions the app asks for your consent first, and you can change your choice
          later from the app&apos;s settings.
        </p>

        <h2 className="text-lg font-semibold">Data collected and shared for ads</h2>
        <p>
          Through Google&apos;s ad kit and consent kit, which are part of the app, the app collects the data below and
          shares it with Google:
        </p>
        <ul className="list-disc space-y-1 ps-5">
          <li>your approximate location, worked out from your internet (IP) address</li>
          <li>
            your device&apos;s advertising ID, its app set ID and, if there are any, identifiers linked to accounts signed
            in on the device
          </li>
          <li>how you use the app and its ads: app opens, taps and video views</li>
          <li>crash logs</li>
          <li>other diagnostic data, such as launch time and energy use</li>
        </ul>
        <p>
          Google uses this data to show and measure ads, for analytics and to prevent fraud. It is sent encrypted, and
          Google keeps and deletes it under its own privacy policy. Apart from this, the app collects nothing. We run no
          server for this app, so none of this data comes to us; we see only totals in Google&apos;s ad reports. You can
          reset or delete your advertising ID, or turn off ad personalization, in your Android settings. Learn more:{" "}
          <a className="underline break-words" href={googleAds}>
            {googleAds}
          </a>
        </p>

        <h2 className="text-lg font-semibold">Rating the app</h2>
        <p>
          If you rate the app, in Google Play&apos;s rating card inside the app or on its Google Play page, your rating
          and what you write go to Google Play. Google Play handles ratings and reviews, and they are public there. The
          app itself does not see them.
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

        <h3 className="text-lg font-semibold">بدون حساب</h3>
        <p>
          التطبيق بدون حساب أو تسجيل، ولا يطلب اسمك أو بريدك أو رقم جوالك. اللي يعجبك واللي تحفظه ومكانك في القراءة وأيامك
          المتتالية والباقات الإضافية المفتوحة واللغة كلها محفوظة على جهازك وليست عندنا. ومثلها عدد المعلومات اللي شفتها،
          وأول يوم استخدمت فيه التطبيق (أو أول يوم فتحته بعد التحديث اللي أضاف هذا)، وهل طلب منك التطبيق تقييمه من قبل.
          وكلها تنحذف من جهازك عند حذف التطبيق. وإذا كنت مفعّل النسخ الاحتياطي في أندرويد، ممكن يحفظ أندرويد نسخة منها في
          حسابك في Google. كل المعلومات موجودة داخل التطبيق، وقراءتها ما تحتاج إنترنت.
        </p>

        <h3 className="text-lg font-semibold">مشاركة المعلومة</h3>
        <p>
          لما تضغط «شارك» يرسم التطبيق المعلومة كصورة على جهازك ويفتح قائمة المشاركة حقت أندرويد. أنت تختار وين ترسلها،
          والتطبيق ما يرفع الصورة ولا يعرف لمين شاركتها.
        </p>

        <h3 className="text-lg font-semibold">الأذونات</h3>
        <p>
          التطبيق لا يطلب الوصول إلى الكاميرا أو الميكروفون أو جهات الاتصال أو الموقع أو ملفاتك. يستخدم الاهتزاز الخفيف فقط
          عند الضغط على الأزرار.
        </p>

        <h3 className="text-lg font-semibold">الإعلانات (Google AdMob)</h3>
        <p>
          تعرض النسخة المجانية إعلانات من Google AdMob: بطاقة إعلان مكتوب عليها «إعلان» بين بعض بطاقات المعلومات، وإعلان
          بملء الشاشة أحيانًا عند الاستراحات الطبيعية، وإعلانات اختيارية تشاهدها إذا حبيت لفتح باقة معلومات إضافية. في
          الاتحاد الأوروبي والمملكة المتحدة يطلب التطبيق موافقتك أولًا، وتقدر تغيّر اختيارك لاحقًا من الإعدادات.
        </p>

        <h3 className="text-lg font-semibold">البيانات التي تُجمع وتُشارك من أجل الإعلانات</h3>
        <p>
          عن طريق أداة الإعلانات وأداة الموافقة من Google، وهما جزء من التطبيق، يجمع التطبيق البيانات التالية ويشاركها مع
          Google:
        </p>
        <ul className="list-disc space-y-1 ps-5">
          <li>موقعك التقريبي من عنوان الإنترنت (IP)</li>
          <li>معرّف الإعلانات ومعرّف مجموعة التطبيقات في جهازك، ومعرّفات مرتبطة بالحسابات المسجّلة في الجهاز إن وُجدت</li>
          <li>طريقة استخدامك للتطبيق والإعلانات: فتح التطبيق والضغطات ومشاهدات الفيديو</li>
          <li>سجلات الأعطال</li>
          <li>بيانات تشخيص أخرى، مثل سرعة فتح التطبيق واستهلاك الطاقة</li>
        </ul>
        <p>
          تستخدم Google هذه البيانات لعرض الإعلانات وقياسها وللإحصاءات ومنع الاحتيال. تُرسل مشفّرة، وتحتفظ بها Google
          وتحذفها حسب سياسة الخصوصية عندها. وغير ذلك لا يجمع التطبيق أي شيء. وما عندنا خادم لهذا التطبيق، فما يوصلنا شيء
          من هذه البيانات، ونشوف فقط الأرقام الإجمالية في تقارير إعلانات Google. تقدر تعيد ضبط معرّف الإعلانات أو تحذفه أو
          توقف تخصيص الإعلانات من إعدادات أندرويد. للمزيد:{" "}
          <a className="underline break-words" href={googleAds} dir="ltr">
            {googleAds}
          </a>
        </p>

        <h3 className="text-lg font-semibold">تقييم التطبيق</h3>
        <p>
          إذا قيّمت التطبيق، من بطاقة تقييم Google Play داخل التطبيق أو من صفحته في Google Play، يروح تقييمك واللي تكتبه
          إلى Google Play. التقييمات والمراجعات يتولاها Google Play، وتكون ظاهرة للكل هناك. والتطبيق نفسه ما يشوفهم.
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
