// Dictionnaire de traduction
const translations = {
    fr: {
        nav_home: "Accueil",
        nav_services: "Services",
        nav_rdv: "Prendre RDV",
        hero_title: "Vous envisagez la construction ou la rénovation clés en main ?",
        hero_subtitle: "Nous sommes prêts à vous aider à concrétiser vos idées !",
        btn_discover: "Découvrir nos services",
        about_title: "Qui sommes-nous ?",
        about_text: "Notre entreprise se spécialise dans la construction et la rénovation à cycle complet, offrant des services de haute qualité à des prix abordables.",
        feat_client: "Clients Privés & Corporatifs",
        feat_client_desc: "Une approche individuelle pour chaque client et projet.",
        feat_quality: "Qualité Garantie",
        feat_quality_desc: "Réalisation professionnelle avec des matériaux de qualité.",
        feat_time: "Respect des délais",
        feat_time_desc: "Respect strict des délais et du budget du projet.",
        cta_text: "Confiez-nous votre projet, et nous transformerons vos rêves en réalité !",
        btn_contact: "Contactez-nous",
        footer_rights: "Tous droits réservés.",
        contact_subtitle: "Nos coordonnées",
        contact_text: "Vous voulez nous contacter ? Voici nos coordonnées :",

       // Mentions Légales
        legal_title: "Mentions Légales",
        legal_editor_title: "1. Éditeur du site",
        legal_editor_text: "Le présent site est édité par la société BAC&TIME CONSTRUCTION.",
        legal_status: "Statut :",
        legal_seat: "Siège social :",
        legal_dir: "Directeur de la publication :",
        legal_host_title: "2. Hébergement",
        legal_host_text: "Le site est hébergé par :",
        legal_prop_title: "3. Propriété intellectuelle",
        legal_prop_text: "L'ensemble de ce site relève de la législation française et internationale sur le droit d'auteur et la propriété intellectuelle.",
        legal_contact_title: "4. Contact",
        legal_contact_text: "Pour toute question, vous pouvez nous contacter à l'adresse email : baktime.fr@gmail.com ou par téléphone au 33 6 66 00 03 80.",
       // Politique de Confidentialité
        priv_title: "Politique de Confidentialité",
        priv_intro: "Chez BAC&TIME CONSTRUCTION, la protection de vos données personnelles est une priorité.",
        priv_collect_title: "1. Données collectées",
        priv_collect_text: "Nous collectons uniquement les données nécessaires pour répondre à vos demandes :",
        form_name: "Nom / Prénom",
        form_phone: "Numéro de téléphone",
        form_email: "Adresse e-mail",
        form_desc: "Description de votre projet",
        priv_use_title: "2. Utilisation des données",
        priv_use_text: "Vos données sont utilisées exclusivement pour :",
        priv_use_1: "Vous recontacter suite à votre demande.",
        priv_use_2: "Établir un devis personnalisé.",
        priv_use_3: "Gérer la relation commerciale.",
        priv_safety_title: "3. Conservation et Sécurité",
        priv_safety_text: "Vos informations ne sont jamais vendues ou partagées à des tiers à des fins commerciales.",
        priv_rights_title: "4. Vos droits (RGPD)",
        priv_rights_text: "Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d'un droit d'accès, de rectification et de suppression.",
        
        
        // Page Services
        services_title: "Nos Services",
        srv_const_title: "🏗️ Construction & Rénovation",
        srv_const_desc: "Construction de bâtiments de tout type : maisons résidentielles, cottages, bâtiments commerciaux.",
        srv_const_1: "Rénovation complète : de la cosmétique à la majeure",
        srv_const_2: "Travaux de terrassement et fondation",
        srv_const_3: "Finition intérieure et extérieure",
        srv_const_4: "Conception paysagère et aménagement",
        
        srv_plumb_title: "🛠️ Plomberie & Chauffage",
        srv_plumb_desc: "Entretien et réparation de systèmes de plomberie et de chauffage de qualité.",
        srv_plumb_1: "Installation et remplacement d'appareils sanitaires",
        srv_plumb_2: "Maintenance chauffage (chaudières, radiateurs)",
        srv_plumb_3: "Détection et réparation des fuites d'eau",
        srv_plumb_4: "Conseils professionnels pour l'entretien",

        srv_furn_title: "🔧 Montage de Meubles",
        srv_furn_desc: "Assemblage et installation de meubles de qualité, y compris les cuisines.",
        srv_furn_1: "Assemblage de meubles tous matériaux (bois, métal)",
        srv_furn_2: "Installation de cuisines et placards",
        srv_furn_3: "Réglage professionnel et alignement",
        srv_furn_4: "Travail avec toutes marques et modèles",

        portfolio_title: "Nos Œuvres Réalisées",
        contact_title: "Prise de RDV & Contact",
        contact_sub: "Des prix honnêtes et une estimation transparente des coûts.",
        opt_const: "Construction / Rénovation",
        opt_plumb: "Plomberie / Chauffage",
        opt_furn: "Montage Meubles",
        btn_send: "Envoyer la demande",
        opt_autre: "Autre...",
        error_rgpd: "Ouais, faut cocher la case d'abord ! 😉"
    },
    ru: {
        nav_home: "Главная",
        nav_services: "Услуги",
        nav_rdv: "Записаться",
        hero_title: "Планируете строительство или ремонт под ключ?",
        hero_subtitle: "Мы готовы помочь вам воплотить ваши идеи в жизнь!",
        btn_discover: "Наши услуги",
        about_title: "О нас",
        about_text: "Наша компания специализируется на строительстве и ремонте полного цикла, предлагая высококачественные услуги по доступным ценам.",
        feat_client: "Частные и Корпоративные клиенты",
        feat_client_desc: "Индивидуальный подход к каждому клиенту и проекту.",
        feat_quality: "Гарантия качества",
        feat_quality_desc: "Профессиональное выполнение работ качественными материалами.",
        feat_time: "Соблюдение сроков",
        feat_time_desc: "Строгое соблюдение сроков и бюджета проекта.",
        cta_text: "Доверьте нам свой проект, и мы превратим ваши мечты в реальность!",
        btn_contact: "Связаться с нами",
        footer_rights: "Все права защищены.",
        contact_subtitle: "Наши контакты",
        contact_text: "Хотите связаться с нами? Вот наши контактные данные:",
        

        // Page Services RU
        services_title: "Наши Услуги",
        srv_const_title: "🏗️ Строительство и Ремонт",
        srv_const_desc: "Строительство зданий любого типа: жилые дома, коттеджи, коммерческие здания.",
        srv_const_1: "Полный ремонт помещений: от косметического до капитального",
        srv_const_2: "Земляные работы и фундамент",
        srv_const_3: "Внутренняя и внешняя отделка",
        srv_const_4: "Ландшафтный дизайн и благоустройство",

        srv_plumb_title: "🛠️ Сантехника и Отопление",
        srv_plumb_desc: "Качественное обслуживание и ремонт систем сантехники и отопления.",
        srv_plumb_1: "Установка и замена сантехники (унитазы, раковины, душевые)",
        srv_plumb_2: "Ремонт и обслуживание систем отопления (котлы, радиаторы)",
        srv_plumb_3: "Обнаружение и устранение протечек воды",
        srv_plumb_4: "Профессиональные советы по эксплуатации",

        srv_furn_title: "🔧 Сборка Мебели",
        srv_furn_desc: "Сборка и установка качественной мебели любого вида, включая кухни.",
        srv_furn_1: "Сборка мебели из любых материалов (дерево, металл)",
        srv_furn_2: "Установка кухонь, шкафов, комодов",
        srv_furn_3: "Профессиональная регулировка и выравнивание",
        srv_furn_4: "Работа с мебелью любых марок и моделей",

        portfolio_title: "Наши выполненные работы",
        contact_title: "Запись и Контакты",
        contact_sub: "Честные цены и прозрачная оценка стоимости.",
        opt_const: "Строительство / Ремонт",
        opt_plumb: "Сантехника / Отопление",
        opt_furn: "Сборка мебели",
        btn_send: "Отправить заявку",
        opt_autre: "Другое...",
        error_rgpd: "Сначала нужно поставить галочку! 😉",
        // Mentions Légales RU
        legal_title: "Юридическая информация",
        legal_editor_title: "1. Издатель сайта",
        legal_editor_text: "Этот сайт издан компанией BAC&TIME CONSTRUCTION.",
        legal_status: "Статус:",
        legal_seat: "Юридический адрес:",
        legal_dir: "Директор публикации:",
        legal_host_title: "2. Хостинг",
        legal_host_text: "Сайт обслуживается:",
        legal_prop_title: "3. Интеллектуальная собственность",
        legal_prop_text: "Весь этот сайт защищен французским и международным законодательством об авторском праве и интеллектуальной собственности.",
        legal_contact_title: "4. Контакты",
        legal_contact_text: "По любым вопросам вы можете связаться с нами по электронной почте: baktime.fr@gmail.com или по телефону: +33 6 66 00 03 80.",
        

       // Politique de Confidentialité RU
        priv_title: "Политика конфиденциальности",
        priv_intro: "Для BAC&TIME CONSTRUCTION защита ваших персональных данных является приоритетом.",
        priv_collect_title: "1. Сбор данных",
        priv_collect_text: "Мы собираем только те данные, которые необходимы для ответа на ваши запросы:",
        form_name: "Имя / Фамилия",
        form_phone: "Номер телефона",
        form_email: "E-mail адрес",
        form_desc: "Описание вашего проекта",
        priv_use_title: "2. Использование данных",
        priv_use_text: "Ваши данные используются исключительно для:",
        priv_use_1: "Связи с вами по вашему запросу.",
        priv_use_2: "Подготовки персонального расчета (сметы).",
        priv_use_3: "Управления деловыми отношениями.",
        priv_safety_title: "3. Хранение и безопасность",
        priv_safety_text: "Ваша информация никогда не продается и не передается третьим лицам в коммерческих целях.",
        priv_rights_title: "4. Ваши права (GDPR)",
        priv_rights_text: "В соответствии с Общим регламентом по защите данных (GDPR), вы имеете право на доступ, исправление и удаление ваших данных."
    }
};

