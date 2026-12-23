import type { Metadata } from "next";

// Privacy policy for the Android app "Decovia", which redesigns a room from one photo. Linked from the app and its Google Play listing.
export const metadata: Metadata = {
  title: "Decovia – Privacy Policy",
  description: "Privacy policy for the Decovia room design app.",
  robots: { index: true, follow: true },
};

const updated = "23 December 2026";
const email = "saeedmaldosary@gmail.com";
const googleAds = "https://policies.google.com/technologies/partner-sites";

export default function DecoviaPrivacy() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12 space-y-12 leading-7">
      <section className="space-y-4">
        <h1 className="text-2xl font-semibold">Decovia – Privacy Policy</h1>
        <p className="text-sm text-muted-foreground">Last updated: {updated}</p>
        <p>
          Decovia is an Android app that shows your room in a new style. You take or choose a photo, pick a style, and the
          app makes a new picture of the room with AI. It is made by Saeed Mohammed Saad Aldosari. This policy explains
          what data the app uses.
        </p>

        <h2 className="text-lg font-semibold">Your photo: used to make the picture, never stored by us</h2>
        <p>
          When you press &quot;Redesign it&quot;, a smaller copy of the photo and your choices (room, style, colors) are
          sent over an encrypted connection to our server, which runs on Cloudflare. The new picture is made there by an AI
          model on Cloudflare Workers AI and sent back to your phone. Our server holds the photo in memory only while the
          picture is being made. We do not store the photo or the result, look at them, or use them to train any model. No
          photo is sent until you press the button. Please avoid photos with people or private papers in them.
        </p>

        <h2 className="text-lg font-semibold">Your designs stay on your phone</h2>
        <p>
          The before and after pictures are saved only on your device. You can delete one design or all of them in the app,
          and uninstalling the app deletes them too. A picture you save to your gallery or share stays where you put it.
        </p>

        <h2 className="text-lg font-semibold">No account</h2>
        <p>
          There is no account or sign-up. The daily free limit is counted on your phone. To protect the service from abuse,
          our server limits how many requests one internet address (IP) can make per minute; we do not keep a record of
          those addresses.
        </p>

        <h2 className="text-lg font-semibold">Anonymous counts and reports</h2>
        <p>
          To see which features are used, the app counts anonymous events such as &quot;design finished&quot;. Each count
          stores only the event name, the platform (Android) and the time, and cannot be linked to you. Counts are deleted
          after about a year. If you report a picture, we receive the reason you chose and the room and style, not the
          picture.
        </p>

        <h2 className="text-lg font-semibold">Permissions</h2>
        <p>
          The app asks for the camera only when you choose to take a photo. Choosing a photo uses Android&apos;s photo
          picker, so the app sees only the photo you pick.
        </p>

        <h2 className="text-lg font-semibold">Ads (Google AdMob)</h2>
        <p>
          The app is free and shows ads: ads inside some screens, an occasional full-screen ad, and optional ads you choose
          to watch for one more design. Your photos are never shared with advertisers. To show and measure ads and to
          prevent fraud, Google may collect your device&apos;s advertising ID, IP address (which gives an approximate
          location), and information about how the app and ads are used. In the EU, UK and similar regions the app asks for
          your consent first, and you can change your choice later in the app&apos;s settings. You can reset your
          advertising ID or turn off ad personalization in your Android settings. Learn more:{" "}
          <a className="underline" href={googleAds}>
            {googleAds}
          </a>
          .
        </p>

        <h2 className="text-lg font-semibold">Accuracy and children</h2>
        <p>
          The pictures are made by AI and are ideas, not building plans. Measure and check with a professional before you
          build or buy. The app is made for a general audience aged 13 and over and is not directed at children under 13.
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
        <h2 className="text-2xl font-semibold">Decovia – سياسة الخصوصية</h2>
        <p className="text-sm text-muted-foreground">آخر تحديث: 23 ديسمبر 2026</p>
        <p>
          Decovia تطبيق أندرويد يعرض لك غرفتك بستايل جديد: تصوّر الغرفة أو تختار صورة، ثم تختار الستايل، ويصنع التطبيق صورة
          جديدة للغرفة بالذكاء الاصطناعي. من تطوير سعيد محمد سعد الدوسري. توضح هذه الصفحة البيانات التي يستخدمها التطبيق.
        </p>

        <h3 className="text-lg font-semibold">صورتك: نستخدمها لعمل التصميم ولا نحفظها</h3>
        <p>
          عندما تضغط «صمّمها من جديد» تُرسل نسخة أصغر من الصورة مع اختياراتك (المكان والستايل والألوان) عبر اتصال مشفّر إلى
          خادمنا على Cloudflare، وهناك يصنع نموذج ذكاء اصطناعي على Cloudflare Workers AI الصورة الجديدة وترجع إلى جوالك. تبقى
          الصورة في ذاكرة الخادم فقط أثناء عمل التصميم. لا نحفظ الصورة ولا النتيجة، ولا نطّلع عليهما، ولا نستخدمهما لتدريب
          أي نموذج. ولا تُرسل أي صورة قبل أن تضغط الزر. ننصحك بتجنب الصور التي فيها أشخاص أو أوراق خاصة.
        </p>

        <h3 className="text-lg font-semibold">تصاميمك في جوالك فقط</h3>
        <p>
          صور قبل وبعد محفوظة على جهازك فقط. تقدر تحذف تصميمًا واحدًا أو كل التصاميم من التطبيق، وتُحذف كلها عند حذف
          التطبيق. أما الصورة التي تحفظها في صورك أو تشاركها فتبقى في المكان الذي وضعتها فيه.
        </p>

        <h3 className="text-lg font-semibold">بدون حساب</h3>
        <p>
          لا يوجد حساب ولا تسجيل، والحد اليومي المجاني يُحسب على جوالك. لحماية الخدمة من إساءة الاستخدام يحدد خادمنا عدد
          الطلبات من عنوان الإنترنت الواحد (IP) في الدقيقة، ولا نحتفظ بسجل لهذه العناوين.
        </p>

        <h3 className="text-lg font-semibold">أعداد مجهولة وبلاغات</h3>
        <p>
          لمعرفة المزايا المستخدمة يحسب التطبيق أحداثًا مجهولة مثل «اكتمل تصميم». يُحفظ مع كل حدث اسمه والمنصة (أندرويد)
          والوقت فقط، ولا يمكن ربطه بك، وتُحذف بعد سنة تقريبًا. وإذا بلّغت عن صورة يصلنا السبب الذي اخترته مع المكان
          والستايل، ولا تصلنا الصورة.
        </p>

        <h3 className="text-lg font-semibold">الأذونات</h3>
        <p>
          يطلب التطبيق الكاميرا فقط عندما تختار تصوير الغرفة. واختيار صورة يتم من نافذة الصور في أندرويد، فلا يرى التطبيق
          إلا الصورة التي تختارها.
        </p>

        <h3 className="text-lg font-semibold">الإعلانات (Google AdMob)</h3>
        <p>
          التطبيق مجاني ويعرض إعلانات: إعلانات داخل بعض الشاشات، وإعلانًا بملء الشاشة أحيانًا، وإعلانات اختيارية تشاهدها إذا
          حبيت للحصول على تصميم إضافي. لا نشارك صورك مع المعلنين أبدًا. لعرض الإعلانات وقياسها ومنع الاحتيال قد تجمع Google
          معرّف الإعلانات في جهازك وعنوان IP (الذي يدل على موقع تقريبي) ومعلومات عن استخدام التطبيق والإعلانات. في الاتحاد
          الأوروبي والمملكة المتحدة يطلب التطبيق موافقتك أولًا، وتقدر تغيّر اختيارك لاحقًا من الإعدادات. ويمكنك إعادة ضبط
          معرّف الإعلانات أو إيقاف تخصيص الإعلانات من إعدادات أندرويد. للمزيد:{" "}
          <a className="underline" href={googleAds} dir="ltr">
            {googleAds}
          </a>
        </p>

        <h3 className="text-lg font-semibold">الدقة والأطفال</h3>
        <p>
          الصور من الذكاء الاصطناعي وهي أفكار وليست مخططات بناء، فتأكد من المقاسات واسأل مختصًا قبل أن تبني أو تشتري.
          التطبيق لجمهور عام من عمر 13 سنة فأكثر، وليس موجّهًا للأطفال دون 13 سنة.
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
