const translations = {
  lv: {
    // Top bar
    phone: "T\u0101lr.: +371-24799533",
    email: "andrespa.riga@gmail.com",
    
    // Navigation
    nav: {
      parMani: "Par mani",
      kontakti: "Kontakti",
      apmaksa: "Apmaksa",
      konsultacija: "Konsult\u0101cija",
      sadarbiba: "Sadarb\u012bba",
    },

    // Hero
    hero: {
      title: "ANDR\u0112 SPA",
      subtitle: "MAS\u0100\u017dAS & SPA STUDIJA R\u012aG\u0100",
      description: "Piln\u012bb\u0101 apr\u012bkot\u0101 un stil\u012bgi iek\u0101rtota studija, kur tiek \u012bstenotas augsti-kvalific\u0113ta un profesion\u0101l\u0101 mas\u0101\u017ea, k\u0101 ar\u012b pa\u0161a autora tehnikas.",
      cta: "APSKAT\u012aT PAKALPOJUMUS",
    },

    // Categories section
    categoriesTitle: "M\u016bsu pakalpojumi",
    categoriesSubtitle: "Izv\u0113lieties sev piem\u0113rot\u0101ko proced\u016bru",

    // Service categories with real content from andrespa.lv
    categories: [
      {
        id: "klasiska",
        name: "KLASISK\u0100 MAS\u0100\u017dA",
        items: [
          { name: "Sejas un dekolt\u0113 zonas mas\u0101\u017ea", duration: "30 min.", price: "20" },
          { name: "Klasisk\u0101 \u0137erme\u0146a mas\u0101\u017ea", duration: "60 min.", price: "40" },
          { name: "Pilna klasisk\u0101 mas\u0101\u017ea", duration: "90 min.", price: "55" },
          { name: "Klasisk\u0101 muguras mas\u0101\u017ea", duration: "40 min.", price: "25" },
        ],
      },
      {
        id: "sporta",
        name: "SPORTA MAS\u0100\u017dA",
        items: [
          { name: "Muguras sporta mas\u0101\u017ea", duration: "40 min.", price: "30" },
          { name: "Sporta mas\u0101\u017ea", duration: "60 min.", price: "45" },
          { name: "Sporta mas\u0101\u017ea visam \u0137\u0113rmenim", duration: "90 min.", price: "65" },
        ],
      },
      {
        id: "relax",
        name: "RELAX un SPA PROCED\u016aRAS",
        items: [
          { name: 'Sejas express mas\u0101\u017ea "ANDRE"', duration: "30 min.", price: "20" },
          { name: "Medus mas\u0101\u017ea", duration: "60 min.", price: "35" },
          { name: 'Relaks\u0113jo\u0161\u0101 \u0137erm. mas\u0101\u017ea "ANDRE"', duration: "60 - 120 min.", price: "" },
          { name: 'SPA programma "Kleopatra"', duration: "120 min.", price: "70" },
          { name: 'Sejas, galvas un dekolt\u0113 mas\u0101\u017ea "ANDRE"', duration: "60 min.", price: "35" },
          { name: '"ANDRE Spa Royal"', duration: "90 min.", price: "60" },
          { name: 'Aromamas\u0101\u017ea "ANDRE"', duration: "60 - 120 min.", price: "" },
          { name: '\u0160okol\u0101des mas\u0101\u017ea "ANDRE"', duration: "60 - 90 min.", price: "" },
        ],
      },
      {
        id: "anticellulite",
        name: "PRET-CELLUL\u012aTA",
        items: [
          { name: 'Apar\u0101tu korekcija "Body Sculpt"', duration: "", price: "" },
          { name: 'Dzi\u013ca sild\u012b\u0161ana "Body Wrap"', duration: "15-60 min.", price: "" },
          { name: 'Manu\u0101l\u0101 mas\u0101\u017ea "Slim Body"', duration: "60-90 min.", price: "" },
          { name: 'M\u0113dus mas\u0101\u017ea ar silto iet\u012b\u0161anu "HONEY SLIM and WRAP"', duration: "60-90 min.", price: "" },
        ],
      },
      {
        id: "limfodrenaza",
        name: "MANU\u0100L\u0100 LIMFODREN\u0100\u017dA",
        items: [
          { name: "Pilna \u0137\u0113rmen\u0101 limfodren\u0101\u017e\u0101 mas\u0101\u017ea", duration: "75 min.", price: "45" },
          { name: "Apkakles zonas un roku limfodren\u0101\u017eas mas\u0101\u017ea", duration: "30 min.", price: "20" },
          { name: "K\u0101ju limfodren\u0101\u017eas mas\u0101\u017ea", duration: "30 min.", price: "20" },
          { name: "Sejas, dekolt\u0113 un galvas limfodren\u0101\u017eas mas\u0101\u017ea", duration: "30 min.", price: "20" },
          { name: "Muguras limfodren\u0101\u017eas mas\u0101\u017ea", duration: "30 min.", price: "20" },
        ],
      },
      {
        id: "davanu",
        name: "D\u0100VANU KARTES",
        items: [
          { name: '"ANDRE SPA" - D\u0101vanu kartes (Uz naudas v\u0113rt\u012bbu.)', duration: "", price: "25-150" },
          { name: "Sejas, galvas un dekolt\u0113 mas\u0101\u017ea - Digit\u0101las un fizisk\u0101s d\u0101vanu kartes", duration: "60 min.", price: "35" },
          { name: 'SPA programma "Kleopatra" - Digit\u0101las un fizisk\u0101s d\u0101vanu kartes', duration: "120 min.", price: "70" },
          { name: 'SPA programma "Karaliskais trio" - D\u0101vanu kartes', duration: "60 min.", price: "35" },
          { name: 'SPA programma "Orhidejas parad\u012bze"', duration: "60 min.", price: "35" },
          { name: '"ANDRE Spa Royal" - Digit\u0101las un fizisk\u0101s d\u0101vanu kartes', duration: "90 min.", price: "60" },
          { name: '"Arom\u0101tisk\u0101 relaks\u0101cija diviem"', duration: "90 min.", price: "90" },
          { name: 'P\u0101ru SPA Rituals "ANDRE"', duration: "90 min.", price: "120" },
        ],
      },
    ],

    // About
    about: {
      title: "Par mani",
      content: [
        'Es esmu studijas dibinatajs un masieris \u2014 Andrejs.',
        'Es esmu pieredz\u0113jis masieris un sertific\u0113ts spa speci\u0101lists.',
        'Premium mas\u0101\u017ea un autora tehnika, stil\u012bgi iek\u0101rtota studija ar melodisku fonu un arom\u0101tisk\u0101m smar\u017e\u0101m, kas piepilda j\u016bsu relaks\u0101cijas atmosf\u0113ru.',
        'G\u0101diem str\u0101d\u0101jot, esmu sa\u0146\u0113mis simtiem br\u012bni\u0161\u0137\u012bgu atsauksmju no apmier in\u0101tiem klientiem.',
        'Mana studija pied\u0101v\u0101 komfortablu vidi un modernu dizainu, un es vienm\u0113r pal\u012bdz\u0113\u0161u jums izv\u0113l\u0113ties pareizo proced\u016bru, ja jums ir k\u0101das \u0161aubas vai neskaidr\u012bbas, k\u0101 ar\u012b atrast individu\u0101lu pieeju j\u016bsu konkr\u0113tajai probl\u0113mai.',
        'Profesion\u0101la mas\u0101\u017ea ir tie\u0161i tas, kas nepiecie\u0161ams j\u016bsu \u0137ermenim, lai mazin\u0101tu spriedzi un atjaunotu ener\u0123iju.',
        'P\u0113c proced\u016br\u0101m jums b\u016bs iesp\u0113ja izdzer t tasi atspirzino\u0161a z\u0101\u013cu t\u0113jas vai kafijas.',
        'J\u016bs ne tikai sa\u0146emsiet augstas kvalit\u0101tes mas\u0101\u017eu un efekt\u012bvu relaks\u0101ciju, bet ar\u012b iesp\u0113ju piln\u012bb\u0101 atsl\u0113gties, uzlabot savu labs aj\u016btu un atg\u016bt dz\u012bvesprieku.',
      ],
      founder: 'Studijas dibin\u0101t\u0101js un praktiz\u0113jo\u0161ais masieris:',
      founderName: 'Andrejs Vorona.',
    },

    // Contacts
    contacts: {
      title: "Kontakti",
      salonName: 'MAS\u0100\u017dAS SALONS "ANDRESPA"',
      address: "R\u012aGA, Imanta, Progresa iela 6",
      addressLabel: "SALONA ADRESE:",
      schedule: "P.-C. (10:00 - 20:00)",
      scheduleLabel: 'MAS\u0100\u017dAS SALONS: ANDRE SPA :',
      phoneLabel: "TELEFONS:",
      phoneText: "Zvaniet vai rakstiet SMS vai Whatsapp: uz +371-24799533.",
      emailLabel: "E-PASTS:",
      emailText: "andrespa.riga@gmail.com",
    },

    // Payment
    payment: {
      title: "Apmaksa",
      methods: [
        "1. Skaidras naudas apmaksa - salon\u0101 (R\u012bga, Imanta, Progresa iela 6).",
        "2. P\u0101rskait\u012bjums - priek\u0161apmaksa (r\u0113\u0137ins pa e-pastu).",
      ],
    },

    // Consultation
    consultation: {
      title: "Konsult\u0101cija",
      subtitle: "Individu\u0101lie risin\u0101jumi",
      studioInfo: '\u00a9 ANDRE SPA | AVDIMASSAGE.LV - MAS\u0100\u017dAS STUDIJA, R\u012aG\u0100. (R\u012bga, Imanta, Progresa iela 6)',
      contactText: 'Iesniedziet savu pieteikumu andrespa.riga@gmail.com, Whatsapp vai zvaniet uz numuru +371-24799533.',
      offers: [
        '1. Re\u0123istr\u0113joties 5 mas\u0101\u017eas seansu kursam tie\u0161saist\u0113, sesto sa\u0146emat bez maksas.',
        '2. Re\u0123istr\u0113joties priek\u0161apmaksas abonementam uz 8-10 seansiem (90 min\u016btes), sa\u0146emat 10% atlaidi katrai, k\u0101 ar\u012b vienu bezmaksas 30 min\u016b\u0161u sesiju (uz jebkuru proced\u016bru).',
        '3. Atved tr\u012bs savus draugus uz mas\u0101\u017eu un sa\u0146emiet vienu sesiju par puscenu.',
      ],
    },

    // Cooperation
    cooperation: {
      title: "Sadarb\u012bba",
      subtitle: "Izdev\u012bgs pied\u0101v\u0101jums!",
      offers: [
        '1. Re\u0123istr\u0113joties 5 mas\u0101\u017eas seansu kursam tie\u0161saist\u0113, sesto sa\u0146emat bez maksas.',
        '2. Re\u0123istr\u0113joties priek\u0161apmaksas abonementam uz 8-10 seansiem (90 min\u016btes), sa\u0146emat 10% atlaidi katrai, k\u0101 ar\u012b vienu bezmaksas 30 min\u016b\u0161u sesiju (uz jebkuru proced\u016bru).',
        '3. Atved tr\u012bs savus draugus uz mas\u0101\u017eu un sa\u0146emiet vienu sesiju par puscenu.',
      ],
      studioInfo: '\u00a9 ANDRE SPA | AVDIMASSAGE.LV - SPA & MAS\u0100\u017dAS SALONS, R\u012aGA. (KLASISK\u0100 UN SPORTA MAS\u0100\u017dA + V\u0112SEL\u012aBU VEICINO\u0160\u0100S PROCED\u016aRAS).',
      founderLine: 'Studijas dibin\u0101t\u0101js un galvenais praktiz\u0113jo\u0161ais masieris:',
      founderName: 'Andrejs Vorona.',
      copyright: '\u00a9 ANDRE SPA | AVDIMASSAGE.LV. 2024 - 2026.',
    },

    // Footer
    footer: {
      social: "M\u016bsu",
      rights: "\u00a9 ANDRE SPA | AVDIMASSAGE.LV. 2024 - 2026.",
      address: "R\u012bga, Imanta, Progresa iela 6",
    },

    // Sidebar info
    sidebar: {
      locations: '"ANDRESPA" salonu atra\u0161anas vietas:',
      studio1: '1. MAS\u0100\u017dAS STUDIJA "ANDRESPA" (R\u012bga, Imanta, Progresa iela 6):',
      schedule1: 'PIRMDIENA-CETURDIENA: 10:00-20:00',
      scheduleNote: '(IEPRIEK\u0160, L\u016aDZU, ZVANIET +371-24799533)',
      reserve: '2. REZERV\u0112 PIRMO MAS\u0100\u017dU:',
      reserveTime: 'ANDRE SPA, 00:00-24:00',
      whatsapp: '+371-24799533 (WhatsApp)',
      consult: '3. Konsult\u0101cijas ar speci\u0101listu vai papildu inform\u0101cija par m\u016bsu pakalpojumiem:',
      consultName: 'Andrejs - Masieris un SPA specialists.',
    },

    allCategories: "Visas kategorijas",
    eur: "\u20ac",
  },

  ru: {
    phone: "\u0422\u0435\u043b.: +371-24799533",
    email: "andrespa.riga@gmail.com",
    nav: {
      parMani: "\u041e \u043c\u043d\u0435",
      kontakti: "\u041a\u043e\u043d\u0442\u0430\u043a\u0442\u044b",
      apmaksa: "\u041e\u043f\u043b\u0430\u0442\u0430",
      konsultacija: "\u041a\u043e\u043d\u0441\u0443\u043b\u044c\u0442\u0430\u0446\u0438\u044f",
      sadarbiba: "\u0421\u043e\u0442\u0440\u0443\u0434\u043d\u0438\u0447\u0435\u0441\u0442\u0432\u043e",
    },
    hero: {
      title: "ANDRE SPA",
      subtitle: "\u0421\u0422\u0423\u0414\u0418\u042f \u041c\u0410\u0421\u0421\u0410\u0416\u0410 \u0418 SPA \u0412 \u0420\u0418\u0413\u0415",
      description: "\u041f\u043e\u043b\u043d\u043e\u0441\u0442\u044c\u044e \u043e\u0431\u043e\u0440\u0443\u0434\u043e\u0432\u0430\u043d\u043d\u0430\u044f \u0438 \u0441\u0442\u0438\u043b\u044c\u043d\u043e \u043e\u0444\u043e\u0440\u043c\u043b\u0435\u043d\u043d\u0430\u044f \u0441\u0442\u0443\u0434\u0438\u044f, \u0433\u0434\u0435 \u043f\u0440\u043e\u0432\u043e\u0434\u0438\u0442\u0441\u044f \u0432\u044b\u0441\u043e\u043a\u043e\u043a\u0432\u0430\u043b\u0438\u0444\u0438\u0446\u0438\u0440\u043e\u0432\u0430\u043d\u043d\u044b\u0439 \u0438 \u043f\u0440\u043e\u0444\u0435\u0441\u0441\u0438\u043e\u043d\u0430\u043b\u044c\u043d\u044b\u0439 \u043c\u0430\u0441\u0441\u0430\u0436, \u0430 \u0442\u0430\u043a\u0436\u0435 \u0430\u0432\u0442\u043e\u0440\u0441\u043a\u0438\u0435 \u0442\u0435\u0445\u043d\u0438\u043a\u0438.",
      cta: "\u041f\u041e\u0421\u041c\u041e\u0422\u0420\u0415\u0422\u042c \u0423\u0421\u041b\u0423\u0413\u0418",
    },
    categoriesTitle: "\u041d\u0430\u0448\u0438 \u0443\u0441\u043b\u0443\u0433\u0438",
    categoriesSubtitle: "\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u043f\u043e\u0434\u0445\u043e\u0434\u044f\u0449\u0443\u044e \u043f\u0440\u043e\u0446\u0435\u0434\u0443\u0440\u0443",
    categories: [
      {
        id: "klasiska",
        name: "\u041a\u041b\u0410\u0421\u0421\u0418\u0427\u0415\u0421\u041a\u0418\u0419 \u041c\u0410\u0421\u0421\u0410\u0416",
        items: [
          { name: "\u041c\u0430\u0441\u0441\u0430\u0436 \u043b\u0438\u0446\u0430 \u0438 \u0437\u043e\u043d\u044b \u0434\u0435\u043a\u043e\u043b\u044c\u0442\u0435", duration: "30 \u043c\u0438\u043d.", price: "20" },
          { name: "\u041a\u043b\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043a\u0438\u0439 \u043c\u0430\u0441\u0441\u0430\u0436 \u0442\u0435\u043b\u0430", duration: "60 \u043c\u0438\u043d.", price: "40" },
          { name: "\u041f\u043e\u043b\u043d\u044b\u0439 \u043a\u043b\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043a\u0438\u0439 \u043c\u0430\u0441\u0441\u0430\u0436", duration: "90 \u043c\u0438\u043d.", price: "55" },
          { name: "\u041a\u043b\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043a\u0438\u0439 \u043c\u0430\u0441\u0441\u0430\u0436 \u0441\u043f\u0438\u043d\u044b", duration: "40 \u043c\u0438\u043d.", price: "25" },
        ],
      },
      {
        id: "sporta",
        name: "\u0421\u041f\u041e\u0420\u0422\u0418\u0412\u041d\u042b\u0419 \u041c\u0410\u0421\u0421\u0410\u0416",
        items: [
          { name: "\u0421\u043f\u043e\u0440\u0442\u0438\u0432\u043d\u044b\u0439 \u043c\u0430\u0441\u0441\u0430\u0436 \u0441\u043f\u0438\u043d\u044b", duration: "40 \u043c\u0438\u043d.", price: "30" },
          { name: "\u0421\u043f\u043e\u0440\u0442\u0438\u0432\u043d\u044b\u0439 \u043c\u0430\u0441\u0441\u0430\u0436", duration: "60 \u043c\u0438\u043d.", price: "45" },
          { name: "\u0421\u043f\u043e\u0440\u0442\u0438\u0432\u043d\u044b\u0439 \u043c\u0430\u0441\u0441\u0430\u0436 \u0432\u0441\u0435\u0433\u043e \u0442\u0435\u043b\u0430", duration: "90 \u043c\u0438\u043d.", price: "65" },
        ],
      },
      {
        id: "relax",
        name: "\u0420\u0415\u041b\u0410\u041a\u0421 \u0438 SPA \u041f\u0420\u041e\u0426\u0415\u0414\u0423\u0420\u042b",
        items: [
          { name: '\u042d\u043a\u0441\u043f\u0440\u0435\u0441\u0441-\u043c\u0430\u0441\u0441\u0430\u0436 \u043b\u0438\u0446\u0430 "ANDRE"', duration: "30 \u043c\u0438\u043d.", price: "20" },
          { name: "\u041c\u0435\u0434\u043e\u0432\u044b\u0439 \u043c\u0430\u0441\u0441\u0430\u0436", duration: "60 \u043c\u0438\u043d.", price: "35" },
          { name: '\u0420\u0435\u043b\u0430\u043a\u0441\u0438\u0440\u0443\u044e\u0449\u0438\u0439 \u043c\u0430\u0441\u0441\u0430\u0436 \u0442\u0435\u043b\u0430 "ANDRE"', duration: "60 - 120 \u043c\u0438\u043d.", price: "" },
          { name: 'SPA \u043f\u0440\u043e\u0433\u0440\u0430\u043c\u043c\u0430 "\u041a\u043b\u0435\u043e\u043f\u0430\u0442\u0440\u0430"', duration: "120 \u043c\u0438\u043d.", price: "70" },
          { name: '\u041c\u0430\u0441\u0441\u0430\u0436 \u043b\u0438\u0446\u0430, \u0433\u043e\u043b\u043e\u0432\u044b \u0438 \u0434\u0435\u043a\u043e\u043b\u044c\u0442\u0435 "ANDRE"', duration: "60 \u043c\u0438\u043d.", price: "35" },
          { name: '"ANDRE Spa Royal"', duration: "90 \u043c\u0438\u043d.", price: "60" },
          { name: '\u0410\u0440\u043e\u043c\u0430\u043c\u0430\u0441\u0441\u0430\u0436 "ANDRE"', duration: "60 - 120 \u043c\u0438\u043d.", price: "" },
          { name: '\u0428\u043e\u043a\u043e\u043b\u0430\u0434\u043d\u044b\u0439 \u043c\u0430\u0441\u0441\u0430\u0436 "ANDRE"', duration: "60 - 90 \u043c\u0438\u043d.", price: "" },
        ],
      },
      {
        id: "anticellulite",
        name: "\u0410\u041d\u0422\u0418\u0426\u0415\u041b\u041b\u042e\u041b\u0418\u0422\u041d\u042b\u0419",
        items: [
          { name: '\u0410\u043f\u043f\u0430\u0440\u0430\u0442\u043d\u0430\u044f \u043a\u043e\u0440\u0440\u0435\u043a\u0446\u0438\u044f "Body Sculpt"', duration: "", price: "" },
          { name: '\u0413\u043b\u0443\u0431\u043e\u043a\u0438\u0439 \u043f\u0440\u043e\u0433\u0440\u0435\u0432 "Body Wrap"', duration: "15-60 \u043c\u0438\u043d.", price: "" },
          { name: '\u041c\u0430\u043d\u0443\u0430\u043b\u044c\u043d\u044b\u0439 \u043c\u0430\u0441\u0441\u0430\u0436 "Slim Body"', duration: "60-90 \u043c\u0438\u043d.", price: "" },
          { name: '\u041c\u0435\u0434\u043e\u0432\u044b\u0439 \u043c\u0430\u0441\u0441\u0430\u0436 \u0441 \u0433\u043e\u0440\u044f\u0447\u0438\u043c \u043e\u0431\u0451\u0440\u0442\u044b\u0432\u0430\u043d\u0438\u0435\u043c "HONEY SLIM and WRAP"', duration: "60-90 \u043c\u0438\u043d.", price: "" },
        ],
      },
      {
        id: "limfodrenaza",
        name: "\u041c\u0410\u041d\u0423\u0410\u041b\u042c\u041d\u042b\u0419 \u041b\u0418\u041c\u0424\u041e\u0414\u0420\u0415\u041d\u0410\u0416",
        items: [
          { name: "\u041b\u0438\u043c\u0444\u043e\u0434\u0440\u0435\u043d\u0430\u0436\u043d\u044b\u0439 \u043c\u0430\u0441\u0441\u0430\u0436 \u0432\u0441\u0435\u0433\u043e \u0442\u0435\u043b\u0430", duration: "75 \u043c\u0438\u043d.", price: "45" },
          { name: "\u041b\u0438\u043c\u0444\u043e\u0434\u0440\u0435\u043d\u0430\u0436 \u0432\u043e\u0440\u043e\u0442\u043d\u0438\u043a\u043e\u0432\u043e\u0439 \u0437\u043e\u043d\u044b \u0438 \u0440\u0443\u043a", duration: "30 \u043c\u0438\u043d.", price: "20" },
          { name: "\u041b\u0438\u043c\u0444\u043e\u0434\u0440\u0435\u043d\u0430\u0436 \u043d\u043e\u0433", duration: "30 \u043c\u0438\u043d.", price: "20" },
          { name: "\u041b\u0438\u043c\u0444\u043e\u0434\u0440\u0435\u043d\u0430\u0436 \u043b\u0438\u0446\u0430, \u0434\u0435\u043a\u043e\u043b\u044c\u0442\u0435 \u0438 \u0433\u043e\u043b\u043e\u0432\u044b", duration: "30 \u043c\u0438\u043d.", price: "20" },
          { name: "\u041b\u0438\u043c\u0444\u043e\u0434\u0440\u0435\u043d\u0430\u0436 \u0441\u043f\u0438\u043d\u044b", duration: "30 \u043c\u0438\u043d.", price: "20" },
        ],
      },
      {
        id: "davanu",
        name: "\u041f\u041e\u0414\u0410\u0420\u041e\u0427\u041d\u042b\u0415 \u041a\u0410\u0420\u0422\u042b",
        items: [
          { name: '"ANDRE SPA" - \u041f\u043e\u0434\u0430\u0440\u043e\u0447\u043d\u044b\u0435 \u043a\u0430\u0440\u0442\u044b (\u041d\u0430 \u0434\u0435\u043d\u0435\u0436\u043d\u0443\u044e \u0441\u0442\u043e\u0438\u043c\u043e\u0441\u0442\u044c.)', duration: "", price: "25-150" },
          { name: "\u041c\u0430\u0441\u0441\u0430\u0436 \u043b\u0438\u0446\u0430, \u0433\u043e\u043b\u043e\u0432\u044b \u0438 \u0434\u0435\u043a\u043e\u043b\u044c\u0442\u0435 - \u0426\u0438\u0444\u0440\u043e\u0432\u044b\u0435 \u0438 \u0444\u0438\u0437\u0438\u0447\u0435\u0441\u043a\u0438\u0435 \u043f\u043e\u0434\u0430\u0440\u043e\u0447\u043d\u044b\u0435 \u043a\u0430\u0440\u0442\u044b", duration: "60 \u043c\u0438\u043d.", price: "35" },
          { name: 'SPA \u043f\u0440\u043e\u0433\u0440\u0430\u043c\u043c\u0430 "\u041a\u043b\u0435\u043e\u043f\u0430\u0442\u0440\u0430" - \u0426\u0438\u0444\u0440\u043e\u0432\u044b\u0435 \u0438 \u0444\u0438\u0437\u0438\u0447\u0435\u0441\u043a\u0438\u0435 \u043f\u043e\u0434\u0430\u0440\u043e\u0447\u043d\u044b\u0435 \u043a\u0430\u0440\u0442\u044b', duration: "120 \u043c\u0438\u043d.", price: "70" },
          { name: 'SPA \u043f\u0440\u043e\u0433\u0440\u0430\u043c\u043c\u0430 "\u041a\u043e\u0440\u043e\u043b\u0435\u0432\u0441\u043a\u043e\u0435 \u0442\u0440\u0438\u043e" - \u041f\u043e\u0434\u0430\u0440\u043e\u0447\u043d\u044b\u0435 \u043a\u0430\u0440\u0442\u044b', duration: "60 \u043c\u0438\u043d.", price: "35" },
          { name: 'SPA \u043f\u0440\u043e\u0433\u0440\u0430\u043c\u043c\u0430 "\u0420\u0430\u0439 \u043e\u0440\u0445\u0438\u0434\u0435\u0439"', duration: "60 \u043c\u0438\u043d.", price: "35" },
          { name: '"ANDRE Spa Royal" - \u0426\u0438\u0444\u0440\u043e\u0432\u044b\u0435 \u0438 \u0444\u0438\u0437\u0438\u0447\u0435\u0441\u043a\u0438\u0435 \u043f\u043e\u0434\u0430\u0440\u043e\u0447\u043d\u044b\u0435 \u043a\u0430\u0440\u0442\u044b', duration: "90 \u043c\u0438\u043d.", price: "60" },
          { name: '"\u0410\u0440\u043e\u043c\u0430\u0442\u0438\u0447\u0435\u0441\u043a\u0430\u044f \u0440\u0435\u043b\u0430\u043a\u0441\u0430\u0446\u0438\u044f \u0434\u043b\u044f \u0434\u0432\u043e\u0438\u0445"', duration: "90 \u043c\u0438\u043d.", price: "90" },
          { name: 'SPA \u0440\u0438\u0442\u0443\u0430\u043b \u0434\u043b\u044f \u043f\u0430\u0440 "ANDRE"', duration: "90 \u043c\u0438\u043d.", price: "120" },
        ],
      },
    ],
    about: {
      title: "\u041e \u043c\u043d\u0435",
      content: [
        '\u042f \u043e\u0441\u043d\u043e\u0432\u0430\u0442\u0435\u043b\u044c \u0441\u0442\u0443\u0434\u0438\u0438 \u0438 \u043c\u0430\u0441\u0441\u0430\u0436\u0438\u0441\u0442 \u2014 \u0410\u043d\u0434\u0440\u0435\u0439.',
        '\u042f \u043e\u043f\u044b\u0442\u043d\u044b\u0439 \u043c\u0430\u0441\u0441\u0430\u0436\u0438\u0441\u0442 \u0438 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u0446\u0438\u0440\u043e\u0432\u0430\u043d\u043d\u044b\u0439 \u0441\u043f\u0430-\u0441\u043f\u0435\u0446\u0438\u0430\u043b\u0438\u0441\u0442.',
        '\u041f\u0440\u0435\u043c\u0438\u0430\u043b\u044c\u043d\u044b\u0439 \u043c\u0430\u0441\u0441\u0430\u0436 \u0438 \u0430\u0432\u0442\u043e\u0440\u0441\u043a\u0430\u044f \u0442\u0435\u0445\u043d\u0438\u043a\u0430, \u0441\u0442\u0438\u043b\u044c\u043d\u043e \u043e\u0444\u043e\u0440\u043c\u043b\u0435\u043d\u043d\u0430\u044f \u0441\u0442\u0443\u0434\u0438\u044f \u0441 \u043c\u0435\u043b\u043e\u0434\u0438\u0447\u043d\u044b\u043c \u0444\u043e\u043d\u043e\u043c \u0438 \u0430\u0440\u043e\u043c\u0430\u0442\u0438\u0447\u0435\u0441\u043a\u0438\u043c\u0438 \u0430\u0440\u043e\u043c\u0430\u0442\u0430\u043c\u0438, \u043d\u0430\u043f\u043e\u043b\u043d\u044f\u044e\u0449\u0438\u043c\u0438 \u0430\u0442\u043c\u043e\u0441\u0444\u0435\u0440\u0443 \u0440\u0435\u043b\u0430\u043a\u0441\u0430\u0446\u0438\u0438.',
        '\u0417\u0430 \u0433\u043e\u0434\u044b \u0440\u0430\u0431\u043e\u0442\u044b \u044f \u043f\u043e\u043b\u0443\u0447\u0438\u043b \u0441\u043e\u0442\u043d\u0438 \u0437\u0430\u043c\u0435\u0447\u0430\u0442\u0435\u043b\u044c\u043d\u044b\u0445 \u043e\u0442\u0437\u044b\u0432\u043e\u0432 \u043e\u0442 \u0434\u043e\u0432\u043e\u043b\u044c\u043d\u044b\u0445 \u043a\u043b\u0438\u0435\u043d\u0442\u043e\u0432.',
        '\u041c\u043e\u044f \u0441\u0442\u0443\u0434\u0438\u044f \u043f\u0440\u0435\u0434\u043b\u0430\u0433\u0430\u0435\u0442 \u043a\u043e\u043c\u0444\u043e\u0440\u0442\u043d\u0443\u044e \u0441\u0440\u0435\u0434\u0443 \u0438 \u0441\u043e\u0432\u0440\u0435\u043c\u0435\u043d\u043d\u044b\u0439 \u0434\u0438\u0437\u0430\u0439\u043d, \u0438 \u044f \u0432\u0441\u0435\u0433\u0434\u0430 \u043f\u043e\u043c\u043e\u0433\u0443 \u0432\u0430\u043c \u0432\u044b\u0431\u0440\u0430\u0442\u044c \u043f\u0440\u0430\u0432\u0438\u043b\u044c\u043d\u0443\u044e \u043f\u0440\u043e\u0446\u0435\u0434\u0443\u0440\u0443.',
        '\u041f\u0440\u043e\u0444\u0435\u0441\u0441\u0438\u043e\u043d\u0430\u043b\u044c\u043d\u044b\u0439 \u043c\u0430\u0441\u0441\u0430\u0436 \u2014 \u044d\u0442\u043e \u0438\u043c\u0435\u043d\u043d\u043e \u0442\u043e, \u0447\u0442\u043e \u043d\u0443\u0436\u043d\u043e \u0432\u0430\u0448\u0435\u043c\u0443 \u0442\u0435\u043b\u0443, \u0447\u0442\u043e\u0431\u044b \u0441\u043d\u044f\u0442\u044c \u043d\u0430\u043f\u0440\u044f\u0436\u0435\u043d\u0438\u0435 \u0438 \u0432\u043e\u0441\u0441\u0442\u0430\u043d\u043e\u0432\u0438\u0442\u044c \u044d\u043d\u0435\u0440\u0433\u0438\u044e.',
        '\u041f\u043e\u0441\u043b\u0435 \u043f\u0440\u043e\u0446\u0435\u0434\u0443\u0440 \u0443 \u0432\u0430\u0441 \u0431\u0443\u0434\u0435\u0442 \u0432\u043e\u0437\u043c\u043e\u0436\u043d\u043e\u0441\u0442\u044c \u0432\u044b\u043f\u0438\u0442\u044c \u0447\u0430\u0448\u043a\u0443 \u043e\u0441\u0432\u0435\u0436\u0430\u044e\u0449\u0435\u0433\u043e \u0442\u0440\u0430\u0432\u044f\u043d\u043e\u0433\u043e \u0447\u0430\u044f \u0438\u043b\u0438 \u043a\u043e\u0444\u0435.',
        '\u0412\u044b \u043d\u0435 \u0442\u043e\u043b\u044c\u043a\u043e \u043f\u043e\u043b\u0443\u0447\u0438\u0442\u0435 \u0432\u044b\u0441\u043e\u043a\u043e\u043a\u0430\u0447\u0435\u0441\u0442\u0432\u0435\u043d\u043d\u044b\u0439 \u043c\u0430\u0441\u0441\u0430\u0436 \u0438 \u044d\u0444\u0444\u0435\u043a\u0442\u0438\u0432\u043d\u0443\u044e \u0440\u0435\u043b\u0430\u043a\u0441\u0430\u0446\u0438\u044e, \u043d\u043e \u0438 \u0432\u043e\u0437\u043c\u043e\u0436\u043d\u043e\u0441\u0442\u044c \u043f\u043e\u043b\u043d\u043e\u0441\u0442\u044c\u044e \u043e\u0442\u043a\u043b\u044e\u0447\u0438\u0442\u044c\u0441\u044f, \u0443\u043b\u0443\u0447\u0448\u0438\u0442\u044c \u0441\u0430\u043c\u043e\u0447\u0443\u0432\u0441\u0442\u0432\u0438\u0435 \u0438 \u0432\u0435\u0440\u043d\u0443\u0442\u044c \u0436\u0438\u0437\u043d\u0435\u0440\u0430\u0434\u043e\u0441\u0442\u043d\u043e\u0441\u0442\u044c.',
      ],
      founder: '\u041e\u0441\u043d\u043e\u0432\u0430\u0442\u0435\u043b\u044c \u0441\u0442\u0443\u0434\u0438\u0438 \u0438 \u043f\u0440\u0430\u043a\u0442\u0438\u043a\u0443\u044e\u0449\u0438\u0439 \u043c\u0430\u0441\u0441\u0430\u0436\u0438\u0441\u0442:',
      founderName: '\u0410\u043d\u0434\u0440\u0435\u0439 \u0412\u043e\u0440\u043e\u043d\u0430.',
    },
    contacts: {
      title: "\u041a\u043e\u043d\u0442\u0430\u043a\u0442\u044b",
      salonName: '\u041c\u0410\u0421\u0421\u0410\u0416\u041d\u042b\u0419 \u0421\u0410\u041b\u041e\u041d "ANDRESPA"',
      address: "\u0420\u0418\u0413\u0410, \u0418\u043c\u0430\u043d\u0442\u0430, \u0443\u043b. \u041f\u0440\u043e\u0433\u0440\u0435\u0441\u0430 6",
      addressLabel: "\u0410\u0414\u0420\u0415\u0421 \u0421\u0410\u041b\u041e\u041d\u0410:",
      schedule: "\u041f\u043d.-\u0427\u0442. (10:00 - 20:00)",
      scheduleLabel: '\u041c\u0410\u0421\u0421\u0410\u0416\u041d\u042b\u0419 \u0421\u0410\u041b\u041e\u041d: ANDRE SPA :',
      phoneLabel: "\u0422\u0415\u041b\u0415\u0424\u041e\u041d:",
      phoneText: "\u0417\u0432\u043e\u043d\u0438\u0442\u0435 \u0438\u043b\u0438 \u043f\u0438\u0448\u0438\u0442\u0435 SMS \u0438\u043b\u0438 Whatsapp: \u043d\u0430 +371-24799533.",
      emailLabel: "E-MAIL:",
      emailText: "andrespa.riga@gmail.com",
    },
    payment: {
      title: "\u041e\u043f\u043b\u0430\u0442\u0430",
      methods: [
        "1. \u041e\u043f\u043b\u0430\u0442\u0430 \u043d\u0430\u043b\u0438\u0447\u043d\u044b\u043c\u0438 - \u0432 \u0441\u0430\u043b\u043e\u043d\u0435 (\u0420\u0438\u0433\u0430, \u0418\u043c\u0430\u043d\u0442\u0430, \u0443\u043b. \u041f\u0440\u043e\u0433\u0440\u0435\u0441\u0430 6).",
        "2. \u0411\u0430\u043d\u043a\u043e\u0432\u0441\u043a\u0438\u0439 \u043f\u0435\u0440\u0435\u0432\u043e\u0434 - \u043f\u0440\u0435\u0434\u043e\u043f\u043b\u0430\u0442\u0430 (\u0441\u0447\u0451\u0442 \u043f\u043e e-mail).",
      ],
    },
    consultation: {
      title: "\u041a\u043e\u043d\u0441\u0443\u043b\u044c\u0442\u0430\u0446\u0438\u044f",
      subtitle: "\u0418\u043d\u0434\u0438\u0432\u0438\u0434\u0443\u0430\u043b\u044c\u043d\u044b\u0435 \u0440\u0435\u0448\u0435\u043d\u0438\u044f",
      studioInfo: '\u00a9 ANDRE SPA | AVDIMASSAGE.LV - \u0421\u0422\u0423\u0414\u0418\u042f \u041c\u0410\u0421\u0421\u0410\u0416\u0410, \u0420\u0418\u0413\u0410. (\u0420\u0438\u0433\u0430, \u0418\u043c\u0430\u043d\u0442\u0430, \u0443\u043b. \u041f\u0440\u043e\u0433\u0440\u0435\u0441\u0430 6)',
      contactText: '\u041e\u0442\u043f\u0440\u0430\u0432\u044c\u0442\u0435 \u0437\u0430\u044f\u0432\u043a\u0443 \u043d\u0430 andrespa.riga@gmail.com, Whatsapp \u0438\u043b\u0438 \u043f\u043e\u0437\u0432\u043e\u043d\u0438\u0442\u0435 \u043f\u043e \u043d\u043e\u043c\u0435\u0440\u0443 +371-24799533.',
      offers: [
        '1. \u0417\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043e\u0432\u0430\u0432\u0448\u0438\u0441\u044c \u043d\u0430 \u043a\u0443\u0440\u0441 \u0438\u0437 5 \u0441\u0435\u0430\u043d\u0441\u043e\u0432 \u043c\u0430\u0441\u0441\u0430\u0436\u0430 \u043e\u043d\u043b\u0430\u0439\u043d, \u0448\u0435\u0441\u0442\u043e\u0439 \u043f\u043e\u043b\u0443\u0447\u0438\u0442\u0435 \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u043e.',
        '2. \u041f\u0440\u0438 \u043f\u0440\u0435\u0434\u043e\u043f\u043b\u0430\u0442\u0435 \u0430\u0431\u043e\u043d\u0435\u043c\u0435\u043d\u0442\u0430 \u043d\u0430 8-10 \u0441\u0435\u0430\u043d\u0441\u043e\u0432 (90 \u043c\u0438\u043d\u0443\u0442), \u043f\u043e\u043b\u0443\u0447\u0438\u0442\u0435 10% \u0441\u043a\u0438\u0434\u043a\u0443 \u043d\u0430 \u043a\u0430\u0436\u0434\u044b\u0439, \u0430 \u0442\u0430\u043a\u0436\u0435 \u043e\u0434\u0438\u043d \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u044b\u0439 30-\u043c\u0438\u043d\u0443\u0442\u043d\u044b\u0439 \u0441\u0435\u0430\u043d\u0441 (\u043d\u0430 \u043b\u044e\u0431\u0443\u044e \u043f\u0440\u043e\u0446\u0435\u0434\u0443\u0440\u0443).',
        '3. \u041f\u0440\u0438\u0432\u0435\u0434\u0438 \u0442\u0440\u0451\u0445 \u0434\u0440\u0443\u0437\u0435\u0439 \u043d\u0430 \u043c\u0430\u0441\u0441\u0430\u0436 \u0438 \u043f\u043e\u043b\u0443\u0447\u0438 \u043e\u0434\u0438\u043d \u0441\u0435\u0430\u043d\u0441 \u0437\u0430 \u043f\u043e\u043b\u0446\u0435\u043d\u044b.',
      ],
    },
    cooperation: {
      title: "\u0421\u043e\u0442\u0440\u0443\u0434\u043d\u0438\u0447\u0435\u0441\u0442\u0432\u043e",
      subtitle: "\u0412\u044b\u0433\u043e\u0434\u043d\u043e\u0435 \u043f\u0440\u0435\u0434\u043b\u043e\u0436\u0435\u043d\u0438\u0435!",
      offers: [
        '1. \u0417\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043e\u0432\u0430\u0432\u0448\u0438\u0441\u044c \u043d\u0430 \u043a\u0443\u0440\u0441 \u0438\u0437 5 \u0441\u0435\u0430\u043d\u0441\u043e\u0432 \u043c\u0430\u0441\u0441\u0430\u0436\u0430 \u043e\u043d\u043b\u0430\u0439\u043d, \u0448\u0435\u0441\u0442\u043e\u0439 \u043f\u043e\u043b\u0443\u0447\u0438\u0442\u0435 \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u043e.',
        '2. \u041f\u0440\u0438 \u043f\u0440\u0435\u0434\u043e\u043f\u043b\u0430\u0442\u0435 \u0430\u0431\u043e\u043d\u0435\u043c\u0435\u043d\u0442\u0430 \u043d\u0430 8-10 \u0441\u0435\u0430\u043d\u0441\u043e\u0432 (90 \u043c\u0438\u043d\u0443\u0442), \u043f\u043e\u043b\u0443\u0447\u0438\u0442\u0435 10% \u0441\u043a\u0438\u0434\u043a\u0443 \u043d\u0430 \u043a\u0430\u0436\u0434\u044b\u0439, \u0430 \u0442\u0430\u043a\u0436\u0435 \u043e\u0434\u0438\u043d \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u044b\u0439 30-\u043c\u0438\u043d\u0443\u0442\u043d\u044b\u0439 \u0441\u0435\u0430\u043d\u0441 (\u043d\u0430 \u043b\u044e\u0431\u0443\u044e \u043f\u0440\u043e\u0446\u0435\u0434\u0443\u0440\u0443).',
        '3. \u041f\u0440\u0438\u0432\u0435\u0434\u0438 \u0442\u0440\u0451\u0445 \u0434\u0440\u0443\u0437\u0435\u0439 \u043d\u0430 \u043c\u0430\u0441\u0441\u0430\u0436 \u0438 \u043f\u043e\u043b\u0443\u0447\u0438 \u043e\u0434\u0438\u043d \u0441\u0435\u0430\u043d\u0441 \u0437\u0430 \u043f\u043e\u043b\u0446\u0435\u043d\u044b.',
      ],
      studioInfo: '\u00a9 ANDRE SPA | AVDIMASSAGE.LV - SPA & \u041c\u0410\u0421\u0421\u0410\u0416\u041d\u042b\u0419 \u0421\u0410\u041b\u041e\u041d, \u0420\u0418\u0413\u0410. (\u041a\u041b\u0410\u0421\u0421\u0418\u0427\u0415\u0421\u041a\u0418\u0419 \u0418 \u0421\u041f\u041e\u0420\u0422\u0418\u0412\u041d\u042b\u0419 \u041c\u0410\u0421\u0421\u0410\u0416 + \u041e\u0417\u0414\u041e\u0420\u041e\u0412\u0418\u0422\u0415\u041b\u042c\u041d\u042b\u0415 \u041f\u0420\u041e\u0426\u0415\u0414\u0423\u0420\u042b).',
      founderLine: '\u041e\u0441\u043d\u043e\u0432\u0430\u0442\u0435\u043b\u044c \u0441\u0442\u0443\u0434\u0438\u0438 \u0438 \u0433\u043b\u0430\u0432\u043d\u044b\u0439 \u043f\u0440\u0430\u043a\u0442\u0438\u043a\u0443\u044e\u0449\u0438\u0439 \u043c\u0430\u0441\u0441\u0430\u0436\u0438\u0441\u0442:',
      founderName: '\u0410\u043d\u0434\u0440\u0435\u0439 \u0412\u043e\u0440\u043e\u043d\u0430.',
      copyright: '\u00a9 ANDRE SPA | AVDIMASSAGE.LV. 2024 - 2026.',
    },
    footer: {
      social: "\u041c\u044b \u0432",
      rights: "\u00a9 ANDRE SPA | AVDIMASSAGE.LV. 2024 - 2026.",
      address: "\u0420\u0438\u0433\u0430, \u0418\u043c\u0430\u043d\u0442\u0430, \u0443\u043b. \u041f\u0440\u043e\u0433\u0440\u0435\u0441\u0430 6",
    },
    sidebar: {
      locations: '\u041c\u0435\u0441\u0442\u043e\u043d\u0430\u0445\u043e\u0436\u0434\u0435\u043d\u0438\u0435 \u0441\u0430\u043b\u043e\u043d\u043e\u0432 "ANDRESPA":',
      studio1: '1. \u0421\u0422\u0423\u0414\u0418\u042f \u041c\u0410\u0421\u0421\u0410\u0416\u0410 "ANDRESPA" (\u0420\u0438\u0433\u0430, \u0418\u043c\u0430\u043d\u0442\u0430, \u0443\u043b. \u041f\u0440\u043e\u0433\u0440\u0435\u0441\u0430 6):',
      schedule1: '\u041f\u041e\u041d\u0415\u0414\u0415\u041b\u042c\u041d\u0418\u041a-\u0427\u0415\u0422\u0412\u0415\u0420\u0413: 10:00-20:00',
      scheduleNote: '(\u041f\u041e\u0416\u0410\u041b\u0423\u0419\u0421\u0422\u0410, \u0417\u0412\u041e\u041d\u0418\u0422\u0415 \u0417\u0410\u0420\u0410\u041d\u0415\u0415 +371-24799533)',
      reserve: '2. \u0417\u0410\u0411\u0420\u041e\u041d\u0418\u0420\u0423\u0419\u0422\u0415 \u041f\u0415\u0420\u0412\u042b\u0419 \u041c\u0410\u0421\u0421\u0410\u0416:',
      reserveTime: 'ANDRE SPA, 00:00-24:00',
      whatsapp: '+371-24799533 (WhatsApp)',
      consult: '3. \u041a\u043e\u043d\u0441\u0443\u043b\u044c\u0442\u0430\u0446\u0438\u0438 \u0441\u043e \u0441\u043f\u0435\u0446\u0438\u0430\u043b\u0438\u0441\u0442\u043e\u043c \u0438\u043b\u0438 \u0434\u043e\u043f\u043e\u043b\u043d\u0438\u0442\u0435\u043b\u044c\u043d\u0430\u044f \u0438\u043d\u0444\u043e\u0440\u043c\u0430\u0446\u0438\u044f:',
      consultName: '\u0410\u043d\u0434\u0440\u0435\u0439 - \u041c\u0430\u0441\u0441\u0430\u0436\u0438\u0441\u0442 \u0438 SPA \u0441\u043f\u0435\u0446\u0438\u0430\u043b\u0438\u0441\u0442.',
    },
    allCategories: "\u0412\u0441\u0435 \u043a\u0430\u0442\u0435\u0433\u043e\u0440\u0438\u0438",
    eur: "\u20ac",
  },

  en: {
    phone: "Tel.: +371-24799533",
    email: "andrespa.riga@gmail.com",
    nav: {
      parMani: "About Me",
      kontakti: "Contacts",
      apmaksa: "Payment",
      konsultacija: "Consultation",
      sadarbiba: "Cooperation",
    },
    hero: {
      title: "ANDRE SPA",
      subtitle: "MASSAGE & SPA STUDIO IN RIGA",
      description: "A fully equipped and stylishly designed studio where highly qualified and professional massage is performed, as well as original author's techniques.",
      cta: "VIEW SERVICES",
    },
    categoriesTitle: "Our Services",
    categoriesSubtitle: "Choose the right procedure for you",
    categories: [
      {
        id: "klasiska",
        name: "CLASSIC MASSAGE",
        items: [
          { name: "Face and decollete massage", duration: "30 min.", price: "20" },
          { name: "Classic body massage", duration: "60 min.", price: "40" },
          { name: "Full classic massage", duration: "90 min.", price: "55" },
          { name: "Classic back massage", duration: "40 min.", price: "25" },
        ],
      },
      {
        id: "sporta",
        name: "SPORTS MASSAGE",
        items: [
          { name: "Back sports massage", duration: "40 min.", price: "30" },
          { name: "Sports massage", duration: "60 min.", price: "45" },
          { name: "Full body sports massage", duration: "90 min.", price: "65" },
        ],
      },
      {
        id: "relax",
        name: "RELAX & SPA PROCEDURES",
        items: [
          { name: 'Facial express massage "ANDRE"', duration: "30 min.", price: "20" },
          { name: "Honey massage", duration: "60 min.", price: "35" },
          { name: 'Relaxing body massage "ANDRE"', duration: "60 - 120 min.", price: "" },
          { name: 'SPA program "Cleopatra"', duration: "120 min.", price: "70" },
          { name: 'Face, head and decollete massage "ANDRE"', duration: "60 min.", price: "35" },
          { name: '"ANDRE Spa Royal"', duration: "90 min.", price: "60" },
          { name: 'Aroma massage "ANDRE"', duration: "60 - 120 min.", price: "" },
          { name: 'Chocolate massage "ANDRE"', duration: "60 - 90 min.", price: "" },
        ],
      },
      {
        id: "anticellulite",
        name: "ANTI-CELLULITE",
        items: [
          { name: 'Apparatus correction "Body Sculpt"', duration: "", price: "" },
          { name: 'Deep heating "Body Wrap"', duration: "15-60 min.", price: "" },
          { name: 'Manual massage "Slim Body"', duration: "60-90 min.", price: "" },
          { name: 'Honey massage with hot wrapping "HONEY SLIM and WRAP"', duration: "60-90 min.", price: "" },
        ],
      },
      {
        id: "limfodrenaza",
        name: "MANUAL LYMPHATIC DRAINAGE",
        items: [
          { name: "Full body lymphatic drainage massage", duration: "75 min.", price: "45" },
          { name: "Collar zone and arm lymphatic drainage massage", duration: "30 min.", price: "20" },
          { name: "Leg lymphatic drainage massage", duration: "30 min.", price: "20" },
          { name: "Face, decollete and head lymphatic drainage massage", duration: "30 min.", price: "20" },
          { name: "Back lymphatic drainage massage", duration: "30 min.", price: "20" },
        ],
      },
      {
        id: "davanu",
        name: "GIFT CARDS",
        items: [
          { name: '"ANDRE SPA" - Gift cards (Monetary value.)', duration: "", price: "25-150" },
          { name: "Face, head and decollete massage - Digital and physical gift cards", duration: "60 min.", price: "35" },
          { name: 'SPA program "Cleopatra" - Digital and physical gift cards', duration: "120 min.", price: "70" },
          { name: 'SPA program "Royal Trio" - Gift cards', duration: "60 min.", price: "35" },
          { name: 'SPA program "Orchid Paradise"', duration: "60 min.", price: "35" },
          { name: '"ANDRE Spa Royal" - Digital and physical gift cards', duration: "90 min.", price: "60" },
          { name: '"Aromatic relaxation for two"', duration: "90 min.", price: "90" },
          { name: 'Couples SPA Ritual "ANDRE"', duration: "90 min.", price: "120" },
        ],
      },
    ],
    about: {
      title: "About Me",
      content: [
        'I am the studio founder and massage therapist \u2014 Andrejs.',
        'I am an experienced massage therapist and certified spa specialist.',
        'Premium massage and original techniques, a stylishly designed studio with melodic background and aromatic fragrances that fill your relaxation atmosphere.',
        'Over the years of work, I have received hundreds of wonderful reviews from satisfied clients.',
        'My studio offers a comfortable environment and modern design, and I will always help you choose the right procedure if you have any doubts or questions.',
        'Professional massage is exactly what your body needs to relieve tension and restore energy.',
        'After the procedures you will have the opportunity to drink a cup of refreshing herbal tea or coffee.',
        'You will not only receive high-quality massage and effective relaxation, but also the opportunity to fully disconnect, improve your well-being and regain your zest for life.',
      ],
      founder: 'Studio founder and practicing massage therapist:',
      founderName: 'Andrejs Vorona.',
    },
    contacts: {
      title: "Contacts",
      salonName: 'MASSAGE SALON "ANDRESPA"',
      address: "RIGA, Imanta, Progresa street 6",
      addressLabel: "SALON ADDRESS:",
      schedule: "Mon.-Thu. (10:00 - 20:00)",
      scheduleLabel: 'MASSAGE SALON: ANDRE SPA :',
      phoneLabel: "PHONE:",
      phoneText: "Call or text SMS or Whatsapp: +371-24799533.",
      emailLabel: "E-MAIL:",
      emailText: "andrespa.riga@gmail.com",
    },
    payment: {
      title: "Payment",
      methods: [
        "1. Cash payment - in the salon (Riga, Imanta, Progresa street 6).",
        "2. Bank transfer - prepayment (invoice by e-mail).",
      ],
    },
    consultation: {
      title: "Consultation",
      subtitle: "Individual Solutions",
      studioInfo: '\u00a9 ANDRE SPA | AVDIMASSAGE.LV - MASSAGE STUDIO, RIGA. (Riga, Imanta, Progresa street 6)',
      contactText: 'Submit your request to andrespa.riga@gmail.com, Whatsapp or call +371-24799533.',
      offers: [
        '1. Register for a course of 5 massage sessions online and receive the sixth one for free.',
        '2. When prepaying for a subscription of 8-10 sessions (90 minutes), receive a 10% discount on each, as well as one free 30-minute session (for any procedure).',
        '3. Bring three friends for a massage and receive one session at half price.',
      ],
    },
    cooperation: {
      title: "Cooperation",
      subtitle: "Great offer!",
      offers: [
        '1. Register for a course of 5 massage sessions online and receive the sixth one for free.',
        '2. When prepaying for a subscription of 8-10 sessions (90 minutes), receive a 10% discount on each, as well as one free 30-minute session (for any procedure).',
        '3. Bring three friends for a massage and receive one session at half price.',
      ],
      studioInfo: '\u00a9 ANDRE SPA | AVDIMASSAGE.LV - SPA & MASSAGE SALON, RIGA. (CLASSIC AND SPORTS MASSAGE + WELLNESS PROCEDURES).',
      founderLine: 'Studio founder and chief practicing massage therapist:',
      founderName: 'Andrejs Vorona.',
      copyright: '\u00a9 ANDRE SPA | AVDIMASSAGE.LV. 2024 - 2026.',
    },
    footer: {
      social: "Our",
      rights: "\u00a9 ANDRE SPA | AVDIMASSAGE.LV. 2024 - 2026.",
      address: "Riga, Imanta, Progresa street 6",
    },
    sidebar: {
      locations: '"ANDRESPA" salon locations:',
      studio1: '1. MASSAGE STUDIO "ANDRESPA" (Riga, Imanta, Progresa street 6):',
      schedule1: 'MONDAY-THURSDAY: 10:00-20:00',
      scheduleNote: '(PLEASE CALL IN ADVANCE +371-24799533)',
      reserve: '2. BOOK YOUR FIRST MASSAGE:',
      reserveTime: 'ANDRE SPA, 00:00-24:00',
      whatsapp: '+371-24799533 (WhatsApp)',
      consult: '3. Consultations with a specialist or additional information about our services:',
      consultName: 'Andrejs - Massage therapist and SPA specialist.',
    },
    allCategories: "All Categories",
    eur: "\u20ac",
  },

  de: {
    phone: "Tel.: +371-24799533",
    email: "andrespa.riga@gmail.com",
    nav: {
      parMani: "\u00dcber mich",
      kontakti: "Kontakte",
      apmaksa: "Bezahlung",
      konsultacija: "Beratung",
      sadarbiba: "Zusammenarbeit",
    },
    hero: {
      title: "ANDRE SPA",
      subtitle: "MASSAGE- & SPA-STUDIO IN RIGA",
      description: "Ein voll ausgestattetes und stilvoll eingerichtetes Studio, in dem hochqualifizierte und professionelle Massage durchgef\u00fchrt wird, sowie originelle Autorentechniken.",
      cta: "DIENSTLEISTUNGEN ANSEHEN",
    },
    categoriesTitle: "Unsere Dienstleistungen",
    categoriesSubtitle: "W\u00e4hlen Sie das richtige Verfahren f\u00fcr Sie",
    categories: [
      {
        id: "klasiska",
        name: "KLASSISCHE MASSAGE",
        items: [
          { name: "Gesichts- und Dekollet\u00e9-Massage", duration: "30 Min.", price: "20" },
          { name: "Klassische K\u00f6rpermassage", duration: "60 Min.", price: "40" },
          { name: "Volle klassische Massage", duration: "90 Min.", price: "55" },
          { name: "Klassische R\u00fccken\u00admassage", duration: "40 Min.", price: "25" },
        ],
      },
      {
        id: "sporta",
        name: "SPORTMASSAGE",
        items: [
          { name: "R\u00fccken-Sportmassage", duration: "40 Min.", price: "30" },
          { name: "Sportmassage", duration: "60 Min.", price: "45" },
          { name: "Ganzk\u00f6rper-Sportmassage", duration: "90 Min.", price: "65" },
        ],
      },
      {
        id: "relax",
        name: "RELAX & SPA BEHANDLUNGEN",
        items: [
          { name: 'Gesichts-Express-Massage "ANDRE"', duration: "30 Min.", price: "20" },
          { name: "Honigmassage", duration: "60 Min.", price: "35" },
          { name: 'Entspannende K\u00f6rpermassage "ANDRE"', duration: "60 - 120 Min.", price: "" },
          { name: 'SPA-Programm "Kleopatra"', duration: "120 Min.", price: "70" },
          { name: 'Gesichts-, Kopf- und Dekollet\u00e9-Massage "ANDRE"', duration: "60 Min.", price: "35" },
          { name: '"ANDRE Spa Royal"', duration: "90 Min.", price: "60" },
          { name: 'Aromamassage "ANDRE"', duration: "60 - 120 Min.", price: "" },
          { name: 'Schokoladenmassage "ANDRE"', duration: "60 - 90 Min.", price: "" },
        ],
      },
      {
        id: "anticellulite",
        name: "ANTI-CELLULITE",
        items: [
          { name: 'Apparative Korrektur "Body Sculpt"', duration: "", price: "" },
          { name: 'Tiefen\u00adw\u00e4rmung "Body Wrap"', duration: "15-60 Min.", price: "" },
          { name: 'Manuelle Massage "Slim Body"', duration: "60-90 Min.", price: "" },
          { name: 'Honigmassage mit Hei\u00dfwickel "HONEY SLIM and WRAP"', duration: "60-90 Min.", price: "" },
        ],
      },
      {
        id: "limfodrenaza",
        name: "MANUELLE LYMPHDRAINAGE",
        items: [
          { name: "Ganzk\u00f6rper-Lymphdrainage-Massage", duration: "75 Min.", price: "45" },
          { name: "Kragenzone und Arm-Lymphdrainage", duration: "30 Min.", price: "20" },
          { name: "Bein-Lymphdrainage-Massage", duration: "30 Min.", price: "20" },
          { name: "Gesichts-, Dekollet\u00e9- und Kopf-Lymphdrainage", duration: "30 Min.", price: "20" },
          { name: "R\u00fccken-Lymphdrainage-Massage", duration: "30 Min.", price: "20" },
        ],
      },
      {
        id: "davanu",
        name: "GESCHENKKARTEN",
        items: [
          { name: '"ANDRE SPA" - Geschenkkarten (Geldwert.)', duration: "", price: "25-150" },
          { name: "Gesichts-, Kopf- und Dekollet\u00e9-Massage - Digitale und physische Geschenkkarten", duration: "60 Min.", price: "35" },
          { name: 'SPA-Programm "Kleopatra" - Digitale und physische Geschenkkarten', duration: "120 Min.", price: "70" },
          { name: 'SPA-Programm "K\u00f6nigliches Trio" - Geschenkkarten', duration: "60 Min.", price: "35" },
          { name: 'SPA-Programm "Orchideenparadies"', duration: "60 Min.", price: "35" },
          { name: '"ANDRE Spa Royal" - Digitale und physische Geschenkkarten', duration: "90 Min.", price: "60" },
          { name: '"Aromatische Entspannung f\u00fcr zwei"', duration: "90 Min.", price: "90" },
          { name: 'Paar-SPA-Ritual "ANDRE"', duration: "90 Min.", price: "120" },
        ],
      },
    ],
    about: {
      title: "\u00dcber mich",
      content: [
        'Ich bin der Studiogr\u00fcnder und Masseur \u2014 Andrejs.',
        'Ich bin ein erfahrener Masseur und zertifizierter Spa-Spezialist.',
        'Premium-Massage und Autorentechnik, stilvoll eingerichtetes Studio mit melodischem Hintergrund und aromatischen D\u00fcften, die Ihre Entspannungsatmosph\u00e4re erf\u00fcllen.',
        'Im Laufe der Jahre habe ich Hunderte von wunderbaren Bewertungen von zufriedenen Kunden erhalten.',
        'Mein Studio bietet eine komfortable Umgebung und modernes Design, und ich werde Ihnen immer helfen, das richtige Verfahren zu w\u00e4hlen.',
        'Professionelle Massage ist genau das, was Ihr K\u00f6rper braucht, um Spannungen zu l\u00f6sen und Energie wiederherzustellen.',
        'Nach den Behandlungen haben Sie die M\u00f6glichkeit, eine Tasse erfrischenden Kr\u00e4utertee oder Kaffee zu trinken.',
        'Sie erhalten nicht nur eine hochwertige Massage und effektive Entspannung, sondern auch die M\u00f6glichkeit, vollst\u00e4ndig abzuschalten, Ihr Wohlbefinden zu verbessern und Lebensfreude zur\u00fcckzugewinnen.',
      ],
      founder: 'Studiogr\u00fcnder und praktizierender Masseur:',
      founderName: 'Andrejs Vorona.',
    },
    contacts: {
      title: "Kontakte",
      salonName: 'MASSAGESALON "ANDRESPA"',
      address: "RIGA, Imanta, Progresa Stra\u00dfe 6",
      addressLabel: "SALONADRESSE:",
      schedule: "Mo.-Do. (10:00 - 20:00)",
      scheduleLabel: 'MASSAGESALON: ANDRE SPA :',
      phoneLabel: "TELEFON:",
      phoneText: "Rufen Sie an oder schreiben Sie SMS oder Whatsapp: +371-24799533.",
      emailLabel: "E-MAIL:",
      emailText: "andrespa.riga@gmail.com",
    },
    payment: {
      title: "Bezahlung",
      methods: [
        "1. Barzahlung - im Salon (Riga, Imanta, Progresa Stra\u00dfe 6).",
        "2. \u00dcberweisung - Vorauszahlung (Rechnung per E-Mail).",
      ],
    },
    consultation: {
      title: "Beratung",
      subtitle: "Individuelle L\u00f6sungen",
      studioInfo: '\u00a9 ANDRE SPA | AVDIMASSAGE.LV - MASSAGESTUDIO, RIGA. (Riga, Imanta, Progresa Stra\u00dfe 6)',
      contactText: 'Senden Sie Ihre Anfrage an andrespa.riga@gmail.com, Whatsapp oder rufen Sie +371-24799533 an.',
      offers: [
        '1. Registrieren Sie sich f\u00fcr einen Kurs von 5 Massagesitzungen online und erhalten Sie die sechste kostenlos.',
        '2. Bei Vorauszahlung eines Abonnements f\u00fcr 8-10 Sitzungen (90 Minuten) erhalten Sie 10% Rabatt auf jede sowie eine kostenlose 30-Minuten-Sitzung (f\u00fcr jedes Verfahren).',
        '3. Bringen Sie drei Freunde zur Massage mit und erhalten Sie eine Sitzung zum halben Preis.',
      ],
    },
    cooperation: {
      title: "Zusammenarbeit",
      subtitle: "Tolles Angebot!",
      offers: [
        '1. Registrieren Sie sich f\u00fcr einen Kurs von 5 Massagesitzungen online und erhalten Sie die sechste kostenlos.',
        '2. Bei Vorauszahlung eines Abonnements f\u00fcr 8-10 Sitzungen (90 Minuten) erhalten Sie 10% Rabatt auf jede sowie eine kostenlose 30-Minuten-Sitzung (f\u00fcr jedes Verfahren).',
        '3. Bringen Sie drei Freunde zur Massage mit und erhalten Sie eine Sitzung zum halben Preis.',
      ],
      studioInfo: '\u00a9 ANDRE SPA | AVDIMASSAGE.LV - SPA & MASSAGESALON, RIGA. (KLASSISCHE UND SPORTMASSAGE + WELLNESS-BEHANDLUNGEN).',
      founderLine: 'Studiogr\u00fcnder und leitender praktizierender Masseur:',
      founderName: 'Andrejs Vorona.',
      copyright: '\u00a9 ANDRE SPA | AVDIMASSAGE.LV. 2024 - 2026.',
    },
    footer: {
      social: "Unsere",
      rights: "\u00a9 ANDRE SPA | AVDIMASSAGE.LV. 2024 - 2026.",
      address: "Riga, Imanta, Progresa Stra\u00dfe 6",
    },
    sidebar: {
      locations: 'Standorte der "ANDRESPA" Salons:',
      studio1: '1. MASSAGESTUDIO "ANDRESPA" (Riga, Imanta, Progresa Stra\u00dfe 6):',
      schedule1: 'MONTAG-DONNERSTAG: 10:00-20:00',
      scheduleNote: '(BITTE RUFEN SIE VORHER AN +371-24799533)',
      reserve: '2. BUCHEN SIE IHRE ERSTE MASSAGE:',
      reserveTime: 'ANDRE SPA, 00:00-24:00',
      whatsapp: '+371-24799533 (WhatsApp)',
      consult: '3. Beratungen mit einem Spezialisten oder zus\u00e4tzliche Informationen \u00fcber unsere Dienstleistungen:',
      consultName: 'Andrejs - Masseur und SPA-Spezialist.',
    },
    allCategories: "Alle Kategorien",
    eur: "\u20ac",
  },
};

export default translations;
