(() => {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) return;

    const revealTargets = document.querySelectorAll([
        '.hero-copy',
        '.hero-visual',
        '.hero-privacy-note',
        '.quick-start-section > .container > .section-title',
        '.quick-start-card',
        '.pricing-section > .container > .section-title',
        '.pricing-intro',
        '.subscription-status-panel',
        '.pricing-grid > .card',
        '.legal-footer-grid > *',
        '.legal-footer-bottom'
    ].join(','));

    if (!revealTargets.length) return;

    revealTargets.forEach((element) => element.classList.add('ys-scroll-reveal'));
    document.documentElement.classList.add('ys-scroll-reveal-enabled');

    const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            currentObserver.unobserve(entry.target);
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -36px 0px'
    });

    revealTargets.forEach((element) => observer.observe(element));
})();

/* BEGIN YS HOME EXPERIENCE */
/*
 * YS-Bot homepage — visual experience and localized copy for the new
 * features, FAQ, calls to action, and navigation.
 *
 * All copy is merged into the page's existing translations object so the
 * original language switcher keeps every new element in sync. No existing
 * button, link, id, or onboarding behavior is replaced here.
 */
(() => {
    'use strict';

    const experienceCopy = {
        ar: {
            skipToContent: 'تجاوز إلى المحتوى',
            revampNavLabel: 'التنقل الرئيسي في الصفحة',
            navFeatures: 'المزايا',
            navHowItWorks: 'كيف تبدأ',
            navPricing: 'الباقات',
            navSupport: 'الدعم',
            walletAction: 'فتح المحفظة وشحن الرصيد',
            heroTagline: 'حماية ذكية، إدارة أسهل، ومجتمع أكثر حيوية — كل ما يحتاجه سيرفرك في مكان واحد.',
            heroAssurance: 'ابدأ مجانًا — بدون بطاقة بنكية.',
            featuresKicker: 'أكثر من مجرد بوت',
            featuresTitle: 'كل ما يحتاجه سيرفرك. في مكان واحد.',
            featuresSubtitle: 'من الحماية والإدارة إلى الدعم والتفاعل — أدوات مترابطة صمّمناها لتخلّي إدارة مجتمعك أسهل وأكثر متعة.',
            featureSecurityLabel: 'حماية متعددة الطبقات',
            featureSecurityTitle: 'حماية تتكيّف مع سيرفرك',
            featureSecurityText: 'طبقات حماية من السبام والغارات والتخريب، مع إعدادات واضحة تناسب حجم مجتمعك.',
            featureControlTitle: 'تحكّم كامل من لوحة واحدة',
            featureControlText: 'أدر إعدادات سيرفرك والقنوات والرتب والترحيب والنسخ الاحتياطية من واجهة واحدة مرتّبة.',
            featureSupportTitle: 'دعم ومجتمع بلا فوضى',
            featureSupportText: 'تذاكر واقتراحات وتقارير وتحقق — كلها بأماكنها الواضحة، عشان ما تضيع طلبات أعضائك.',
            featureEngageTitle: 'تفاعل يخلّي الأعضاء يرجعون',
            featureEngageText: 'ألعاب وتصويتات وتذكيرات وأعياد ميلاد والمزيد — أدوات بسيطة تبقي مجتمعك نشِطًا.',
            featureLabTitle: 'مساحة عمل لمشاريعك',
            featureLabText: 'YS Bot Lab يجمع لك مساعد ذكاء اصطناعي ومحرر ملفات وطرفية في تطبيق سطح مكتب واحد.',
            featureLabLink: 'اكتشف YS Bot Lab',
            quickStartKicker: 'ابدأ خلال دقائق',
            quickStartSubtitle: 'ما تحتاج خبرة تقنية — أضف البوت، سجّل الدخول، واختر الخطة اللي تناسبك.',
            pricingKicker: 'خطط مرنة لكل سيرفر',
            pricingSubtitle: 'ابدأ مجانًا وارتقِ بالمزايا وقت ما يحتاج سيرفرك.',
            faqKicker: 'أسئلة شائعة',
            faqTitle: 'عندك سؤال؟ جاوبناك.',
            faqSubtitle: 'كل اللي تحتاج تعرفه قبل ما تبدأ رحلتك مع YS-Bot.',
            faqQ1: 'كيف أبدأ استخدام YS-Bot؟',
            faqA1: 'اضغط «إضافة البوت مجانًا»، اختر سيرفرك، ثم أكّد الصلاحيات. بعدها سجّل الدخول عبر Discord لفتح لوحة التحكم.',
            faqQ2: 'هل أحتاج إلى بطاقة بنكية للبدء؟',
            faqA2: 'لا. تقدر تبدأ بالخطة المجانية وتضيف البوت بدون دفع. الخطط المدفوعة اختيارية إذا حبيت مزايا إضافية.',
            faqQ3: 'كيف أدير إعدادات سيرفري؟',
            faqA3: 'سجّل الدخول عبر Discord، اختر سيرفرك من لوحة التحكم، وابدأ بتعديل الإعدادات. الأقسام مرتّبة لتصل بسرعة لما تحتاجه.',
            faqQ4: 'هل يحمي YS-Bot سيرفري من الهجمات؟',
            faqA4: 'يوفر YS-Bot طبقات حماية تشمل Anti-Spam وAnti-Raid وAnti-Nuke ضمن خططه. راجع قسم الباقات لمعرفة الفروقات بين الخطط.',
            faqQ5: 'ما الفرق بين الخطط؟',
            faqA5: 'الخطة المجانية مناسبة للبدء، وBasic وVIP تضيفان مزايا مثل الحماية المتقدمة والنسخ الاحتياطي والتوثيق. تقدر تقارن كل التفاصيل في قسم الباقات.',
            faqHelpTitle: 'ما لقيت جوابك؟',
            faqHelpText: 'فريق الدعم جاهز يساعدك في مشاكل التفعيل أو التقنية أو أي استفسار عن البوت.',
            faqHelpSupport: 'افتح مركز الدعم',
            faqHelpDiscord: 'انضم لسيرفر الدعم',
            ctaKicker: 'جاهز تبدأ؟',
            ctaTitle: 'خلّي سيرفرك أكثر أمانًا وتنظيمًا من اليوم.',
            ctaText: 'أضف YS-Bot مجانًا واستكشف الأدوات اللي تخلّي إدارة مجتمعك أسهل.'
        },
        en: {
            skipToContent: 'Skip to content',
            revampNavLabel: 'Primary navigation',
            navFeatures: 'Features',
            navHowItWorks: 'How it works',
            navPricing: 'Pricing',
            navSupport: 'Support',
            walletAction: 'Open wallet and add funds',
            heroTagline: 'Smarter protection, easier management, and a more lively community — everything your server needs in one place.',
            heroAssurance: 'Start free — no credit card required.',
            featuresKicker: 'MORE THAN A BOT',
            featuresTitle: 'Everything your server needs. All in one place.',
            featuresSubtitle: 'From protection and management to support and engagement — connected tools designed to make running your community easier and more enjoyable.',
            featureSecurityLabel: 'Multi-layer protection',
            featureSecurityTitle: 'Protection that adapts to your server',
            featureSecurityText: 'Layered protection against spam, raids, and destructive actions, with clear settings that fit your community.',
            featureControlTitle: 'Full control from one dashboard',
            featureControlText: 'Manage server settings, channels, roles, welcomes, and backups from one tidy interface.',
            featureSupportTitle: 'Support and community, without the chaos',
            featureSupportText: 'Tickets, suggestions, reports, and verification — each in its own clear place, so member requests never get lost.',
            featureEngageTitle: 'Engagement that keeps members coming back',
            featureEngageText: 'Games, polls, reminders, birthdays, and more — simple tools that keep your community active.',
            featureLabTitle: 'A workspace for your projects',
            featureLabText: 'YS Bot Lab brings an AI assistant, file editor, and terminal together in one desktop app.',
            featureLabLink: 'Explore YS Bot Lab',
            quickStartKicker: 'START IN MINUTES',
            quickStartSubtitle: 'No technical know-how needed — add the bot, sign in, and pick the plan that suits you.',
            pricingKicker: 'FLEXIBLE PLANS FOR EVERY SERVER',
            pricingSubtitle: 'Start free and upgrade whenever your server needs more.',
            faqKicker: 'FREQUENTLY ASKED QUESTIONS',
            faqTitle: 'Got questions? We have answers.',
            faqSubtitle: 'Everything you need to know before you get started with YS-Bot.',
            faqQ1: 'How do I get started with YS-Bot?',
            faqA1: 'Click “Add the bot for free”, choose your server, and confirm the permissions. Then sign in with Discord to open the dashboard.',
            faqQ2: 'Do I need a credit card to start?',
            faqA2: 'No. You can start on the free plan and add the bot at no cost. Paid plans are optional if you want extra features.',
            faqQ3: 'How do I manage my server settings?',
            faqA3: 'Sign in with Discord, choose your server in the dashboard, and start editing its settings. The sections are organised so you can find what you need quickly.',
            faqQ4: 'Does YS-Bot protect my server from attacks?',
            faqA4: 'YS-Bot provides layers of protection including Anti-Spam, Anti-Raid, and Anti-Nuke across its plans. Check the pricing section to compare what each plan includes.',
            faqQ5: 'What is the difference between the plans?',
            faqA5: 'The Free plan is great for getting started, while Basic and VIP add features such as advanced protection, backups, and verification. You can compare all the details in the pricing section.',
            faqHelpTitle: 'Still need a hand?',
            faqHelpText: 'Our support team is ready to help with activation, technical issues, or anything about the bot.',
            faqHelpSupport: 'Open Support Center',
            faqHelpDiscord: 'Join our support server',
            ctaKicker: 'READY TO START?',
            ctaTitle: 'Make your server safer and better organised, starting today.',
            ctaText: 'Add YS-Bot for free and discover tools that make managing your community easier.'
        },
        fr: {
            skipToContent: 'Aller au contenu',
            revampNavLabel: 'Navigation principale',
            navFeatures: 'Fonctionnalités',
            navHowItWorks: 'Comment démarrer',
            navPricing: 'Tarifs',
            navSupport: 'Support',
            walletAction: 'Ouvrir le portefeuille et ajouter des fonds',
            heroTagline: 'Une protection plus intelligente, une gestion simplifiée et une communauté plus active — tout ce dont votre serveur a besoin au même endroit.',
            heroAssurance: 'Commencez gratuitement — aucune carte bancaire requise.',
            featuresKicker: 'PLUS QU’UN BOT',
            featuresTitle: 'Tout ce dont votre serveur a besoin. Au même endroit.',
            featuresSubtitle: 'De la protection et de la gestion jusqu’au support et à l’engagement — des outils connectés pensés pour rendre votre communauté plus facile et agréable à gérer.',
            featureSecurityLabel: 'Protection multicouche',
            featureSecurityTitle: 'Une protection qui s’adapte à votre serveur',
            featureSecurityText: 'Une protection par couches contre le spam, les raids et les actions destructrices, avec des réglages clairs adaptés à votre communauté.',
            featureControlTitle: 'Tout contrôler depuis un seul tableau de bord',
            featureControlText: 'Gérez les paramètres du serveur, les salons, les rôles, les messages de bienvenue et les sauvegardes depuis une interface claire.',
            featureSupportTitle: 'Support et communauté, sans le chaos',
            featureSupportText: 'Tickets, suggestions, signalements et vérification — chaque demande trouve sa place pour ne rien perdre.',
            featureEngageTitle: 'Une animation qui fidélise vos membres',
            featureEngageText: 'Jeux, sondages, rappels, anniversaires et plus — des outils simples pour garder votre communauté active.',
            featureLabTitle: 'Un espace de travail pour vos projets',
            featureLabText: 'YS Bot Lab réunit un assistant IA, un éditeur de fichiers et un terminal dans une seule application de bureau.',
            featureLabLink: 'Découvrir YS Bot Lab',
            quickStartKicker: 'COMMENCEZ EN QUELQUES MINUTES',
            quickStartSubtitle: 'Aucune expertise technique requise — ajoutez le bot, connectez-vous et choisissez la formule qui vous convient.',
            pricingKicker: 'DES FORMULES FLEXIBLES POUR CHAQUE SERVEUR',
            pricingSubtitle: 'Commencez gratuitement et passez à la formule supérieure quand votre serveur en a besoin.',
            faqKicker: 'QUESTIONS FRÉQUENTES',
            faqTitle: 'Des questions ? Voici les réponses.',
            faqSubtitle: 'Tout ce qu’il faut savoir avant de commencer avec YS-Bot.',
            faqQ1: 'Comment démarrer avec YS-Bot ?',
            faqA1: 'Cliquez sur « Ajouter le bot gratuitement », choisissez votre serveur, puis confirmez les autorisations. Connectez-vous ensuite avec Discord pour ouvrir le tableau de bord.',
            faqQ2: 'Ai-je besoin d’une carte bancaire pour commencer ?',
            faqA2: 'Non. Vous pouvez commencer avec la formule gratuite et ajouter le bot sans payer. Les formules payantes sont facultatives si vous souhaitez plus de fonctionnalités.',
            faqQ3: 'Comment gérer les paramètres de mon serveur ?',
            faqA3: 'Connectez-vous avec Discord, choisissez votre serveur dans le tableau de bord et modifiez ses paramètres. Les sections sont organisées pour trouver rapidement ce qu’il vous faut.',
            faqQ4: 'YS-Bot protège-t-il mon serveur contre les attaques ?',
            faqA4: 'YS-Bot propose plusieurs couches de protection, dont Anti-Spam, Anti-Raid et Anti-Nuke selon les formules. Consultez la section des tarifs pour comparer leur contenu.',
            faqQ5: 'Quelle est la différence entre les formules ?',
            faqA5: 'La formule gratuite convient pour débuter, tandis que Basic et VIP ajoutent des fonctionnalités comme la protection avancée, les sauvegardes et la vérification. Comparez tous les détails dans la section des tarifs.',
            faqHelpTitle: 'Besoin d’un coup de main ?',
            faqHelpText: 'Notre équipe est prête à vous aider pour l’activation, les problèmes techniques ou toute question sur le bot.',
            faqHelpSupport: 'Ouvrir le centre d’aide',
            faqHelpDiscord: 'Rejoindre notre serveur d’entraide',
            ctaKicker: 'PRÊT À COMMENCER ?',
            ctaTitle: 'Rendez votre serveur plus sûr et mieux organisé, dès aujourd’hui.',
            ctaText: 'Ajoutez YS-Bot gratuitement et découvrez des outils qui simplifient la gestion de votre communauté.'
        },
        es: {
            skipToContent: 'Saltar al contenido',
            revampNavLabel: 'Navegación principal',
            navFeatures: 'Funciones',
            navHowItWorks: 'Cómo empezar',
            navPricing: 'Precios',
            navSupport: 'Soporte',
            walletAction: 'Abrir la cartera y añadir saldo',
            heroTagline: 'Protección más inteligente, gestión más sencilla y una comunidad más activa: todo lo que tu servidor necesita en un solo lugar.',
            heroAssurance: 'Empieza gratis, sin tarjeta de crédito.',
            featuresKicker: 'MÁS QUE UN BOT',
            featuresTitle: 'Todo lo que tu servidor necesita. En un solo lugar.',
            featuresSubtitle: 'Desde protección y gestión hasta soporte y participación: herramientas conectadas para que tu comunidad sea más fácil y agradable de administrar.',
            featureSecurityLabel: 'Protección multicapa',
            featureSecurityTitle: 'Protección que se adapta a tu servidor',
            featureSecurityText: 'Varias capas de protección contra spam, raids y acciones destructivas, con ajustes claros que encajan con tu comunidad.',
            featureControlTitle: 'Control total desde un solo panel',
            featureControlText: 'Gestiona los ajustes del servidor, canales, roles, bienvenidas y copias de seguridad desde una interfaz ordenada.',
            featureSupportTitle: 'Soporte y comunidad, sin caos',
            featureSupportText: 'Tickets, sugerencias, reportes y verificación, cada uno en su lugar para que no se pierda ninguna solicitud.',
            featureEngageTitle: 'Interacción que hace volver a tus miembros',
            featureEngageText: 'Juegos, encuestas, recordatorios, cumpleaños y más: herramientas sencillas que mantienen activa a tu comunidad.',
            featureLabTitle: 'Un espacio de trabajo para tus proyectos',
            featureLabText: 'YS Bot Lab reúne un asistente de IA, un editor de archivos y una terminal en una sola aplicación de escritorio.',
            featureLabLink: 'Explorar YS Bot Lab',
            quickStartKicker: 'EMPIEZA EN MINUTOS',
            quickStartSubtitle: 'No necesitas conocimientos técnicos: añade el bot, inicia sesión y elige el plan que mejor te encaje.',
            pricingKicker: 'PLANES FLEXIBLES PARA CADA SERVIDOR',
            pricingSubtitle: 'Empieza gratis y mejora el plan cuando tu servidor lo necesite.',
            faqKicker: 'PREGUNTAS FRECUENTES',
            faqTitle: '¿Tienes preguntas? Aquí están las respuestas.',
            faqSubtitle: 'Todo lo que necesitas saber antes de empezar con YS-Bot.',
            faqQ1: '¿Cómo empiezo a usar YS-Bot?',
            faqA1: 'Pulsa «Añadir el bot gratis», elige tu servidor y confirma los permisos. Después inicia sesión con Discord para abrir el panel.',
            faqQ2: '¿Necesito una tarjeta para empezar?',
            faqA2: 'No. Puedes empezar con el plan gratuito y añadir el bot sin pagar. Los planes de pago son opcionales si quieres funciones adicionales.',
            faqQ3: '¿Cómo gestiono los ajustes de mi servidor?',
            faqA3: 'Inicia sesión con Discord, elige tu servidor en el panel y empieza a editar los ajustes. Las secciones están organizadas para encontrar rápido lo que buscas.',
            faqQ4: '¿YS-Bot protege mi servidor de ataques?',
            faqA4: 'YS-Bot ofrece capas de protección como Anti-Spam, Anti-Raid y Anti-Nuke en sus planes. Consulta los precios para comparar qué incluye cada uno.',
            faqQ5: '¿Cuál es la diferencia entre los planes?',
            faqA5: 'El plan gratuito es ideal para empezar, mientras que Basic y VIP añaden funciones como protección avanzada, copias de seguridad y verificación. Puedes comparar todos los detalles en la sección de precios.',
            faqHelpTitle: '¿Aún necesitas ayuda?',
            faqHelpText: 'Nuestro equipo está listo para ayudarte con la activación, problemas técnicos o cualquier duda sobre el bot.',
            faqHelpSupport: 'Abrir el centro de ayuda',
            faqHelpDiscord: 'Unirse al servidor de soporte',
            ctaKicker: '¿LISTO PARA EMPEZAR?',
            ctaTitle: 'Haz que tu servidor sea más seguro y esté mejor organizado desde hoy.',
            ctaText: 'Añade YS-Bot gratis y descubre herramientas que facilitan la gestión de tu comunidad.'
        },
        de: {
            skipToContent: 'Zum Inhalt springen',
            revampNavLabel: 'Hauptnavigation',
            navFeatures: 'Funktionen',
            navHowItWorks: 'So startest du',
            navPricing: 'Preise',
            navSupport: 'Support',
            walletAction: 'Wallet öffnen und Guthaben aufladen',
            heroTagline: 'Smarterer Schutz, einfachere Verwaltung und eine lebendigere Community – alles, was dein Server braucht, an einem Ort.',
            heroAssurance: 'Kostenlos starten – ohne Kreditkarte.',
            featuresKicker: 'MEHR ALS EIN BOT',
            featuresTitle: 'Alles, was dein Server braucht. An einem Ort.',
            featuresSubtitle: 'Von Schutz und Verwaltung bis zu Support und Interaktion – verbundene Werkzeuge, die das Leiten deiner Community einfacher und schöner machen.',
            featureSecurityLabel: 'Mehrschichtiger Schutz',
            featureSecurityTitle: 'Schutz, der sich deinem Server anpasst',
            featureSecurityText: 'Mehrere Schutzschichten gegen Spam, Raids und zerstörerische Aktionen – mit klaren Einstellungen für deine Community.',
            featureControlTitle: 'Volle Kontrolle über ein Dashboard',
            featureControlText: 'Verwalte Servereinstellungen, Kanäle, Rollen, Willkommensnachrichten und Backups über eine übersichtliche Oberfläche.',
            featureSupportTitle: 'Support und Community – ohne Chaos',
            featureSupportText: 'Tickets, Vorschläge, Meldungen und Verifizierung – jedes Anliegen hat seinen Platz, damit nichts verloren geht.',
            featureEngageTitle: 'Interaktion, die Mitglieder zurückbringt',
            featureEngageText: 'Spiele, Umfragen, Erinnerungen, Geburtstage und mehr – einfache Werkzeuge für eine aktive Community.',
            featureLabTitle: 'Ein Arbeitsbereich für deine Projekte',
            featureLabText: 'YS Bot Lab vereint KI-Assistent, Datei-Editor und Terminal in einer Desktop-App.',
            featureLabLink: 'YS Bot Lab entdecken',
            quickStartKicker: 'IN MINUTEN STARTEN',
            quickStartSubtitle: 'Keine technischen Vorkenntnisse nötig – Bot hinzufügen, anmelden und den passenden Plan wählen.',
            pricingKicker: 'FLEXIBLE PLÄNE FÜR JEDEN SERVER',
            pricingSubtitle: 'Starte kostenlos und erweitere deinen Plan, wann immer dein Server mehr braucht.',
            faqKicker: 'HÄUFIGE FRAGEN',
            faqTitle: 'Fragen? Hier sind die Antworten.',
            faqSubtitle: 'Alles, was du vor dem Start mit YS-Bot wissen musst.',
            faqQ1: 'Wie starte ich mit YS-Bot?',
            faqA1: 'Klicke auf „Bot kostenlos hinzufügen“, wähle deinen Server und bestätige die Berechtigungen. Danach meldest du dich mit Discord an, um das Dashboard zu öffnen.',
            faqQ2: 'Brauche ich eine Kreditkarte, um zu starten?',
            faqA2: 'Nein. Du kannst mit dem kostenlosen Plan beginnen und den Bot ohne Bezahlung hinzufügen. Bezahlpläne sind optional, wenn du mehr Funktionen möchtest.',
            faqQ3: 'Wie verwalte ich die Einstellungen meines Servers?',
            faqA3: 'Melde dich mit Discord an, wähle deinen Server im Dashboard und passe die Einstellungen an. Die Bereiche sind übersichtlich sortiert.',
            faqQ4: 'Schützt YS-Bot meinen Server vor Angriffen?',
            faqA4: 'YS-Bot bietet Schutzschichten wie Anti-Spam, Anti-Raid und Anti-Nuke in seinen Plänen. Vergleiche in den Preisen, was jeder Plan enthält.',
            faqQ5: 'Was ist der Unterschied zwischen den Plänen?',
            faqA5: 'Der kostenlose Plan eignet sich für den Einstieg; Basic und VIP ergänzen Funktionen wie erweiterten Schutz, Backups und Verifizierung. Alle Details findest du in den Preisen.',
            faqHelpTitle: 'Noch Fragen?',
            faqHelpText: 'Unser Support hilft dir bei der Aktivierung, technischen Problemen oder Fragen rund um den Bot.',
            faqHelpSupport: 'Support-Center öffnen',
            faqHelpDiscord: 'Unserem Support-Server beitreten',
            ctaKicker: 'BEREIT FÜR DEN START?',
            ctaTitle: 'Mach deinen Server ab heute sicherer und besser organisiert.',
            ctaText: 'Füge YS-Bot kostenlos hinzu und entdecke Werkzeuge, die die Verwaltung deiner Community erleichtern.'
        },
        pt: {
            skipToContent: 'Saltar para o conteúdo',
            revampNavLabel: 'Navegação principal',
            navFeatures: 'Recursos',
            navHowItWorks: 'Como começar',
            navPricing: 'Preços',
            navSupport: 'Suporte',
            walletAction: 'Abrir carteira e adicionar saldo',
            heroTagline: 'Proteção mais inteligente, gestão mais simples e uma comunidade mais ativa — tudo o que o seu servidor precisa num só lugar.',
            heroAssurance: 'Comece grátis — sem cartão de crédito.',
            featuresKicker: 'MAIS QUE UM BOT',
            featuresTitle: 'Tudo o que o seu servidor precisa. Num só lugar.',
            featuresSubtitle: 'De proteção e gestão a suporte e interação — ferramentas conectadas para tornar a administração da sua comunidade mais fácil e agradável.',
            featureSecurityLabel: 'Proteção em várias camadas',
            featureSecurityTitle: 'Proteção que se adapta ao seu servidor',
            featureSecurityText: 'Várias camadas de proteção contra spam, raids e ações destrutivas, com configurações claras para a sua comunidade.',
            featureControlTitle: 'Controle total num único painel',
            featureControlText: 'Gerencie configurações do servidor, canais, cargos, boas-vindas e backups numa interface organizada.',
            featureSupportTitle: 'Suporte e comunidade, sem bagunça',
            featureSupportText: 'Tickets, sugestões, denúncias e verificação — cada pedido no lugar certo para nada se perder.',
            featureEngageTitle: 'Interação que faz os membros voltarem',
            featureEngageText: 'Jogos, enquetes, lembretes, aniversários e mais — ferramentas simples para manter a comunidade ativa.',
            featureLabTitle: 'Um espaço de trabalho para seus projetos',
            featureLabText: 'O YS Bot Lab reúne assistente de IA, editor de arquivos e terminal num único app para desktop.',
            featureLabLink: 'Explorar o YS Bot Lab',
            quickStartKicker: 'COMEÇE EM MINUTOS',
            quickStartSubtitle: 'Sem connaissances técnicas — adicione o bot, inicie sessão e escolha o plano ideal para você.',
            pricingKicker: 'PLANOS FLEXÍVEIS PARA CADA SERVIDOR',
            pricingSubtitle: 'Comece grátis e evolua o plano sempre que o seu servidor precisar.',
            faqKicker: 'PERGUNTAS FREQUENTES',
            faqTitle: 'Tem dúvidas? Aqui estão as respostas.',
            faqSubtitle: 'Tudo o que você precisa saber antes de começar com o YS-Bot.',
            faqQ1: 'Como começo a usar o YS-Bot?',
            faqA1: 'Clique em «Adicionar o bot grátis», escolha o seu servidor e confirme as permissões. Depois entre com o Discord para abrir o painel.',
            faqQ2: 'Preciso de cartão de crédito para começar?',
            faqA2: 'Não. Você pode começar com o plano gratuito e adicionar o bot sem pagar. Os planos pagos são opcionais se quiser recursos extras.',
            faqQ3: 'Como gerencio as configurações do meu servidor?',
            faqA3: 'Entre com o Discord, escolha o seu servidor no painel e edite as configurações. As seções estão organizadas para encontrar tudo rapidamente.',
            faqQ4: 'O YS-Bot protege o meu servidor contra ataques?',
            faqA4: 'O YS-Bot oferece camadas de proteção como Anti-Spam, Anti-Raid e Anti-Nuke nos seus planos. Veja os preços para comparar o que cada plano inclui.',
            faqQ5: 'Qual é a diferença entre os planos?',
            faqA5: 'O plano gratuito é ótimo para começar, enquanto Basic e VIP acrescentam recursos como proteção avançada, backups e verificação. Compare todos os detalhes na seção de preços.',
            faqHelpTitle: 'Ainda precisa de ajuda?',
            faqHelpText: 'Nossa equipe está pronta para ajudar com ativação, problemas técnicos ou qualquer dúvida sobre o bot.',
            faqHelpSupport: 'Abrir o centro de suporte',
            faqHelpDiscord: 'Entrar no servidor de suporte',
            ctaKicker: 'PRONTO PARA COMEÇAR?',
            ctaTitle: 'Deixe seu servidor mais seguro e organizado a partir de hoje.',
            ctaText: 'Adicione o YS-Bot grátis e descubra ferramentas que facilitam a gestão da sua comunidade.'
        },
        ko: {
            skipToContent: '본문으로 건너뛰기',
            revampNavLabel: '주요 탐색',
            navFeatures: '기능',
            navHowItWorks: '시작 방법',
            navPricing: '요금제',
            navSupport: '지원',
            walletAction: '지갑 열고 잔액 충전',
            heroTagline: '더 스마트한 보호, 더 쉬운 관리, 더 활기찬 커뮤니티 — 서버에 필요한 모든 것을 한곳에서.',
            heroAssurance: '무료로 시작하세요 — 신용카드가 필요 없습니다.',
            featuresKicker: '봇 그 이상',
            featuresTitle: '서버에 필요한 모든 것, 한곳에서.',
            featuresSubtitle: '보호와 관리부터 지원과 참여까지 — 커뮤니티 운영을 더 쉽고 즐겁게 만드는 연결된 도구들입니다.',
            featureSecurityLabel: '다층 보안',
            featureSecurityTitle: '서버에 맞춰지는 보호',
            featureSecurityText: '스팸, 레이드, 파괴 행위를 막는 다층 보호와 커뮤니티 규모에 맞는 명확한 설정을 제공합니다.',
            featureControlTitle: '하나의 대시보드로 완전한 제어',
            featureControlText: '서버 설정, 채널, 역할, 환영 메시지, 백업을 깔끔한 하나의 화면에서 관리하세요.',
            featureSupportTitle: '혼란 없는 지원과 커뮤니티',
            featureSupportText: '티켓, 제안, 신고, 인증 — 회원 요청이 묻히지 않도록 각각 알맞은 자리에 모았습니다.',
            featureEngageTitle: '멤버가 다시 찾아오는 참여형 기능',
            featureEngageText: '게임, 투표, 알림, 생일 등 — 커뮤니티를 활기차게 유지하는 간단한 도구들입니다.',
            featureLabTitle: '프로젝트를 위한 작업 공간',
            featureLabText: 'YS Bot Lab은 AI 어시스턴트, 파일 편집기, 터미널을 하나의 데스크톱 앱에 담았습니다.',
            featureLabLink: 'YS Bot Lab 살펴보기',
            quickStartKicker: '몇 분 만에 시작',
            quickStartSubtitle: '기술 지식은 필요 없습니다 — 봇을 추가하고 로그인한 뒤 나에게 맞는 요금제를 고르세요.',
            pricingKicker: '모든 서버를 위한 유연한 요금제',
            pricingSubtitle: '무료로 시작하고 서버에 더 필요한 순간에 업그레이드하세요.',
            faqKicker: '자주 묻는 질문',
            faqTitle: '질문이 있나요? 답변을 준비했어요.',
            faqSubtitle: 'YS-Bot 시작 전에 알아두면 좋은 모든 것.',
            faqQ1: 'YS-Bot은 어떻게 시작하나요?',
            faqA1: '‘무료로 봇 추가’를 누르고 서버를 선택한 뒤 권한을 확인하세요. 그다음 Discord로 로그인하면 대시보드가 열립니다.',
            faqQ2: '시작하려면 신용카드가 필요한가요?',
            faqA2: '아니요. 무료 요금제로 시작하고 결제 없이 봇을 추가할 수 있습니다. 추가 기능이 필요할 때만 유료 요금제를 선택하세요.',
            faqQ3: '서버 설정은 어떻게 관리하나요?',
            faqA3: 'Discord로 로그인하고 대시보드에서 서버를 선택한 뒤 설정을 수정하세요. 필요한 항목을 빠르게 찾을 수 있도록 섹션이 정리되어 있습니다.',
            faqQ4: 'YS-Bot이 서버를 공격으로부터 보호하나요?',
            faqA4: 'YS-Bot은 요금제에 따라 Anti-Spam, Anti-Raid, Anti-Nuke 등의 다층 보호를 제공합니다. 요금제에서 각 플랜의 포함 내용을 비교해 보세요.',
            faqQ5: '요금제의 차이는 무엇인가요?',
            faqA5: '무료 요금제는 시작하기에 좋고, Basic과 VIP는 고급 보호, 백업, 인증 같은 기능을 더합니다. 자세한 내용은 요금제 섹션에서 비교할 수 있습니다.',
            faqHelpTitle: '아직 궁금한 점이 있나요?',
            faqHelpText: '지원팀이 활성화, 기술 문제, 봇 사용에 관한 모든 질문을 도와드립니다.',
            faqHelpSupport: '지원 센터 열기',
            faqHelpDiscord: '지원 서버 참여',
            ctaKicker: '시작할 준비가 되셨나요?',
            ctaTitle: '오늘부터 서버를 더 안전하고 체계적으로 관리하세요.',
            ctaText: 'YS Bot을 무료로 추가하고 커뮤니티 관리를 쉽게 만드는 도구들을 만나보세요.'
        },
        ja: {
            skipToContent: '本文へスキップ',
            revampNavLabel: 'メインナビゲーション',
            navFeatures: '機能',
            navHowItWorks: '使い方',
            navPricing: '料金',
            navSupport: 'サポート',
            walletAction: 'ウォレットを開いて残高を追加',
            heroTagline: 'よりスマートな保護、より簡単な管理、より活気あるコミュニティ。サーバーに必要なすべてを一か所に。',
            heroAssurance: '無料で開始 — クレジットカード不要。',
            featuresKicker: 'ボットの枠を超えて',
            featuresTitle: 'サーバーに必要なすべてを、一か所に。',
            featuresSubtitle: '保護と管理からサポート、交流まで。コミュニティ運営をもっと簡単で楽しくする、つながったツール群です。',
            featureSecurityLabel: '多層プロテクション',
            featureSecurityTitle: 'サーバーに合わせて適応する保護',
            featureSecurityText: 'スパム、レイド、破壊行為を防ぐ多層保護と、コミュニティに合った分かりやすい設定。',
            featureControlTitle: 'ひとつのダッシュボードで完全管理',
            featureControlText: 'サーバー設定、チャンネル、ロール、歓迎メッセージ、バックアップを整理された一画面から管理できます。',
            featureSupportTitle: '混乱のないサポートとコミュニティ',
            featureSupportText: 'チケット、提案、通報、認証。メンバーの声が埋もれないよう、それぞれの場所にまとめました。',
            featureEngageTitle: 'メンバーがまた戻ってくる仕掛け',
            featureEngageText: 'ゲーム、投票、リマインダー、誕生日など。コミュニティを活発に保つシンプルなツールです。',
            featureLabTitle: 'プロジェクトのためのワークスペース',
            featureLabText: 'YS Bot Lab は AI アシスタント、ファイルエディター、ターミナルをひとつのデスクトップアプリにまとめました。',
            featureLabLink: 'YS Bot Lab を見る',
            quickStartKicker: '数分で開始',
            quickStartSubtitle: '専門知識は不要。ボットを追加してログインし、自分に合ったプランを選ぶだけ。',
            pricingKicker: 'すべてのサーバーに柔軟なプランを',
            pricingSubtitle: '無料で始めて、サーバーにもっと必要になったときにアップグレード。',
            faqKicker: 'よくある質問',
            faqTitle: '疑問はありますか？こちらで解決。',
            faqSubtitle: 'YS-Bot を始める前に知っておきたいこと。',
            faqQ1: 'YS-Bot のはじめ方は？',
            faqA1: '「無料でボットを追加」を押し、サーバーを選んで権限を確認します。その後 Discord でログインするとダッシュボードが開きます。',
            faqQ2: '始めるのにクレジットカードは必要ですか？',
            faqA2: 'いいえ。無料プランで始めれば、支払いなしでボットを追加できます。追加機能が必要な場合のみ有料プランを選んでください。',
            faqQ3: 'サーバー設定はどう管理しますか？',
            faqA3: 'Discord でログインし、ダッシュボードでサーバーを選んで設定を編集します。必要な項目をすぐ見つけられるように整理されています。',
            faqQ4: 'YS-Bot はサーバーを攻撃から守りますか？',
            faqA4: 'YS-Bot はプランに応じて Anti-Spam、Anti-Raid、Anti-Nuke などの多層保護を提供します。各プランの内容は料金セクションで比較できます。',
            faqQ5: 'プランの違いは何ですか？',
            faqA5: '無料プランは始めるのに最適で、Basic と VIP では高度な保護、バックアップ、認証などの機能が加わります。詳しくは料金セクションで比較できます。',
            faqHelpTitle: 'まだお困りですか？',
            faqHelpText: 'サポートチームが有効化や技術的な問題、ボットに関する質問をお手伝いします。',
            faqHelpSupport: 'サポートセンターを開く',
            faqHelpDiscord: 'サポートサーバーに参加',
            ctaKicker: '始める準備はできましたか？',
            ctaTitle: '今日からサーバーを、より安全で整った場所に。',
            ctaText: 'YS-Bot を無料で追加して、コミュニティ運営をラクにするツールを試してみましょう。'
        }
    };

    // Localized copy for the illustrative dashboard tour.
    const showcaseKeys = ['showcaseKicker','showcaseTitle','showcaseIntro','showcaseWelcome','showcaseGames','showcaseTickets','showcaseAction','showcaseExample','showcaseWelcomeOne','showcaseWelcomeTwo','showcaseGamesOne','showcaseGamesTwo','showcaseTicketsOne','showcaseTicketsTwo','showcaseSelect','showcaseCustomize'];
    const showcaseCopy = {
        ar: ['جولة في لوحة التحكم','إعدادات واضحة، وإدارة أسهل.','استكشف أمثلة من أدوات اللوحة قبل الدخول. اختر موضوعًا لتشاهد كيف تُرتّب الخيارات.','الترحيب','الألعاب','التذاكر','افتح لوحة التحكم','معاينة توضيحية','قناة الترحيب','رسالة الترحيب','نوع اللعبة','إعدادات اللعبة','قناة التذاكر','فريق الدعم','اختيار','تخصيص'],
        en: ['Dashboard tour','Clear settings, easier management.','Explore examples of the dashboard tools. Choose a topic to see how options are organized.','Welcome','Games','Tickets','Open dashboard','Illustrative preview','Welcome channel','Welcome message','Game type','Game settings','Ticket channel','Support team','Select','Customize'],
        fr: ['Visite du tableau de bord','Des réglages clairs, une gestion simple.','Explorez les outils du tableau de bord. Choisissez un sujet pour voir les options.','Accueil','Jeux','Tickets','Ouvrir le tableau de bord','Aperçu illustratif','Salon d’accueil','Message de bienvenue','Type de jeu','Réglages du jeu','Salon des tickets','Équipe de support','Choisir','Personnaliser'],
        es: ['Recorrido del panel','Ajustes claros, gestión sencilla.','Explora ejemplos del panel. Elige un tema para ver las opciones.','Bienvenida','Juegos','Tickets','Abrir panel','Vista ilustrativa','Canal de bienvenida','Mensaje de bienvenida','Tipo de juego','Ajustes del juego','Canal de tickets','Equipo de soporte','Elegir','Personalizar'],
        de: ['Dashboard-Rundgang','Klare Einstellungen, einfachere Verwaltung.','Entdecke Beispiele im Dashboard. Wähle ein Thema für die Optionen.','Willkommen','Spiele','Tickets','Dashboard öffnen','Illustrative Vorschau','Willkommenskanal','Willkommensnachricht','Spieltyp','Spieleinstellungen','Ticketkanal','Support-Team','Auswählen','Anpassen'],
        pt: ['Tour do painel','Configurações claras, gestão fácil.','Explore exemplos do painel. Escolha um tema para ver as opções.','Boas-vindas','Jogos','Tickets','Abrir painel','Prévia ilustrativa','Canal de boas-vindas','Mensagem de boas-vindas','Tipo de jogo','Configurações do jogo','Canal de tickets','Equipe de suporte','Selecionar','Personalizar'],
        ko: ['대시보드 둘러보기','명확한 설정과 쉬운 관리','대시보드 도구의 예시를 살펴보세요. 주제를 선택해 옵션을 확인하세요.','환영','게임','티켓','대시보드 열기','예시 화면','환영 채널','환영 메시지','게임 유형','게임 설정','티켓 채널','지원 팀','선택','맞춤 설정'],
        ja: ['ダッシュボード紹介','わかりやすい設定で管理を簡単に。','テーマを選んでダッシュボードの設定例を確認しましょう。','歓迎','ゲーム','チケット','ダッシュボードを開く','表示例','歓迎チャンネル','歓迎メッセージ','ゲームの種類','ゲーム設定','チケットチャンネル','サポートチーム','選択','カスタマイズ']
    };
    Object.entries(showcaseCopy).forEach(([language, values]) => {
        if (experienceCopy[language]) showcaseKeys.forEach((key, index) => { experienceCopy[language][key] = values[index]; });
    });

    const newsKeys = ['newsMenuTitle','plansNewsDate','plansNewsTitle','plansNewsMessage','plansNewsApology','plansPausedShort','plansPausedLabel'];
    const newsCopy = {
        ar: ['أخبار YS-Bot','25 ديسمبر 2026','جميع الباقات المدفوعة مغلقة مؤقتًا 🔒','أهلًا بالجميع، أوقفنا الاشتراكات المدفوعة مؤقتًا بسبب مشكلة برمجية في معالجة الدفع قد تؤخر وصول الأموال إلينا. نعمل على إصلاحها وسنعلن عن إعادة فتح الباقات فور جاهزيتها. البوت والخطة المجانية ما زالا متاحين.','نعتذر عن أي إزعاج، وشكرًا لصبركم وتفهّمكم.','الاشتراكات الجديدة متوقفة مؤقتًا حتى إصلاح مشكلة الدفع. الخطة المجانية متاحة.','مغلق مؤقتًا'],
        en: ['YS-Bot News','December 25, 2026','All paid plans are temporarily closed 🔒','Hello everyone. We have paused paid subscriptions due to a technical issue with payment processing that may delay funds reaching us. We are working on a fix and will announce when plans reopen. The bot and free plan remain available.','We apologize for the inconvenience. Thank you for your patience and understanding.','New paid subscriptions are paused while we resolve a payment issue. The free plan remains available.','Temporarily closed'],
        fr: ['Actualités YS-Bot','25 décembre 2026','Tous les forfaits payants sont temporairement fermés 🔒','Bonjour à tous. Nous avons suspendu les abonnements payants en raison d’un problème technique de traitement des paiements qui peut retarder la réception des fonds. Nous travaillons à sa résolution et annoncerons la réouverture. Le bot et le forfait gratuit restent disponibles.','Nous sommes désolés pour la gêne occasionnée et vous remercions de votre patience.','Les nouveaux abonnements payants sont suspendus pendant la résolution du problème de paiement. Le forfait gratuit reste disponible.','Fermé temporairement'],
        es: ['Noticias de YS-Bot','25 de diciembre de 2026','Todos los planes de pago están cerrados temporalmente 🔒','Hola a todos. Hemos pausado las suscripciones de pago por un problema técnico de procesamiento que podría retrasar la recepción de fondos. Estamos trabajando para solucionarlo y anunciaremos la reapertura. El bot y el plan gratuito siguen disponibles.','Disculpen las molestias y gracias por su paciencia y comprensión.','Las nuevas suscripciones de pago están pausadas mientras resolvemos el problema. El plan gratuito sigue disponible.','Cerrado temporalmente'],
        de: ['YS-Bot Neuigkeiten','25. Dezember 2026','Alle kostenpflichtigen Pläne sind vorübergehend geschlossen 🔒','Hallo zusammen. Wir haben kostenpflichtige Abonnements wegen eines technischen Problems bei der Zahlungsabwicklung pausiert, das den Geldeingang verzögern kann. Wir arbeiten an einer Lösung und informieren über die Wiedereröffnung. Bot und Gratisplan bleiben verfügbar.','Entschuldigt die Unannehmlichkeiten und danke für eure Geduld.','Neue kostenpflichtige Abonnements sind bis zur Behebung des Zahlungsproblems pausiert. Der Gratisplan bleibt verfügbar.','Vorübergehend geschlossen'],
        pt: ['Notícias YS-Bot','25 de dezembro de 2026','Todos os planos pagos estão temporariamente fechados 🔒','Olá a todos. Pausamos as assinaturas pagas devido a um problema técnico no processamento de pagamentos que pode atrasar o recebimento de fundos. Estamos trabalhando na correção e anunciaremos a reabertura. O bot e o plano gratuito continuam disponíveis.','Pedimos desculpas pelo transtorno e agradecemos a compreensão.','Novas assinaturas pagas estão pausadas enquanto resolvemos o problema. O plano gratuito continua disponível.','Fechado temporariamente'],
        ko: ['YS-Bot 소식','2026년 12월 25일','모든 유료 요금제가 일시 중단되었습니다 🔒','안녕하세요. 결제 처리 문제로 자금 수령이 지연될 수 있어 유료 구독을 일시 중단했습니다. 문제를 해결 중이며 재개 시 안내하겠습니다. 봇과 무료 요금제는 계속 이용할 수 있습니다.','불편을 드려 죄송합니다. 기다려 주셔서 감사합니다.','결제 문제가 해결될 때까지 신규 유료 구독이 중단됩니다. 무료 요금제는 이용할 수 있습니다.','일시 중단'],
        ja: ['YS-Bot ニュース','2026年12月25日','すべての有料プランを一時停止しています 🔒','皆さま、こんにちは。入金の遅延につながる可能性がある決済処理の不具合により、有料プランの新規受付を一時停止しました。修正を進めており、再開時にお知らせします。ボットと無料プランは引き続き利用できます。','ご不便をおかけして申し訳ありません。ご理解とご協力に感謝します。','決済の問題が解決するまで新規の有料契約を一時停止しています。無料プランは利用できます。','一時停止中']
    };
    Object.entries(newsCopy).forEach(([language, values]) => {
        if (experienceCopy[language]) newsKeys.forEach((key, index) => { experienceCopy[language][key] = values[index]; });
    });

    const plansNewsLinks = {
        ar: 'اعرف المزيد..', en: 'Learn more', fr: 'En savoir plus', es: 'Más información',
        de: 'Mehr erfahren', pt: 'Saiba mais', ko: '더 알아보기', ja: '詳しく見る'
    };
    Object.entries(plansNewsLinks).forEach(([language, label]) => {
        if (experienceCopy[language]) experienceCopy[language].plansNewsLink = label;
    });
    // Merge the new copy into the translations object owned by index.html.
    if (typeof translations === 'object' && translations) {
        Object.keys(experienceCopy).forEach((language) => {
            if (!translations[language]) return;
            Object.assign(translations[language], experienceCopy[language]);
        });
        try {
            const activeLanguage = localStorage.getItem('ys-bot-language') || 'ar';
            if (typeof setLanguage === 'function') setLanguage(activeLanguage);
        } catch {
            // The page already renders its default Arabic markup if storage or
            // another integration is unavailable. Never block boot for this.
        }
    }

    // Preview tabs only change the example shown on this page.
    const showcase = document.querySelector('.dashboard-showcase');
    if (showcase) {
        const topics = {
            welcome: ['showcaseWelcome','showcaseWelcomeOne','showcaseWelcomeTwo'],
            games: ['showcaseGames','showcaseGamesOne','showcaseGamesTwo'],
            tickets: ['showcaseTickets','showcaseTicketsOne','showcaseTicketsTwo']
        };
        showcase.querySelectorAll('[data-showcase]').forEach(button => {
            button.addEventListener('click', () => {
                const keys = topics[button.dataset.showcase];
                if (!keys) return;
                showcase.querySelectorAll('[data-showcase]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
                const options = showcase.querySelectorAll('.showcase-option > span:first-child');
                const fields = [showcase.querySelector('#showcase-topic'), options[0], options[1]];
                const language = document.documentElement.lang || 'ar';
                fields.forEach((field, index) => {
                    if (!field) return;
                    field.dataset.i18n = keys[index];
                    field.textContent = translations[language]?.[keys[index]] || translations.ar[keys[index]];
                });
            });
        });
    }

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    // Gentle reveal for the new marketing sections only. Existing scroll-reveal
    // and all original controls keep working independently.
    const revealItems = [...document.querySelectorAll('[data-experience-reveal]')];
    if (!reduceMotion && 'IntersectionObserver' in window && revealItems.length) {
        document.documentElement.classList.add('xp-reveal-ready');
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-revealed');
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -7% 0px' });
        revealItems.forEach((item) => revealObserver.observe(item));
    }

    // Highlight the section currently in view in the new desktop navigation.
    const navLinks = [...document.querySelectorAll('.revamp-nav a[data-revamp-link]')];
    const navSections = navLinks
        .map((link) => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);
    if (navLinks.length && navSections.length) {
        let scheduled = false;
        const updateActiveLink = () => {
            scheduled = false;
            const marker = window.scrollY + Math.max(220, window.innerHeight * 0.34);
            let currentId = '';
            navSections.forEach((section) => {
                if (section.offsetTop <= marker) currentId = section.id;
            });
            navLinks.forEach((link) => {
                const isActive = link.getAttribute('href') === `#${currentId}`;
                link.classList.toggle('is-active', isActive);
                if (isActive) link.setAttribute('aria-current', 'location');
                else link.removeAttribute('aria-current');
            });
        };
        const requestUpdate = () => {
            if (scheduled) return;
            scheduled = true;
            window.requestAnimationFrame(updateActiveLink);
        };
        window.addEventListener('scroll', requestUpdate, { passive: true });
        window.addEventListener('resize', requestUpdate);
        updateActiveLink();
    }

    // A soft spotlight follows the pointer inside the hero on capable devices.
    const hero = document.querySelector('.hero');
    if (hero && !reduceMotion && window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) {
        let frame = null;
        hero.addEventListener('pointermove', (event) => {
            if (frame) return;
            frame = window.requestAnimationFrame(() => {
                frame = null;
                const rect = hero.getBoundingClientRect();
                hero.style.setProperty('--xp-pointer-x', `${Math.round(event.clientX - rect.left)}px`);
                hero.style.setProperty('--xp-pointer-y', `${Math.round(event.clientY - rect.top)}px`);
            });
        }, { passive: true });
    }
})();
/* END YS HOME EXPERIENCE */
