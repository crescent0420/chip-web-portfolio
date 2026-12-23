import type { Dict } from './en'

/** French. Same shape as en.ts. */
export const fr: Dict = {
  lang: { name: 'Français', short: 'FR', switchLabel: 'Langue' },

  common: {
    skip: 'Aller au contenu',
    nav: { home: 'Accueil', work: 'Réalisations', services: 'Services', about: 'À propos', contact: 'Contact', privacy: 'Confidentialité' },
    cta: 'Parlez-nous de votre projet',
    newTab: '(s’ouvre dans un nouvel onglet)',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    mainNav: 'Principale',
    mobileNav: 'Mobile',
    emailUs: 'Écrivez-nous :',
    backToTop: 'Retour en haut',
    homeLink: (company) => `${company}, accueil`,
    toDark: 'Passer en mode sombre',
    toLight: 'Passer en mode clair',
  },

  meta: {
    tagline: 'Des solutions technologiques concrètes pour de vrais problèmes',
    description:
      'CHIP Solutions est une jeune équipe technologique au Rwanda : support informatique, développement web et mobile et logiciels sur mesure pour les particuliers, les entreprises et les organisations.',
    work: { title: 'Réalisations', description: 'Les projets réalisés ensemble par l’équipe CHIP Solutions, et les travaux de chaque membre.' },
    services: { title: 'Services', description: 'Support informatique, développement web et mobile, logiciels sur mesure, données et conseil informatique à Kigali.' },
    about: { title: 'À propos', description: 'Les quatre personnes derrière CHIP Solutions et notre façon de travailler.' },
    contact: { title: 'Contact', description: 'Parlez à CHIP Solutions de votre projet ou de votre problème informatique. Réponse sous deux jours ouvrables.' },
    privacy: { title: 'Confidentialité', description: 'Comment le site de CHIP Solutions traite vos informations.' },
    notFound: { title: 'Page introuvable', description: 'La page que vous cherchez est introuvable.' },
  },

  home: {
    eyebrow: 'Équipe de services technologiques',
    headline: ['Des solutions concrètes', 'pour les problèmes', 'que vous avez vraiment.'],
    intro: (company) =>
      `${company} est une équipe de quatre personnes qui crée des sites web, des applications mobiles et des logiciels sur mesure, et qui assure le bon fonctionnement des ordinateurs et des systèmes, pour les particuliers et les organisations au Rwanda.`,
    builtFor: 'Pensé pour',
    audiences: ['les particuliers.', 'les petites entreprises.', 'les start-up.', 'les associations.'],
    explore: 'Voir nos réalisations',
    whatWeDo: 'Ce que nous faisons',
    servicesEyebrow: 'Services',
    servicesTitle: 'Six façons de vous aider.',
    servicesText: 'De la réparation de l’imprimante du bureau au système sur lequel repose votre activité.',
    workEyebrow: 'Nos réalisations',
    workTitle: 'Construit ensemble, utilisé pour de vrai.',
    seeAllWork: 'Toutes nos réalisations',
    teamEyebrow: 'L’équipe',
    teamTitle: 'Quatre personnes, une équipe.',
    teamText: 'Développeurs, support informatique et sécurité, côte à côte.',
    meetTeam: 'Découvrir l’équipe',
    processEyebrow: 'Notre méthode',
    processTitle: 'Simple, clair, étape par étape.',
  },

  services: {
    eyebrow: 'Services',
    title: 'Ce que nous faisons.',
    intro: 'Six services, une seule équipe. Décrivez-nous le problème et nous vous dirons honnêtement lequel vous convient, ou si vous n’en avez besoin d’aucun.',
    listLabel: 'Nos services',
    forExample: 'Par exemple',
    askAbout: (service) => `Demander : ${service.toLowerCase()}`,
    items: {
      'it-support': {
        title: 'Support informatique et technique',
        summary: 'Réparation de matériel, installation de logiciels et de systèmes, et aide informatique au quotidien.',
        description:
          'Nous installons, réparons et entretenons ordinateurs, imprimantes et petits réseaux de bureau, installons et mettons à jour les logiciels, et intervenons quand quelque chose ne fonctionne plus.',
        examples: ['Réparation d’ordinateurs portables et de bureau', 'Installation de Windows et de logiciels', 'Wi-Fi et réseau de bureau'],
      },
      'web-development': {
        title: 'Développement web',
        summary: 'Sites d’entreprise et portfolios, boutiques en ligne et applications web.',
        description:
          'Des sites et applications web rapides qui fonctionnent bien sur téléphone, de la simple page d’entreprise au système de réservation ou de commande avec sa propre base de données.',
        examples: ['Sites d’entreprise et portfolios', 'Applications de réservation et de commande', 'Boutiques en ligne'],
      },
      'mobile-development': {
        title: 'Développement d’applications mobiles',
        summary: 'Applications Android et iOS qui transforment les tâches manuelles en outils simples.',
        description:
          'Des applications Android et iOS à partir d’un seul code, pour qu’un formulaire papier, un groupe WhatsApp ou un cahier devienne un outil utilisable partout.',
        examples: ['Applications d’événements et de réservation', 'Collecte de données sur le terrain', 'Applications pour membres ou clients'],
      },
      'custom-software': {
        title: 'Logiciels sur mesure',
        summary: 'Systèmes de gestion et outils conçus autour de votre façon de travailler.',
        description:
          'Quand un logiciel standard ne convient pas, nous construisons un système autour de la façon dont votre équipe travaille déjà, où chacun voit ce qui le concerne.',
        examples: ['Gestion des stocks et des ventes', 'Dossiers des membres, élèves ou clients', 'Tableaux de bord internes'],
      },
      'data-solutions': {
        title: 'Bases de données et données',
        summary: 'Des bases de données bien structurées, des rapports et des données fiables.',
        description:
          'Nous concevons des bases de données, réunissons des tableurs éparpillés en un seul endroit, nettoyons les données existantes et en faisons des rapports réellement utiles.',
        examples: ['Conception de bases de données', 'Des tableurs vers une base de données', 'Rapports et tableaux de bord'],
      },
      consulting: {
        title: 'Conseil informatique et transformation numérique',
        summary: 'Des conseils honnêtes sur la technologie adaptée à vos besoins et à votre budget.',
        description:
          'Avant que vous ne dépensiez, nous vous aidons à choisir : quel logiciel, quel matériel, et si vous avez vraiment besoin de quelque chose de nouveau.',
        examples: ['Choisir logiciels et matériel', 'Préparer un site ou une application', 'Passer du papier au numérique'],
      },
    },
  },

  process: [
    { title: 'Écouter', text: 'Nous partons de votre problème, pas d’une technologie. Un court appel ou une visite suffit.' },
    { title: 'Planifier', text: 'Vous recevez un plan écrit clair : ce que nous allons construire, en combien de temps et pour quel coût.' },
    { title: 'Construire', text: 'Vous voyez des versions qui fonctionnent au fur et à mesure : les changements se font tôt, pas après le lancement.' },
    { title: 'Lancer et accompagner', text: 'Nous mettons en ligne, formons votre équipe et restons disponibles pour les corrections.' },
  ],

  about: {
    eyebrow: 'À propos',
    title: 'Qui nous sommes.',
    intro: (company, city) =>
      `${company} est une jeune équipe technologique basée à ${city}. Nous sommes des étudiants et de jeunes développeurs qui ont déjà construit et mis en ligne de vrais systèmes ensemble.`,
    chip: 'Comme la puce de notre logo, nous voulons être la petite pièce qui fait fonctionner tout le reste : le site web, l’application, la base de données ou simplement l’ordinateur qui doit marcher le lundi matin.',
    teamEyebrow: 'L’équipe',
    teamTitle: 'Les personnes à qui vous parlerez.',
    processEyebrow: 'Notre méthode',
    processTitle: 'Simple, clair, étape par étape.',
  },

  team: {
    photoOf: (name) => `Photo de ${name}`,
    profileSoon: 'Profil bientôt disponible',
    linksOf: (name) => `Liens de ${name}`,
    linkLabels: { GitHub: 'GitHub', LinkedIn: 'LinkedIn', Portfolio: 'Portfolio', Résumé: 'CV' },
  },

  work: {
    eyebrow: 'Réalisations',
    title: 'Nos projets.',
    intro: 'Ce que nous avons construit en équipe. Chaque projet ici est réel et peut être ouvert et essayé.',
    teamProjects: 'Projets d’équipe',
    ownEyebrow: 'Nos projets personnels',
    ownTitle: 'Chacun de nous, individuellement.',
    ownText: 'Chaque membre crée aussi de son côté. Ouvrez un projet pour le voir par vous-même.',
    workOf: (name) => `Projets de ${name}`,
    linkKinds: { 'Live site': 'Site en ligne', Source: 'Code source', Résumé: 'CV' },
  },

  project: {
    status: { Live: 'En ligne', Complete: 'Terminé', 'In progress': 'En cours' },
    builtWith: 'Technologies',
    team: 'Équipe',
    caseStudy: (name) => `Étude de cas ${name}`,
    problem: 'Le problème',
    whatWeDid: 'Ce que nous avons fait',
    result: 'Le résultat',
    items: {
      inzira: {
        origin: 'Né lors d’un hackathon de la Team CHIP',
        summary:
          'Les visiteurs de Kigali indiquent quand ils sont libres et ce qu’ils aiment ; Inzira prépare un parcours d’expériences locales qui tient dans ce créneau et leur permet de réserver.',
        built: [
          'Planificateur d’itinéraire avec le temps de trajet entre les étapes',
          'Réservation immédiate avec un code à montrer à l’entrée',
          'Espaces hôte et administrateur : offres, jours de repos, accueil, revenus',
        ],
        visit: 'Visiter Inzira',
        imageAlt: 'Page d’accueil d’Inzira : « Kigali, between your meetings » avec un formulaire pour planifier un parcours.',
        problem:
          'Les personnes en déplacement professionnel à Kigali ont souvent quelques heures libres entre deux réunions, sans moyen simple d’en profiter : les expériences locales sont difficiles à trouver, à caser dans un emploi du temps, et se réservent souvent par téléphone ou par message.',
        approach: [
          'Né d’une idée de la Team CHIP lors d’un hackathon, sur une plateforme d’applications hébergée.',
          'Reconstruit entièrement avec Django et PostgreSQL, pour maîtriser nous-mêmes les données, les règles et les coûts.',
          'Cahier des charges, base de données et API conçus d’abord, puis construction et tests étape par étape.',
          'Les visiteurs planifient un parcours adapté à leur temps libre, réservent immédiatement et reçoivent un pass avec QR code ; les hôtes postulent, sont vérifiés par un administrateur, puis publient leurs activités et scannent les pass à l’entrée.',
        ],
        result: [
          'En ligne depuis décembre 2026, avec des comptes de démonstration pour un hôte et un administrateur.',
          'Plus de 700 tests automatiques lancés à chaque modification avant la mise en ligne.',
          'Pass de réservation testés sur de vrais téléphones, y compris le scan du QR code à l’entrée.',
        ],
      },
    },
  },

  contact: {
    eyebrow: 'Contact',
    title: 'Parlons-en.',
    side: 'Dites-nous en quelques lignes ce dont vous avez besoin. Nous répondons sous deux jours ouvrables, souvent plus tôt.',
    otherWays: 'Autres moyens de nous joindre',
    email: 'E-mail',
    phone: 'Téléphone',
    whatsapp: 'WhatsApp',
    basedIn: 'Basés à',
  },

  form: {
    requiredBefore: 'Les champs marqués',
    requiredStar: 'd’une étoile',
    requiredAfter: 'sont obligatoires.',
    name: 'Votre nom',
    email: 'E-mail',
    phone: 'Téléphone ou WhatsApp',
    service: 'De quoi avez-vous besoin ?',
    optional: '(facultatif)',
    notSure: 'Je ne sais pas encore',
    other: 'Autre chose',
    message: 'Décrivez votre besoin',
    placeholder: 'Quel est le problème, et à quoi ressemblerait un bon résultat ?',
    send: 'Envoyer le message',
    sending: 'Envoi…',
    detailsNote: 'Nous utilisons vos coordonnées uniquement pour vous répondre.',
    sentTitle: 'Message envoyé.',
    sendAnother: 'Envoyer un autre message',
    unreachable: 'Impossible de joindre le serveur.',
    emailInstead: 'Écrivez-nous à',
    codes: {
      SENT: 'Merci ! Nous vous répondrons sous deux jours ouvrables.',
      INVALID_JSON: 'Un problème est survenu avec le formulaire. Veuillez réessayer.',
      VALIDATION_ERROR: 'Veuillez vérifier les champs signalés.',
      METHOD_NOT_ALLOWED: 'Un problème est survenu avec le formulaire. Veuillez réessayer.',
      PAYLOAD_TOO_LARGE: 'Votre message est trop long.',
      UNSUPPORTED_MEDIA_TYPE: 'Un problème est survenu avec le formulaire. Veuillez réessayer.',
      RATE_LIMITED: 'Trop de messages depuis votre réseau. Veuillez réessayer plus tard.',
      EMAIL_FAILED: 'Nous n’avons pas pu envoyer votre message pour le moment.',
      NOT_CONFIGURED: 'Le formulaire de contact n’est pas disponible pour le moment.',
      SERVER_ERROR: 'Un problème est survenu de notre côté.',
    },
    errors: {
      'Enter your name.': 'Indiquez votre nom.',
      'Enter your name (at least 2 characters).': 'Indiquez votre nom (au moins 2 caractères).',
      'Keep your name under 100 characters.': 'Votre nom doit faire moins de 100 caractères.',
      'Enter your email address.': 'Indiquez votre adresse e-mail.',
      'This email address is too long.': 'Cette adresse e-mail est trop longue.',
      'Enter a valid email address.': 'Indiquez une adresse e-mail valide.',
      'Enter a valid phone number.': 'Indiquez un numéro de téléphone valide.',
      'Keep the phone number under 30 characters.': 'Le numéro doit faire moins de 30 caractères.',
      'Use only digits, spaces and + - ( ).': 'Utilisez uniquement des chiffres, des espaces et + - ( ).',
      'Choose a service from the list.': 'Choisissez un service dans la liste.',
      'Write a message.': 'Écrivez un message.',
      'Tell us a little more (at least 10 characters).': 'Dites-nous en un peu plus (au moins 10 caractères).',
      'Keep your message under 5,000 characters.': 'Votre message doit faire moins de 5 000 caractères.',
    },
  },

  notFound: {
    eyebrow: 'Erreur 404',
    headline: ['Page', 'introuvable.'],
    text: 'La page que vous cherchez a été déplacée ou n’a jamais existé. Voici de bons endroits pour continuer.',
    home: 'Retour à l’accueil',
    work: 'Voir nos réalisations',
    contact: 'Nous contacter',
  },

  privacy: {
    eyebrow: 'Confidentialité',
    title: 'Politique de confidentialité.',
    updated: 'Dernière mise à jour : 23 décembre 2026. En bref : nous utilisons ce que vous nous envoyez uniquement pour vous répondre.',
    formTitle: 'Le formulaire de contact',
    form: (email) =>
      `Quand vous envoyez le formulaire, votre nom, votre e-mail, votre numéro de téléphone (facultatif), le service choisi et votre message sont transmis à la boîte e-mail de l’équipe (${email}) par notre prestataire d’e-mail, Resend. Le site en garde aussi une copie dans notre base de données, hébergée par Neon, pour que l’équipe voie et traite tous les messages au même endroit. Seule notre équipe peut y accéder, avec un mot de passe. Nous gardons les messages seulement le temps nécessaire pour échanger avec vous, puis nous les supprimons.`,
    statsTitle: 'Statistiques de visite',
    stats:
      'Nous comptons les visites avec Vercel Web Analytics pour savoir quelles pages sont utiles. Aucun cookie n’est utilisé, et les chiffres ne sont liés ni à vous ni à votre adresse IP : seuls la page, le site d’origine, le pays, le navigateur et le type d’appareil sont enregistrés, et la session de chaque visite est oubliée après 24 heures. Vous ne pouvez pas être suivi sur d’autres sites.',
    notTitle: 'Ce que nous ne faisons pas',
    not: 'Nous ne vendons ni ne partageons vos informations, nous ne vous ajoutons à aucune liste de diffusion et nous n’utilisons aucun cookie. Vos choix de mode clair ou sombre et de langue sont enregistrés uniquement dans votre propre navigateur. Le site charge ses polices depuis Google Fonts, qui voit votre adresse IP comme n’importe quel site que vous visitez.',
    choicesTitle: 'Vos droits',
    choices: 'Pour consulter, corriger ou supprimer ce que vous nous avez envoyé, écrivez à',
  },

  footer: {
    eyebrow: 'Un problème à résoudre ?',
    big: 'Parlons de ce dont vous avez besoin.',
    blurb: 'Une équipe technologique en pleine croissance au Rwanda, qui utilise le logiciel et l’informatique pour résoudre des problèmes concrets.',
    explore: 'Explorer',
    services: 'Services',
    contact: 'Contact',
    rights: (year, company) => `© ${year} ${company}. Tous droits réservés.`,
  },
}
