import type { Metadata } from "next";

// Privacy policy for the Android app "Hudoo" (هدوء), baby sleep sounds for parents. Linked from the app and its Google Play listing.
export const metadata: Metadata = {
  title: "Hudoo – Privacy Policy",
  description: "Privacy policy for the Hudoo baby sleep sounds app.",
  robots: { index: true, follow: true },
};

const updated = "1 December 2026";
const email = "saeedmaldosary@gmail.com";
const googleAds = "https://policies.google.com/technologies/partner-sites";

export default function HudooPrivacy() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12 space-y-12 leading-7">
      <section className="space-y-4">
        <h1 className="text-2xl font-semibold">Hudoo – Privacy Policy</h1>
        <p className="text-sm text-muted-foreground">Last updated: {updated}</p>
        <p>
          Hudoo (هدوء) is an Android app that plays calming sounds, such as white noise, shushing and a heartbeat, to
          help parents settle their baby to sleep. It is made by Saeed Mohammed Saad Aldosari. This policy explains what
          data the app uses.
        </p>

        <h2 className="text-lg font-semibold">No account, nothing collected by us</h2>
        <p>
          The app has no account and no sign-up. We do not collect, store or share any personal information. Your
          settings (the sound you chose, volume, sleep timer and when extra sounds were unlocked) are saved only on your
          device and are deleted when you uninstall the app. All sounds are built into the app and play without an
          internet connection.
        </p>

        <h2 className="text-lg font-semibold">Permissions</h2>
        <p>
          The app asks to show notifications only so the playback controls can appear in the notification shade and on
          the lock screen while a sound plays. It does not use the microphone, camera, contacts, location or your files.
        </p>

        <h2 className="text-lg font-semibold">Ads (Google AdMob)</h2>
        <p>
          The free app shows ads from Google AdMob: a banner when no sound is playing, an optional ad you can choose to
          watch to unlock extra sounds for 24 hours, and an occasional full-screen ad, never while a sound is playing. To
          show and measure ads and to prevent fraud, Google may collect your device&apos;s advertising ID, IP address
          (which gives an approximate location), and information about how the app and ads are used. In the EU, UK and
          similar regions the app asks for your consent first. You can reset your advertising ID or turn off ad
          personalization in your Android settings. Learn more:{" "}
          <a className="underline" href={googleAds}>
            {googleAds}
          </a>
          .
        </p>

        <h2 className="text-lg font-semibold">Children</h2>
        <p>
          Hudoo is made for parents and other adults. It is not directed at children, and we do not knowingly collect
          any information from children.
        </p>

        <h2 className="text-lg font-semibold">Changes and contact</h2>
        <p>
          If this policy changes, the new version will be posted on this page with a new date. Questions:{" "}
          <a className="underline" href={`mailto:${email}`}>
            {email}
          </a>
        </p>
      </section>

      <section dir="rtl" lang="ar" className="space-y-4 border-t pt-10" style={{ fontFamily: "var(--font-arabic)" }}>
        <h2 className="text-2xl font-semibold">هدوء – سياسة الخصوصية</h2>
        <p className="text-sm text-muted-foreground">آخر تحديث: ١ ديسمبر ٢٠٢٦</p>
        <p>
          «هدوء» تطبيق أندرويد يشغّل أصواتًا هادئة مثل الضوضاء البيضاء والشششش ونبض القلب لمساعدة الوالدين على تنويم
          طفلهم، من تطوير سعيد محمد سعد الدوسري. توضح هذه الصفحة البيانات التي يستخدمها التطبيق.
        </p>

        <h3 className="text-lg font-semibold">بدون حساب ولا نجمع بياناتك</h3>
        <p>
          لا يوجد حساب ولا تسجيل، ولا نجمع أي معلومات شخصية ولا نشاركها. إعداداتك (الصوت المختار ومستوى الصوت والمؤقت ووقت فتح
          الأصوات الإضافية) محفوظة على جهازك فقط وتُحذف عند حذف التطبيق. كل الأصوات موجودة داخل التطبيق وتعمل بدون إنترنت.
        </p>

        <h3 className="text-lg font-semibold">الأذونات</h3>
        <p>
          يطلب التطبيق إذن الإشعارات فقط لعرض أزرار التشغيل في الإشعارات وشاشة القفل أثناء تشغيل الصوت. لا يستخدم الميكروفون
          ولا الكاميرا ولا جهات الاتصال ولا الموقع ولا ملفاتك.
        </p>

        <h3 className="text-lg font-semibold">الإعلانات (Google AdMob)</h3>
        <p>
          تعرض النسخة المجانية إعلانات من Google AdMob: شريط إعلاني عندما لا يعمل أي صوت، وإعلان اختياري تشاهده لفتح الأصوات
          الإضافية ٢٤ ساعة، وإعلان بملء الشاشة أحيانًا، ولا يظهر أي إعلان أثناء تشغيل الصوت. لعرض الإعلانات وقياسها ومنع
          الاحتيال قد تجمع Google معرّف الإعلانات في جهازك وعنوان IP (الذي يدل على موقع تقريبي) ومعلومات عن استخدام التطبيق
          والإعلانات. في الاتحاد الأوروبي والمملكة المتحدة يطلب التطبيق موافقتك أولًا. يمكنك إعادة ضبط معرّف الإعلانات أو إيقاف
          تخصيص الإعلانات من إعدادات أندرويد. للمزيد:{" "}
          <a className="underline" href={googleAds} dir="ltr">
            {googleAds}
          </a>
        </p>

        <h3 className="text-lg font-semibold">الأطفال</h3>
        <p>التطبيق موجّه للوالدين والبالغين وليس موجّهًا للأطفال، ولا نجمع عن قصد أي معلومات من الأطفال.</p>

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
