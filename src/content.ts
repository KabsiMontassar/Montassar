import type { Slug } from "./projects";

export type Lang = "en" | "fr";

export const email = "kebsimontassar@gmail.com";
export const github = "https://github.com/KabsiMontassar";
export const linkedin = "https://www.linkedin.com/in/montassarkabsi";

const en = {
  meta: {
    title: "Kebsi Montassar | Software Engineer",
    description:
      "Software Engineer with 2+ years of experience building scalable, high-quality web applications with AI and cloud technologies.",
  },
  nav: { label: "Main", work: "Work", about: "About", contact: "Contact", skip: "Skip the animation" },
  hero: {
    role: "Software Engineer",
    intro: "I build fast, scalable web applications with clean architecture, AI and cloud technologies.",
    send: "Send request",
    time: ["This page reached you in", "ms."],
    portrait: "Portrait of Kebsi Montassar, drawn as one line",
  },
  trace: {
    label: "The request",
    client: "It starts in the browser.",
    api: "Then the server decides.",
    questions: ["Who is asking?", "Are they allowed?", "What do they need?"],
    data: "The database remembers.",
    cloud: "The cloud carries it.",
    layers: ["Client", "API", "Data", "Cloud and AI"],
  },
  about: {
    title: "About me",
    lit: "I enjoy understanding how things work, from front-end animations to backend systems and architecture, finding new ways to make technology simple, human, and engaging.",
    text: "I'm Montassar, a Software Engineer with 2+ years of experience building scalable and high-quality web applications. I focus on clean design, performance, and cloud-based solutions.",
    beyond: "Beyond code, I like blending art and logic, building ideas that connect creativity and real-world impact through AI, automation, and innovation.",
  },
  services: {
    title: "What I do",
    items: [
      ["Full Stack Web Development", "Building modern, responsive websites from intuitive frontends to robust backends."],
      ["AI-Enhanced Development", "Adding intelligent and automated features for smarter digital experiences."],
      ["Cloud & DevOps", "Deploying scalable and secure cloud infrastructures with CI/CD automation."],
    ],
  },
  projects: {
    title: "Selected work",
    more: "More projects",
    count: "Project",
    of: "of",
    view: "View project",
    toolbox: "/toolbox",
    code: "Code on GitHub",
    page: {
      role: "My role",
      solo: "Personal project: I designed and built it on my own.",
      date: "Date",
      stack: "Built with",
      problem: "The problem",
      path: "How it works",
      decision: "A difficult decision",
      shots: "On screen",
      result: "The result",
      next: "What comes next",
      other: "Next project",
    },
    descriptions: {
      Toolbox: "Small security and networking tools that run in your browser. Try them here.",
      Verdeseeds: "ESPRIT project: a drag-and-drop website builder with AI-powered design suggestions for farmers and agricultural businesses.",
      Valero: "A Discord-like application for easy meetings, seamless voice chat and instant messaging.",
      FileFlow: "File processing pipeline that reads documents, images and videos in the background, right after upload.",
      InsightFlow: "Observability platform with a dashboard that brings logs, metrics and traces together.",
      SecureFlow: "End-to-end security for microservices: authentication, authorization and secrets management.",
      PhytoScan: "Plant health monitoring made easy: AI scans that detect diseases and pests.",
      Greener: "Online plant store with AI-based plant disease detection.",
    },
  },
  path: {
    title: "Experience",
    now: "now",
    intern: "Internship",
    jobs: {
      drag: ["Software Engineer", "Joined as an intern, hired full-time in August 2026. For my final-year project, I designed and built a business management platform: clients, quotes, invoices and contracts in one place, with AI that drafts documents and reads scanned ones, and electronic invoices that follow the European standard EN 16931. I now work on several production web applications with Next.js, Node.js and PostgreSQL, from new features to Jenkins pipelines and deployment on K3s with monitoring."],
      cyber: ["Software Engineer", ""],
      mood: ["Full Stack Developer", ""],
      esprit: ["Full Stack Developer", ""],
      fidness: ["Full Stack Developer", ""],
    },
    hackathons: "Hackathons and awards",
    awards: [
      ["1st place", "Impact Now Hackathon, 2024", "Held at BIGTECH. Our team, Greeners, was selected after Empower X-Hack and won the 6,000 TND first prize."],
      ["3rd place", "Empower X-Hack, 2024", "A blockchain hackathon organised by Dar Blockchain, ESPRIT and Impact Partner, with team Greeners."],
      ["Coup de Cœur prize", "Empower X-Hack, 2025", "With team Sirius, at a North African hackathon on blockchain, AI and sustainable development."],
      ["Selected for incubation", "Mutual Hack, 2025", "Healthcare challenges solved with AI and IoT, organised by MAE Assurances and MAZAM."],
      ["Selected to exhibit", "Bal des Projets, 2025", "ESPRIT’s student project showcase, with Verdeseeds, our AI-powered agritech platform."],
    ],
    certifications: "Certifications",
    course: "Course",
    allBadges: "All my badges on Credly",
    education: "Education",
    languages: "Languages",
    spoken: [["Arabic", "Native"], ["English", "Fluent"], ["French", "B2"]],
    degrees: ["Engineering degree", "Bachelor’s degree, Computer Engineering"],
    toolkit: "I also work with",
  },
  toolbox: {
    home: "Back to the portfolio",
    title: "Toolbox",
    intro: "Two small tools for everyday security and networking work. They run in your browser: nothing you type leaves this page.",
    token: {
      title: "Token inspector",
      text: "Paste a JSON Web Token to see what is inside.",
      label: "Token",
      secret: "Secret, to check the signature (optional)",
      header: "Header",
      payload: "Payload",
      invalid: "This is not a valid JSON Web Token.",
      unchecked: "Signature not checked",
      valid: "Signature valid",
      wrong: "Signature does not match this secret",
      other: "Only HS256, HS384 and HS512 signatures can be checked here",
      dates: { iat: "Issued", nbf: "Valid from", exp: "Expires" },
      warnings: {
        none: "The algorithm is “none”: anyone could have written this token.",
        noExp: "No expiry date: this token stays valid for ever.",
        badExp: "The expiry date cannot be read, so many servers would reject this token.",
        expired: "This token has expired.",
        early: "This token is not valid yet.",
      },
    },
    subnet: {
      title: "Subnet calculator",
      text: "Type an IPv4 block to see its limits.",
      label: "Address and prefix",
      invalid: "Use the form 192.168.10.0/24.",
      network: "Network",
      broadcast: "Broadcast",
      first: "First host",
      last: "Last host",
      hosts: "Usable hosts",
      mask: "Mask",
      wildcard: "Wildcard mask",
      bits: "In blue, the bits every address in the block shares",
    },
  },
  contact: {
    ask: "Have a project in mind?",
    title: "Let’s build it together!",
    request: ["Project request", "Hello Montassar,\n\nMy project:\n\nMy timeline:\n\n"],
    copy: "Copy email address",
    copied: "Copied!",
    cv: ["Download CV", "cv/Kebsi-Montassar-CV.pdf"],
    thanks: "Thanks for visiting! Let’s stay connected.",
    top: "Back to top",
  },
};

