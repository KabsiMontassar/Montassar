import type { StaticImageData } from "next/image";
import type { Lang } from "./content";
import admin from "./shots/admin.webp";
import dashboard from "./shots/dashboard.webp";
import document from "./shots/document.webp";
import search from "./shots/search.webp";
import trace from "./shots/trace.webp";
import user from "./shots/user.webp";

type Page = {
  name: "FileFlow" | "InsightFlow" | "SecureFlow";
  intro: string;
  date: string;
  stack: string;
  problem: string;
  /** Where the line passes, and what each stop uses. */
  stops: { name: string; text: string; uses?: [name: string, text: string][] }[];
  decision: [title: string, text: string];
  /** Real screenshots, in `src/shots`. */
  shots: { src: StaticImageData; text: string }[];
  result: string[];
  next: string;
};
export type Slug = "fileflow" | "secureflow" | "insightflow";

const en: Record<Slug, Page> = {
  fileflow: {
    name: "FileFlow",
    intro: "Send a file, and the rest happens in the background: its text is read, images get thumbnails, videos get a still, and everything can be searched.",
    date: "October 2025",
    stack: "TypeScript, Express, PostgreSQL, Redis, MinIO, Docker",
    problem: "Reading a document, resizing an image or opening a video takes time. If the server does that work during the upload, the visitor waits, and one heavy file can slow everyone down.",
    stops: [
      { name: "API", text: "Checks the type and size of each file, then answers.", uses: [["MinIO", "Keeps the original file"], ["PostgreSQL", "Keeps its record and status"]] },
      { name: "Queue", text: "Redis holds the jobs until a worker is free.", uses: [["Bull", "One queue per kind of work"]] },
      { name: "Worker", text: "A separate process does the heavy part.", uses: [["Tika", "Details and text"], ["Sharp", "Image thumbnails"], ["FFmpeg", "Video stills"]] },
      { name: "Storage", text: "The results are saved, ready to search.", uses: [["PostgreSQL", "Details and text"], ["MinIO", "Previews, in their own bucket"]] },
    ],
    decision: ["Answer first, work later", "The API only does what cannot wait: it checks the file, stores it, records it and adds jobs to a queue. The price is a second process to run, and a file that is not ready at once. So each file carries a status, and a job that fails is tried up to three times, with a longer pause before each new try."],
    shots: [
      { src: document, text: "A PDF after processing: its title, its page count and the text found inside." },
      { src: search, text: "A search for one word, found inside that PDF." },
    ],
    result: ["25 file types accepted, up to 100 MB each and 10 files at a time.", "Search reaches the text inside the documents, not only their names.", "Three thumbnail sizes for JPEG, PNG, GIF and TIFF images, and a still for each video.", "The same file sent twice is recognised by its SHA-256 hash and stored once."],
    next: "Sign-in, so that each person only sees their own files. Today it is an API for one user, on one machine.",
  },
  secureflow: {
    name: "SecureFlow",
    intro: "Who are you, what may you do, and where are the secrets kept? Here, each question has its own service.",
    date: "September 2025",
    stack: "Ory Kratos, Hydra and Oathkeeper, Vault, Casbin, Node.js, Docker",
    problem: "When every service handles sign-in on its own, each one does it a little differently. Passwords end up in the code, permissions are changed by hand, and one weak service is enough to open the door.",
    stops: [
      { name: "Kratos", text: "Accounts, passwords and sessions.", uses: [["Sign-in pages", "Sign up, sign in, sign out"]] },
      { name: "Hydra", text: "Issues the access token, with OAuth 2.0 and OpenID Connect." },
      { name: "Oathkeeper", text: "The gateway: without a valid token, nothing passes." },
      { name: "Service", text: "Checks the token again, then the permission.", uses: [["Casbin", "Who may do what"], ["Vault", "Holds a sample secret"], ["PostgreSQL", "Accounts and rules"]] },
    ],
    decision: ["Check twice", "The gateway already verifies each token. The service verifies it again, with the same public keys, before it looks at the permissions. That repeats some work on every request, but a request that finds another way in is still refused without a valid token."],
    shots: [
      { src: user, text: "A new user: the service answers for the profile and refuses the rest." },
      { src: admin, text: "The same page for an administrator: everything opens." },
    ],
    result: ["Seven services started from one Docker Compose file.", "Sign-up, sign-in, sessions and sign-out, with their own pages.", "One access token travels the whole way, from sign-in to the service.", "Permissions by role: a new user reads their own profile, an administrator also reaches the secret.", "11 automatic checks follow a new person from sign-up to a refused request."],
    next: "Email verification, password reset and HTTPS. This is a demonstration, not a production setup: Vault still runs in development mode.",
  },
  insightflow: {
    name: "InsightFlow",
    intro: "Logs, metrics and traces from the same application, on one Grafana dashboard.",
    date: "September 2025",
    stack: "Grafana, Prometheus, Loki, Tempo, OpenTelemetry, Node.js, Docker",
    problem: "When something breaks, the answer is spread out: the error is in the logs, the slowdown is in the metrics and the path is in the traces. Looking in three separate places takes time.",
    stops: [
      { name: "Produce", text: "A sample application creates real signals, and errors on purpose.", uses: [["Node Exporter", "The machine"], ["cAdvisor", "The containers"]] },
      { name: "Collect", text: "Each signal goes to the store made for it.", uses: [["Loki", "Logs"], ["Prometheus", "Metrics"], ["Tempo", "Traces"]] },
      { name: "Watch", text: "One place to search all three.", uses: [["Grafana", "Dashboards and search"], ["Alertmanager", "Groups alerts and passes them on"]] },
    ],
    decision: ["Push or pull", "Logs and traces are pushed by the application. Prometheus reads the metrics from it every five seconds, and sees by itself when it stops answering. I also tried pushing the metrics through an OpenTelemetry collector. That was one more service to run, so I took it out."],
    shots: [
      { src: dashboard, text: "The dashboard under test traffic. One request in six fails on purpose, so an alert is firing." },
      { src: trace, text: "One request, step by step." },
    ],
    result: ["Eight services started from one Docker Compose file.", "Metrics from the machine, the containers and the application, read by Prometheus.", "A log line opens the request it belongs to, and a request opens its log lines.", "Three alert rules: too many errors, slow answers, a service that stops answering."],
    next: "Watch a real application instead of the sample one, and send its alerts by email.",
  },
};

