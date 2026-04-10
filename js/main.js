// ============================================
// 3W Consult — Main JavaScript
// Langue: FR | EN | MG
// ============================================

// =====================
// TRANSLATIONS
// =====================
const translations = {
    fr: {
        // Navbar
        nav_home: "Accueil",
        nav_services: "Services",
        nav_about: "À propos",
        nav_formations: "Formations",
        nav_process: "Processus",
        nav_contact: "Contact",
        nav_cta: "Prendre RDV",

        // Hero
        hero_badge: "Cabinet de conseil & formation",
        hero_title: "Votre partenaire pour",
        hero_title_accent: "l'excellence professionnelle",
        hero_desc: "3W Consult vous accompagne dans la maîtrise de la gestion d'entreprise, le contrôle de gestion et la performance organisationnelle.",
        hero_btn_primary: "Découvrir nos formations",
        hero_btn_outline: "Nous contacter",
        hero_stat1_num: "500+",
        hero_stat1_lbl: "Entreprises formées",
        hero_stat2_num: "15+",
        hero_stat2_lbl: "Ans d'expérience",
        hero_stat3_num: "98%",
        hero_stat3_lbl: "Satisfaction client",

        // Services
        services_label: "Nos services",
        services_title: "Des solutions sur-mesure pour votre croissance",
        services_desc: "Nous proposons une gamme complète de services pour renforcer vos compétences et optimiser vos performances.",
        svc1_title: "Power BI",
        svc1_desc: "Créez des tableaux de bord interactifs et transformez vos données en décisions stratégiques.",
        svc2_title: "Sage Compta",
        svc2_desc: "Maîtrisez la comptabilité avec Sage: saisie, journaux, états financiers et suivi complet.",
        svc3_title: "Sage Paie",
        svc3_desc: "Gérez efficacement la paie, les déclarations sociales et les processus RH avec Sage Paie.",
        svc4_title: "Gescom",
        svc4_desc: "Pilotez vos ventes, achats, stocks et facturation avec une gestion commerciale claire et performante.",

        // About
        about_label: "À propos de nous",
        about_title: "Experts en transformation organisationnelle",
        about_p1: "3W Consult est un cabinet de conseil et de formation spécialisé dans la gestion d'entreprise, le contrôle de gestion et l'optimisation des performances organisationnelles.",
        about_p2: "Depuis plus de 15 ans, nous accompagnons les dirigeants, managers et professionnels à développer leurs compétences et à atteindre leurs objectifs stratégiques.",
        about_f1: "Approche personnalisée adaptée à chaque entreprise",
        about_f2: "Formateurs experts avec expérience terrain",
        about_f3: "Résultats mesurables et durables",
        about_f4: "Suivi post-formation et accompagnement continu",
        about_btn: "En savoir plus",

        // Formations
        form_label: "Nos formations",
        form_title: "Développez vos compétences avec nos programmes",
        form_desc: "Des formations certifiantes et sur-mesure conçues pour répondre aux besoins réels du marché.",
        form1_title: "Gescom",
        form1_desc: "Tableaux de bord, budgets et indicateurs KPI pour piloter efficacement votre entreprise.",
        form2_title: "Fiscalités",
        form2_desc: "Maîtrisez les coûts, marges et rentabilité pour des décisions financières éclairées.",
        form3_title: "Traitement, Analyse et Visualisation des données",
        form3_desc: "Planification, gestion des risques et leadership pour mener vos projets à succès.",
        form4_title: "Gestion des ressources humaines",
        form5_title: "PowerBI",
        form6_title: "Contrôleur de gestion senior",
        form7_title: "Analyse risque de crédit microfinance",
        form8_title: "Contrôleur de gestion senior",
        form9_title: "Analyse financière pour le crédit bancaire",
        form10_title: "Gestionnaire de banque",
        form11_title: "SAGE PAIE",
        form12_title: "Comptabilité informatisée avec sage 100",
        form_duration: "jours",
        form_btn: "Voir toutes les formations",

        // Process
        proc_label: "Notre processus",
        proc_title: "Comment nous travaillons",
        proc_desc: "Un accompagnement structuré en 4 étapes pour garantir votre succès.",
        proc1_title: "Analyse des besoins",
        proc1_desc: "Diagnostic complet de vos besoins et objectifs organisationnels.",
        proc2_title: "Plan personnalisé",
        proc2_desc: "Conception d'un programme adapté à votre contexte et vos enjeux.",
        proc3_title: "Formation & Coaching",
        proc3_desc: "Animation par des experts avec cas pratiques et mises en situation.",
        proc4_title: "Suivi & Résultats",
        proc4_desc: "Évaluation des acquis et accompagnement pour la mise en pratique.",

        // Testimonials
        test_label: "Témoignages",
        test_title: "Ce que disent nos clients",
        test1_quote: "3W Consult a transformé notre approche du contrôle de gestion. Les formateurs sont exceptionnels et les résultats sont au rendez-vous.",
        test1_name: "Rakoto Jean",
        test1_role: "Directeur Financier, SOMIEX",
        test2_quote: "Une formation très pratique et adaptée à notre réalité. L'équipe 3W Consult est professionnelle et à l'écoute de nos besoins.",
        test2_name: "Raharinoro Marie",
        test2_role: "DRH, BNI Madagascar",
        test3_quote: "Grâce à 3W Consult, nous avons mis en place des tableaux de bord performants qui nous permettent de piloter efficacement notre activité.",
        test3_name: "Andriamaharo Pierre",
        test3_role: "CEO, TELMA Group",

        // Contact
        contact_label: "Contactez-nous",
        contact_title: "Parlons de votre projet",
        contact_desc: "Vous avez un projet de formation ou de conseil ? Contactez-nous et nous vous répondrons dans les 24 heures.",
        contact_phone_label: "Téléphone",
        contact_phone: "+261 34 00 000 00",
        contact_email_label: "Email",
        contact_email: "contact@3wconsult.mg",
        contact_addr_label: "Adresse",
        contact_addr: "Antananarivo, Madagascar",
        form_name: "Nom complet",
        form_email_f: "Adresse email",
        form_subject: "Sujet",
        form_msg: "Votre message",
        form_send: "Envoyer le message",

        // Map
        map_title: "Localisation",
        map_desc: "Venez nous rendre visite à notre bureau à Antananarivo.",
        map_name: "3W Consult",
        map_addr: "Antananarivo, Madagascar",

        // Footer
        footer_desc: "Cabinet de conseil et de formation spécialisé en gestion d'entreprise et performance organisationnelle.",
        footer_links: "Liens rapides",
        footer_services: "Services",
        footer_contact_col: "Contact",
        footer_rights: "Tous droits réservés.",
        footer_privacy: "Politique de confidentialité",
    },

    en: {
        nav_home: "Home",
        nav_services: "Services",
        nav_about: "About",
        nav_formations: "Training",
        nav_process: "Process",
        nav_contact: "Contact",
        nav_cta: "Book a Meeting",

        hero_badge: "Consulting & Training Firm",
        hero_title: "Your partner for",
        hero_title_accent: "professional excellence",
        hero_desc: "3W Consult supports you in mastering business management, management control and organizational performance.",
        hero_btn_primary: "Explore our programs",
        hero_btn_outline: "Contact us",
        hero_stat1_num: "500+",
        hero_stat1_lbl: "Companies trained",
        hero_stat2_num: "15+",
        hero_stat2_lbl: "Years of experience",
        hero_stat3_num: "98%",
        hero_stat3_lbl: "Client satisfaction",

        svc1_title: "Power BI",
        svc1_desc: "Build interactive dashboards and turn your data into strategic decisions.",
        svc2_title: "Sage Accounting",
        svc2_desc: "Master accounting with Sage: entries, journals, financial statements and complete tracking.",
        svc3_title: "Sage Payroll",
        svc3_desc: "Efficiently manage payroll, social declarations and HR workflows with Sage Payroll.",
        svc4_title: "Gescom",
        svc4_desc: "Manage sales, purchases, inventory and billing with clear and efficient commercial management.",

        about_label: "About us",
        about_title: "Experts in organizational transformation",
        about_p1: "3W Consult is a consulting and training firm specializing in business management, management control and organizational performance optimization.",
        about_p2: "For over 15 years, we have been helping managers, executives and professionals to develop their skills and achieve their strategic objectives.",
        about_f1: "Personalized approach adapted to each company",
        about_f2: "Expert trainers with field experience",
        about_f3: "Measurable and lasting results",
        about_f4: "Post-training follow-up and ongoing support",
        about_btn: "Learn more",

        form_label: "Our training",
        form_title: "Develop your skills with our programs",
        form_desc: "Certified and tailor-made training programs designed to meet the real needs of the market.",
        form1_title: "Senior Management Control",
        form1_desc: "Dashboards, budgets and KPI indicators to effectively drive your business.",
        form2_title: "Analytical Accounting",
        form2_desc: "Master costs, margins and profitability for informed financial decisions.",
        form3_title: "Project Management",
        form3_desc: "Planning, risk management and leadership to lead your projects to success.",
        form_duration: "days",
        form_btn: "View all programs",

        proc_label: "Our process",
        proc_title: "How we work",
        proc_desc: "A structured 4-step support to guarantee your success.",
        proc1_title: "Needs Analysis",
        proc1_desc: "Comprehensive diagnosis of your needs and organizational objectives.",
        proc2_title: "Custom Plan",
        proc2_desc: "Design of a program adapted to your context and challenges.",
        proc3_title: "Training & Coaching",
        proc3_desc: "Facilitated by experts with practical case studies and role plays.",
        proc4_title: "Follow-up & Results",
        proc4_desc: "Evaluation of learning outcomes and support for implementation.",

        test_label: "Testimonials",
        test_title: "What our clients say",
        test1_quote: "3W Consult has transformed our approach to management control. The trainers are exceptional and the results are there.",
        test1_name: "Rakoto Jean",
        test1_role: "CFO, SOMIEX",
        test2_quote: "A very practical training adapted to our reality. The 3W Consult team is professional and attentive to our needs.",
        test2_name: "Raharinoro Marie",
        test2_role: "HR Director, BNI Madagascar",
        test3_quote: "Thanks to 3W Consult, we have implemented high-performance dashboards that allow us to effectively manage our business.",
        test3_name: "Andriamaharo Pierre",
        test3_role: "CEO, TELMA Group",

        contact_label: "Contact us",
        contact_title: "Let's talk about your project",
        contact_desc: "Do you have a training or consulting project? Contact us and we will reply within 24 hours.",
        contact_phone_label: "Phone",
        contact_phone: "+261 34 00 000 00",
        contact_email_label: "Email",
        contact_email: "contact@3wconsult.mg",
        contact_addr_label: "Address",
        contact_addr: "Antananarivo, Madagascar",
        form_name: "Full name",
        form_email_f: "Email address",
        form_subject: "Subject",
        form_msg: "Your message",
        form_send: "Send message",

        map_title: "Localisation",
        map_desc: "Come visit us at our office in Antananarivo.",
        map_name: "3W Consult",
        map_addr: "Antananarivo, Madagascar",

        footer_desc: "Consulting and training firm specializing in business management and organizational performance.",
        footer_links: "Quick links",
        footer_services: "Services",
        footer_contact_col: "Contact",
        footer_rights: "All rights reserved.",
        footer_privacy: "Privacy Policy",
    },

    mg: {
        nav_home: "Fandraisana",
        nav_services: "Serivisy",
        nav_about: "Momba anay",
        nav_formations: "Fampiofanana",
        nav_process: "Dingana",
        nav_contact: "Fifandraisana",
        nav_cta: "Mahazo fotoana",

        hero_badge: "Biraon'ny Fandraisana sy Fampiofanana",
        hero_title: "Mpiara-miasa aminao amin'ny",
        hero_title_accent: "fahafahana matihanina",
        hero_desc: "3W Consult miaraka aminao amin'ny fitantanana orinasa, fanarahan'ny fitantanana ary fahaveloman'ny orinasa.",
        hero_btn_primary: "Jereo ny fampiofananay",
        hero_btn_outline: "Mifandraisa aminay",
        hero_stat1_num: "500+",
        hero_stat1_lbl: "Orinasa nofofanina",
        hero_stat2_num: "15+",
        hero_stat2_lbl: "Taona traikefa",
        hero_stat3_num: "98%",
        hero_stat3_lbl: "Fahafoanana mpanjifa",

        svc1_title: "Power BI",
        svc1_desc: "Mamorona dashboard mifandray ary avadiho ho fanapahan-kevitra stratejika ny angon-drakitra.",
        svc2_title: "Sage Compta",
        svc2_desc: "Fehezo ny kaonty amin'ny Sage: fanoratana, journal, tatitra ara-bola ary fanaraha-maso feno.",
        svc3_title: "Sage Paie",
        svc3_desc: "Tantano tsara ny karama, ny fanambarana ara-tsosialy ary ny fizotry ny HR amin'ny Sage Paie.",
        svc4_title: "Gescom",
        svc4_desc: "Tantano ny varotra, fividianana, tahiry ary faktiora amin'ny fitantanana ara-barotra mahomby.",

        about_label: "Momba anay",
        about_title: "Manampahaizana amin'ny fanovana ara-orinasa",
        about_p1: "3W Consult dia birao torohevitra sy fampiofanana izay manana fahaizana manokana amin'ny fitantanana orinasa sy fanarahan'ny fitantanana.",
        about_p2: "Nandritra ny 15 taona mahery izahay dia nanampy mpitantana sy matihanina hampitomboana ny fahaizany sy hahatratra ny tanjony.",
        about_f1: "Fomba manokana nifanarahana amin'ny orinasa tsirairay",
        about_f2: "Mpampianatra manampahaizana miaraka amin'ny traikefa",
        about_f3: "Vokatry azo refesina sy maharitra",
        about_f4: "Fanaraha-maso aorian'ny fampiofanana sy fanohana mitohy",
        about_btn: "Mianara bebe kokoa",

        form_label: "Ny fampiofananay",
        form_title: "Ampitomboy ny fahaizanao amin'ny programanay",
        form_desc: "Fampiofanana manokana voaomana mba hamaliana ny filàn'ny tsena.",
        form1_title: "Fanarahan'ny Fitantanana Ambony",
        form1_desc: "Dashboard, tetibola ary KPI mba hitantana tsara ny orinasao.",
        form2_title: "Kaonty Analytika",
        form2_desc: "Mahay tsy misy vidiny, tombony sy tombony ho an'ny fanapahan-kevitra ara-bola.",
        form3_title: "Fitantanana Tetikasa",
        form3_desc: "Fandaharam-potoana, fitantanana hasarotana ary fitarihana.",
        form_duration: "andro",
        form_btn: "Jereo fampiofanana rehetra",

        proc_label: "Ny dingananay",
        proc_title: "Fomba fiasanay",
        proc_desc: "Fanohana voarafitra amin'ny dingana 4 mba hiantohana ny fahombiazan'ny orinasao.",
        proc1_title: "Fanadihadiana ny Filàna",
        proc1_desc: "Fanadihadiana feno ny filan'ny orinasao sy ny tanjoka ara-pivitana.",
        proc2_title: "Drafitra Manokana",
        proc2_desc: "Fanamboarana programa mifanandrify amin'ny tontolonareo sy ny fanontaniana.",
        proc3_title: "Fampiofanana & Fanofanana",
        proc3_desc: "Notanterahina niaraka amin'ny manampahaizana miaraka amin'ny tranga azo atao.",
        proc4_title: "Fanaraha-maso & Vokatra",
        proc4_desc: "Fanadihadiana ny vokatra sy fanohana amin'ny fampiharana.",

        test_label: "Vavolombelona",
        test_title: "Izay lazain'ny mpanjifanay",
        test1_quote: "3W Consult dia nanova ny fomba fijerinay ny fanarahan'ny fitantanana. Tsy misy mitovy amin'ny mpampianatra ary ny vokatra dia eo.",
        test1_name: "Rakoto Jean",
        test1_role: "Direktera Ara-bola, SOMIEX",
        test2_quote: "Fampiofanana azo atao tokoa ary nifanaraka tamin'ny toetoeranay. Ny ekipa 3W Consult dia matihanina ary mihaikitra ny filànanay.",
        test2_name: "Raharinoro Marie",
        test2_role: "Direktera RH, BNI Madagascar",
        test3_quote: "Nisaorana 3W Consult, nametraka dashboard feno izahay izay mamela anay hitantana tsara ny raharaha.",
        test3_name: "Andriamaharo Pierre",
        test3_role: "CEO, TELMA Group",

        contact_label: "Mifandraisa",
        contact_title: "Miresaka momba ny tetikasanao",
        contact_desc: "Manana tetikasa fampiofanana na torohevitra ve ianao? Mifandraisa aminay ary hamaly anao ao anatin'ny 24 ora.",
        contact_phone_label: "Finday",
        contact_phone: "+261 34 00 000 00",
        contact_email_label: "Email",
        contact_email: "contact@3wconsult.mg",
        contact_addr_label: "Adiresy",
        contact_addr: "Antananarivo, Madagasikara",
        form_name: "Anarana feno",
        form_email_f: "Adiresy email",
        form_subject: "Lohahevitra",
        form_msg: "Ny hafatrao",
        form_send: "Alefa ny hafatra",

        map_title: "Misy anay",
        map_desc: "Andao mitsidika anay ao amin'ny biraonay ao Antananarivo.",
        map_name: "3W Consult",
        map_addr: "Antananarivo, Madagasikara",

        footer_desc: "Birao torohevitra sy fampiofanana manana fahaizana manokana amin'ny fitantanana orinasa.",
        footer_links: "Rohy haingana",
        footer_services: "Serivisy",
        footer_contact_col: "Fifandraisana",
        footer_rights: "Zo rehetra voatokana.",
        footer_privacy: "Politika miafina",
    }
};