export type Content = typeof en;

const fr: Content = {
  meta: {
    title: "Kebsi Montassar | Ingénieur logiciel",
    description:
      "Ingénieur logiciel avec plus de 2 ans d’expérience dans la création d’applications web performantes et évolutives, avec l’IA et le cloud.",
  },
  nav: { label: "Principal", work: "Projets", about: "À propos", contact: "Contact", skip: "Passer l’animation" },
  hero: {
    role: "Ingénieur logiciel",
    intro: "Je crée des applications web rapides et évolutives, avec une architecture claire, l’IA et le cloud.",
    send: "Envoyer la requête",
    time: ["Cette page vous est parvenue en", "ms."],
    portrait: "Portrait de Kebsi Montassar, dessiné d’un seul trait",
  },
  trace: {
    label: "La requête",
    client: "Tout part du navigateur.",
    api: "Puis le serveur décide.",
    questions: ["Qui demande\u00a0?", "En a-t-il le droit\u00a0?", "De quoi a-t-il besoin\u00a0?"],
    data: "La base de données retient.",
    cloud: "Le cloud prend le relais.",
    layers: ["Client", "API", "Données", "Cloud et IA"],
  },
  about: {
    title: "À propos de moi",
    lit: "J’aime comprendre comment les choses fonctionnent, des animations frontend à la logique backend et à l’architecture système, en cherchant toujours à rendre la technologie plus simple et intuitive.",
    text: "Je suis Montassar, ingénieur logiciel avec plus de 2 ans d’expérience dans la création d’applications web performantes et évolutives. J’allie design clair, performance et technologies cloud.",
    beyond: "Au-delà du code, j’aime relier art et technologie, en créant des solutions qui allient créativité et impact réel grâce à l’IA, l’automatisation et l’innovation.",
  },
  services: {
    title: "Ce que je fais",
    items: [
      ["Développement Web Full Stack", "Création de sites modernes et réactifs, du frontend intuitif au backend robuste."],
      ["Développement Amélioré par l’IA", "Ajout de fonctionnalités intelligentes et automatisées pour des expériences plus efficaces."],
      ["Cloud & DevOps", "Déploiement d’infrastructures cloud évolutives et sécurisées avec automatisation CI/CD."],
    ],
  },
  projects: {
    title: "Projets choisis",
    more: "Autres projets",
    count: "Projet",
    of: "sur",
    view: "Voir le projet",
    toolbox: "/fr/toolbox",
    code: "Code sur GitHub",
    page: {
      role: "Mon rôle",
      solo: "Projet personnel\u00a0: je l’ai conçu et réalisé seul.",
      date: "Date",
      stack: "Outils",
      problem: "Le problème",
      path: "Comment ça marche",
      decision: "Une décision difficile",
      shots: "À l’écran",
      result: "Le résultat",
      next: "La suite",
      other: "Projet suivant",
    },
    descriptions: {
      Toolbox: "De petits outils de sécurité et de réseau qui tournent dans votre navigateur. Essayez-les ici.",
      Verdeseeds: "Projet ESPRIT\u00a0: un créateur de sites web en glisser-déposer, avec des suggestions de design par IA pour les agriculteurs et les entreprises agricoles.",
      Valero: "Une application de type Discord pour des réunions faciles, le chat vocal et la messagerie instantanée.",
      FileFlow: "Pipeline de traitement de fichiers qui lit documents, images et vidéos en arrière-plan, juste après l’envoi.",
      InsightFlow: "Plateforme d’observabilité avec un tableau de bord qui réunit logs, métriques et traces.",
      SecureFlow: "Sécurité de bout en bout pour les microservices\u00a0: authentification, autorisation et gestion des secrets.",
      PhytoScan: "Le suivi de la santé des plantes simplifié\u00a0: des scans par IA qui détectent maladies et ravageurs.",
      Greener: "Boutique de plantes en ligne avec détection des maladies par IA.",
    },
  },
  path: {
    title: "Expérience",
    now: "aujourd’hui",
    intern: "Stage",
    jobs: {
      drag: ["Ingénieur logiciel", "Arrivé en stage, embauché à temps plein en août 2026. Pour mon projet de fin d’études, j’ai conçu et développé une plateforme de gestion commerciale\u00a0: clients, devis, factures et contrats au même endroit, avec une IA qui rédige des documents et lit ceux qui sont scannés, et des factures électroniques conformes à la norme européenne EN 16931. Je travaille maintenant sur plusieurs applications web en production avec Next.js, Node.js et PostgreSQL, des nouvelles fonctionnalités aux pipelines Jenkins et au déploiement sur K3s avec supervision."],
      cyber: ["Ingénieur logiciel", ""],
      mood: ["Développeur Full Stack", ""],
      esprit: ["Développeur Full Stack", ""],
      fidness: ["Développeur Full Stack", ""],
    },
    hackathons: "Hackathons et prix",
    awards: [
      ["1re place", "Impact Now Hackathon, 2024", "Au salon BIGTECH. Notre équipe, Greeners, sélectionnée après l’Empower X-Hack, a remporté le premier prix de 6\u00a0000\u00a0TND."],
      ["3e place", "Empower X-Hack, 2024", "Un hackathon blockchain organisé par Dar Blockchain, ESPRIT et Impact Partner, avec l’équipe Greeners."],
      ["Prix Coup de Cœur", "Empower X-Hack, 2025", "Avec l’équipe Sirius, lors d’un hackathon nord-africain sur la blockchain, l’IA et le développement durable."],
      ["Sélection en incubation", "Mutual Hack, 2025", "Des défis de santé relevés avec l’IA et l’IoT, organisés par MAE Assurances et MAZAM."],
      ["Projet sélectionné", "Bal des Projets, 2025", "La vitrine des projets étudiants d’ESPRIT, avec Verdeseeds, notre plateforme agritech basée sur l’IA."],
    ],
    certifications: "Certifications",
    course: "Cours",
    allBadges: "Tous mes badges sur Credly",
    education: "Formation",
    languages: "Langues",
    spoken: [["Arabe", "Langue maternelle"], ["Anglais", "Courant"], ["Français", "B2"]],
    degrees: ["Diplôme d’ingénieur", "Licence en génie informatique"],
    toolkit: "Je travaille aussi avec",
  },
  toolbox: {
    home: "Retour au portfolio",
    title: "Toolbox",
    intro: "Deux petits outils pour la sécurité et le réseau au quotidien. Ils tournent dans votre navigateur\u00a0: rien de ce que vous tapez ne quitte cette page.",
    token: {
      title: "Inspecteur de jetons",
      text: "Collez un JSON Web Token pour voir ce qu’il contient.",
      label: "Jeton",
      secret: "Secret, pour vérifier la signature (facultatif)",
      header: "En-tête",
      payload: "Contenu",
      invalid: "Ce n’est pas un JSON Web Token valide.",
      unchecked: "Signature non vérifiée",
      valid: "Signature valide",
      wrong: "La signature ne correspond pas à ce secret",
      other: "Seules les signatures HS256, HS384 et HS512 peuvent être vérifiées ici",
      dates: { iat: "Émis", nbf: "Valable dès", exp: "Expire" },
      warnings: {
        none: "L’algorithme est «\u00a0none\u00a0»\u00a0: n’importe qui a pu écrire ce jeton.",
        noExp: "Pas de date d’expiration\u00a0: ce jeton reste valable pour toujours.",
        badExp: "La date d’expiration est illisible\u00a0: beaucoup de serveurs refuseraient ce jeton.",
        expired: "Ce jeton a expiré.",
        early: "Ce jeton n’est pas encore valable.",
      },
    },
    subnet: {
      title: "Calculateur de sous-réseau",
      text: "Tapez un bloc IPv4 pour voir ses limites.",
      label: "Adresse et préfixe",
      invalid: "Utilisez la forme 192.168.10.0/24.",
      network: "Réseau",
      broadcast: "Diffusion",
      first: "Premier hôte",
      last: "Dernier hôte",
      hosts: "Hôtes utilisables",
      mask: "Masque",
      wildcard: "Masque inverse",
      bits: "En bleu, les bits communs à toutes les adresses du bloc",
    },
  },
  contact: {
    ask: "Un projet en tête\u00a0?",
    title: "Réalisons-\u2060le ensemble\u00a0!",
    request: ["Demande de projet", "Bonjour Montassar,\n\nMon projet\u00a0:\n\nMes délais\u00a0:\n\n"],
    copy: "Copier l’adresse e-mail",
    copied: "Copié\u00a0!",
    cv: ["Télécharger le CV", "../cv/Kebsi-Montassar-CV-fr.pdf"],
    thanks: "Merci de votre visite\u00a0! Restons connectés.",
    top: "Retour en haut",
  },
};

