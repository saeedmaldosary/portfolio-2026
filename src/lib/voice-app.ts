// Texts of the voice-note app's pages (/nassuh/<lang>/), one per store language. Each page first answers the question people
// search for, how to get a voice message as text, and that answer differs by language: what WhatsApp or Live Caption can do does.
// Facts about the app come only from the checked store texts (nassuh-app, store/listing.md and store/listing-languages.md) and
// the privacy page. Facts about other companies were read in the pages under "sources" on 25 December 2026: when they change,
// change the text and the date in "sourcesTitle".
// The French text has no-break spaces before ? ! : » and after «: keep them.
// Rules: no prices, no "best", no ratings; other companies by name only to describe what their own apps do; only the Arabic page says «نصّه».

export type VoicePage = {
  hreflang: string; // also the utm_campaign and the hl of the Google Play link
  ogLocale: string;
  langName: string; // in its own language, for the list of languages
  appName: string; // the store name
  title: string;
  description: string;
  h1: string;
  lead: string;
  install: string;
  installNote: string;
  example: { label: string; time: string; text: string }; // the invented note of the store pictures
  /** The answer to the page's question: every way to do it, also without the app. */
  waysTitle: string;
  waysIntro: string;
  ways: { name: string; text: string }[];
  sourcesTitle: string;
  sources: { name: string; url: string }[]; // where the statements about other companies were checked
  independent: string;
  stepsTitle: string;
  steps: [string, string, string];
  stepsMore: string;
  stepsAlt: string;
  doesTitle: string;
  does: string[];
  freeTitle: string;
  free: string[];
  plusTitle: string;
  plus: string[];
  plusPay: string;
  plusAlt: string;
  privacyTitle: string;
  privacy: string[];
  privacyLink: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
  closing: string; // above the last install button
  languagesTitle: string;
  madeBy: string;
};

