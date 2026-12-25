// Texts of the Quran revision app's pages (/quran-revision/<lang>/), one per app language.
// Facts come only from the app itself: murajaah-app, src/lib/review.ts (when a page comes back), src/lib/i18n*.ts (its words)
// and store/listing-languages.md. The names of the ratings must stay the ones the app shows.
// The French text has no-break spaces before ? ! : » and after «: keep them.
// Rules: the English page never shows the Arabic name of the app; no user numbers, ratings, "best", promises of reward,
// religious rulings, and no verses or hadith.

export type QuranPage = {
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
  /** The page card of the app. Ratings and results in the order weak, okay, strong. */
  demo: {
    ask: string;
    page: string;
    place: string;
    ratings: [string, string, string];
    results: [string, string, string];
    caption: string;
  };
  routineTitle: string;
  routine: [string, string, string, string];
  routineMore: string;
  setupAlt: string;
  /** The part each page has for itself: another question in every language. */
  guideTitle: string;
  guide: string;
  guideTable?: { head: string[]; rows: string[][] };
  guideList?: string[];
  guideMore: string;
  progressAlt: string;
  givesTitle: string;
  gives: string[];
  knowTitle: string;
  know: string[];
  privacyLink: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
  languagesTitle: string;
  madeBy: string;
};

