import type { Metadata } from "next";

// Privacy policy for the Android game "Toydle". Linked from the app and its Google Play listing.
// The list under "Data collected and shared for ads" has to say the same as the game's Data safety form on Google Play.
export const metadata: Metadata = {
  title: "Toydle – Privacy Policy",
  description: "Privacy policy for the Toydle toy sorting game.",
  robots: { index: true, follow: true },
};

const updated = "30 December 2026";
const email = "saeedmaldosary@gmail.com";
const googleAds = "https://policies.google.com/technologies/partner-sites";

export default function ToydlePrivacy() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12 space-y-12 leading-7">
      <section className="space-y-4">
        <h1 className="text-2xl font-semibold">Toydle – Privacy Policy</h1>
        <p className="text-sm text-muted-foreground">Last updated: {updated}</p>
        <p>
          Toydle is an Android game in English and Arabic for children and families: you tidy toys on the shelves of a toy shop. It is made by Saeed Mohammed Saad Aldosari. This policy explains, for parents, what data the game uses.
        </p>

        <h2 className="text-lg font-semibold">No account</h2>
        <p>
          The game has no account, no chat and no payments, and it never asks for a name, email, photo or phone number. We do not receive or store any information about you or your child. Progress, settings and the age group (see below) are saved on the device, not with us, and are deleted from it when you uninstall the game. If Android&apos;s backup is on, Android may keep a copy in the Google account of the device. The game works without an internet connection.
        </p>

        <h2 className="text-lg font-semibold">The age question</h2>
        <p>
          The first time it opens, the game asks for a year of birth. The year is used once, on the device, and is not saved or sent to us. Only the age group (child, teen or adult) is kept on the device, so that ads can be handled correctly. Until the question is answered, the player is treated as a child.
        </p>

        <h2 className="text-lg font-semibold">Permissions</h2>
        <p>
          The game does not ask for access to the camera, microphone, contacts, location or your files. It uses vibration for small touches of feedback.
        </p>

        <h2 className="text-lg font-semibold">Ads (Google AdMob)</h2>
        <p>
          The game is free and shows ads from Google AdMob that are rated for all ages (G): a banner on some screens, an occasional full-screen ad between levels, and optional video ads. No ad is shown when the game opens. For children and teens, the game tells Google that the player is under age and asks only for ads that are not personalized. To show ads, limit how often they repeat and prevent fraud, Google may still process technical information such as the IP address (which gives an approximate location), device information and how ads are used. For teens and adults, Google may also use the advertising ID, and in the EU, the UK and similar regions the game asks adults for consent first. Learn more:{" "}
          <a className="underline" href={googleAds}>
            {googleAds}
          </a>
        </p>

        <h2 className="text-lg font-semibold">Data collected and shared for ads</h2>
        <p>
          Google&apos;s ad kit and consent kit are part of the game. Through them the game collects the data below and shares it with Google, as its Data safety section on Google Play also says:
        </p>
        <ul className="list-disc space-y-1 ps-5">
          <li>the approximate location, worked out from the internet (IP) address</li>
          <li>device or other identifiers (never a child&apos;s advertising ID)</li>
          <li>how the game and its ads are used: app opens, taps and video views</li>
          <li>crash logs</li>
          <li>other diagnostic data, such as launch time and energy use</li>
        </ul>
        <p>
          Google uses this data to show and measure ads, for analytics and to prevent fraud. It is sent encrypted, and Google keeps and deletes it under its own privacy policy. Apart from this and the Ads section above, the game collects nothing. We run no server for this game, so none of this data comes to us; we see only totals in Google&apos;s ad reports.
        </p>

        <h2 className="text-lg font-semibold">For parents</h2>
        <p>
          The settings and the link to this page sit behind a question for grown-ups. You can delete everything the game has saved on the device by clearing its data in your Android settings or by uninstalling it. To ask about your child&apos;s privacy, write to us at the address below.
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
        <h2 className="text-2xl font-semibold">تويدل (Toydle) – سياسة الخصوصية</h2>
        <p className="text-sm text-muted-foreground">آخر تحديث: ٣٠ ديسمبر ٢٠٢٦</p>
        <p>
          «تويدل» لعبة على أندرويد بالعربي والإنجليزي للأطفال والعائلة: ترتب الألعاب على رفوف محل الألعاب. من تطوير سعيد محمد سعد الدوسري. توضح هذه الصفحة للأهل البيانات التي تستخدمها اللعبة.
        </p>

        <h3 className="text-lg font-semibold">بدون حساب</h3>
        <p>
          اللعبة بدون حساب ولا محادثات ولا مدفوعات، ولا تطلب اسم أو بريد أو صورة أو رقم جوال. ما توصلنا أي معلومات عنك أو عن طفلك ولا نحفظها. التقدّم والإعدادات والفئة العمرية (شوف تحت) محفوظة على الجهاز وليست عندنا، وتنحذف منه عند حذف اللعبة. وإذا كان النسخ الاحتياطي في أندرويد مفعّل، ممكن يحفظ أندرويد نسخة منها في حساب Google حق الجهاز. واللعبة تشتغل بدون إنترنت.
        </p>

        <h3 className="text-lg font-semibold">سؤال العمر</h3>
        <p>
          أول ما تفتح اللعبة تسأل عن سنة الميلاد. تُستخدم السنة مرة وحدة على الجهاز، ولا تُحفظ ولا تُرسل لنا. نحفظ على الجهاز الفئة العمرية فقط (طفل أو مراهق أو بالغ) عشان تكون الإعلانات مناسبة. وقبل الإجابة نعتبر اللاعب طفلًا.
        </p>

        <h3 className="text-lg font-semibold">الأذونات</h3>
        <p>
          اللعبة لا تطلب الوصول إلى الكاميرا أو الميكروفون أو جهات الاتصال أو الموقع أو ملفاتك. تستخدم الاهتزاز الخفيف فقط.
        </p>

        <h3 className="text-lg font-semibold">الإعلانات (Google AdMob)</h3>
        <p>
          اللعبة مجانية وتعرض إعلانات من Google AdMob مصنّفة لكل الأعمار (G): شريط إعلاني في بعض الشاشات، وإعلان بملء الشاشة أحيانًا بين المراحل، وإعلانات فيديو اختيارية. ما يظهر أي إعلان عند فتح اللعبة. للأطفال والمراهقين تخبر اللعبة Google أن اللاعب صغير السن وتطلب إعلانات غير مخصصة فقط. ولعرض الإعلانات وتقليل تكرارها ومنع الاحتيال قد تعالج Google معلومات تقنية مثل عنوان IP (الذي يدل على موقع تقريبي) ومعلومات الجهاز واستخدام الإعلانات. وللمراهقين والبالغين قد تستخدم Google معرّف الإعلانات أيضًا، وفي الاتحاد الأوروبي والمملكة المتحدة والمناطق المشابهة تطلب اللعبة موافقة البالغين أولًا. للمزيد:{" "}
          <a className="underline" href={googleAds} dir="ltr">
            {googleAds}
          </a>
        </p>

        <h3 className="text-lg font-semibold">البيانات التي تُجمع وتُشارك من أجل الإعلانات</h3>
        <p>
          أداة الإعلانات وأداة الموافقة من Google جزء من اللعبة. وعن طريقهما تجمع اللعبة البيانات التالية وتشاركها مع Google، مثل ما هو مكتوب في قسم «أمان البيانات» حقها في Google Play:
        </p>
        <ul className="list-disc space-y-1 ps-5">
          <li>الموقع التقريبي من عنوان الإنترنت (IP)</li>
          <li>معرّفات الجهاز أو معرّفات أخرى (بدون معرّف الإعلانات إذا كان اللاعب طفلًا)</li>
          <li>طريقة استخدام اللعبة والإعلانات: فتح اللعبة والضغطات ومشاهدات الفيديو</li>
          <li>سجلات الأعطال</li>
          <li>بيانات تشخيص أخرى، مثل سرعة فتح اللعبة واستهلاك الطاقة</li>
        </ul>
        <p>
          تستخدم Google هذه البيانات لعرض الإعلانات وقياسها وللإحصاءات ومنع الاحتيال. تُرسل مشفّرة، وتحتفظ بها Google وتحذفها حسب سياسة الخصوصية عندها. وغير ذلك وغير المذكور في فقرة الإعلانات فوق، لا تجمع اللعبة أي شيء. وما عندنا خادم لهذي اللعبة، فما يوصلنا شيء من هذه البيانات، ونشوف فقط الأرقام الإجمالية في تقارير إعلانات Google.
        </p>

        <h3 className="text-lg font-semibold">للأهل</h3>
        <p>
          الإعدادات ورابط هذه الصفحة وراء سؤال للكبار. تقدر تحذف كل اللي حفظته اللعبة على الجهاز بمسح بياناتها من إعدادات أندرويد أو بحذفها. وللاستفسار عن خصوصية طفلك راسلنا على العنوان تحت.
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
