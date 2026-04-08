const formationsData = {
    1: {
        title: "Gescom",
        image: "formations/formation-01.jpeg",
        format: "Présentiel",
        duration: "3 jours",
        level: "Intermédiaire",
        rating: "4.9/5",
        description: "Tableaux de bord, budgets et indicateurs KPI pour piloter efficacement votre entreprise.",
        objectives: [
            "Construire des tableaux de bord fiables",
            "Analyser les écarts budgétaires",
            "Piloter la performance avec des KPI pertinents"
        ],
        program: [
            "Architecture du contrôle de gestion",
            "Budget, forecast et suivi",
            "Cas pratiques et restitution managériale"
        ]
    },
    2: {
        title: "Fiscalités",
        image: "formations/formation-02.jpeg",
        format: "Hybride",
        duration: "2 jours",
        level: "Débutant à intermédiaire",
        rating: "4.8/5",
        description: "Maîtrisez les coûts, marges et rentabilité pour des décisions financières éclairées.",
        objectives: [
            "Comprendre les coûts directs et indirects",
            "Calculer la rentabilité par activité",
            "Aider la prise de décision par les chiffres"
        ],
        program: [
            "Méthodes de calcul des coûts",
            "Analyses de marges et seuil de rentabilité",
            "Ateliers de simulation"
        ]
    },
    3: {
        title: "Traitement, Analyse et Visualisation des données",
        image: "formations/formation-03.jpeg",
        format: "Présentiel",
        duration: "4 jours",
        level: "Intermédiaire",
        rating: "4.9/5",
        description: "Planification, gestion des risques et leadership pour mener vos projets à succès.",
        objectives: [
            "Structurer un projet de A à Z",
            "Maîtriser le planning et les risques",
            "Animer efficacement les parties prenantes"
        ],
        program: [
            "Cadrage et gouvernance projet",
            "Planification, budget et risques",
            "Suivi, reporting et retour d'expérience"
        ]
    },
    4: {
        title: "Gestion des ressources humaines",
        image: "formations/formation-04.jpeg",
        format: "Présentiel",
        duration: "3 jours",
        level: "Intermédiaire",
        rating: "4.8/5",
        description: "Programme pratique pour renforcer les compétences des équipes et améliorer la performance opérationnelle.",
        objectives: ["Renforcer les pratiques métier", "Optimiser les processus", "Améliorer la collaboration"],
        program: ["Diagnostic initial", "Ateliers pratiques", "Plan d'action terrain"]
    },
    5: {
        title: "PowerBI",
        image: "formations/formation-05.jpeg",
        format: "Hybride",
        duration: "2 jours",
        level: "Débutant",
        rating: "4.9/5",
        description: "Accompagnement concret avec études de cas pour développer les bonnes pratiques de gestion et de pilotage.",
        objectives: ["Structurer les routines de gestion", "Mieux lire les indicateurs", "Prendre des décisions factuelles"],
        program: ["Fondamentaux", "Mises en situation", "Évaluation des acquis"]
    },
    6: {
        title: "Contrôleur de gestion senior",
        image: "formations/formation-06.jpeg",
        format: "Présentiel",
        duration: "4 jours",
        level: "Intermédiaire",
        rating: "4.8/5",
        description: "Formation orientée résultats pour structurer les processus et gagner en efficacité dans les projets.",
        objectives: ["Standardiser les méthodes", "Réduire les pertes de temps", "Améliorer le pilotage"],
        program: ["Cartographie des processus", "Optimisation", "Suivi des résultats"]
    },
    7: {
        title: "Analyse risque de crédit microfinance",
        image: "formations/formation-07.jpeg",
        format: "Présentiel",
        duration: "3 jours",
        level: "Intermédiaire",
        rating: "4.9/5",
        description: "Approche progressive pour monter en compétence sur les outils de gestion et de suivi de performance.",
        objectives: ["Maîtriser les outils", "Suivre les objectifs", "Aligner l'équipe"],
        program: ["Outils de pilotage", "KPI opérationnels", "Atelier de déploiement"]
    },
    8: {
        title: "Contrôleur de gestion senior",
        image: "formations/formation-08.jpeg",
        format: "Hybride",
        duration: "2 jours",
        level: "Débutant à intermédiaire",
        rating: "4.7/5",
        description: "Sessions interactives et exercices pratiques pour améliorer l'organisation et la prise de décision.",
        objectives: ["Structurer l'organisation", "Fluidifier la communication", "Mieux prioriser"],
        program: ["Méthodes d'organisation", "Ateliers collaboratifs", "Plan de progression"]
    },
    9: {
        title: "Analyse financière pour le crédit bancaire",
        image: "formations/formation-09.jpeg",
        format: "Présentiel",
        duration: "3 jours",
        level: "Intermédiaire",
        rating: "4.8/5",
        description: "Contenus adaptés à votre contexte pour accélérer la montée en compétence des collaborateurs.",
        objectives: ["Adapter les pratiques", "Acquérir des réflexes métier", "Mesurer l'impact"],
        program: ["Analyse du contexte", "Parcours personnalisé", "Suivi post-formation"]
    },
    10: {
        title: "Gestionnaire de banque",
        image: "formations/formation-10.jpeg",
        format: "Présentiel",
        duration: "4 jours",
        level: "Avancé",
        rating: "4.9/5",
        description: "Méthodes, outils et bonnes pratiques pour structurer durablement la performance de l'équipe.",
        objectives: ["Consolider les pratiques", "Augmenter la productivité", "Stabiliser les résultats"],
        program: ["Méthodologie avancée", "Pilotage de la performance", "Coaching d'application"]
    },
    11: {
        title: "SAGE PAIE",
        image: "formations/formation-11.jpeg",
        format: "Hybride",
        duration: "2 jours",
        level: "Intermédiaire",
        rating: "4.8/5",
        description: "Parcours opérationnel pour consolider les acquis et appliquer immédiatement les notions en entreprise.",
        objectives: ["Renforcer les acquis", "Accélérer la mise en pratique", "Uniformiser les standards"],
        program: ["Rappel des fondamentaux", "Cas réels", "Feuille de route d'application"]
    },
    12: {
        title: "Comptabilité informatisée avec sage 100",
        image: "formations/formation-12.jpeg",
        format: "Présentiel",
        duration: "3 jours",
        level: "Avancé",
        rating: "4.9/5",
        description: "Formation avancée pour optimiser la coordination des équipes et atteindre des objectifs ambitieux.",
        objectives: ["Aligner les équipes", "Sécuriser l'exécution", "Maximiser la performance"],
        program: ["Leadership opérationnel", "Coordination transverse", "Pilotage des priorités"]
    }
};

