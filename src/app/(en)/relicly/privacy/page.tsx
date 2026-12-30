import type { Metadata } from "next";

// Privacy policy for the Android app "Relicly", which identifies old and collectible items from photos. Linked from the app and its Google Play listing.
// The list under "Data collected and shared for ads" has to say the same as the app's Data safety form on Google Play.
export const metadata: Metadata = {
  title: "Relicly – Privacy Policy",
  description: "Privacy policy for the Relicly antique identifier app.",
  robots: { index: true, follow: true },
};

const updated = "30 December 2026";
const email = "saeedmaldosary@gmail.com";
const rates = "https://www.exchangerate-api.com";
const googleAds = "https://policies.google.com/technologies/partner-sites";

export default function ReliclyPrivacy() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12 space-y-12 leading-7">
      <section className="space-y-4">
        <h1 className="text-2xl font-semibold">Relicly – Privacy Policy</h1>
        <p className="text-sm text-muted-foreground">Last updated: {updated}</p>
        <p>
          Relicly is an Android app that tells you what an old or collectible item probably is and roughly what it could
          sell for, from one or two photos. The answers are written by AI. It is made by Saeed Mohammed Saad Aldosari. This
          policy explains what data the app uses.
        </p>

        <h2 className="text-lg font-semibold">Your photos: used to identify the item, never stored by us</h2>
        <p>
          When you press &quot;Find its value&quot;, smaller copies of the one or two photos, your optional note, the kind of item
          if you chose one, and the app language are sent over an encrypted connection to our server, which runs on
          Cloudflare. The answer is written there by an AI model on Cloudflare Workers AI and sent back to your phone. Our
          server holds the photos, the note and the answer in memory only while it works. We do not store them, look at
          them, or use them to train any model, and Cloudflare says that it does not use them to train AI models either.
          The one exception is the text of an answer that you report (see below). No photo is sent until you press the
          button. Please avoid photos with people or private papers in them.
        </p>

        <h2 className="text-lg font-semibold">Your collection is kept on your phone</h2>
        <p>
          Items you save, with their photos and answers, are kept on your device and not with us. If backup is on in your
          Android settings, Android may keep a copy in your own Google account. You can delete one item or all of them in
          the app, and uninstalling the app deletes what it has saved on the device. If you share your collection as a
          list, the names and estimates go where you send them. The photos are not part of that list.
        </p>

        <h2 className="text-lg font-semibold">No account</h2>
        <p>
          There is no account or sign-up, and the app never asks for your name, email or phone number. Your own daily free
          limit is counted on your phone. To protect the service from abuse, our server limits how many requests one
          internet address (IP) can make per minute. Like any web host, Cloudflare, which runs our server, sees your IP
          address when the app connects to it, and its technical logs keep that address, the time, the kind of request and
          basic connection details for up to 7 days. Our own log lines hold only the number of photos, the length of the
          request and answer, the time taken and errors. Your photos, your note and the answer are never in any log, and
          we do not use the logs to find out who anyone is.
        </p>

        <h2 className="text-lg font-semibold">Anonymous counts</h2>
        <p>
          To see which features are used, and to keep to a daily limit for all users together, we count anonymous events such
          as &quot;photo taken&quot; or &quot;valuation asked for&quot;. Each count stores only the event name, the platform (Android)
          and the time, with nothing about who you are. Counts are deleted after about a year.
        </p>

        <h2 className="text-lg font-semibold">When you report an answer</h2>
        <p>
          Under every answer you can press &quot;Report this answer&quot;. We then receive the reason you chose, the text of that
          answer (such as the name, the description and the estimated price), the app language, the platform and the time.
          We do not receive the photos or your note, and nothing says who sent the report. If our server cannot be
          reached, the report waits on your phone and is sent when you open the app again. We use reports to find and
          correct offensive or wrong answers, and delete them after about six months.
        </p>

        <h2 className="text-lg font-semibold">Currency rates and eBay</h2>
        <p>
          To show values in your currency, the app downloads exchange rates about once a day from ExchangeRate-API:{" "}
          <a className="underline break-words" href={rates}>
            {rates}
          </a>
          . That request contains no photo or item, but like any website visit it shows them your IP address. If you press
          &quot;See similar items sold on eBay&quot;, eBay opens in your browser with a search for that kind of item, and eBay&apos;s
          own privacy policy applies there.
        </p>

        <h2 className="text-lg font-semibold">Permissions</h2>
        <p>
          The app asks for the camera only when you choose to take a photo. Choosing a photo uses Android&apos;s photo picker,
          so the app sees only the photo you pick. On Android 9 and older, the camera also needs storage access, and the app asks for it then. The app does not ask for access to your location.
        </p>

        <h2 className="text-lg font-semibold">Ads (Google AdMob)</h2>
        <p>
          The app is free and shows ads from Google AdMob: ads inside some screens, an occasional full-screen ad, and
          optional ads you choose to watch for one more valuation. Your photos are never shared with advertisers. In the EU,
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
          Answers are written by AI and can be wrong. The prices are estimates from photos, not a certified appraisal, so ask a
          qualified appraiser before you buy, sell or insure. The app is made for a general audience aged 13 and over and is not directed at children under 13.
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
        <p className="text-sm text-muted-foreground">آخر تحديث: 30 ديسمبر 2026</p>
        <p>
          Relicly تطبيق أندرويد يخبرك من صورة أو صورتين ما هي القطعة القديمة غالبًا وبكم يمكن أن تُباع تقريبًا. الأجوبة يكتبها
          الذكاء الاصطناعي. من تطوير سعيد محمد سعد الدوسري. توضح هذه الصفحة البيانات التي يستخدمها التطبيق.
        </p>

        <h3 className="text-lg font-semibold">صورك: نستخدمها لمعرفة القطعة ولا نحفظها</h3>
        <p>
          عندما تضغط «اعرف قيمتها» تُرسل نسخة أصغر من الصورة أو الصورتين، مع ملاحظتك الاختيارية ونوع القطعة إن اخترته ولغة
          التطبيق، عبر اتصال مشفّر إلى خادمنا على Cloudflare، وهناك يكتب نموذج ذكاء اصطناعي على Cloudflare Workers AI الجواب
          ويرجع إلى جوالك. تبقى الصور والملاحظة والجواب في ذاكرة الخادم فقط أثناء العمل. لا نحفظها، ولا نطّلع عليها، ولا
          نستخدمها لتدريب أي نموذج، وتقول Cloudflare إنها لا تستخدمها أيضًا لتدريب نماذج الذكاء الاصطناعي. والاستثناء الوحيد نص
          الإجابة التي تبلّغ عنها (انظر أدناه). ولا تُرسل أي صورة قبل أن تضغط الزر. ننصحك بتجنب الصور التي فيها أشخاص أو أوراق خاصة.
        </p>

        <h3 className="text-lg font-semibold">مجموعتك محفوظة في جوالك</h3>
        <p>
          القطع التي تحفظها مع صورها وأجوبتها محفوظة على جهازك وليست لدينا. وإذا كان النسخ الاحتياطي مفعّلًا في إعدادات أندرويد
          فقد يحفظ أندرويد نسخة منها في حسابك أنت في Google. تقدر تحذف قطعة واحدة أو كل القطع من التطبيق، وحذف التطبيق يحذف
          ما حفظه على الجهاز. وإذا شاركت مجموعتك كقائمة تذهب الأسماء والتقديرات إلى المكان الذي ترسلها إليه، والصور ليست
          ضمن القائمة.
        </p>

        <h3 className="text-lg font-semibold">بدون حساب</h3>
        <p>
          لا يوجد حساب ولا تسجيل، ولا يطلب التطبيق اسمك أو بريدك أو رقم جوالك. حدّك اليومي المجاني يُحسب على جوالك. لحماية
          الخدمة من إساءة الاستخدام يحدد خادمنا عدد الطلبات من عنوان الإنترنت الواحد (IP) في الدقيقة. ومثل أي استضافة، ترى
          Cloudflare التي يعمل عليها خادمنا عنوان IP الخاص بك عند اتصال التطبيق بها، وتحتفظ سجلاتها التقنية بهذا العنوان ووقت
          الطلب ونوعه وتفاصيل الاتصال الأساسية حتى 7 أيام. أما سجلاتنا نحن ففيها فقط عدد الصور وطول الطلب والجواب ومدة
          التنفيذ والأخطاء. صورك وملاحظتك والجواب لا تدخل في أي سجل، ولا نستخدم السجلات لمعرفة هوية أي أحد.
        </p>

        <h3 className="text-lg font-semibold">أعداد مجهولة</h3>
        <p>
          لمعرفة المزايا المستخدمة، وللالتزام بحد يومي لكل المستخدمين معًا، نحسب أحداثًا مجهولة مثل «تم التصوير» أو «طُلب تقييم».
          يُحفظ مع كل حدث اسمه والمنصة (أندرويد) والوقت فقط، بدون أي شيء يدل عليك، وتُحذف بعد سنة تقريبًا.
        </p>

        <h3 className="text-lg font-semibold">عندما تبلّغ عن إجابة</h3>
        <p>
          تحت كل إجابة تقدر تضغط «أبلغ عن هذه الإجابة». يصلنا عندها السبب الذي اخترته ونص الإجابة (مثل الاسم والوصف والسعر
          المقدّر) ولغة التطبيق والمنصة والوقت. لا تصلنا الصور ولا ملاحظتك، ولا شيء يدل على مرسل البلاغ. وإذا تعذّر الوصول
          إلى خادمنا ينتظر البلاغ على جوالك ويُرسل عندما تفتح التطبيق مرة أخرى. نستخدم البلاغات لاكتشاف الإجابات المسيئة أو
          الخاطئة وتصحيحها، ونحذفها بعد ستة أشهر تقريبًا.
        </p>

        <h3 className="text-lg font-semibold">أسعار العملات وموقع eBay</h3>
        <p>
          لعرض القيمة بعملتك يحمّل التطبيق أسعار الصرف مرة في اليوم تقريبًا من ExchangeRate-API:{" "}
          <a className="underline break-words" href={rates} dir="ltr">
            {rates}
          </a>
          . لا يحتوي هذا الطلب على أي صورة أو قطعة، لكنه يُظهر لهم عنوان IP مثل زيارة أي موقع. وإذا ضغطت «شاهد قطعاً مشابهة
          بيعت على eBay» يفتح eBay في المتصفح مع بحث عن هذا النوع من القطع، وتنطبق هناك سياسة الخصوصية الخاصة بـ eBay.
        </p>

        <h3 className="text-lg font-semibold">الأذونات</h3>
        <p>
          يطلب التطبيق الكاميرا فقط عندما تختار التصوير. واختيار صورة يتم من نافذة الصور في أندرويد، فلا يرى التطبيق إلا
          الصورة التي تختارها. وفي أندرويد 9 وما قبله تحتاج الكاميرا أيضًا إلى إذن التخزين، فيطلبه التطبيق عندها. ولا يطلب التطبيق الوصول إلى موقعك.
        </p>

        <h3 className="text-lg font-semibold">الإعلانات (Google AdMob)</h3>
        <p>
          التطبيق مجاني ويعرض إعلانات من Google AdMob: إعلانات داخل بعض الشاشات، وإعلانًا بملء الشاشة أحيانًا، وإعلانات
          اختيارية تشاهدها إذا حبيت للحصول على تقييم إضافي. لا نشارك صورك مع المعلنين أبدًا. في الاتحاد الأوروبي والمملكة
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
          الأجوبة يكتبها الذكاء الاصطناعي وقد تكون خاطئة. الأسعار تقديرات من الصور وليست تثمينًا معتمدًا، فاسأل مثمّنًا مؤهلًا
          قبل أن تشتري أو تبيع أو تؤمّن.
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
