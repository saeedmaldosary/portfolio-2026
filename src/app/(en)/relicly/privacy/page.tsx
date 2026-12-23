import type { Metadata } from "next";

// Privacy policy for the Android app "Relicly", which identifies antiques from photos. Linked from the app and its Google Play listing.
export const metadata: Metadata = {
  title: "Relicly – Privacy Policy",
  description: "Privacy policy for the Relicly antique identifier app.",
  robots: { index: true, follow: true },
};

const updated = "23 December 2026";
const email = "saeedmaldosary@gmail.com";
const googleAds = "https://policies.google.com/technologies/partner-sites";
const anthropic = "https://www.anthropic.com/legal/privacy";
const rates = "https://www.exchangerate-api.com";

export default function ReliclyPrivacy() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12 space-y-12 leading-7">
      <section className="space-y-4">
        <h1 className="text-2xl font-semibold">Relicly – Privacy Policy</h1>
        <p className="text-sm text-muted-foreground">Last updated: {updated}</p>
        <p>
          Relicly is an Android app that tells you what an old or collectible item probably is and roughly what it could
          sell for, from one or two photos. It is made by Saeed Mohammed Saad Aldosari. This policy explains what data the
          app uses.
        </p>

        <h2 className="text-lg font-semibold">Your photos: used to identify the item</h2>
        <p>
          When you ask for a valuation, the photos of the item, your optional note and category, and the app language are
          sent over an encrypted connection to our server, which runs on Cloudflare. Our server passes them to our AI
          provider, Anthropic, which writes the answer, and sends that answer to your phone. Our server does not store the
          photos, the note or the answer. Anthropic handles them under its own terms and may keep them for a limited time,
          for example to prevent abuse. Nothing is sent until you ask for a valuation. Please avoid photos with people or
          private papers in them. Anthropic&apos;s policy:{" "}
          <a className="underline" href={anthropic}>
            {anthropic}
          </a>
          .
        </p>

        <h2 className="text-lg font-semibold">Your collection stays on your phone</h2>
        <p>
          Items you keep, with their photos and answers, are saved only on your device. You can delete them in the app, and
          uninstalling the app deletes them too. If you share an item or your collection, it goes only where you send it.
        </p>

        <h2 className="text-lg font-semibold">No account</h2>
        <p>
          There is no account or sign-up. The daily free limit is counted on your phone. To protect the service from abuse,
          our server limits how many requests one internet address (IP) can make per minute; we do not keep a record of
          those addresses.
        </p>

        <h2 className="text-lg font-semibold">Anonymous counts</h2>
        <p>
          To see which features are used, the app counts anonymous events such as &quot;photo taken&quot;. Each count stores
          only the event name, the platform (Android) and the time, and cannot be linked to you. Counts are deleted after
          about a year.
        </p>

        <h2 className="text-lg font-semibold">Currency rates</h2>
        <p>
          To show values in your currency, the app downloads daily exchange rates from ExchangeRate-API ({" "}
          <a className="underline" href={rates}>
            {rates}
          </a>{" "}
          ). That request contains no photo or item, but like any website visit it shows them your IP address.
        </p>

        <h2 className="text-lg font-semibold">Permissions</h2>
        <p>
          The app asks for the camera only when you choose to take a photo. Choosing a photo uses Android&apos;s photo
          picker, so the app sees only the photo you pick.
        </p>

        <h2 className="text-lg font-semibold">Ads (Google AdMob)</h2>
        <p>
          The app is free and shows ads: ads inside some screens, an occasional full-screen ad, and optional ads you choose
          to watch for one more valuation. Your photos are never shared with advertisers. To show and measure ads and to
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
          Answers are written by AI and can be wrong. They are estimates, not a professional appraisal, so ask a specialist
          before you buy, sell or insure. The app is made for a general audience aged 13 and over and is not directed at
          children under 13.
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
        <h2 className="text-2xl font-semibold">Relicly – سياسة الخصوصية</h2>
        <p className="text-sm text-muted-foreground">آخر تحديث: 23 ديسمبر 2026</p>
        <p>
          Relicly تطبيق أندرويد يخبرك من صورة أو صورتين ما هي القطعة القديمة غالبًا وكم ممكن تنباع تقريبًا. من تطوير سعيد
          محمد سعد الدوسري. توضح هذه الصفحة البيانات التي يستخدمها التطبيق.
        </p>

        <h3 className="text-lg font-semibold">صورك: نستخدمها لمعرفة القطعة</h3>
        <p>
          عندما تطلب التقييم تُرسل صور القطعة مع ملاحظتك الاختيارية ونوع القطعة ولغة التطبيق عبر اتصال مشفّر إلى خادمنا على
          Cloudflare، ويرسلها خادمنا إلى مزوّد الذكاء الاصطناعي Anthropic الذي يكتب الجواب، ثم يرجع الجواب إلى جوالك. خادمنا لا
          يحفظ الصور ولا الملاحظة ولا الجواب. أما Anthropic فتتعامل معها حسب شروطها وقد تحتفظ بها لمدة محدودة، مثلًا لمنع
          إساءة الاستخدام. ولا يُرسل أي شيء قبل أن تطلب التقييم. ننصحك بتجنب الصور التي فيها أشخاص أو أوراق خاصة. سياسة
          Anthropic:{" "}
          <a className="underline" href={anthropic} dir="ltr">
            {anthropic}
          </a>
        </p>

        <h3 className="text-lg font-semibold">مجموعتك في جوالك فقط</h3>
        <p>
          القطع التي تحفظها مع صورها وأجوبتها محفوظة على جهازك فقط. تقدر تحذفها من التطبيق، وتُحذف كلها عند حذف التطبيق. وإذا
          شاركت قطعة أو مجموعتك فإنها تذهب فقط إلى المكان الذي ترسلها إليه.
        </p>

        <h3 className="text-lg font-semibold">بدون حساب</h3>
        <p>
          لا يوجد حساب ولا تسجيل، والحد اليومي المجاني يُحسب على جوالك. لحماية الخدمة من إساءة الاستخدام يحدد خادمنا عدد
          الطلبات من عنوان الإنترنت الواحد (IP) في الدقيقة، ولا نحتفظ بسجل لهذه العناوين.
        </p>

        <h3 className="text-lg font-semibold">أعداد مجهولة</h3>
        <p>
          لمعرفة المزايا المستخدمة يحسب التطبيق أحداثًا مجهولة مثل «تم التصوير». يُحفظ مع كل حدث اسمه والمنصة (أندرويد)
          والوقت فقط، ولا يمكن ربطه بك، وتُحذف بعد سنة تقريبًا.
        </p>

        <h3 className="text-lg font-semibold">أسعار العملات</h3>
        <p>
          لعرض القيمة بعملتك يحمّل التطبيق أسعار الصرف اليومية من{" "}
          <a className="underline" href={rates} dir="ltr">
            {rates}
          </a>{" "}
          ولا يحتوي هذا الطلب على أي صورة أو قطعة، لكنه يُظهر لهم عنوان IP مثل زيارة أي موقع.
        </p>

        <h3 className="text-lg font-semibold">الأذونات</h3>
        <p>
          يطلب التطبيق الكاميرا فقط عندما تختار التصوير. واختيار صورة يتم من نافذة الصور في أندرويد، فلا يرى التطبيق إلا
          الصورة التي تختارها.
        </p>

        <h3 className="text-lg font-semibold">الإعلانات (Google AdMob)</h3>
        <p>
          التطبيق مجاني ويعرض إعلانات: إعلانات داخل بعض الشاشات، وإعلانًا بملء الشاشة أحيانًا، وإعلانات اختيارية تشاهدها إذا
          حبيت للحصول على تقييم إضافي. لا نشارك صورك مع المعلنين أبدًا. لعرض الإعلانات وقياسها ومنع الاحتيال قد تجمع Google
          معرّف الإعلانات في جهازك وعنوان IP (الذي يدل على موقع تقريبي) ومعلومات عن استخدام التطبيق والإعلانات. في الاتحاد
          الأوروبي والمملكة المتحدة يطلب التطبيق موافقتك أولًا، وتقدر تغيّر اختيارك لاحقًا من الإعدادات. ويمكنك إعادة ضبط
          معرّف الإعلانات أو إيقاف تخصيص الإعلانات من إعدادات أندرويد. للمزيد:{" "}
          <a className="underline" href={googleAds} dir="ltr">
            {googleAds}
          </a>
        </p>

        <h3 className="text-lg font-semibold">الدقة والأطفال</h3>
        <p>
          الأجوبة من الذكاء الاصطناعي وقد تكون خاطئة، وهي تقدير وليست تثمينًا رسميًا، فاسأل مختصًا قبل أن تشتري أو تبيع أو
          تؤمّن. التطبيق لجمهور عام من عمر 13 سنة فأكثر، وليس موجّهًا للأطفال دون 13 سنة.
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
