import type { Metadata } from "next";

// Privacy policy for the game "Needlia" (Android, iPhone, iPad). Linked from the app and its store listings.
export const metadata: Metadata = {
  title: "Needlia – Privacy Policy",
  description: "Privacy policy for the Needlia thread puzzle game.",
  robots: { index: true, follow: true },
};

const updated = "30 December 2026";
const email = "saeedmaldosary@gmail.com";
const googleAds = "https://policies.google.com/technologies/partner-sites";
const googlePrivacy = "https://policies.google.com/privacy";
const adChoices = "https://myadcenter.google.com";

export default function NeedliaPrivacy() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12 space-y-12 leading-7">
      <section className="space-y-4">
        <h1 className="text-2xl font-semibold">Needlia – Privacy Policy</h1>
        <p className="text-sm text-muted-foreground">Last updated: {updated}</p>
        <p>
          Needlia is a puzzle game for Android, iPhone and iPad: you pull threads off a cloth to uncover the cross-stitch picture under them. It is made by Saeed Mohammed Saad Aldosari. This policy explains what data the game uses.
        </p>

        <h2 className="text-lg font-semibold">No account</h2>
        <p>
          The game has no account and no sign-up, and it never asks for your name, email or phone number. Your progress and settings are saved only on your device and are deleted when you uninstall the game. The game itself works without an internet connection.
        </p>

        <h2 className="text-lg font-semibold">Permissions</h2>
        <p>
          The game does not use the camera, microphone, contacts, location or your files. It uses vibration for small touches of feedback, which you can turn off in the settings.
        </p>

        <h2 className="text-lg font-semibold">Ads (Google AdMob)</h2>
        <p>
          The game is free and shows ads from Google AdMob: a banner, a full-screen ad at natural breaks such as after a level or when the game opens, and optional video ads you choose to watch for a reward. In the EU, the UK and similar regions the game asks for your consent first, and you can change your choice later in the settings.
        </p>
        <p>
          On Android, to show and measure ads and to prevent fraud, Google may collect your device&apos;s advertising ID, IP address (which gives an approximate location), and information about how the game and ads are used. You can delete your advertising ID or turn off ad personalization in your Android settings. Learn more:{" "}
          <a className="underline break-words" href={googleAds}>
            {googleAds}
          </a>
        </p>

        <h2 className="text-lg font-semibold">What is collected on iPhone and iPad</h2>
        <p>The game itself collects nothing. Google&apos;s ad kit and consent kit, which are part of the game, collect:</p>
        <ul className="list-disc space-y-1 ps-5">
          <li>your approximate location, worked out from your internet (IP) address</li>
          <li>a device or app identifier</li>
          <li>the ads you saw</li>
          <li>taps, app opens and video views</li>
          <li>crash logs</li>
          <li>performance data: launch time, hangs and energy use</li>
          <li>other diagnostic data</li>
        </ul>
        <p>
          All of this is used to measure how the ads and Google&apos;s kits work. All of it except the crash logs is also used for advertising, by other companies and by us. The location, the taps, app opens and video views, and the performance data also serve to keep the ads and the consent question working. The first four can be linked to you. The crash logs, the performance data and the other diagnostic data are not linked to you.
        </p>
        <p>
          The game shows no request to track you, so the advertising ID of your iPhone or iPad cannot be read. The game asks Google only for ads that are not personalized.
        </p>
        <p>
          Google explains how it uses this data at{" "}
          <a className="underline break-words" href={googleAds}>
            {googleAds}
          </a>{" "}
          and in{" "}
          <a className="underline" href={googlePrivacy}>
            its privacy policy
          </a>
          . You can make your ad choices in{" "}
          <a className="underline" href={adChoices}>
            Google&apos;s My Ad Center
          </a>
          , with the small AdChoices icon on each ad and, where the game asked for your consent, in the settings of the game.
        </p>

        <h2 className="text-lg font-semibold">Counting how the game is used (Google Analytics for Firebase, Android only)</h2>
        <p>
          The iPhone and iPad version does not include this. On Android we count simple events, such as opening the game for the first time or finishing level 3, to see whether our advertising reaches people who enjoy the game. Google processes these with an app-instance identifier, your advertising ID, device and app information, and an approximate location worked out from the IP address. We never send your name or anything you type. This is off in the EU, the UK and other places where the game must ask for consent.
        </p>

        <h2 className="text-lg font-semibold">Children</h2>
        <p>
          The game is made for a general audience aged 13 and over and is not directed at children under 13.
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
        <h2 className="text-2xl font-semibold">نيدليا (Needlia) – سياسة الخصوصية</h2>
        <p className="text-sm text-muted-foreground">آخر تحديث: ٣٠ ديسمبر ٢٠٢٦</p>
        <p>
          «نيدليا» لعبة ألغاز على أندرويد والآيفون والآيباد: تسحب الخيوط عن القماش وتطلع لك الصورة المطرزة تحتها. من تطوير سعيد محمد سعد الدوسري. توضح هذه الصفحة البيانات التي تستخدمها اللعبة.
        </p>

        <h3 className="text-lg font-semibold">بدون حساب</h3>
        <p>
          اللعبة بدون حساب أو تسجيل، ولا تطلب اسمك أو بريدك أو رقم جوالك. تقدّمك وإعداداتك محفوظة على جهازك فقط، وتُحذف عند حذف اللعبة. اللعبة نفسها تشتغل بدون إنترنت.
        </p>

        <h3 className="text-lg font-semibold">الأذونات</h3>
        <p>
          اللعبة لا تستخدم الكاميرا أو الميكروفون أو جهات الاتصال أو الموقع أو ملفاتك. تستخدم الاهتزاز الخفيف فقط، وتقدر توقفه من الإعدادات.
        </p>

        <h3 className="text-lg font-semibold">الإعلانات (Google AdMob)</h3>
        <p>
          اللعبة مجانية وتعرض إعلانات من Google AdMob: شريط إعلاني، وإعلان بملء الشاشة في الاستراحات الطبيعية مثل نهاية المرحلة أو عند فتح اللعبة، وإعلانات فيديو اختيارية تشاهدها إذا حبيت للحصول على مكافأة. في الاتحاد الأوروبي والمملكة المتحدة والمناطق المشابهة تطلب اللعبة موافقتك أولًا، وتقدر تغيّر اختيارك لاحقًا من الإعدادات.
        </p>
        <p>
          على أندرويد، لعرض الإعلانات وقياسها ومنع الاحتيال قد تجمع Google معرّف الإعلانات في جهازك وعنوان IP (الذي يدل على موقع تقريبي) ومعلومات عن استخدام اللعبة والإعلانات. ويمكنك حذف معرّف الإعلانات أو إيقاف تخصيص الإعلانات من إعدادات أندرويد. للمزيد:{" "}
          <a className="underline break-words" href={googleAds} dir="ltr">
            {googleAds}
          </a>
        </p>

        <h3 className="text-lg font-semibold">البيانات على الآيفون والآيباد</h3>
        <p>اللعبة نفسها ما تجمع أي شي. لكن أداة الإعلانات وأداة الموافقة من Google، وهي جزء من اللعبة، تجمع:</p>
        <ul className="list-disc space-y-1 ps-5">
          <li>موقعك التقريبي من عنوان الإنترنت (IP)</li>
          <li>معرّف للجهاز أو للتطبيق</li>
          <li>الإعلانات اللي شفتها</li>
          <li>الضغطات وفتح اللعبة ومشاهدات الفيديو</li>
          <li>سجلات الأعطال</li>
          <li>بيانات الأداء: وقت التشغيل والتعليق واستهلاك الطاقة</li>
          <li>بيانات تشخيص أخرى</li>
        </ul>
        <p>
          كل هذه البيانات تُستخدم لقياس عمل الإعلانات وأدوات Google. وكلها ما عدا سجلات الأعطال تُستخدم أيضًا للإعلانات، من شركات أخرى ومنّا. والموقع التقريبي والضغطات وفتح اللعبة ومشاهدات الفيديو وبيانات الأداء تُستخدم أيضًا عشان تشتغل الإعلانات وسؤال الموافقة. الأربع الأولى ممكن تكون مرتبطة بك. أما سجلات الأعطال وبيانات الأداء وبيانات التشخيص الأخرى فغير مرتبطة بك.
        </p>
        <p>
          اللعبة ما تعرض طلب التتبع، فما يمكن قراءة معرّف الإعلانات في الآيفون أو الآيباد. وتطلب اللعبة من Google إعلانات غير مخصصة فقط.
        </p>
        <p>
          تشرح Google كيف تستخدم هذه البيانات في{" "}
          <a className="underline break-words" href={googleAds} dir="ltr">
            {googleAds}
          </a>{" "}
          وفي{" "}
          <a className="underline" href={googlePrivacy}>
            سياسة الخصوصية عندها
          </a>
          . وتقدر تحدد اختياراتك للإعلانات من{" "}
          <a className="underline" href={adChoices}>
            مركز الإعلانات من Google
          </a>
          ، ومن أيقونة AdChoices الصغيرة على كل إعلان، ومن إعدادات اللعبة إذا كانت طلبت موافقتك.
        </p>

        <h3 className="text-lg font-semibold">إحصاء استخدام اللعبة (Google Analytics for Firebase، أندرويد فقط)</h3>
        <p>
          هذا الإحصاء غير موجود في نسخة الآيفون والآيباد. على أندرويد نحسب أحداث بسيطة، مثل فتح اللعبة لأول مرة أو إنهاء المرحلة الثالثة، عشان نعرف إذا إعلاناتنا توصل لناس تعجبهم اللعبة. تعالجها Google مع معرّف لنسخة التطبيق ومعرّف الإعلانات ومعلومات عن الجهاز والتطبيق وموقع تقريبي من عنوان IP. لا نرسل اسمك أو أي شي تكتبه. هذا الإحصاء متوقف في الاتحاد الأوروبي والمملكة المتحدة وأي مكان لازم تطلب فيه اللعبة الموافقة.
        </p>

        <h3 className="text-lg font-semibold">الأطفال</h3>
        <p>
          اللعبة موجّهة لجمهور عام من عمر ١٣ سنة فأكثر، وليست موجّهة للأطفال دون ١٣ سنة.
        </p>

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