const themeToggleBtn = document.getElementById("theme-toggle");

function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("theme-dark", isDark);

    if (themeToggleBtn) {
        themeToggleBtn.setAttribute("aria-label", isDark ? "Activer le theme clair" : "Activer le theme sombre");
        themeToggleBtn.setAttribute("title", isDark ? "Theme clair" : "Theme sombre");
    }
}

const savedTheme = localStorage.getItem("3w_theme");
const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
        const nextTheme = document.body.classList.contains("theme-dark") ? "light" : "dark";
        applyTheme(nextTheme);
        localStorage.setItem("3w_theme", nextTheme);
    });
}

function fillList(elementId, items) {
    const target = document.getElementById(elementId);
    if (!target) return;
    target.innerHTML = "";
    items.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        target.appendChild(li);
    });
}

function renderFormationDetail() {
    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get("id"));
    const data = formationsData[id] || formationsData[1];

    const image = document.getElementById("detail-image");
    const title = document.getElementById("detail-title");
    const format = document.getElementById("detail-format");
    const description = document.getElementById("detail-description");
    const duration = document.getElementById("detail-duration");
    const level = document.getElementById("detail-level");
    const rating = document.getElementById("detail-rating");

    if (image) {
        image.src = data.image;
        image.alt = data.title;
    }
    if (title) title.textContent = data.title;
    if (format) format.textContent = data.format;
    if (description) description.textContent = data.description;
    if (duration) duration.textContent = `Duree: ${data.duration}`;
    if (level) level.textContent = `Niveau: ${data.level}`;
    if (rating) rating.textContent = `Note: ${data.rating}`;

    fillList("detail-objectives", data.objectives);
    fillList("detail-program", data.program);

    document.title = `${data.title} | 3W Consult`;
}

renderFormationDetail();