// =====================
// LANGUAGE SWITCHER
// =====================
function applyTranslations(lang) {
    const t = translations[lang];
    if (!t) return;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key] !== undefined) {
            el.textContent = t[key];
        }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (t[key] !== undefined) el.placeholder = t[key];
    });
    localStorage.setItem('3w_lang', lang);
}

const langSelect = document.getElementById('lang');
if (langSelect) {
    const savedLang = localStorage.getItem('3w_lang') || 'fr';
    langSelect.value = savedLang;
    applyTranslations(savedLang);

    langSelect.addEventListener('change', () => {
        applyTranslations(langSelect.value);
    });
}

// =====================
// THEME TOGGLE
// =====================
const themeToggleBtn = document.getElementById('theme-toggle');

function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.body.classList.toggle('theme-dark', isDark);

    if (themeToggleBtn) {
        themeToggleBtn.setAttribute('aria-label', isDark ? 'Activer le theme clair' : 'Activer le theme sombre');
        themeToggleBtn.setAttribute('title', isDark ? 'Theme clair' : 'Theme sombre');
    }
}

const savedTheme = localStorage.getItem('3w_theme');
const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        const nextTheme = document.body.classList.contains('theme-dark') ? 'light' : 'dark';
        applyTheme(nextTheme);
        localStorage.setItem('3w_theme', nextTheme);
    });
}

