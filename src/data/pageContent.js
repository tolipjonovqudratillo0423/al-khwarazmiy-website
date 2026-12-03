export const DEFAULT_PAGE_CONTENT = {
  admissions: {
    academicYear: "2026-2027 O'quv Yili Qabuli",
    title: 'Qabul Tartibi va Sinov Bosqichlari',
    description: "Muhammad al-Xorazmiy nomidagi ixtisoslashtirilgan maktab Farg'ona filialiga 7-sinfga qabul qilish tartibi, imtihon fanlari va kvota ma'lumotlari.",
    portalUrl: 'https://ariza.piima.uz',
    portalLabel: "Agentlik Ariza Portaliga O'tish",
    stepsTitle: 'Qabul Jarayoni Bosqichlari',
    steps: [
      {
        title: 'Hujjatlarni Onlayn Topshirish',
        desc: "Ixtisoslashtirilgan ta'lim muassasalari agentligining rasmiy arizalar portali (ariza.piima.uz) orqali o'quvchi ma'lumotlari yuklanadi."
      },
      {
        title: 'Kirish Imtihonlari (Test)',
        desc: 'Matematika, mantiqiy fikrlash (IQ) va ingliz tili fanlaridan Bilim va malakalarni baholash agentligi nazorati ostida test sinovi.'
      },
      {
        title: 'Natijalar va Mandat',
        desc: "Ballar reytingi asosida eng yuqori natija ko'rsatgan nomzodlar Muhammad al-Xorazmiy maktabi Farg'ona filiali 7-sinfiga qabul qilinadi."
      },
      {
        title: "Maktab O'quvchisiga Aylanish",
        desc: 'Hujjatlarning asl nusxalari topshiriladi, bepul yotoqxona va maxsus o‘quv qurollari bilan ta’minlanadi.'
      }
    ],
    examTitle: 'Imtihon Fanlari va Baholash',
    examSubjects: [
      { name: 'Matematika', desc: 'Mantiqiy masalalar, hisoblash, tenglamalar', questionCount: '30 ta test' },
      { name: 'Ingliz tili', desc: 'Grammatika, so‘z boyligi va matnni tushunish', questionCount: '15 ta test' },
      { name: 'IQ va Tanqidiy Fikrlash', desc: 'Fazoviy tasavvur va intellektual mantiq', questionCount: '15 ta savol' }
    ],
    documentsTitle: 'Talab Qilinadigan Hujjatlar',
    documents: [
      "Tug'ilganlik haqida guvohnoma nusxasi (elektron nusxa);",
      "3x4 o'lchamdagi 2 dona sifatli fotosurat;",
      "6-sinfni a'lo va yaxshi baholar bilan yakunlagani haqida ma'lumotnoma / tabel;",
      "Ota-onasining pasport (ID-karta) nusxalari va aloqa telefonlari."
    ],
    documentsNote: '* Hujjatlar faqat Agentlikning rasmiy portali orqali elektron qabul qilinadi.',
    contactTitle: "Qabul bo'yicha savollaringiz bormi?",
    contactDescription: 'Maktabimiz qabul komissiyasi bilan bog‘laning yoki to‘g‘ridan-to‘g‘ri xabar qoldiring.',
    contactPhoneLabel: 'Telefon: +998 (73) 244-01-20',
    contactPhone: '+998732440120',
    contactLinkLabel: 'Qayta aloqa formasi'
  },
  curriculum: {
    badge: "O'quv Modeli",
    title: "Maktabning Ta'lim Modeli va O'quv Rejalari",
    description: "Muhammad al-Xorazmiy nomidagi ixtisoslashtirilgan maktab Farg'ona filialida ta'lim o'quvchilarning yosh xususiyatlari, qobiliyatlari va kelajakdagi kasbiy maqsadlariga moslashtirilgan 5 yillik (7–11-sinflar) uzluksiz tizim asosida qurilgan.",
    englishTitle: "Barcha fanlar qatori Ingliz tili (Chet tili) eng chuqur darajada o'rgatiladi",
    englishDescription: '7-sinfdan boshlab o‘quvchilarga xalqaro standartlar (CEFR B2/C1, IELTS 7.5–8.5+, SAT English) asosida xorijiy tillar intensiv o‘qitiladi hamda fan darslari ingliz tilidagi manbalar orqali olib boriladi.',
    englishBadge: 'Chuqurlashtirilgan Ingliz Tili',
    grades: [
      {
        grade: '7-sinf',
        focus: 'Fundamental poydevor va IT asoslari',
        subjects: [
          'Chuqurlashtirilgan Matematika (Algebra & Geometriya)',
          "Ingliz tili — Chuqurlashtirilgan ta'lim (A2-B1 Intensive)",
          'Mantiq va Algoritmlar asoslari',
          'Informatika va Kompyuter savodxonligi',
          'Fizika fundamental asoslari',
          'Speaking & Active Vocabulary klubi'
        ]
      },
      {
        grade: '8-sinf',
        focus: 'Amaliy dasturlash va Fizika laboratoriyalari',
        subjects: [
          'Chuqurlashtirilgan Algebra va Planimetriya',
          "Ingliz tili — Chuqurlashtirilgan ta'lim (B1-B2 Academic & Tech English)",
          'Fizika laboratoriya va eksperimental mashg‘ulotlar',
          'Python dasturlash tili va ma’lumotlar tuzilmasi',
          'Web texnologiyalari (HTML5, CSS3, JavaScript)',
          'English Debate & Public Speaking'
        ]
      },
      {
        grade: '9-sinf',
        focus: 'Ixtisoslik tanlovi va Olimpiadalar',
        subjects: [
          'Oliy matematika elementlari va Kombinatorika',
          "Ingliz tili — Chuqurlashtirilgan ta'lim (B2-C1, SAT Reading & Writing asoslari)",
          'Nazariy va amaliy fizika olimpiadalari',
          'Web & Mobil dasturlash (React / Flutter)',
          'Robototexnika va IoT mikrosxemalari',
          'IELTS Foundation kursi'
        ]
      },
      {
        grade: '10-sinf',
        focus: 'Loyiha ishlari va Startaplar',
        subjects: [
          'Full-Stack yoki Sun’iy intellekt (AI/ML) dasturlash',
          "Ingliz tili — Chuqurlashtirilgan ta'lim (IELTS 7.5-8.5+ intensiv dasturi)",
          'Digital SAT Math & SAT English Verbal',
          'Amaliy IT startap loyihalari',
          'Xalqaro WRO va fan olimpiadalari',
          'Mustaqil ilmiy tadqiqot ishi'
        ]
      },
      {
        grade: '11-sinf',
        focus: 'Xalqaro sertifikatlar va Universitet qabuli',
        subjects: [
          'SAT Mock testlar, tahlil va 1500+ ball strategiyasi',
          'Akademik Ingliz tili — Xalqaro universitetlar esseyi va intervylar',
          'Xalqaro to‘liq grantlarga (MIT, Harvard, KAIST) hujjat topshirish',
          'Portfolio va startap loyihasini himoya qilish',
          'Oliy ta’limga maqsadli integratsiya'
        ]
      }
    ]
  },
  directions: {
    badge: 'Ixtisosliklar',
    title: "Maktabimizning Asosiy Ta'lim Yo'nalishlari",
    description: "Muhammad al-Xorazmiy maktabi Farg'ona filiali ta'lim dasturi zamonaviy IT bozorining eng talabgir sohalari va fundamental aniq fanlar uyg'unligiga asoslangan.",
    items: [
      {
        id: 'web',
        title: 'Web Dasturlash (Full-Stack)',
        desc: 'HTML5, modern CSS3, Tailwind CSS, JavaScript ES6+, React.js va backend uchun Node.js, Express hamda Python asoslari.',
        path: '/web',
        gradient: 'from-blue-600 to-sky-500',
        skills: ['Frontend ishlab chiqish', 'REST API & Serverlar', 'Ma’lumotlar bazalari (SQL, NoSQL)', 'Vercel & Git deployment']
      },
      {
        id: 'mobil',
        title: 'Mobil Dasturlash (Android & iOS)',
        desc: 'Cross-platform mobil ilovalar yaratish, Google Flutter & Dart texnologiyalari, Android Native (Kotlin) hamda mobil UX dizayn.',
        path: '/mobil',
        gradient: 'from-indigo-600 to-purple-500',
        skills: ['Flutter & Dart freymvorki', 'Mobil arxitektura (BLoC, Provider)', 'Firebase integratsiyasi', 'Play Store & App Store tayyorgarligi']
      },
      {
        id: 'grafika',
        title: 'Kompyuter Grafikasi & UI/UX',
        desc: 'Raqamli dizayn san’ati, foydalanuvchi tajribasi (UX), interfeys dizayni (UI), Figma, Adobe Illustrator va 3D Blender modellashtirish.',
        path: '/grafika',
        gradient: 'from-pink-500 to-rose-500',
        skills: ['Figma bilan professional dizayn', 'Vektorli grafika & Brending', '3D modellashtirish va animatsiya', 'Dizayn-tizimlar (Design Systems)']
      },
      {
        id: 'tarmoq',
        title: 'Kompyuter Tarmoqlari & Kiberxavfsizlik',
        desc: 'Cisco uskunalari, tarmoq protokollari (TCP/IP, DNS, DHCP), marshrutizatorlar konfiguratsiyasi, Linux ma’murligi va tarmoq himoyasi.',
        path: '/tarmoq',
        gradient: 'from-emerald-600 to-teal-500',
        skills: ['Cisco CCNA darajasi', 'Linux serverlar boshqaruvi', 'Kiberxavfsizlik asoslari', 'Lokal va global tarmoqlar']
      },
      {
        id: 'stem',
        title: 'Aniq Fanlar: Matematika & Fizika',
        desc: 'O‘quvchilar mantiqiy tafakkuri va muammolarni hal qilish salohiyatini shakllantiruvchi chuqurlashtirilgan nazariya va laboratoriya.',
        path: '/oquv-dasturlari',
        gradient: 'from-amber-600 to-orange-500',
        skills: ['Olimpiada masalalari', 'SAT Math imtihoniga tayyorgarlik', 'Fizika laboratoriya tajribalari', 'Milliy A+ toifa darajasi']
      },
      {
        id: 'english',
        title: 'Ingliz Tili (Chet Tili) — Chuqurlashtirilgan Ta’lim',
        desc: 'Xalqaro CEFR va Cambridge standartlari, IELTS 7.5–8.5+, SAT Verbal & Reading, akademik yozuv hamda so‘zlashuv intensiv amaliyotlari chuqur o‘rgatiladi.',
        path: '/oquv-dasturlari',
        gradient: 'from-sky-600 to-blue-700',
        skills: ['IELTS 7.5+ & CEFR C1 tayyorgarligi', 'SAT Reading & Writing', 'Xalqaro debatlar va notiqlik', 'Akademik ingliz tili (Academic English)']
      }
    ]
  }
};
