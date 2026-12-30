import type { Metadata } from "next";

// Privacy policy for the Android app "Decovia", which redesigns a room from one photo. Linked from the app and its Google Play listing.
// The list under "Data collected and shared for ads" has to say the same as the app's Data safety form on Google Play.
export const metadata: Metadata = {
  title: "Decovia – Privacy Policy",
  description: "Privacy policy for the Decovia room design app.",
  robots: { index: true, follow: true },
};

const updated = "30 December 2026";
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
          When you press &quot;Redesign it&quot;, a smaller copy of the photo, its size and your choices (such as room, style and colors) are
          sent over an encrypted connection to our server, which runs on Cloudflare. The new picture is made there by an AI
          model on Cloudflare Workers AI and sent back to your phone. Our server holds the photo in memory only while the
          picture is being made. We do not store the photo or the result, look at them, or use them to train any model. No
          photo is sent until you press the button. Please avoid photos with people or private papers in them.
        </p>

        <h2 className="text-lg font-semibold">Your designs stay on your phone</h2>
        <p>
          The before and after pictures are saved only on your device, and the app keeps them out of Android&apos;s backup.
          You can delete one design or all of them in the app, and uninstalling the app deletes them too. A picture you
          save to your gallery or share stays where you put it.
        </p>

        <h2 className="text-lg font-semibold">No account</h2>
        <p>
          There is no account or sign-up, and the app never asks for your name, email or phone number. Your own daily free
          limit is counted on your phone. Our server also counts how many designs all users together make each day, as one
          number with nothing about who made them. To protect the service from abuse, our server limits how many requests
          one internet address (IP) can make per minute. Like any web host, Cloudflare, which runs our server, sees your
          IP address when the app connects to it, and its technical logs keep that address, the time, the kind of
          request and basic connection details for up to 7 days. Our own log lines hold only the room, the style, the time taken and errors. Your
          photo is never in any log, and we do not use the logs to find out who anyone is.
        </p>

        <h2 className="text-lg font-semibold">Anonymous counts and reports</h2>
        <p>
          To see which features are used, the app counts anonymous events such as &quot;design finished&quot;. Each count
          stores only the event name, the platform (Android) and the time, with nothing about who you are. Counts are
          deleted after about a year. If you report a picture, we receive the reason you chose, the room, the style and
          the time, not the picture. We keep reports without a set end date; they carry nothing about who sent them.
        </p>

        <h2 className="text-lg font-semibold">Permissions</h2>
        <p>
          The app asks for the camera only when you choose to take a photo. Choosing a photo uses Android&apos;s photo
          picker, so the app sees only the photo you pick. On Android 12 and older, the app asks for storage access when
          you save a picture to your gallery.
        </p>

        <h2 className="text-lg font-semibold">Ads (Google AdMob)</h2>
        <p>
          The app is free and shows ads from Google AdMob: ads inside some screens, an occasional full-screen ad, and
          optional ads you choose to watch for one more design. Your photos are never shared with advertisers. In the EU,
          UK and similar regions the app asks for your consent first, and you can change your choice later in the
          app&apos;s settings.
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
          Google keeps and deletes it under its own privacy policy. Google does not pass this data to us; we see only totals in
          Google&apos;s ad reports. Apart from this and what the sections above describe, the app collects nothing. You
          can reset or delete your advertising ID, or turn off ad personalization, in your Android settings. Learn more:{" "}
          <a className="underline break-words" href={googleAds}>
            {googleAds}
          </a>
        </p>

        <h2 className="text-lg font-semibold">Rating the app</h2>
        <p>
          If you rate the app, in Google Play&apos;s rating card inside the app or on its Google Play page, your rating
          and what you write go to Google Play. The app itself does not see them.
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
        <p className="text-sm text-muted-foreground">آخر تحديث: 30 ديسمبر 2026</p>
        <p>
          Decovia تطبيق أندرويد يعرض لك غرفتك بستايل جديد: تصوّر الغرفة أو تختار صورة، ثم تختار الستايل، ويصنع التطبيق صورة
          جديدة للغرفة بالذكاء الاصطناعي. من تطوير سعيد محمد سعد الدوسري. توضح هذه الصفحة البيانات التي يستخدمها التطبيق.
        </p>

        <h3 className="text-lg font-semibold">صورتك: نستخدمها لعمل التصميم ولا نحفظها</h3>
        <p>
          عندما تضغط «صمّمها من جديد» تُرسل نسخة أصغر من الصورة مع مقاسها واختياراتك (مثل المكان والستايل والألوان) عبر اتصال مشفّر إلى
          خادمنا على Cloudflare، وهناك يصنع نموذج ذكاء اصطناعي على Cloudflare Workers AI الصورة الجديدة وترجع إلى جوالك. تبقى
          الصورة في ذاكرة الخادم فقط أثناء عمل التصميم. لا نحفظ الصورة ولا النتيجة، ولا نطّلع عليهما، ولا نستخدمهما لتدريب
          أي نموذج. ولا تُرسل أي صورة قبل أن تضغط الزر. ننصحك بتجنب الصور التي فيها أشخاص أو أوراق خاصة.
        </p>

        <h3 className="text-lg font-semibold">تصاميمك في جوالك فقط</h3>
        <p>
          صور قبل وبعد محفوظة على جهازك فقط، والتطبيق لا يدخلها في النسخ الاحتياطي الخاص بأندرويد. تقدر تحذف تصميمًا واحدًا أو
          كل التصاميم من التطبيق، وتُحذف كلها عند حذف التطبيق. أما الصورة التي تحفظها في صورك أو تشاركها فتبقى في المكان
          الذي وضعتها فيه.
        </p>

        <h3 className="text-lg font-semibold">بدون حساب</h3>
        <p>
          لا يوجد حساب ولا تسجيل، ولا يطلب التطبيق اسمك أو بريدك أو رقم جوالك. حدّك اليومي المجاني يُحسب على جوالك. ويعدّ
          خادمنا كم تصميمًا صنعه كل المستخدمين معًا في اليوم، كرقم واحد بدون أي معلومة عمّن صنعها. لحماية الخدمة من إساءة
          الاستخدام يحدد خادمنا عدد الطلبات من عنوان الإنترنت الواحد (IP) في الدقيقة. ومثل أي استضافة، ترى Cloudflare
          التي يعمل عليها خادمنا عنوان IP الخاص بك عند اتصال التطبيق بها، وتحتفظ سجلاتها التقنية بهذا العنوان ووقت الطلب
          ونوعه وتفاصيل الاتصال الأساسية حتى 7 أيام. أما سجلاتنا نحن ففيها فقط المكان والستايل ومدة التنفيذ والأخطاء. صورتك لا تدخل في أي سجل،
          ولا نستخدم السجلات لمعرفة هوية أي أحد.
        </p>

        <h3 className="text-lg font-semibold">أعداد مجهولة وبلاغات</h3>
        <p>
          لمعرفة المزايا المستخدمة يحسب التطبيق أحداثًا مجهولة مثل «اكتمل تصميم». يُحفظ مع كل حدث اسمه والمنصة (أندرويد)
          والوقت فقط، بدون أي شيء يدل عليك، وتُحذف بعد سنة تقريبًا. وإذا بلّغت عن صورة يصلنا السبب الذي اخترته مع المكان
          والستايل والوقت، ولا تصلنا الصورة. نحتفظ بالبلاغات دون مدة محددة، وليس فيها ما يدل على مرسلها.
        </p>

        <h3 className="text-lg font-semibold">الأذونات</h3>
        <p>
          يطلب التطبيق الكاميرا فقط عندما تختار تصوير الغرفة. واختيار صورة يتم من نافذة الصور في أندرويد، فلا يرى التطبيق
          إلا الصورة التي تختارها. وفي أندرويد 12 وما قبله، يطلب التطبيق إذن التخزين عندما تحفظ صورة في صورك.
        </p>

        <h3 className="text-lg font-semibold">الإعلانات (Google AdMob)</h3>
        <p>
          التطبيق مجاني ويعرض إعلانات من Google AdMob: إعلانات داخل بعض الشاشات، وإعلانًا بملء الشاشة أحيانًا، وإعلانات
          اختيارية تشاهدها إذا حبيت للحصول على تصميم إضافي. لا نشارك صورك مع المعلنين أبدًا. في الاتحاد الأوروبي والمملكة
          المتحدة والمناطق المشابهة يطلب التطبيق موافقتك أولًا، وتقدر تغيّر اختيارك لاحقًا من إعدادات التطبيق.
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
          وتحذفها حسب سياسة الخصوصية عندها. ولا ترسل Google هذه البيانات إلينا، ونرى فقط الأرقام الإجمالية في تقارير إعلانات
          Google. وغير هذا وما ذُكر في الأقسام السابقة لا يجمع التطبيق أي شيء. تقدر تعيد ضبط معرّف الإعلانات أو تحذفه أو
          توقف تخصيص الإعلانات من إعدادات أندرويد. للمزيد:{" "}
          <a className="underline break-words" href={googleAds} dir="ltr">
            {googleAds}
          </a>
        </p>

        <h3 className="text-lg font-semibold">تقييم التطبيق</h3>
        <p>
          إذا قيّمت التطبيق، من بطاقة التقييم الخاصة بـ Google Play داخل التطبيق أو من صفحته في Google Play، يذهب تقييمك وما
          تكتبه إلى Google Play. والتطبيق نفسه لا يراه.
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
