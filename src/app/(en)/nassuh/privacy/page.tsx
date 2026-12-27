import type { Metadata } from "next";

// Privacy policy for the Android app "Voice to Text" («نصّه» in Arabic), which turns voice notes into text. Linked from the app and its Google Play listing.
export const metadata: Metadata = {
  title: "Voice to Text – Privacy Policy",
  description: "Privacy policy for the Voice to Text app, which turns voice notes into text.",
  robots: { index: true, follow: true },
};

const updated = "27 December 2026";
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
          copy of the file. The only audio it sends is a voice note you shared, picked or recorded.
        </p>
        <p>
          From app version 1.6.4, a voice note without a text can stay on your phone if the app closes before the text is
          ready. From version 1.6.8, this is also so when you keep several shared ones for later, and from version 1.6.9
          when you keep a recording, for example because you have no connection or have used up the day&apos;s notes. When
          you next open the app, it may send the note by itself or ask you first. The audio is deleted once it has its
          text or when you leave its screen without keeping it, and otherwise after 7 days, or when you next open the app
          after that.
        </p>
        <p>
          If the app closes while you record, version 1.6.9 and later ask you when you next open the app whether to turn
          the unfinished recording into text. Without your yes, nothing of it is sent, and it is deleted after the same
          time. In earlier versions it can stay in the app&apos;s temporary files; version 1.6.9 deletes those files when
          it starts.
        </p>
        <p>
          From version 1.6.9, &quot;Delete my data&quot; and &quot;Delete all transcripts&quot; delete all this audio
          too, and you can delete a single recording in Settings. Uninstalling the app deletes it in every version.
        </p>
        <p>
          From version 1.7.0, the app asks under your first two texts whether the text is right. For this, the
          audio of these two texts stays on your phone a little longer: until you say yes or leave the text without
          choosing a language. If you say no and choose a language, the app sends the audio again, together with that
          language, and this goes on when you leave the text. The audio then stays until the new text is there or cannot
          be written, also after you leave, so that &quot;Try again&quot; works if it fails. It is deleted at the
          latest an hour after the text was first ready or, if the app is closed or asleep then, when you next open it.
          Deleting the text, &quot;Delete my data&quot; and &quot;Delete all transcripts&quot; delete it too.
        </p>
        <p>
          Our server passes the audio and the language to ElevenLabs, or to Cloudflare Workers AI as the backup, only to
          write this text, and keeps neither the audio nor the text.
        </p>
        <p>
          If a deletion request fails, our server repeats it up to two times. If ElevenLabs does not answer in time
          (30 to 60 seconds, depending on the length of the note), our server stops waiting and uses Cloudflare
          instead. If the answer arrives late, our server asks for that transcript to be deleted too, but it
          can only listen for up to about 30 seconds after it has sent you the text. So if every request fails, or the
          answer comes later than that, a transcript may stay in our ElevenLabs account.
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
          were used each day; daily counts are deleted after about a week. With Plus, it also keeps how many minutes of
          audio and summaries were used that day (a summary counts as a number of minutes); a daily cleanup deletes
          this, about 25 hours later at most. From app version 1.6.4, our server may also keep a mark for each note with
          this ID, for about two days at most, so that trying again after a lost answer does not use a second note: a
          one-way code made from a random key and the note&apos;s length, the time and the number of tries, but no
          audio or text.
        </p>
        <p>
          From version 1.7.0, when a text is written again in a language you choose, our server keeps with this
          ID how many notes were written again, for 7 days, and a mark for each of these notes, for one day. The next daily
          cleanup, about 25 hours later at most, deletes them. The mark holds one-way codes made from the random key, the
          note&apos;s length and the language, with the time and the number of tries. The language itself is not kept.
          &quot;Delete my data&quot; removes all this at once.
        </p>
        <p>
          With that ID our server also keeps the platform (Android), when the app was first and last used, and how
          many free summaries were used. If you buy Plus, it also keeps which plan it is, when a 30-day pass ends, and
          Google Play&apos;s purchase token. The plan and the token are removed when the app tells our server that
          Plus is no longer active. For up to about 8 days after you first use the app, our server also keeps with
          this ID whether you have had your first text and have used your one long first note (over 3 minutes);
          &quot;Delete my data&quot; removes this too.
        </p>
        <p>
          A daily cleanup deletes the whole record when the app has not contacted our server for 365 days, but never
          while the record shows an active subscription or pass. Our server learns only from the app that a
          subscription has ended. So if you remove the app while you are subscribed, the record stays. To avoid that,
          open the app once after the subscription has ended.
        </p>
        <p>
          You can delete the record yourself in app version 1.6.1 and later: open Settings and tap &quot;Delete my
          data&quot;. This deletes what our server keeps with your ID: when you first and last used the app, the daily
          counts, your free summaries and your plan. From version 1.6.9, it also deletes audio on your phone that still
          waits for its text. The transcripts on your phone stay, and Google Play keeps your purchases. The next time you
          use the app, it gets a new ID and a new record starts. With an active plan or pass this happens right away,
          because the app has to report it to our server again.
        </p>
        <p>
          Two traces go later. Counters that limit requests per minute carry the ID until the next daily
          cleanup, about 25 hours at most. Cloudflare also keeps a history of our database for up to 30 days, so that
          it can be restored after a fault.
        </p>
        <p>
          Removing the app does not delete the record on our server, only the app&apos;s key to it on your phone. The
          record has no name, email or phone number, and the app does not show you the ID. So if you write to us, we
          cannot tell which record is yours: please use the button in the app. For questions, use the email address at
          the end of this policy.
        </p>

        <h2 className="text-lg font-semibold">Your IP address</h2>
        <p>
          Our server does not store your IP address itself. When the app first connects, and for the anonymous counts
          below, it stores a scrambled form (hash) of the address with a count of requests in that minute, so that one
          address cannot send too many. The same kind of hash also limits how many long first voice notes (over 3
          minutes) and how many minutes of audio and summaries come from one address in a day. These hashes are not
          saved with your ID, and a daily cleanup deletes them, about 25 hours later at most. Cloudflare, which runs our
          server, receives the address with every connection.
        </p>

        <h2 className="text-lg font-semibold">Technical logs</h2>
        <p>
          For each voice note, our server writes a technical log with details such as its length, file format and
          language, how long the work took, which service wrote the text, and whether Plus was active. It also logs
          errors. Our server does not write the audio, the text, your ID or your IP address in these logs. Cloudflare
          keeps them for up to 7 days. We have turned off Cloudflare&apos;s own log of each request, which could
          include your IP address.
        </p>

        <h2 className="text-lg font-semibold">Anonymous usage counts</h2>
        <p>
          To see which app features are used, the app and our server count anonymous events such as &quot;app
          opened&quot; or &quot;voice note transcribed&quot;. Each count stores only the event name, the platform
          (Android) and the time: no identifiers (not even the install ID above), no content, and it cannot be linked
          to you. When a voice note cannot be turned into text, we also count the reason, the file type and a length
          band (such as &quot;3 to 15 minutes&quot;), without the audio, the text or anything that identifies your
          install. Counts are deleted after 365 days.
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
        <p className="text-sm text-muted-foreground">آخر تحديث: ٢٧ ديسمبر ٢٠٢٦</p>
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
          المؤقتة من الملف كذلك. والصوت الوحيد الذي يرسله هو فويس شاركته أو اخترته أو سجّلته.
        </p>
        <p>
          ومن الإصدار ١٫٦٫٤ قد يبقى في جوالك فويس ما تحوّل إلى نص، إذا انغلق التطبيق قبل ما يجهز النص. ومن الإصدار ١٫٦٫٨
          يبقى أيضًا إذا شاركت عدة فويسات واخترت تحتفظ بالباقي لوقت ثاني، ومن الإصدار ١٫٦٫٩ إذا اخترت تحتفظ بتسجيل، مثلًا
          لأن ما عندك اتصال أو انتهت فويسات اليوم. وعندما تفتح التطبيق مرة ثانية قد يرسله من نفسه أو يسألك أولًا. ويُحذف
          الصوت أول ما يجهز نصه أو عندما تطلع من شاشته بدون ما تحتفظ به، وإلا فبعد ٧ أيام، أو عندما تفتح التطبيق أول مرة
          بعدها.
        </p>
        <p>
          وإذا انغلق التطبيق وأنت تسجّل، يسألك من الإصدار ١٫٦٫٩ عندما تفتحه مرة ثانية إذا تبغى تحوّل التسجيل الناقص إلى
          نص. وبدون موافقتك ما يُرسل منه شيء، ويُحذف بعد نفس المدة. وفي الإصدارات الأقدم قد يبقى في ملفات التطبيق
          المؤقتة، ويحذف الإصدار ١٫٦٫٩ هذه الملفات عندما يشتغل.
        </p>
        <p>
          ومن الإصدار ١٫٦٫٩ يحذف «احذف بياناتي» و«احذف كل النصوص» كل هذا الصوت أيضًا، وتقدر تحذف تسجيلًا واحدًا من
          الإعدادات. وحذف التطبيق يحذفه في كل الإصدارات.
        </p>
        <p>
          ومن الإصدار ١٫٧٫٠ يسألك التطبيق تحت أول نصّين هل النص صحيح. وعشان كذا يبقى صوت هذين النصّين في جوالك
          مدة أطول شوي: إلى أن تقول نعم، أو تطلع من النص بدون ما تختار لغة. وإذا قلت لا واخترت لغة، يرسل التطبيق الصوت
          مرة ثانية ومعه هذه اللغة، ويكمّل حتى لو طلعت من النص. ويبقى الصوت إلى أن يجهز النص الجديد أو تتعذّر كتابته، حتى
          بعد ما تطلع، عشان يشتغل زر «جرّب مرة ثانية» إذا فشلت المحاولة. ويُحذف كحد أقصى بعد ساعة من أول ما جهز النص، وإذا
          كان التطبيق وقتها مغلقًا أو نائمًا، فعندما تفتحه أول مرة بعدها. ويُحذف أيضًا إذا حذفت النص، أو استخدمت «احذف بياناتي»
          أو «احذف كل النصوص».
        </p>
        <p>
          ويرسل خادمنا الصوت واللغة إلى ElevenLabs، أو إلى Cloudflare Workers AI كبديل احتياطي، لغرض واحد فقط هو كتابة
          هذا النص، ولا يحفظ الصوت ولا النص.
        </p>
        <p>
          إذا فشل طلب الحذف، يعيده خادمنا مرتين كحد أقصى. وإذا لم يرد ElevenLabs في الوقت المحدد (من ٣٠ إلى ٦٠ ثانية
          حسب طول الفويس)، يتوقف خادمنا عن الانتظار ويستخدم Cloudflare بدلًا منه. وإذا وصل الرد متأخرًا، يطلب خادمنا
          حذف ذلك النص أيضًا، لكنه يقدر ينتظر الرد المتأخر إلى ٣٠ ثانية تقريبًا فقط بعد ما يرسل لك النص. فإذا فشلت كل
          الطلبات، أو تأخر الرد أكثر من ذلك، فقد يبقى نص في حسابنا عند ElevenLabs.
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
          تقريبًا. ومع بلس يحفظ أيضًا عدد دقائق الصوت والملخصات المستخدمة في اليوم (يُحسب الملخص بعدد من الدقائق)،
          ويحذفه تنظيف يومي خلال ٢٥ ساعة تقريبًا كحد أقصى. ومن الإصدار ١٫٦٫٤ قد يحفظ خادمنا مع هذا الرقم أيضًا علامة لكل فويس، لمدة يومين تقريبًا كحد أقصى،
          حتى لا تُحسب إعادة المحاولة بعد ضياع الرد فويسًا ثانيًا: رمز باتجاه واحد من مفتاح عشوائي وطول الفويس، والوقت
          وعدد المحاولات، بدون الصوت ولا النص.
        </p>
        <p>
          ومن الإصدار ١٫٧٫٠، إذا كُتب نص من جديد بلغة تختارها، يحفظ خادمنا مع هذا الرقم عدد الفويسات التي كُتبت من
          جديد لمدة ٧ أيام، وعلامة لكل واحد منها لمدة يوم. ويحذفها التنظيف اليومي التالي خلال ٢٥ ساعة تقريبًا كحد أقصى.
          وفي العلامة رموز باتجاه واحد من المفتاح العشوائي وطول الفويس واللغة، مع الوقت وعدد المحاولات. ولا تُحفظ اللغة
          نفسها. وزر «احذف بياناتي» يحذف كل هذا مباشرة.
        </p>
        <p>
          ويحفظ خادمنا مع هذا الرقم أيضًا: المنصة (أندرويد)، ووقت أول استخدام وآخر استخدام للتطبيق، وعدد الملخصات
          المجانية المستخدمة. وإذا اشتريت نصّه بلس، يحفظ كذلك نوع الباقة، ووقت انتهاء باقة ٣٠ يوم، ورمز الشراء من
          Google Play. ويُحذف نوع الباقة ورمز الشراء عندما يُبلغ التطبيق خادمنا أن بلس لم يعد فعّالًا. ولمدة تصل إلى ٨
          أيام تقريبًا من أول استخدام للتطبيق، يحفظ خادمنا مع هذا الرقم أيضًا هل وصلك أول نص، وهل استخدمت فويسك الأول
          الطويل (أكثر من ٣ دقائق)، وزر «احذف بياناتي» يحذف ذلك أيضًا.
        </p>
        <p>
          ويحذف تنظيف يومي السجل كاملًا إذا لم يتصل التطبيق بخادمنا لمدة ٣٦٥ يومًا، لكنه لا يحذفه أبدًا ما دام يظهر
          فيه اشتراك أو باقة فعّالة. ولا يعرف خادمنا بانتهاء الاشتراك إلا من التطبيق، فإذا حذفت التطبيق وأنت مشترك
          يبقى السجل. ولتجنّب ذلك، افتح التطبيق مرة واحدة بعد انتهاء الاشتراك.
        </p>
        <p>
          تقدر تحذف السجل بنفسك من الإصدار ١٫٦٫١ وما بعده: افتح الإعدادات واضغط «احذف بياناتي». ينحذف ما يحفظه خادمنا
          مع رقمك العشوائي: وقت أول استخدام وآخر استخدام، وأعداد الأيام، وملخصاتك المجانية، وباقتك. ومن الإصدار ١٫٦٫٩
          ينحذف معه أي صوت في جوالك ما تحوّل إلى نص. وتبقى النصوص في جوالك، وتبقى مشترياتك عند Google Play. وعندما
          تستخدم التطبيق مرة ثانية ياخذ رقمًا جديدًا ويبدأ سجل جديد.
          وإذا كان عندك اشتراك أو باقة فعّالة يصير هذا مباشرة، لأن التطبيق لازم يُبلغ خادمنا بها من جديد.
        </p>
        <p>
          ويبقى أثران لفترة: عدّادات تحدّ من عدد الطلبات في الدقيقة وفيها الرقم، ويحذفها التنظيف اليومي خلال ٢٥
          ساعة تقريبًا كحد أقصى. وتحتفظ Cloudflare كذلك بتاريخ قاعدة بياناتنا لمدة تصل إلى ٣٠ يومًا، حتى يمكن
          استرجاعها عند حدوث عطل.
        </p>
        <p>
          حذف التطبيق لا يحذف السجل من خادمنا، بل يحذف من جوالك مفتاح التطبيق لهذا السجل فقط. ولا يحتوي السجل على اسم
          ولا بريد ولا رقم جوال، والتطبيق لا يعرض لك الرقم العشوائي. لذلك إذا راسلتنا فلا نقدر نعرف أي سجل يخصّك،
          فاستخدم الزر الموجود في التطبيق. وللاستفسار استخدم البريد الموجود في آخر هذه السياسة.
        </p>

        <h3 className="text-lg font-semibold">عنوان IP</h3>
        <p>
          لا يحفظ خادمنا عنوان IP نفسه. عندما يتصل التطبيق أول مرة، وللإحصاءات المجهولة المذكورة تحت، يحفظ بصمة رقمية
          (hash) من العنوان مع عدد الطلبات في تلك الدقيقة، حتى لا يرسل عنوان واحد طلبات كثيرة. وببصمة مماثلة يحدّ من
          عدد الفويسات الأولى الطويلة (أكثر من ٣ دقائق) وعدد دقائق الصوت والملخصات من العنوان الواحد في اليوم. ولا تُحفظ هذه البصمات مع رقمك
          العشوائي، ويحذفها تنظيف يومي خلال ٢٥ ساعة تقريبًا كحد أقصى. ويصل العنوان مع كل اتصال إلى Cloudflare التي
          تشغّل خادمنا.
        </p>

        <h3 className="text-lg font-semibold">السجلات التقنية</h3>
        <p>
          لكل فويس يكتب خادمنا سجلًا تقنيًا فيه تفاصيل مثل طوله وصيغة الملف واللغة، وكم استغرق التحويل، وأي خدمة كتبت
          النص، وهل بلس فعّال. ويسجّل الأخطاء أيضًا. ولا يكتب فيها الصوت ولا النص ولا رقمك العشوائي ولا عنوان IP.
          وتحتفظ بها Cloudflare لمدة تصل إلى ٧ أيام. وأوقفنا سجل Cloudflare الخاص بكل طلب، لأنه قد يتضمن عنوان IP.
        </p>

        <h3 className="text-lg font-semibold">إحصاءات استخدام مجهولة</h3>
        <p>
          لمعرفة أي مزايا التطبيق تُستخدم، يحسب التطبيق وخادمنا أحداثًا مجهولة مثل «فتح التطبيق» أو «تحويل فويس». كل
          حدث يُحفظ فيه اسم الحدث والمنصة (أندرويد) والوقت فقط: بدون أي معرّفات (ولا حتى رقم التثبيت) ولا محتوى، ولا
          يمكن ربطه بك. وإذا تعذّر تحويل فويس إلى نص، نحسب أيضًا السبب ونوع الملف وفئة الطول (مثل «من ٣ إلى ١٥
          دقيقة»)، بدون الصوت ولا النص ولا أي شيء يدل على تثبيتك. وتُحذف هذه الإحصاءات بعد ٣٦٥ يومًا.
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
