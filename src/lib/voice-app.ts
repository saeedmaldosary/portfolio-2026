// Texts of the voice-note app's pages (/nassuh/<lang>/), one per store language.
// Facts come only from the checked store texts: nassuh-app, store/listing.md and store/listing-languages.md.
// The French text has no-break spaces before ? ! : » and after «: keep them.
// Rules: no prices, no other chat app by name, no "best", no ratings; only the Arabic page says «نصّه».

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
  stepsTitle: string;
  steps: [string, string, string];
  stepsMore: string;
  stepsAlt?: string; // the three pictures are optional: the English store pictures show the Arabic app
  doesTitle: string;
  does: string[];
  freeTitle: string;
  free: string[];
  plusTitle: string;
  plus: string[];
  plusPay: string;
  plusAlt?: string;
  privacyTitle: string;
  privacy: string[];
  privacyLink: string;
  privacyAlt?: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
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
    title: "Voice Message to Text: Android App to Transcribe Voice Notes",
    description:
      "Turn a voice message into text on Android. Share the voice note from your chat app and read it instead. 5 notes a day are free, with no account.",
    h1: "Turn voice messages into text",
    lead: "Got a long voice note while you’re in a meeting, or somewhere you can’t listen? Share it to this app and read it instead. Text usually appears in seconds.",
    install: "Get it on Google Play",
    installNote: "For Android. Free to use every day, with ads.",
    example: {
      label: "Example",
      time: "0:18",
      text: "Hey! Just landed, the flight was a bit late. Can you pick me up from Terminal 5 around 8? If you’re busy, no worries, I’ll grab a taxi. Oh, and Mom says dinner is at her place on Friday.",
    },
    stepsTitle: "How to turn a voice message into text",
    steps: ["Long-press the voice note in your chat app", "Tap Share", "Pick Voice to Text, and the text appears"],
    stepsMore: "You can also pick an audio file from your phone, or record inside the app.",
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
    privacyTitle: "Your privacy",
    privacy: [
      "Audio is sent over the internet to be turned into text. Our server doesn’t keep the audio or the text.",
      "Your transcripts are saved on your phone, and you can delete them any time.",
      "No account and no sign-up.",
    ],
    privacyLink: "Read the privacy policy",
    privacyAlt: "Private by design: audio deleted after transcribing, transcripts stay on your phone, no account",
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
    ],
    languagesTitle: "This page in other languages",
    madeBy: "Made by Saeed Aldosary",
  },

  ar: {
    hreflang: "ar",
    ogLocale: "ar_SA",
    langName: "العربية",
    appName: "نصّه: تحويل الصوت إلى نص مكتوب",
    title: "تحويل الصوت إلى نص: تطبيق نصّه يكتب لك الفويس",
    description:
      "حوّل الفويس والرسائل الصوتية إلى نص مكتوب على جوالك الأندرويد. يفهم السعودي والخليجي وباقي اللهجات. ٥ فويسات مجانية كل يوم وبدون حساب.",
    h1: "حوّل الفويس إلى نص مكتوب",
    lead: "جاك فويس طويل وأنت في اجتماع؟ أو في مكان ما تقدر تسمع فيه؟ شاركه مع نصّه واقرأه بدل ما تسمعه. غالبًا يطلع لك النص في ثواني.",
    install: "حمّله من Google Play",
    installNote: "لجوالات أندرويد. مجاني كل يوم، وفيه إعلانات.",
    example: {
      label: "مثال",
      time: "٠:٢٢",
      text: "السلام عليكم، شلونك؟ إن شاء الله تكون بخير. بس حبيت أقولك إن الاجتماع بكرة صار الساعة عشر الصبح بدل تسعة، ولا تنسى تجيب معك الأوراق اللي اتفقنا عليها.",
    },
    stepsTitle: "كيف تحوّل الفويس إلى نص",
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
    free: ["٥ فويسات في اليوم، كل واحد لين ٣ دقايق", "تشاهد إعلان وتاخذ ٥ زيادة، مرتين في اليوم", "النسخة المجانية فيها إعلانات"],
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
      "الصوت ينرسل عبر الإنترنت عشان يتحول لنص، وخادمنا ما يحفظ الصوت ولا النص.",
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
    ],
    languagesTitle: "الصفحة بلغات ثانية",
    madeBy: "من تطوير سعيد الدوسري",
  },

  de: {
    hreflang: "de",
    ogLocale: "de_DE",
    langName: "Deutsch",
    appName: "Sprachnachrichten in Text",
    title: "Sprachnachricht in Text umwandeln: App für Android",
    description:
      "Sprachnachrichten in Text umwandeln: aus deiner Chat-App teilen und einfach lesen. 5 Sprachnachrichten am Tag kostenlos, ohne Konto. Für Android.",
    h1: "Sprachnachrichten in Text umwandeln",
    lead: "Eine lange Sprachnachricht, und du sitzt im Meeting oder kannst gerade nicht zuhören? Teile sie mit dieser App und lies sie einfach. Der Text ist meist in Sekunden da.",
    install: "Bei Google Play laden",
    installNote: "Für Android. Jeden Tag kostenlos nutzbar, mit Werbung.",
    example: {
      label: "Beispiel",
      time: "0:18",
      text: "Hey, ich bin gerade gelandet, der Flug hatte etwas Verspätung. Kannst du mich gegen acht am Ausgang B abholen? Sonst nehme ich einfach ein Taxi. Ach ja, am Freitag essen wir alle bei Mama.",
    },
    stepsTitle: "So wird aus der Sprachnachricht Text",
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
      "Das Audio wird über das Internet gesendet, um es in Text umzuwandeln. Unser Server behält weder Audio noch Text.",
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
    ],
    languagesTitle: "Diese Seite in anderen Sprachen",
    madeBy: "Entwickelt von Saeed Aldosary",
  },

  fr: {
    hreflang: "fr",
    ogLocale: "fr_FR",
    langName: "Français",
    appName: "Transcrire un vocal en texte",
    title: "Transcrire un message vocal en texte : appli Android",
    description:
      "Transcrivez un message vocal en texte sur Android : partagez-le depuis votre messagerie et lisez-le. 5 vocaux gratuits par jour, sans compte.",
    h1: "Transcrivez vos messages vocaux en texte",
    lead: "Un long message vocal en pleine réunion, ou là où vous ne pouvez pas l’écouter ? Partagez-le avec cette appli et lisez-le. Le texte s’affiche en général en quelques secondes.",
    install: "Télécharger sur Google Play",
    installNote: "Pour Android. Utilisable gratuitement chaque jour, avec des publicités.",
    example: {
      label: "Exemple",
      time: "0:18",
      text: "Coucou, je viens d’atterrir, le vol a eu un peu de retard. Tu peux passer me prendre vers 20 h, sortie B ? Sinon, pas de souci, je prends un taxi. Ah, et vendredi, on dîne tous chez maman.",
    },
    stepsTitle: "Comment transcrire un message vocal",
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
      "L’audio est envoyé par Internet pour être transformé en texte. Notre serveur ne garde ni l’audio ni le texte.",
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
    ],
    languagesTitle: "Cette page dans d’autres langues",
    madeBy: "Créée par Saeed Aldosary",
  },

  es: {
    hreflang: "es",
    ogLocale: "es_419",
    langName: "Español",
    appName: "Transcribir audios a texto",
    title: "Transcribir audios a texto: app Android para notas de voz",
    description:
      "Pasa notas de voz a texto en Android: comparte el audio desde tu app de chat y léelo. 5 notas de voz gratis al día, sin cuenta ni registro.",
    h1: "Transcribe tus audios a texto",
    lead: "¿Te llegó una nota de voz larga en plena reunión o en un lugar donde no puedes escuchar? Compártela con esta app y léela. El texto suele aparecer en segundos.",
    install: "Descargar en Google Play",
    installNote: "Para Android. Gratis todos los días, con anuncios.",
    example: {
      label: "Ejemplo",
      time: "0:18",
      text: "¡Hola! Acabo de aterrizar, el vuelo se retrasó un poco. ¿Puedes pasar por mí como a las ocho, en la salida B? Si no puedes, no te preocupes, tomo un taxi. Ah, y el viernes cenamos todos en casa de mamá.",
    },
    stepsTitle: "Cómo pasar una nota de voz a texto",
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
      "El audio se envía por internet para convertirlo en texto. Nuestro servidor no guarda el audio ni el texto.",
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
    ],
    languagesTitle: "Esta página en otros idiomas",
    madeBy: "Creada por Saeed Aldosary",
  },

  "pt-br": {
    hreflang: "pt-BR",
    ogLocale: "pt_BR",
    langName: "Português (Brasil)",
    appName: "Transcrever áudio em texto",
    title: "Transcrever áudio em texto: app para Android",
    description:
      "Transforme áudios em texto no Android: compartilhe o áudio do seu app de mensagens e leia. 5 áudios grátis por dia, sem conta e sem cadastro.",
    h1: "Transcreva seus áudios em texto",
    lead: "Chegou um áudio longo no meio da reunião, ou em um lugar onde você não pode ouvir? Compartilhe com este app e leia. O texto costuma aparecer em segundos.",
    install: "Baixar no Google Play",
    installNote: "Para Android. Grátis todos os dias, com anúncios.",
    example: {
      label: "Exemplo",
      time: "0:18",
      text: "Oi! Acabei de pousar, o voo atrasou um pouco. Você consegue me buscar umas oito horas, na saída B? Se não der, sem problema, eu pego um táxi. Ah, e sexta o jantar é na casa da mamãe.",
    },
    stepsTitle: "Como transformar um áudio em texto",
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
      "O áudio é enviado pela internet para virar texto. Nosso servidor não guarda o áudio nem o texto.",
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
    ],
    languagesTitle: "Esta página em outros idiomas",
    madeBy: "Criado por Saeed Aldosary",
  },

  it: {
    hreflang: "it",
    ogLocale: "it_IT",
    langName: "Italiano",
    appName: "Trascrivi vocali in testo",
    title: "Trascrivere messaggi vocali in testo: app per Android",
    description:
      "Trasforma i messaggi vocali in testo su Android: condividi il vocale dalla tua app di chat e leggilo. 5 vocali gratis al giorno, senza account.",
    h1: "Trascrivi i messaggi vocali in testo",
    lead: "Un messaggio vocale lungo mentre sei in riunione, o in un posto dove non puoi ascoltarlo? Condividilo con questa app e leggilo. Di solito il testo appare in pochi secondi.",
    install: "Scarica da Google Play",
    installNote: "Per Android. Gratis ogni giorno, con pubblicità.",
    example: {
      label: "Esempio",
      time: "0:18",
      text: "Ciao! Sono appena atterrata, il volo era un po’ in ritardo. Riesci a venirmi a prendere verso le otto, all’uscita B? Se non puoi, tranquillo, prendo un taxi. Ah, venerdì si cena tutti da mamma.",
    },
    stepsTitle: "Come trascrivere un messaggio vocale",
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
      "L’audio viene inviato via Internet per diventare testo. Il nostro server non conserva né l’audio né il testo.",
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
    ],
    languagesTitle: "Questa pagina in altre lingue",
    madeBy: "Creata da Saeed Aldosary",
  },

  tr: {
    hreflang: "tr",
    ogLocale: "tr_TR",
    langName: "Türkçe",
    appName: "Sesli Mesajı Yazıya Çevir",
    title: "Sesli Mesajı Yazıya Çevirme: Android Uygulaması",
    description:
      "Sesli mesajları Android’de yazıya çevirin: sohbet uygulamanızdan paylaşın ve okuyun. Günde 5 sesli mesaj ücretsiz, hesap gerekmez.",
    h1: "Sesli mesajları yazıya çevirin",
    lead: "Toplantıdayken ya da ses açamadığınız bir yerdeyken uzun bir sesli mesaj mı geldi? Bu uygulamayla paylaşın ve okuyun. Metin genellikle saniyeler içinde hazır olur.",
    install: "Google Play’den indirin",
    installNote: "Android için. Her gün ücretsiz kullanılabilir, reklam içerir.",
    example: {
      label: "Örnek",
      time: "0:18",
      text: "Selam, şimdi indim, uçak biraz gecikti. Beni sekiz gibi B çıkışından alabilir misin? Müsait değilsen sorun değil, taksiye binerim. Bu arada cuma akşamı yemek annemde, unutma.",
    },
    stepsTitle: "Sesli mesaj nasıl yazıya çevrilir?",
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
      "Ses, yazıya dökülmek üzere internet üzerinden gönderilir. Sunucumuz ne sesi ne de metni saklar.",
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
    ],
    languagesTitle: "Bu sayfa diğer dillerde",
    madeBy: "Geliştiren: Saeed Aldosary",
  },

  ja: {
    hreflang: "ja",
    ogLocale: "ja_JP",
    langName: "日本語",
    appName: "音声文字起こし：ボイスメッセージをテキストに",
    title: "ボイスメッセージを文字起こしするAndroidアプリ",
    description:
      "ボイスメッセージをテキストに変換するAndroidアプリ。チャットアプリから共有するだけで、音声を文字で読めます。1日5件まで無料、アカウント登録は不要です。",
    h1: "ボイスメッセージを文字起こし",
    lead: "会議中や、音を出せない場所で長いボイスメッセージが届いたら、このアプリに共有して文字で読めます。テキストはたいてい数秒で表示されます。",
    install: "Google Playで入手",
    installNote: "Android用。毎日無料で使えます（広告あり）。",
    example: {
      label: "例",
      time: "0:18",
      text: "お疲れさま。いま空港に着いたよ。飛行機が少し遅れちゃって。8時ごろB出口まで迎えに来てもらえる？難しかったらタクシーで帰るから大丈夫。あ、金曜の夜ごはんはお母さんの家ね。",
    },
    stepsTitle: "ボイスメッセージを文字にする方法",
    steps: [
      "チャットアプリでボイスメッセージを長押し",
      "「共有」をタップ",
      "「音声文字起こし」を選ぶと、テキストが表示されます",
    ],
    stepsMore: "スマホ内の音声ファイルを選んだり、アプリで録音したりすることもできます。",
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
    free: ["1日5件まで、1件3分以内", "広告を見ると5件追加（1日2回まで）", "無料版には広告が表示されます"],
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
      "音声はテキストにするためにインターネットで送信されます。サーバーは音声もテキストも保管しません。",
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
    ],
    languagesTitle: "ほかの言語で見る",
    madeBy: "開発者：Saeed Aldosary",
  },

  ko: {
    hreflang: "ko",
    ogLocale: "ko_KR",
    langName: "한국어",
    appName: "음성 텍스트 변환: 음성 메시지 받아쓰기",
    title: "음성 메시지 텍스트 변환 앱 (안드로이드)",
    description:
      "음성 메시지를 텍스트로 변환하는 안드로이드 앱이에요. 채팅 앱에서 공유하고 글로 읽으세요. 하루 5개까지 무료, 계정도 가입도 필요 없어요.",
    h1: "음성 메시지를 텍스트로 변환하세요",
    lead: "회의 중이거나 소리를 들을 수 없는 곳에서 긴 음성 메시지를 받았나요? 이 앱으로 공유하고 글로 읽으세요. 텍스트는 보통 몇 초 안에 나와요.",
    install: "Google Play에서 받기",
    installNote: "안드로이드용. 매일 무료로 쓸 수 있고, 광고가 있어요.",
    example: {
      label: "예시",
      time: "0:18",
      text: "나 방금 도착했어. 비행기가 조금 늦었네. 8시쯤 B 출구로 데리러 와 줄 수 있어? 바쁘면 괜찮아, 택시 타고 갈게. 아, 그리고 금요일 저녁은 엄마 집에서 먹기로 했어.",
    },
    stepsTitle: "음성 메시지를 텍스트로 바꾸는 방법",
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
    free: ["하루 음성 메시지 5개, 각 3분까지", "광고를 보면 5개 더, 하루 두 번까지", "무료 앱에는 광고가 표시돼요"],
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
      "음성은 텍스트로 변환하기 위해 인터넷으로 전송돼요. 서버는 음성도 텍스트도 보관하지 않아요.",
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
    ],
    languagesTitle: "다른 언어로 보기",
    madeBy: "만든 사람: Saeed Aldosary",
  },
} satisfies Record<string, VoicePage>;

export type VoiceLang = keyof typeof voicePages;
export const voiceLangs = Object.keys(voicePages) as VoiceLang[];

/** Google Play in the page's language. The referrer shows in Play Console which page brought the install. */
export const playUrl = (lang: VoiceLang) => {
  const { hreflang } = voicePages[lang];
  return `https://play.google.com/store/apps/details?id=com.saldosary.nassuh&hl=${hreflang}&referrer=utm_source%3Dsite%26utm_medium%3Dpage%26utm_campaign%3D${hreflang}`;
};