export const content: Record<Lang, Content> = { en, fr };

type Project = { name: keyof Content["projects"]["descriptions"]; link: string; slug?: Slug };

// The first four get a card, the others a line in the index
export const lead: Project[] = [
  { name: "FileFlow", slug: "fileflow", link: "https://github.com/KabsiMontassar/IFPP-Intelligent-File-Processing-Pipeline" },
  { name: "InsightFlow", slug: "insightflow", link: "https://github.com/KabsiMontassar/DSLM_Dashboard_for_Surveilling_Logs_-_Metrics" },
  { name: "SecureFlow", slug: "secureflow", link: "https://github.com/KabsiMontassar/ASeSt_Authentication_-_Security_Stack" },
  { name: "PhytoScan", link: "https://github.com/KabsiMontassar/Plant-Disease-Detection" },
];
export const more: (Omit<Project, "link"> & { link?: string })[] = [
  { name: "Verdeseeds" },
  { name: "Valero", link: "https://kabsimontassar.github.io/Valero" },
  { name: "Greener" },
];

/** Months since January 2023, the end not included. `END` is the right edge of the chart: move it on with the calendar. */
export const END = 48;
export const jobs: { id: keyof Content["path"]["jobs"]; company: string; from: number; to: number; intern?: boolean }[] = [
  { id: "drag", company: "Drag & Code", from: 35, to: END },
  { id: "cyber", company: "CyberGenix", from: 29, to: 33, intern: true },
  { id: "mood", company: "Mood and Food", from: 19, to: 25, intern: true },
  { id: "esprit", company: "ESPRIT", from: 17, to: 19, intern: true },
  { id: "fidness", company: "FIDNESS", from: 1, to: 6, intern: true },
];
export const certifications = [
  { name: "Multicloud Network Associate", from: "Aviatrix, 2025" },
  { name: "Cloud Operations", from: "AWS Academy, 2025" },
  { name: "Switching, Routing, and Wireless Essentials", from: "Cisco, 2024", course: true },
];
export const credly = "https://www.credly.com/users/montassar-kebsi";
export const schools = ["ESPRIT, 2023–2026", "Faculté des Sciences de Tunis, 2020–2023"];
export const toolkit = "Python, Java, PHP, C#, Symfony, Express, Socket.IO, WebRTC, Supabase, K3s, AWS, Prometheus, Loki, Grafana, Tempo, MinIO";

/** An email to me, with the message already started. */
export const requestTo = (t: Content) =>
  `mailto:${email}?subject=${encodeURIComponent(t.contact.request[0])}&body=${encodeURIComponent(t.contact.request[1].replaceAll("\n", "\r\n"))}`;
