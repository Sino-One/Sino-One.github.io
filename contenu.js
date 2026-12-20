/* ------------------------------------------------------------------
   TOUT LE CONTENU DU SITE EST ICI. Vous n'avez pas besoin de toucher
   aux autres fichiers pour ajouter un projet, une photo ou un morceau.
   ------------------------------------------------------------------ */
const CONTENU = {
  // Mentions « exemple » affichées sous chaque section.
  // Passez une section à false quand ses contenus sont les vôtres.
  exemples: { photos: true, musique: true },

  // true : les projets marqués « brouillon » sont visibles, avec la mention
  // « Fiche en préparation ». Passez à false avant la mise en ligne.
  brouillons: true,

  nom: "Sinwan Meynaud",
  email: "sinwan.meynaud@gmail.com",
  // Seuls les réseaux dont l'adresse est remplie s'affichent.
  reseaux: { GitHub: "", LinkedIn: "", Instagram: "", SoundCloud: "", YouTube: "" },

  /* À PROPOS
     bio       un paragraphe par élément, 4 ou 5 phrases au total
     portrait  facultatif, ex. "photos/portrait.jpg"
     cv        facultatif, ex. "cv.pdf" : le bouton apparaît quand c'est rempli
     parcours  du plus récent au plus ancien, 3 à 5 lignes suffisent */
  apropos: {
    bio: [
      "Je conçois des sites, des applications et des plateformes de données, en JavaScript et en Python. Aujourd'hui, je travaille sur les données climatiques à Météo-France, à Toulouse.",
      "Mon parcours mêle ingénierie, freelance et enseignement : j'aime autant construire un outil que l'expliquer.",
      "Le reste du temps, je photographie, je compose de la musique et je vole en parapente, ce qui me ramène toujours à la météo.",
    ],
    portrait: "",
    cv: "",
    parcours: [
      { dates: "Depuis 2026", titre: "Ingénieur logiciel, full stack", lieu: "Météo-France, Toulouse", detail: "BDClimatS, un catalogue de données climatiques, et une plateforme de calcul d'indicateurs." },
      { dates: "Depuis 2022", titre: "Développeur web et mobile freelance", lieu: "Indépendant", detail: "Conception d'applications, dont Mangora, Treas et Stud'IFF." },
      { dates: "2023 à 2025", titre: "Développeur et formateur, en alternance", lieu: "CCI, Avignon", detail: "Cours en BTS SIO et Bachelor CDA, et développement d'une plateforme pédagogique augmentée par l'IA." },
      { dates: "2025", titre: "Manager de projets informatiques", lieu: "Titre professionnel RNCP niveau 7, FEDE", detail: "Spécialité application intelligente et big data." },
      { dates: "2021 à 2022", titre: "Développeur mobile", lieu: "CBA informatique libérale, Avignon", detail: "Application mobile et web Agathe You." },
      { dates: "2020 à 2021", titre: "Développeur web", lieu: "Humanroads, Avignon", detail: "My Road, le GPS de l'orientation, avec l'Étudiant." },
    ],
    outils: {
      "Web": "React, TypeScript, JavaScript, Node.js, Angular",
      "Back et données": "Python, Django, FastAPI, Airflow, PostgreSQL, PostGIS",
      "Data et IA": "pandas, Spark, Elasticsearch, fast.ai, RAG, LLM locaux",
      "Déploiement": "Docker, GitLab CI/CD, Ansible, Keycloak, Linux",
      "Musique": "Ableton Live, guitare",
    },
  },

  /* PROJETS
     id         unique, en minuscules avec des tirets (sert au lien direct)
     domaines   un ou plusieurs parmi "web", "data", "photo", "musique"
     annee      facultatif : une année (2024) ou "En cours", qui place le projet en tête ;
                sans année, le projet passe en fin de liste
     phare      true pour l'afficher en grand en haut (3 au maximum)
     brouillon  true tant que la fiche n'est pas terminée
     texte      facultatif, un paragraphe par élément
     forme      facultatif, dessin en points à la place de ceux des domaines ("echecs", "turf", "treas", "tuteur")
     demo       facultatif, nom d'un fichier du dossier demos/ (ex. "echecs")
     image      facultatif, ex. "photos/mon-projet.jpg"
     liens      facultatif, ex. { "Voir le site": "https://…", "Code": "https://…" } */
  projets: [
    { id: "openpolitik", titre: "OpenPolitik", annee: 2026, domaines: ["web", "data"], phare: true,
      tags: ["Next.js", "TypeScript", "Python"],
      resume: "Comprendre les enjeux de la présidentielle de 2027, avec une source pour chaque donnée.",
      texte: ["Une image par enjeu, puis les chiffres, qui décide, les arbitrages et ce qu'en disent les candidats.",
        "Le site est entièrement statique : il lit des fiches YAML, validées à chaque construction. Des scripts Python archivent les sources et vérifient que les extraits cités y figurent bien."] },
    { id: "manemo", titre: "Manemo", annee: 2026, domaines: ["web", "data"],
      tags: ["React", "TypeScript", "LLM"],
      resume: "Un journal intelligent qui relie vos idées entre elles, 100 % local par défaut.",
      texte: ["On écrit librement. L'IA extrait les concepts, les range dans des domaines que l'on valide, et pose une question ouverte quand deux idées éloignées se répondent.",
        "Le principe : l'IA propose, la personne décide. Rien n'entre en base sans relecture."] },
    { id: "mangora", titre: "Mangora", annee: 2023, domaines: ["web"], phare: true,
      tags: ["React", "Node.js", "Express", "MongoDB"],
      resume: "Une plateforme qui sert d'annuaire du social, avec une carte des structures.",
      texte: ["Conception et développement complets, de l'interface React à l'API Node.js."],
      liens: { "Voir le site": "https://mangora-social.vercel.app" } },
    { id: "stud-iff", titre: "Stud'IFF", annee: "En cours", domaines: ["web", "data"],
      tags: ["React", "Node.js", "FastAPI", "PostgreSQL", "RAG", "Docker"],
      resume: "Une plateforme pédagogique pour organismes de formation, avec un assistant IA.",
      texte: ["Trois parcours : administration, formateur et apprenant.",
        "Un service d'IA indexe les supports de cours, répond aux questions à partir de ces documents (RAG) et génère des quiz."] },
    { id: "gps-orientation", titre: "My Road, le GPS de l'orientation", annee: 2021, domaines: ["web"],
      tags: ["Angular", "NgRx", "RxJS", "PWA"],
      resume: "Une application web d'orientation, développée chez Humanroads avec l'Étudiant.",
      liens: { "Voir la vidéo": "https://www.facebook.com/letudiant.fr/videos/my-road-le-gps-de-lorientation-/770418907010669/" } },
    { id: "agathe-you", titre: "Agathe You", annee: 2022, domaines: ["web"],
      tags: ["Angular"], resume: "Une application mobile et web, développée chez CBA informatique libérale." },
    { id: "prediction-turf", titre: "Prédiction turf", annee: 2025, domaines: ["data"], forme: "turf",
      tags: ["Python", "pandas", "scikit-learn", "XGBoost", "LightGBM", "Tkinter"],
      resume: "Prédire l'arrivée des courses hippiques, et apprendre à se méfier d'un score trop beau.",
      texte: [
        "Le projet commence fin 2024 par douze notebooks sur des courses de 1990 à 2020 : nettoyage, régression logistique, forêts aléatoires, XGBoost, puis une chaîne de quatre modèles qui écarte d'abord les perdants. Il continue en 2025 avec dix ans de courses françaises, une application de bureau qui affiche les probabilités de chaque partant, et un modèle qui classe les chevaux entre eux (LightGBM).",
        "La première chaîne annonçait 59 % de gagnants parmi les chevaux retenus. Trop beau : elle utilisait des notes de performance très probablement attribuées après la course. À elle seule, l'une d'elles désigne le gagnant 7 fois sur 10. Dans les données de 2025, ce sont les cotes qui semblent garder une trace du résultat.",
        "Le modèle de classement a donc été remesuré pour ce site, sans les cotes et sans les doublons, sur un échantillon d'une course sur dix. Son premier choix gagne dans 27 % des 9 557 courses de test, contre 12 % au hasard.",
        "Est-ce assez pour parier ? Non. Sur les 3 026 courses où toutes les cotes sont connues, le favori gagne dans 36 % des cas, le choix du modèle dans 24 %.",
      ] },
    { id: "notes-de-cinema", titre: "Notes de cinéma", annee: 2025, domaines: ["data"], demo: "cinema",
      tags: ["Python", "scikit-learn", "spaCy", "GloVe", "NLP"],
      resume: "Lire une critique de film et deviner si elle est positive ou négative.",
      texte: [
        "Le point de départ : 50 000 critiques IMDB en anglais, déjà classées en positives et négatives. Chaque texte est nettoyé, réduit à ses mots utiles, puis transformé en nombres.",
        "Plusieurs approches sont comparées sur les mêmes 10 000 critiques de test. Compter les mots en donnant plus de poids aux plus rares (TF-IDF), puis appliquer une régression logistique, donne 88 % de bonnes réponses. Résumer chaque critique par la moyenne de ses vecteurs de mots (GloVe) n'en donne que 80 % : la moyenne efface les mots qui font la différence.",
        "La démo utilise une version allégée de la première méthode, réentraînée pour tourner dans votre navigateur : 89,5 % sur 9 917 critiques jamais vues. Elle compte les mots sans comprendre les phrases, donc l'ironie et les avis partagés la trompent facilement.",
      ] },
    { id: "treas", titre: "Treas", annee: 2023, domaines: ["web"], forme: "treas",
      tags: ["JavaScript", "React", "Node.js", "Express", "Web3", "Sass"],
      resume: "Un tableau de bord pour lire la trésorerie d'une adresse crypto, sur plusieurs blockchains à la fois.",
      texte: [
        "On colle une adresse publique, et Treas rassemble ce qu'elle possède sur plusieurs réseaux (Ethereum, Polygon, BSC, Avalanche…) : solde total en dollars, détail et variation de chaque jeton, répartition des avoirs. Pour Ethereum et Polygon, il ajoute les entrées et sorties mois par mois. Il ne fait que lire des données publiques : aucune connexion de portefeuille, aucune clé à confier.",
        "Nous étions deux développeurs, de novembre 2022 à janvier 2023. J'ai surtout travaillé sur l'interface React : découpage de la maquette en composants, tableau des avoirs avec ses variations, choix d'un réseau ou vue de tous les réseaux réunis.",
        "La difficulté était de faire parler des sources qui ne se ressemblent pas. Les soldes viennent de Moralis, les transactions d'Alchemy, les prix de CoinGecko : il faut reconnaître le même jeton partout avant de pouvoir additionner quoi que ce soit.",
        "Le projet est resté un prototype. Le dernier chantier, inachevé, déplaçait les calculs du navigateur vers un serveur Node.js.",
      ] },
    { id: "llm-education", titre: "LLM et éducation", annee: 2026, domaines: ["data"], forme: "tuteur",
      tags: ["Python", "Ollama", "RAG", "FastAPI", "Qdrant", "Docker", "LoRA"],
      resume: "Un tuteur de programmation qui guide l'élève vers la solution au lieu de la lui donner.",
      texte: [
        "L'idée vient d'un constat de formateur : un chatbot qui donne le code tout fait court-circuite l'apprentissage. Un bon tuteur pose des questions, donne des pistes et laisse l'élève trouver. Contrainte posée dès le départ : des modèles libres qui tournent en local.",
        "2024. Quatre modèles de code (Gemma, Magicoder, Granite Code, Notus) reçoivent les mêmes questions d'élèves. Chaque réponse est comparée à une réponse modèle qui guide et à une autre qui donne la solution. L'essai, sur trois questions seulement, montre surtout les limites de la mesure : une réponse qui livre tout le code peut ressembler à la bonne.",
        "2025. Un jeu d'exemples prend forme : le code de l'élève, l'erreur obtenue, l'indice attendu. Il sert à des essais de spécialisation de modèles (Gemma 2, Mistral 7B, LoRA), suivis dans Weights & Biases.",
        "2026. PedagoRAGApi, une API qui répond à partir des supports du cours. Le formateur dépose ses PDF, découpés et indexés dans Qdrant. Le modèle (Qwen 2.5, via Ollama) répond en citant les pages utilisées. Si rien de proche n'est trouvé, l'API le dit au lieu d'inventer. Chaque question est journalisée pour que le formateur garde la main.",
      ] },
    { id: "bilan-competences", titre: "Bilan de compétences", annee: 2023, domaines: ["web"],
      tags: ["PHP", "MySQL", "JavaScript", "FPDF"],
      resume: "Une application de bilans de compétences en ligne pour Mjo-Formations et son réseau de formateurs franchisés.",
      texte: [
        "Mjo-Formations, organisme de formation et de coaching, travaille avec un réseau de formateurs franchisés. L'application fait passer en ligne les tests du bilan de compétences : questionnaires d'auto-évaluation, compétences notées de 0 à 3, et profils (Analyser, Leader, Artist…).",
        "Trois espaces s'y partagent le travail. L'administration construit les tests : questions, réponses, groupes et profils. Le formateur franchisé invite ses clients et suit leurs résultats, sans pouvoir toucher aux tests. Le candidat reçoit son invitation, crée son mot de passe et répond aux questions, une par une.",
        "J'ai repris cette application existante fin 2023 pour la faire évoluer selon les demandes de la cliente : espace et invitations des franchisés, résultats en graphiques téléchargeables en PDF, mise en couleur des bilans.",
      ] },
    { id: "jardin-entreprises", titre: "Jardin d'entreprises", annee: 2021, domaines: ["web"],
      tags: [], resume: "Création de site, automatisation, hébergement et outils de gestion." },
    { id: "easychess", titre: "EasyChess", annee: 2025, domaines: ["data"], phare: true, forme: "echecs", demo: "echecs",
      tags: ["Python", "PyTorch", "OpenCV", "Kotlin", "Android"],
      resume: "Un réseau de neurones qui lit un échiquier sur une capture d'écran, puis laisse Stockfish proposer les meilleurs coups.",
      texte: [
        "Le plus difficile n'est pas de trouver le coup, Stockfish le fait très bien, mais de comprendre l'image. Je découpe l'échiquier en 64 cases et un petit CNN classe chacune d'elles : vide, ou l'une des 12 pièces.",
        "Aucune annotation à la main : dans le jeu de données Kaggle utilisé, le nom de chaque image contient déjà la position. Découper les images suffit donc à créer les exemples d'entraînement.",
        "Le modèle reconnaît 98,4 % des cases sur un échantillon de 1 560 images de validation. Assez léger pour un téléphone, il a ensuite été intégré à une application Android en Kotlin.",
        "Limites : l'échiquier doit être bien recadré et vu de dessus. La suite prévue est de le détecter automatiquement dans l'écran. C'est un outil d'étude, à ne pas utiliser pendant une partie contre quelqu'un.",
      ] },
  ],

  /* PHOTOS : déposez vos fichiers dans le dossier photos/.
     JPG ou WebP, environ 1600 px de large pour un chargement rapide. */
  photos: [
    { fichier: "photos/brume.jpg", titre: "Crêtes dans la brume", serie: "Reliefs" },
    { fichier: "photos/maree.jpg", titre: "Dernière lumière", serie: "Eaux" },
    { fichier: "photos/fenetres.jpg", titre: "Fenêtres", serie: "Nuits" },
    { fichier: "photos/dunes.jpg", titre: "Dunes", serie: "Reliefs" },
    { fichier: "photos/rotation.jpg", titre: "Rotation", serie: "Nuits" },
    { fichier: "photos/reflet.jpg", titre: "Reflet", serie: "Eaux" },
  ],

  /* MUSIQUE : déposez vos MP3 dans le dossier musique/.
     « onde » est facultatif : sans lui, la forme d'onde se dessine
     au premier clic sur lecture (une fois le site en ligne). */
  morceaux: [
    { fichier: "musique/chambre-noire.mp3", titre: "Chambre noire", genre: "Ambient", annee: 2026, duree: 18,
      onde: "145656666665647677798888888666666768767675755668777767867677787777777676877988888887421000" },
    { fichier: "musique/gradient.mp3", titre: "Gradient", genre: "Électronique", annee: 2025, duree: 17,
      onde: "123333433345555567655879668677687685887956767658786586886766867867569887476686777856421000" },
    { fichier: "musique/longue-pose.mp3", titre: "Longue pose", genre: "Nappes", annee: 2024, duree: 16,
      onde: "245677766777767787656776677877777766787666866777777666788766976765677787777787678964210000" },
  ],
};
