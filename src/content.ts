import type { StaticImageData } from "next/image";
import fileflow from "@/images/fileflow.webp";
import greener from "@/images/greener.webp";
import insightflow from "@/images/insightflow.webp";
import phytoscan from "@/images/phytoscan.webp";
import secureflow from "@/images/secureflow.webp";
import valero from "@/images/valero.webp";
import verdeseeds from "@/images/verdeseeds.webp";

export type Lang = "en" | "fr";

export const email = "kebsimontassar@gmail.com";
export const github = "https://github.com/KabsiMontassar";
export const linkedin = "https://www.linkedin.com/in/montassarkabsi";

const en = {
  meta: {
    title: "Kebsi Montassar | Full Stack Developer",
    description:
      "Full Stack Developer with 2+ years of experience building scalable, high-quality web applications with AI and cloud technologies.",
  },
  hero: {
    title: ["Full Stack", "Developer"],
    intro: "I build fast, scalable web applications with clean architecture, AI and cloud technologies.",
    name: "I'm Kebsi",
    scroll: "Scroll",
    projects: "See my projects",
    contact: "Contact me",
  },
  about: {
    title: "About Me",
    text: "I'm Montassar, a Full Stack Developer with 2+ years of experience building scalable and high-quality web applications. I focus on clean design, performance, and cloud-based solutions.",
    website: "Personal Website",
  },
  more: {
    title: ["More", "about me"],
    text: "I’m a passionate developer who loves creating meaningful digital experiences. I enjoy exploring new technologies while keeping quality and usability at the core.",
    left: "I enjoy understanding how things work, from front-end animations to backend systems and architecture, finding new ways to make technology simple, human, and engaging.",
    right: "Beyond code, I like blending art and logic, building ideas that connect creativity and real-world impact through AI, automation, and innovation.",
    circle: "CODE * CREATE * INNOVATE * IMPACT * ",
  },
  skills: {
    title: "Skills",
    groups: ["Web Development", "Backend Development", "Databases", "Cloud & DevOps", "AI / ML"],
  },
  services: {
    title: "Services",
    items: [
      ["Full Stack Web Development", "Building modern, responsive websites from intuitive frontends to robust backends."],
      ["AI-Enhanced Development", "Adding intelligent and automated features for smarter digital experiences."],
      ["Cloud & DevOps", "Deploying scalable and secure cloud infrastructures with CI/CD automation."],
    ],
  },
  projects: {
    title: ["My", "Projects"],
    view: "View project",
    descriptions: {
      Verdeseeds: "Drag-and-drop website builder with AI-powered design suggestions for farmers and agricultural businesses.",
      Valero: "A Discord-like application for easy meetings, seamless voice chat and instant messaging.",
      FileFlow: "Intelligent file processing pipeline supporting 100+ file formats with automated processing.",
      InsightFlow: "Observability platform with a dashboard that brings logs, metrics and traces together.",
      SecureFlow: "End-to-end security for microservices: authentication, authorization and secrets management.",
      PhytoScan: "Plant health monitoring made easy: AI scans that detect diseases and pests.",
      Greener: "Online plant store with AI-based plant disease detection.",
    },
  },
  contact: {
    title: ["Get in", "Touch"],
    lines: ["Have a project in mind?", "Let’s build it together!"],
    copy: "Copy email address",
    copied: "Copied!",
    thanks: "Thanks for visiting! Let’s stay connected.",
    top: "Back To Top",
  },
};

export type Content = typeof en;

