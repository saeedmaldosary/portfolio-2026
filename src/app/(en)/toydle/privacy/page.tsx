import type { Metadata } from "next";

// Privacy policy for the game "Toydle" (Android, iPhone, iPad). Linked from the app and its store listings.
export const metadata: Metadata = {
  title: "Toydle – Privacy Policy",
  description: "Privacy policy for the Toydle toy sorting game.",
  robots: { index: true, follow: true },
};

const updated = "29 December 2026";
const email = "saeedmaldosary@gmail.com";
const googleAds = "https://policies.google.com/technologies/partner-sites";

export default function ToydlePrivacy() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12 space-y-12 leading-7">
      <section className="space-y-4">
        <h1 className="text-2xl font-semibold">Toydle – Privacy Policy</h1>
        <p className="text-sm text-muted-foreground">Last updated: {updated}</p>
        <p>
          Toydle is a game for Android, iPhone and iPad in English and Arabic for children and families: you tidy toys on the shelves of a toy shop. It is made by Saeed Mohammed Saad Aldosari. This policy explains, for parents, what data the game uses.
        </p>

        <h2 className="text-lg font-semibold">No account, nothing collected by us</h2>
        <p>
          The game has no account, no chat and no payments, and it never asks for a name, email, photo or phone number. We do not receive or store any information about you or your child. Progress and settings are saved only on the device and are deleted when you uninstall the game. The game works without an internet connection.
        </p>

        <h2 className="text-lg font-semibold">On iPhone and iPad: no ads, nothing collected</h2>
        <p>
          On iPhone and iPad the game has no ads and no code from advertising or analytics companies. It never asks for an age or a year of birth, and it sends no data to us or to anyone else. The only link out of the game leads to this page and sits behind a multiplication question for grown-ups. This page has no ads, no cookies and no visit counter. GitHub, the company that hosts it, keeps the IP address of visitors for security. The parts below about the age question and ads are only about Android.
        </p>

        <h2 className="text-lg font-semibold">The age question (Android only)</h2>
        <p>
          On Android, the first time it opens, the game asks for a year of birth. The year is used once, on the device, and is not saved or sent to us. Only the age group (child, teen or adult) is kept on the device, so that ads can be handled correctly. Until the question is answered, the player is treated as a child.
        </p>

        <h2 className="text-lg font-semibold">Permissions</h2>
        <p>
          The game does not use the camera, microphone, contacts, location or your files. It uses vibration for small touches of feedback.
        </p>

        <h2 className="text-lg font-semibold">Ads (Android only, Google AdMob)</h2>
        <p>
          On Android the game is free and shows ads from Google AdMob that are rated for all ages (G): a banner on some screens, an occasional full-screen ad between levels, and optional video ads. No ad is shown when the game opens. For children and teens, the game tells Google that the player is under age and asks only for ads that are not personalized. To show ads, limit how often they repeat and prevent fraud, Google may still process technical information such as the IP address (which gives an approximate location), device information and how ads are used. For adults, Google may also use the advertising ID. In the EU, the UK and similar regions the game asks adults for consent first. Learn more:{" "}
          <a className="underline" href={googleAds}>
            {googleAds}
          </a>
        </p>

        <h2 className="text-lg font-semibold">For parents</h2>
        <p>
          The settings and the link to this page sit behind a question for grown-ups. You can delete everything the game has saved by uninstalling it, or on Android by clearing its data in the settings. To ask about your child&apos;s privacy, write to us at the address below.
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
        <p className="text-sm text-muted-foreground">آخر تحديث: ٢٩ ديسمبر ٢٠٢٦</p>
        <p>
          «تويدل» لعبة على أندرويد والآيفون والآيباد بالعربي والإنجليزي للأطفال والعائلة: ترتب الألعاب على رفوف محل الألعاب. من تطوير سعيد محمد سعد الدوسري. توضح هذه الصفحة للأهل البيانات التي تستخدمها اللعبة.
        </p>

        <h3 className="text-lg font-semibold">بدون حساب، ولا نجمع أي بيانات</h3>
        <p>
          اللعبة بدون حساب ولا محادثات ولا مدفوعات، ولا تطلب اسم أو بريد أو صورة أو رقم جوال. ما توصلنا أي معلومات عنك أو عن طفلك ولا نحفظها. التقدّم والإعدادات محفوظة على الجهاز فقط، وتُحذف عند حذف اللعبة. واللعبة تشتغل بدون إنترنت.
        </p>

        <h3 className="text-lg font-semibold">على الآيفون والآيباد: بدون إعلانات، ولا نجمع شي</h3>
        <p>
          على الآيفون والآيباد اللعبة بدون إعلانات، وما فيها أي كود من شركات الإعلانات أو الإحصاءات. وما تسأل عن العمر ولا عن سنة الميلاد، وما ترسل أي بيانات لنا ولا لغيرنا. والرابط الوحيد اللي يطلع من اللعبة هو رابط هذه الصفحة، وهو وراء سؤال ضرب للكبار. وهذه الصفحة بدون إعلانات ولا ملفات تعريف ارتباط ولا عداد زيارات. وشركة GitHub اللي تستضيفها تحتفظ بعنوان IP للزوار لأسباب أمنية. والكلام تحت عن سؤال العمر والإعلانات يخص أندرويد فقط.
        </p>

        <h3 className="text-lg font-semibold">سؤال العمر (أندرويد فقط)</h3>
        <p>
          على أندرويد، أول ما تفتح اللعبة تسأل عن سنة الميلاد. تُستخدم السنة مرة وحدة على الجهاز، ولا تُحفظ ولا تُرسل لنا. نحفظ على الجهاز الفئة العمرية فقط (طفل أو مراهق أو بالغ) عشان تكون الإعلانات مناسبة. وقبل الإجابة نعتبر اللاعب طفلًا.
        </p>

        <h3 className="text-lg font-semibold">الأذونات</h3>
        <p>
          اللعبة لا تستخدم الكاميرا أو الميكروفون أو جهات الاتصال أو الموقع أو ملفاتك. تستخدم الاهتزاز الخفيف فقط.
        </p>

        <h3 className="text-lg font-semibold">الإعلانات (أندرويد فقط، Google AdMob)</h3>
        <p>
          على أندرويد اللعبة مجانية وتعرض إعلانات من Google AdMob مصنّفة لكل الأعمار (G): شريط إعلاني في بعض الشاشات، وإعلان بملء الشاشة أحيانًا بين المراحل، وإعلانات فيديو اختيارية. ما يظهر أي إعلان عند فتح اللعبة. للأطفال والمراهقين تخبر اللعبة Google أن اللاعب صغير السن وتطلب إعلانات غير مخصصة فقط. ولعرض الإعلانات وتقليل تكرارها ومنع الاحتيال قد تعالج Google معلومات تقنية مثل عنوان IP (الذي يدل على موقع تقريبي) ومعلومات الجهاز واستخدام الإعلانات. وللبالغين قد تستخدم Google معرّف الإعلانات أيضًا. وفي الاتحاد الأوروبي والمملكة المتحدة والمناطق المشابهة تطلب اللعبة موافقة البالغين أولًا. للمزيد:{" "}
          <a className="underline" href={googleAds} dir="ltr">
            {googleAds}
          </a>
        </p>

        <h3 className="text-lg font-semibold">للأهل</h3>
        <p>
          الإعدادات ورابط هذه الصفحة وراء سؤال للكبار. تقدر تحذف كل اللي حفظته اللعبة بحذفها، أو على أندرويد بمسح بياناتها من الإعدادات. وللاستفسار عن خصوصية طفلك راسلنا على العنوان تحت.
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