// Функция обновления (замените старую версию в вашем файле)
function updateLanguage(lang) {
    }


// Logique de changement de langue
document.addEventListener('DOMContentLoaded', () => {
    const langBtn = document.getElementById('lang-switch');
    
    // 1. On regarde s'il y a déjà une langue enregistrée, sinon on met 'fr' par défaut
    let currentLang = localStorage.getItem('selectedLang') || 'fr';

    // 2. Fonction pour mettre à jour les textes
    function updateLanguage(lang) {
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.innerText = translations[lang][key];
            }
        });
        
        // On change le texte du bouton
        langBtn.innerText = lang === 'fr' ? 'RU / FR' : 'FR / RU';
        
        // On enregistre le choix dans la mémoire du navigateur
        localStorage.setItem('selectedLang', lang);
        currentLang = lang;
    }

    // 3. On applique la langue dès le chargement de la page
    updateLanguage(currentLang);

    // 4. Événement clic sur le bouton pour switcher
    langBtn.addEventListener('click', () => {
        const newLang = currentLang === 'fr' ? 'ru' : 'fr';
        updateLanguage(newLang);
    });

    
});
const burger = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Fermer le menu si on clique sur un lien
document.querySelectorAll('.nav-links a').forEach(n => n.addEventListener('click', () => {
    burger.classList.remove('active');
    navLinks.classList.remove('active');
}));
// Gestion de la classe active automatique
const currentPath = window.location.pathname.split("/").pop();
const navLinksArray = document.querySelectorAll('.nav-links a');

