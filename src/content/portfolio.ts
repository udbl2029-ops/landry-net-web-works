import { SITE_URL, absoluteUrl } from "@/lib/siteConfig";

export const siteUrl = SITE_URL;
export const shareImage = {
  url: absoluteUrl("/og-landry-net.jpg"),
  width: 1200,
  height: 630,
  alt: "Landry Net — Infrastructures IT, Réseaux & Solutions Web",
};

export const whatsappNumber = "243906619747";
export const whatsappMessage =
  "Bonjour Landry Net, je vous contacte depuis votre site web pour discuter d'un projet.";
export const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

export const profile = {
  brandName: "Landry Net",
  name: "Landry Kayoyo",
  fullName: "Landry Net",
  title: "Infrastructures Systèmes, Réseaux, Cybersécurité & Solutions Web",
  tagline:
    "Landry Net conçoit des infrastructures informatiques fiables, sécurise vos systèmes et développe des applications web métier sur mesure.",
  email: "Kayoyolandry@gmail.com",
  phone: "+243 906 619 747",
  phoneHref: "tel:+243906619747",
  whatsappNumber,
  whatsappMessage,
  whatsapp: whatsappUrl,
  linkedin: "https://cd.linkedin.com/in/landry-kayoyo-48141534b",
  github: "https://github.com/landrykayoyo",
  youtube: "https://www.youtube.com/@LandryNet",
  x: "https://x.com/Landrykayoyo",
  facebook: "https://www.facebook.com/profile.php?id=61596234915347",
  location: "Lubumbashi, Haut-Katanga · RD Congo",
  hours: "Lun – Sam · 08h00 – 18h00 (CAT)",
  responseTime: "Réponse garantie sous 24 heures ouvrées",
};

export type NavItem =
  | { to: "/" | "/a-propos" | "/services" | "/projets" | "/blog" | "/contact"; label: string }
  | { href: string; label: string };

export const nav: NavItem[] = [
  { to: "/", label: "Accueil" },
  { to: "/services", label: "Services" },
  { to: "/projets", label: "Réalisations" },
  { to: "/blog", label: "Blog" },
  { to: "/a-propos", label: "À propos" },
  { to: "/contact", label: "Contact" },
];

export const brands = [
  { name: "XSECURITY", role: "Cybersécurité & Réseaux", city: "Lubumbashi" },
  { name: "INPP", role: "Infrastructures critiques", city: "Direction provinciale" },
  { name: "CNSS", role: "Systèmes de production", city: "Lubumbashi" },
  { name: "Université Don Bosco", role: "Sciences Informatiques", city: "Lubumbashi" },
  { name: "PayLix", role: "Plateforme Fintech & Web", city: "RDC" },
  { name: "Cisco Networking", role: "Standards Réseau", city: "Academy" },
];

export const heroSection = {
  badge: "Landry Net · Ingénierie IT & Solutions Web",
  titleLead: "Des infrastructures fiables,",
  titleAccent: "des plateformes conçues pour durer.",
  description:
    "Landry Net accompagne les entreprises, écoles et institutions à Lubumbashi et en RDC dans la mise en place de réseaux sécurisés, la continuité de leurs systèmes et le développement d'applications web performantes.",
  ctaPrimary: "Découvrir nos réalisations",
  ctaSecondary: "Demander un devis",
};

export const conviction = {
  text: "Une infrastructure bien pensée ne se remarque pas : elle fonctionne en continu et en silence.",
  highlight: "La technologie n'a de valeur que lorsqu'elle sécurise votre activité et simplifie le quotidien.",
  caption: "Engagement qualité & exigence technique — Landry Net",
};

export const about = [
  "Landry Net est une initiative d'ingénierie informatique basée à Lubumbashi, née de la pratique terrain en administration systèmes, réseaux d'entreprise et développement web.",
  "Nous accompagnons les PME, établissements scolaires et organisations dans la modernisation complète de leur environnement numérique : câblage et équipements Cisco, sécurisation des données et création d'outils web sur mesure.",
  "Notre priorité reste constante : livrer des solutions stables, rapides à prendre en main et simples à maintenir dans la durée.",
];