// =====================
// NAVBAR SCROLL
// =====================
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
}, { passive: true });

// =====================
// MOBILE MENU
// =====================
const toggle = document.querySelector('.navbar__toggle');
const menu = document.querySelector('.navbar__menu');

if (toggle && menu) {
    toggle.addEventListener('click', () => {
        toggle.classList.toggle('open');
        menu.classList.toggle('open');
    });

    // Close on link click
    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('open');
            menu.classList.remove('open');
        });
    });
}

// =====================
// ACTIVE NAV LINK
// =====================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar__menu a[href^="#"]');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(sec => {
        if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${sec.id}`);
            });
        }
    });
}, { passive: true });

// =====================
// SCROLL REVEAL
// =====================
const revealEls = document.querySelectorAll('[data-reveal]');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            const delay = e.target.getAttribute('data-delay') || 0;
            setTimeout(() => e.target.classList.add('visible'), parseInt(delay));
            observer.unobserve(e.target);
        }
    });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

// =====================
// FORMATIONS CAROUSEL
// =====================
function initFormationsCarousel() {
    const track = document.getElementById('formations-track');
    const dotsContainer = document.getElementById('formations-dots');
    const prevBtn = document.querySelector('.formations__nav--prev');
    const nextBtn = document.querySelector('.formations__nav--next');

    if (!track || !dotsContainer || !prevBtn || !nextBtn) return;

    const cards = Array.from(track.querySelectorAll('.formations__card'));
    if (!cards.length) return;

    let pages = 1;

    const getStep = () => {
        if (cards.length < 2) return cards[0].offsetWidth;
        return cards[1].offsetLeft - cards[0].offsetLeft;
    };

    const getVisibleCount = () => {
        const step = getStep();
        if (!step) return 1;
        return Math.max(1, Math.round(track.clientWidth / step));
    };

    const updatePagesAndDots = () => {
        const visible = getVisibleCount();
        pages = Math.max(1, cards.length - visible + 1);

        dotsContainer.innerHTML = '';
        for (let i = 0; i < pages; i += 1) {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'formations__dot';
            dot.setAttribute('aria-label', `Aller a la page ${i + 1}`);
            dot.addEventListener('click', () => {
                const step = getStep();
                track.scrollTo({ left: i * step, behavior: 'smooth' });
            });
            dotsContainer.appendChild(dot);
        }

        syncControls();
    };

    const syncControls = () => {
        const step = getStep();
        const maxScroll = Math.max(0, (pages - 1) * step);
        const current = Math.min(maxScroll, Math.max(0, track.scrollLeft));
        const index = step ? Math.round(current / step) : 0;

        prevBtn.disabled = index <= 0;
        nextBtn.disabled = index >= pages - 1;

        dotsContainer.querySelectorAll('.formations__dot').forEach((dot, i) => {
            dot.classList.toggle('is-active', i === index);
        });
    };

    prevBtn.addEventListener('click', () => {
        const step = getStep();
        track.scrollBy({ left: -step, behavior: 'smooth' });
    });

    nextBtn.addEventListener('click', () => {
        const step = getStep();
        track.scrollBy({ left: step, behavior: 'smooth' });
    });

    track.addEventListener('scroll', syncControls, { passive: true });
    window.addEventListener('resize', updatePagesAndDots);

    updatePagesAndDots();
}

initFormationsCarousel();

// =====================
// CONTACT FORM
// =====================
const form = document.querySelector('.contact__form-el');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('.btn');
        const origText = btn.textContent;
        btn.textContent = '⏳ Envoi...';
        btn.disabled = true;

        setTimeout(() => {
            btn.textContent = origText;
            btn.disabled = false;
            form.reset();
            showToast();
        }, 1500);
    });
}

function showToast() {
    const toast = document.querySelector('.toast');
    if (!toast) return;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4000);
}

// =====================
// SMOOTH SCROLL
// =====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});