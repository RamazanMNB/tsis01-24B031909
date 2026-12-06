
export type Language = 'kk' | 'ru' | 'en';

export const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      education: 'Education',
      skills: 'Skills',
      learning: 'Learning Portfolio',
      projects: 'Projects',
      activities: 'Activities',
      plans: 'Plans',
      contact: 'Contact',
    
    },
    hero: {
      greeting: "Hello, I'm",
      name: 'Ramazan Myngbay',
      role: 'Information Systems Student',
      description:
        'I am a third-year student at KBTU interested in software development and modern technologies.',
      button: 'Explore my portfolio',
    },
    about: {
        title: 'Getting to Know Me',
        subtitle: 'A little about my journey',
        text: 'My name is Ramazan Myngbay, and I am a third-year Information Systems student at KBTU (2024–2028). I am interested in how technology transforms ideas into practical solutions. I am currently developing my knowledge of programming, web technologies, databases, and machine learning.',
        focus: 'What I am exploring',
        topics: [
            'Software Development',
            'Web Technologies',
            'Database Systems',
            'Machine Learning',
        ],
    },
    education: {
        title: 'Education',
        subtitle: 'My academic background',
        university: 'Kazakh-British Technical University',
        degree: "Bachelor's Degree in Information Systems",
        period: '2024 — 2028',
        status: 'Currently studying',
        description: 'Building a foundation in information systems and developing technical knowledge through university coursework.',
        schoolPeriod: '2013 — 2024',
        schoolStatus: 'Completed',
        school: 'Gymnasium No. 38',
        schoolDegree: 'Secondary Education',
        schoolDescription: 'Completed secondary education.',
    },
    skills: {
      title: 'Technical Skills',
      subtitle: 'Technologies I work with',
      programming: 'Programming Languages',
      frontend: 'Frontend Development',
      backend: 'Backend Development',
      data: 'Data & Analytics',
      other: 'Tools & Technologies',
    },

    learning: {
      title: 'Learning Portfolio',
      subtitle: 'Knowledge gained through university studies',
      groups: [
        {
          name: 'Software Development',
          subjects: [
            'Programming Principles I & II',
            'Algorithms and Data Structures',
            'Object-Oriented Programming and Design',
            'Web Development',
            'Databases',
            'Software Development Tools',
          ],
        },
        {
          name: 'Artificial Intelligence & Data',
          subjects: [
            'Artificial Intelligence: Fundamentals and Applications',
            'Introduction to Machine Learning',
            'Statistics',
          ],
        },
        {
          name: 'IT Systems & Infrastructure',
          subjects: [
            'Computer Systems Architecture',
            'IT Infrastructure and Computer Networks',
            'Applied Cryptography',
            'Cybersecurity Fundamentals',
            'Fundamentals of Information Systems',
          ],
        },
      ],
      current: 'Currently studying',
    },

    projects: {
      title: 'Selected Projects',
      subtitle: 'Things I have explored and worked on',
      items: [
        {
          name: 'Python Programming',
          description: 'Coursework focused on programming fundamentals, problem-solving and writing clean code.',
          tag: 'Python',
        },
        {
          name: 'Web Development',
          description: 'Learning to build responsive user interfaces using HTML, CSS and Angular.',
          tag: 'Frontend',
        },
        {
          name: 'Machine Learning',
          description: 'Exploring data analysis and basic machine learning concepts through coursework.',
          tag: 'Machine Learning',
        },
      ],
    },
    activities: {
      title: 'Activities & Interests',
      subtitle: 'What motivates me to grow',
      items: [
        {
          name: 'Learning Technologies',
          description: 'Exploring new tools, frameworks and technologies in software development.',
          tag: 'Technology',
        },
        {
          name: 'Problem Solving',
          description: 'Improving logical thinking through programming tasks and technical challenges.',
          tag: 'Development',
        },
        {
          name: 'Continuous Learning',
          description: 'Building knowledge and developing new skills through coursework and practice.',
          tag: 'Growth',
        },
      ],
    },
    plans: {
      title: 'Future Goals',
      subtitle: 'What I want to achieve next',
      items: [
        {
          name: 'Improve Technical Skills',
          description: 'Deepen my knowledge of programming, software development and modern technologies.',
          tag: '01 / LEARN',
        },
        {
          name: 'Build Real Projects',
          description: 'Apply theoretical knowledge by creating practical applications and useful solutions.',
          tag: '02 / CREATE',
        },
        {
          name: 'Start My IT Career',
          description: 'Gain practical experience through internships and collaborate with development teams.',
          tag: '03 / GROW',
        },
      ],
    },
    contact: {
      title: 'Contact',
      text: 'Feel free to explore my work and connect with me.',
      github: 'GitHub Profile',
    },
    footer: {
      rights: 'All rights reserved.',
      privacyTitle: 'Privacy Statement',
      privacyText:
        'This portfolio shares only selected academic, professional and personal interests. It does not collect visitor personal data or use authentication or a database. Private information such as student ID, grades, phone number and home address is not published.',
    },
  },

  ru: {
    nav: {
      home: 'Главная',
      about: 'Обо мне',
      education: 'Образование',
      skills: 'Навыки',
      learning: 'Учебный профиль',
      projects: 'Проекты',
      activities: 'Интересы',
      plans: 'Планы',
      contact: 'Контакты',
    },
    hero: {
      greeting: 'Привет, меня зовут',
      name: 'Рамазан Мынбай',
      role: 'Студент информационных систем',
      description:
        'Я студент третьего курса КБТУ, интересуюсь разработкой программного обеспечения и современными технологиями.',
      button: 'Посмотреть портфолио',
    },
    about: {
        title: 'Давайте познакомимся',
        subtitle: 'Немного о моём пути',
        text: 'Меня зовут Рамазан Мынбай. Я студент третьего курса КБТУ по направлению «Информационные системы» (2024–2028). Мне интересно, как технологии превращают идеи в практические решения. Сейчас я развиваю знания в программировании, веб-технологиях, базах данных и машинном обучении.',
        focus: 'Что я изучаю',
        topics: [
            'Разработка ПО',
            'Веб-технологии',
            'Базы данных',
            'Машинное обучение',
        ],
    },
    education: {
        title: 'Образование',
        subtitle: 'Мой академический путь',
        university: 'Казахстанско-Британский технический университет',
        degree: 'Бакалавриат — Информационные системы',
        period: '2024 — 2028',
        status: 'Обучаюсь в настоящее время',
        description: 'Получаю фундаментальные знания в области информационных систем и развиваю технические навыки в рамках университетских дисциплин.',
        schoolPeriod: '2013 — 2024',
        schoolStatus: 'Окончено',
        school: 'Гимназия №38',
        schoolDegree: 'Среднее образование',
        schoolDescription: 'Получено общее среднее образование.',
    },
    skills: {
      title: 'Технические навыки',
      subtitle: 'Технологии, которые я изучаю',
      programming: 'Языки программирования',
      frontend: 'Frontend-разработка',
      backend: 'Backend-разработка',
      data: 'Данные и аналитика',
      other: 'Инструменты и технологии',
    },

    learning: {
      title: 'Учебный профиль',
      subtitle: 'Знания, полученные в университете',
      groups: [
        {
          name: 'Разработка программного обеспечения',
          subjects: [
            'Принципы программирования I и II',
            'Алгоритмы и структуры данных',
            'Объектно-ориентированное программирование и дизайн',
            'Веб-разработка',
            'Базы данных',
            'Инструментальные средства разработки ПО',
          ],
        },
        {
          name: 'Искусственный интеллект и данные',
          subjects: [
            'Искусственный интеллект: основы и применение',
            'Введение в машинное обучение',
            'Статистика',
          ],
        },
        {
          name: 'ИТ-системы и инфраструктура',
          subjects: [
            'Архитектура компьютерных систем',
            'ИТ-инфраструктура и компьютерные сети',
            'Прикладная криптография',
            'Основы кибербезопасности',
            'Основы информационных систем',
          ],
        },
      ],
      current: 'Изучаю сейчас',
    },

    projects: {
      title: 'Мои учебные работы',
      subtitle: 'Направления, которые я изучаю',
      items: [
        {
          name: 'Программирование на Python',
          description: 'Изучение основ программирования, решения задач и написания понятного кода.',
          tag: 'Python',
        },
        {
          name: 'Веб-разработка',
          description: 'Изучение создания адаптивных интерфейсов с помощью HTML, CSS и Angular.',
          tag: 'Frontend',
        },
        {
          name: 'Машинное обучение',
          description: 'Изучение анализа данных и основ машинного обучения в рамках учебных заданий.',
          tag: 'Machine Learning',
        },
      ],
    },
    activities: {
      title: 'Интересы и развитие',
      subtitle: 'Что мотивирует меня развиваться',
      items: [
        {
          name: 'Изучение технологий',
          description: 'Изучение новых инструментов, фреймворков и технологий в разработке ПО.',
          tag: 'Технологии',
        },
        {
          name: 'Решение задач',
          description: 'Развитие логического мышления через программирование и технические задачи.',
          tag: 'Разработка',
        },
        {
          name: 'Постоянное обучение',
          description: 'Получение новых знаний и развитие навыков через учебные задания и практику.',
          tag: 'Развитие',
        },
      ],
    },
    plans: {
      title: 'Мои будущие цели',
      subtitle: 'Чего я хочу достичь',
      items: [
        {
          name: 'Развивать технические навыки',
          description: 'Углублять знания программирования, разработки ПО и современных технологий.',
          tag: '01 / ОБУЧЕНИЕ',
        },
        {
          name: 'Создавать реальные проекты',
          description: 'Применять теоретические знания, создавая практические приложения и полезные решения.',
          tag: '02 / СОЗДАНИЕ',
        },
        {
          name: 'Начать карьеру в IT',
          description: 'Получить практический опыт через стажировки и сотрудничество с командами разработчиков.',
          tag: '03 / РАЗВИТИЕ',
        },
      ],
    },
    contact: {
      title: 'Контакты',
      text: 'Посмотрите мои работы и свяжитесь со мной.',
      github: 'Профиль GitHub',
    },
    footer: {
      rights: 'Все права защищены.',
      privacyTitle: 'Конфиденциальность',
      privacyText:
        'Этот сайт-портфолио содержит только выбранную академическую и профессиональную информацию, а также личные интересы. Сайт не собирает персональные данные посетителей и не использует авторизацию или базу данных. Студенческий ID, оценки, номер телефона и домашний адрес не публикуются.',
    },
  },

  kk: {
    nav: {
      home: 'Басты бет',
      about: 'Мен туралы',
      education: 'Білім',
      skills: 'Дағдылар',
      learning: 'Оқу портфолиосы',
      projects: 'Жобалар',
      activities: 'Қызығушылықтар',
      plans: 'Жоспарлар',
      contact: 'Байланыс',
    },
    hero: {
      greeting: 'Сәлем, менің атым',
      name: 'Рамазан Мыңбай',
      role: 'Ақпараттық жүйелер студенті',
      description:
        'Мен ҚБТУ-дың үшінші курс студентімін. Бағдарламалық жасақтама әзірлеуге және заманауи технологияларға қызығамын.',
      button: 'Портфолионы көру',
    },
    about: {
        title: 'Мен туралы',
        subtitle: 'Менің даму жолым',
        text: 'Менің атым — Рамазан Мыңбай. Мен ҚБТУ-дың «Ақпараттық жүйелер» мамандығы бойынша үшінші курс студентімін (2024–2028). Технологиялардың идеяларды практикалық шешімдерге қалай айналдыратыны маған қызық. Қазіргі уақытта бағдарламалау, веб-технологиялар, деректер базасы және машиналық оқыту бойынша білімімді дамытып жүрмін.',
        focus: 'Қазіргі уақытта зерттеп жүрген бағыттарым',
        topics: [
            'Бағдарламалық жасақтама',
            'Веб-технологиялар',
            'Деректер базасы',
            'Машиналық оқыту',
        ],
    },
    education: {
        title: 'Білім',
        subtitle: 'Менің академиялық жолым',
        university: 'Қазақстан-Британ техникалық университеті',
        degree: 'Ақпараттық жүйелер мамандығы бойынша бакалавриат',
        period: '2024 — 2028',
        status: 'Қазіргі уақытта оқып жүрмін',
        description: 'Ақпараттық жүйелер саласында негізгі білім алып, университеттегі оқу пәндері арқылы техникалық дағдыларымды дамытып жүрмін.',
        schoolPeriod: '2013 — 2024',
        schoolStatus: 'Аяқталды',
        school: '№38 гимназия',
        schoolDegree: 'Орта білім',
        schoolDescription: 'Жалпы орта білім алдым.',
    },
    skills: {
      title: 'Техникалық дағдылар',
      subtitle: 'Мен меңгеріп жүрген технологиялар',
      programming: 'Бағдарламалау тілдері',
      frontend: 'Frontend әзірлеу',
      backend: 'Backend әзірлеу',
      data: 'Деректер және аналитика',
      other: 'Құралдар мен технологиялар',
    },
    
    learning: {
      title: 'Оқу портфолиосы',
      subtitle: 'Университетте алған білімім',
      groups: [
        {
          name: 'Бағдарламалық жасақтама әзірлеу',
          subjects: [
            'Бағдарламалау принциптері I және II',
            'Алгоритмдер және деректер құрылымдары',
            'Объектіге бағытталған бағдарламалау және дизайн',
            'Веб-әзірлеу',
            'Деректер базасы',
            'Бағдарламалық жасақтаманы әзірлеу құралдары',
          ],
        },
        {
          name: 'Жасанды интеллект және деректер',
          subjects: [
            'Жасанды интеллект: негіздері және қолданылуы',
            'Машиналық оқытуға кіріспе',
            'Статистика',
          ],
        },
        {
          name: 'IT жүйелері және инфрақұрылым',
          subjects: [
            'Компьютерлік жүйелер архитектурасы',
            'IT инфрақұрылымы және компьютерлік желілер',
            'Қолданбалы криптография',
            'Киберқауіпсіздік негіздері',
            'Ақпараттық жүйелер негіздері',
          ],
        },
      ],
      current: 'Қазір оқып жүрмін',
    },

    projects: {
      title: 'Оқу жұмыстарым',
      subtitle: 'Мен зерттеп жүрген бағыттар',
      items: [
        {
          name: 'Python бағдарламалау',
          description: 'Бағдарламалау негіздерін, есептерді шешуді және түсінікті код жазуды үйрену.',
          tag: 'Python',
        },
        {
          name: 'Веб-әзірлеу',
          description: 'HTML, CSS және Angular арқылы бейімделетін интерфейстер жасауды үйрену.',
          tag: 'Frontend',
        },
        {
          name: 'Машиналық оқыту',
          description: 'Оқу тапсырмалары арқылы деректерді талдау мен машиналық оқыту негіздерін зерттеу.',
          tag: 'Machine Learning',
        },
      ],
    },
    activities: {
      title: 'Қызығушылықтар мен даму',
      subtitle: 'Мені алға жетелейтін бағыттар',
      items: [
        {
          name: 'Технологияларды зерттеу',
          description: 'Бағдарламалық жасақтамадағы жаңа құралдарды, фреймворктерді және технологияларды зерттеу.',
          tag: 'Технология',
        },
        {
          name: 'Мәселелерді шешу',
          description: 'Бағдарламалау тапсырмалары мен техникалық есептер арқылы логикалық ойлауды дамыту.',
          tag: 'Әзірлеу',
        },
        {
          name: 'Үздіксіз оқу',
          description: 'Оқу тапсырмалары мен тәжірибе арқылы жаңа білім алып, дағдыларды дамыту.',
          tag: 'Даму',
        },
      ],
    },
    plans: {
      title: 'Болашақ мақсаттарым',
      subtitle: 'Алдағы уақытта қол жеткізгім келетін мақсаттар',
      items: [
        {
          name: 'Техникалық дағдыларды дамыту',
          description: 'Бағдарламалау, бағдарламалық жасақтама және заманауи технологиялар бойынша білімді тереңдету.',
          tag: '01 / ҮЙРЕНУ',
        },
        {
          name: 'Нақты жобалар жасау',
          description: 'Теориялық білімді практикалық қосымшалар мен пайдалы шешімдер жасау арқылы қолдану.',
          tag: '02 / ЖАСАУ',
        },
        {
          name: 'IT мансабын бастау',
          description: 'Тағылымдамалар арқылы тәжірибе жинап, әзірлеушілер тобымен жұмыс істеу.',
          tag: '03 / ДАМУ',
        },
      ],
    },
    contact: {
      title: 'Байланыс',
      text: 'Жұмыстарымды қарап, менімен байланыса аласыз.',
      github: 'GitHub профилі',
    },
    footer: {
      rights: 'Барлық құқықтар қорғалған.',
      privacyTitle: 'Құпиялылық туралы мәлімдеме',
      privacyText:
        'Бұл портфолио тек таңдалған академиялық, кәсіби ақпарат пен жеке қызығушылықтарды көрсетеді. Сайт келушілердің жеке деректерін жинамайды және авторизацияны немесе дерекқорды пайдаланбайды. Студенттік ID, бағалар, телефон нөмірі және үй мекенжайы жарияланбайды.',
    },
  },
};