navLinksArray.forEach(link => {
    // Si le href du lien correspond au nom du fichier actuel
    if (link.getAttribute('href') === currentPath) {
        link.classList.add('active');
    }
});
const form = document.querySelector(".contact-form");
const status = document.getElementById("form-status");

if (form) {
    form.addEventListener("submit", async function(event) {
        event.preventDefault(); // Empêche la redirection
        
        const data = new FormData(event.target);
        
        // On affiche un message d'attente
        status.innerHTML = "Envoi en cours...";
        status.style.color = "var(--primary)";

        try {
            const response = await fetch(event.target.action, {
                method: form.method,
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                // Succès !
                status.innerHTML = "Merci ! Votre demande a bien été envoyée.";
                status.style.color = "green";
                form.reset(); // On vide le formulaire
            } else {
                // Erreur serveur
                const errorData = await response.json();
                status.innerHTML = "Oups ! Il y a eu un problème.";
                status.style.color = "red";
            }
        } catch (error) {
            // Erreur réseau
            status.innerHTML = "Erreur de connexion.";
            status.style.color = "red";
        }
    });
}
// Gestion de l'envoi du formulaire sans redirection
const contactForm = document.querySelector('.contact-form');
const statusDiv = document.getElementById('form-status');
const rgpdCheckbox = document.getElementById('rgpd-consent');

if (contactForm) {
    contactForm.addEventListener('submit', async function(event) {
        event.preventDefault(); // Bloque la redirection Formspree

        // Vérification de la case
        if (!rgpdCheckbox.checked) {
            statusDiv.innerHTML = "Ouais, faut cocher la case d'abord ! 😉";
            statusDiv.style.color = "orange";
            return;
        }

        const data = new FormData(event.target);
        statusDiv.innerHTML = "Envoi en cours...";
        statusDiv.style.color = "var(--primary)";

        try {
            const response = await fetch(event.target.action, {
                method: contactForm.method,
                body: data,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                statusDiv.innerHTML = "Merci ! Votre demande a bien été envoyée.";
                statusDiv.style.color = "green";
                contactForm.reset();
            } else {
                statusDiv.innerHTML = "Oups ! Il y a eu un problème lors de l'envoi.";
                statusDiv.style.color = "red";
            }
        } catch (error) {
            statusDiv.innerHTML = "Erreur de connexion au serveur.";
            statusDiv.style.color = "red";
        }
    });
}