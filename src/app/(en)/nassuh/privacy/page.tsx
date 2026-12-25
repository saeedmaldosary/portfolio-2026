import type { Metadata } from "next";

// Privacy policy for the Android app "Voice to Text" («نصّه» in Arabic), which turns voice notes into text. Linked from the app and its Google Play listing.
export const metadata: Metadata = {
  title: "Voice to Text – Privacy Policy",
  description: "Privacy policy for the Voice to Text app, which turns voice notes into text.",
  robots: { index: true, follow: true },
};

const updated = "25 December 2026";
const email = "saeedmaldosary@gmail.com";
const googleAds = "https://policies.google.com/technologies/partner-sites";
const playSubs = "https://play.google.com/store/account/subscriptions";
const anthropicPrivacy = "https://www.anthropic.com/legal/privacy";

export default function NassuhPrivacy() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12 space-y-12 leading-7">
      <section className="space-y-4">
        <h1 className="text-2xl font-semibold">Voice to Text – Privacy Policy</h1>
        <p className="text-sm text-muted-foreground">Last updated: {updated}</p>
        <p>
          Voice to Text is an Android app that turns voice notes into text. You share a voice note to it from a chat
          app, pick an audio file, or record inside the app. It is made by Saeed Mohammed Saad Aldosari. This policy
          explains what data the app uses.
        </p>

        <h2 className="text-lg font-semibold">Audio: processed, never stored by us</h2>
        <p>
          When you share, pick or record a voice note, the audio is sent over an encrypted connection to our server,
          which runs on Cloudflare. Our server passes it to our speech-to-text providers only to produce the
          transcript: ElevenLabs (Speech to Text), with Cloudflare Workers AI as a backup when ElevenLabs is
          unavailable. We request deletion of the transcript at ElevenLabs right after it is returned to us. We never
          store the audio: our server holds it in memory only while it is being transcribed and discards it as soon as
          the text is ready. We do not listen to it or use it to train any model. The app also deletes its own temporary
          copy of the file. Audio is only sent when you choose a voice note.
        </p>
        <p>
          We ask ElevenLabs once to delete a transcript, and do not repeat the request if it fails. If ElevenLabs does
          not answer in time (30 to 60 seconds, depending on the length of the note), our server stops waiting and
          uses Cloudflare instead. It then has no transcript number to send, so it cannot ask for deletion, and a
          transcript may stay in our ElevenLabs account.
        </p>

        <h2 className="text-lg font-semibold">Transcripts stay on your phone</h2>
        <p>
          The text is sent back to the app and saved only on your device, in the app&apos;s history. Our server does not
          keep it. If you use &quot;Summarize&quot;, the text is sent to our server once to create the
          summary and is not stored there either. Our server passes it to Anthropic (Claude), our AI provider, only to
          write the summary, with Cloudflare Workers AI as a backup when Anthropic is unavailable. Anthropic processes it
          as our service provider: it does not use it to train its models and keeps it only for a limited time for
          safety and abuse monitoring (see{" "}
          <a className="underline" href={anthropicPrivacy}>
            Anthropic&apos;s privacy policy
          </a>
          ). Audio is never sent to Anthropic. You can delete one transcript or all of them in the app; uninstalling the
          app deletes them too.
        </p>

        <h2 className="text-lg font-semibold">No account; a random install ID</h2>
        <p>
          There is no account or sign-up. To apply the free daily limit, the app creates a random ID for this install
          (it is not your advertising ID, phone number or name). Our server keeps that ID with a count of how many notes
          were used each day; daily counts are deleted after about a week.
        </p>
        <p>
          With that ID our server also keeps the platform (Android), when the app was first and last used, and how
          many free summaries were used. If you buy Plus, it also keeps which plan it is, when a 30-day pass ends, and
          Google Play&apos;s purchase token. The plan and the token are removed when the app tells our server that Plus is
          no longer active. Apart from that, this record has no fixed end date at present.
        </p>
        <p>
          The record has no name, email or phone number, and the app does not show you the ID. So if you write to us,
          we cannot tell which record is yours, and we cannot delete it on request. What you can do is uninstall the
          app or clear its data in your phone&apos;s settings: this deletes the app&apos;s key to the record from your phone,
          and if you use the app again it gets a new ID. The old record stays on our server. For questions, use the
          email address at the end of this policy.
        </p>

        <h2 className="text-lg font-semibold">Your IP address</h2>
        <p>
          When the app first connects, our server stores your IP address with a count of requests in that minute, so
          that one address cannot create a large number of installs. It is not saved with your ID. A daily cleanup
          deletes it, about 25 hours later at most. For the anonymous counts below, our server uses a scrambled form
          (hash) of the IP address for the same kind of limit, and the same cleanup deletes it.
        </p>

        <h2 className="text-lg font-semibold">Technical logs</h2>
        <p>
          For each voice note, our server writes a technical log with details such as its length, file format and
          language, how long the work took, which service wrote the text, and whether Plus was active. It does not
          contain the audio, the text or your ID. Cloudflare keeps these logs, and a log of each request to our server
          that can include your IP address, for up to 7 days.
        </p>

        <h2 className="text-lg font-semibold">Anonymous usage counts</h2>
        <p>
          To see which app features are used, the app and our server count anonymous events such as &quot;app
          opened&quot; or &quot;voice note transcribed&quot;. Each count stores only the event name, the platform (Android) and the time:
          no identifiers (not even the install ID above), no content, and it cannot be linked to you. Counts are deleted after 365 days.
        </p>
        <p>
          When you press a buy button (app version 1.4 and later), we also store one anonymous record: which plan it was,
          how it ended (for example bought or cancelled), how many seconds it took, the country of your Google Play
          account, the platform and the time. It has no install ID, purchase token or order number, and it is deleted
          after 365 days too.
        </p>

        <h2 className="text-lg font-semibold">Subscriptions and the 30-day pass (Voice to Text Plus)</h2>
        <p>
          Payments are handled by Google Play; we never see your card details. The app tells our server whether your
          subscription is active, with Google Play&apos;s purchase token, so that the Plus limits apply. You can manage
          or cancel the subscription at{" "}
          <a className="underline" href={playSubs}>
            {playSubs}
          </a>
          .
        </p>
        <p>
          The 30-day pass is a single payment that does not renew. For a pass, the app also sends our server the time of
          purchase, so that Plus ends after 30 days.
        </p>

        <h2 className="text-lg font-semibold">Microphone permission</h2>
        <p>
          The app asks for the microphone only when you choose to record a voice note inside the app. You can say no and
          still share or pick voice notes.
        </p>

        <h2 className="text-lg font-semibold">Ads (Google AdMob)</h2>
        <p>
          The free app shows a banner ad and optional ads you choose to watch for more voice notes. To show and measure
          ads and to prevent fraud, Google may collect your device&apos;s advertising ID, IP address (which gives an
          approximate location), and information about how the app and ads are used. In the EU, UK and similar regions
          the app asks for your consent first, and you can change your choice later from the app&apos;s settings. You
          can reset your advertising ID or turn off ad personalization in your Android settings. Voice to Text Plus has no ads.
          Learn more:{" "}
          <a className="underline" href={googleAds}>
            {googleAds}
          </a>
          .
        </p>

        <h2 className="text-lg font-semibold">Accuracy and children</h2>
        <p>
          Transcripts and summaries are made automatically and can contain mistakes; check them before relying on them.
          The app is made for a general audience aged 13 and over and is not directed at children under 13.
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
        <h2 className="text-2xl font-semibold">نصّه – سياسة الخصوصية</h2>
        <p className="text-sm text-muted-foreground">آخر تحديث: ٢٥ ديسمبر ٢٠٢٦</p>
        <p>
          «نصّه» تطبيق أندرويد يحوّل الرسائل الصوتية (الفويسات) إلى نص: تشارك الفويس له من تطبيق المحادثة، أو تختار ملف
          صوت، أو تسجّل داخل التطبيق. من تطوير سعيد محمد سعد الدوسري. توضح هذه الصفحة البيانات التي يستخدمها التطبيق.
        </p>

        <h3 className="text-lg font-semibold">الصوت: يُعالج ولا نحفظه</h3>
        <p>
          عندما تشارك فويس أو تختاره أو تسجّله، يُرسل الصوت عبر اتصال مشفّر إلى خادمنا على Cloudflare، ويرسله خادمنا إلى
          مزوّدي تحويل الكلام إلى نص لغرض واحد فقط هو استخراج النص: ElevenLabs، و Cloudflare Workers AI كبديل احتياطي إذا
          تعذّر ElevenLabs. ونطلب من ElevenLabs حذف النص عندهم مباشرة بعد ما يرجع لنا. لا نحفظ الصوت أبدًا: يبقى في ذاكرة
          خادمنا فقط أثناء التحويل ويُحذف أول ما يجهز النص، ولا نسمعه ولا نستخدمه لتدريب أي نموذج. ويحذف التطبيق نسخته
          المؤقتة من الملف كذلك. لا يُرسل أي صوت إلا عندما تختار فويس.
        </p>
        <p>
          نطلب من ElevenLabs حذف النص مرة واحدة، ولا نعيد الطلب إذا فشل. وإذا لم يرد ElevenLabs في الوقت المحدد (من ٣٠
          إلى ٦٠ ثانية حسب طول الفويس)، يتوقف خادمنا عن الانتظار ويستخدم Cloudflare بدلًا منه. وقتها لا يكون عند
          خادمنا رقم النص، فلا يقدر يطلب حذفه، وقد يبقى نص في حسابنا عند ElevenLabs.
        </p>

        <h3 className="text-lg font-semibold">النصوص في جوالك فقط</h3>
        <p>
          يرجع النص للتطبيق ويُحفظ على جهازك فقط في سجل التطبيق، ولا يحتفظ به خادمنا. إذا استخدمت «لخّص» يُرسل
          النص مرة واحدة لخادمنا لعمل الملخص ولا يُحفظ هناك أيضًا. يرسله خادمنا إلى Anthropic (Claude)، مزوّد الذكاء
          الاصطناعي عندنا، لغرض واحد هو كتابة الملخص، و Cloudflare Workers AI كبديل احتياطي إذا تعذّر Anthropic. تعالجه
          Anthropic نيابة عنّا: لا تستخدمه لتدريب نماذجها وتحتفظ به لفترة محدودة فقط لأغراض السلامة ومنع إساءة الاستخدام
          (انظر{" "}
          <a className="underline" href={anthropicPrivacy} dir="ltr">
            Anthropic Privacy Policy
          </a>
          ). الصوت لا يُرسل إلى Anthropic أبدًا. تقدر تحذف نصًا واحدًا أو كل النصوص من التطبيق، وتُحذف كلها عند حذف
          التطبيق.
        </p>

        <h3 className="text-lg font-semibold">بدون حساب، مع رقم عشوائي للتثبيت</h3>
        <p>
          لا يوجد حساب ولا تسجيل. لتطبيق الحد اليومي المجاني ينشئ التطبيق رقمًا عشوائيًا لهذا التثبيت (ليس معرّف الإعلانات
          ولا رقم جوالك ولا اسمك)، ويحفظ خادمنا هذا الرقم مع عدد الفويسات المستخدمة كل يوم، وتُحذف أعداد الأيام بعد أسبوع
          تقريبًا.
        </p>
        <p>
          ويحفظ خادمنا مع هذا الرقم أيضًا: المنصة (أندرويد)، ووقت أول استخدام وآخر استخدام للتطبيق، وعدد الملخصات
          المجانية المستخدمة. وإذا اشتريت نصّه بلس، يحفظ كذلك نوع الباقة، ووقت انتهاء باقة ٣٠ يوم، ورمز الشراء من
          Google Play. ويُحذف نوع الباقة ورمز الشراء عندما يُبلغ التطبيق خادمنا أن بلس لم يعد فعّالًا. وما عدا ذلك،
          ليس لهذا السجل مدة حفظ محددة حاليًا.
        </p>
        <p>
          لا يحتوي السجل على اسم ولا بريد ولا رقم جوال، والتطبيق لا يعرض لك الرقم العشوائي. لذلك إذا راسلتنا فلا نقدر
          نعرف أي سجل يخصّك، ولا نقدر نحذفه عند الطلب. اللي تقدر تسويه هو حذف التطبيق أو مسح بياناته من إعدادات جوالك:
          ينحذف من جوالك مفتاح التطبيق لهذا السجل، وإذا استخدمت التطبيق مرة ثانية ياخذ رقمًا جديدًا. أما السجل القديم
          فيبقى في خادمنا. وللاستفسار استخدم البريد الموجود في آخر هذه السياسة.
        </p>

        <h3 className="text-lg font-semibold">عنوان IP</h3>
        <p>
          عندما يتصل التطبيق أول مرة، يحفظ خادمنا عنوان IP مع عدد الطلبات في تلك الدقيقة، حتى لا ينشئ عنوان واحد عددًا
          كبيرًا من التثبيتات. ولا يُحفظ العنوان مع رقمك العشوائي. ويحذفه تنظيف يومي خلال ٢٥ ساعة تقريبًا كحد أقصى.
          وللإحصاءات المجهولة المذكورة تحت، يستخدم خادمنا صيغة مشفّرة (hash) من عنوان IP لحدّ مشابه، ويحذفها التنظيف
          نفسه.
        </p>

        <h3 className="text-lg font-semibold">السجلات التقنية</h3>
        <p>
          لكل فويس يكتب خادمنا سجلًا تقنيًا فيه تفاصيل مثل طوله وصيغة الملف واللغة، وكم استغرق التحويل، وأي خدمة كتبت
          النص، وهل بلس فعّال. ولا يحتوي على الصوت ولا النص ولا رقمك العشوائي. وتحتفظ Cloudflare بهذه السجلات، وبسجل
          لكل طلب يصل إلى خادمنا وقد يتضمن عنوان IP، لمدة تصل إلى ٧ أيام.
        </p>

        <h3 className="text-lg font-semibold">إحصاءات استخدام مجهولة</h3>
        <p>
          لمعرفة أي مزايا التطبيق تُستخدم، يحسب التطبيق وخادمنا أحداثًا مجهولة مثل «فتح التطبيق» أو «تحويل فويس». كل حدث يُحفظ فيه
          اسم الحدث والمنصة (أندرويد) والوقت فقط: بدون أي معرّفات (ولا حتى رقم التثبيت) ولا محتوى، ولا يمكن ربطه بك. وتُحذف بعد ٣٦٥ يومًا.
        </p>
        <p>
          عندما تضغط زر الشراء (من الإصدار ١٫٤ وما بعده) نحفظ أيضًا سجلًا مجهولًا واحدًا: أي باقة اخترت، وكيف انتهت العملية (مثل تم الشراء
          أو أُلغي)، وكم ثانية استغرقت، ودولة حسابك في Google Play، والمنصة والوقت. لا يحتوي على رقم التثبيت ولا رمز الشراء ولا رقم الطلب،
          ويُحذف كذلك بعد ٣٦٥ يومًا.
        </p>

        <h3 className="text-lg font-semibold">الاشتراك وباقة ٣٠ يوم (نصّه بلس)</h3>
        <p>
          الدفع يتم عن طريق Google Play ولا نرى بيانات بطاقتك. يُبلغ التطبيق خادمنا إذا كان اشتراكك فعّالًا مع رمز الشراء من
          Google Play لتطبيق مزايا بلس. تقدر تدير اشتراكك أو تلغيه من:{" "}
          <a className="underline" href={playSubs} dir="ltr">
            {playSubs}
          </a>
        </p>
        <p>
          باقة ٣٠ يوم دفعة واحدة ولا تتجدد. وعند شرائها يرسل التطبيق لخادمنا وقت الشراء أيضًا، عشان ينتهي بلس بعد ٣٠ يومًا.
        </p>

        <h3 className="text-lg font-semibold">إذن الميكروفون</h3>
        <p>يطلب التطبيق الميكروفون فقط عندما تختار تسجيل فويس داخله، ويمكنك الرفض ومواصلة المشاركة أو اختيار الملفات.</p>

        <h3 className="text-lg font-semibold">الإعلانات (Google AdMob)</h3>
        <p>
          تعرض النسخة المجانية شريطًا إعلانيًا وإعلانات اختيارية تشاهدها للحصول على فويسات زيادة. لعرض الإعلانات وقياسها
          ومنع الاحتيال قد تجمع Google معرّف الإعلانات في جهازك وعنوان IP (الذي يدل على موقع تقريبي) ومعلومات عن استخدام
          التطبيق والإعلانات. في الاتحاد الأوروبي والمملكة المتحدة يطلب التطبيق موافقتك أولًا، وتقدر تغيّر اختيارك لاحقًا من
          الإعدادات. يمكنك إعادة ضبط معرّف الإعلانات أو إيقاف تخصيص الإعلانات من إعدادات أندرويد. نصّه بلس بدون إعلانات.
          للمزيد:{" "}
          <a className="underline" href={googleAds} dir="ltr">
            {googleAds}
          </a>
        </p>

        <h3 className="text-lg font-semibold">الدقة والأطفال</h3>
        <p>
          النصوص والملخصات تُنشأ تلقائيًا وقد تحتوي أخطاء، فراجعها قبل الاعتماد عليها. التطبيق موجّه لجمهور عام من عمر ١٣
          سنة فأكثر، وليس موجّهًا للأطفال دون ١٣ سنة.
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