export const servicesOffer = {
  eyebrow: "Nos services",
  title: "Trois pôles d'expertise,",
  accent: "un interlocuteur unique.",
  lead: "De la baie réseau au portail web métier, Landry Net conçoit et sécurise l'ensemble de votre socle numérique.",
  items: [
    {
      tag: "Infrastructures",
      title: "Systèmes & Réseaux",
      description:
        "Étude, déploiement et administration d'infrastructures résilientes : serveurs Linux et Windows, virtualisation, clusters haute disponibilité et réseaux Cisco.",
      deliverables: ["Câblage & segmentation VLAN", "Serveurs Linux / Windows", "Haute disponibilité & supervision"],
      linkText: "Voir nos projets réseau",
      linkHref: "/projets" as const,
    },
    {
      tag: "Protection",
      title: "Cybersécurité & Continuité",
      description:
        "Protection des postes, politiques strictes d'accès, déploiement de pare-feu filtrants et stratégie de sauvegardes automatisées 3-2-1.",
      deliverables: ["Audit & durcissement", "Pare-feu & contrôle d'accès", "Sauvegardes & reprise après incident"],
      linkText: "Planifier un audit",
      linkHref: "/contact" as const,
    },
    {
      tag: "Digital",
      title: "Sites & Applications Web",
      description:
        "Conception de sites web rapides, plateformes de gestion scolaire ou commerciale (PayLix, MarketNet) et tableaux de bord métier sur mesure.",
      deliverables: ["Sites web professionnels", "Applications métier & API", "Interfaces rapides mobile-first"],
      linkText: "Lancer un projet web",
      linkHref: "/contact" as const,
    },
  ],
};

export const aboutPage = {
  back: "Retour à l'accueil",
  eyebrow: "À propos · Landry Net",
  titleLead: "Ingénierie réseau, cybersécurité et",
  titleAccent: "solutions web sur mesure.",
  intro:
    "Fondé et dirigé techniquement par Landry Kayoyo à Lubumbashi, Landry Net réunit la rigueur des infrastructures systèmes et la souplesse du développement web moderne au service des organisations.",
  storyParagraphs: [
    "Landry Net s'appuie sur une solide formation académique en Administration des Systèmes et Réseaux (Université Don Bosco de Lubumbashi) et une expérience opérationnelle exigeante sur le terrain, notamment au sein d'environnements professionnels et de sécurité informatique.",
    "Face aux défis quotidiens des entreprises locales — pannes réseau coûteuses, données non sauvegardées, processus administratifs encore gérés sur papier — nous apportons des réponses concrètes, documentées et adaptées aux réalités du terrain.",
    "Qu'il s'agisse de sécuriser un parc informatique, d'interconnecter plusieurs services ou de lancer une application web comme PayLix ou MarketNet, chaque mission est menée avec transparence, méthode et exigence de résultat.",
  ],
  quote: {
    lead: "La vision de Landry Net :",
    accent: "concevoir des solutions robustes, utiles et immédiatement opérationnelles pour chaque organisation.",
  },
  values: [
    {
      title: "Fiabilité mesurable",
      text: "Chaque infrastructure et chaque ligne de code est testée pour garantir la continuité de vos opérations.",
    },
    {
      title: "Sécurité par défaut",
      text: "Contrôle d'accès, sauvegardes vérifiées et protection des données intégrés dès la conception.",
    },
    {
      title: "Clarté & accompagnement",
      text: "Documentation lisible, transferts de compétences et support réactif après chaque mise en service.",
    },
  ],
  timeline: {
    eyebrow: "Jalons clés",
    title: "L'évolution de",
    accent: "Landry Net.",
    items: [
      {
        year: "2022",
        title: "Fondations systèmes & réseaux",
        text: "Spécialisation en Administration des Systèmes & Réseaux à l'Université Don Bosco de Lubumbashi : routage Cisco, virtualisation et administration Linux/Windows.",
      },
      {
        year: "2025",
        title: "Interventions terrain & PME",
        text: "Déploiement d'infrastructures locales, maintenance de parcs informatiques, sécurisation réseau et accompagnement des équipes opérationnelles.",
      },
      {
        year: "2026",
        title: "Solutions web & plateformes métier",
        text: "Lancement de plateformes digitales adaptées au marché local (PayLix, MarketNet) et consolidation de l'offre globale Landry Net.",
      },
      {
        year: "Aujourd'hui",
        title: "Partenaire numérique de confiance",
        text: "Accompagnement continu des entreprises, écoles et institutions sur leurs enjeux d'infrastructure, de sécurité et de transformation digitale.",
      },
    ],
  },
  cta: {
    eyebrow: "Parlons de votre projet",
    title: "Prêt à moderniser votre",
    accent: "système numérique ?",
    lead: "Décrivez vos objectifs en quelques lignes. L'équipe Landry Net vous propose un diagnostic clair et un plan d'action adapté.",
    primary: "Contacter Landry Net",
    secondary: "Explorer nos réalisations",
  },
};

export const projectPage = {
  back: "Toutes les réalisations",
  readMore: "Voir l'étude de cas",
  live: "Ouvrir la plateforme",
  liveShort: "Visiter",
  liveBadge: "En ligne",
  eyebrow: "Étude de cas",
  technologies: "Technologies & outils déployés",
  next: "Continuer l'exploration",
  unavailableText: "Cette réalisation n'est plus disponible. Retrouvez l'ensemble des projets de Landry Net.",
};

export const brandsSection = {
  eyebrow: "Écosystème & Références",
  titleLead: "Organisations & environnements",
  titleAccent: "qui nous inspirent confiance.",
};