/** The key is the address: /quran-revision/<key>/ */
export const quranPages = {
  en: {
    hreflang: "en",
    ogLocale: "en_US",
    langName: "English",
    appName: "Quran Memorization & Revision",
    title: "How to Stop Forgetting the Quran You Memorized",
    description:
      "A simple daily revision routine for the Quran you know by heart, how many pages a day is enough, and a free Android app that picks each day’s pages.",
    h1: "How to stop forgetting the Quran you memorized",
    lead: "Revise a few pages every day, recite them from memory, and go back to the weak ones first. This app picks each day’s pages for you, so you never have to wonder where to start.",
    install: "Get it on Google Play",
    installNote: "Free for Android, with ads.",
    demo: {
      ask: "Recite a page from memory. How well did you know it?",
      page: "Page 562",
      place: "Al-Mulk, Juz 29",
      ratings: ["Weak", "Okay", "Strong"],
      results: [
        "Comes back tomorrow, and every day until you rate it higher.",
        "Comes back after 2 days, then 3, then 5, then 8, and so on.",
        "Comes back after 3 days, then 8, then 20, then 45 at most.",
      ],
      caption: "The next 35 days, if you give it the same rating each time",
    },
    routineTitle: "A revision routine for busy days",
    routine: [
      "Choose what you know by heart, by juz or by surah. Include the parts that feel shaky.",
      "Each day, open your own mushaf to the pages the app picked. Weak pages come first.",
      "Recite the page from memory, then look at it and check yourself.",
      "Rate it weak, okay or strong. Your rating decides when you see that page again.",
    ],
    routineMore:
      "Reading a page you half remember can feel like knowing it. Reciting first, then checking, shows you what has really stayed. That is why the rating comes after you recite.",
    setupAlt: "Choosing memorized surahs in the app, by juz or by surah",
    guideTitle: "How many pages a day is enough?",
    guide:
      "Count the pages you know, then divide. One juz is about 20 pages. This is roughly how long it takes to go over everything once:",
    guideTable: {
      head: ["You know", "3 a day", "5 a day", "10 a day"],
      rows: [
        ["1 juz", "7 days", "4 days", "2 days"],
        ["5 juz", "34 days", "20 days", "10 days"],
        ["10 juz", "67 days", "40 days", "20 days"],
        ["All 604 pages", "202 days", "121 days", "61 days"],
      ],
    },
    guideMore:
      "Weak pages come up more often, so take these numbers as a guide. Pick a number you can keep on your busiest day, not your best one. In the app you can set 1 to 40 pages and change it at any time.",
    progressAlt: "The progress screen: pages memorized, day streak, memorization strength and the last 14 days",
    givesTitle: "What the app gives you",
    gives: [
      "A daily goal you set yourself, from 1 to 40 pages",
      "One reminder a day, at the time you choose",
      "Your progress: memorization strength, days in a row and the last 14 days",
      "A list of the pages that need attention",
    ],
    knowTitle: "Good to know before you install",
    know: [
      "Page numbers follow the 604-page Madani mushaf. Other mushafs may number pages differently.",
      "There is no Quran text or audio in the app. You read from your own mushaf.",
      "Revision works without internet and without an account. What you memorized and how you rated it is saved on your phone.",
      "The app shows Google ads: a small banner on some screens, and sometimes a full-screen ad after you finish a revision.",
    ],
    privacyLink: "Read the privacy policy",
    faqTitle: "Questions and answers",
    faq: [
      {
        q: "What happens if I miss a few days?",
        a: "The pages wait for you. When you come back you still get only your daily number, weakest pages first, so a break does not turn into a pile.",
      },
      {
        q: "I only know a few short surahs. Is it still useful?",
        a: "Yes. Choose them by surah and set a small goal, even one page a day.",
      },
      {
        q: "What about new pages I memorize later?",
        a: "Add them whenever you like. The app spreads new pages over the coming days, so a whole juz does not land on one day.",
      },
      {
        q: "Does the app listen to my recitation?",
        a: "No. You judge each page yourself. For mistakes you may not notice, recite to a teacher or to someone who knows the page.",
      },
    ],
    languagesTitle: "This page in other languages",
    madeBy: "Made by Saeed Aldosary",
  },

  ar: {
    hreflang: "ar",
    ogLocale: "ar_SA",
    langName: "العربية",
    appName: "مراجعة القرآن: تثبيت الحفظ",
    title: "كيف تثبّت حفظ القرآن؟ جدول مراجعة يومي بسيط",
    description:
      "حفظك يتفلّت منك؟ طريقة سهلة لمراجعة القرآن كل يوم، وجدول يوضّح لك كم صفحة تراجع حسب حفظك، وتطبيق أندرويد مجاني يختار لك صفحات اليوم.",
    h1: "كيف تثبّت حفظك وما يتفلّت منك؟",
    lead: "راجع صفحات قليلة كل يوم، اقرأها غيبًا، وابدأ بالضعيفة. والتطبيق يختار لك صفحات اليوم، فما تحتار من وين تبدأ.",
    install: "حمّله من Google Play",
    installNote: "مجاني لجوالات أندرويد، وفيه إعلانات.",
    demo: {
      ask: "اقرأ الصفحة غيبًا. كيف كان حفظك لها؟",
      page: "صفحة ٥٦٢",
      place: "الملك، الجزء ٢٩",
      ratings: ["ضعيف", "متوسط", "متقن"],
      results: [
        "ترجع لك بكرة، وكل يوم لين يتحسّن تقييمك لها.",
        "ترجع لك بعد يومين، ثم ٣ أيام، ثم ٥، ثم ٨، وهكذا.",
        "ترجع لك بعد ٣ أيام، ثم ٨، ثم ٢٠، ثم ٤٥ يومًا بالكثير.",
      ],
      caption: "الأيام الـ٣٥ الجاية، لو أعطيتها نفس التقييم كل مرة",
    },
    routineTitle: "طريقة المراجعة خطوة بخطوة",
    routine: [
      "حدّد وش تحفظ، بالأجزاء أو بالسور. وحط معها السور اللي حفظك لها مو ثابت.",
      "كل يوم افتح مصحفك على الصفحات اللي اختارها لك التطبيق. الضعيفة تجيك أول.",
      "اقرأ الصفحة غيبًا، وبعدها طالع المصحف وتأكد من نفسك.",
      "قيّم حفظك: ضعيف أو متوسط أو متقن. وعلى تقييمك يتحدد متى ترجع لك الصفحة.",
    ],
    routineMore:
      "إذا قرأت من المصحف على طول، تحس إنك حافظ. جرّب تقرأ غيبًا أول ثم تأكد، وبيبان لك وش الثابت ووش اللي يبي له مراجعة.",
    setupAlt: "شاشة اختيار ما تحفظه في التطبيق، بالأجزاء أو بالسور",
    guideTitle: "جدول المراجعة: كم صفحة في اليوم؟",
    guide: "الجزء تقريبًا ٢٠ صفحة. شف كم تحفظ، واختر وردك، وهذي تقريبًا المدة اللي تمر فيها على حفظك كله مرة:",
    guideTable: {
      head: ["حفظك", "٥ صفحات", "١٠ صفحات", "٢٠ صفحة"],
      rows: [
        ["٥ أجزاء", "٢٠ يومًا", "١٠ أيام", "٥ أيام"],
        ["١٠ أجزاء", "٤٠ يومًا", "٢٠ يومًا", "١٠ أيام"],
        ["٢٠ جزءًا", "٨٠ يومًا", "٤٠ يومًا", "٢٠ يومًا"],
        ["المصحف كامل", "١٢١ يومًا", "٦١ يومًا", "٣١ يومًا"],
      ],
    },
    guideMore:
      "المدة تقريبية، لأن الصفحات الضعيفة ترجع لك أكثر من غيرها. واختر ورد تقدر عليه حتى في يومك الزحمة. في التطبيق تحدده من صفحة إلى ٤٠ صفحة، وتغيّره متى ما بغيت.",
    progressAlt: "شاشة التقدم: عدد الصفحات المحفوظة والأيام المتتالية وقوة الحفظ وآخر ١٤ يومًا",
    givesTitle: "وش تلقى في التطبيق",
    gives: [
      "ورد يومي تحدد عدد صفحاته بنفسك",
      "تذكير واحد في اليوم، في الوقت اللي تختاره",
      "تقدّمك قدامك: قوة حفظك وأيامك المتتالية وآخر ١٤ يومًا",
      "قائمة بالصفحات اللي تحتاج عناية",
    ],
    knowTitle: "أشياء تعرفها قبل ما تحمّله",
    know: [
      "أرقام الصفحات حسب مصحف المدينة النبوية (٦٠٤ صفحات)، وممكن تختلف في غيره.",
      "ما فيه نص القرآن ولا صوتيات. تراجع من مصحفك أنت.",
      "تراجع بدون إنترنت وبدون حساب، وسجل حفظك ومراجعاتك محفوظ في جوالك.",
      "فيه إعلانات من Google: شريط صغير في بعض الشاشات، وأحيانًا إعلان بملء الشاشة بعد ما تخلّص المراجعة.",
    ],
    privacyLink: "اقرأ سياسة الخصوصية",
    faqTitle: "أسئلة وأجوبة",
    faq: [
      {
        q: "انقطعت كم يوم، تتراكم عليّ الصفحات؟",
        a: "لا. ترجع وتلقى نفس عدد صفحات وردك، والضعيفة أول. والباقي ينتظرك للأيام اللي بعدها.",
      },
      {
        q: "كيف أراجع القديم وأنا أحفظ جديد؟",
        a: "أضف الجديد في التطبيق أول ما تحفظه. يوزّعه لك على الأيام الجاية، فما تجيك صفحات جزء كامل في يوم واحد.",
      },
      { q: "ينفع لي وأنا ما أحفظ إلا جزء عم؟", a: "إيه. اختر الجزء ٣٠ أو السور اللي تحفظها منه، وابدأ بصفحة أو صفحتين في اليوم." },
      {
        q: "التطبيق يسمع تلاوتي ويصحّح لي؟",
        a: "لا، أنت اللي تقيّم نفسك. والأخطاء اللي ما تنتبه لها، سمّع الصفحة على معلّم أو شخص يحفظها.",
      },
    ],
    languagesTitle: "الصفحة بلغات ثانية",
    madeBy: "من تطوير سعيد الدوسري",
  },

  id: {
    hreflang: "id",
    ogLocale: "id_ID",
    langName: "Bahasa Indonesia",
    appName: "Murajaah: Hafalan Al-Qur'an",
    title: "Cara Menjaga Hafalan Al-Qur’an agar Tidak Mudah Lupa",
    description:
      "Cara murajaah harian yang sederhana, contoh jadwal murajaah juz 30, dan aplikasi Android gratis yang memilihkan halaman untuk Anda setiap hari.",
    h1: "Cara menjaga hafalan Al-Qur’an agar tidak mudah lupa",
    lead: "Murajaah beberapa halaman setiap hari, baca dari hafalan, dan dahulukan yang lemah. Aplikasi ini memilihkan halamannya, jadi Anda tidak perlu bingung mulai dari mana.",
    install: "Dapatkan di Google Play",
    installNote: "Gratis untuk Android, dengan iklan.",
    demo: {
      ask: "Baca satu halaman dari hafalan. Seberapa lancar?",
      page: "Halaman 562",
      place: "Al-Mulk, Juz 29",
      ratings: ["Lemah", "Cukup", "Lancar"],
      results: [
        "Muncul lagi besok, dan setiap hari sampai nilainya naik.",
        "Muncul lagi setelah 2 hari, lalu 3, lalu 5, lalu 8, dan seterusnya.",
        "Muncul lagi setelah 3 hari, lalu 8, lalu 20, lalu paling lama 45.",
      ],
      caption: "35 hari ke depan, jika nilainya selalu sama",
    },
    routineTitle: "Cara murajaah harian, langkah demi langkah",
    routine: [
      "Pilih yang sudah Anda hafal, per juz atau per surah. Masukkan juga yang belum lancar.",
      "Setiap hari, buka mushaf Anda pada halaman yang dipilihkan aplikasi. Yang lemah didahulukan.",
      "Baca halaman itu dari hafalan, lalu lihat mushaf untuk memeriksanya.",
      "Beri nilai: lemah, cukup, atau lancar. Nilai ini menentukan kapan halaman itu muncul lagi.",
    ],
    routineMore:
      "Membaca sambil melihat mushaf sering membuat kita merasa sudah hafal. Kalau dibaca dari hafalan dulu, baru diperiksa, bagian yang mulai hilang langsung kelihatan.",
    setupAlt: "Memilih surah yang sudah dihafal di aplikasi, per juz atau per surah",
    guideTitle: "Contoh jadwal murajaah juz 30",
    guide:
      "Di mushaf Madinah, juz 30 ada di halaman 582 sampai 604, jadi 23 halaman. Kira-kira selama ini waktu untuk murajaah semuanya satu kali:",
    guideTable: {
      head: ["Hafalan", "2 halaman per hari", "3 halaman per hari", "5 halaman per hari"],
      rows: [
        ["Juz 30", "12 hari", "8 hari", "5 hari"],
        ["Juz 29 dan 30", "22 hari", "15 hari", "9 hari"],
        ["5 juz", "50 hari", "34 hari", "20 hari"],
      ],
    },
    guideMore:
      "Ini perkiraan, karena halaman yang lemah muncul lebih sering. Pilih target yang sanggup Anda jalani di hari paling sibuk. Di aplikasi, targetnya bisa 1 sampai 40 halaman dan bisa diubah kapan saja.",
    progressAlt: "Layar kemajuan: halaman yang dihafal, hari berturut-turut, kekuatan hafalan, dan 14 hari terakhir",
    givesTitle: "Yang Anda dapatkan di aplikasi",
    gives: [
      "Target harian yang Anda tentukan sendiri, dari 1 sampai 40 halaman",
      "Satu pengingat setiap hari, pada waktu yang Anda pilih",
      "Kemajuan: kekuatan hafalan, hari berturut-turut, dan 14 hari terakhir",
      "Daftar halaman yang perlu perhatian",
    ],
    knowTitle: "Yang perlu diketahui sebelum memasang",
    know: [
      "Nomor halaman mengikuti mushaf Madinah 604 halaman. Di mushaf lain, nomor halaman bisa berbeda.",
      "Aplikasi ini tidak berisi teks atau audio Al-Qur’an. Anda membaca dari mushaf Anda sendiri.",
      "Murajaah bisa dilakukan tanpa internet dan tanpa akun. Catatan hafalan dan murajaah Anda disimpan di ponsel Anda.",
      "Ada iklan dari Google: banner kecil di beberapa layar, dan kadang iklan layar penuh setelah murajaah selesai.",
    ],
    privacyLink: "Baca kebijakan privasi (bahasa Inggris)",
    faqTitle: "Tanya jawab",
    faq: [
      {
        q: "Kalau beberapa hari tidak murajaah, apakah halamannya menumpuk?",
        a: "Tidak. Saat Anda kembali, jumlahnya tetap sesuai target harian, mulai dari yang lemah. Sisanya menunggu hari berikutnya.",
      },
      {
        q: "Bagaimana dengan hafalan baru?",
        a: "Tambahkan kapan saja. Halaman baru dibagi ke hari-hari berikutnya, jadi satu juz tidak muncul sekaligus dalam satu hari.",
      },
      {
        q: "Apakah aplikasi ini bisa menyimak bacaan saya?",
        a: "Tidak. Anda menilai sendiri setiap halaman. Untuk kesalahan yang tidak Anda sadari, setorkan bacaan kepada guru atau teman yang hafal.",
      },
    ],
    languagesTitle: "Halaman ini dalam bahasa lain",
    madeBy: "Dibuat oleh Saeed Aldosary",
  },

  ms: {
    hreflang: "ms",
    ogLocale: "ms_MY",
    langName: "Bahasa Melayu",
    appName: "Murajaah: Hafazan al-Quran",
    title: "Cara Kekalkan Hafazan al-Quran dengan Murajaah Harian",
    description:
      "Cara murajaah harian supaya hafazan lama tidak hilang ketika menambah yang baharu, dan aplikasi Android percuma yang memilih muka surat untuk anda.",
    h1: "Cara kekalkan hafazan al-Quran supaya tidak mudah lupa",
    lead: "Murajaah beberapa muka surat setiap hari, baca tanpa melihat mushaf, dan dahulukan yang lemah. Aplikasi ini memilih muka suratnya, jadi anda tidak perlu fikir hendak mula dari mana.",
    install: "Dapatkan di Google Play",
    installNote: "Percuma untuk Android, dengan iklan.",
    demo: {
      ask: "Baca satu muka surat secara hafazan. Bagaimana?",
      page: "Muka surat 562",
      place: "Al-Mulk, Juzuk 29",
      ratings: ["Lemah", "Sederhana", "Lancar"],
      results: [
        "Muncul semula esok, dan setiap hari sehingga nilainya naik.",
        "Muncul semula selepas 2 hari, kemudian 3, 5, 8 dan seterusnya.",
        "Muncul semula selepas 3 hari, kemudian 8, 20 dan paling lama 45.",
      ],
      caption: "35 hari akan datang, jika nilainya sentiasa sama",
    },
    routineTitle: "Rutin murajaah yang mudah diikuti",
    routine: [
      "Pilih bahagian yang telah anda hafaz, ikut juzuk atau ikut surah. Masukkan juga yang belum lancar.",
      "Setiap hari, buka mushaf anda pada muka surat yang dipilih aplikasi. Yang lemah didahulukan.",
      "Baca muka surat itu secara hafazan, kemudian semak dengan mushaf.",
      "Nilaikan: lemah, sederhana atau lancar. Nilai ini menentukan bila muka surat itu muncul semula.",
    ],
    routineMore:
      "Apabila membaca sambil melihat mushaf, kita mudah rasa sudah ingat. Cuba baca tanpa melihat dahulu, kemudian semak. Barulah jelas bahagian mana yang perlu diulang.",
    setupAlt: "Memilih surah yang telah dihafaz dalam aplikasi, ikut juzuk atau ikut surah",
    guideTitle: "Menambah hafazan baharu tanpa meninggalkan yang lama",
    guide:
      "Satu juzuk lebih kurang 20 muka surat. Apabila anda menambah juzuk baharu, aplikasi membahagikannya mengikut sasaran harian anda, selepas muka surat lama yang sedang menunggu giliran.",
    guideTable: {
      head: ["Sasaran sehari", "Pusingan pertama juzuk baharu"],
      rows: [
        ["2 muka surat", "kira-kira 10 hari"],
        ["4 muka surat", "kira-kira 5 hari"],
        ["10 muka surat", "kira-kira 2 hari"],
      ],
    },
    guideMore:
      "Jika ada muka surat lama yang menunggu, tempohnya menjadi lebih panjang. Jika terasa berat, kurangkan sasaran dahulu dan tambah semula kemudian. Sasaran boleh ditetapkan dari 1 hingga 40 muka surat.",
    progressAlt: "Skrin kemajuan: muka surat yang dihafaz, hari berturut-turut, kekuatan hafazan dan 14 hari terakhir",
    givesTitle: "Apa yang ada dalam aplikasi",
    gives: [
      "Sasaran harian yang anda tetapkan sendiri",
      "Satu peringatan setiap hari, pada waktu pilihan anda",
      "Kemajuan: kekuatan hafazan, hari berturut-turut dan 14 hari terakhir",
      "Senarai muka surat yang perlu perhatian",
    ],
    knowTitle: "Perlu diketahui sebelum memasang",
    know: [
      "Nombor muka surat mengikut mushaf Madinah 604 muka surat. Dalam mushaf lain, nombor muka surat mungkin berbeza.",
      "Aplikasi ini tidak mengandungi teks atau audio al-Quran. Anda membaca daripada mushaf anda sendiri.",
      "Murajaah boleh dibuat tanpa internet dan tanpa akaun. Rekod hafazan dan murajaah anda disimpan dalam telefon anda.",
      "Ada iklan daripada Google: sepanduk kecil pada beberapa skrin, dan kadangkala iklan skrin penuh selepas murajaah selesai.",
    ],
    privacyLink: "Baca dasar privasi (bahasa Inggeris)",
    faqTitle: "Soalan dan jawapan",
    faq: [
      {
        q: "Bagaimana jika saya tertinggal beberapa hari?",
        a: "Muka surat tidak bertimbun. Apabila anda kembali, jumlahnya masih mengikut sasaran harian, bermula dengan yang lemah.",
      },
      {
        q: "Berapa muka surat sehari yang sesuai?",
        a: "Pilih jumlah yang anda mampu buat pada hari yang sibuk. Selepas anda memilih hafazan, aplikasi menunjukkan anggaran berapa hari untuk mengulang semuanya.",
      },
      {
        q: "Adakah aplikasi ini mendengar bacaan saya?",
        a: "Tidak. Anda menilai sendiri setiap muka surat. Untuk kesilapan yang anda tidak perasan, perdengarkan bacaan kepada guru atau rakan yang menghafaznya.",
      },
    ],
    languagesTitle: "Halaman ini dalam bahasa lain",
    madeBy: "Dibangunkan oleh Saeed Aldosary",
  },

  tr: {
    hreflang: "tr",
    ogLocale: "tr_TR",
    langName: "Türkçe",
    appName: "Hafızlık: Kur'an Ezber Tekrarı",
    title: "Kur’an Ezberi Nasıl Korunur? Günlük Tekrar Programı",
    description:
      "Ezberlediğiniz sayfaları unutmamak için sade bir günlük tekrar düzeni, 604 sayfa için tekrar tablosu ve günün sayfalarını seçen ücretsiz Android uygulaması.",
    h1: "Kur’an ezberinizi unutmamak için nasıl tekrar etmelisiniz?",
    lead: "Her gün birkaç sayfayı ezberden okuyun ve zayıf olanlardan başlayın. Bu uygulama günün sayfalarını sizin için seçer, nereden başlayacağınızı düşünmezsiniz.",
    install: "Google Play’den indirin",
    installNote: "Android için ücretsiz, reklam içerir.",
    demo: {
      ask: "Bir sayfayı ezberden okuyun. Nasıldı?",
      page: "Sayfa 562",
      place: "Mülk, 29. cüz",
      ratings: ["Zayıf", "Orta", "Sağlam"],
      results: [
        "Yarın yeniden gelir, daha iyi değerlendirene kadar her gün gelir.",
        "2 gün sonra yeniden gelir, sonra 3, 5, 8 gün diye devam eder.",
        "3 gün sonra yeniden gelir, sonra 8, 20 ve en fazla 45 gün sonra.",
      ],
      caption: "Hep aynı değerlendirmeyi verirseniz önümüzdeki 35 gün",
    },
    routineTitle: "Günlük tekrar düzeni",
    routine: [
      "Ezberlediğiniz yerleri cüze veya sureye göre seçin. Tam oturmamış yerleri de ekleyin.",
      "Her gün mushafınızda uygulamanın seçtiği sayfaları açın. Önce zayıf sayfalar gelir.",
      "Sayfayı ezberden okuyun, sonra mushafa bakıp kontrol edin.",
      "Zayıf, orta veya sağlam olarak değerlendirin. Sayfanın ne zaman yeniden geleceğini bu belirler.",
    ],
    routineMore:
      "Mushafa bakarak okurken her yeri biliyormuş gibi gelebilir. Önce ezberden okuyup sonra kontrol edince hangi yerlerin zayıfladığını açıkça görürsünüz.",
    setupAlt: "Uygulamada ezberlenen sureleri cüze veya sureye göre seçme ekranı",
    guideTitle: "Hafızlar için: 604 sayfa kaç günde tekrar edilir?",
    guide: "Bir cüz yaklaşık 20 sayfadır. Ezberin tamamını bir kez dolaşmak yaklaşık şu kadar sürer:",
    guideTable: {
      head: ["Günlük tekrar", "10 cüz", "20 cüz", "Tamamı"],
      rows: [
        ["10 sayfa", "20 gün", "40 gün", "61 gün"],
        ["20 sayfa", "10 gün", "20 gün", "31 gün"],
        ["30 sayfa", "7 gün", "14 gün", "21 gün"],
        ["40 sayfa", "5 gün", "10 gün", "16 gün"],
      ],
    },
    guideMore:
      "Zayıf sayfalar daha sık geldiği için bu süreler yaklaşıktır. Ezberiniz daha azsa günde bir iki sayfayla da başlayabilirsiniz. Uygulamada hedef 1 ile 40 sayfa arasındadır ve istediğiniz zaman değişir.",
    progressAlt: "İlerleme ekranı: ezberlenen sayfalar, aralıksız gün sayısı, ezber sağlamlığı ve son 14 gün",
    givesTitle: "Uygulamada neler var",
    gives: [
      "Sayfa sayısını sizin belirlediğiniz günlük hedef",
      "Seçtiğiniz saatte günde tek bir hatırlatma",
      "İlerleme: ezber sağlamlığı, aralıksız gün sayısı ve son 14 gün",
      "Pekiştirilmesi gereken sayfaların listesi",
    ],
    knowTitle: "İndirmeden önce bilmenizde fayda var",
    know: [
      "Sayfa numaraları 604 sayfalık Medine mushafına göredir. Başka mushaflarda sayfa numaraları farklı olabilir.",
      "Uygulamada Kur’an metni veya ses kaydı yoktur. Kendi mushafınızdan okursunuz.",
      "Tekrar için internet ve hesap gerekmez. Ezber ve tekrar kayıtlarınız telefonunuzda saklanır.",
      "Google reklamları gösterilir: bazı ekranlarda küçük bir banner, bazen de tekrar bitince tam ekran reklam.",
    ],
    privacyLink: "Gizlilik politikasını okuyun (İngilizce)",
    faqTitle: "Sorular ve cevaplar",
    faq: [
      {
        q: "Birkaç gün ara verirsem sayfalar birikir mi?",
        a: "Hayır. Döndüğünüzde yine günlük hedefiniz kadar sayfa gelir, önce zayıf olanlar. Diğerleri sonraki günleri bekler.",
      },
      {
        q: "Hafız değilim, birkaç sure biliyorum. İşime yarar mı?",
        a: "Evet. Bildiğiniz sureleri tek tek seçin ve günde bir sayfayla başlayın.",
      },
      {
        q: "Uygulama okuyuşumu dinliyor mu?",
        a: "Hayır. Her sayfayı kendiniz değerlendirirsiniz. Fark etmediğiniz hatalar için sayfayı bir hocaya veya bilen birine dinletin.",
      },
    ],
    languagesTitle: "Bu sayfanın diğer dilleri",
    madeBy: "Geliştiren: Saeed Aldosary",
  },

  ur: {
    hreflang: "ur",
    ogLocale: "ur_PK",
    langName: "اردو",
    appName: "حفظ کی دہرائی: قرآنِ کریم",
    title: "قرآن کا حفظ کیسے پختہ رکھیں؟ روزانہ دہرائی کا طریقہ",
    description:
      "یاد کیا ہوا قرآن بھولنے سے بچانے کے لیے روزانہ دہرائی کا آسان طریقہ، اور ایک مفت اینڈرائیڈ ایپ جو ہر دن کے صفحات خود چنتی ہے۔",
    h1: "یاد کیا ہوا قرآن بھولنے سے کیسے بچائیں؟",
    lead: "روزانہ چند صفحات زبانی پڑھیں اور کمزور صفحات سے شروع کریں۔ یہ ایپ ہر دن کے صفحات خود چنتی ہے، اس لیے یہ سوچنا نہیں پڑتا کہ کہاں سے شروع کریں۔",
    install: "Google Play سے حاصل کریں",
    installNote: "اینڈرائیڈ کے لیے مفت، اشتہارات کے ساتھ۔",
    demo: {
      ask: "ایک صفحہ زبانی پڑھیں۔ کیسا یاد تھا؟",
      page: "صفحہ 562",
      place: "الملک، پارہ 29",
      ratings: ["کمزور", "درمیانہ", "پختہ"],
      results: [
        "کل دوبارہ آئے گا، اور بہتر ہونے تک ہر روز آئے گا۔",
        "2 دن بعد دوبارہ آئے گا، پھر 3، پھر 5، پھر 8 دن بعد، اور اسی طرح آگے۔",
        "3 دن بعد دوبارہ آئے گا، پھر 8، پھر 20، اور زیادہ سے زیادہ 45 دن بعد۔",
      ],
      caption: "اگلے 35 دن، اگر ہر بار یہی درجہ دیں",
    },
    routineTitle: "روزانہ دہرائی کا طریقہ",
    routine: [
      "جو حصہ آپ کو یاد ہے اسے پارہ وار یا سورت وار منتخب کریں۔ جو کچا ہے اسے بھی شامل کریں۔",
      "ہر روز اپنے مصحف میں وہ صفحات کھولیں جو ایپ نے چنے ہیں۔ کمزور صفحات پہلے آتے ہیں۔",
      "صفحہ زبانی پڑھیں، پھر مصحف دیکھ کر جانچ لیں۔",
      "بتائیں کہ کیسا یاد تھا: کمزور، درمیانہ یا پختہ۔ اسی سے طے ہوتا ہے کہ صفحہ دوبارہ کب آئے گا۔",
    ],
    routineMore:
      "دیکھ کر پڑھتے ہوئے لگتا ہے کہ سب یاد ہے۔ پہلے زبانی پڑھیں، پھر دیکھیں، تو صاف پتا چل جاتا ہے کہ کون سا حصہ کمزور ہو رہا ہے۔",
    setupAlt: "ایپ میں یاد کی ہوئی سورتیں منتخب کرنے کی اسکرین، پارہ وار یا سورت وار",
    guideTitle: "اگر آپ کے مصحف کے صفحہ نمبر مختلف ہوں",
    guide:
      "ایپ کے صفحہ نمبر 604 صفحات والے مدنی مصحف کے مطابق ہیں۔ پاکستان اور ہندوستان میں چھپے ہوئے کئی مصاحف میں صفحہ نمبر الگ ہوتے ہیں۔ ایسی صورت میں یہ باتیں کام آئیں گی:",
    guideList: [
      "ہر صفحے کے ساتھ سورت کا نام اور پارہ نمبر بھی لکھا ہوتا ہے، صرف نمبر پر انحصار نہ کریں۔",
      "دہرائی کے لیے 604 صفحات والا مدنی مصحف استعمال کریں تو ایپ کا ہر صفحہ آپ کے مصحف سے مل جائے گا۔",
      "اپنا حفظ صفحہ نمبر سے نہیں، پارے یا سورت سے منتخب کریں۔",
    ],
    guideMore:
      "اگر آپ نے کسی اور مصحف سے یاد کیا ہے تو مدنی مصحف میں صفحے کا آغاز اور اختتام مختلف لگ سکتا ہے۔ شروع میں روزانہ کا ہدف کم رکھیں۔ ہدف 1 سے 40 صفحات تک ہو سکتا ہے۔",
    progressAlt: "پیش رفت کی اسکرین: یاد کیے ہوئے صفحات، مسلسل دن، حفظ کی پختگی اور پچھلے 14 دن",
    givesTitle: "ایپ میں کیا ہے",
    gives: [
      "روزانہ کا ہدف جو آپ خود طے کرتے ہیں",
      "دن میں ایک یاد دہانی، آپ کے منتخب کردہ وقت پر",
      "پیش رفت: حفظ کی پختگی، مسلسل دن اور پچھلے 14 دن",
      "توجہ طلب صفحات کی فہرست",
    ],
    knowTitle: "انسٹال کرنے سے پہلے جان لیں",
    know: [
      "ایپ میں قرآنِ کریم کا متن یا آڈیو نہیں ہے۔ آپ اپنے مصحف سے پڑھتے ہیں۔",
      "دہرائی انٹرنیٹ اور اکاؤنٹ کے بغیر ہو سکتی ہے۔ آپ کے حفظ اور دہرائی کا ریکارڈ آپ کے فون میں محفوظ رہتا ہے۔",
      "ایپ میں Google کے اشتہارات ہیں: کچھ اسکرینوں پر چھوٹا بینر، اور کبھی کبھی دہرائی مکمل ہونے کے بعد پوری اسکرین کا اشتہار۔",
    ],
    privacyLink: "رازداری کی پالیسی پڑھیں (انگریزی میں)",
    faqTitle: "سوال اور جواب",
    faq: [
      {
        q: "روزانہ کتنے صفحات دہرانے چاہییں؟",
        a: "اتنے جتنے آپ مصروف دن میں بھی دہرا سکیں۔ ایک پارہ تقریباً 20 صفحات کا ہے، تو 5 پارے روزانہ 5 صفحات سے تقریباً 20 دن میں ایک بار مکمل ہوتے ہیں۔",
      },
      {
        q: "اگر چند دن چھوٹ جائیں تو؟",
        a: "صفحات کا ڈھیر نہیں لگتا۔ واپسی پر بھی روزانہ کے ہدف جتنے صفحات ہی آتے ہیں، کمزور صفحات پہلے۔",
      },
      {
        q: "کیا ایپ میری تلاوت سنتی ہے؟",
        a: "نہیں۔ ہر صفحے کے بارے میں آپ خود بتاتے ہیں۔ جو غلطیاں خود محسوس نہ ہوں، ان کے لیے کسی استاد یا حافظ کو سنائیں۔",
      },
    ],
    languagesTitle: "یہ صفحہ دوسری زبانوں میں",
    madeBy: "تیار کردہ: Saeed Aldosary",
  },

  fr: {
    hreflang: "fr",
    ogLocale: "fr_FR",
    langName: "Français",
    appName: "Murajaah : révision du Coran",
    title: "Comment ne pas oublier les sourates apprises par cœur",
    description:
      "Une méthode simple pour réviser le Coran chaque jour, même si vous ne connaissez que quelques sourates, et une application Android gratuite pour vous guider.",
    h1: "Comment ne pas oublier les sourates apprises par cœur ?",
    lead: "Révisez quelques pages par jour, récitez-les de mémoire et commencez par les plus fragiles. L’application choisit les pages du jour, vous n’avez plus à vous demander par où commencer.",
    install: "Télécharger sur Google Play",
    installNote: "Gratuit pour Android, avec publicités.",
    demo: {
      ask: "Récitez une page de mémoire, puis évaluez-la.",
      page: "Page 562",
      place: "Al-Mulk, Juz 29",
      ratings: ["Fragile", "Moyenne", "Solide"],
      results: [
        "Elle revient demain, puis chaque jour jusqu’à une meilleure note.",
        "Elle revient après 2 jours, puis 3, puis 5, puis 8, et ainsi de suite.",
        "Elle revient après 3 jours, puis 8, puis 20, puis 45 au maximum.",
      ],
      caption: "Les 35 prochains jours, si vous donnez toujours la même note",
    },
    routineTitle: "Une révision quotidienne en quatre étapes",
    routine: [
      "Choisissez ce que vous connaissez par cœur, par juz ou par sourate. Ajoutez aussi ce qui est encore hésitant.",
      "Chaque jour, ouvrez votre mushaf aux pages proposées. Les plus fragiles passent en premier.",
      "Récitez la page de mémoire, puis regardez-la pour vérifier.",
      "Évaluez-la : fragile, moyenne ou solide. C’est ce qui décide du jour où elle revient.",
    ],
    routineMore:
      "En lisant, on a vite l’impression de tout savoir. Réciter d’abord et vérifier ensuite montre tout de suite les passages qui s’effacent.",
    setupAlt: "Choix des sourates mémorisées dans l’application, par juz ou par sourate",
    guideTitle: "Vous ne connaissez que quelques sourates ?",
    guide:
      "Une ou deux pages par jour suffisent pour en faire le tour. Quelques repères, avec les pages du mushaf de Médine :",
    guideTable: {
      head: ["Partie", "Pages", "1 page par jour", "2 pages par jour"],
      rows: [
        ["Al-Mulk", "3", "3 jours", "2 jours"],
        ["Ya-Sin", "6", "6 jours", "3 jours"],
        ["Al-Kahf", "12", "12 jours", "6 jours"],
        ["Juz 30", "23", "23 jours", "12 jours"],
      ],
    },
    guideMore:
      "Si une sourate commence au milieu d’une page, l’application compte la page entière. Quand vous apprenez une nouvelle sourate, ajoutez-la : ses pages sont réparties sur les jours suivants. L’objectif va de 1 à 40 pages et se change à tout moment.",
    progressAlt: "L’écran des progrès : pages mémorisées, jours de suite, solidité de la mémorisation et 14 derniers jours",
    givesTitle: "Ce que l’application vous apporte",
    gives: [
      "Un objectif quotidien que vous fixez vous-même",
      "Un seul rappel par jour, à l’heure de votre choix",
      "Vos progrès : solidité de la mémorisation, jours de suite et 14 derniers jours",
      "La liste des pages à consolider",
    ],
    knowTitle: "Bon à savoir avant de l’installer",
    know: [
      "Les numéros de page suivent le mushaf de Médine de 604 pages. Ils peuvent être différents dans d’autres mushafs.",
      "L’application ne contient ni le texte ni l’audio du Coran. Vous lisez dans votre propre mushaf.",
      "La révision fonctionne sans internet et sans compte. Votre mémorisation et vos révisions sont enregistrées sur votre téléphone.",
      "Des publicités Google s’affichent : une petite bannière sur certains écrans et, parfois, une publicité plein écran une fois la révision terminée.",
    ],
    privacyLink: "Lire la politique de confidentialité (en anglais)",
    faqTitle: "Questions et réponses",
    faq: [
      {
        q: "Et si je saute quelques jours ?",
        a: "Les pages ne s’accumulent pas. À votre retour, vous retrouvez le même nombre de pages par jour, les plus fragiles d’abord.",
      },
      {
        q: "Mon mushaf n’a pas 604 pages, est-ce gênant ?",
        a: "Les numéros affichés ne correspondront pas toujours aux vôtres. Le nom de la sourate et le juz sont indiqués à côté de chaque page pour vous repérer.",
      },
      {
        q: "L’application écoute-t-elle ma récitation ?",
        a: "Non. Vous évaluez chaque page vous-même. Pour les erreurs que vous ne remarquez pas, récitez à un professeur ou à quelqu’un qui connaît la page.",
      },
    ],
    languagesTitle: "Cette page dans d’autres langues",
    madeBy: "Créée par Saeed Aldosary",
  },

  bn: {
    hreflang: "bn",
    ogLocale: "bn_BD",
    langName: "বাংলা",
    appName: "কুরআন হিফজ রিভিশন",
    title: "কুরআন মুখস্থ রাখার উপায়: প্রতিদিনের হিফজ রিভিশন",
    description:
      "মুখস্থ করা কুরআন ভুলে না যাওয়ার সহজ রুটিন, অনেক দিন পর রিভিশন আবার শুরু করার উপায়, আর একটি ফ্রি অ্যান্ড্রয়েড অ্যাপ যা প্রতিদিনের পৃষ্ঠা বেছে দেয়।",
    h1: "মুখস্থ করা কুরআন ভুলে না যাওয়ার উপায় কী?",
    lead: "প্রতিদিন কয়েক পৃষ্ঠা মুখস্থ পড়ুন, আর দুর্বল পৃষ্ঠা দিয়ে শুরু করুন। এই অ্যাপ প্রতিদিনের পৃষ্ঠা বেছে দেয়, তাই কোথা থেকে শুরু করবেন তা ভাবতে হয় না।",
    install: "Google Play থেকে নিন",
    installNote: "অ্যান্ড্রয়েডের জন্য ফ্রি, বিজ্ঞাপনসহ।",
    demo: {
      ask: "একটি পৃষ্ঠা মুখস্থ পড়ুন। কেমন মুখস্থ ছিল?",
      page: "পৃষ্ঠা ৫৬২",
      place: "আল-মুলক, পারা ২৯",
      ratings: ["দুর্বল", "মোটামুটি", "মজবুত"],
      results: [
        "আগামীকাল আবার আসবে, আর ভালো না হওয়া পর্যন্ত প্রতিদিন আসবে।",
        "২ দিন পর আবার আসবে, তারপর ৩, ৫, ৮ দিন পর, এভাবে চলবে।",
        "৩ দিন পর আবার আসবে, তারপর ৮, ২০ এবং সর্বোচ্চ ৪৫ দিন পর।",
      ],
      caption: "প্রতিবার একই মান দিলে সামনের ৩৫ দিন",
    },
    routineTitle: "প্রতিদিনের রিভিশনের রুটিন",
    routine: [
      "যতটুকু মুখস্থ আছে তা পারা বা সূরা অনুযায়ী বেছে নিন। যেটুকু কাঁচা, সেটুকুও রাখুন।",
      "প্রতিদিন নিজের মুসহাফে অ্যাপের বেছে দেওয়া পৃষ্ঠাগুলো খুলুন। দুর্বল পৃষ্ঠা আগে আসে।",
      "পৃষ্ঠাটি মুখস্থ পড়ুন, তারপর মুসহাফ দেখে মিলিয়ে নিন।",
      "কেমন মুখস্থ ছিল জানান: দুর্বল, মোটামুটি বা মজবুত। পৃষ্ঠাটি আবার কবে আসবে, তা এতেই ঠিক হয়।",
    ],
    routineMore:
      "দেখে পড়ার সময় মনে হয় সবই মুখস্থ আছে। আগে না দেখে পড়ুন, তারপর মিলিয়ে নিন। কোন অংশ দুর্বল হয়ে যাচ্ছে, তখন পরিষ্কার বোঝা যায়।",
    setupAlt: "অ্যাপে মুখস্থ সূরা বেছে নেওয়ার স্ক্রিন, পারা বা সূরা অনুযায়ী",
    guideTitle: "অনেক দিন রিভিশন হয়নি? আবার শুরু করুন এভাবে",
    guide: "একসঙ্গে সব ঠিক করতে গেলে চাপ লাগে। ছোট করে শুরু করুন:",
    guideList: [
      "যা একসময় মুখস্থ ছিল, সবটুকু বেছে নিন।",
      "প্রতিদিনের লক্ষ্য রাখুন ২ বা ৩ পৃষ্ঠা।",
      "প্রথমবার সৎভাবে মান দিন। দুর্বল পৃষ্ঠা পরদিন আবার আসবে।",
      "কয়েক সপ্তাহ পর সহজ মনে হলে লক্ষ্য একটু বাড়ান।",
    ],
    guideMore:
      "এক পারা প্রায় ২০ পৃষ্ঠা। প্রতিদিন ২ পৃষ্ঠা করে পড়লে এক পারা একবার শেষ হতে প্রায় ১০ দিন লাগে, দুর্বল পৃষ্ঠা বেশি থাকলে আরও কিছু দিন। লক্ষ্য ১ থেকে ৪০ পৃষ্ঠা, যেকোনো সময় বদলানো যায়।",
    progressAlt: "অগ্রগতির স্ক্রিন: মুখস্থ পৃষ্ঠা, টানা দিন, হিফজ কতটা মজবুত এবং গত ১৪ দিন",
    givesTitle: "অ্যাপে যা আছে",
    gives: [
      "প্রতিদিনের লক্ষ্য, যা আপনি নিজে ঠিক করেন",
      "দিনে একটি রিমাইন্ডার, আপনার বেছে নেওয়া সময়ে",
      "অগ্রগতি: হিফজ কতটা মজবুত, টানা দিন এবং গত ১৪ দিন",
      "যেসব পৃষ্ঠায় মনোযোগ দরকার তার তালিকা",
    ],
    knowTitle: "ইনস্টল করার আগে জেনে নিন",
    know: [
      "পৃষ্ঠা নম্বর ৬০৪ পৃষ্ঠার মাদানি মুসহাফ অনুযায়ী। অন্য মুসহাফে পৃষ্ঠা নম্বর আলাদা হতে পারে।",
      "অ্যাপে কুরআনের আয়াত বা অডিও নেই। আপনি নিজের মুসহাফ থেকে পড়বেন।",
      "ইন্টারনেট ও অ্যাকাউন্ট ছাড়াই রিভিশন করা যায়। আপনার হিফজ ও রিভিশনের রেকর্ড আপনার ফোনে সংরক্ষিত থাকে।",
      "অ্যাপে Google-এর বিজ্ঞাপন আছে: কিছু স্ক্রিনে ছোট ব্যানার, আর কখনো কখনো রিভিশন শেষে পুরো স্ক্রিনের বিজ্ঞাপন।",
    ],
    privacyLink: "গোপনীয়তা নীতি পড়ুন (ইংরেজিতে)",
    faqTitle: "প্রশ্ন ও উত্তর",
    faq: [
      {
        q: "কয়েক দিন বাদ গেলে কি পৃষ্ঠা জমে যায়?",
        a: "না। ফিরে এলেও প্রতিদিনের লক্ষ্য অনুযায়ীই পৃষ্ঠা আসে, দুর্বলগুলো আগে। বাকিগুলো পরের দিনের জন্য থাকে।",
      },
      {
        q: "নতুন কিছু মুখস্থ করলে কী করব?",
        a: "অ্যাপে যোগ করুন। নতুন পৃষ্ঠাগুলো সামনের দিনগুলোতে ভাগ হয়ে যায়, তাই পুরো এক পারা এক দিনে আসে না।",
      },
      {
        q: "অ্যাপ কি আমার তিলাওয়াত শোনে?",
        a: "না। প্রতিটি পৃষ্ঠার মান আপনি নিজেই দেন। যে ভুল নিজে ধরতে পারেন না, তার জন্য কোনো উস্তাদ বা হাফেজকে শোনান।",
      },
    ],
    languagesTitle: "অন্য ভাষায় এই পাতা",
    madeBy: "তৈরি করেছেন Saeed Aldosary",
  },
} satisfies Record<string, QuranPage>;

