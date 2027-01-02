import type { Metadata } from "next";

// Privacy policy for the Android app "Sufra" (سُفرة), an AI calorie tracker. Linked from the app and its Google Play listing.
export const metadata: Metadata = {
  title: "Sufra – Privacy Policy",
  description: "Privacy policy for the Sufra calorie tracking app.",
  robots: { index: true, follow: true },
};

const updated = "2 January 2027";
const email = "saeedmaldosary@gmail.com";
const googleAds = "https://policies.google.com/technologies/partner-sites";
const googlePrivacy = "https://policies.google.com/privacy";
// The app's Google Play page. The Arabic link names the Arabic version of that page, so that search engines find it too.
const playEn = "https://play.google.com/store/apps/details?id=com.saldosary.sufra";
const playAr = "https://play.google.com/store/apps/details?id=com.saldosary.sufra&hl=ar";

export default function SufraPrivacy() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12 space-y-12 leading-7">
      <section className="space-y-4">
        <h1 className="text-2xl font-semibold">Sufra – Privacy Policy</h1>
        <p className="text-sm text-muted-foreground">Last updated: {updated}</p>
        <p>
          Sufra (سُفرة) is an Android app that estimates the calories in your meals from a photo or from a list of
          foods from many countries, with most values taken from public food tables (Canadian Nutrient File and USDA).
          It is made by Saeed Mohammed Saad Aldosari. This policy explains what data the app uses.
        </p>
        <p>
          The app&apos;s page on Google Play:{" "}
          <a className="underline" href={playEn}>
            Sufra, a calorie counter that works from a photo
          </a>
          .
        </p>

        <h2 className="text-lg font-semibold">Data on your phone</h2>
        <p>
          Your profile if you set one (sex, age, height, weight, activity and goal), the meals you log and your weight history are
          saved only on your device. There is no account. This data is deleted when you uninstall the app or use
          &quot;Clear data&quot; in the app&apos;s settings.
        </p>

        <h2 className="text-lg font-semibold">Meal photos</h2>
        <p>
          When you choose to scan a meal, the photo (reduced in size) and any description you type are sent over an
          encrypted connection to our server, which runs on Cloudflare, to estimate the food and calories. Our server
          passes them to Cloudflare Workers AI, our AI provider, only to produce that estimate. We no longer send any
          photos or descriptions to Anthropic, which produced the estimates (Claude) until the beginning of January 2027;
          it normally deletes what it received within 30 days, and can keep it longer when its safety checks flag it or
          the law requires it. We do not store the photo, link it to you or use it for anything else. Photos are never
          sent unless you press the scan button.
        </p>

        <h2 className="text-lg font-semibold">Daily photo count</h2>
        <p>
          To stop misuse, our server counts photo requests per internet address (IP address) for one day. This count keeps
          the address only as a scrambled code that changes every day, and it is deleted the next morning.
          Cloudflare also keeps a history of our database for up to 30 days, so that it can be restored after a fault, and
          the code stays in that history until then.
        </p>

        <h2 className="text-lg font-semibold">Camera and photos permissions</h2>
        <p>
          The app asks to use the camera or your photos only when you choose to scan a meal. You can say no and still
          add meals from the food list.
        </p>

        <h2 className="text-lg font-semibold">Anonymous usage counts</h2>
        <p>
          To see which app features are used, the app and our server count anonymous events such as &quot;app
          opened&quot; or &quot;meal scanned&quot;. Each count stores only the event name, the platform (Android) and the time:
          no identifiers, no content, and it cannot be linked to you. Counts are deleted after 365 days.
        </p>

        <h2 className="text-lg font-semibold">Ads (Google AdMob)</h2>
        <p>
          The free app shows ads from Google AdMob. To show and measure ads and to prevent fraud, Google may collect
          your device&apos;s advertising ID, IP address (which gives an approximate location), and information about
          how the app and ads are used. In the EU, UK and similar regions the app asks for your consent first. You can
          reset your advertising ID or turn off ad personalization in your Android settings. Learn more:{" "}
          <a className="underline" href={googleAds}>
            {googleAds}
          </a>
          .
        </p>

        <h2 className="text-lg font-semibold">Google Analytics for Firebase</h2>
        <p>
          The app uses Google Analytics for Firebase, a Google service, to measure how the app is used and whether our
          Google Ads campaigns bring people who actually use it (for example, whether an install came from an ad and a
          meal was then scanned). It collects the app instance ID, your device&apos;s advertising ID, device model, OS
          and app version, approximate location (city or country, inferred by Google from the IP address), and usage events such as app opens, session length, &quot;meal
          scanned&quot;, &quot;meal saved&quot; and &quot;Plus purchased&quot;. We send it no photos, food, profile,
          weight or other health data. Google processes this data as our service provider under the{" "}
          <a className="underline" href={googlePrivacy}>
            Google Privacy Policy
          </a>
          . You can reset or delete your advertising ID in your Android settings.
        </p>

        <h2 className="text-lg font-semibold">Health note and children</h2>
        <p>
          Calorie estimates are approximate and are not medical advice. The app is made for adults and is not directed
          at children under 13.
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
        <h2 className="text-2xl font-semibold">سُفرة – سياسة الخصوصية</h2>
        <p className="text-sm text-muted-foreground">آخر تحديث: ٢ يناير ٢٠٢٧</p>
        <p>
          «سُفرة» تطبيق أندرويد يقدّر سعرات وجباتك من صورة أو من قائمة أكلات من بلدان كثيرة، ومعظم قيمها من جداول غذائية
          عامة (Canadian Nutrient File و USDA). التطبيق من تطوير سعيد محمد سعد الدوسري. توضح هذه الصفحة البيانات التي يستخدمها التطبيق.
        </p>
        <p>
          صفحة التطبيق في Google Play:{" "}
          <a className="underline" href={playAr}>
            سُفرة، تطبيق حساب السعرات بالصور
          </a>
          .
        </p>

        <h3 className="text-lg font-semibold">بياناتك على جوالك</h3>
        <p>
          ملفك إذا أدخلته (الجنس والعمر والطول والوزن والنشاط والهدف) ووجباتك وأوزانك محفوظة على جهازك فقط، ولا يوجد حساب. تُحذف عند
          حذف التطبيق أو عند اختيار «مسح البيانات» من الإعدادات.
        </p>

        <h3 className="text-lg font-semibold">صور الوجبات</h3>
        <p>
          عندما تختار تصوير وجبة، تُرسل الصورة (بحجم مصغّر) وأي وصف تكتبه عبر اتصال مشفّر إلى خادمنا على Cloudflare لتقدير
          الأكل والسعرات فقط. يرسلها خادمنا إلى Cloudflare Workers AI، مزوّد الذكاء الاصطناعي عندنا، لغرض واحد هو عمل هذا
          التقدير. لم نعد نرسل أي صورة أو وصف إلى Anthropic، التي كانت تعمل التقديرات (Claude) حتى مطلع يناير ٢٠٢٧؛ وهي
          تحذف عادةً ما وصلها خلال ٣٠ يومًا، وقد تبقيه مدة أطول إذا أشارت إليه فحوص السلامة عندها أو ألزمها القانون. لا
          نحتفظ بالصورة ولا نربطها بك ولا نستخدمها لأي شيء آخر، ولا تُرسل أي صورة إلا عند ضغطك زر التحليل.
        </p>

        <h3 className="text-lg font-semibold">عدد الصور في اليوم</h3>
        <p>
          لمنع إساءة الاستخدام، يعدّ خادمنا طلبات تحليل الصور من كل عنوان إنترنت (IP) ليوم واحد. لا يُحفظ العنوان في هذا العدّ
          إلا كرمز مشفّر يتغيّر كل يوم، ويُحذف في صباح اليوم التالي. وتحتفظ Cloudflare أيضًا بسجل لقاعدة بياناتنا
          مدة تصل إلى ٣٠ يومًا لاستعادتها عند حدوث عطل، ويبقى الرمز في ذلك السجل حتى تنتهي المدة.
        </p>

        <h3 className="text-lg font-semibold">إذن الكاميرا والصور</h3>
        <p>يطلب التطبيق الكاميرا أو الصور فقط عند تصوير وجبة، ويمكنك الرفض والإضافة من القائمة.</p>

        <h3 className="text-lg font-semibold">إحصاءات استخدام مجهولة</h3>
        <p>
          لمعرفة أي مزايا التطبيق تُستخدم، يحسب التطبيق وخادمنا أحداثًا مجهولة مثل «فتح التطبيق» أو «تحليل وجبة». كل حدث يُحفظ فيه
          اسم الحدث والمنصة (أندرويد) والوقت فقط: بدون أي معرّفات ولا محتوى، ولا يمكن ربطه بك. وتُحذف بعد ٣٦٥ يومًا.
        </p>

        <h3 className="text-lg font-semibold">الإعلانات (Google AdMob)</h3>
        <p>
          تعرض النسخة المجانية إعلانات من Google AdMob. لعرض الإعلانات وقياسها ومنع الاحتيال قد تجمع Google معرّف الإعلانات
          في جهازك وعنوان IP (الذي يدل على موقع تقريبي) ومعلومات عن استخدام التطبيق والإعلانات. في الاتحاد الأوروبي والمملكة
          المتحدة يطلب التطبيق موافقتك أولًا. يمكنك إعادة ضبط معرّف الإعلانات أو إيقاف تخصيص الإعلانات من إعدادات أندرويد.
          للمزيد:{" "}
          <a className="underline" href={googleAds} dir="ltr">
            {googleAds}
          </a>
        </p>

        <h3 className="text-lg font-semibold">Google Analytics for Firebase</h3>
        <p>
          يستخدم التطبيق Google Analytics for Firebase، وهي خدمة من Google، لقياس استخدام التطبيق ومعرفة هل تجلب إعلاناتنا في
          Google Ads ناسًا يستخدمون التطبيق فعلًا (مثلًا: هل جاء التثبيت من إعلان ثم صُوّرت وجبة). تجمع معرّف تثبيت التطبيق
          ومعرّف الإعلانات في جهازك ونوع الجهاز ونظامه وإصدار التطبيق والموقع التقريبي (المدينة أو الدولة) الذي تستنتجه Google من عنوان IP، وأحداث الاستخدام مثل فتح التطبيق وطول
          الجلسة و«تحليل وجبة» و«حفظ وجبة» و«شراء بلس». لا نرسل إليها صورًا ولا أكلًا ولا ملفك ولا وزنك ولا أي بيانات صحية.
          تعالج Google هذه البيانات نيابة عنّا وفق{" "}
          <a className="underline" href={googlePrivacy} dir="ltr">
            Google Privacy Policy
          </a>
          ، ويمكنك إعادة ضبط معرّف الإعلانات أو حذفه من إعدادات أندرويد.
        </p>

        <h3 className="text-lg font-semibold">ملاحظة صحية والأطفال</h3>
        <p>تقديرات السعرات تقريبية وليست استشارة طبية. التطبيق موجّه للبالغين وليس للأطفال دون ١٣ سنة.</p>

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