const fr: Record<Slug, Page> = {
  fileflow: {
    name: "FileFlow",
    intro: "Envoyez un fichier, le reste se passe en arrière-plan\u00a0: son texte est lu, les images reçoivent des miniatures, les vidéos un aperçu, et tout devient consultable par recherche.",
    date: "Octobre 2025",
    stack: "TypeScript, Express, PostgreSQL, Redis, MinIO, Docker",
    problem: "Lire un document, redimensionner une image ou ouvrir une vidéo prend du temps. Si le serveur fait ce travail pendant l’envoi, le visiteur attend, et un seul fichier lourd peut ralentir tout le monde.",
    stops: [
      { name: "API", text: "Vérifie le type et la taille de chaque fichier, puis répond.", uses: [["MinIO", "Garde le fichier d’origine"], ["PostgreSQL", "Garde sa fiche et son statut"]] },
      { name: "File d’attente", text: "Redis garde les tâches jusqu’à ce qu’elles soient prises en charge.", uses: [["Bull", "Une file par type de travail"]] },
      { name: "Worker", text: "Un processus séparé fait le travail lourd.", uses: [["Tika", "Informations et texte"], ["Sharp", "Miniatures d’images"], ["FFmpeg", "Aperçus de vidéos"]] },
      { name: "Stockage", text: "Les résultats sont enregistrés, prêts pour la recherche.", uses: [["PostgreSQL", "Informations et texte"], ["MinIO", "Aperçus, dans leur propre espace"]] },
    ],
    decision: ["Répondre d’abord, travailler ensuite", "L’API ne fait que ce qui ne peut pas attendre\u00a0: elle vérifie le fichier, le stocke, l’enregistre et ajoute des tâches à une file. Le prix à payer\u00a0: un deuxième processus à faire tourner, et un fichier qui n’est pas prêt tout de suite. Chaque fichier porte donc un statut, et une tâche qui échoue est tentée jusqu’à trois fois, avec une pause plus longue avant chaque nouvel essai."],
    shots: [
      { src: document, text: "Un PDF après traitement\u00a0: son titre, son nombre de pages et le texte trouvé à l’intérieur." },
      { src: search, text: "La recherche d’un mot, trouvé à l’intérieur de ce PDF." },
    ],
    result: ["25 types de fichiers acceptés, jusqu’à 100\u00a0Mo chacun et 10 fichiers à la fois.", "La recherche va jusque dans le texte des documents, pas seulement dans leur nom.", "Trois tailles de miniatures pour les images JPEG, PNG, GIF et TIFF, et un aperçu par vidéo.", "Un fichier envoyé deux fois est reconnu à son empreinte SHA-256 et stocké une seule fois."],
    next: "La connexion, pour que chacun ne voie que ses propres fichiers. Aujourd’hui, c’est une API pour une seule personne, sur une seule machine.",
  },
  secureflow: {
    name: "SecureFlow",
    intro: "Qui êtes-vous, que pouvez-vous faire, et où sont gardés les secrets\u00a0? Ici, chaque question a son propre service.",
    date: "Septembre 2025",
    stack: "Ory Kratos, Hydra et Oathkeeper, Vault, Casbin, Node.js, Docker",
    problem: "Quand chaque service gère la connexion de son côté, chacun le fait un peu différemment. Des mots de passe se retrouvent dans le code, les droits sont modifiés à la main, et un seul service fragile suffit à ouvrir la porte.",
    stops: [
      { name: "Kratos", text: "Comptes, mots de passe et sessions.", uses: [["Pages de connexion", "Inscription, connexion, déconnexion"]] },
      { name: "Hydra", text: "Délivre le jeton d’accès, avec OAuth 2.0 et OpenID Connect." },
      { name: "Oathkeeper", text: "La passerelle\u00a0: sans jeton valide, rien ne passe." },
      { name: "Service", text: "Vérifie encore le jeton, puis les droits.", uses: [["Casbin", "Qui peut faire quoi"], ["Vault", "Garde un secret d’exemple"], ["PostgreSQL", "Comptes et règles"]] },
    ],
    decision: ["Vérifier deux fois", "La passerelle vérifie déjà chaque jeton. Le service le vérifie à nouveau, avec les mêmes clés publiques, avant de regarder les droits. Cela répète un peu de travail à chaque requête, mais une requête qui trouve un autre chemin est quand même refusée sans jeton valide."],
    shots: [
      { src: user, text: "Un nouvel utilisateur\u00a0: le service répond pour le profil et refuse le reste." },
      { src: admin, text: "La même page pour un administrateur\u00a0: tout s’ouvre." },
    ],
    result: ["Sept services démarrés par un seul fichier Docker Compose.", "Inscription, connexion, sessions et déconnexion, avec leurs propres pages.", "Un seul jeton d’accès fait tout le chemin, de la connexion au service.", "Des droits par rôle\u00a0: un nouvel utilisateur lit son profil, un administrateur accède aussi au secret.", "11 vérifications automatiques suivent une personne, de son inscription à une requête refusée."],
    next: "La vérification de l’e-mail, la réinitialisation du mot de passe et HTTPS. C’est une démonstration, pas une installation de production\u00a0: Vault tourne encore en mode développement.",
  },
  insightflow: {
    name: "InsightFlow",
    intro: "Les logs, les métriques et les traces d’une même application, sur un seul tableau de bord Grafana.",
    date: "Septembre 2025",
    stack: "Grafana, Prometheus, Loki, Tempo, OpenTelemetry, Node.js, Docker",
    problem: "Quand quelque chose casse, la réponse est dispersée\u00a0: l’erreur est dans les logs, le ralentissement dans les métriques et le chemin dans les traces. Chercher à trois endroits différents prend du temps.",
    stops: [
      { name: "Produire", text: "Une application d’exemple crée de vrais signaux, et des erreurs volontaires.", uses: [["Node Exporter", "La machine"], ["cAdvisor", "Les conteneurs"]] },
      { name: "Collecter", text: "Chaque signal va dans l’outil fait pour lui.", uses: [["Loki", "Logs"], ["Prometheus", "Métriques"], ["Tempo", "Traces"]] },
      { name: "Observer", text: "Un seul endroit pour chercher dans les trois.", uses: [["Grafana", "Tableaux de bord et recherche"], ["Alertmanager", "Regroupe les alertes et les transmet"]] },
    ],
    decision: ["Pousser ou tirer", "Les logs et les traces sont envoyés par l’application. Prometheus lit ses métriques toutes les cinq secondes, et voit tout seul quand elle ne répond plus. J’ai aussi essayé d’envoyer les métriques par un collecteur OpenTelemetry. C’était un service de plus à faire tourner, donc je l’ai retiré."],
    shots: [
      { src: dashboard, text: "Le tableau de bord pendant un test. Une requête sur six échoue exprès, donc une alerte est active." },
      { src: trace, text: "Une requête, étape par étape." },
    ],
    result: ["Huit services démarrés par un seul fichier Docker Compose.", "Les métriques de la machine, des conteneurs et de l’application, lues par Prometheus.", "Une ligne de log ouvre la requête dont elle vient, et une requête ouvre ses lignes de log.", "Trois règles d’alerte\u00a0: trop d’erreurs, des réponses lentes, un service qui ne répond plus."],
    next: "Observer une vraie application à la place de l’exemple, et envoyer ses alertes par e-mail.",
  },
};

export const projects: Record<Lang, Record<Slug, Page>> = { en, fr };
export const slugs = Object.keys(en) as Slug[];