export type QuranLang = keyof typeof quranPages;
export const quranLangs = Object.keys(quranPages) as QuranLang[];
export const isRtl = (lang: QuranLang) => lang === "ar" || lang === "ur";

/** Google Play in the page's language. The referrer shows in Play Console which page brought the install. */
export const quranPlayUrl = (lang: QuranLang) => {
  const { hreflang } = quranPages[lang];
  return `https://play.google.com/store/apps/details?id=com.saldosary.murajaah&hl=${hreflang}&referrer=utm_source%3Dsite%26utm_medium%3Dpage%26utm_campaign%3D${hreflang}`;
};

/**
 * The days (1 = tomorrow) on which the app brings a page back when it gets the same rating every time.
 * Same rule as nextInterval() in the app's src/lib/review.ts: weak 1 day; okay x1.5, at least 2; strong x2.5, at least 3; at most 45.
 */
export function returnDays(rating: "weak" | "okay" | "strong", until: number): number[] {
  const days: number[] = [];
  let gap = 1;
  for (let day = 0; ; ) {
    if (rating === "okay") gap = Math.min(45, Math.max(2, Math.round(gap * 1.5)));
    if (rating === "strong") gap = Math.min(45, Math.max(3, Math.round(gap * 2.5)));
    day += gap;
    if (day > until) return days;
    days.push(day);
  }
}
