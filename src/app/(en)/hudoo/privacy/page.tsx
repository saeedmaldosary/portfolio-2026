import type { Metadata } from "next";

// Privacy policy for the Android app "Baby Sleep" (هدوء, "Hudoo", in Arabic), baby sleep sounds for parents.
// Linked from the app and its Google Play listing, so the name here has to be the one the store shows.
// The list under "Data collected and shared for ads" has to say the same as the app's Data safety form on Google Play.
export const metadata: Metadata = {
  title: "Baby Sleep – Privacy Policy",
  description: "Privacy policy for Baby Sleep (Hudoo), a baby sleep sounds app.",
  robots: { index: true, follow: true },
};

const updated = "30 December 2026";
const email = "saeedmaldosary@gmail.com";
const googleAds = "https://policies.google.com/technologies/partner-sites";

export default function HudooPrivacy() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12 space-y-12 leading-7">
      <section className="space-y-4">
        <h1 className="text-2xl font-semibold">Baby Sleep – Privacy Policy</h1>
        <p className="text-sm text-muted-foreground">Last updated: {updated}</p>
        <p>
          Baby Sleep (in Arabic: هدوء, &quot;Hudoo&quot;) is an Android app that plays calming sounds, such as white
          noise, shushing and a heartbeat, to help parents settle their baby to sleep. It is made by Saeed Mohammed Saad
          Aldosari. This policy explains what data the app uses.
        </p>

        <h2 className="text-lg font-semibold">No account</h2>
        <p>
          The app has no account and no sign-up, and it never asks for your name, email or phone number. Your settings
          (the sound you chose, volume, sleep timer and when extra sounds were unlocked) are saved on your device, not
          with us, and are deleted from it when you uninstall the app. If you use Android&apos;s backup, Android may keep
          a copy in your Google account. All sounds are built into the app and play without an internet connection.
        </p>

        <h2 className="text-lg font-semibold">Permissions</h2>
        <p>
          The app asks to show notifications only so the playback controls can appear in the notification shade and on
          the lock screen while a sound plays. It does not ask for access to the microphone, camera, contacts, location
          or your files.
        </p>

        <h2 className="text-lg font-semibold">Ads (Google AdMob)</h2>
        <p>
          The free app shows ads from Google AdMob: a banner when no sound is playing, an optional ad you can choose to
          watch to unlock extra sounds for 24 hours, and an occasional full-screen ad, never while a sound is playing. In
          the EU, UK and similar regions the app asks for your consent first.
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
          and what you write go to Google Play. The app itself does not see them.
        </p>

        <h2 className="text-lg font-semibold">Children</h2>
        <p>
          Baby Sleep is made for parents and other adults. It is not directed at children, and we do not knowingly
          collect any information from children.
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
        <p className="text-sm text-muted-foreground">آخر تحديث: ٣٠ ديسمبر ٢٠٢٦</p>
        <p>
          «هدوء» (واسمه بالإنجليزي Baby Sleep) تطبيق أندرويد يشغّل أصواتًا هادئة مثل الضوضاء البيضاء والشششش ونبض القلب
          لمساعدة الوالدين على تنويم طفلهم، من تطوير سعيد محمد سعد الدوسري. توضح هذه الصفحة البيانات التي يستخدمها التطبيق.
        </p>

        <h3 className="text-lg font-semibold">بدون حساب</h3>
        <p>
          لا يوجد حساب ولا تسجيل، ولا يطلب التطبيق اسمك أو بريدك أو رقم جوالك. إعداداتك (الصوت المختار ومستوى الصوت والمؤقت
          ووقت فتح الأصوات الإضافية) محفوظة على جهازك وليست لدينا، وتُحذف منه عند حذف التطبيق. وإذا كان النسخ الاحتياطي في
          أندرويد مفعّلًا، فقد يحفظ أندرويد نسخة منها في حسابك في Google. كل الأصوات موجودة داخل التطبيق وتعمل بدون إنترنت.
        </p>

        <h3 className="text-lg font-semibold">الأذونات</h3>
        <p>
          يطلب التطبيق إذن الإشعارات فقط لعرض أزرار التشغيل في الإشعارات وشاشة القفل أثناء تشغيل الصوت. ولا يطلب الوصول إلى
          الميكروفون أو الكاميرا أو جهات الاتصال أو الموقع أو ملفاتك.
        </p>

        <h3 className="text-lg font-semibold">الإعلانات (Google AdMob)</h3>
        <p>
          تعرض النسخة المجانية إعلانات من Google AdMob: شريط إعلاني عندما لا يعمل أي صوت، وإعلان اختياري تشاهده لفتح الأصوات
          الإضافية ٢٤ ساعة، وإعلان بملء الشاشة أحيانًا، ولا يظهر أي إعلان أثناء تشغيل الصوت. في الاتحاد الأوروبي والمملكة
          المتحدة يطلب التطبيق موافقتك أولًا.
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
          وتحذفها حسب سياسة الخصوصية لديها. وغير ذلك لا يجمع التطبيق أي شيء. ولا يوجد لدينا خادم لهذا التطبيق، فلا يصلنا
          شيء من هذه البيانات، ونرى فقط الأرقام الإجمالية في تقارير إعلانات Google. يمكنك إعادة ضبط معرّف الإعلانات أو حذفه
          أو إيقاف تخصيص الإعلانات من إعدادات أندرويد. للمزيد:{" "}
          <a className="underline break-words" href={googleAds} dir="ltr">
            {googleAds}
          </a>
        </p>

        <h3 className="text-lg font-semibold">تقييم التطبيق</h3>
        <p>
          إذا قيّمت التطبيق، من بطاقة التقييم الخاصة بـ Google Play داخل التطبيق أو من صفحته في Google Play، يذهب تقييمك وما
          تكتبه إلى Google Play. والتطبيق نفسه لا يراه.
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
