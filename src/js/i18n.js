(function (global) {
  "use strict";

  var TRANSLATIONS = {
    en: {
      meta: {
        title: "Sabyrkhanov Aldair — Information Systems, Fullstack & ML",
        description:
          "Personal portfolio of Sabyrkhanov Aldair, 3rd-year Information Systems student at KBTU focused on fullstack software engineering and data science / machine learning."
      },
      a11y: {
        skip: "Skip to main content",
        home: "Sabyrkhanov Aldair — Home",
        primaryNav: "Primary navigation",
        mobileNav: "Mobile navigation",
        langGroup: "Language selection",
        toggleMenu: "Toggle navigation menu"
      },
      header: {
        brand: "Sabyrkhanov Aldair"
      },
      nav: {
        intro: "Intro",
        education: "Education",
        subjects: "Subjects",
        activities: "Activities",
        projects: "Projects",
        plans: "Plans",
        contact: "Contact",
        privacy: "Privacy"
      },
      intro: {
        index: "01 / INTRO",
        name: "Sabyrkhanov Aldair",
        subtitle: "Information Systems (3rd year), KBTU — Almaty",
        bioPrimary:
          "I work at the intersection of software development and data — building web applications and machine learning models that answer real-world questions end-to-end, from data collection and cleaning to backend services, APIs, and user interfaces.",
        bioSecondary:
          "Currently looking for internships, a first engineering role, or practical projects in machine learning and fullstack development.",
        ctaProjects: "View projects",
        ctaGithub: "GitHub profile",
        ctaContact: "Contact",
        cloudAria: "Interactive 3D technology icon cloud",
        cloudTitle: "TECH STACK SPHERE",
        cloudPause: "Pause",
        cloudResume: "Resume",
        cloudCanvasAria:
          "3D interactive sphere of technology icons: Python, TypeScript, JavaScript, HTML5, CSS3, FastAPI, Django, React, Angular, Tailwind CSS, Vite, pandas, NumPy, scikit-learn, Jupyter, Git, GitHub, Docker, Vitest",
        cloudHint: "Move cursor or drag to rotate",
        cloudReducedMotion: "Reduced motion active — drag to inspect",
        skillsHeading: "Technical Skills",
        skillsNote: "Full structured breakdown corresponding to the interactive sphere above.",
        skillsAria: "Categorized technical skills"
      },
      skills: {
        languages: "Languages",
        backend: "Backend",
        frontend: "Frontend",
        dataml: "Data / ML",
        cv: "cross-validation",
        tools: "Tools"
      },
      education: {
        index: "02 / EDUCATION",
        title: "Education",
        kbtuBadge: "University · 3rd Year",
        kbtuCity: "Almaty",
        kbtuName: "Kazakh-British Technical University (KBTU)",
        kbtuMajor: "Major: Information Systems",
        kbtuDesc:
          "Undergraduate studies focused on software engineering fundamentals, database systems, computer networks, algorithms, and fullstack web development.",
        schoolBadge: "High School",
        schoolCity: "Almaty",
        schoolName: "Lyceum No. 178, Almaty",
        schoolSub: "Previous Secondary Education",
        schoolDesc:
          "Completed high school education prior to enrolling in the Information Systems program at KBTU."
      },
      subjects: {
        index: "03 / SUBJECTS",
        title: "Completed University Subjects",
        count: "8 courses",
        s1Title: "Algorithms and Data Structures",
        s1Detail: "C++ — core data structures, algorithmic problem solving, and complexity analysis.",
        s2Title: "Object-Oriented Programming",
        s2Detail: "Java — class design, encapsulation, inheritance, polymorphism, and modular architecture.",
        s3Title: "Computer Architecture",
        s3Detail: "Hardware organization, instruction execution, memory hierarchy, and low-level system concepts.",
        s4Title: "Computer Networks",
        s4Detail: "Network layers, TCP/IP fundamentals, routing concepts, and client-server communication.",
        s5Title: "Database Systems",
        s5Detail: "PostgreSQL — relational modeling, normalization, SQL querying, and schema design.",
        s6Title: "Web Development",
        s6Detail: "Angular, React, Django, and Django REST Framework — end-to-end client and API development.",
        s7Title: "Software Engineering",
        s7Detail: "Requirements engineering, architecture, documentation, testing, and structured delivery.",
        s8Title: "Cybersecurity Fundamentals",
        s8Detail: "Foundational security principles with basic hands-on familiarity in Metasploit, Wireshark, and Sguil."
      },
      activities: {
        index: "04 / ACTIVITIES",
        title: "Achievements, Learning & Hobbies",
        learningHeading: "Courses & Certificates",
        nfactorialTitle: "nFactorial Data Science",
        nfactorialBadge: "Gold Certificate",
        nfactorialDesc:
          "Completed intensive Data Science training covering Python data analysis, modeling, and practical ML workflows, earning a Gold Certificate.",
        googleTitle: "Google Machine Learning Crash Course",
        googleBadge: "In progress",
        googleDesc:
          "Independent self-study in free time alongside additional online technical courses to strengthen machine learning intuition and fundamentals.",
        hobbiesHeading: "Sports & Extracurriculars",
        gymTitle: "Gym & Strength Training",
        gymDesc: "Consistent strength training for discipline, focus, and physical endurance.",
        footballTitle: "Football with Friends",
        footballDesc: "Regular team matches with friends that reinforce communication and teamwork.",
        swimmingTitle: "Swimming",
        swimmingDesc: "Cardio and recovery routine that keeps long study and coding blocks sustainable."
      },
      projects: {
        index: "05 / PROJECTS",
        title: "Selected Projects",
        moreGithub: "github.com/Sbrld",
        p1Type: "ML Platform · Fullstack",
        p1Desc:
          "ML platform for IT career analytics in Kazakhstan providing salary prediction and career reports built on 1,176 real vacancies. Compared 5 models via 5-fold cross-validation (Ridge, Random Forest, Extra Trees, Gradient Boosting, baseline) with NLP skill extraction.",
        p1Note:
          "Methodology transparency: explicitly reports ~31% salary disclosure in the underlying vacancy dataset rather than extrapolating hidden pay.",
        p2Type: "Team Project · Fullstack",
        p2Desc:
          "Team fullstack lost-and-found web application supporting item posts with photos, search and filtering, structured claim requests, owner approve/reject and mark-returned workflows, and JWT authentication.",
        p3Type: "Web App · Unit-Tested",
        p3Desc:
          "Campus room availability and booking validator that filters rooms by capacity and equipment, prevents past bookings, blocks reservations longer than 120 minutes, and rejects overlapping time slots — backed by unit tests.",
        p4Type: "Data Science · Experiments",
        p4Title: "Data Science Projects",
        p4Desc:
          "Hands-on modeling and analysis experiments on real datasets covering credit scoring, statistical analysis and hypothesis testing (t-tests), and exploratory data analysis (EDA)."
      },
      plans: {
        index: "06 / FUTURE PLANS",
        title: "Future Plans",
        item1Title: "Deepen Data Science & ML Engineering",
        item1Desc:
          "Continue strengthening foundations in statistical analysis, classical ML, NLP, and model evaluation while completing ongoing coursework such as the Google Machine Learning Crash Course.",
        item2Title: "Gain Practical Experience via Internships & Production Projects",
        item2Desc:
          "Join an engineering or data team through an internship or first role where I can ship reliable backend APIs, clean user interfaces, and data-driven features on real-world problems."
      },
      contact: {
        index: "07 / CONTACT",
        title: "Contact",
        channelHeading: "Public Channel",
        channelIntro:
          "Open to internships, junior ML/fullstack roles, and collaborative technical projects. You can review my code and reach out publicly via GitHub.",
        omittedNote:
          "For privacy, personal phone numbers, home addresses, and academic grades are intentionally omitted from this public site.",
        formHeading: "Client-Side Message Draft",
        formIntro:
          "This static site validates your message locally in the browser and prepares a clean copyable draft without sending or storing data on a server.",
        nameLabel: "Name",
        namePlaceholder: "Your name",
        emailLabel: "Email",
        emailPlaceholder: "you@example.com",
        messageLabel: "Message",
        messagePlaceholder: "Tell me about the internship, role, or project (at least 10 characters)...",
        submitBtn: "Validate & prepare draft",
        copyBtn: "Copy message draft",
        copiedBtn: "Copied to clipboard",
        openGithub: "Open GitHub",
        errNameRequired: "Please enter your name.",
        errNameShort: "Name must be at least 2 characters.",
        errEmailRequired: "Please enter your email address.",
        errEmailInvalid: "Please enter a valid email address (for example, name@example.com).",
        errMessageRequired: "Please enter a message.",
        errMessageShort: "Message must be at least 10 characters.",
        resultTitle: "Draft validated locally in your browser",
        resultNote:
          "No data was sent to any server. Copy this formatted draft below and connect via GitHub.",
        draftFrom: "From",
        draftEmail: "Email",
        draftMessage: "Message"
      },
      privacy: {
        index: "08 / PRIVACY",
        title: "Privacy & Data Notice",
        summary:
          "This website is a public, static academic portfolio with no user authentication, no backend database, no analytics scripts, and zero tracking cookies.",
        item1:
          "Omitted personal information: personal phone numbers, street addresses, national ID numbers, personal email addresses, unpublished grades/GPA, and teammates' private details are intentionally excluded.",
        item2:
          "Browser storage: localStorage is used strictly to remember your selected display language (kk, ru, or en) under a single key (\"portfolio_lang\").",
        item3:
          "Contact form handling: all form validation runs locally in your browser; nothing is transmitted to or stored on a server.",
        item4:
          "External HTTPS assets: web fonts (Google Fonts) and technology icons (Simple Icons) are loaded exclusively over HTTPS and documented in LICENSES.md."
      },
      footer: {
        copy: "Sabyrkhanov Aldair · KBTU Information Systems",
        repo: "Repository",
        top: "Back to top"
      }
    },

    ru: {
      meta: {
        title: "Сабырханов Алдаир — Информационные системы, Fullstack и ML",
        description:
          "Персональное портфолио Сабырханова Алдаира, студента 3-го курса КБТУ (Информационные системы), специализирующегося на fullstack-разработке и Data Science / Machine Learning."
      },
      a11y: {
        skip: "Перейти к основному содержанию",
        home: "Сабырханов Алдаир — На главную",
        primaryNav: "Основная навигация",
        mobileNav: "Мобильная навигация",
        langGroup: "Выбор языка",
        toggleMenu: "Открыть или закрыть меню навигации"
      },
      header: {
        brand: "Сабырханов Алдаир"
      },
      nav: {
        intro: "О себе",
        education: "Образование",
        subjects: "Дисциплины",
        activities: "Активности",
        projects: "Проекты",
        plans: "Планы",
        contact: "Контакты",
        privacy: "Приватность"
      },
      intro: {
        index: "01 / О СЕБЕ",
        name: "Сабырханов Алдаир",
        subtitle: "Информационные системы (3-й курс), КБТУ — Алматы",
        bioPrimary:
          "Работаю на стыке разработки программного обеспечения и анализа данных: создаю веб-приложения и ML-модели, которые решают практические задачи целиком — от сбора и очистки данных до бэкенда, API и пользовательского интерфейса.",
        bioSecondary:
          "Ищу стажировку, первую позицию в разработке или интересные проекты в области Machine Learning и fullstack-разработки.",
        ctaProjects: "Смотреть проекты",
        ctaGithub: "Профиль GitHub",
        ctaContact: "Связаться",
        cloudAria: "Интерактивная 3D-сфера технологий",
        cloudTitle: "3D-СФЕРА СТЕКА",
        cloudPause: "Пауза",
        cloudResume: "Запуск",
        cloudCanvasAria:
          "Интерактивная 3D-сфера иконок технологий: Python, TypeScript, JavaScript, HTML5, CSS3, FastAPI, Django, React, Angular, Tailwind CSS, Vite, pandas, NumPy, scikit-learn, Jupyter, Git, GitHub, Docker, Vitest",
        cloudHint: "Наведите курсор или потяните для вращения",
        cloudReducedMotion: "Режим снижения движения — потяните для осмотра",
        skillsHeading: "Технические навыки",
        skillsNote: "Структурированный перечень навыков, соответствующий интерактивной сфере выше.",
        skillsAria: "Технические навыки по категориям"
      },
      skills: {
        languages: "Языки",
        backend: "Бэкенд",
        frontend: "Фронтенд",
        dataml: "Data / ML",
        cv: "кросс-валидация",
        tools: "Инструменты"
      },
      education: {
        index: "02 / ОБРАЗОВАНИЕ",
        title: "Образование",
        kbtuBadge: "Университет · 3-й курс",
        kbtuCity: "Алматы",
        kbtuName: "Казахстанско-Британский технический университет (КБТУ)",
        kbtuMajor: "Специальность: Информационные системы",
        kbtuDesc:
          "Бакалавриат с упором на основы программной инженерии, системы баз данных, компьютерные сети, алгоритмы и fullstack веб-разработку.",
        schoolBadge: "Среднее образование",
        schoolCity: "Алматы",
        schoolName: "Лицей № 178, Алматы",
        schoolSub: "Предыдущее учебное заведение",
        schoolDesc:
          "Завершил обучение в лицее до поступления на программу «Информационные системы» в КБТУ."
      },
      subjects: {
        index: "03 / ДИСЦИПЛИНЫ",
        title: "Пройденные университетские дисциплины",
        count: "8 курсов",
        s1Title: "Алгоритмы и структуры данных",
        s1Detail: "C++ — базовые структуры данных, алгоритмические задачи и оценка сложности.",
        s2Title: "Объектно-ориентированное программирование",
        s2Detail: "Java — проектирование классов, инкапсуляция, наследование, полиморфизм и модульность.",
        s3Title: "Архитектура компьютеров",
        s3Detail: "Организация ЭВМ, выполнение инструкций, иерархия памяти и низкоуровневые принципы работы систем.",
        s4Title: "Компьютерные сети",
        s4Detail: "Сетевые уровни, основы TCP/IP, маршрутизация и клиент-серверное взаимодействие.",
        s5Title: "Системы баз данных",
        s5Detail: "PostgreSQL — реляционное моделирование, нормализация, SQL-запросы и проектирование схем.",
        s6Title: "Веб-разработка",
        s6Detail: "Angular, React, Django и Django REST Framework — клиентская часть и разработка REST API.",
        s7Title: "Программная инженерия",
        s7Detail: "Сбор требований, архитектура, документация, тестирование и системная поставка решений.",
        s8Title: "Основы кибербезопасности",
        s8Detail: "Базовые принципы информационной безопасности и начальный практический опыт с Metasploit, Wireshark и Sguil."
      },
      activities: {
        index: "04 / АКТИВНОСТИ",
        title: "Достижения, самообучение и хобби",
        learningHeading: "Курсы и сертификаты",
        nfactorialTitle: "nFactorial Data Science",
        nfactorialBadge: "Gold Certificate",
        nfactorialDesc:
          "Завершил интенсивную программу по Data Science (анализ данных на Python, моделирование и практические ML-пайплайны) с получением Gold Certificate.",
        googleTitle: "Google Machine Learning Crash Course",
        googleBadge: "В процессе",
        googleDesc:
          "Самостоятельно прохожу онлайн-курсы в свободное время для углубления практических знаний и интуиции в машинном обучении.",
        hobbiesHeading: "Спорт и увлечения",
        gymTitle: "Тренажёрный зал и силовые тренировки",
        gymDesc: "Регулярные силовые тренировки для дисциплины, концентрации и физической выносливости.",
        footballTitle: "Футбол с друзьями",
        footballDesc: "Командные матчи с друзьями, поддерживающие командное взаимодействие и активность.",
        swimmingTitle: "Плавание",
        swimmingDesc: "Кардио и восстановление, помогающие сохранять устойчивый ритм учёбы и разработки."
      },
      projects: {
        index: "05 / ПРОЕКТЫ",
        title: "Избранные проекты",
        moreGithub: "github.com/Sbrld",
        p1Type: "ML-платформа · Fullstack",
        p1Desc:
          "ML-платформа карьерной IT-аналитики в Казахстане: прогноз зарплат и аналитический отчёт на основе 1 176 реальных вакансий. Сравнение 5 моделей через 5-fold кросс-валидацию (Ridge, Random Forest, Extra Trees, Gradient Boosting, baseline) и NLP-извлечение навыков.",
        p1Note:
          "Прозрачность методологии: явно указана доля раскрытия зарплат ~31% в исходном датасете вакансий без домысливания скрытых вилок.",
        p2Type: "Командный проект · Fullstack",
        p2Desc:
          "Командное fullstack веб-приложение бюро находок: публикация потерянных и найденных вещей с фото, поиск и фильтрация, сценарий подачи заявок, подтверждение/отклонение владельцем, отметка возврата и JWT-аутентификация.",
        p3Type: "Веб-приложение · Unit-тесты",
        p3Desc:
          "Сервис проверки доступности и валидации бронирования кампусных аудиторий: фильтрация по вместимости и оборудованию, запрет бронирования в прошлом, длительностью свыше 120 минут и с пересечением слотов; покрыт модульными тестами.",
        p4Type: "Data Science · Эксперименты",
        p4Title: "Проекты по Data Science",
        p4Desc:
          "Практические эксперименты на реальных датасетах: кредитный скоринг, статистический анализ и проверка гипотез (t-тесты), разведочный анализ данных (EDA)."
      },
      plans: {
        index: "06 / ПЛАНЫ",
        title: "Планы на будущее",
        item1Title: "Развитие в Data Science и ML-инженерии",
        item1Desc:
          "Углублять знания в статистическом анализе, классическом ML, NLP и валидации моделей, параллельно завершая текущие курсы, включая Google Machine Learning Crash Course.",
        item2Title: "Практический опыт через стажировки и реальные проекты",
        item2Desc:
          "Присоединиться к инженерной или data-команде на стажировку либо первую позицию, чтобы создавать надёжные backend API, понятные интерфейсы и решения на основе данных."
      },
      contact: {
        index: "07 / КОНТАКТЫ",
        title: "Контакты",
        channelHeading: "Публичный канал связи",
        channelIntro:
          "Открыт к стажировкам, начальным позициям в ML/fullstack и совместным техническим проектам. Посмотреть мой код и связаться можно через GitHub.",
        omittedNote:
          "В целях конфиденциальности личный номер телефона, домашний адрес и учебные оценки намеренно не публикуются на этом сайте.",
        formHeading: "Черновик сообщения (локальная проверка)",
        formIntro:
          "Этот статический сайт проверяет поля формы локально в браузере и формирует готовый черновик для копирования, не отправляя и не сохраняя данные на сервере.",
        nameLabel: "Имя",
        namePlaceholder: "Ваше имя",
        emailLabel: "Электронная почта",
        emailPlaceholder: "you@example.com",
        messageLabel: "Сообщение",
        messagePlaceholder: "Расскажите о стажировке, вакансии или проекте (минимум 10 символов)...",
        submitBtn: "Проверить и подготовить черновик",
        copyBtn: "Скопировать черновик",
        copiedBtn: "Скопировано в буфер",
        openGithub: "Открыть GitHub",
        errNameRequired: "Пожалуйста, укажите ваше имя.",
        errNameShort: "Имя должно содержать не менее 2 символов.",
        errEmailRequired: "Пожалуйста, укажите адрес электронной почты.",
        errEmailInvalid: "Введите корректный адрес электронной почты (например, name@example.com).",
        errMessageRequired: "Пожалуйста, введите текст сообщения.",
        errMessageShort: "Сообщение должно содержать не менее 10 символов.",
        resultTitle: "Черновик проверен локально в браузере",
        resultNote:
          "Данные не отправлялись на сервер. Скопируйте подготовленный текст ниже и свяжитесь через GitHub.",
        draftFrom: "От кого",
        draftEmail: "Email",
        draftMessage: "Сообщение"
      },
      privacy: {
        index: "08 / ПРИВАТНОСТЬ",
        title: "Конфиденциальность и данные",
        summary:
          "Это публичное статическое учебное портфолио без авторизации, без серверной базы данных, без систем аналитики и без отслеживающих файлов cookie.",
        item1:
          "Непубликуемые данные: личный номер телефона, домашний адрес, ИИН, личная почта, неопубликованные оценки/GPA и личные контакты участников командных проектов намеренно исключены.",
        item2:
          "Хранилище браузера: localStorage используется исключительно для запоминания выбранного языка интерфейса (kk, ru или en) под одним ключом (\"portfolio_lang\").",
        item3:
          "Форма обратной связи: вся валидация выполняется локально в вашем браузере; введённый текст никуда не передаётся и не хранится на сервере.",
        item4:
          "Внешние HTTPS-ресурсы: шрифты (Google Fonts) и иконки технологий (Simple Icons) загружаются только по HTTPS и задокументированы в LICENSES.md."
      },
      footer: {
        copy: "Сабырханов Алдаир · КБТУ, Информационные системы",
        repo: "Репозиторий",
        top: "Наверх"
      }
    },

    kk: {
      meta: {
        title: "Сабырханов Алдаир — Ақпараттық жүйелер, Fullstack және ML",
        description:
          "ҚБТУ-дың «Ақпараттық жүйелер» мамандығының 3-курс студенті Сабырханов Алдаирдың fullstack әзірлеу және Data Science / ML бағытындағы жеке портфолиосы."
      },
      a11y: {
        skip: "Негізгі мазмұнға өту",
        home: "Сабырханов Алдаир — Басты бет",
        primaryNav: "Негізгі навигация",
        mobileNav: "Мобильді навигация",
        langGroup: "Тілді таңдау",
        toggleMenu: "Навигация мәзірін ашу немесе жабу"
      },
      header: {
        brand: "Сабырханов Алдаир"
      },
      nav: {
        intro: "Өзім туралы",
        education: "Білім",
        subjects: "Пәндер",
        activities: "Белсенділік",
        projects: "Жобалар",
        plans: "Жоспарлар",
        contact: "Байланыс",
        privacy: "Құпиялық"
      },
      intro: {
        index: "01 / ӨЗІМ ТУРАЛЫ",
        name: "Сабырханов Алдаир",
        subtitle: "Ақпараттық жүйелер (3-курс), ҚБТУ — Алматы",
        bioPrimary:
          "Мен бағдарламалық қамтамасыз етуді әзірлеу мен деректерді талдаудың тоғысында жұмыс істеймін: деректерді жинау мен тазалаудан бастап бэкенд, API және қолданушы интерфейсіне дейін нақты сұрақтарға жауап беретін веб-қосымшалар мен ML-модельдер жасаймын.",
        bioSecondary:
          "Қазіргі уақытта Machine Learning және fullstack әзірлеу бағыттары бойынша тағылымдама, алғашқы жұмыс орнын немесе қызықты практикалық жобалар іздеп жүрмін.",
        ctaProjects: "Жобаларды көру",
        ctaGithub: "GitHub профилі",
        ctaContact: "Байланысу",
        cloudAria: "Интерактивті 3D технологиялар сферасы",
        cloudTitle: "3D ТЕХНОЛОГИЯ СФЕРАСЫ",
        cloudPause: "Кідірту",
        cloudResume: "Жалғастыру",
        cloudCanvasAria:
          "Интерактивті 3D технология белгішелерінің сферасы: Python, TypeScript, JavaScript, HTML5, CSS3, FastAPI, Django, React, Angular, Tailwind CSS, Vite, pandas, NumPy, scikit-learn, Jupyter, Git, GitHub, Docker, Vitest",
        cloudHint: "Айналдыру үшін меңзерді апарыңыз немесе сүйреңіз",
        cloudReducedMotion: "Қозғалысты шектеу режимі — қарау үшін сүйреңіз",
        skillsHeading: "Техникалық дағдылар",
        skillsNote: "Жоғарыдағы интерактивті сфераға сәйкес дағдылардың құрылымдалған тізімі.",
        skillsAria: "Санаттар бойынша техникалық дағдылар"
      },
      skills: {
        languages: "Тілдер",
        backend: "Бэкенд",
        frontend: "Фронтенд",
        dataml: "Data / ML",
        cv: "кросс-валидация",
        tools: "Құралдар"
      },
      education: {
        index: "02 / БІЛІМ",
        title: "Білім",
        kbtuBadge: "Университет · 3-курс",
        kbtuCity: "Алматы",
        kbtuName: "Қазақстан-Британ техникалық университеті (ҚБТУ)",
        kbtuMajor: "Мамандық: Ақпараттық жүйелер",
        kbtuDesc:
          "Бағдарламалық инженерия негіздері, дерекқор жүйелері, компьютерлік желілер, алгоритмдер және fullstack веб-әзірлеуге бағытталған бакалавриат бағдарламасы.",
        schoolBadge: "Орта білім",
        schoolCity: "Алматы",
        schoolName: "№ 178 мамандандырылған лицей, Алматы",
        schoolSub: "Алдыңғы оқу орны",
        schoolDesc:
          "ҚБТУ-дың «Ақпараттық жүйелер» бағдарламасына түсер алдында лицейде орта білім алдым."
      },
      subjects: {
        index: "03 / ПӘНДЕР",
        title: "Аяқталған университет пәндері",
        count: "8 пән",
        s1Title: "Алгоритмдер және деректер құрылымы",
        s1Detail: "C++ — негізгі деректер құрылымдары, алгоритмдік есептер және күрделілікті талдау.",
        s2Title: "Объектіге бағытталған бағдарламалау",
        s2Detail: "Java — кластарды жобалау, инкапсуляция, мұрагерлік, полиморфизм және модульдік архитектура.",
        s3Title: "Компьютер архитектурасы",
        s3Detail: "Аппараттық ұйымдастыру, нұсқауларды орындау, жад иерархиясы және төмен деңгейлі жүйе негіздері.",
        s4Title: "Компьютерлік желілер",
        s4Detail: "Желі деңгейлері, TCP/IP негіздері, маршруттау және клиент-сервер өзара әрекеттестігі.",
        s5Title: "Дерекқор жүйелері",
        s5Detail: "PostgreSQL — реляциялық модельдеу, нормализация, SQL сұраныстары және схема жобалау.",
        s6Title: "Веб-әзірлеу",
        s6Detail: "Angular, React, Django және Django REST Framework — клиенттік интерфейс және REST API әзірлеу.",
        s7Title: "Бағдарламалық инженерия",
        s7Detail: "Талаптарды талдау, архитектура, құжаттама, тестілеу және жүйелі жеткізу үдерісі.",
        s8Title: "Киберқауіпсіздік негіздері",
        s8Detail: "Ақпараттық қауіпсіздіктің базалық қағидалары және Metasploit, Wireshark, Sguil құралдарымен бастапқы таныстық."
      },
      activities: {
        index: "04 / БЕЛСЕНДІЛІК",
        title: "Жетістіктер, оқу және қызығушылықтар",
        learningHeading: "Курстар мен сертификаттар",
        nfactorialTitle: "nFactorial Data Science",
        nfactorialBadge: "Gold Certificate",
        nfactorialDesc:
          "Python арқылы деректерді талдау, модельдеу және практикалық ML үдерістерін қамтыған қарқынды Data Science курсын Gold Certificate сертификатымен аяқтадым.",
        googleTitle: "Google Machine Learning Crash Course",
        googleBadge: "Оқылуда",
        googleDesc:
          "Бос уақытымда машиналық оқыту негіздерін тереңдету үшін осы курсты және басқа да техникалық онлайн-курстарды өз бетімше оқып жүрмін.",
        hobbiesHeading: "Спорт және хобби",
        gymTitle: "Жаттығу залы және күштік жаттығулар",
        gymDesc: "Тәртіпті, зейінді және физикалық төзімділікті дамытуға арналған тұрақты жаттығулар.",
        footballTitle: "Достармен футбол ойнау",
        footballDesc: "Командалық өзара түсіністік пен белсенділікті сақтайтын тұрақты ойындар.",
        swimmingTitle: "Жүзу",
        swimmingDesc: "Оқу мен код жазу кезіндегі тепе-теңдікті сақтауға көмектесетін кардио және қалпына келу жаттығуы."
      },
      projects: {
        index: "05 / ЖОБАЛАР",
        title: "Таңдаулы жобалар",
        moreGithub: "github.com/Sbrld",
        p1Type: "ML-платформа · Fullstack",
        p1Desc:
          "Қазақстандағы IT-мансап аналитикасына арналған ML-платформа: 1 176 нақты вакансия негізінде жалақыны болжау және мансаптық есеп дайындау. 5-fold кросс-валидация арқылы 5 модельді салыстыру (Ridge, Random Forest, Extra Trees, Gradient Boosting, baseline) және NLP көмегімен дағдыларды анықтау.",
        p1Note:
          "Әдіснама ашықтығы: бастапқы вакансиялар жиынында жалақының ~31%-ы ғана көрсетілгені ашық баяндалады.",
        p2Type: "Командалық жоба · Fullstack",
        p2Desc:
          "Жоғалған және табылған заттарға арналған командалық fullstack веб-қосымша: фотосуретпен хабарландыру жариялау, іздеу және сүзу, өтінім беру процесі, иесінің мақұлдауы/бас тартуы, қайтарылды деп белгілеу және JWT аутентификация.",
        p3Type: "Веб-қосымша · Unit-тесттер",
        p3Desc:
          "Кампус аудиторияларының бос болуын тексеру және брондау валидаторы: сыйымдылығы мен жабдығы бойынша сүзу, өткен уақытқа, 120 минуттан ұзақ мерзімге және қабаттасатын уақытқа брондауды бұғаттау; unit-тесттермен қамтылған.",
        p4Type: "Data Science · Тәжірибелер",
        p4Title: "Data Science жобалары",
        p4Desc:
          "Нақты деректер жиынындағы практикалық тәжірибелер: кредиттік скоринг, статистикалық талдау және гипотезаларды тексеру (t-тесттер), деректерді барлау талдауы (EDA)."
      },
      plans: {
        index: "06 / ЖОСПАРЛАР",
        title: "Алдағы жоспарлар",
        item1Title: "Data Science және ML-инженерияда өсу",
        item1Desc:
          "Статистикалық талдау, классикалық ML, NLP және модельдерді бағалау бойынша білімімді тереңдетіп, Google Machine Learning Crash Course сияқты курстарды аяқтау.",
        item2Title: "Тағылымдамалар мен нақты жобалар арқылы тәжірибе жинау",
        item2Desc:
          "Тағылымдама немесе алғашқы жұмыс арқылы инженерлік не деректер командасына қосылып, сенімді backend API, таза интерфейс және деректерге негізделген шешімдер жасау."
      },
      contact: {
        index: "07 / БАЙЛАНЫС",
        title: "Байланыс",
        channelHeading: "Ашық байланыс арнасы",
        channelIntro:
          "Тағылымдамаларға, ML/fullstack бағытындағы бастапқы рөлдерге және бірлескен техникалық жобаларға ашықпын. Кодымды қарап, GitHub арқылы байланыса аласыз.",
        omittedNote:
          "Құпиялық мақсатында жеке телефон нөмірі, үй мекенжайы және оқу бағалары бұл ашық сайтта әдейі жарияланбайды.",
        formHeading: "Хабарлама жобасы (браузердегі тексеріс)",
        formIntro:
          "Бұл статикалық сайт енгізілген деректерді браузерде жергілікті түрде тексереді және серверге жібермей не сақтамай-ақ көшіруге ыңғайлы мәтін дайындайды.",
        nameLabel: "Атыңыз",
        namePlaceholder: "Аты-жөніңіз",
        emailLabel: "Электрондық пошта",
        emailPlaceholder: "you@example.com",
        messageLabel: "Хабарлама",
        messagePlaceholder: "Тағылымдама, рөл немесе жоба туралы жазыңыз (кемінде 10 таңба)...",
        submitBtn: "Тексеру және жобаны дайындау",
        copyBtn: "Хабарламаны көшіру",
        copiedBtn: "Буферге көшірілді",
        openGithub: "GitHub ашу",
        errNameRequired: "Атыңызды енгізіңіз.",
        errNameShort: "Атыңыз кемінде 2 таңбадан тұруы керек.",
        errEmailRequired: "Электрондық пошта мекенжайын енгізіңіз.",
        errEmailInvalid: "Жарамды электрондық пошта енгізіңіз (мысалы, name@example.com).",
        errMessageRequired: "Хабарлама мәтінін енгізіңіз.",
        errMessageShort: "Хабарлама кемінде 10 таңбадан тұруы керек.",
        resultTitle: "Хабарлама жобасы браузерде сәтті тексерілді",
        resultNote:
          "Ешқандай дерек серверге жіберілген жоқ. Төмендегі дайын мәтінді көшіріп, GitHub арқылы хабарласыңыз.",
        draftFrom: "Жіберуші",
        draftEmail: "Email",
        draftMessage: "Хабарлама"
      },
      privacy: {
        index: "08 / ҚҰПИЯЛЫҚ",
        title: "Құпиялық және деректер туралы",
        summary:
          "Бұл сайт — авторизациясы, серверлік дерекқоры, аналитика скрипттері және бақылау cookie файлдары жоқ ашық статикалық оқу портфолиосы.",
        item1:
          "Жарияланбайтын жеке деректер: жеке телефон нөмірі, тұрғылықты мекенжай, ЖСН, жеке пошта, жарияланбаған бағалар/GPA және командалық жобалардағы әріптестердің жеке мәліметтері әдейі енгізілмеген.",
        item2:
          "Браузер жады: localStorage тек таңдалған интерфейс тілін (kk, ru немесе en) бір ғана кілтпен («portfolio_lang») сақтау үшін қолданылады.",
        item3:
          "Байланыс формасы: барлық тексеру браузер ішінде жергілікті орындалады; енгізілген мәтін серверге жіберілмейді және сақталмайды.",
        item4:
          "Сыртқы HTTPS ресурстар: қаріптер (Google Fonts) мен технология белгішелері (Simple Icons) тек HTTPS арқылы жүктеледі және LICENSES.md файлында тіркелген."
      },
      footer: {
        copy: "Сабырханов Алдаир · ҚБТУ, Ақпараттық жүйелер",
        repo: "Репозиторий",
        top: "Жоғарыға"
      }
    }
  };

  global.PORTFOLIO_I18N = TRANSLATIONS;
})(window);
