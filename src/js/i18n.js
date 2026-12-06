(function (global) {
  "use strict";

  var TRANSLATIONS = {
    en: {
      meta: {
        title: "Sabyrkhanov Aldair | ML & Fullstack Portfolio",
        description:
          "Personal portfolio of Sabyrkhanov Aldair, 3rd-year Information Systems student at KBTU in Almaty. Building ML models and web products from real data, including CareerLens."
      },
      a11y: {
        skip: "Skip to main content",
        home: "Sabyrkhanov Aldair, Home",
        primaryNav: "Primary navigation",
        mobileNav: "Mobile navigation",
        langGroup: "Language selection",
        toggleMenu: "Toggle navigation menu"
      },
      theme: {
        switchToLight: "Switch to paper light theme",
        switchToDark: "Switch to dark lab theme"
      },
      header: {
        brand: "Sabyrkhanov Aldair",
        brandMeta: "KBTU · ML/DS"
      },
      nav: {
        intro: "Overview",
        projects: "CareerLens",
        skills: "Skills",
        education: "Education",
        subjects: "Subjects",
        activities: "Now",
        plans: "Plans",
        contact: "Contact",
        privacy: "Privacy"
      },
      hero: {
        status: "Open to DS, ML, and fullstack internships (Almaty or remote)",
        fieldCaption: "L(θ) · gradient descent field",
        name: "Sabyrkhanov Aldair",
        tagline: "Building ML models and web products from real data.",
        sub: "Information Systems (3rd year), KBTU · Almaty",
        angle:
          "I take projects from data collection and cleaning through model evaluation, backend APIs, and clean user interfaces.",
        ctaCareerLens: "See CareerLens",
        ctaGithub: "GitHub",
        ctaContact: "Contact"
      },
      about: {
        heading: "About",
        title: "Software engineering meets applied data work",
        p1:
          "I work at the intersection of software development and data. I like practical problems with measurable answers, such as estimating IT salaries on Kazakhstan's job market and identifying which technical skills matter most.",
        p2:
          "Right now I am focused on machine learning evaluation, NLP, and fullstack engineering. I am looking for an internship, a first engineering role, or applied ML projects with a team that cares about reliable data work."
      },
      cli: {
        title: "aldair@kbtu:~ (interactive)",
        chipsAria: "Quick terminal commands",
        inputLabel: "Enter terminal command",
        run: "Run",
        outWhoami: "Sabyrkhanov Aldair | KBTU Information Systems (3rd year), Almaty.\nFocus: ML modeling, NLP, and fullstack web apps.",
        outStack: "ML/Data: Python, pandas, NumPy, scikit-learn, Jupyter, NLP, 5-fold CV\nWeb/Ops: FastAPI, Django/DRF, React, Angular, TypeScript, Docker, Git",
        outProjects: "01 CareerLens (1,176 KZ IT vacancies, 5-fold CV, FastAPI + React)\n02 Data Science Projects (credit scoring, t-tests, EDA)\n03 FindIt (team fullstack lost-and-found, Angular + Django DRF)\n04 Smart Campus Room Checker (React, TypeScript, Vitest)",
        outPlans: "Grow in Data Science and ML engineering; gain practical experience through internships and real-world projects.",
        outHelp: "Available commands: whoami, stack, projects, plans, help, clear",
        outUnknown: "Unknown command \"{cmd}\". Type \"help\" to list commands."
      },
      metrics: {
        aria: "CareerLens verified scope metrics",
        m1Label: "Real KZ IT vacancies",
        m2Label: "Models compared (5-fold CV)",
        m3Label: "Disclosed salary share"
      },
      skills: {
        eyebrow: "Technical Stack",
        heading: "Interactive Skill Map",
        deck:
          "Skills grouped by domain and linked to project usage. Hover or tap a point to see where it was used, or select a group to highlight matching projects below.",
        canvasCaption: "Grouped by domain and project usage · drag to pan",
        canvasAria:
          "Interactive skill map grouped into ML & Data, Applied ML / NLP, Backend & Ops, and Frontend",
        resetView: "Reset view",
        clustersLabel: "Domain groups",
        clusterGroupAria: "Skill group filter",
        clusterAll: "All domains",
        clusterMl: "ML & Data",
        clusterAi: "Applied ML / NLP",
        clusterBackend: "Backend & Ops",
        clusterFrontend: "Frontend",
        selectionHint: "All projects are shown at full visibility. Pick a group to highlight matching projects.",
        selectedClusterMsg: "Highlighting projects using {cluster} ({count} matched).",
        plainAria: "Structured skills list",
        mlList:
          "Python, pandas, NumPy, scikit-learn, Jupyter, cross-validation, feature engineering, NLP, hypothesis testing",
        aiList:
          "NLP skill extraction in CareerLens, Python / scikit-learn / FastAPI ML pipelines, Google Machine Learning Crash Course (in progress)",
        backendList: "FastAPI, Django / DRF, REST APIs, JWT, Docker, Git",
        frontendList: "TypeScript, JavaScript, HTML/CSS, React, Angular, Tailwind CSS, Vite, Vitest",
        proofCareerLens: "CareerLens",
        proofDs: "Data Science Projects (credit scoring, t-tests, EDA)",
        proofFindIt: "FindIt",
        proofCampus: "Smart Campus Room Checker",
        proofGoogleMl: "Google Machine Learning Crash Course (in progress)"
      },
      careerlens: {
        kicker: "Featured Case Study",
        title: "CareerLens: Kazakhstan IT Career Analytics",
        subtitle:
          "Salary prediction, NLP skill extraction, and career reports built on real job postings from Kazakhstan.",
        repoCta: "GitHub repository",
        qKey: "01 · Question",
        qVal:
          "What is a realistic market salary for an IT specialist in Kazakhstan, and which missing skills matter most?",
        dataKey: "02 · Data",
        dataVal:
          "1,176 real Kazakhstan IT job postings, with ~31% disclosing a salary. Technology features were extracted from vacancy text using NLP, with no synthetic salary rows.",
        approachKey: "03 · Approach",
        approachVal:
          "Compared 5 models via 5-fold cross-validation: baseline, Ridge, Random Forest, Extra Trees, and Gradient Boosting, combined with NLP skill extraction from vacancy descriptions.",
        productKey: "04 · Product",
        productVal:
          "End-to-end web app generating salary predictions and career reports, packaged with a FastAPI backend, a React frontend, and Docker.",
        resultsKey: "05 · Results",
        resultsVal:
          "5 models (Baseline, Ridge, Random Forest, Extra Trees, Gradient Boosting) evaluated consistently via 5-fold cross-validation on 1,176 real vacancies.",
        limitsKey: "06 · Limitations",
        limitsVal:
          "Only ~31% of vacancies disclose a salary, introducing selection bias. Estimated effects reflect observed market associations rather than causal proof.",
        stackKey: "07 · Stack"
      },
      pipeline: {
        heading: "Interactive ML Pipeline",
        hint: "Click or hover a stage to inspect",
        groupAria: "CareerLens ML pipeline stages",
        s0Title: "1,176 KZ IT Vacancies",
        s0Sub: "Raw collection",
        s0Detail: "Collected 1,176 real IT job postings from Kazakhstan covering titles, descriptions, and listed requirements.",
        s1Title: "Cleaning & ~31% Salary Filter",
        s1Sub: "No synthetic rows",
        s1Detail: "Cleaned vacancy records and retained only postings with disclosed pay (~31%), explicitly documenting selection bias without synthetic salary rows.",
        s2Title: "NLP Skill Extraction",
        s2Sub: "Tech feature matrix",
        s2Detail: "Parsed free-text vacancy descriptions with NLP to extract structured technical skills for modeling and gap analysis.",
        s3Title: "5-Fold CV (5 Models)",
        s3Sub: "Baseline · Ridge · RF · ET · GBDT",
        s3Detail: "Benchmarked 5 models consistently via 5-fold cross-validation: Baseline, Ridge, Random Forest, Extra Trees, and Gradient Boosting.",
        s4Title: "FastAPI + React Report",
        s4Sub: "Dockerized product",
        s4Detail: "Delivered salary forecasts and skill-gap career reports through a FastAPI backend and React frontend packaged in Docker."
      },
      otherProjects: {
        heading: "Other Projects",
        allVisible: "Showing all 4 projects",
        filteredStatus: "Highlighted {count} of 4 projects ({cluster})",
        p1Title: "Data Science Projects",
        p1Desc:
          "Experiments on real datasets covering credit scoring, statistical analysis and hypothesis testing (t-tests), and EDA.",
        p2Desc:
          "Team fullstack lost-and-found web app with photo posts, search and filters, claim workflow, owner approval and return status, and JWT auth.",
        p3Desc:
          "Campus room availability and booking validator filtering by capacity and equipment, blocking past bookings, overlaps, and slots over 120 minutes, backed by unit tests."
      },
      education: {
        eyebrow: "Academic Background",
        title: "Education",
        kbtuBadge: "University · 3rd Year",
        kbtuName: "Kazakh-British Technical University (KBTU)",
        kbtuLocation: "Almaty",
        kbtuDegree: "KBTU · Information Systems (3rd year)",
        schoolName: "Lyceum No. 178, Almaty",
        schoolLabel: "High School",
        schoolDesc: "Previous high school before KBTU."
      },
      subjects: {
        title: "Completed Subjects",
        count: "8 KBTU courses",
        s1Title: "Algorithms and Data Structures",
        s1Detail: "C++",
        s2Title: "Object-Oriented Programming",
        s2Detail: "Java",
        s3Title: "Computer Architecture",
        s3Detail: "Hardware organization and memory hierarchy",
        s4Title: "Computer Networks",
        s4Detail: "TCP/IP, routing, and network protocols",
        s5Title: "Database Systems",
        s5Detail: "PostgreSQL, relational design, and SQL",
        s6Title: "Web Development",
        s6Detail: "Angular, React, Django, Django REST Framework",
        s7Title: "Software Engineering",
        s7Detail: "Requirements, architecture, testing, and delivery",
        s8Title: "Cybersecurity Fundamentals",
        s8Detail: "Basic familiarity with Metasploit, Wireshark, and Sguil"
      },
      activities: {
        eyebrow: "Learning & Extracurriculars",
        title: "Activities & Now",
        nowHeading: "Now",
        nowTitle: "Current Focus",
        nowDate: "December 2026",
        nowBody:
          "Working through Google Machine Learning Crash Course, improving CareerLens evaluation and NLP feature extraction, and applying for ML and fullstack internships.",
        certLabel: "Completed",
        courseLabel: "Self-study",
        nfactorialTitle: "nFactorial Data Science",
        nfactorialBadge: "Gold Certificate",
        nfactorialDesc: "Completed the nFactorial Data Science course with a Gold Certificate.",
        googleTitle: "Google Machine Learning Crash Course",
        googleBadge: "In progress",
        googleDesc: "Taking online ML courses in free time alongside university studies.",
        sportsTitle: "Sports & Hobbies",
        sportsMeta: "Offline",
        sportsDesc: "Gym and strength training, playing football with friends, and swimming."
      },
      plans: {
        eyebrow: "Direction",
        title: "Plans",
        stage1: "Focus",
        stage2: "Next step",
        item1Title: "Grow in Data Science",
        item1Desc: "Build stronger skills in statistical analysis, cross-validation, NLP, and ML engineering.",
        item2Title: "Gain Practical Experience",
        item2Desc: "Work on real-world ML and fullstack projects through internships and engineering teams."
      },
      contact: {
        eyebrow: "Get in Touch",
        title: "Contact",
        channelsHeading: "Public Links",
        fastest: "Reach out via GitHub or prepare a validated message draft below.",
        careerlensKey: "CareerLens",
        omittedNote:
          "Personal phone numbers, home addresses, personal email, and academic grades are intentionally omitted from this public site.",
        formHeading: "Write a message",
        formIntro:
          "This static site validates your message locally in the browser and prepares a clean copyable draft without sending or storing data on a server.",
        nameLabel: "Name",
        emailLabel: "Email",
        messageLabel: "Message",
        submitBtn: "Validate & prepare draft",
        copyBtn: "Copy message draft",
        copiedBtn: "Copied to clipboard",
        draftCopiedToast: "Message draft copied to clipboard.",
        openGithub: "Open GitHub ↗",
        formStatusInvalid: "Please correct the highlighted form errors.",
        errNameRequired: "Please enter your name.",
        errNameShort: "Name must be at least 2 characters.",
        errNameLong: "Name must be 80 characters or fewer.",
        errEmailRequired: "Please enter your email address.",
        errEmailInvalid: "Please enter a valid email address (for example, name@example.com).",
        errEmailLong: "Email must be 254 characters or fewer.",
        errMessageRequired: "Please enter a message.",
        errMessageShort: "Message must be at least 10 characters.",
        errMessageLong: "Message must be 2,000 characters or fewer.",
        resultTitle: "Draft validated locally in your browser",
        resultNote:
          "No data was sent to any server. Copy this formatted draft below and connect via GitHub.",
        draftFrom: "From",
        draftEmail: "Email",
        draftMessage: "Message"
      },
      privacy: {
        eyebrow: "Data Hygiene",
        title: "Privacy & Data Notice",
        card1Title: "Omitted Data",
        card2Title: "Browser Storage",
        card3Title: "Local Form Validation",
        card4Title: "HTTPS Assets",
        summary:
          "This website is a public, static academic portfolio with no user authentication, no backend database, no analytics scripts, and zero tracking cookies.",
        item1:
          "Omitted personal information: personal phone numbers, street addresses, national ID numbers, personal email addresses, unpublished grades, and teammates' private details are intentionally excluded.",
        item2:
          "Browser storage: localStorage is used strictly to remember your selected display language (kk, ru, or en) and light/dark theme preference (\"portfolio_lang\" and \"portfolio_theme\").",
        item3:
          "Contact form handling: all form validation runs locally in your browser; nothing is transmitted to or stored on a server.",
        item4:
          "External HTTPS assets: web fonts (Google Fonts) are loaded exclusively over HTTPS and documented in LICENSES.md."
      },
      footer: {
        copy: "Sabyrkhanov Aldair · Almaty",
        updatedLabel: "Updated:",
        updatedDate: "December 2026",
        repo: "Repository",
        top: "Top ↑"
      },
      cmd: {
        trigger: "Command",
        openAria: "Open command palette",
        searchLabel: "Search commands and sections",
        esc: "Esc",
        listAria: "Command palette results",
        hintKeys: "↑↓ navigate · Enter run · Esc close",
        noMatches: "No matching commands.",
        catNav: "Navigate",
        catAction: "Action",
        catPref: "Preference",
        actIntro: "Jump to Overview & About",
        actSkills: "Jump to Interactive Skill Map",
        actCareerLens: "Jump to CareerLens Case Study",
        actEducation: "Jump to Education",
        actSubjects: "Jump to Completed Subjects",
        actActivities: "Jump to Activities & Now",
        actPlans: "Jump to Plans",
        actContact: "Jump to Contact",
        actPrivacy: "Jump to Privacy Notice",
        actGithub: "Open GitHub Profile",
        actCareerLensRepo: "Open CareerLens Repository",
        actTheme: "Toggle Dark / Paper Light Theme",
        actLangEn: "Switch Language to English (EN)",
        actLangRu: "Switch Language to Russian (RU)",
        actLangKk: "Switch Language to Kazakh (KZ)"
      }
    },

    ru: {
      meta: {
        title: "Сабырханов Альдаир | ML и Fullstack портфолио",
        description:
          "Персональное портфолио Сабырханова Альдаира, студента 3-го курса КБТУ (Информационные системы, Алматы). Создание ML-моделей и веб-продуктов на реальных данных, включая CareerLens."
      },
      a11y: {
        skip: "Перейти к основному содержанию",
        home: "Сабырханов Альдаир, На главную",
        primaryNav: "Основная навигация",
        mobileNav: "Мобильная навигация",
        langGroup: "Выбор языка",
        toggleMenu: "Открыть или закрыть меню навигации"
      },
      theme: {
        switchToLight: "Переключить на светлую «бумажную» тему",
        switchToDark: "Переключить на тёмную тему"
      },
      header: {
        brand: "Сабырханов Альдаир",
        brandMeta: "КБТУ · ML/DS"
      },
      nav: {
        intro: "Обзор",
        projects: "CareerLens",
        skills: "Навыки",
        education: "Образование",
        subjects: "Дисциплины",
        activities: "Сейчас",
        plans: "Планы",
        contact: "Контакты",
        privacy: "Приватность"
      },
      hero: {
        status: "Открыт к стажировкам по DS, ML и fullstack (Алматы или удалённо)",
        fieldCaption: "L(θ) · поле градиентного спуска",
        name: "Сабырханов Альдаир",
        tagline: "Создаю ML-модели и веб-продукты на реальных данных.",
        sub: "Информационные системы (3-й курс), КБТУ · Алматы",
        angle:
          "Провожу проекты от сбора и очистки данных до оценки моделей, backend API и понятного интерфейса.",
        ctaCareerLens: "Смотреть CareerLens",
        ctaGithub: "GitHub",
        ctaContact: "Контакты"
      },
      about: {
        heading: "О себе",
        title: "Разработка ПО и прикладной анализ данных",
        p1:
          "Работаю на стыке разработки и анализа данных. Мне нравятся прикладные задачи с измеримым ответом, например оценка IT-зарплат на рынке Казахстана и определение наиболее значимых технических навыков.",
        p2:
          "Сейчас фокусируюсь на оценке ML-моделей, NLP и fullstack-разработке. Ищу стажировку, первую инженерную позицию или прикладные ML-проекты в команде, где ценят аккуратную работу с данными."
      },
      cli: {
        title: "aldair@kbtu:~ (терминал)",
        chipsAria: "Быстрые команды терминала",
        inputLabel: "Введите команду терминала",
        run: "Пуск",
        outWhoami: "Сабырханов Альдаир | КБТУ, Информационные системы (3-й курс), Алматы.\nФокус: ML-моделирование, NLP и fullstack веб-приложения.",
        outStack: "ML/Data: Python, pandas, NumPy, scikit-learn, Jupyter, NLP, 5-fold CV\nWeb/Ops: FastAPI, Django/DRF, React, Angular, TypeScript, Docker, Git",
        outProjects: "01 CareerLens (1\u00A0176 IT-вакансий КЗ, 5-fold CV, FastAPI + React)\n02 Проекты по Data Science (скоринг, t-тесты, EDA)\n03 FindIt (командное бюро находок, Angular + Django DRF)\n04 Smart Campus Room Checker (React, TypeScript, Vitest)",
        outPlans: "Развиваться в Data Science и ML-инженерии; получить практический опыт на стажировках и реальных проектах.",
        outHelp: "Доступные команды: whoami, stack, projects, plans, help, clear",
        outUnknown: "Неизвестная команда «{cmd}». Введите «help» для списка команд."
      },
      metrics: {
        aria: "Подтверждённые параметры CareerLens",
        m1Label: "Реальных IT-вакансий КЗ",
        m2Label: "Моделей в 5-fold CV",
        m3Label: "Доля вакансий с зарплатой"
      },
      skills: {
        eyebrow: "Технический стек",
        heading: "Интерактивная карта навыков",
        deck:
          "Навыки сгруппированы по направлениям и привязаны к реальным проектам. Наведите или нажмите на точку, чтобы увидеть, где инструмент применялся, либо выберите группу для подсветки проектов ниже.",
        canvasCaption: "Группировка по направлениям и проектам · потяните для смещения",
        canvasAria:
          "Интерактивная карта навыков по группам: ML и Данные, Прикладной ML / NLP, Бэкенд и Ops, Фронтенд",
        resetView: "Сбросить вид",
        clustersLabel: "Группы навыков",
        clusterGroupAria: "Фильтр групп навыков",
        clusterAll: "Все направления",
        clusterMl: "ML и Данные",
        clusterAi: "Прикладной ML / NLP",
        clusterBackend: "Бэкенд и Ops",
        clusterFrontend: "Фронтенд",
        selectionHint: "Все проекты показаны полностью. Выберите группу, чтобы выделить подходящие проекты.",
        selectedClusterMsg: "Выделены проекты с группой «{cluster}» (совпадений: {count}).",
        plainAria: "Структурированный список навыков",
        mlList:
          "Python, pandas, NumPy, scikit-learn, Jupyter, кросс-валидация, feature engineering, NLP, проверка гипотез",
        aiList:
          "NLP-извлечение навыков в CareerLens, ML-пайплайны на Python / scikit-learn / FastAPI, Google Machine Learning Crash Course (в процессе)",
        backendList: "FastAPI, Django / DRF, REST API, JWT, Docker, Git",
        frontendList: "TypeScript, JavaScript, HTML/CSS, React, Angular, Tailwind CSS, Vite, Vitest",
        proofCareerLens: "CareerLens",
        proofDs: "Проекты по Data Science (скоринг, t-тесты, EDA)",
        proofFindIt: "FindIt",
        proofCampus: "Smart Campus Room Checker",
        proofGoogleMl: "Google Machine Learning Crash Course (в процессе)"
      },
      careerlens: {
        kicker: "Главный кейс",
        title: "CareerLens: Аналитика IT-карьеры в Казахстане",
        subtitle:
          "Прогноз зарплаты, NLP-извлечение навыков и карьерные отчёты на основе реальных вакансий Казахстана.",
        repoCta: "Репозиторий GitHub",
        qKey: "01 · Вопрос",
        qVal:
          "Какая рыночная зарплата реалистична для IT-специалиста в Казахстане и какие недостающие навыки влияют на неё сильнее всего?",
        dataKey: "02 · Данные",
        dataVal:
          "1\u00A0176 реальных IT-вакансий Казахстана, около 31% содержат указанную зарплату. Технологические признаки извлечены из текстов вакансий с помощью NLP без синтетических строк зарплат.",
        approachKey: "03 · Подход",
        approachVal:
          "Сравнил 5 моделей через 5-fold кросс-валидацию: baseline, Ridge, Random Forest, Extra Trees и Gradient Boosting, в сочетании с NLP-извлечением навыков из описаний вакансий.",
        productKey: "04 · Продукт",
        productVal:
          "Веб-приложение с прогнозом зарплаты и карьерными отчётами, собранное на бэкенде FastAPI, фронтенде React и Docker.",
        resultsKey: "05 · Результаты",
        resultsVal:
          "5 моделей (Baseline, Ridge, Random Forest, Extra Trees, Gradient Boosting) последовательно оценены через 5-fold кросс-валидацию на 1\u00A0176 реальных вакансиях.",
        limitsKey: "06 · Ограничения",
        limitsVal:
          "Только ~31% вакансий раскрывают зарплату, что создаёт смещение выборки. Оценки показывают рыночные ассоциации, а не причинное доказательство.",
        stackKey: "07 · Стек"
      },
      pipeline: {
        heading: "Интерактивный ML-пайплайн",
        hint: "Нажмите или наведите на этап для деталей",
        groupAria: "Этапы ML-пайплайна CareerLens",
        s0Title: "1\u00A0176 IT-вакансий КЗ",
        s0Sub: "Сбор данных",
        s0Detail: "Собрано 1\u00A0176 реальных IT-вакансий Казахстана с названиями должностей, описаниями и требованиями.",
        s1Title: "Очистка и ~31% фильтр зарплат",
        s1Sub: "Без синтетики",
        s1Detail: "Очищены записи вакансий и выделены ~31% с раскрытой зарплатой; смещение выборки зафиксировано без генерации синтетических строк.",
        s2Title: "NLP-извлечение навыков",
        s2Sub: "Матрица признаков",
        s2Detail: "С помощью NLP из свободного текста вакансий извлечены структурированные технические навыки для моделирования и анализа пробелов.",
        s3Title: "5-Fold CV (5 моделей)",
        s3Sub: "Baseline · Ridge · RF · ET · GBDT",
        s3Detail: "Проведено единое сравнение 5 моделей через 5-fold кросс-валидацию: Baseline, Ridge, Random Forest, Extra Trees и Gradient Boosting.",
        s4Title: "Отчёт FastAPI + React",
        s4Sub: "Продукт в Docker",
        s4Detail: "Прогноз зарплаты и карьерный отчёт оформлены в виде FastAPI бэкенда и React фронтенда, упакованных в Docker."
      },
      otherProjects: {
        heading: "Другие проекты",
        allVisible: "Показаны все 4 проекта",
        filteredStatus: "Выделено {count} из 4 проектов ({cluster})",
        p1Title: "Проекты по Data Science",
        p1Desc:
          "Эксперименты на реальных датасетах: кредитный скоринг, статистический анализ и проверка гипотез (t-тесты), EDA.",
        p2Desc:
          "Командное fullstack-приложение бюро находок: публикации с фото, поиск и фильтры, заявки, подтверждение и отметка возврата владельцем, JWT-авторизация.",
        p3Desc:
          "Сервис проверки доступности и валидации бронирования кампусных аудиторий по вместимости и оборудованию с защитой от прошлых дат, пересечений и слотов свыше 120 минут, покрытый unit-тестами."
      },
      education: {
        eyebrow: "Академическая база",
        title: "Образование",
        kbtuBadge: "Университет · 3-й курс",
        kbtuName: "Казахстанско-Британский технический университет (КБТУ)",
        kbtuLocation: "Алматы",
        kbtuDegree: "КБТУ · Информационные системы (3-й курс)",
        schoolName: "Лицей № 178, Алматы",
        schoolLabel: "Среднее образование",
        schoolDesc: "Предыдущая школа до поступления в КБТУ."
      },
      subjects: {
        title: "Пройденные дисциплины",
        count: "8 курсов КБТУ",
        s1Title: "Алгоритмы и структуры данных",
        s1Detail: "C++",
        s2Title: "Объектно-ориентированное программирование",
        s2Detail: "Java",
        s3Title: "Архитектура компьютеров",
        s3Detail: "Организация ЭВМ и иерархия памяти",
        s4Title: "Компьютерные сети",
        s4Detail: "TCP/IP, маршрутизация и сетевые протоколы",
        s5Title: "Системы баз данных",
        s5Detail: "PostgreSQL, реляционное проектирование и SQL",
        s6Title: "Веб-разработка",
        s6Detail: "Angular, React, Django, Django REST Framework",
        s7Title: "Программная инженерия",
        s7Detail: "Требования, архитектура, тестирование и поэтапная сдача",
        s8Title: "Основы кибербезопасности",
        s8Detail: "Базовое знакомство с Metasploit, Wireshark и Sguil"
      },
      activities: {
        eyebrow: "Обучение и вне учёбы",
        title: "Активности и Сейчас",
        nowHeading: "Сейчас",
        nowTitle: "Текущий фокус",
        nowDate: "Декабрь 2026",
        nowBody:
          "Прохожу Google Machine Learning Crash Course, дорабатываю оценку моделей и NLP-извлечение признаков в CareerLens, подаюсь на стажировки по ML и fullstack.",
        certLabel: "Завершено",
        courseLabel: "Самообучение",
        nfactorialTitle: "nFactorial Data Science",
        nfactorialBadge: "Gold Certificate",
        nfactorialDesc: "Завершил курс nFactorial Data Science с Gold Certificate.",
        googleTitle: "Google Machine Learning Crash Course",
        googleBadge: "В процессе",
        googleDesc: "Прохожу онлайн-курсы по ML в свободное время параллельно с учёбой.",
        sportsTitle: "Спорт и хобби",
        sportsMeta: "Вне экрана",
        sportsDesc: "Тренажёрный зал и силовые тренировки, футбол с друзьями и плавание."
      },
      plans: {
        eyebrow: "Направление",
        title: "Планы",
        stage1: "Фокус",
        stage2: "Следующий шаг",
        item1Title: "Развиваться в Data Science",
        item1Desc: "Укреплять навыки статистического анализа, кросс-валидации, NLP и ML-инженерии.",
        item2Title: "Получить практический опыт",
        item2Desc: "Работать над реальными ML и fullstack задачами на стажировках и в инженерных командах."
      },
      contact: {
        eyebrow: "Связаться",
        title: "Контакты",
        channelsHeading: "Публичные ссылки",
        fastest: "Свяжитесь со мной через GitHub или подготовьте проверенный черновик сообщения ниже.",
        careerlensKey: "CareerLens",
        omittedNote:
          "Личный номер телефона, домашний адрес, личный email и учебные оценки намеренно не публикуются на этом сайте.",
        formHeading: "Написать сообщение",
        formIntro:
          "Этот статический сайт проверяет поля формы локально в браузере и формирует готовый черновик для копирования, не отправляя и не сохраняя данные на сервере.",
        nameLabel: "Имя",
        emailLabel: "Электронная почта",
        messageLabel: "Сообщение",
        submitBtn: "Проверить и подготовить черновик",
        copyBtn: "Скопировать черновик",
        copiedBtn: "Скопировано в буфер",
        draftCopiedToast: "Черновик сообщения скопирован в буфер обмена.",
        openGithub: "Открыть GitHub ↗",
        formStatusInvalid: "Пожалуйста, исправьте выделенные ошибки в форме.",
        errNameRequired: "Пожалуйста, укажите ваше имя.",
        errNameShort: "Имя должно содержать не менее 2 символов.",
        errNameLong: "Имя должно содержать не более 80 символов.",
        errEmailRequired: "Пожалуйста, укажите адрес электронной почты.",
        errEmailInvalid: "Введите корректный адрес электронной почты (например, name@example.com).",
        errEmailLong: "Адрес электронной почты должен содержать не более 254 символов.",
        errMessageRequired: "Пожалуйста, введите текст сообщения.",
        errMessageShort: "Сообщение должно содержать не менее 10 символов.",
        errMessageLong: "Сообщение должно содержать не более 2\u00A0000 символов.",
        resultTitle: "Черновик проверен локально в браузере",
        resultNote:
          "Данные не отправлялись на сервер. Скопируйте подготовленный текст ниже и свяжитесь через GitHub.",
        draftFrom: "От кого",
        draftEmail: "Электронная почта",
        draftMessage: "Сообщение"
      },
      privacy: {
        eyebrow: "Гигиена данных",
        title: "Конфиденциальность и данные",
        card1Title: "Исключённые данные",
        card2Title: "Хранилище браузера",
        card3Title: "Локальная форма",
        card4Title: "HTTPS-ресурсы",
        summary:
          "Это публичное статическое учебное портфолио без авторизации, без серверной базы данных, без систем аналитики и без отслеживающих файлов cookie.",
        item1:
          "Непубликуемые данные: личный номер телефона, домашний адрес, ИИН, личная почта, неопубликованные оценки и личные контакты участников командных проектов намеренно исключены.",
        item2:
          "Хранилище браузера: localStorage используется исключительно для запоминания выбранного языка интерфейса (kk, ru или en) и светлой/тёмной темы (\"portfolio_lang\" и \"portfolio_theme\").",
        item3:
          "Форма обратной связи: вся валидация выполняется локально в вашем браузере; введённый текст никуда не передаётся и не хранится на сервере.",
        item4:
          "Внешние HTTPS-ресурсы: шрифты (Google Fonts) загружаются только по HTTPS и задокументированы в LICENSES.md."
      },
      footer: {
        copy: "Сабырханов Альдаир · Алматы",
        updatedLabel: "Обновлено:",
        updatedDate: "Декабрь 2026",
        repo: "Репозиторий",
        top: "Наверх ↑"
      },
      cmd: {
        trigger: "Команды",
        openAria: "Открыть палитру команд",
        searchLabel: "Поиск команд и разделов",
        esc: "Esc",
        listAria: "Результаты палитры команд",
        hintKeys: "↑↓ выбор · Enter выполнить · Esc закрыть",
        noMatches: "Совпадений не найдено.",
        catNav: "Переход",
        catAction: "Действие",
        catPref: "Настройки",
        actIntro: "Перейти: Обзор и О себе",
        actSkills: "Перейти: Интерактивная карта навыков",
        actCareerLens: "Перейти: Кейс CareerLens",
        actEducation: "Перейти: Образование",
        actSubjects: "Перейти: Пройденные дисциплины",
        actActivities: "Перейти: Активности и Сейчас",
        actPlans: "Перейти: Планы",
        actContact: "Перейти: Контакты",
        actPrivacy: "Перейти: Приватность",
        actGithub: "Открыть GitHub",
        actCareerLensRepo: "Открыть репозиторий CareerLens",
        actTheme: "Переключить Тёмную / Бумажную тему",
        actLangEn: "Язык: English (EN)",
        actLangRu: "Язык: Русский (RU)",
        actLangKk: "Язык: Қазақша (KZ)"
      }
    },

    kk: {
      meta: {
        title: "Сабырханов Альдаир | ML және Fullstack портфолио",
        description:
          "ҚБТУ «Ақпараттық жүйелер» 3-курс студенті Сабырханов Альдаирдың жеке портфолиосы (Алматы). Нақты деректерден ML-модельдер мен веб-өнімдер жасау, соның ішінде CareerLens."
      },
      a11y: {
        skip: "Негізгі мазмұнға өту",
        home: "Сабырханов Альдаир, Басты бет",
        primaryNav: "Негізгі навигация",
        mobileNav: "Мобильді навигация",
        langGroup: "Тілді таңдау",
        toggleMenu: "Навигация мәзірін ашу немесе жабу"
      },
      theme: {
        switchToLight: "Жарық «қағаз» тақырыпқа ауыстыру",
        switchToDark: "Қараңғы тақырыпқа ауыстыру"
      },
      header: {
        brand: "Сабырханов Альдаир",
        brandMeta: "ҚБТУ · ML/DS"
      },
      nav: {
        intro: "Шолу",
        projects: "CareerLens",
        skills: "Дағдылар",
        education: "Білім",
        subjects: "Пәндер",
        activities: "Қазір",
        plans: "Жоспар",
        contact: "Байланыс",
        privacy: "Құпиялық"
      },
      hero: {
        status: "DS, ML және fullstack тағылымдамаларына ашық (Алматы немесе қашықтан)",
        fieldCaption: "L(θ) · градиенттік түсу өрісі",
        name: "Сабырханов Альдаир",
        tagline: "Нақты деректерден ML-модельдер мен веб-өнімдер жасаймын.",
        sub: "Ақпараттық жүйелер (3-курс), ҚБТУ · Алматы",
        angle:
          "Жобаларды деректерді жинау мен тазалаудан бастап модельді бағалау, backend API және таза интерфейс деңгейіне дейін жеткіземін.",
        ctaCareerLens: "CareerLens-ті көру",
        ctaGithub: "GitHub",
        ctaContact: "Байланыс"
      },
      about: {
        heading: "Өзім туралы",
        title: "Бағдарламалық әзірлеу мен деректер талдауының тоғысы",
        p1:
          "Мен бағдарламалық әзірлеу мен деректерді талдаудың тоғысында жұмыс істеймін. Нақты өлшенетін жауабы бар есептерді ұнатамын, мысалы Қазақстан IT-нарығындағы жалақыны бағалау және маңызды техникалық дағдыларды анықтау.",
        p2:
          "Қазір ML модельдерін бағалау, NLP және fullstack әзірлеуге назар аударып жүрмін. Нақты деректермен сапалы жұмыс істейтін командада тағылымдама, алғашқы рөл немесе қолданбалы ML жобаларын іздеймін."
      },
      cli: {
        title: "aldair@kbtu:~ (терминал)",
        chipsAria: "Жылдам терминал пәрмендері",
        inputLabel: "Терминал пәрменін енгізіңіз",
        run: "Іске қосу",
        outWhoami: "Сабырханов Альдаир | ҚБТУ, Ақпараттық жүйелер (3-курс), Алматы.\nБағыт: ML модельдеу, NLP және fullstack веб-қосымшалар.",
        outStack: "ML/Data: Python, pandas, NumPy, scikit-learn, Jupyter, NLP, 5-fold CV\nWeb/Ops: FastAPI, Django/DRF, React, Angular, TypeScript, Docker, Git",
        outProjects: "01 CareerLens (1\u00A0176 ҚР IT-вакансиясы, 5-fold CV, FastAPI + React)\n02 Data Science жобалары (скоринг, t-тесттер, EDA)\n03 FindIt (командалық веб-қосымша, Angular + Django DRF)\n04 Smart Campus Room Checker (React, TypeScript, Vitest)",
        outPlans: "Data Science және ML-инженерияда даму; тағылымдамалар мен нақты жобалар арқылы тәжірибе жинау.",
        outHelp: "Қолжетімді пәрмендер: whoami, stack, projects, plans, help, clear",
        outUnknown: "Белгісіз пәрмен «{cmd}». Тізімді көру үшін «help» жазыңыз."
      },
      metrics: {
        aria: "CareerLens-тің расталған көрсеткіштері",
        m1Label: "Нақты ҚР IT-вакансиясы",
        m2Label: "5-fold CV-дегі модельдер",
        m3Label: "Жалақысы ашық үлесі"
      },
      skills: {
        eyebrow: "Техникалық стек",
        heading: "Интерактивті дағдылар картасы",
        deck:
          "Дағдылар бағыт бойынша топталып, қолданылған жобалармен байланыстырылған. Қайда қолданылғанын көру үшін нүктеге апарыңыз немесе түртіңіз, не сәйкес жобаларды ерекшелеу үшін топты таңдаңыз.",
        canvasCaption: "Бағыт пен жоба қолданысы бойынша · жылжыту үшін сүйреңіз",
        canvasAria:
          "ML және Деректер, Қолданбалы ML / NLP, Бэкенд және Ops, Фронтенд топтарына бөлінген дағдылар картасы",
        resetView: "Бастапқы күй",
        clustersLabel: "Дағды топтары",
        clusterGroupAria: "Дағды топтарының сүзгісі",
        clusterAll: "Барлық бағыттар",
        clusterMl: "ML және Деректер",
        clusterAi: "Қолданбалы ML / NLP",
        clusterBackend: "Бэкенд және Ops",
        clusterFrontend: "Фронтенд",
        selectionHint: "Барлық жобалар толық көрінеді. Сәйкес жобаларды ерекшелеу үшін топты таңдаңыз.",
        selectedClusterMsg: "«{cluster}» тобы қолданылған жобалар ерекшеленді (сәйкестік: {count}).",
        plainAria: "Дағдылардың құрылымдалған тізімі",
        mlList:
          "Python, pandas, NumPy, scikit-learn, Jupyter, кросс-валидация, feature engineering, NLP, гипотезаларды тексеру",
        aiList:
          "CareerLens-тегі NLP дағды алуы, Python / scikit-learn / FastAPI ML пайплайндары, Google Machine Learning Crash Course (оқылуда)",
        backendList: "FastAPI, Django / DRF, REST API, JWT, Docker, Git",
        frontendList: "TypeScript, JavaScript, HTML/CSS, React, Angular, Tailwind CSS, Vite, Vitest",
        proofCareerLens: "CareerLens",
        proofDs: "Data Science жобалары (скоринг, t-тесттер, EDA)",
        proofFindIt: "FindIt",
        proofCampus: "Smart Campus Room Checker",
        proofGoogleMl: "Google Machine Learning Crash Course (оқылуда)"
      },
      careerlens: {
        kicker: "Басты кейс",
        title: "CareerLens: Қазақстандағы IT-мансап аналитикасы",
        subtitle:
          "Қазақстанның нақты вакансиялары негізінде жалақыны болжау, NLP арқылы дағды алу және мансаптық есептер.",
        repoCta: "GitHub репозиторийі",
        qKey: "01 · Сұрақ",
        qVal:
          "Қазақстандағы IT-маман үшін нарықтық жалақы қанша және жетіспейтін қай дағдылар ең көп әсер етеді?",
        dataKey: "02 · Деректер",
        dataVal:
          "Қазақстандағы 1\u00A0176 нақты IT-вакансия, шамамен 31%-ында жалақы көрсетілген. Технологиялық белгілер вакансия мәтінінен NLP көмегімен алынды, синтетикалық жалақы жолдары жоқ.",
        approachKey: "03 · Тәсіл",
        approachVal:
          "5-fold кросс-валидация арқылы 5 модель салыстырылды: baseline, Ridge, Random Forest, Extra Trees және Gradient Boosting, вакансия сипаттамаларынан NLP арқылы дағды алумен бірге.",
        productKey: "04 · Өнім",
        productVal:
          "Жалақы болжамы мен мансаптық есеп беретін FastAPI бэкенді, React фронтенді және Docker-ге оралған веб-қосымша.",
        resultsKey: "05 · Нәтижелер",
        resultsVal:
          "5 модель (Baseline, Ridge, Random Forest, Extra Trees, Gradient Boosting) 1\u00A0176 нақты вакансия бойынша 5-fold кросс-валидация арқылы бірыңғай бағаланды.",
        limitsKey: "06 · Шектеулер",
        limitsVal:
          "Вакансиялардың тек ~31%-ы жалақыны көрсетеді, бұл іріктеу ауытқуын туғызады. Бағалар себеп-салдар дәлелін емес, нарықтық байланысты білдіреді.",
        stackKey: "07 · Стек"
      },
      pipeline: {
        heading: "Интерактивті ML-пайплайн",
        hint: "Толығырақ көру үшін кезеңді басыңыз немесе апарыңыз",
        groupAria: "CareerLens ML-пайплайн кезеңдері",
        s0Title: "1\u00A0176 ҚР IT-вакансиясы",
        s0Sub: "Дерек жинау",
        s0Detail: "Қазақстанның IT-нарығынан лауазымдар, сипаттамалар мен талаптар қамтылған 1\u00A0176 нақты вакансия жиналды.",
        s1Title: "Тазалау және ~31% жалақы сүзгісі",
        s1Sub: "Синтетикасыз",
        s1Detail: "Вакансия жазбалары тазаланып, жалақысы көрсетілген ~31% іріктелді; синтетикалық жолдар қосылмай, іріктеу ауытқуы ашық белгіленді.",
        s2Title: "NLP дағды алу",
        s2Sub: "Белгілер матрицасы",
        s2Detail: "Еркін мәтіндегі вакансия сипаттамаларынан NLP арқылы модельдеу және олқылық талдауына арналған дағдылар алынды.",
        s3Title: "5-Fold CV (5 модель)",
        s3Sub: "Baseline · Ridge · RF · ET · GBDT",
        s3Detail: "5-fold кросс-валидация арқылы 5 модель салыстырылды: Baseline, Ridge, Random Forest, Extra Trees және Gradient Boosting.",
        s4Title: "FastAPI + React есебі",
        s4Sub: "Docker өнімі",
        s4Detail: "Жалақы болжамдары мен мансаптық есептер Docker-ге оралған FastAPI бэкенді мен React фронтенді арқылы ұсынылады."
      },
      otherProjects: {
        heading: "Басқа жобалар",
        allVisible: "Барлық 4 жоба көрсетілген",
        filteredStatus: "4 жобаның {count}-еуі ерекшеленді ({cluster})",
        p1Title: "Data Science жобалары",
        p1Desc:
          "Нақты деректер жиынындағы тәжірибелер: кредиттік скоринг, статистикалық талдау және гипотезаларды тексеру (t-тесттер), EDA.",
        p2Desc:
          "Жоғалған және табылған заттарға арналған командалық fullstack веб-қосымша: фото хабарландырулар, іздеу және сүзгілер, өтінімдер, иесінің мақұлдауы және қайтару мәртебесі, JWT аутентификация.",
        p3Desc:
          "Сыйымдылық пен жабдық бойынша сүзетін, өткен уақытты, қабаттасуды және 120 минуттан асатын броньдарды бұғаттайтын, unit-тесттермен тексерілген кампус аудитория валидаторы."
      },
      education: {
        eyebrow: "Академиялық негіз",
        title: "Білім",
        kbtuBadge: "Университет · 3-курс",
        kbtuName: "Қазақстан-Британ техникалық университеті (ҚБТУ)",
        kbtuLocation: "Алматы",
        kbtuDegree: "ҚБТУ · Ақпараттық жүйелер (3-курс)",
        schoolName: "№ 178 лицей, Алматы",
        schoolLabel: "Орта білім",
        schoolDesc: "ҚБТУ-ға дейінгі мектеп."
      },
      subjects: {
        title: "Аяқталған пәндер",
        count: "ҚБТУ-дағы 8 пән",
        s1Title: "Алгоритмдер және деректер құрылымы",
        s1Detail: "C++",
        s2Title: "Объектіге бағытталған бағдарламалау",
        s2Detail: "Java",
        s3Title: "Компьютер архитектурасы",
        s3Detail: "Аппараттық ұйымдастыру және жад иерархиясы",
        s4Title: "Компьютерлік желілер",
        s4Detail: "TCP/IP, маршруттау және желілік хаттамалар",
        s5Title: "Дерекқор жүйелері",
        s5Detail: "PostgreSQL, реляциялық жобалау және SQL",
        s6Title: "Веб-әзірлеу",
        s6Detail: "Angular, React, Django, Django REST Framework",
        s7Title: "Бағдарламалық инженерия",
        s7Detail: "Талаптар, архитектура, тестілеу және жеткізу",
        s8Title: "Киберқауіпсіздік негіздері",
        s8Detail: "Metasploit, Wireshark және Sguil-мен бастапқы таныстық"
      },
      activities: {
        eyebrow: "Оқу және оқудан тыс",
        title: "Белсенділік және Қазір",
        nowHeading: "Қазір",
        nowTitle: "Қазіргі бағыт",
        nowDate: "2026 жылғы желтоқсан",
        nowBody:
          "Google Machine Learning Crash Course курсын оқып, CareerLens модель бағалауы мен NLP белгі алуын жетілдіріп, ML және fullstack тағылымдамаларына өтінім беріп жүрмін.",
        certLabel: "Аяқталған",
        courseLabel: "Өздігінен оқу",
        nfactorialTitle: "nFactorial Data Science",
        nfactorialBadge: "Gold Certificate",
        nfactorialDesc: "nFactorial Data Science курсын Gold Certificate деңгейімен аяқтадым.",
        googleTitle: "Google Machine Learning Crash Course",
        googleBadge: "Оқылуда",
        googleDesc: "Университет оқуымен қатар бос уақытымда онлайн ML курстарын оқимын.",
        sportsTitle: "Спорт және хобби",
        sportsMeta: "Экраннан тыс",
        sportsDesc: "Жаттығу залы мен күштік жаттығулар, достармен футбол және жүзу."
      },
      plans: {
        eyebrow: "Бағыт",
        title: "Жоспарлар",
        stage1: "Бағыт",
        stage2: "Келесі қадам",
        item1Title: "Data Science саласында өсу",
        item1Desc: "Статистикалық талдау, кросс-валидация, NLP және ML-инженерия дағдыларын дамыту.",
        item2Title: "Практикалық тәжірибе жинау",
        item2Desc: "Тағылымдамалар мен инженерлік командалар арқылы нақты ML және fullstack жобаларында жұмыс істеу."
      },
      contact: {
        eyebrow: "Байланысу",
        title: "Байланыс",
        channelsHeading: "Ашық сілтемелер",
        fastest: "GitHub арқылы байланысыңыз немесе төменде тексерілген хабарлама нобайын дайындаңыз.",
        careerlensKey: "CareerLens",
        omittedNote:
          "Жеке телефон нөмірі, үй мекенжайы, жеке email және оқу бағалары бұл ашық сайтта әдейі жарияланбайды.",
        formHeading: "Хабарлама жазу",
        formIntro:
          "Бұл статикалық сайт енгізілген деректерді браузерде жергілікті түрде тексереді және серверге жібермей не сақтамай-ақ көшіруге ыңғайлы нобай дайындайды.",
        nameLabel: "Атыңыз",
        emailLabel: "Электрондық пошта",
        messageLabel: "Хабарлама",
        submitBtn: "Тексеру және нобайды дайындау",
        copyBtn: "Нобайды көшіру",
        copiedBtn: "Буферге көшірілді",
        draftCopiedToast: "Хабарлама нобайы буферге көшірілді.",
        openGithub: "GitHub ашу ↗",
        formStatusInvalid: "Формадағы белгіленген қателерді түзетіңіз.",
        errNameRequired: "Атыңызды енгізіңіз.",
        errNameShort: "Атыңыз кемінде 2 таңбадан тұруы керек.",
        errNameLong: "Атыңыз 80 таңбадан аспауы керек.",
        errEmailRequired: "Электрондық пошта мекенжайын енгізіңіз.",
        errEmailInvalid: "Жарамды электрондық пошта енгізіңіз (мысалы, name@example.com).",
        errEmailLong: "Электрондық пошта 254 таңбадан аспауы керек.",
        errMessageRequired: "Хабарлама мәтінін енгізіңіз.",
        errMessageShort: "Хабарлама кемінде 10 таңбадан тұруы керек.",
        errMessageLong: "Хабарлама 2\u00A0000 таңбадан аспауы керек.",
        resultTitle: "Хабарлама нобайы браузерде сәтті тексерілді",
        resultNote:
          "Ешқандай дерек серверге жіберілген жоқ. Төмендегі дайын нобайды көшіріп, GitHub арқылы хабарласыңыз.",
        draftFrom: "Жіберуші",
        draftEmail: "Электрондық пошта",
        draftMessage: "Хабарлама"
      },
      privacy: {
        eyebrow: "Дерек гигиенасы",
        title: "Құпиялық және деректер туралы",
        card1Title: "Жарияланбайтын дерек",
        card2Title: "Браузер жады",
        card3Title: "Жергілікті форма",
        card4Title: "HTTPS ресурстар",
        summary:
          "Бұл сайт — авторизациясы, серверлік дерекқоры, аналитика скрипттері және бақылау cookie файлдары жоқ ашық статикалық оқу портфолиосы.",
        item1:
          "Жарияланбайтын жеке деректер: жеке телефон нөмірі, тұрғылықты мекенжай, ЖСН, жеке пошта, жарияланбаған бағалар және командалық жобалардағы әріптестердің жеке мәліметтері әдейі енгізілмеген.",
        item2:
          "Браузер жады: localStorage тек таңдалған интерфейс тілін (kk, ru немесе en) және жарық/қараңғы тақырып баптауын сақтау үшін қолданылады («portfolio_lang» және «portfolio_theme»).",
        item3:
          "Байланыс формасы: барлық тексеру браузер ішінде жергілікті орындалады; енгізілген мәтін серверге жіберілмейді және сақталмайды.",
        item4:
          "Сыртқы HTTPS ресурстар: қаріптер (Google Fonts) тек HTTPS арқылы жүктеледі және LICENSES.md файлында тіркелген."
      },
      footer: {
        copy: "Сабырханов Альдаир · Алматы",
        updatedLabel: "Жаңартылған:",
        updatedDate: "2026 жылғы желтоқсан",
        repo: "Репозиторий",
        top: "Жоғарыға ↑"
      },
      cmd: {
        trigger: "Пәрмендер",
        openAria: "Пәрмендер палитрасын ашу",
        searchLabel: "Пәрмендер мен бөлімдерді іздеу",
        esc: "Esc",
        listAria: "Пәрмендер нәтижесі",
        hintKeys: "↑↓ таңдау · Enter орындау · Esc жабу",
        noMatches: "Сәйкес пәрмен табылмады.",
        catNav: "Өту",
        catAction: "Әрекет",
        catPref: "Баптау",
        actIntro: "Өту: Шолу және Өзім туралы",
        actSkills: "Өту: Интерактивті дағдылар картасы",
        actCareerLens: "Өту: CareerLens кейсі",
        actEducation: "Өту: Білім",
        actSubjects: "Өту: Аяқталған пәндер",
        actActivities: "Өту: Белсенділік және Қазір",
        actPlans: "Өту: Жоспарлар",
        actContact: "Өту: Байланыс",
        actPrivacy: "Өту: Құпиялық",
        actGithub: "GitHub ашу",
        actCareerLensRepo: "CareerLens репозиторийін ашу",
        actTheme: "Қараңғы / Қағаз тақырыбын ауыстыру",
        actLangEn: "Тіл: English (EN)",
        actLangRu: "Тіл: Русский (RU)",
        actLangKk: "Тіл: Қазақша (KZ)"
      }
    }
  };

  global.PORTFOLIO_I18N = TRANSLATIONS;
})(window);