/** The key is the address: /nassuh/<key>/ */
export const voicePages = {
  en: {
    hreflang: "en",
    ogLocale: "en_US",
    langName: "English",
    appName: "Transcribe Voice Notes to Text",
    title: "How to Turn a Voice Message into Text on Android",
    description: "WhatsApp, Telegram and Android can turn some voice messages into text. See what works on your phone, where each way stops, and a free app for the rest.",
    h1: "How to turn a voice message into text",
    lead: "Check your chat app first: WhatsApp and Telegram can write out voice messages themselves, within limits. If yours can’t, share the voice message to a transcription app like this one and read it instead.",
    install: "Get it on Google Play",
    installNote: "For Android. Free to use every day, with ads.",
    example: {
      label: "Example",
      time: "0:18",
      text: "Hey! Just landed, the flight was a bit late. Can you pick me up from Terminal 5 around 8? If you’re busy, no worries, I’ll grab a taxi. Oh, and Mom says dinner is at her place on Friday.",
    },
    waysTitle: "Six ways to read a voice message",
    waysIntro: "Start with what is already on your phone. It may be all you need.",
    ways: [
      {
        name: "WhatsApp: built in for English",
        text: "Go to Settings > Chats, turn on Voice message transcripts and choose your language. Then touch and hold a voice message, tap the three dots and choose Transcribe. The text is made on your phone, so nobody else sees it. On Android it covers only English, Portuguese, Spanish and Russian.",
      },
      {
        name: "Telegram: a couple a week for free",
        text: "Tap the →A button on the voice message. Telegram announced 2 messages a week for everyone; unlimited use comes with Telegram Premium.",
      },
      {
        name: "Google Messages",
        text: "Open the chat and tap View transcript at the top of the voice message. Not there? Look under Messages settings > Voice message transcription.",
      },
      {
        name: "Live Caption: many apps, while it plays",
        text: "Press a volume button, tap the menu under the slider, then Live Caption, and play the message. The words appear on screen, even without internet once the language is downloaded. But you have to play the message to the end, and the captions are not saved. Pixel phones have it, and some other Android phones.",
      },
      {
        name: "Ask the sender to dictate",
        text: "Most phone keyboards have a microphone key that types what you say. For the friend who always sends five minutes of audio, it is just as quick, and you get normal text.",
      },
      {
        name: "A transcription app",
        text: "Worth it when your chat app has no transcripts, when the language isn’t covered, or when you want text you can copy and keep. The steps for ours are below.",
      },
    ],
    sourcesTitle: "Checked on December 25, 2026, in the help pages of",
    sources: [
      { name: "WhatsApp", url: "https://faq.whatsapp.com/241617298315321/?cms_platform=android" },
      { name: "Telegram", url: "https://telegram.org/blog/similar-channels" },
      { name: "Google Messages", url: "https://support.google.com/messages/answer/6080324?hl=en" },
      { name: "Live Caption", url: "https://support.google.com/accessibility/android/answer/9350862?hl=en" },
    ],
    independent: "These features change, and phones differ. Our app is independent: none of the companies named here makes or endorses it.",
    stepsTitle: "With this app, in three steps",
    steps: ["Long-press the voice note in your chat app", "Tap Share", "Pick Voice to Text, and the text appears"],
    stepsMore: "You can also pick an audio file from your phone, or record inside the app.",
    stepsAlt: "The app’s home screen with the three steps to transcribe a voice note from a chat",
    doesTitle: "What the app does",
    does: [
      "Speech to text in English, Spanish, French, Hindi, Urdu, Turkish, Arabic and more. The language is detected for you.",
      "Arabic dialects, written the way people speak them.",
      "Common audio formats: opus, ogg, m4a, mp3, aac and wav.",
      "Copy or share the text in one tap.",
      "Your recent notes, saved on your phone.",
    ],
    freeTitle: "What is free",
    free: [
      "5 voice notes a day, up to 3 minutes each",
      "Watch an ad to get 5 more, twice a day",
      "1 summary to try: the key points of a note in a few bullets",
      "The free app shows ads",
    ],
    plusTitle: "What is paid: Plus",
    plus: [
      "Unlimited voice notes (a daily fair-use limit applies)",
      "Voice notes up to 15 minutes",
      "Summarize: the key points of a note in a few bullets",
      "No ads",
    ],
    plusPay:
      "Take a 30-day pass, paid once, or subscribe monthly or yearly. You see the price in your currency before you buy.",
    plusAlt: "A voice note as text, with its key points in a few bullets underneath",
    privacyTitle: "Your privacy",
    privacy: [
      "Audio goes over an encrypted connection to our server, which passes it to our speech-to-text providers only to produce the text: ElevenLabs, with Cloudflare as a backup. We never store the audio, and our server doesn’t keep the text.",
      "If you tap Summarize, our server passes the text to Anthropic, with Cloudflare as a backup, only to write the summary.",
      "Your transcripts are saved on your phone, and you can delete them any time.",
      "No account and no sign-up.",
    ],
    privacyLink: "Read the privacy policy",
    faqTitle: "Questions and answers",
    faq: [
      {
        q: "Does it work with my chat app?",
        a: "Yes, if your chat app lets you share a voice note. If it only lets you save the audio, pick the saved file inside the app.",
      },
      {
        q: "Can it transcribe long voice messages?",
        a: "Up to 3 minutes each for free, and up to 15 minutes with Plus.",
      },
      {
        q: "How accurate is the text?",
        a: "It depends on how clear the audio is. Check the text before relying on it for anything important.",
      },
      { q: "Does it work offline?", a: "No. The app needs an internet connection to turn audio into text." },
      {
        q: "Do I have to cancel anything?",
        a: "Not with the 30-day pass: it ends by itself. Subscriptions renew automatically until you cancel in your store account, which you can do any time.",
      },
      {
        q: "Is there a way on iPhone?",
        a: "Our app is for Android only. On iPhone, WhatsApp can transcribe voice messages itself from iOS 16, and in more languages than on Android.",
      },
    ],
    closing: "Turn voice messages into text",
    languagesTitle: "This page in other languages",
    madeBy: "Made by Saeed Aldosary",
  },

  ar: {
    hreflang: "ar",
    ogLocale: "ar_SA",
    langName: "العربية",
    appName: "نصّه: تحويل الصوت إلى نص مكتوب",
    title: "كيف تحوّل الفويس إلى نص مكتوب على الأندرويد",
    description: "واتساب على الأندرويد ما يكتب الفويس بالعربي للحين. هذي الطرق اللي تنفع فعلًا، من تيليجرام إلى التطبيقات، وحدود كل طريقة، وكيف تقرأ الفويس بدل ما تسمعه.",
    h1: "كيف تحوّل الفويس إلى نص مكتوب",
    lead: "واتساب عنده ميزة تكتب الرسائل الصوتية، بس على الأندرويد ما تدعم العربي. تقدر تجرّب زر التحويل في تيليجرام، أو تشغّل الفويس بصوت عالي لتطبيق «الكتابة المباشرة» من Google، أو تشاركه مع تطبيق مثل نصّه وتقرأه.",
    install: "حمّله من Google Play",
    installNote: "لجوالات أندرويد. مجاني كل يوم، وفيه إعلانات.",
    example: {
      label: "مثال",
      time: "٠:٢٢",
      text: "السلام عليكم، شلونك؟ إن شاء الله تكون بخير. بس حبيت أقولك إن الاجتماع بكرة صار الساعة عشر الصبح بدل تسعة، ولا تنسى تجيب معك الأوراق اللي اتفقنا عليها.",
    },
    waysTitle: "وش الطرق الموجودة؟",
    waysIntro: "شف أول وش موجود في جوالك، يمكن يكفيك.",
    ways: [
      {
        name: "واتساب: على الأندرويد بدون عربي",
        text: "فيه ميزة «تفريغ الرسائل الصوتية»، وتشغّلها من إعدادات واتساب، قسم الدردشات. بس على الأندرويد ما تدعم إلا الإنجليزي والبرتغالي والإسباني والروسي. إذا يجيك فويس بالإنجليزي فهي تنفعك، والنص يطلع داخل جوالك.",
      },
      {
        name: "تيليجرام: كم فويس مجاني في الأسبوع",
        text: "اضغط زر ‎→A‎ على الرسالة الصوتية. تيليجرام أعلن رسالتين في الأسبوع للكل، وبلا حدود مع Telegram Premium. وما وضّح أي لغات يفهمها، فجرّبه بنفسك.",
      },
      {
        name: "النسخ النصي التلقائي: للإنجليزي ولغات ثانية",
        text: "ميزة من Google موجودة في جوالات Pixel وبعض جوالات الأندرويد. تكتب لك الكلام على الشاشة والصوت شغّال، في تطبيقات كثيرة وبدون إنترنت. بس العربي مو من لغاتها، والنص ما ينحفظ.",
      },
      {
        name: "«الكتابة المباشرة» من Google: شغّل الفويس بصوت عالي",
        text: "تطبيق مجاني من Google يكتب اللي يسمعه المايك. موجود جاهز في جوالات Pixel وبعض جوالات الأندرويد، وغيرها تحمّله من Google Play. ابحث عن «الكتابة المباشرة» في إعدادات جوالك، وشغّل الفويس بصوت عالي من جهاز ثاني، مثل واتساب على الكمبيوتر. Google تقول إنه يدعم أكثر من ٨٠ لغة ولهجة، فتأكد من لغتك في إعدادات التطبيق. وتقدر تنسخ النص.",
      },
      {
        name: "اطلب من المرسل يملي رسالته",
        text: "أغلب كيبوردات الجوال فيها زر مايك يكتب اللي تقوله. اللي ما يحب يكتب يقدر يملي رسالته، وتوصلك نص جاهز.",
      },
      {
        name: "تطبيق يحوّل الصوت إلى نص",
        text: "ينفعك إذا الفويس بالعربي أو بلهجة، أو إذا تبي تنسخ النص وتحتفظ فيه. وخطوات نصّه تحت.",
      },
    ],
    sourcesTitle: "راجعناها يوم ٢٥ ديسمبر ٢٠٢٦ في صفحات المساعدة عند",
    sources: [
      { name: "واتساب", url: "https://faq.whatsapp.com/241617298315321/?cms_platform=android" },
      { name: "تيليجرام", url: "https://telegram.org/blog/similar-channels" },
      { name: "النسخ النصي التلقائي", url: "https://support.google.com/accessibility/android/answer/9350862?hl=ar" },
      { name: "الكتابة المباشرة", url: "https://support.google.com/accessibility/android/answer/9158064?hl=ar" },
    ],
    independent: "هالمزايا تتغير وتختلف من جوال لجوال. ونصّه تطبيق مستقل، ما سوّته ولا أوصت فيه أي شركة من الشركات المذكورة.",
    stepsTitle: "مع نصّه في ثلاث خطوات",
    steps: ["اضغط مطوّل على الفويس في تطبيق المحادثة", "اختر «مشاركة»", "اختر «نصّه»، ويطلع لك النص"],
    stepsMore: "وتقدر كمان تختار ملف صوت من جوالك، أو تسجّل فويس داخل التطبيق.",
    stepsAlt: "شاشة نصّه الرئيسية وفيها خطوات تحويل الفويس من المحادثة",
    doesTitle: "وش يسوي لك",
    does: [
      "يفهم السعودي والخليجي وباقي اللهجات العربية والفصحى.",
      "يكتب الكلام مثل ما انقال، ما يقلب لهجتك لفصحى.",
      "يعرف لغة الفويس لحاله: عربي وإنجليزي وأوردو وهندي وتركي ولغات ثانية.",
      "يقبل صيغ الصوت المشهورة: opus و ogg و m4a و mp3 و aac و wav.",
      "تنسخ النص أو تشاركه بضغطة، وآخر فويساتك محفوظة في جوالك.",
    ],
    freeTitle: "وش المجاني",
    free: ["٥ فويسات في اليوم، كل واحد لين ٣ دقايق", "تشاهد إعلان وتاخذ ٥ زيادة، مرتين في اليوم", "تلخيص واحد تجرّبه: زبدة الفويس في نقاط", "النسخة المجانية فيها إعلانات"],
    plusTitle: "وش المدفوع: نصّه بلس",
    plus: [
      "فويسات بلا حدود (وفيه حد استخدام عادل يومي)",
      "فويسات طويلة لين ١٥ دقيقة",
      "«لخّص»: يطلع لك زبدة الفويس في نقاط",
      "بدون إعلانات",
    ],
    plusPay: "خذ باقة ٣٠ يوم وتدفع مرة وحدة، أو اشترك شهري أو سنوي. السعر يطلع لك بعملة بلدك قبل ما تدفع.",
    plusAlt: "فويس مكتوب في نصّه وتحته الزبدة في نقاط",
    privacyTitle: "خصوصيتك",
    privacy: [
      "ينرسل الصوت عبر اتصال مشفّر إلى خادمنا، وخادمنا يرسله لمزوّدي تحويل الكلام إلى نص لغرض واحد هو استخراج النص: ElevenLabs، و Cloudflare كبديل احتياطي. ما نحفظ الصوت أبدًا، وخادمنا ما يحتفظ بالنص.",
      "وإذا ضغطت «لخّص»، يرسل خادمنا النص إلى Anthropic، و Cloudflare كبديل احتياطي، لغرض واحد هو كتابة الملخص.",
      "النصوص محفوظة في جوالك، وتحذفها متى ما تبي.",
      "بدون حساب ولا تسجيل.",
    ],
    privacyLink: "اقرأ سياسة الخصوصية",
    faqTitle: "أسئلة وأجوبة",
    faq: [
      {
        q: "يشتغل مع تطبيق المحادثة اللي عندي؟",
        a: "إيه، إذا كان تطبيقك يخليك تشارك الفويس. وإذا ما يعطيك إلا حفظ الصوت، احفظه واختر الملف من داخل نصّه.",
      },
      { q: "يحوّل الفويسات الطويلة؟", a: "المجاني لين ٣ دقايق للفويس الواحد، ومع نصّه بلس لين ١٥ دقيقة." },
      { q: "كم دقة النص؟", a: "تعتمد على وضوح الصوت. راجع النص قبل ما تعتمد عليه في شي مهم." },
      { q: "يشتغل بدون إنترنت؟", a: "لا، يحتاج إنترنت عشان يحوّل الصوت إلى نص." },
      {
        q: "لازم ألغي شي بعد ما أدفع؟",
        a: "باقة ٣٠ يوم تخلص لحالها وما تحتاج تلغي شي. أما الاشتراك فيتجدد تلقائيًا لين تلغيه من حسابك في المتجر، وتقدر تلغيه متى ما تبي.",
      },
      {
        q: "وش عن الآيفون؟",
        a: "نصّه للأندرويد بس. وعلى الآيفون، واتساب نفسه يكتب الرسائل الصوتية من iOS 16 وفوق، والعربي من ضمن اللغات.",
      },
    ],
    closing: "اقرأ الفويس بدل ما تسمعه",
    languagesTitle: "الصفحة بلغات ثانية",
    madeBy: "من تطوير سعيد الدوسري",
  },

  de: {
    hreflang: "de",
    ogLocale: "de_DE",
    langName: "Deutsch",
    appName: "Sprachnachrichten in Text",
    title: "Sprachnachricht in Text umwandeln: So geht’s auf Android",
    description: "WhatsApp wandelt auf Android keine deutschen Sprachnachrichten in Text um. Welche Wege es trotzdem gibt, was sie können und wo ihre Grenzen liegen.",
    h1: "Sprachnachricht in Text umwandeln",
    lead: "WhatsApp kann Sprachnachrichten selbst in Text umwandeln, auf Android aber nicht auf Deutsch. Es gibt andere Wege: Telegram, die automatischen Untertitel deines Handys oder eine App wie diese, mit der du die Nachricht teilst und dann liest.",
    install: "Bei Google Play laden",
    installNote: "Für Android. Jeden Tag kostenlos nutzbar, mit Werbung.",
    example: {
      label: "Beispiel",
      time: "0:18",
      text: "Hey, ich bin gerade gelandet, der Flug hatte etwas Verspätung. Kannst du mich gegen acht am Ausgang B abholen? Sonst nehme ich einfach ein Taxi. Ach ja, am Freitag essen wir alle bei Mama.",
    },
    waysTitle: "Welche Möglichkeiten du hast",
    waysIntro: "Schau zuerst, was dein Handy schon kann. Vielleicht reicht dir das.",
    ways: [
      {
        name: "WhatsApp: auf Android ohne Deutsch",
        text: "Unter Einstellungen > Chats gibt es „Transkripte von Sprachnachrichten“. Auf Android nennt WhatsApp dafür aber nur Englisch, Portugiesisch, Spanisch und Russisch. Für Nachrichten in diesen Sprachen: einschalten, Sprachnachricht gedrückt halten, auf die drei Punkte tippen und „Transkribieren“ wählen.",
      },
      {
        name: "Telegram: ein paar pro Woche gratis",
        text: "Tippe an der Sprachnachricht auf →A. Laut Telegram sind 2 Nachrichten pro Woche für alle kostenlos, unbegrenzt geht es mit Telegram Premium. Welche Sprachen gehen, steht dort nicht: einfach ausprobieren.",
      },
      {
        name: "Google Messages",
        text: "Öffne den Chat und tippe oben an der Sprachnachricht auf „Transkript anzeigen“. Fehlt das, sieh in den Einstellungen für Messages unter „Transkript von Sprachnachrichten“ nach.",
      },
      {
        name: "Automatische Untertitel: in vielen Apps",
        text: "Lautstärketaste drücken, das Menü unter dem Regler öffnen, „Automatische Untertitel“ antippen und die Nachricht abspielen. Das geht auf Deutsch und, sobald das Sprachpaket geladen ist, ohne Internet. Du musst die Nachricht aber ganz abspielen, und der Text wird nicht gespeichert. Die Funktion gibt es auf Pixel-Handys ab Pixel 4 und auf einigen anderen Android-Handys.",
      },
      {
        name: "Um getippten Text bitten",
        text: "Die meisten Handytastaturen haben eine Mikrofontaste, die Gesprochenes mitschreibt. Wer lieber redet als tippt, kann so diktieren, und bei dir kommt normaler Text an.",
      },
      {
        name: "Eine Transkriptions-App",
        text: "Lohnt sich, wenn deine Chat-App kein Deutsch umwandelt oder wenn du den Text kopieren und behalten willst. Wie es mit unserer geht, steht weiter unten.",
      },
    ],
    sourcesTitle: "Geprüft am 25. Dezember 2026 in den Hilfeseiten von",
    sources: [
      { name: "WhatsApp", url: "https://faq.whatsapp.com/241617298315321/?cms_platform=android" },
      { name: "Telegram", url: "https://telegram.org/blog/similar-channels" },
      { name: "Google Messages", url: "https://support.google.com/messages/answer/6080324?hl=de" },
      { name: "Automatische Untertitel", url: "https://support.google.com/accessibility/android/answer/9350862?hl=de" },
    ],
    independent: "Solche Funktionen ändern sich und sind nicht auf jedem Handy gleich. Unsere App ist unabhängig: Keines der genannten Unternehmen steht hinter ihr oder empfiehlt sie.",
    stepsTitle: "Mit dieser App: drei Schritte",
    steps: [
      "Halte die Sprachnachricht in deiner Chat-App gedrückt",
      "Tippe auf „Teilen“",
      "Wähle „Sprache zu Text“, und der Text erscheint",
    ],
    stepsMore: "Du kannst auch eine Audiodatei auf deinem Handy auswählen oder direkt in der App aufnehmen.",
    stepsAlt: "Startbildschirm der App mit den drei Schritten zum Umwandeln einer Sprachnachricht",
    doesTitle: "Das kann die App",
    does: [
      "Sprache in Text auf Deutsch, Englisch, Spanisch, Französisch, Hindi, Urdu, Türkisch, Arabisch und mehr. Die Sprache wird automatisch erkannt.",
      "Arabische Dialekte, so geschrieben, wie sie gesprochen werden.",
      "Gängige Audioformate: opus, ogg, m4a, mp3, aac und wav.",
      "Text mit einem Tippen kopieren oder teilen.",
      "Deine letzten Texte, auf deinem Handy gespeichert.",
    ],
    freeTitle: "Was kostenlos ist",
    free: [
      "5 Sprachnachrichten am Tag, jede bis zu 3 Minuten",
      "5 weitere, wenn du dir eine Werbung ansiehst, bis zu zweimal am Tag",
      "1 Kurzfassung zum Ausprobieren: das Wichtigste in wenigen Stichpunkten",
      "Die kostenlose App zeigt Werbung",
    ],
    plusTitle: "Was kostet: Plus",
    plus: [
      "Unbegrenzt Sprachnachrichten (es gilt ein tägliches Fair-Use-Limit)",
      "Sprachnachrichten bis 15 Minuten",
      "Kurzfassung: das Wichtigste in wenigen Stichpunkten",
      "Keine Werbung",
    ],
    plusPay:
      "Als 30-Tage-Paket mit einmaliger Zahlung oder als Monats- oder Jahresabo. Den Preis in deiner Währung siehst du vor dem Kauf.",
    plusAlt: "Eine Sprachnachricht als Text, darunter das Wichtigste in Stichpunkten",
    privacyTitle: "Deine Privatsphäre",
    privacy: [
      "Das Audio geht verschlüsselt an unseren Server. Er gibt es nur zum Umwandeln an unsere Dienstleister für Spracherkennung weiter: ElevenLabs, ersatzweise Cloudflare. Wir speichern das Audio nie, und unser Server behält auch den Text nicht.",
      "Wenn du auf „Kurzfassung“ tippst, gibt unser Server den Text nur zum Zusammenfassen an Anthropic weiter, ersatzweise an Cloudflare.",
      "Deine Texte sind auf deinem Handy gespeichert, und du kannst sie jederzeit löschen.",
      "Kein Konto und keine Anmeldung.",
    ],
    privacyLink: "Datenschutzerklärung lesen (Englisch)",
    faqTitle: "Fragen und Antworten",
    faq: [
      {
        q: "Funktioniert das mit meiner Chat-App?",
        a: "Ja, wenn du Sprachnachrichten aus deiner Chat-App teilen kannst. Wenn du sie dort nur speichern kannst, wähle die gespeicherte Datei in der App aus.",
      },
      {
        q: "Gehen auch lange Sprachnachrichten?",
        a: "Kostenlos bis zu 3 Minuten pro Nachricht, mit Plus bis zu 15 Minuten.",
      },
      {
        q: "Wie genau ist der Text?",
        a: "Das hängt davon ab, wie klar das Audio ist. Prüfe den Text, bevor du dich bei etwas Wichtigem darauf verlässt.",
      },
      {
        q: "Funktioniert die App offline?",
        a: "Nein. Zum Umwandeln braucht sie eine Internetverbindung.",
      },
      {
        q: "Muss ich etwas kündigen?",
        a: "Beim 30-Tage-Paket nicht, es endet von selbst. Abos verlängern sich automatisch, bis du sie in deinem Store-Konto kündigst. Das geht jederzeit.",
      },
      {
        q: "Geht das auch auf dem iPhone?",
        a: "Unsere App gibt es nur für Android. Auf dem iPhone kann WhatsApp Sprachnachrichten ab iOS 16 selbst umwandeln, dort auch auf Deutsch.",
      },
    ],
    closing: "Lies deine Sprachnachrichten einfach",
    languagesTitle: "Diese Seite in anderen Sprachen",
    madeBy: "Entwickelt von Saeed Aldosary",
  },

  fr: {
    hreflang: "fr",
    ogLocale: "fr_FR",
    langName: "Français",
    appName: "Transcrire un vocal en texte",
    title: "Transcrire un message vocal en texte sur Android",
    description: "Sur Android, WhatsApp ne transcrit pas les vocaux en français. Ce qui marche : Telegram, sous-titres instantanés ou appli gratuite, avec leurs limites.",
    h1: "Comment transcrire un message vocal en texte",
    lead: "WhatsApp sait transcrire les vocaux, mais pas en français sur Android. Il reste d’autres solutions : Telegram, les sous-titres instantanés du téléphone, ou une appli comme celle-ci, avec laquelle vous partagez le vocal pour le lire.",
    install: "Télécharger sur Google Play",
    installNote: "Pour Android. Utilisable gratuitement chaque jour, avec des publicités.",
    example: {
      label: "Exemple",
      time: "0:18",
      text: "Coucou, je viens d’atterrir, le vol a eu un peu de retard. Tu peux passer me prendre vers 20 h, sortie B ? Sinon, pas de souci, je prends un taxi. Ah, et vendredi, on dîne tous chez maman.",
    },
    waysTitle: "Les solutions, une par une",
    waysIntro: "Regardez d’abord ce que votre téléphone sait déjà faire. Cela suffit peut-être.",
    ways: [
      {
        name: "WhatsApp : pas en français sur Android",
        text: "L’option « Transcriptions de messages vocaux » se trouve dans Paramètres > Discussions. Sur Android, WhatsApp n’y propose que l’anglais, l’espagnol, le portugais et le russe. Pour un vocal dans une de ces langues : activez l’option, appuyez longuement sur le message, touchez les trois points, puis « Transcrire ».",
      },
      {
        name: "Telegram : quelques vocaux gratuits",
        text: "Touchez le bouton →A sur le message vocal. Telegram annonce 2 messages par semaine pour tout le monde ; sans limite, c’est avec Telegram Premium. Les langues prises en charge ne sont pas précisées : faites un essai.",
      },
      {
        name: "Google Messages",
        text: "Ouvrez la conversation et touchez « Afficher la transcription » en haut du message vocal. Rien ne s’affiche ? Vérifiez « Transcription des messages vocaux » dans les paramètres de Messages.",
      },
      {
        name: "Sous-titres instantanés : dans de nombreuses applis",
        text: "Appuyez sur une touche de volume, ouvrez le menu sous le curseur, touchez « Sous-titres instantanés », puis lancez le vocal. Cela marche en français et, une fois la langue téléchargée, sans Internet. En revanche, il faut lire le vocal jusqu’au bout, et le texte n’est pas conservé. La fonction existe sur les Pixel à partir du Pixel 4 et sur certains autres téléphones Android.",
      },
      {
        name: "Demander un message dicté",
        text: "La plupart des claviers de téléphone ont une touche micro qui écrit ce que l’on dit. Vos amis bavards peuvent dicter au lieu d’enregistrer, et vous recevez du texte.",
      },
      {
        name: "Une appli de transcription",
        text: "Utile si votre messagerie ne transcrit pas le français, ou si vous voulez copier et garder le texte. Le mode d’emploi de la nôtre est juste en dessous.",
      },
    ],
    sourcesTitle: "Vérifié le 25 décembre 2026 dans les pages d’aide de",
    sources: [
      { name: "WhatsApp", url: "https://faq.whatsapp.com/241617298315321/?cms_platform=android" },
      { name: "Telegram", url: "https://telegram.org/blog/similar-channels" },
      { name: "Google Messages", url: "https://support.google.com/messages/answer/6080324?hl=fr" },
      { name: "Sous-titres instantanés", url: "https://support.google.com/accessibility/android/answer/9350862?hl=fr" },
    ],
    independent: "Ces fonctions évoluent et varient selon les téléphones. Notre appli est indépendante : aucune des entreprises citées ne l’édite ni ne la recommande.",
    stepsTitle: "Avec cette appli, en trois étapes",
    steps: [
      "Appuyez longuement sur le message vocal dans votre appli de messagerie",
      "Touchez « Partager »",
      "Choisissez « Voix en texte », et le texte s’affiche",
    ],
    stepsMore: "Vous pouvez aussi choisir un fichier audio sur votre téléphone, ou enregistrer dans l’appli.",
    stepsAlt: "Écran d’accueil de l’appli avec les trois étapes pour transcrire un message vocal",
    doesTitle: "Ce que fait l’appli",
    does: [
      "La voix en texte en français, anglais, espagnol, hindi, ourdou, turc, arabe et d’autres langues. La langue est détectée automatiquement.",
      "Les dialectes arabes, écrits comme on les parle.",
      "Les formats audio courants : opus, ogg, m4a, mp3, aac et wav.",
      "Copier ou partager le texte d’un seul geste.",
      "Vos textes récents, enregistrés sur votre téléphone.",
    ],
    freeTitle: "Ce qui est gratuit",
    free: [
      "5 messages vocaux par jour, 3 minutes maximum chacun",
      "5 de plus en regardant une pub, deux fois par jour",
      "1 résumé pour essayer : l’essentiel d’un message en quelques points",
      "L’appli gratuite affiche des publicités",
    ],
    plusTitle: "Ce qui est payant : Plus",
    plus: [
      "Messages vocaux illimités (une limite quotidienne d’usage raisonnable s’applique)",
      "Messages vocaux jusqu’à 15 minutes",
      "Résumer : l’essentiel d’un message en quelques points",
      "Sans pub",
    ],
    plusPay:
      "Au choix : un forfait 30 jours en un seul paiement, ou un abonnement mensuel ou annuel. Le prix s’affiche dans votre devise avant l’achat.",
    plusAlt: "Un message vocal transcrit, avec l’essentiel en quelques points en dessous",
    privacyTitle: "Votre vie privée",
    privacy: [
      "L’audio est envoyé par une connexion chiffrée à notre serveur, qui le transmet à nos prestataires de reconnaissance vocale dans le seul but d’obtenir le texte : ElevenLabs, et Cloudflare en secours. Nous ne stockons jamais l’audio, et notre serveur ne garde pas le texte.",
      "Si vous touchez « Résumer », notre serveur transmet le texte à Anthropic, ou à Cloudflare en secours, dans le seul but d’écrire le résumé.",
      "Vos textes sont enregistrés sur votre téléphone, et vous pouvez les supprimer à tout moment.",
      "Sans compte ni inscription.",
    ],
    privacyLink: "Lire la politique de confidentialité (en anglais)",
    faqTitle: "Questions et réponses",
    faq: [
      {
        q: "Est-ce que ça marche avec mon appli de messagerie ?",
        a: "Oui, si elle permet de partager un message vocal. Si elle permet seulement de l’enregistrer, choisissez le fichier enregistré dans l’appli.",
      },
      {
        q: "Peut-on transcrire un long message vocal ?",
        a: "Jusqu’à 3 minutes par message gratuitement, et jusqu’à 15 minutes avec Plus.",
      },
      {
        q: "Le texte est-il fidèle ?",
        a: "Cela dépend de la clarté du son. Relisez le texte avant de vous y fier pour quelque chose d’important.",
      },
      {
        q: "L’appli marche-t-elle hors ligne ?",
        a: "Non. Elle a besoin d’une connexion Internet pour transformer l’audio en texte.",
      },
      {
        q: "Faut-il annuler quelque chose ?",
        a: "Pas avec le forfait 30 jours : il s’arrête tout seul. Les abonnements se renouvellent automatiquement jusqu’à ce que vous les annuliez dans votre compte de la boutique, ce que vous pouvez faire à tout moment.",
      },
      {
        q: "Et sur iPhone ?",
        a: "Notre appli existe seulement pour Android. Sur iPhone, à partir d’iOS 16, WhatsApp transcrit lui-même les messages vocaux, y compris en français.",
      },
    ],
    closing: "Lisez vos messages vocaux",
    languagesTitle: "Cette page dans d’autres langues",
    madeBy: "Créée par Saeed Aldosary",
  },

  es: {
    hreflang: "es",
    ogLocale: "es_419",
    langName: "Español",
    appName: "Transcribir audios a texto",
    title: "Cómo pasar un audio a texto en Android",
    description: "WhatsApp ya transcribe audios en español en Android. Te contamos cómo activarlo, qué hacen Telegram y el propio teléfono, y cuándo conviene una app gratuita.",
    h1: "Cómo pasar un audio a texto",
    lead: "Si el audio te llegó por WhatsApp, quizá no necesites nada más: puede transcribirlo en español, solo hay que activarlo. Para otras apps y otros idiomas, comparte el audio con una app como esta y léelo.",
    install: "Descargar en Google Play",
    installNote: "Para Android. Gratis todos los días, con anuncios.",
    example: {
      label: "Ejemplo",
      time: "0:18",
      text: "¡Hola! Acabo de aterrizar, el vuelo se retrasó un poco. ¿Puedes pasar por mí como a las ocho, en la salida B? Si no puedes, no te preocupes, tomo un taxi. Ah, y el viernes cenamos todos en casa de mamá.",
    },
    waysTitle: "Seis formas de leer un audio",
    waysIntro: "Empieza por lo que tu teléfono ya trae. Puede que te alcance.",
    ways: [
      {
        name: "WhatsApp: ya lo hace en español",
        text: "Entra a Ajustes > Chats, activa “Transcripciones de mensajes de voz” y elige el idioma. Después mantén presionado un audio, toca los tres puntos y elige “Transcribir”. El texto se genera en tu teléfono. En Android solo funciona con español, inglés, portugués y ruso.",
      },
      {
        name: "Telegram: un par por semana gratis",
        text: "Toca el botón →A en el mensaje de voz. Telegram anunció 2 mensajes por semana para todos; sin límite, con Telegram Premium. No aclara qué idiomas reconoce, así que haz la prueba.",
      },
      {
        name: "Mensajes de Google",
        text: "Abre el chat y toca “Ver transcripción” en el mensaje de voz. Si no aparece, búscala en la configuración de Mensajes, en “Transcripción de mensajes de voz”.",
      },
      {
        name: "Subtitulado instantáneo: en muchas apps",
        text: "Presiona un botón de volumen, abre el menú debajo del control, toca “Subtitulado instantáneo” y reproduce el audio. Funciona en español y, una vez descargado el idioma, sin internet. Eso sí, tienes que reproducirlo completo y el texto no se guarda. Está en los Pixel desde el Pixel 4 y en algunos otros teléfonos Android.",
      },
      {
        name: "Pedir que te lo dicten",
        text: "Casi todos los teclados del celular tienen un micrófono que escribe lo que dices. Quien prefiere hablar puede dictar el mensaje, y a ti te llega como texto.",
      },
      {
        name: "Una app para transcribir",
        text: "Sirve cuando tu app de chat no transcribe, cuando el audio está en otro idioma o cuando quieres copiar y guardar el texto. Los pasos con la nuestra están más abajo.",
      },
    ],
    sourcesTitle: "Revisado el 25 de diciembre de 2026 en las páginas de ayuda de",
    sources: [
      { name: "WhatsApp", url: "https://faq.whatsapp.com/241617298315321/?cms_platform=android" },
      { name: "Telegram", url: "https://telegram.org/blog/similar-channels" },
      { name: "Mensajes de Google", url: "https://support.google.com/messages/answer/6080324?hl=es-419" },
      { name: "Subtitulado instantáneo", url: "https://support.google.com/accessibility/android/answer/9350862?hl=es-419" },
    ],
    independent: "Estas funciones cambian y dependen del teléfono. Nuestra app es independiente: ninguna de las empresas nombradas la hace ni la recomienda.",
    stepsTitle: "Con esta app, en tres pasos",
    steps: [
      "Mantén presionada la nota de voz en tu app de chat",
      "Toca “Compartir”",
      "Elige “Voz a texto” y aparece el texto",
    ],
    stepsMore: "También puedes elegir un archivo de audio de tu teléfono o grabar dentro de la app.",
    stepsAlt: "Pantalla de inicio de la app con los tres pasos para pasar una nota de voz a texto",
    doesTitle: "Qué hace la app",
    does: [
      "Pasa la voz a texto en español, inglés, francés, hindi, urdu, turco, árabe y más. Detecta el idioma automáticamente.",
      "Dialectos árabes, escritos tal como se hablan.",
      "Formatos de audio comunes: opus, ogg, m4a, mp3, aac y wav.",
      "Copia o comparte el texto con un toque.",
      "Tus textos recientes, guardados en tu teléfono.",
    ],
    freeTitle: "Qué es gratis",
    free: [
      "5 notas de voz al día, de hasta 3 minutos cada una",
      "5 más si ves un anuncio, dos veces al día",
      "1 resumen para probar: lo más importante de una nota en pocos puntos",
      "La app gratuita muestra anuncios",
    ],
    plusTitle: "Qué es de pago: Plus",
    plus: [
      "Notas de voz ilimitadas (se aplica un límite diario de uso justo)",
      "Notas de voz de hasta 15 minutos",
      "Resumir: lo más importante de una nota en pocos puntos",
      "Sin anuncios",
    ],
    plusPay:
      "Elige un pase de 30 días con un solo pago, o suscríbete por mes o por año. Ves el precio en tu moneda antes de comprar.",
    plusAlt: "Una nota de voz en texto y, debajo, lo más importante en pocos puntos",
    privacyTitle: "Tu privacidad",
    privacy: [
      "El audio viaja por una conexión cifrada a nuestro servidor, que lo pasa a nuestros proveedores de voz a texto solo para obtener el texto: ElevenLabs y, como respaldo, Cloudflare. Nunca almacenamos el audio, y nuestro servidor no guarda el texto.",
      "Si tocas “Resumir”, nuestro servidor pasa el texto a Anthropic o, como respaldo, a Cloudflare, solo para escribir el resumen.",
      "Tus textos se guardan en tu teléfono y puedes borrarlos cuando quieras.",
      "Sin cuenta ni registro.",
    ],
    privacyLink: "Leer la política de privacidad (en inglés)",
    faqTitle: "Preguntas y respuestas",
    faq: [
      {
        q: "¿Funciona con mi app de chat?",
        a: "Sí, si tu app de chat te deja compartir la nota de voz. Si solo te deja guardarla, elige el archivo guardado dentro de la app.",
      },
      {
        q: "¿Puede transcribir audios largos?",
        a: "Hasta 3 minutos por audio gratis, y hasta 15 minutos con Plus.",
      },
      {
        q: "¿Qué tan preciso es el texto?",
        a: "Depende de qué tan claro sea el audio. Revisa el texto antes de confiar en él para algo importante.",
      },
      {
        q: "¿Funciona sin internet?",
        a: "No. La app necesita conexión a internet para convertir el audio en texto.",
      },
      {
        q: "¿Tengo que cancelar algo?",
        a: "Con el pase de 30 días, no: termina solo. Las suscripciones se renuevan automáticamente hasta que las canceles en tu cuenta de la tienda, y puedes hacerlo cuando quieras.",
      },
      {
        q: "¿Y en iPhone?",
        a: "Nuestra app es solo para Android. En iPhone, WhatsApp transcribe los mensajes de voz por su cuenta desde iOS 16, también en español.",
      },
    ],
    closing: "Lee tus audios en vez de escucharlos",
    languagesTitle: "Esta página en otros idiomas",
    madeBy: "Creada por Saeed Aldosary",
  },

  "pt-br": {
    hreflang: "pt-BR",
    ogLocale: "pt_BR",
    langName: "Português (Brasil)",
    appName: "Transcrever áudio em texto",
    title: "Como transcrever áudio em texto no Android",
    description: "O WhatsApp já transcreve áudios em português no Android. Veja como ativar, o que o Telegram e o próprio celular fazem e quando vale usar um app grátis.",
    h1: "Como transcrever um áudio em texto",
    lead: "Se o áudio chegou pelo WhatsApp, talvez você não precise de mais nada: ele transcreve em português, é só ativar. Para outros apps e idiomas, compartilhe o áudio com um app como este e leia.",
    install: "Baixar no Google Play",
    installNote: "Para Android. Grátis todos os dias, com anúncios.",
    example: {
      label: "Exemplo",
      time: "0:18",
      text: "Oi! Acabei de pousar, o voo atrasou um pouco. Você consegue me buscar umas oito horas, na saída B? Se não der, sem problema, eu pego um táxi. Ah, e sexta o jantar é na casa da mamãe.",
    },
    waysTitle: "Seis jeitos de ler um áudio",
    waysIntro: "Comece pelo que o seu celular já tem. Pode ser o suficiente.",
    ways: [
      {
        name: "WhatsApp: já funciona em português",
        text: "Abra Configurações > Conversas, ative “Transcrição de mensagens de voz” e escolha o idioma. Depois toque e segure um áudio, toque nos três pontos e em “Transcrever”. O texto é gerado no seu celular. No Android, só há português, inglês, espanhol e russo.",
      },
      {
        name: "Telegram: uns dois por semana de graça",
        text: "Toque no botão →A na mensagem de voz. O Telegram anunciou 2 mensagens por semana para todo mundo; sem limite, só com o Telegram Premium. Ele não informa quais idiomas reconhece, então vale testar.",
      },
      {
        name: "Google Mensagens",
        text: "Abra a conversa e toque em “Exibir transcrição” na mensagem de voz. Não apareceu? Veja nas configurações do Mensagens, em “Transcrição de mensagens de voz”.",
      },
      {
        name: "Legenda instantânea: em muitos apps",
        text: "Aperte um botão de volume, abra o menu abaixo do controle, toque em “Legenda instantânea” e dê play no áudio. Depois de baixar o idioma, funciona sem internet. Mas é preciso tocar o áudio até o fim, e o texto não fica salvo. Em português, ela existe no Pixel 6 ou mais novo e em alguns celulares com Android 14 ou mais recente.",
      },
      {
        name: "Pedir para a pessoa ditar",
        text: "Quase todo teclado de celular tem um microfone que escreve o que você fala. Quem gosta de mandar áudio pode ditar a mensagem, e para você ela chega em texto.",
      },
      {
        name: "Um app de transcrição",
        text: "Vale a pena quando o seu app de mensagens não transcreve, quando o áudio está em outro idioma ou quando você quer copiar e guardar o texto. O passo a passo do nosso está logo abaixo.",
      },
    ],
    sourcesTitle: "Conferido em 25 de dezembro de 2026 nas páginas de ajuda de",
    sources: [
      { name: "WhatsApp", url: "https://faq.whatsapp.com/241617298315321/?cms_platform=android" },
      { name: "Telegram", url: "https://telegram.org/blog/similar-channels" },
      { name: "Google Mensagens", url: "https://support.google.com/messages/answer/6080324?hl=pt-BR" },
      { name: "Legenda instantânea", url: "https://support.google.com/accessibility/android/answer/9350862?hl=pt-BR" },
    ],
    independent: "Esses recursos mudam e variam de celular para celular. Nosso app é independente: nenhuma das empresas citadas faz ou recomenda o app.",
    stepsTitle: "Com este app, em três passos",
    steps: [
      "Toque e segure o áudio no seu app de mensagens",
      "Toque em “Compartilhar”",
      "Escolha “Voz para texto” e o texto aparece",
    ],
    stepsMore: "Você também pode escolher um arquivo de áudio do celular ou gravar dentro do app.",
    stepsAlt: "Tela inicial do app com os três passos para transformar um áudio em texto",
    doesTitle: "O que o app faz",
    does: [
      "Voz em texto em português, inglês, espanhol, francês, hindi, urdu, turco, árabe e mais. O idioma é detectado automaticamente.",
      "Dialetos árabes, escritos do jeito que são falados.",
      "Formatos de áudio comuns: opus, ogg, m4a, mp3, aac e wav.",
      "Copie ou compartilhe o texto com um toque.",
      "Seus textos recentes, salvos no seu celular.",
    ],
    freeTitle: "O que é grátis",
    free: [
      "5 áudios por dia, de até 3 minutos cada",
      "Mais 5 ao ver um anúncio, duas vezes por dia",
      "1 resumo para experimentar: o mais importante de um áudio em poucos tópicos",
      "O app grátis mostra anúncios",
    ],
    plusTitle: "O que é pago: Plus",
    plus: [
      "Áudios ilimitados (com um limite diário de uso justo)",
      "Áudios de até 15 minutos",
      "Resumir: o mais importante de um áudio em poucos tópicos",
      "Sem anúncios",
    ],
    plusPay:
      "Escolha um passe de 30 dias, com um único pagamento, ou assine por mês ou por ano. Você vê o preço na sua moeda antes de comprar.",
    plusAlt: "Um áudio em texto e, embaixo, o mais importante em poucos tópicos",
    privacyTitle: "Sua privacidade",
    privacy: [
      "O áudio vai por uma conexão criptografada até o nosso servidor, que o repassa aos nossos fornecedores de transcrição só para gerar o texto: ElevenLabs e, como reserva, Cloudflare. Nunca armazenamos o áudio, e nosso servidor não guarda o texto.",
      "Se você tocar em “Resumir”, nosso servidor repassa o texto à Anthropic ou, como reserva, à Cloudflare, só para escrever o resumo.",
      "Seus textos ficam salvos no seu celular, e você pode apagar quando quiser.",
      "Sem conta e sem cadastro.",
    ],
    privacyLink: "Ler a política de privacidade (em inglês)",
    faqTitle: "Perguntas e respostas",
    faq: [
      {
        q: "Funciona com o meu app de mensagens?",
        a: "Sim, se ele deixar você compartilhar o áudio. Se só der para salvar, escolha o arquivo salvo dentro do app.",
      },
      {
        q: "Dá para transcrever áudios longos?",
        a: "Até 3 minutos por áudio de graça, e até 15 minutos com o Plus.",
      },
      {
        q: "O texto é preciso?",
        a: "Depende da clareza do áudio. Confira o texto antes de confiar nele para algo importante.",
      },
      {
        q: "Funciona sem internet?",
        a: "Não. O app precisa de internet para transformar o áudio em texto.",
      },
      {
        q: "Preciso cancelar alguma coisa?",
        a: "No passe de 30 dias, não: ele termina sozinho. As assinaturas renovam automaticamente até você cancelar na sua conta da loja, e isso pode ser feito quando quiser.",
      },
      {
        q: "E no iPhone?",
        a: "Nosso app é só para Android. No iPhone, o próprio WhatsApp transcreve mensagens de voz a partir do iOS 16, também em português.",
      },
    ],
    closing: "Leia seus áudios em vez de ouvir",
    languagesTitle: "Esta página em outros idiomas",
    madeBy: "Criado por Saeed Aldosary",
  },

  it: {
    hreflang: "it",
    ogLocale: "it_IT",
    langName: "Italiano",
    appName: "Trascrivi vocali in testo",
    title: "Trascrivere un messaggio vocale in testo su Android",
    description: "Su Android WhatsApp non trascrive i vocali in italiano. Ecco cosa funziona: Telegram, i sottotitoli del telefono o un’app gratuita, con i limiti di ognuno.",
    h1: "Come trascrivere un messaggio vocale",
    lead: "WhatsApp sa trascrivere i vocali, ma su Android non in italiano. Le alternative ci sono: Telegram, i sottotitoli in tempo reale del telefono, oppure un’app come questa, con cui condividi il vocale e lo leggi.",
    install: "Scarica da Google Play",
    installNote: "Per Android. Gratis ogni giorno, con pubblicità.",
    example: {
      label: "Esempio",
      time: "0:18",
      text: "Ciao! Sono appena atterrata, il volo era un po’ in ritardo. Riesci a venirmi a prendere verso le otto, all’uscita B? Se non puoi, tranquillo, prendo un taxi. Ah, venerdì si cena tutti da mamma.",
    },
    waysTitle: "Tutti i modi per leggere un vocale",
    waysIntro: "Parti da quello che il telefono sa già fare. Potrebbe bastarti.",
    ways: [
      {
        name: "WhatsApp: su Android niente italiano",
        text: "La trascrizione dei messaggi vocali si attiva nelle impostazioni di WhatsApp, nella sezione Chat. Su Android però le lingue sono solo quattro: inglese, portoghese, spagnolo e russo. Se ricevi vocali in una di queste, attivala, tieni premuto il messaggio, tocca i tre puntini e scegli di trascriverlo.",
      },
      {
        name: "Telegram: un paio a settimana gratis",
        text: "Tocca il pulsante →A sul messaggio vocale. Telegram ha annunciato 2 messaggi a settimana per tutti; senza limiti serve Telegram Premium. Non dice quali lingue riconosce: fai una prova.",
      },
      {
        name: "Google Messaggi",
        text: "Apri la chat e tocca «Visualizza trascrizione» sul messaggio vocale. Se non c’è, controlla «Trascrizione di messaggi vocali» nelle impostazioni di Messaggi.",
      },
      {
        name: "Sottotitoli in tempo reale: in molte app",
        text: "Premi un tasto del volume, apri il menu sotto il cursore, tocca «Sottotitoli in tempo reale» e fai partire il vocale. Funziona in italiano e, una volta scaricata la lingua, senza Internet. Devi però riprodurlo fino in fondo, e il testo non viene salvato. C’è sui Pixel dal Pixel 4 in poi e su alcuni altri telefoni Android.",
      },
      {
        name: "Chiedere di dettare",
        text: "Quasi tutte le tastiere del telefono hanno un microfono che scrive quello che dici. Chi manda sempre vocali infiniti può dettare il messaggio, e a te arriva già scritto.",
      },
      {
        name: "Un’app di trascrizione",
        text: "Conviene se la tua app di chat non trascrive l’italiano, o se vuoi copiare e conservare il testo. I passaggi con la nostra sono qui sotto.",
      },
    ],
    sourcesTitle: "Verificato il 25 dicembre 2026 nelle pagine di assistenza di",
    sources: [
      { name: "WhatsApp", url: "https://faq.whatsapp.com/241617298315321/?cms_platform=android" },
      { name: "Telegram", url: "https://telegram.org/blog/similar-channels" },
      { name: "Google Messaggi", url: "https://support.google.com/messages/answer/6080324?hl=it" },
      { name: "Sottotitoli in tempo reale", url: "https://support.google.com/accessibility/android/answer/9350862?hl=it" },
    ],
    independent: "Queste funzioni cambiano e dipendono dal telefono. La nostra app è indipendente: nessuna delle aziende citate la realizza o la consiglia.",
    stepsTitle: "Con questa app, in tre passaggi",
    steps: [
      "Tieni premuto il messaggio vocale nella tua app di chat",
      "Tocca «Condividi»",
      "Scegli «Voce in testo» e il testo appare",
    ],
    stepsMore: "Puoi anche scegliere un file audio dal telefono o registrare dentro l’app.",
    stepsAlt: "Schermata iniziale dell’app con i tre passaggi per trascrivere un messaggio vocale",
    doesTitle: "Cosa fa l’app",
    does: [
      "Dalla voce al testo in italiano, inglese, spagnolo, francese, hindi, urdu, turco, arabo e altre lingue. La lingua viene riconosciuta automaticamente.",
      "Dialetti arabi, scritti come si parlano.",
      "Formati audio comuni: opus, ogg, m4a, mp3, aac e wav.",
      "Copia o condividi il testo con un tocco.",
      "I tuoi testi recenti, salvati sul telefono.",
    ],
    freeTitle: "Cosa è gratis",
    free: [
      "5 messaggi vocali al giorno, fino a 3 minuti ciascuno",
      "Altri 5 guardando una pubblicità, due volte al giorno",
      "1 riassunto di prova: i punti principali di un messaggio",
      "L’app gratuita mostra pubblicità",
    ],
    plusTitle: "Cosa è a pagamento: Plus",
    plus: [
      "Messaggi vocali illimitati (con un limite giornaliero di utilizzo corretto)",
      "Messaggi vocali fino a 15 minuti",
      "Riassumi: i punti principali di un messaggio",
      "Nessuna pubblicità",
    ],
    plusPay:
      "Scegli un pacchetto di 30 giorni con un solo pagamento, oppure abbonati al mese o all’anno. Vedi il prezzo nella tua valuta prima di acquistare.",
    plusAlt: "Un messaggio vocale in testo e, sotto, i punti principali",
    privacyTitle: "La tua privacy",
    privacy: [
      "L’audio arriva al nostro server con una connessione cifrata. Il server lo passa ai nostri fornitori di riconoscimento vocale solo per ottenere il testo: ElevenLabs e, come riserva, Cloudflare. Non archiviamo mai l’audio, e il nostro server non conserva il testo.",
      "Se tocchi «Riassumi», il nostro server passa il testo ad Anthropic o, come riserva, a Cloudflare, solo per scrivere il riassunto.",
      "I tuoi testi sono salvati sul telefono e puoi eliminarli quando vuoi.",
      "Nessun account e nessuna registrazione.",
    ],
    privacyLink: "Leggi l’informativa sulla privacy (in inglese)",
    faqTitle: "Domande e risposte",
    faq: [
      {
        q: "Funziona con la mia app di chat?",
        a: "Sì, se la tua app di chat ti permette di condividere il vocale. Se ti permette solo di salvarlo, scegli il file salvato dentro l’app.",
      },
      {
        q: "Può trascrivere vocali lunghi?",
        a: "Fino a 3 minuti per vocale gratis, e fino a 15 minuti con Plus.",
      },
      {
        q: "Quanto è preciso il testo?",
        a: "Dipende da quanto è chiaro l’audio. Controlla il testo prima di usarlo per qualcosa di importante.",
      },
      {
        q: "Funziona senza Internet?",
        a: "No. L’app ha bisogno di Internet per trasformare l’audio in testo.",
      },
      {
        q: "Devo annullare qualcosa?",
        a: "Con il pacchetto di 30 giorni no: finisce da solo. Gli abbonamenti si rinnovano automaticamente finché non li annulli dal tuo account dello store, e puoi farlo quando vuoi.",
      },
      {
        q: "E su iPhone?",
        a: "La nostra app è solo per Android. Su iPhone, da iOS 16, WhatsApp trascrive da solo i messaggi vocali, anche in italiano.",
      },
    ],
    closing: "Leggi i vocali invece di ascoltarli",
    languagesTitle: "Questa pagina in altre lingue",
    madeBy: "Creata da Saeed Aldosary",
  },

  tr: {
    hreflang: "tr",
    ogLocale: "tr_TR",
    langName: "Türkçe",
    appName: "Sesli Mesajı Yazıya Çevir",
    title: "Sesli Mesaj Nasıl Yazıya Çevrilir? (Android)",
    description: "WhatsApp, Android’de Türkçe sesli mesajları yazıya dökmüyor. Telegram, Canlı Altyazı ve ücretsiz bir uygulama: hangisi ne yapar, sınırı nerede?",
    h1: "Sesli mesaj nasıl yazıya çevrilir?",
    lead: "WhatsApp sesli mesajları yazıya dökebiliyor, ama Android’de Türkçe desteklemiyor. Başka yollar var: Telegram, telefonunuzdaki Canlı Altyazı ya da bunun gibi bir uygulama. Mesajı uygulamayla paylaşıp okuyabilirsiniz.",
    install: "Google Play’den indirin",
    installNote: "Android için. Her gün ücretsiz kullanılabilir, reklam içerir.",
    example: {
      label: "Örnek",
      time: "0:18",
      text: "Selam, şimdi indim, uçak biraz gecikti. Beni sekiz gibi B çıkışından alabilir misin? Müsait değilsen sorun değil, taksiye binerim. Bu arada cuma akşamı yemek annemde, unutma.",
    },
    waysTitle: "Hangi yollar var?",
    waysIntro: "Önce telefonunuzda hazır olanlara bakın. Belki size yeter.",
    ways: [
      {
        name: "WhatsApp: Android’de Türkçe yok",
        text: "WhatsApp ayarlarındaki Sohbetler bölümünden sesli mesajların metne dökülmesini açabilirsiniz. Ancak Android’de yalnızca İngilizce, Portekizce, İspanyolca ve Rusça var. Bu dillerde mesaj alıyorsanız özelliği açın, mesaja uzun basın, üç noktaya dokunun ve metne dökme seçeneğini seçin.",
      },
      {
        name: "Telegram: haftada birkaç mesaj ücretsiz",
        text: "Sesli mesajdaki →A düğmesine dokunun. Telegram herkese haftada 2 mesaj hakkı duyurdu; sınırsız kullanım Telegram Premium’da. Hangi dilleri tanıdığı belirtilmiyor, deneyip görün.",
      },
      {
        name: "Google Mesajlar",
        text: "Sohbeti açın ve sesli mesajdaki “Transkripti Göster” seçeneğine dokunun. Göremiyorsanız Mesajlar ayarlarında “Sesli mesajı metne dönüştürme” bölümüne bakın.",
      },
      {
        name: "Canlı Altyazı: birçok uygulamada",
        text: "Ses düğmesine basın, ses çubuğunun altındaki menüyü açın, “Canlı Altyazı”ya dokunun ve mesajı oynatın. Dil paketi indikten sonra internetsiz de çalışır. Ama mesajı sonuna kadar oynatmanız gerekir ve yazı kaydedilmez. Türkçe, Pixel 6 ve sonrası ile Android 14 veya üstü bazı telefonlarda var.",
      },
      {
        name: "Karşı taraftan dikte etmesini istemek",
        text: "Çoğu telefon klavyesinde söyleneni yazan bir mikrofon tuşu vardır. Yazmak yerine konuşmayı seven biri mesajını dikte edebilir, size de düz yazı gelir.",
      },
      {
        name: "Yazıya çevirme uygulaması",
        text: "Sohbet uygulamanız Türkçeyi yazıya dökmüyorsa ya da metni kopyalayıp saklamak istiyorsanız işe yarar. Bizim uygulamamızın adımları aşağıda.",
      },
    ],
    sourcesTitle: "25 Aralık 2026’da şu yardım sayfalarından kontrol edildi:",
    sources: [
      { name: "WhatsApp", url: "https://faq.whatsapp.com/241617298315321/?cms_platform=android" },
      { name: "Telegram", url: "https://telegram.org/blog/similar-channels" },
      { name: "Google Mesajlar", url: "https://support.google.com/messages/answer/6080324?hl=tr" },
      { name: "Canlı Altyazı", url: "https://support.google.com/accessibility/android/answer/9350862?hl=tr" },
    ],
    independent: "Bu özellikler zamanla değişir ve telefona göre farklı olabilir. Uygulamamız bağımsızdır: adı geçen şirketlerin hiçbiri onu yapmıyor veya önermiyor.",
    stepsTitle: "Bu uygulamayla üç adımda",
    steps: [
      "Sohbet uygulamanızdaki sesli mesaja uzun basın",
      "“Paylaş” seçeneğine dokunun",
      "“Sesten Yazıya” uygulamasını seçin, metin karşınızda",
    ],
    stepsMore: "Telefonunuzdan bir ses dosyası seçebilir veya uygulamanın içinde kayıt da yapabilirsiniz.",
    stepsAlt: "Uygulamanın ana ekranı ve sesli mesajı yazıya çevirmenin üç adımı",
    doesTitle: "Uygulama neler yapar?",
    does: [
      "Türkçe, İngilizce, İspanyolca, Fransızca, Hintçe, Urduca, Arapça ve daha birçok dilde sesi yazıya döker. Dili otomatik olarak algılar.",
      "Arapça lehçeleri konuşulduğu gibi yazar.",
      "Yaygın ses biçimleri: opus, ogg, m4a, mp3, aac ve wav.",
      "Metni tek dokunuşla kopyalayın veya paylaşın.",
      "Son metinleriniz telefonunuzda saklanır.",
    ],
    freeTitle: "Neler ücretsiz?",
    free: [
      "Günde 5 sesli mesaj, her biri en fazla 3 dakika",
      "Reklam izleyerek günde iki kez 5 hak daha",
      "Denemek için 1 özet: mesajın önemli noktaları birkaç maddede",
      "Ücretsiz uygulamada reklam gösterilir",
    ],
    plusTitle: "Neler ücretli? Plus",
    plus: [
      "Sınırsız sesli mesaj (günlük adil kullanım sınırı geçerlidir)",
      "15 dakikaya kadar sesli mesajlar",
      "Özetle: mesajın önemli noktaları birkaç maddede",
      "Reklam yok",
    ],
    plusPay:
      "Bir kez ödenen 30 günlük paketi seçin ya da aylık veya yıllık abone olun. Satın almadan önce fiyatı kendi para biriminizde görürsünüz.",
    plusAlt: "Yazıya dökülmüş bir sesli mesaj ve altında önemli noktalar",
    privacyTitle: "Gizliliğiniz",
    privacy: [
      "Ses, şifreli bir bağlantıyla sunucumuza gider. Sunucumuz onu yalnızca metni çıkarmak için konuşma tanıma sağlayıcılarımıza iletir: ElevenLabs, yedek olarak da Cloudflare. Sesi asla depolamayız, sunucumuz metni de saklamaz.",
      "“Özetle” düğmesine dokunursanız sunucumuz metni yalnızca özeti yazmak için Anthropic’e, ona ulaşılamazsa Cloudflare’e iletir.",
      "Metinleriniz telefonunuzda saklanır ve istediğiniz zaman silebilirsiniz.",
      "Hesap ve kayıt gerekmez.",
    ],
    privacyLink: "Gizlilik politikasını okuyun (İngilizce)",
    faqTitle: "Sorular ve yanıtlar",
    faq: [
      {
        q: "Benim sohbet uygulamamla çalışır mı?",
        a: "Sohbet uygulamanız sesli mesajı paylaşmanıza izin veriyorsa evet. Yalnızca kaydetmeye izin veriyorsa kaydettiğiniz dosyayı uygulamanın içinden seçin.",
      },
      {
        q: "Uzun sesli mesajları yazıya çevirir mi?",
        a: "Ücretsiz olarak mesaj başına 3 dakikaya kadar, Plus ile 15 dakikaya kadar.",
      },
      {
        q: "Metin ne kadar doğru?",
        a: "Bu, sesin ne kadar net olduğuna bağlıdır. Önemli bir konuda güvenmeden önce metni kontrol edin.",
      },
      {
        q: "İnternetsiz çalışır mı?",
        a: "Hayır. Sesi yazıya dökmek için internet bağlantısı gerekir.",
      },
      {
        q: "Bir şeyi iptal etmem gerekir mi?",
        a: "30 günlük pakette gerekmez, paket kendiliğinden biter. Abonelikler, siz mağaza hesabınızdan iptal edene kadar otomatik yenilenir; istediğiniz zaman iptal edebilirsiniz.",
      },
      {
        q: "iPhone’da oluyor mu?",
        a: "Uygulamamız yalnızca Android için. iPhone’da ise WhatsApp, iOS 16 ve sonrasında sesli mesajları kendisi yazıya dökebiliyor; Türkçe de destekleniyor.",
      },
    ],
    closing: "Sesli mesajları dinlemeden okuyun",
    languagesTitle: "Bu sayfa diğer dillerde",
    madeBy: "Geliştiren: Saeed Aldosary",
  },

  ja: {
    hreflang: "ja",
    ogLocale: "ja_JP",
    langName: "日本語",
    appName: "音声文字起こし：ボイスメッセージをテキストに",
    title: "ボイスメッセージを文字にする方法｜LINE・Android",
    description: "LINEやWhatsAppのボイスメッセージを文字で読む方法をまとめました。スマホの自動字幕起こしなど標準機能でできること、できないこと、無料アプリの使い方。",
    h1: "ボイスメッセージを文字にする方法",
    lead: "LINEで届いたボイスメッセージを文字にする機能は、公式ヘルプでは見つかりませんでした。Androidなら、再生しながら字幕を出す「自動字幕起こし」か、音声を渡して文字にするこのようなアプリが使えます。",
    install: "Google Playで入手",
    installNote: "Android用。毎日無料で使えます（広告あり）。",
    example: {
      label: "例",
      time: "0:18",
      text: "お疲れさま。いま空港に着いたよ。飛行機が少し遅れちゃって。8時ごろB出口まで迎えに来てもらえる？難しかったらタクシーで帰るから大丈夫。あ、金曜の夜ごはんはお母さんの家ね。",
    },
    waysTitle: "文字で読むための方法",
    waysIntro: "まずはスマホにもともとある機能から。それで足りるかもしれません。",
    ways: [
      {
        name: "LINE：音声を別のアプリに渡す",
        text: "LINEのヘルプに案内があるのは、1対1の通話の文字起こし（日本語のみ）です。ボイスメッセージは、長押しして「転送」から「他のアプリ」を選ぶと、文字起こしアプリなどに渡せます。表示はLINEのバージョンによって変わることがあります。",
      },
      {
        name: "自動字幕起こし：多くのアプリで",
        text: "音量ボタンを押し、音量バーの下のメニューから「自動字幕起こし」をオンにして、メッセージを再生します。日本語に対応し、言語データを一度ダウンロードすれば、ネット接続なしでも動きます。ただし最後まで再生する必要があり、字幕は保存されません。Pixel 4以降と、一部のAndroidスマホで使えます。",
      },
      {
        name: "WhatsApp：Androidでは日本語なし",
        text: "ボイスメッセージの文字起こし機能がありますが、Androidで選べるのは英語、ポルトガル語、スペイン語、ロシア語だけです。",
      },
      {
        name: "Telegram：週に数件まで無料",
        text: "ボイスメッセージの「→A」ボタンをタップします。Telegramの発表では、だれでも週2件まで。無制限で使うにはTelegram Premiumが必要です。対応言語は書かれていないので、まず試してみてください。",
      },
      {
        name: "Google メッセージ",
        text: "チャットを開き、音声メッセージの上にある「文字起こしを表示」をタップします。見当たらないときは、メッセージの設定の「ボイス メッセージ文字起こし」を確認してください。",
      },
      {
        name: "相手に音声入力をお願いする",
        text: "スマホのキーボードにはたいていマイクのボタンがあり、話した言葉がそのまま文字になります。入力が面倒でボイスメッセージを送ってくる相手なら、これで文字のメッセージが届きます。",
      },
    ],
    sourcesTitle: "2026年12月25日に次のヘルプページなどで確認：",
    sources: [
      { name: "LINE", url: "https://help.line.me/line/smartphone?contentId=200003130&lang=ja" },
      { name: "LINEの転送手順（アプリオ）", url: "https://appllio.com/line-send-voice-message" },
      { name: "自動字幕起こし", url: "https://support.google.com/accessibility/android/answer/9350862?hl=ja" },
      { name: "WhatsApp", url: "https://faq.whatsapp.com/241617298315321/?cms_platform=android" },
      { name: "Telegram", url: "https://telegram.org/blog/similar-channels" },
      { name: "Google メッセージ", url: "https://support.google.com/messages/answer/6080324?hl=ja" },
    ],
    independent: "機能は変わることがあり、機種によっても異なります。このアプリは独立したもので、ここに挙げた各社が作ったり推奨したりしているものではありません。",
    stepsTitle: "このアプリなら3ステップ",
    steps: [
      "チャットアプリでボイスメッセージを長押し",
      "「共有」をタップ",
      "「音声文字起こし」を選ぶと、テキストが表示されます",
    ],
    stepsMore: "LINEの場合は、「共有」の代わりに「転送」から「他のアプリ」を選びます。スマホ内の音声ファイルを選んだり、アプリで録音したりすることもできます。",
    stepsAlt: "ボイスメッセージを文字にする3つの手順が表示されたアプリのホーム画面",
    doesTitle: "できること",
    does: [
      "日本語、英語、スペイン語、フランス語、ヒンディー語、ウルドゥー語、トルコ語、アラビア語などの音声をテキストに。言語は自動で判別します。",
      "アラビア語の方言も、話したとおりに書き起こします。",
      "一般的な音声形式に対応：opus、ogg、m4a、mp3、aac、wav。",
      "テキストのコピーや共有はワンタップ。",
      "最近のテキストはスマホに保存されます。",
    ],
    freeTitle: "無料でできること",
    free: ["1日5件まで、1件3分以内", "広告を見ると5件追加（1日2回まで）", "要約を1回お試し：要点を短い箇条書きにします", "無料版には広告が表示されます"],
    plusTitle: "有料のPlusでできること",
    plus: [
      "ボイスメッセージが無制限（1日あたりの公正利用の上限があります）",
      "15分までのボイスメッセージ",
      "要約：要点を短い箇条書きにします",
      "広告なし",
    ],
    plusPay:
      "お支払いが1回だけの30日パスか、月間または年間の定期購入を選べます。購入前に、お使いの通貨で価格を確認できます。",
    plusAlt: "文字になったボイスメッセージと、その下に表示された要点の箇条書き",
    privacyTitle: "プライバシー",
    privacy: [
      "音声は暗号化された接続でサーバーに送られ、テキストにする目的だけで音声認識の提供会社（ElevenLabs、予備としてCloudflare）に渡されます。音声を保存することはなく、サーバーはテキストも保管しません。",
      "「要約」をタップすると、要約を作る目的だけで、サーバーからAnthropic（予備としてCloudflare）にテキストが渡されます。",
      "テキストはスマホに保存され、いつでも削除できます。",
      "アカウントも登録も不要です。",
    ],
    privacyLink: "プライバシーポリシーを読む（英語）",
    faqTitle: "よくある質問",
    faq: [
      {
        q: "使っているチャットアプリでも使えますか？",
        a: "ボイスメッセージを共有できるチャットアプリなら使えます。保存しかできない場合は、保存したファイルをアプリ内で選んでください。",
      },
      { q: "長いボイスメッセージも文字にできますか？", a: "無料では1件3分まで、Plusでは15分までです。" },
      {
        q: "文字起こしの精度は？",
        a: "音声の聞き取りやすさによって変わります。大事な用件ではテキストを確認してからお使いください。",
      },
      { q: "オフラインでも使えますか？", a: "いいえ。音声をテキストにするにはインターネット接続が必要です。" },
      {
        q: "解約の手続きは必要ですか？",
        a: "30日パスは自動で終了するので、解約は不要です。定期購入は、ストアのアカウントで解約するまで自動で更新されます。解約はいつでもできます。",
      },
      {
        q: "iPhoneでもできますか？",
        a: "このアプリはAndroid専用です。iPhoneのWhatsAppなら、iOS 16以降でボイスメッセージを日本語でも文字起こしできます。",
      },
    ],
    closing: "ボイスメッセージを文字で読もう",
    languagesTitle: "ほかの言語で見る",
    madeBy: "開発者：Saeed Aldosary",
  },

  ko: {
    hreflang: "ko",
    ogLocale: "ko_KR",
    langName: "한국어",
    appName: "음성 텍스트 변환: 음성 메시지 받아쓰기",
    title: "음성 메시지를 텍스트로 바꾸는 방법 (안드로이드)",
    description: "카카오톡, 텔레그램, WhatsApp 음성 메시지를 글로 읽는 방법을 정리했어요. 안드로이드 기본 기능인 실시간 자막으로 되는 것과 안 되는 것, 무료 앱 사용법까지.",
    h1: "음성 메시지를 텍스트로 바꾸는 방법",
    lead: "안드로이드에서는 재생하면서 자막을 보여 주는 ‘실시간 자막’을 먼저 써 보세요. 소리를 재생하기 어렵거나 글을 복사해 두고 싶다면, 음성 메시지를 이런 변환 앱으로 공유해서 읽으면 돼요.",
    install: "Google Play에서 받기",
    installNote: "안드로이드용. 매일 무료로 쓸 수 있고, 광고가 있어요.",
    example: {
      label: "예시",
      time: "0:18",
      text: "나 방금 도착했어. 비행기가 조금 늦었네. 8시쯤 B 출구로 데리러 와 줄 수 있어? 바쁘면 괜찮아, 택시 타고 갈게. 아, 그리고 금요일 저녁은 엄마 집에서 먹기로 했어.",
    },
    waysTitle: "글로 읽는 여러 가지 방법",
    waysIntro: "휴대전화에 이미 있는 기능부터 확인해 보세요. 그걸로 충분할 수도 있어요.",
    ways: [
      {
        name: "카카오톡: 안드로이드용 기능은 못 찾았어요",
        text: "2023년 보도에 따르면 음성메시지 글자 변환은 아이폰용 카카오톡의 실험실 기능이고, 안드로이드에는 없었어요. 2026년 12월에 고객센터를 찾아봤을 때도 안드로이드용 안내는 보이지 않았어요. 음성메시지를 공유하거나 저장할 수 있다면 그 파일을 변환 앱에서 여세요.",
      },
      {
        name: "실시간 자막: 많은 앱에서",
        text: "볼륨 버튼을 누르고 볼륨 조절 아래 메뉴에서 ‘실시간 자막’을 켠 다음 메시지를 재생하세요. 언어 팩을 한 번 내려받으면 인터넷 없이도 돼요. 다만 끝까지 재생해야 하고 자막은 저장되지 않아요. 한국어는 Pixel 6 이상과 안드로이드 14 이상인 일부 휴대전화에서 지원해요.",
      },
      {
        name: "텔레그램: 일주일에 몇 개는 무료",
        text: "음성 메시지의 →A 버튼을 누르세요. 텔레그램은 누구나 일주일에 2개까지 쓸 수 있다고 발표했고, 무제한은 텔레그램 프리미엄에서 돼요. 어떤 언어를 알아듣는지는 나와 있지 않으니 먼저 시험해 보세요.",
      },
      {
        name: "WhatsApp: 안드로이드에서는 한국어 없음",
        text: "음성 메시지를 글로 바꾸는 기능이 있지만, 안드로이드에서는 영어, 포르투갈어, 스페인어, 러시아어만 지원해요.",
      },
      {
        name: "Google 메시지",
        text: "음성 메시지에서 ‘스크립트 보기’를 누르세요. 보이지 않으면 메시지 설정의 ‘음성 메시지 텍스트 변환’을 확인하세요.",
      },
      {
        name: "보내는 사람에게 음성 입력 부탁하기",
        text: "휴대전화 키보드에는 대부분 말을 글로 적어 주는 마이크 버튼이 있어요. 타자가 귀찮아서 음성을 보내는 친구라면 이 방법을 알려 주세요. 처음부터 글로 도착해요.",
      },
    ],
    sourcesTitle: "2026년 12월 25일에 다음 도움말 등에서 확인했어요:",
    sources: [
      { name: "카카오톡 관련 2023년 기사", url: "https://www.unicornfactory.co.kr/article/2023042015092756803" },
      { name: "실시간 자막", url: "https://support.google.com/accessibility/android/answer/9350862?hl=ko" },
      { name: "Telegram", url: "https://telegram.org/blog/similar-channels" },
      { name: "WhatsApp", url: "https://faq.whatsapp.com/241617298315321/?cms_platform=android" },
      { name: "Google 메시지", url: "https://support.google.com/messages/answer/6080324?hl=ko" },
    ],
    independent: "기능은 바뀔 수 있고 휴대전화마다 달라요. 이 앱은 독립적으로 만든 앱이며, 여기에 나온 회사들이 만들거나 추천한 것이 아니에요.",
    stepsTitle: "이 앱으로는 세 단계면 돼요",
    steps: [
      "채팅 앱에서 음성 메시지를 길게 누르세요",
      "‘공유’를 누르세요",
      "‘음성 텍스트 변환’을 선택하면 텍스트가 나와요",
    ],
    stepsMore: "휴대전화에 있는 음성 파일을 고르거나 앱에서 바로 녹음할 수도 있어요.",
    stepsAlt: "음성 메시지를 텍스트로 바꾸는 세 단계가 보이는 앱 홈 화면",
    doesTitle: "주요 기능",
    does: [
      "한국어, 영어, 스페인어, 프랑스어, 힌디어, 우르두어, 튀르키예어, 아랍어 등을 텍스트로 변환해요. 언어는 자동으로 인식해요.",
      "아랍어 방언도 말한 그대로 적어요.",
      "많이 쓰는 음성 형식 지원: opus, ogg, m4a, mp3, aac, wav.",
      "한 번 눌러 텍스트를 복사하거나 공유해요.",
      "최근 텍스트는 휴대전화에 저장돼요.",
    ],
    freeTitle: "무료로 쓸 수 있는 것",
    free: ["하루 음성 메시지 5개, 각 3분까지", "광고를 보면 5개 더, 하루 두 번까지", "요약 1회 체험: 핵심 내용을 짧게 정리해요", "무료 앱에는 광고가 표시돼요"],
    plusTitle: "유료로 쓸 수 있는 것: Plus",
    plus: [
      "음성 메시지 무제한 (하루 공정 사용 한도가 적용돼요)",
      "최대 15분 음성 메시지",
      "요약: 핵심 내용을 짧게 정리해요",
      "광고 없음",
    ],
    plusPay:
      "한 번만 결제하는 30일 이용권이나 월간 또는 연간 구독 중에서 고를 수 있어요. 구매하기 전에 현지 통화로 가격을 확인할 수 있어요.",
    plusAlt: "텍스트로 변환된 음성 메시지와 그 아래 정리된 핵심 내용",
    privacyTitle: "개인정보 보호",
    privacy: [
      "음성은 암호화된 연결로 서버에 전송되고, 서버는 텍스트로 바꾸는 용도로만 음성 인식 업체(ElevenLabs, 예비로 Cloudflare)에 전달해요. 음성은 절대 저장하지 않고, 서버는 텍스트도 보관하지 않아요.",
      "‘요약’을 누르면 서버는 요약을 만드는 용도로만 텍스트를 Anthropic(예비로 Cloudflare)에 전달해요.",
      "텍스트는 휴대전화에 저장되고 언제든 삭제할 수 있어요.",
      "계정도 가입도 필요 없어요.",
    ],
    privacyLink: "개인정보처리방침 읽기 (영어)",
    faqTitle: "자주 묻는 질문",
    faq: [
      {
        q: "제가 쓰는 채팅 앱에서도 되나요?",
        a: "음성 메시지를 공유할 수 있는 채팅 앱이면 돼요. 저장만 할 수 있다면 저장한 파일을 앱에서 선택하세요.",
      },
      { q: "긴 음성 메시지도 변환할 수 있나요?", a: "무료로는 하나에 3분까지, Plus로는 15분까지 가능해요." },
      {
        q: "텍스트는 얼마나 정확한가요?",
        a: "음성이 얼마나 또렷한지에 따라 달라요. 중요한 일에는 텍스트를 먼저 확인하세요.",
      },
      { q: "인터넷 없이도 되나요?", a: "아니요. 음성을 텍스트로 변환하려면 인터넷 연결이 필요해요." },
      {
        q: "따로 취소해야 하나요?",
        a: "30일 이용권은 자동으로 종료되어 취소할 필요가 없어요. 구독은 스토어 계정에서 취소할 때까지 자동으로 갱신되고, 언제든 취소할 수 있어요.",
      },
      {
        q: "아이폰에서도 되나요?",
        a: "이 앱은 안드로이드 전용이에요. 아이폰에서는 iOS 16부터 WhatsApp이 음성 메시지를 직접 글로 바꿔 주고, 한국어도 지원해요.",
      },
    ],
    closing: "음성 메시지, 듣지 말고 읽으세요",
    languagesTitle: "다른 언어로 보기",
    madeBy: "만든 사람: Saeed Aldosary",
  },

  nl: {
    hreflang: "nl",
    ogLocale: "nl_NL",
    langName: "Nederlands",
    appName: "Spraakberichten naar tekst",
    title: "Spraakbericht omzetten naar tekst op Android: zo doe je dat",
    description: "WhatsApp zet op Android geen Nederlandse spraakberichten om naar tekst. Lees welke manieren er wel zijn, wat ze kunnen en waar de grenzen liggen.",
    h1: "Spraakbericht omzetten naar tekst",
    lead: "WhatsApp kan spraakberichten zelf omzetten naar tekst, maar op Android niet in het Nederlands. Je kunt de knop in Telegram proberen, het bericht hardop afspelen bij Live transcriptie van Google, of het delen met een app zoals deze en het daarna gewoon lezen.",
    install: "Downloaden via Google Play",
    installNote: "Voor Android. Elke dag gratis te gebruiken, met advertenties.",
    example: {
      label: "Voorbeeld",
      time: "0:18",
      text: "Hoi, ik ben net geland, de vlucht had wat vertraging. Kun je me rond acht uur ophalen bij uitgang B? Als het niet lukt, geen probleem, dan pak ik een taxi. O ja, vrijdag eten we met z’n allen bij mama.",
    },
    waysTitle: "Zeven manieren om een spraakbericht te lezen",
    waysIntro: "Kijk eerst wat je telefoon al kan. Misschien heb je daar genoeg aan.",
    ways: [
      {
        name: "WhatsApp: op Android niet in het Nederlands",
        text: "Bij Instellingen > Chats staat ‘Transcripten van spraakberichten’. Op Android noemt WhatsApp daarvoor alleen Engels, Portugees, Spaans en Russisch. Krijg je berichten in een van die talen? Zet de functie dan aan en kies de taal. Houd daarna het spraakbericht ingedrukt, tik op de drie puntjes en kies ‘Transcriberen’. De tekst wordt op je telefoon zelf gemaakt.",
      },
      {
        name: "Telegram: een paar per week gratis",
        text: "Tik bij het spraakbericht op →A. Volgens Telegram kan iedereen 2 berichten per week gratis omzetten. Onbeperkt kan het met Telegram Premium. Welke talen werken, staat er niet bij, dus probeer het gewoon uit.",
      },
      {
        name: "Google Berichten",
        text: "Open de chat en tik boven aan het spraakbericht op ‘Transcript bekijken’. Zie je dat niet? Kijk dan in de instellingen voor Berichten bij ‘Transcriptie van spraakberichten’. Voor welke talen het werkt, vermeldt Google op die hulppagina niet.",
      },
      {
        name: "Live ondertiteling: niet voor Nederlands",
        text: "Pixel-telefoons en sommige andere Android-telefoons kunnen spraak op het scherm meeschrijven terwijl je het geluid afspeelt, in veel apps. Nederlands zit er niet bij. Engels wel, en vanaf de Pixel 4 ook Duits, Frans en Spaans. Je moet het bericht wel helemaal afspelen, en de tekst wordt niet bewaard.",
      },
      {
        name: "Live transcriptie: het bericht hardop afspelen",
        text: "Deze gratis app van Google schrijft mee wat de microfoon hoort. Op Pixel-telefoons en sommige andere Android-telefoons staat hij al, anders haal je hem uit Google Play. Zoek in de instellingen van je telefoon naar ‘Live transcriptie’ en speel het bericht hardop af op een ander apparaat, bijvoorbeeld in WhatsApp op je computer. Google noemt meer dan 80 talen en dialecten: kijk in de instellingen van de app of jouw taal erbij staat. De tekst kun je kopiëren.",
      },
      {
        name: "Vragen of de ander wil dicteren",
        text: "De meeste toetsenborden op telefoons hebben een microfoontoets die meeschrijft terwijl je praat. Wie liever praat dan typt, kan zo zijn bericht dicteren, en jij krijgt gewone tekst.",
      },
      {
        name: "Een transcriptie-app",
        text: "Handig als je spraakberichten in het Nederlands krijgt, of als je de tekst wilt kopiëren en bewaren. Hoe het met onze app werkt, lees je hieronder.",
      },
    ],
    sourcesTitle: "Gecontroleerd op 25 december 2026 op de hulppagina’s van",
    sources: [
      { name: "WhatsApp", url: "https://faq.whatsapp.com/241617298315321/?cms_platform=android" },
      { name: "Telegram", url: "https://telegram.org/blog/similar-channels" },
      { name: "Google Berichten", url: "https://support.google.com/messages/answer/6080324?hl=nl" },
      { name: "Live ondertiteling", url: "https://support.google.com/accessibility/android/answer/9350862?hl=nl" },
      { name: "Live transcriptie", url: "https://support.google.com/accessibility/android/answer/9158064?hl=nl" },
    ],
    independent: "Zulke functies veranderen en zijn niet op elke telefoon hetzelfde. Onze app is onafhankelijk: geen van de genoemde bedrijven maakt hem of beveelt hem aan.",
    stepsTitle: "Met deze app in drie stappen",
    steps: [
      "Houd het spraakbericht in je chat-app ingedrukt",
      "Tik op ‘Delen’",
      "Kies ‘Spraak in tekst’ en de tekst verschijnt",
    ],
    stepsMore: "Je kunt ook een audiobestand op je telefoon kiezen, of in de app zelf opnemen.",
    stepsAlt: "Beginscherm van de app met de drie stappen om een spraakbericht uit een chat om te zetten",
    doesTitle: "Wat de app doet",
    does: [
      "Spraak naar tekst in het Nederlands, Engels, Duits, Frans, Spaans, Hindi, Urdu, Turks, Arabisch en meer. De taal wordt automatisch herkend.",
      "Arabische dialecten, opgeschreven zoals ze worden gesproken.",
      "Gangbare audioformaten: opus, ogg, m4a, mp3, aac en wav.",
      "Kopieer of deel de tekst met één tik.",
      "Je recente teksten, opgeslagen op je telefoon.",
    ],
    freeTitle: "Wat gratis is",
    free: [
      "5 spraakberichten per dag, elk tot 3 minuten",
      "5 extra als je een advertentie bekijkt, tot twee keer per dag",
      "1 samenvatting om te proberen: het belangrijkste van een bericht in een paar punten",
      "De gratis app toont advertenties",
    ],
    plusTitle: "Wat betaald is: Plus",
    plus: [
      "Onbeperkt spraakberichten (er geldt een dagelijkse fair-use-limiet)",
      "Spraakberichten tot 15 minuten",
      "Samenvatten: het belangrijkste van een bericht in een paar punten",
      "Geen advertenties",
    ],
    plusPay:
      "Kies een 30-dagenpas waarvoor je eenmalig betaalt, of een maand- of jaarabonnement. Je ziet de prijs in je eigen valuta voordat je koopt.",
    plusAlt: "Een spraakbericht als tekst, met daaronder het belangrijkste in een paar punten",
    privacyTitle: "Je privacy",
    privacy: [
      "De audio gaat via een versleutelde verbinding naar onze server. Die geeft de audio alleen door aan onze diensten voor spraakherkenning om er tekst van te maken: ElevenLabs, met Cloudflare als reserve. We slaan de audio nooit op, en onze server bewaart ook de tekst niet.",
      "Als je op ‘Samenvatten’ tikt, geeft onze server de tekst alleen voor de samenvatting door aan Anthropic, met Cloudflare als reserve.",
      "Je teksten staan op je telefoon en je kunt ze altijd verwijderen.",
      "Geen account en geen registratie.",
    ],
    privacyLink: "Lees het privacybeleid (Engels)",
    faqTitle: "Vragen en antwoorden",
    faq: [
      {
        q: "Werkt het met mijn chat-app?",
        a: "Ja, als je spraakberichten vanuit je chat-app kunt delen. Kun je ze daar alleen opslaan? Kies dan het opgeslagen bestand in de app.",
      },
      {
        q: "Kan ik ook een audiobestand omzetten naar tekst?",
        a: "Ja. Tik in de app op ‘Kies audio’ en kies een opname van je telefoon, tot 25 MB. Voor de lengte gelden dezelfde grenzen als voor spraakberichten.",
      },
      {
        q: "Kan het ook met lange spraakberichten?",
        a: "Gratis tot 3 minuten per bericht, met Plus tot 15 minuten.",
      },
      {
        q: "Hoe goed klopt de tekst?",
        a: "Dat hangt af van hoe duidelijk de audio is. Controleer de tekst voordat je er bij iets belangrijks op vertrouwt.",
      },
      {
        q: "Werkt de app zonder internet?",
        a: "Nee. Om audio om te zetten naar tekst is internet nodig.",
      },
      {
        q: "Moet ik iets opzeggen?",
        a: "De 30-dagenpas niet, die stopt vanzelf. Abonnementen worden automatisch verlengd tot je ze opzegt in je Google Play-account. Dat kan altijd.",
      },
      {
        q: "Kan dit ook op een iPhone?",
        a: "Onze app is er alleen voor Android. Op een iPhone met iOS 17 of nieuwer kan WhatsApp spraakberichten zelf omzetten, ook in het Nederlands.",
      },
    ],
    closing: "Lees je spraakberichten gewoon",
    languagesTitle: "Deze pagina in andere talen",
    madeBy: "Gemaakt door Saeed Aldosary",
  },

  sv: {
    hreflang: "sv",
    ogLocale: "sv_SE",
    langName: "Svenska",
    appName: "Röstmeddelande till text",
    title: "Röstmeddelande till text på Android: så gör du",
    description: "WhatsApp gör inte om svenska röstmeddelanden till text på Android. Här är sätten som finns i stället, vad de klarar och var gränserna går.",
    h1: "Så gör du om ett röstmeddelande till text",
    lead: "WhatsApp kan själv göra om röstmeddelanden till text, men på Android inte på svenska. Du kan prova knappen i Telegram, spela upp meddelandet högt för Googles app Transkribering, eller dela det med en app som den här och läsa det i stället.",
    install: "Ladda ned på Google Play",
    installNote: "För Android. Gratis att använda varje dag, med annonser.",
    example: {
      label: "Exempel",
      time: "0:18",
      text: "Hej! Jag har precis landat, planet var lite försenat. Kan du hämta mig vid åttatiden, vid utgång B? Om det inte går är det lugnt, då tar jag en taxi. Just det, på fredag äter vi middag hemma hos mamma.",
    },
    waysTitle: "Sju sätt att läsa ett röstmeddelande",
    waysIntro: "Börja med det som redan finns i telefonen. Det kanske räcker.",
    ways: [
      {
        name: "WhatsApp: inte på svenska på Android",
        text: "Du slår på funktionen i WhatsApps inställningar, under chattar. På Android anger WhatsApp bara engelska, portugisiska, spanska och ryska. Får du meddelanden på något av de språken är den värd att slå på: välj språk, håll ned röstmeddelandet, tryck på de tre punkterna och välj att transkribera det. Texten skapas i din telefon.",
      },
      {
        name: "Telegram: ett par i veckan gratis",
        text: "Tryck på →A vid röstmeddelandet. Enligt Telegram kan alla göra om 2 meddelanden i veckan gratis. För obegränsad användning krävs Telegram Premium. Vilka språk som fungerar står inte där, så prova dig fram.",
      },
      {
        name: "Google Messages",
        text: "Öppna chatten och tryck på ”Visa transkription” högst upp i röstmeddelandet. Om det inte finns där tittar du i inställningarna för Messages, under ”Transkription av röstmeddelanden”. Google skriver inte på hjälpsidan vilka språk det gäller.",
      },
      {
        name: "Live Caption: inte för svenska",
        text: "Pixel-telefoner och vissa andra Android-telefoner kan visa det som sägs som text på skärmen medan ljudet spelas upp, i många appar. Svenska ingår inte. Engelska gör det, och från Pixel 4 även tyska, franska och spanska. Du måste dock spela upp hela meddelandet, och texten sparas inte.",
      },
      {
        name: "Transkribering från Google: spela upp högt",
        text: "Den här gratisappen från Google skriver det som mikrofonen hör. Den finns redan på Pixel-telefoner och vissa andra Android-telefoner, annars hämtar du den på Google Play. Sök efter ”Transkribering” i telefonens inställningar och spela upp meddelandet högt på en annan enhet, till exempel i WhatsApp på datorn. Google anger fler än 80 språk och dialekter: se efter i appens inställningar om ditt språk finns med. Texten går att kopiera.",
      },
      {
        name: "Be avsändaren att diktera",
        text: "De flesta mobiltangentbord har en mikrofonknapp som skriver det man säger. Den som hellre pratar än skriver kan diktera sitt meddelande, och du får vanlig text.",
      },
      {
        name: "En app för transkribering",
        text: "Bra när röstmeddelandena är på svenska, eller när du vill kunna kopiera och spara texten. Hur det går till med vår app läser du här nedanför.",
      },
    ],
    sourcesTitle: "Kontrollerat den 25 december 2026 på hjälpsidorna hos",
    sources: [
      { name: "WhatsApp", url: "https://faq.whatsapp.com/241617298315321/?cms_platform=android" },
      { name: "Telegram", url: "https://telegram.org/blog/similar-channels" },
      { name: "Google Messages", url: "https://support.google.com/messages/answer/6080324?hl=sv" },
      { name: "Live Caption", url: "https://support.google.com/accessibility/android/answer/9350862?hl=sv" },
      { name: "Transkribering", url: "https://support.google.com/accessibility/android/answer/9158064?hl=sv" },
    ],
    independent: "Sådana här funktioner ändras och skiljer sig mellan telefoner. Vår app är fristående: inget av företagen som nämns här står bakom den eller rekommenderar den.",
    stepsTitle: "Med den här appen i tre steg",
    steps: [
      "Håll ned röstmeddelandet i din chattapp",
      "Tryck på ”Dela”",
      "Välj ”Röst till text”, så visas texten",
    ],
    stepsMore: "Du kan också välja en ljudfil på telefonen eller spela in direkt i appen.",
    stepsAlt: "Appens startsida med de tre stegen för att göra om ett röstmeddelande från en chatt till text",
    doesTitle: "Det här gör appen",
    does: [
      "Tal till text på svenska, engelska, tyska, franska, spanska, hindi, urdu, turkiska, arabiska och fler språk. Språket känns igen automatiskt.",
      "Arabiska dialekter, skrivna så som de talas.",
      "Vanliga ljudformat: opus, ogg, m4a, mp3, aac och wav.",
      "Kopiera eller dela texten med ett tryck.",
      "Dina senaste texter, sparade på telefonen.",
    ],
    freeTitle: "Det här är gratis",
    free: [
      "5 röstmeddelanden om dagen, upp till 3 minuter vardera",
      "5 till om du ser en annons, högst två gånger om dagen",
      "1 sammanfattning att prova: det viktigaste i ett meddelande i några få punkter",
      "Gratisversionen visar annonser",
    ],
    plusTitle: "Det här kostar: Plus",
    plus: [
      "Obegränsat med röstmeddelanden (en daglig gräns för skälig användning gäller)",
      "Röstmeddelanden på upp till 15 minuter",
      "Sammanfatta: det viktigaste i ett meddelande i några få punkter",
      "Inga annonser",
    ],
    plusPay:
      "Välj ett 30-dagarspaket med engångsbetalning, eller prenumerera per månad eller år. Du ser priset i din egen valuta innan du köper.",
    plusAlt: "Ett röstmeddelande som text, med det viktigaste i några punkter under",
    privacyTitle: "Din integritet",
    privacy: [
      "Ljudet skickas via en krypterad anslutning till vår server. Den skickar det vidare till våra leverantörer av taligenkänning, bara för att få fram texten: ElevenLabs, med Cloudflare som reserv. Vi lagrar aldrig ljudet, och vår server sparar inte heller texten.",
      "Om du trycker på ”Sammanfatta” skickar vår server texten vidare till Anthropic, med Cloudflare som reserv, bara för att skriva sammanfattningen.",
      "Dina texter sparas på telefonen och du kan radera dem när du vill.",
      "Inget konto och ingen registrering.",
    ],
    privacyLink: "Läs integritetspolicyn (på engelska)",
    faqTitle: "Frågor och svar",
    faq: [
      {
        q: "Fungerar det med min chattapp?",
        a: "Ja, om du kan dela röstmeddelanden från din chattapp. Om du bara kan spara dem där väljer du den sparade filen i appen.",
      },
      {
        q: "Kan jag göra om en ljudfil till text?",
        a: "Ja. Tryck på ”Välj ljud” i appen och välj en inspelning på telefonen, upp till 25 MB. För längden gäller samma gränser som för röstmeddelanden.",
      },
      {
        q: "Går det med långa röstmeddelanden?",
        a: "Gratis upp till 3 minuter per meddelande, och upp till 15 minuter med Plus.",
      },
      {
        q: "Hur väl stämmer texten?",
        a: "Det beror på hur tydligt ljudet är. Kontrollera texten innan du använder den till något viktigt.",
      },
      {
        q: "Fungerar appen utan internet?",
        a: "Nej. Det behövs internet för att göra om ljudet till text.",
      },
      {
        q: "Måste jag säga upp något?",
        a: "Inte 30-dagarspaketet, det upphör av sig självt. Prenumerationer förnyas automatiskt tills du säger upp dem i ditt Google Play-konto, och det kan du göra när du vill.",
      },
      {
        q: "Går det på iPhone?",
        a: "Vår app finns bara för Android. På en iPhone med iOS 17 eller senare kan WhatsApp själv göra om röstmeddelanden till text, även på svenska.",
      },
    ],
    closing: "Läs dina röstmeddelanden i stället",
    languagesTitle: "Den här sidan på andra språk",
    madeBy: "Skapad av Saeed Aldosary",
  },

  da: {
    hreflang: "da",
    ogLocale: "da_DK",
    langName: "Dansk",
    appName: "Talebesked til tekst",
    title: "Lyd til tekst: sådan laver du en talebesked om til tekst",
    description: "WhatsApp laver ikke danske talebeskeder om til tekst på Android. Se, hvilke muligheder du har i stedet, hvad de kan, og hvor grænserne går.",
    h1: "Sådan laver du en talebesked om til tekst",
    lead: "WhatsApp kan selv lave talebeskeder om til tekst, men på Android ikke på dansk. Du kan prøve knappen i Telegram, afspille beskeden højt for Googles app Livetransskribering eller dele den med en app som denne og læse den i stedet. Det virker også med lydfiler.",
    install: "Hent på Google Play",
    installNote: "Til Android. Gratis at bruge hver dag, med reklamer.",
    example: {
      label: "Eksempel",
      time: "0:18",
      text: "Hej! Jeg er lige landet, flyet var lidt forsinket. Kan du hente mig ved ottetiden ved udgang B? Hvis ikke, er det helt fint, så tager jeg en taxa. Nå ja, og på fredag spiser vi alle sammen hos mor.",
    },
    waysTitle: "Syv måder at læse en talebesked på",
    waysIntro: "Start med det, din telefon allerede kan. Måske er det nok.",
    ways: [
      {
        name: "WhatsApp: ikke på dansk på Android",
        text: "Du slår funktionen til i WhatsApps indstillinger under chats. På Android nævner WhatsApp kun engelsk, portugisisk, spansk og russisk. Får du beskeder på et af de sprog, er den værd at slå til: Vælg sprog, hold fingeren på talebeskeden, tryk på de tre prikker, og vælg at transskribere den. Teksten bliver lavet på din telefon.",
      },
      {
        name: "Telegram: et par gratis om ugen",
        text: "Tryk på →A ved talebeskeden. Ifølge Telegram kan alle lave 2 beskeder om ugen om til tekst gratis. Ubegrænset brug kræver Telegram Premium. Der står ikke, hvilke sprog der virker, så prøv dig frem.",
      },
      {
        name: "Google Beskeder",
        text: "Åbn chatten, og tryk på ”Se transskription” øverst i talebeskeden. Er den der ikke, så kig i indstillingerne for Beskeder under ”Transskription af talebesked”. Google skriver ikke på hjælpesiden, hvilke sprog det gælder.",
      },
      {
        name: "Livetekstning: ikke til dansk",
        text: "Pixel-telefoner og nogle andre Android-telefoner kan vise det, der bliver sagt, som tekst på skærmen, mens lyden afspilles, i mange apps. Dansk er ikke blandt sprogene, men det er engelsk og fra Pixel 4 også tysk, fransk og spansk. Du skal dog afspille hele beskeden, og teksten bliver ikke gemt.",
      },
      {
        name: "Livetransskribering: afspil beskeden højt",
        text: "Denne gratis app fra Google skriver det, mikrofonen hører. Den ligger allerede på Pixel-telefoner og nogle andre Android-telefoner, og ellers kan du hente den på Google Play. Søg efter ”Livetransskribering” i telefonens indstillinger, og afspil beskeden højt på en anden enhed, for eksempel i WhatsApp på computeren. Google nævner over 80 sprog og dialekter: Se i appens indstillinger, om dit sprog er med. Teksten kan kopieres.",
      },
      {
        name: "Bed afsenderen om at diktere",
        text: "De fleste tastaturer på telefoner har en mikrofonknap, der skriver det, man siger. Den, der hellere vil tale end skrive, kan diktere sin besked, og du får almindelig tekst.",
      },
      {
        name: "En app til transskribering",
        text: "God, når talebeskederne er på dansk, eller når du vil kunne kopiere og gemme teksten. Hvordan det foregår med vores app, kan du læse herunder.",
      },
    ],
    sourcesTitle: "Tjekket den 25. december 2026 på hjælpesiderne hos",
    sources: [
      { name: "WhatsApp", url: "https://faq.whatsapp.com/241617298315321/?cms_platform=android" },
      { name: "Telegram", url: "https://telegram.org/blog/similar-channels" },
      { name: "Google Beskeder", url: "https://support.google.com/messages/answer/6080324?hl=da" },
      { name: "Livetekstning", url: "https://support.google.com/accessibility/android/answer/9350862?hl=da" },
      { name: "Livetransskribering", url: "https://support.google.com/accessibility/android/answer/9158064?hl=da" },
    ],
    independent: "Den slags funktioner ændrer sig og er ikke ens på alle telefoner. Vores app er uafhængig: Ingen af de nævnte virksomheder står bag den eller anbefaler den.",
    stepsTitle: "Med denne app i tre trin",
    steps: [
      "Hold fingeren på talebeskeden i din chatapp",
      "Tryk på ”Del”",
      "Vælg ”Lyd til tekst”, og så kommer teksten",
    ],
    stepsMore: "Du kan også vælge en lydfil på din telefon eller optage direkte i appen.",
    stepsAlt: "Appens startskærm med de tre trin til at lave en talebesked fra en chat om til tekst",
    doesTitle: "Det kan appen",
    does: [
      "Tale til tekst på dansk, engelsk, tysk, fransk, spansk, hindi, urdu, tyrkisk, arabisk og flere sprog. Sproget genkendes automatisk.",
      "Arabiske dialekter, skrevet, som de tales.",
      "Almindelige lydformater: opus, ogg, m4a, mp3, aac og wav.",
      "Kopiér eller del teksten med ét tryk.",
      "Dine seneste tekster, gemt på din telefon.",
    ],
    freeTitle: "Det er gratis",
    free: [
      "5 talebeskeder om dagen, hver på op til 3 minutter",
      "5 mere, hvis du ser en reklame, op til to gange om dagen",
      "1 opsummering til at prøve: det vigtigste i en besked i få punkter",
      "Gratisversionen viser reklamer",
    ],
    plusTitle: "Det koster penge: Plus",
    plus: [
      "Ubegrænset antal talebeskeder (der er en daglig grænse for rimelig brug)",
      "Talebeskeder på op til 15 minutter",
      "Opsummer: det vigtigste i en besked i få punkter",
      "Ingen reklamer",
    ],
    plusPay:
      "Vælg en 30-dages pakke med engangsbetaling, eller tegn et måneds- eller årsabonnement. Du ser prisen i din egen valuta, før du køber.",
    plusAlt: "En talebesked som tekst med det vigtigste i få punkter nedenunder",
    privacyTitle: "Dit privatliv",
    privacy: [
      "Lyden sendes via en krypteret forbindelse til vores server. Den sender kun lyden videre til vores leverandører af talegenkendelse for at få teksten: ElevenLabs, med Cloudflare som reserve. Vi gemmer aldrig lyden, og vores server gemmer heller ikke teksten.",
      "Hvis du trykker på ”Opsummer”, sender vores server teksten videre til Anthropic, med Cloudflare som reserve, kun for at skrive opsummeringen.",
      "Dine tekster ligger på din telefon, og du kan altid slette dem.",
      "Ingen konto og ingen tilmelding.",
    ],
    privacyLink: "Læs privatlivspolitikken (på engelsk)",
    faqTitle: "Spørgsmål og svar",
    faq: [
      {
        q: "Virker det med min chatapp?",
        a: "Ja, hvis du kan dele talebeskeder fra din chatapp. Hvis du kun kan gemme dem der, så vælg den gemte fil i appen.",
      },
      {
        q: "Kan jeg lave en lydfil om til tekst?",
        a: "Ja. Tryk på ”Vælg lyd” i appen, og vælg en optagelse på din telefon på op til 25 MB. For længden gælder de samme grænser som for talebeskeder.",
      },
      {
        q: "Kan den klare lange talebeskeder?",
        a: "Gratis op til 3 minutter pr. besked og op til 15 minutter med Plus.",
      },
      {
        q: "Hvor præcis er teksten?",
        a: "Det afhænger af, hvor tydelig lyden er. Tjek teksten, før du bruger den til noget vigtigt.",
      },
      {
        q: "Virker appen uden internet?",
        a: "Nej. Det kræver internet at lave lyd om til tekst.",
      },
      {
        q: "Skal jeg opsige noget?",
        a: "Ikke 30-dages pakken, den slutter af sig selv. Abonnementer fornyes automatisk, indtil du opsiger dem på din Google Play-konto, og det kan du altid gøre.",
      },
      {
        q: "Kan man gøre det på iPhone?",
        a: "Vores app findes kun til Android. På en iPhone med iOS 17 eller nyere kan WhatsApp selv lave talebeskeder om til tekst, også på dansk.",
      },
    ],
    closing: "Læs dine talebeskeder i stedet",
    languagesTitle: "Denne side på andre sprog",
    madeBy: "Lavet af Saeed Aldosary",
  },

  no: {
    hreflang: "no",
    ogLocale: "nb_NO",
    langName: "Norsk",
    appName: "Lyd til tekst: talemeldinger",
    title: "Lyd til tekst: slik gjør du om en talemelding til tekst",
    description: "WhatsApp gjør ikke om norske talemeldinger til tekst på Android. Se hvilke muligheter du har i stedet, hva de kan, og hvor grensene går.",
    h1: "Slik gjør du om en talemelding til tekst",
    lead: "WhatsApp kan selv gjøre om talemeldinger til tekst, men på Android ikke på norsk. Du kan prøve knappen i Telegram, spille av meldingen høyt for Googles app Transkribering, eller dele den med en app som denne og lese den i stedet. Det fungerer også med lydfiler.",
    install: "Last ned på Google Play",
    installNote: "For Android. Gratis å bruke hver dag, med annonser.",
    example: {
      label: "Eksempel",
      time: "0:18",
      text: "Hei! Jeg har akkurat landet, flyet var litt forsinket. Kan du hente meg rundt åtte, ved utgang B? Hvis det ikke passer, går det helt fint, da tar jeg en taxi. Å ja, på fredag spiser vi middag hos mamma.",
    },
    waysTitle: "Sju måter å lese en talemelding på",
    waysIntro: "Begynn med det telefonen din allerede kan. Kanskje det er nok.",
    ways: [
      {
        name: "WhatsApp: ikke på norsk på Android",
        text: "Du slår på funksjonen i innstillingene i WhatsApp, under chatter. På Android oppgir WhatsApp bare engelsk, portugisisk, spansk og russisk. Får du meldinger på et av de språkene, er den verdt å slå på: Velg språk, hold inne talemeldingen, trykk på de tre prikkene og velg å transkribere den. Teksten lages på telefonen din.",
      },
      {
        name: "Telegram: et par gratis i uken",
        text: "Trykk på →A ved talemeldingen. Ifølge Telegram kan alle gjøre om 2 meldinger i uken til tekst gratis. Ubegrenset bruk krever Telegram Premium. Det står ikke hvilke språk som fungerer, så prøv deg frem.",
      },
      {
        name: "Google Meldinger",
        text: "Åpne chatten og trykk på «Se transkripsjonen» øverst i talemeldingen. Finner du det ikke, kan du se i innstillingene for Meldinger under «Transkripsjon av talemeldinger». Google skriver ikke på hjelpesiden hvilke språk det gjelder.",
      },
      {
        name: "Direkteteksting: ikke for norsk",
        text: "Pixel-telefoner og noen andre Android-telefoner kan vise det som blir sagt, som tekst på skjermen mens lyden spilles av, i mange apper. Norsk er ikke blant språkene, men det er engelsk og fra Pixel 4 også fransk og spansk. Du må riktignok spille av hele meldingen, og teksten blir ikke lagret.",
      },
      {
        name: "Transkribering fra Google: spill av høyt",
        text: "Denne gratisappen fra Google skriver det mikrofonen hører. Den ligger allerede på Pixel-telefoner og noen andre Android-telefoner, ellers kan du laste den ned fra Google Play. Søk etter «Transkribering» i innstillingene på telefonen, og spill av meldingen høyt på en annen enhet, for eksempel i WhatsApp på datamaskinen. Google oppgir over 80 språk og dialekter: Se i innstillingene i appen om språket ditt er med. Teksten kan kopieres.",
      },
      {
        name: "Be avsenderen om å diktere",
        text: "De fleste mobiltastaturer har en mikrofonknapp som skriver det man sier. Den som heller vil snakke enn skrive, kan diktere meldingen sin, og du får vanlig tekst.",
      },
      {
        name: "En app for transkribering",
        text: "Nyttig når talemeldingene er på norsk, eller når du vil kunne kopiere og ta vare på teksten. Hvordan det gjøres med appen vår, kan du lese nedenfor.",
      },
    ],
    sourcesTitle: "Sjekket 25. desember 2026 på hjelpesidene hos",
    sources: [
      { name: "WhatsApp", url: "https://faq.whatsapp.com/241617298315321/?cms_platform=android" },
      { name: "Telegram", url: "https://telegram.org/blog/similar-channels" },
      { name: "Google Meldinger", url: "https://support.google.com/messages/answer/6080324?hl=no" },
      { name: "Direkteteksting", url: "https://support.google.com/accessibility/android/answer/9350862?hl=no" },
      { name: "Transkribering", url: "https://support.google.com/accessibility/android/answer/9158064?hl=no" },
    ],
    independent: "Slike funksjoner endrer seg og er ikke like på alle telefoner. Appen vår er uavhengig: Ingen av selskapene som er nevnt her, står bak den eller anbefaler den.",
    stepsTitle: "Med denne appen i tre trinn",
    steps: [
      "Hold inne talemeldingen i chatteappen din",
      "Trykk på «Del»",
      "Velg «Lyd til tekst», så kommer teksten",
    ],
    stepsMore: "Du kan også velge en lydfil på telefonen eller ta opp direkte i appen.",
    stepsAlt: "Startskjermen i appen med de tre trinnene for å gjøre om en talemelding fra en chat til tekst",
    doesTitle: "Dette gjør appen",
    does: [
      "Tale til tekst på norsk, engelsk, tysk, fransk, spansk, hindi, urdu, tyrkisk, arabisk og flere språk. Språket gjenkjennes automatisk.",
      "Arabiske dialekter, skrevet slik de snakkes.",
      "Vanlige lydformater: opus, ogg, m4a, mp3, aac og wav.",
      "Kopier eller del teksten med ett trykk.",
      "De siste tekstene dine, lagret på telefonen.",
    ],
    freeTitle: "Dette er gratis",
    free: [
      "5 talemeldinger om dagen, hver på opptil 3 minutter",
      "5 til hvis du ser en annonse, opptil to ganger om dagen",
      "1 oppsummering å prøve: det viktigste i en melding i noen få punkter",
      "Gratisversjonen viser annonser",
    ],
    plusTitle: "Dette koster penger: Plus",
    plus: [
      "Ubegrenset antall talemeldinger (det er en daglig grense for rimelig bruk)",
      "Talemeldinger på opptil 15 minutter",
      "Oppsummer: det viktigste i en melding i noen få punkter",
      "Ingen annonser",
    ],
    plusPay:
      "Velg en 30-dagerspakke med engangsbetaling, eller abonner per måned eller år. Du ser prisen i din egen valuta før du kjøper.",
    plusAlt: "En talemelding som tekst, med det viktigste i noen få punkter under",
    privacyTitle: "Personvernet ditt",
    privacy: [
      "Lyden sendes over en kryptert forbindelse til serveren vår. Den sender bare lyden videre til våre leverandører av talegjenkjenning for å få teksten: ElevenLabs, med Cloudflare som reserve. Vi lagrer aldri lyden, og serveren vår lagrer heller ikke teksten.",
      "Hvis du trykker på «Oppsummer», sender serveren vår teksten videre til Anthropic, med Cloudflare som reserve, bare for å skrive oppsummeringen.",
      "Tekstene ligger på telefonen din, og du kan slette dem når som helst.",
      "Ingen konto og ingen registrering.",
    ],
    privacyLink: "Les personvernerklæringen (på engelsk)",
    faqTitle: "Spørsmål og svar",
    faq: [
      {
        q: "Fungerer det med chatteappen min?",
        a: "Ja, hvis du kan dele talemeldinger fra chatteappen din. Hvis du bare kan lagre dem der, velger du den lagrede filen i appen.",
      },
      {
        q: "Kan jeg gjøre om en lydfil til tekst?",
        a: "Ja. Trykk på «Velg lyd» i appen og velg et opptak på telefonen, på opptil 25 MB. For lengden gjelder de samme grensene som for talemeldinger.",
      },
      {
        q: "Fungerer det med lange talemeldinger?",
        a: "Gratis opptil 3 minutter per melding, og opptil 15 minutter med Plus.",
      },
      {
        q: "Hvor nøyaktig er teksten?",
        a: "Det avhenger av hvor tydelig lyden er. Sjekk teksten før du bruker den til noe viktig.",
      },
      {
        q: "Fungerer appen uten internett?",
        a: "Nei. Appen trenger internett for å gjøre om lyd til tekst.",
      },
      {
        q: "Må jeg si opp noe?",
        a: "Ikke 30-dagerspakken, den slutter av seg selv. Abonnementer fornyes automatisk til du sier dem opp i Google Play-kontoen din, og det kan du gjøre når som helst.",
      },
      {
        q: "Kan jeg gjøre det på iPhone?",
        a: "Appen vår finnes bare for Android. På en iPhone med iOS 17 eller nyere kan WhatsApp selv gjøre om talemeldinger til tekst, også på norsk.",
      },
    ],
    closing: "Les talemeldingene dine i stedet",
    languagesTitle: "Denne siden på andre språk",
    madeBy: "Laget av Saeed Aldosary",
  },

  pl: {
    hreflang: "pl",
    ogLocale: "pl_PL",
    langName: "Polski",
    appName: "Wiadomość głosowa na tekst",
    title: "Wiadomość głosowa na tekst: jak zamienić głosówkę",
    description: "WhatsApp na Androidzie nie zamienia polskich głosówek na tekst. Sprawdź, jakie są inne sposoby, co potrafią i gdzie mają ograniczenia.",
    h1: "Jak zamienić wiadomość głosową na tekst",
    lead: "WhatsApp potrafi sam zamieniać wiadomości głosowe na tekst, ale na Androidzie nie po polsku. Możesz użyć napisów na żywo, jeśli Twój telefon ma je po polsku, wypróbować przycisk w Telegramie albo udostępnić głosówkę takiej aplikacji jak ta i po prostu ją przeczytać.",
    install: "Pobierz z Google Play",
    installNote: "Na Androida. Codziennie za darmo, z reklamami.",
    example: {
      label: "Przykład",
      time: "0:18",
      text: "Hej, samolot właśnie wylądował, lot był trochę opóźniony. Możesz mnie odebrać około ósmej przy wyjściu B? Jak nie dasz rady, to nic, wezmę taksówkę. Aha, w piątek wszyscy jemy kolację u mamy.",
    },
    waysTitle: "Sześć sposobów, żeby przeczytać głosówkę",
    waysIntro: "Zacznij od tego, co telefon już potrafi. Może to wystarczy.",
    ways: [
      {
        name: "WhatsApp: na Androidzie bez polskiego",
        text: "W sekcji Ustawienia > Czaty jest opcja „Transkrypcje wiadomości głosowych”. Na Androidzie WhatsApp podaje jednak tylko angielski, hiszpański, portugalski i rosyjski. Jeśli dostajesz wiadomości w jednym z tych języków, włącz tę opcję i wybierz język. Potem przytrzymaj wiadomość głosową, kliknij trzy kropki i wybierz „Transkrybuj”. Tekst powstaje na Twoim telefonie.",
      },
      {
        name: "Telegram: parę wiadomości tygodniowo za darmo",
        text: "Kliknij →A przy wiadomości głosowej. Według Telegrama każdy może zamienić na tekst 2 wiadomości tygodniowo za darmo, a bez limitu działa to z Telegram Premium. Nie podano, jakie języki są obsługiwane, więc po prostu spróbuj.",
      },
      {
        name: "Wiadomości Google",
        text: "Otwórz czat i kliknij „Wyświetl transkrypcję” u góry wiadomości głosowej. Nie ma tej opcji? Zajrzyj w ustawieniach Wiadomości do sekcji „Transkrypcja wiadomości głosowych”. Na stronie pomocy Google nie podaje, jakich języków to dotyczy.",
      },
      {
        name: "Napisy na żywo: po polsku, w wielu aplikacjach",
        text: "Naciśnij przycisk głośności, otwórz menu pod suwakiem, wybierz „Napisy na żywo” i odtwórz wiadomość. Działa to po polsku na Pixelach 6 i nowszych oraz na wybranych telefonach z Androidem 14 lub nowszym. Po pobraniu języka internet nie jest potrzebny. Wiadomość trzeba jednak odtworzyć do końca, a napisy nie są zapisywane.",
      },
      {
        name: "Prośba o podyktowanie",
        text: "Większość klawiatur w telefonach ma przycisk mikrofonu, który zapisuje to, co mówisz. Kto woli mówić, niż pisać, może podyktować wiadomość, a do Ciebie dotrze zwykły tekst.",
      },
      {
        name: "Aplikacja do transkrypcji",
        text: "Przydaje się, gdy Twój telefon nie ma napisów na żywo po polsku albo gdy chcesz skopiować i zachować tekst. Jak to zrobić w naszej aplikacji, przeczytasz niżej.",
      },
    ],
    sourcesTitle: "Sprawdzone 25 grudnia 2026 r. na stronach pomocy:",
    sources: [
      { name: "WhatsApp", url: "https://faq.whatsapp.com/241617298315321/?cms_platform=android" },
      { name: "Telegram", url: "https://telegram.org/blog/similar-channels" },
      { name: "Wiadomości Google", url: "https://support.google.com/messages/answer/6080324?hl=pl" },
      { name: "Napisy na żywo", url: "https://support.google.com/accessibility/android/answer/9350862?hl=pl" },
    ],
    independent: "Takie funkcje się zmieniają i zależą od telefonu. Nasza aplikacja jest niezależna: żadna z wymienionych firm jej nie tworzy ani nie poleca.",
    stepsTitle: "Z tą aplikacją w trzech krokach",
    steps: [
      "Przytrzymaj wiadomość głosową w komunikatorze",
      "Kliknij „Udostępnij”",
      "Wybierz „Głos w tekst”, a pojawi się tekst",
    ],
    stepsMore: "Możesz też wybrać plik audio z telefonu albo nagrać coś w aplikacji.",
    stepsAlt: "Ekran główny aplikacji z trzema krokami zamiany wiadomości głosowej z czatu na tekst",
    doesTitle: "Co robi aplikacja",
    does: [
      "Zamienia mowę na tekst po polsku, angielsku, niemiecku, francusku, hiszpańsku, turecku, arabsku, w hindi, urdu i innych językach. Język rozpoznaje automatycznie.",
      "Zapisuje arabskie dialekty tak, jak się nimi mówi.",
      "Obsługuje popularne formaty audio: opus, ogg, m4a, mp3, aac i wav.",
      "Kopiuje lub udostępnia tekst jednym kliknięciem.",
      "Przechowuje ostatnie teksty na Twoim telefonie.",
    ],
    freeTitle: "Co jest za darmo",
    free: [
      "5 wiadomości głosowych dziennie, każda do 3 minut",
      "5 kolejnych po obejrzeniu reklamy, do dwóch razy dziennie",
      "1 podsumowanie na próbę: to, co w wiadomości najważniejsze, w kilku punktach",
      "Bezpłatna aplikacja wyświetla reklamy",
    ],
    plusTitle: "Co jest płatne: Plus",
    plus: [
      "Wiadomości głosowe bez limitu (obowiązuje dzienny limit uczciwego korzystania)",
      "Wiadomości głosowe do 15 minut",
      "Podsumuj: to, co w wiadomości najważniejsze, w kilku punktach",
      "Bez reklam",
    ],
    plusPay:
      "Wybierz pakiet na 30 dni, za który płacisz raz, albo subskrypcję miesięczną lub roczną. Cenę w swojej walucie widzisz przed zakupem.",
    plusAlt: "Wiadomość głosowa jako tekst, a pod nią to, co najważniejsze, w kilku punktach",
    privacyTitle: "Twoja prywatność",
    privacy: [
      "Dźwięk trafia szyfrowanym połączeniem na nasz serwer. Serwer przekazuje go naszym dostawcom rozpoznawania mowy tylko po to, żeby powstał tekst: ElevenLabs, a zapasowo Cloudflare. Nigdy nie zapisujemy dźwięku, a nasz serwer nie przechowuje też tekstu.",
      "Gdy klikniesz „Podsumuj”, nasz serwer przekaże tekst firmie Anthropic, a zapasowo Cloudflare, tylko po to, żeby powstało podsumowanie.",
      "Teksty są zapisane na Twoim telefonie i możesz je usunąć w każdej chwili.",
      "Bez konta i bez rejestracji.",
    ],
    privacyLink: "Przeczytaj politykę prywatności (po angielsku)",
    faqTitle: "Pytania i odpowiedzi",
    faq: [
      {
        q: "Czy to działa z moim komunikatorem?",
        a: "Tak, jeśli komunikator pozwala udostępnić wiadomość głosową. Jeśli pozwala ją tylko zapisać, wybierz zapisany plik w aplikacji.",
      },
      {
        q: "Czy mogę zamienić na tekst plik audio?",
        a: "Tak. Kliknij w aplikacji „Wybierz audio” i wskaż nagranie z telefonu, do 25 MB. Limity długości są takie same jak dla wiadomości głosowych.",
      },
      {
        q: "Czy da się zamienić długą głosówkę?",
        a: "Za darmo do 3 minut na wiadomość, a z Plusem do 15 minut.",
      },
      {
        q: "Jak dokładny jest tekst?",
        a: "To zależy od tego, jak wyraźne jest nagranie. Sprawdź tekst, zanim zaufasz mu w ważnej sprawie.",
      },
      {
        q: "Czy aplikacja działa bez internetu?",
        a: "Nie. Do zamiany dźwięku na tekst potrzebny jest internet.",
      },
      {
        q: "Czy muszę coś anulować?",
        a: "Pakietu na 30 dni nie, kończy się sam. Subskrypcje odnawiają się automatycznie, dopóki nie anulujesz ich na swoim koncie Google Play. Możesz to zrobić w każdej chwili.",
      },
      {
        q: "A na iPhonie?",
        a: "Nasza aplikacja jest tylko na Androida. Na iPhonie WhatsApp też potrafi zamieniać wiadomości głosowe na tekst, ale polskiego nie ma na liście języków.",
      },
    ],
    closing: "Czytaj głosówki, zamiast ich słuchać",
    languagesTitle: "Ta strona w innych językach",
    madeBy: "Autor: Saeed Aldosary",
  },
} satisfies Record<string, VoicePage>;

export type VoiceLang = keyof typeof voicePages;
export const voiceLangs = Object.keys(voicePages) as VoiceLang[];

/** Google Play in the page's language. The referrer shows in Play Console which page brought the install. */
export const playUrl = (lang: VoiceLang) => {
  const { hreflang } = voicePages[lang];
  return `https://play.google.com/store/apps/details?id=com.saldosary.nassuh&hl=${hreflang}&referrer=utm_source%3Dsite%26utm_medium%3Dpage%26utm_campaign%3D${hreflang}`;
};
