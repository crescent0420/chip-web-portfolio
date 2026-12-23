import type { Dict } from './en'

/** Kinyarwanda. Same shape as en.ts. To be checked by a native speaker in the team. */
export const rw: Dict = {
  lang: { name: 'Kinyarwanda', short: 'RW', switchLabel: 'Ururimi' },

  common: {
    skip: 'Jya ku bikubiyemo',
    nav: { home: 'Ahabanza', work: 'Ibyo twakoze', services: 'Serivisi', about: 'Abo turi bo', contact: 'Twandikire', privacy: 'Ubuzima bwite' },
    cta: 'Tuganire ku mushinga wawe',
    newTab: '(bifungukira mu idirishya rishya)',
    openMenu: 'Fungura menu',
    closeMenu: 'Funga menu',
    mainNav: 'Menu nyamukuru',
    mobileNav: 'Menu ya telefone',
    emailUs: 'Twandikire kuri imeri:',
    backToTop: 'Subira hejuru',
    homeLink: (company) => `${company}, ahabanza`,
    toDark: 'Hindura ibara ry’umwijima',
    toLight: 'Hindura ibara ry’urumuri',
  },

  meta: {
    tagline: 'Ikoranabuhanga rikemura ibibazo nyakuri',
    description:
      'CHIP Solutions ni itsinda rito ry’urubyiruko mu ikoranabuhanga mu Rwanda, ritanga ubufasha mu by’ikoranabuhanga, rikora imbuga za interineti, porogaramu za telefone na porogaramu zihariye ku bantu ku giti cyabo, ibigo n’imiryango.',
    work: { title: 'Ibyo twakoze', description: 'Imishinga itsinda rya CHIP Solutions ryakoreye hamwe, n’ibyo buri munyamuryango yakoze ku giti cye.' },
    services: { title: 'Serivisi', description: 'Ubufasha mu ikoranabuhanga, imbuga za interineti, porogaramu za telefone, porogaramu zihariye, amakuru n’inama mu ikoranabuhanga i Kigali.' },
    about: { title: 'Abo turi bo', description: 'Menya abantu bane bagize CHIP Solutions n’uko dukora.' },
    contact: { title: 'Twandikire', description: 'Bwira CHIP Solutions umushinga wawe cyangwa ikibazo cy’ikoranabuhanga. Dusubiza mu minsi ibiri y’akazi.' },
    privacy: { title: 'Ubuzima bwite', description: 'Uko urubuga rwa CHIP Solutions rufata amakuru yawe.' },
    notFound: { title: 'Ipaji ntiyabonetse', description: 'Ipaji washakaga ntiyabonetse.' },
  },

  home: {
    eyebrow: 'Itsinda ritanga serivisi z’ikoranabuhanga',
    headline: ['Ikoranabuhanga rifatika', 'ku bibazo', 'ufite koko.'],
    intro: (company) =>
      `${company} ni itsinda ry’abantu bane rikora imbuga za interineti, porogaramu za telefone na porogaramu zihariye, kandi rigafasha mudasobwa n’izindi sisitemu gukora neza, ku bantu n’imiryango yo mu Rwanda.`,
    builtFor: 'Twubakira',
    audiences: ['abantu ku giti cyabo.', 'ubucuruzi buciriritse.', 'ibigo bitangiye.', 'imiryango y’abaturage.'],
    explore: 'Reba ibyo twakoze',
    whatWeDo: 'Ibyo dukora',
    servicesEyebrow: 'Serivisi',
    servicesTitle: 'Uburyo butandatu bwo kugufasha.',
    servicesText: 'Kuva ku gukora imashini isohora impapuro yo mu biro, kugeza ku gukora sisitemu ubucuruzi bwawe bwishingikirizaho.',
    workEyebrow: 'Ibyo twakoze',
    workTitle: 'Twabyubakiye hamwe, birakoreshwa koko.',
    seeAllWork: 'Reba ibyo twakoze byose',
    teamEyebrow: 'Itsinda',
    teamTitle: 'Abantu bane, itsinda rimwe.',
    teamText: 'Abakora porogaramu, abafasha mu ikoranabuhanga n’abashinzwe umutekano, dukorera hamwe.',
    meetTeam: 'Menya itsinda',
    processEyebrow: 'Uko dukora',
    processTitle: 'Byoroshye, bisobanutse, intambwe ku yindi.',
  },

  services: {
    eyebrow: 'Serivisi',
    title: 'Ibyo dukora.',
    intro: 'Serivisi esheshatu, itsinda rimwe. Tubwire ikibazo, tuzakubwira mu kuri iyikubereye, cyangwa niba nta n’imwe ukeneye.',
    listLabel: 'Serivisi zacu',
    forExample: 'Urugero',
    askAbout: (service) => `Baza ibijyanye na: ${service}`,
    items: {
      'it-support': {
        title: 'Ubufasha mu ikoranabuhanga',
        summary: 'Gukora ibikoresho byapfuye, gushyiramo porogaramu na sisitemu, n’ubufasha bwa buri munsi.',
        description:
          'Dushyiraho, dukora kandi twita kuri mudasobwa, imashini zisohora impapuro n’imiyoboro mito yo mu biro, dushyiramo kandi tuvugurura porogaramu, kandi tugufasha igihe hari ikidakora.',
        examples: ['Gukora mudasobwa zigendanwa n’izo ku meza', 'Gushyiramo Windows n’izindi porogaramu', 'Wi-Fi n’umuyoboro wo mu biro'],
      },
      'web-development': {
        title: 'Gukora imbuga za interineti',
        summary: 'Imbuga z’ibigo n’iz’umuntu ku giti cye, amaduka yo kuri interineti na porogaramu zo kuri interineti.',
        description:
          'Imbuga na porogaramu zihuta kandi zikora neza kuri telefone, kuva ku rubuga rworoshye rw’ikigo kugeza kuri sisitemu yo gufata imyanya cyangwa gutumiza ifite ububiko bwayo bw’amakuru.',
        examples: ['Imbuga z’ibigo n’iz’umuntu ku giti cye', 'Porogaramu zo gufata imyanya no gutumiza', 'Amaduka yo kuri interineti'],
      },
      'mobile-development': {
        title: 'Gukora porogaramu za telefone',
        summary: 'Porogaramu za Android na iOS zihindura imirimo ikorwa n’intoki ibikoresho byoroshye.',
        description:
          'Porogaramu za Android na iOS zikozwe rimwe, ku buryo ifishi y’impapuro, itsinda rya WhatsApp cyangwa ikayi bihinduka igikoresho abantu bakoresha aho ari ho hose.',
        examples: ['Porogaramu z’ibirori no gufata imyanya', 'Gukusanya amakuru ku murima', 'Porogaramu z’abanyamuryango cyangwa abakiriya'],
      },
      'custom-software': {
        title: 'Porogaramu zihariye',
        summary: 'Sisitemu zo gucunga n’ibikoresho bikozwe hakurikijwe uko usanzwe ukora.',
        description:
          'Iyo porogaramu zisanzwe zitakubereye, twubaka sisitemu ikurikije uko itsinda ryawe risanzwe rikora, buri wese akabona ibimureba.',
        examples: ['Gucunga ububiko n’ibicuruzwa', 'Amakuru y’abanyamuryango, abanyeshuri cyangwa abakiriya', 'Imbonerahamwe z’imbere mu kigo'],
      },
      'data-solutions': {
        title: 'Ububiko bw’amakuru n’amakuru',
        summary: 'Ububiko bw’amakuru buteguye neza, raporo n’amakuru wakwizera.',
        description:
          'Dutegura ububiko bw’amakuru, duhuriza hamwe imbonerahamwe zitatanye, dusukura amakuru asanzwe kandi tukayahindura raporo ushobora gukoresha koko.',
        examples: ['Gutegura ububiko bw’amakuru', 'Kuva ku mbonerahamwe ujya ku bubiko bw’amakuru', 'Raporo n’imbonerahamwe z’incamake'],
      },
      consulting: {
        title: 'Inama mu ikoranabuhanga no kwimukira ku ikoranabuhanga',
        summary: 'Inama z’ukuri ku ikoranabuhanga rijyanye n’ibyo ukeneye n’ingengo y’imari yawe.',
        description:
          'Mbere y’uko ukoresha amafaranga, tugufasha guhitamo: porogaramu iyihe, ibikoresho ibihe, ndetse niba koko ukeneye ikintu gishya.',
        examples: ['Guhitamo porogaramu n’ibikoresho', 'Gutegura urubuga cyangwa porogaramu', 'Kuva ku mpapuro ujya kuri interineti'],
      },
    },
  },

  process: [
    { title: 'Kumva', text: 'Dutangirira ku kibazo cyawe, aho gutangirira ku ikoranabuhanga. Guhamagara gato cyangwa gusura birahagije.' },
    { title: 'Gutegura', text: 'Uhabwa gahunda yanditse isobanutse: icyo tuzubaka, igihe bizatwara n’ikiguzi cyabyo.' },
    { title: 'Kubaka', text: 'Ugenda ubona ibice bikora uko dutera imbere, bityo impinduka zigakorwa kare, aho gutegereza ko birangira.' },
    { title: 'Gutangiza no gukurikirana', text: 'Turabishyira ahagaragara, twereka itsinda ryawe uko bikoreshwa, kandi tugakomeza kuboneka mu gukosora.' },
  ],

  about: {
    eyebrow: 'Abo turi bo',
    title: 'Turi bande.',
    intro: (company, city) =>
      `${company} ni itsinda rito ry’urubyiruko mu ikoranabuhanga rikorera i ${city}. Turi abanyeshuri n’abatangiye umwuga wo gukora porogaramu, kandi twamaze kubaka no gushyira ahagaragara sisitemu nyakuri turi kumwe.`,
    chip: 'Nka “chip” iri mu kirango cyacu, dushaka kuba agace gato gatuma ibindi byose bikora: urubuga, porogaramu, ububiko bw’amakuru cyangwa mudasobwa igomba kuba ikora ku wa mbere mu gitondo.',
    teamEyebrow: 'Itsinda',
    teamTitle: 'Abantu muzavugana.',
    processEyebrow: 'Uko dukora',
    processTitle: 'Byoroshye, bisobanutse, intambwe ku yindi.',
  },

  team: {
    photoOf: (name) => `Ifoto ya ${name}`,
    profileSoon: 'Umwirondoro uraza vuba',
    linksOf: (name) => `Imiyoboro ya ${name}`,
    linkLabels: { GitHub: 'GitHub', LinkedIn: 'LinkedIn', Portfolio: 'Portfolio', Résumé: 'CV' },
  },

  work: {
    eyebrow: 'Ibyo twakoze',
    title: 'Imishinga yacu.',
    intro: 'Ibyo twubatse turi itsinda. Buri mushinga uri hano ni nyakuri, kandi ushobora kuwufungura ukawugerageza.',
    teamProjects: 'Imishinga y’itsinda',
    ownEyebrow: 'Ibyo buri wese yakoze',
    ownTitle: 'Buri wese ku giti cye.',
    ownText: 'Buri munyamuryango yubaka n’ibye ku giti cye. Fungura umushinga uwo ari wo wose wirebere.',
    workOf: (name) => `Ibyo ${name} yakoze`,
    linkKinds: { 'Live site': 'Urubuga', Source: 'Kode', Résumé: 'CV' },
  },

  project: {
    status: { Live: 'Urakora', Complete: 'Warangiye', 'In progress': 'Uracyakorwa' },
    builtWith: 'Ikoranabuhanga',
    team: 'Itsinda',
    caseStudy: (name) => `Inkuru y’umushinga ${name}`,
    problem: 'Ikibazo',
    whatWeDid: 'Ibyo twakoze',
    result: 'Umusaruro',
    items: {
      inzira: {
        origin: 'Watangiye ari umushinga wa Team CHIP mu irushanwa rya hackathon',
        summary:
          'Abasura Kigali bavuga igihe bafite n’ibyo bakunda; Inzira ikabategurira urugendo rw’ibikorwa byo mu karere bihuje n’icyo gihe, bakanafata umwanya.',
        built: [
          'Gutegura urugendo n’igihe bifata hagati y’aho uhagarara',
          'Gufata umwanya ako kanya, ugahabwa kode werekana ku muryango',
          'Ahagenewe abakira abashyitsi n’abayobozi: ibikorwa, iminsi y’ikiruhuko, kwakira, amafaranga yinjiye',
        ],
        visit: 'Sura Inzira',
        imageAlt: 'Ipaji ibanza ya Inzira: “Kigali, between your meetings” n’ifishi yo gutegura urugendo.',
        problem:
          'Abasura Kigali baje mu kazi bakunze kugira amasaha make y’ubusa hagati y’inama, ariko nta buryo bworoshye bwo kuyakoresha: ibikorwa byo mu karere biragoye kubibona, kubihuza na gahunda, kandi akenshi bifatirwa umwanya kuri telefone cyangwa ubutumwa.',
        approach: [
          'Watangiye ari igitekerezo cya Team CHIP mu irushanwa rya hackathon, ukorerwa ku rubuga rwakira porogaramu.',
          'Twawubatse bundi bushya nka porogaramu yacu ya Django na PostgreSQL, kugira ngo twigenzurire amakuru, amategeko n’ikiguzi.',
          'Twabanje kwandika ibikenewe, gutegura ububiko bw’amakuru na API, hanyuma twubaka tunagerageza intambwe ku yindi.',
          'Abashyitsi bategura urugendo rujyanye n’igihe bafite, bagafata umwanya ako kanya bagahabwa itike ifite QR code; abakira abashyitsi barasaba, bakemezwa n’umuyobozi, hanyuma bagashyiraho ibikorwa byabo bagasikana amatike ku muryango.',
        ],
        result: [
          'Urakora kuva mu Kuboza 2026, ufite konti z’igerageza z’uwakira abashyitsi n’umuyobozi.',
          'Ibizamini byikora birenga 700 bikorwa kuri buri mpinduka mbere y’uko ijya ahagaragara.',
          'Amatike yageragerejwe kuri telefone nyakuri, harimo no gusikana QR code ku muryango.',
        ],
      },
    },
  },

  contact: {
    eyebrow: 'Twandikire',
    title: 'Reka tuganire.',
    side: 'Tubwire mu magambo make icyo ukeneye. Dusubiza mu minsi ibiri y’akazi, akenshi mbere yaho.',
    otherWays: 'Ubundi buryo bwo kutugeraho',
    email: 'Imeri',
    phone: 'Telefone',
    whatsapp: 'WhatsApp',
    basedIn: 'Dukorera',
  },

  form: {
    requiredBefore: 'Ahari',
    requiredStar: 'akanyenyeri',
    requiredAfter: 'ni ngombwa kuhuzuza.',
    name: 'Amazina yawe',
    email: 'Imeri',
    phone: 'Telefone cyangwa WhatsApp',
    service: 'Ukeneye iki?',
    optional: '(si ngombwa)',
    notSure: 'Simbizi neza',
    other: 'Ikindi',
    message: 'Tubwire ibirambuye',
    placeholder: 'Ikibazo ni ikihe, kandi umusaruro mwiza wasa ute?',
    send: 'Ohereza ubutumwa',
    sending: 'Biroherezwa…',
    detailsNote: 'Amakuru yawe tuyakoresha gusa mu kugusubiza.',
    sentTitle: 'Ubutumwa bwoherejwe.',
    sendAnother: 'Ohereza ubundi butumwa',
    unreachable: 'Ntitwashoboye kugera kuri seriveri.',
    emailInstead: 'Twandikire kuri',
    codes: {
      SENT: 'Murakoze! Tuzabasubiza mu minsi ibiri y’akazi.',
      INVALID_JSON: 'Habaye ikibazo ku ifishi. Ongera ugerageze.',
      VALIDATION_ERROR: 'Reba neza ahagaragajwe.',
      METHOD_NOT_ALLOWED: 'Habaye ikibazo ku ifishi. Ongera ugerageze.',
      PAYLOAD_TOO_LARGE: 'Ubutumwa bwawe ni burebure cyane.',
      UNSUPPORTED_MEDIA_TYPE: 'Habaye ikibazo ku ifishi. Ongera ugerageze.',
      RATE_LIMITED: 'Ubutumwa bwinshi cyane buvuye ku murongo wawe. Ongera ugerageze nyuma.',
      EMAIL_FAILED: 'Ntitwashoboye kohereza ubutumwa bwawe ubu.',
      NOT_CONFIGURED: 'Ifishi yo kutwandikira ntiboneka ubu.',
      SERVER_ERROR: 'Habaye ikibazo iwacu.',
    },
    errors: {
      'Enter your name.': 'Andika amazina yawe.',
      'Enter your name (at least 2 characters).': 'Andika amazina yawe (nibura inyuguti 2).',
      'Keep your name under 100 characters.': 'Amazina ntagomba kurenza inyuguti 100.',
      'Enter your email address.': 'Andika imeri yawe.',
      'This email address is too long.': 'Iyi meri ni ndende cyane.',
      'Enter a valid email address.': 'Andika imeri nyayo.',
      'Enter a valid phone number.': 'Andika nimero ya telefone nyayo.',
      'Keep the phone number under 30 characters.': 'Nimero ya telefone ntigomba kurenza inyuguti 30.',
      'Use only digits, spaces and + - ( ).': 'Koresha imibare, imyanya na + - ( ) gusa.',
      'Choose a service from the list.': 'Hitamo serivisi iri ku rutonde.',
      'Write a message.': 'Andika ubutumwa.',
      'Tell us a little more (at least 10 characters).': 'Tubwire birambuye gato (nibura inyuguti 10).',
      'Keep your message under 5,000 characters.': 'Ubutumwa ntibugomba kurenza inyuguti 5.000.',
    },
  },

  notFound: {
    eyebrow: 'Ikosa 404',
    headline: ['Ipaji', 'ntiyabonetse.'],
    text: 'Ipaji ushaka yimuwe cyangwa ntiyigeze ibaho. Dore aho wakomereza.',
    home: 'Subira ahabanza',
    work: 'Reba ibyo twakoze',
    contact: 'Twandikire',
  },

  privacy: {
    eyebrow: 'Ubuzima bwite',
    title: 'Politiki y’ubuzima bwite.',
    updated: 'Byavuguruwe bwa nyuma: 23 Ukuboza 2026. Muri make: ibyo utwoherereje tubikoresha gusa mu kugusubiza.',
    formTitle: 'Ifishi yo kutwandikira',
    form: (email) =>
      `Iyo wohereje ifishi, amazina yawe, imeri yawe, nimero ya telefone (si ngombwa), serivisi wahisemo n’ubutumwa bwawe byoherezwa kuri imeri y’itsinda (${email}) binyuze kuri Resend, ikigo kitwoherereza imeri. Urubuga kandi rubika kopi yabwo mu bubiko bwacu bw’amakuru buri kuri Neon, kugira ngo itsinda ribone kandi risubize ubutumwa bwose ahantu hamwe. Itsinda ryacu ryonyine ni ryo rishobora kubufungura, rikoresheje ijambo ry’ibanga. Ubutumwa tububika gusa igihe tubukeneye ngo tuvugane nawe, hanyuma tukabusiba.`,
    statsTitle: 'Imibare y’abasura urubuga',
    stats:
      'Tubara abasura amapaji dukoresheje Vercel Web Analytics kugira ngo tumenye amapaji afite akamaro. Ntikoresha cookies, kandi imibare ntihuzwa nawe cyangwa na aderesi yawe ya IP: yandika gusa ipaji, urubuga waturutseho, igihugu, mushakisha n’ubwoko bw’igikoresho, kandi yibagirwa buri gusura nyuma y’amasaha 24. Ntishobora kugukurikira ku zindi mbuga.',
    notTitle: 'Ibyo tudakora',
    not: 'Ntitugurisha cyangwa ngo dusangize abandi amakuru yawe, ntitukongera ku rutonde rwo kohererezwa ubutumwa, kandi ntidukoresha cookies. Ibyo wahisemo ku ibara (urumuri cyangwa umwijima) no ku rurimi bibikwa gusa muri mushakisha yawe. Urubuga rukura imyandikire kuri Google Fonts, ibona aderesi yawe ya IP nk’urundi rubuga rwose usura.',
    choicesTitle: 'Uburenganzira bwawe',
    choices: 'Kugira ngo urebe, ukosore cyangwa usibe ibyo watwoherereje, twandikire kuri',
  },

  footer: {
    eyebrow: 'Ufite ikibazo gikwiye gukemurwa?',
    big: 'Reka tuganire ku byo ukeneye.',
    blurb: 'Itsinda ry’ikoranabuhanga rikura mu Rwanda, rikoresha porogaramu n’ikoranabuhanga mu gukemura ibibazo bifatika.',
    explore: 'Sura',
    services: 'Serivisi',
    contact: 'Twandikire',
    rights: (year, company) => `© ${year} ${company}. Uburenganzira bwose burabitswe.`,
  },
}