const fr: Content = {
  meta: {
    title: "Kebsi Montassar | Développeur Full Stack",
    description:
      "Développeur Full Stack avec plus de 2 ans d’expérience dans la création d’applications web performantes et évolutives, avec l’IA et le cloud.",
  },
  hero: {
    title: ["Développeur", "Full Stack"],
    intro: "Je crée des applications web rapides et évolutives, avec une architecture claire, l’IA et le cloud.",
    name: "Je suis Kebsi",
    scroll: "Défiler",
    projects: "Voir mes projets",
    contact: "Contactez-moi",
  },
  about: {
    title: "À propos de moi",
    text: "Je suis Montassar, développeur Full Stack avec plus de 2 ans d’expérience dans la création d’applications web performantes et évolutives. J’allie design clair, performance et technologies cloud.",
    website: "Site personnel",
  },
  more: {
    title: ["Plus", "à propos de moi"],
    text: "Développeur passionné, j’aime créer des expériences numériques utiles et élégantes. J’explore de nouvelles technologies tout en gardant la qualité au centre de mon travail.",
    left: "J’aime comprendre comment les choses fonctionnent, des animations frontend à la logique backend et à l’architecture système, en cherchant toujours à rendre la technologie plus simple et intuitive.",
    right: "Au-delà du code, j’aime relier art et technologie, en créant des solutions qui allient créativité et impact réel grâce à l’IA, l’automatisation et l’innovation.",
    circle: "CODE * CRÉER * INNOVER * IMPACTER * ",
  },
  skills: {
    title: "Compétences",
    groups: ["Développement Web", "Développement Backend", "Bases de Données", "Cloud & DevOps", "IA / ML"],
  },
  services: {
    title: "Services",
    items: [
      ["Développement Web Full Stack", "Création de sites modernes et réactifs, du frontend intuitif au backend robuste."],
      ["Développement Amélioré par l’IA", "Ajout de fonctionnalités intelligentes et automatisées pour des expériences plus efficaces."],
      ["Cloud & DevOps", "Déploiement d’infrastructures cloud évolutives et sécurisées avec automatisation CI/CD."],
    ],
  },
  projects: {
    title: ["Mes", "Projets"],
    view: "Voir le projet",
    descriptions: {
      Verdeseeds: "Créateur de sites web en glisser-déposer, avec des suggestions de design par IA pour les agriculteurs et les entreprises agricoles.",
      Valero: "Une application de type Discord pour des réunions faciles, le chat vocal et la messagerie instantanée.",
      FileFlow: "Pipeline intelligent de traitement de fichiers, avec plus de 100 formats pris en charge et un traitement automatisé.",
      InsightFlow: "Plateforme d’observabilité avec un tableau de bord qui réunit logs, métriques et traces.",
      SecureFlow: "Sécurité de bout en bout pour les microservices : authentification, autorisation et gestion des secrets.",
      PhytoScan: "Le suivi de la santé des plantes simplifié : des scans par IA qui détectent maladies et ravageurs.",
      Greener: "Boutique de plantes en ligne avec détection des maladies par IA.",
    },
  },
  contact: {
    title: ["Contactez", "Moi"],
    lines: ["Un projet en tête ?", "Réalisons-le ensemble !"],
    copy: "Copier l’adresse e-mail",
    copied: "Copié !",
    thanks: "Merci de votre visite ! Restons connectés.",
    top: "Retour en haut",
  },
};

export const content: Record<Lang, Content> = { en, fr };

export const projects: { name: keyof Content["projects"]["descriptions"]; image: StaticImageData; link: string }[] = [
  { name: "Verdeseeds", image: verdeseeds, link: "https://github.com/ahmed-SIEM/SpringBack" },
  { name: "Valero", image: valero, link: "https://kabsimontassar.github.io/Valero" },
  { name: "FileFlow", image: fileflow, link: "https://github.com/KabsiMontassar/IFPP-Intelligent-File-Processing-Pipeline" },
  { name: "InsightFlow", image: insightflow, link: "https://github.com/KabsiMontassar/DSLM_Dashboard_for_Surveilling_Logs_-_Metrics" },
  { name: "SecureFlow", image: secureflow, link: "https://github.com/KabsiMontassar/ASeSt_Authentication_-_Security_Stack" },
  { name: "PhytoScan", image: phytoscan, link: "https://huggingface.co/spaces/montassarTester/PlantDetection" },
  { name: "Greener", image: greener, link: "https://github.com/KabsiMontassar/GreenerGemini" },
];
