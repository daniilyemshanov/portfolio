export const translations = {
    en: {
        nav: {
            home: 'Home',
            projects: 'Projects',
            services: 'Services',
            about: 'About',
            contact: 'Contact',
            talk: "Let's talk",
        },
        build: {
            kicker: 'Daniil Yemshanov · Frontend & Full-Stack',
            titleLine1: 'Web products engineered',
            titleLine2: 'for real business.',
            description:
                'React, Vite, and FastAPI interfaces — fast, structured, and built to ship.',
            contactCta: 'Discuss a project',
            viewProjects: 'View projects',
            meta: [
                { label: 'Location', value: 'Tashkent, UZ' },
                { label: 'Focus', value: 'React · Vite · FastAPI' },
                { label: 'Flagship', value: 'UrbanKey (urbankey.uz)', to: '/projects/urbankey' },
            ],
        },
        stack: {
            kicker: 'Stack',
            title: 'Technologies',
            description:
                'Tools I use to build fast, reliable, good-looking products.',
            technologies: {
                React: 'React',
                JavaScript: 'JavaScript',
                'CSS Modules': 'CSS Modules',
                'React Router': 'React Router',
                Supabase: 'Supabase',
                'REST API': 'REST API',
                'Responsive UI': 'Responsive UI',
                Git: 'Git',
            },
        },
        work: {
            kicker: 'Work',
            title: 'Selected Work',
            description: "A selection of projects I've designed and developed.",
            viewProject: 'View project',
            liveSite: 'Live site',
            projects: {
                UrbanKey: {
                    type: 'REAL ESTATE PLATFORM',
                    title: 'UrbanKey',
                    description:
                        'A modern real-estate platform with property listings, search, administration and Telegram integration.',
                    alt: 'UrbanKey Tashkent real-estate platform homepage preview',
                },
                Realestatein: {
                    type: 'REAL ESTATE WEB APP',
                    title: 'Realestatein',
                    description:
                        'A modern real-estate platform with property listings, contact forms and informative pages.',
                    alt: 'Realestatein property web application homepage preview',
                },
                Savio: {
                    type: 'AI E-COMMERCE MARKETPLACE',
                    title: 'SAVIO',
                    description:
                        'A curated marketplace with a Gemini-powered AI assistant, smart product comparison and 3-language support.',
                    alt: 'SAVIO AI e-commerce marketplace homepage preview',
                },
                ApexGym: {
                    type: 'FITNESS CLUB WEB APP',
                    title: 'APEX GYM',
                    description:
                        'Private fitness club website in Tashkent with RU/EN/UZ localization, training program routes, membership tiers and trial booking.',
                    alt: 'APEX GYM Tashkent website interface — hero screen with club metrics and trial booking CTA',
                },
            },
        },
        what: {
            label: 'Services',
            title: 'What I can build',
            services: {
                landing: {
                    title: 'Landing Pages',
                    description:
                        'High-converting modern pages for products, services and brands.',
                    technologies: 'React · Responsive · SEO',
                },
                business: {
                    title: 'Business Websites',
                    description:
                        'Responsive websites designed around your company, brand and goals.',
                    technologies: 'React · UI/UX · Responsive',
                },
                webapps: {
                    title: 'Web Applications',
                    description:
                        'Interactive web applications with modern functionality and clean UX.',
                    technologies: 'React · JavaScript · Supabase',
                },
                custom: {
                    title: 'Custom Solutions',
                    description:
                        'Custom functionality, integrations and solutions built for your needs.',
                    technologies: 'React · APIs · Integrations',
                },
            },
        },
        me: {
            label: 'About',
            name: 'Daniil',
            role: 'Frontend & Full-Stack Developer',
            description:
                'I build end-to-end web products — from React and CSS Modules interfaces to FastAPI, PostgreSQL, Telegram bots and Playwright parsers. Studying Software Engineering at IT Park University (Tashkent), IT Academy Frontend graduate, English B1.',
            viewWork: 'View my work',
            contactMe: 'Contact me',
            facts: [
                {
                    num: '01',
                    title: 'Full-Stack',
                    text: 'React, Vite, JS, CSS Modules, Supabase + Python, FastAPI, PostgreSQL, aiogram.',
                },
                {
                    num: '02',
                    title: 'Commercial Prod',
                    text: 'Built and maintain UrbanKey (urbankey.uz) — RU/EN/UZ real-estate platform with Binotel Smart CRM, analytics and Telegram autoposting.',
                },
                {
                    num: '03',
                    title: '1st Place · IT League 2026',
                    text: 'Team Lead in a 2-person team — built the SAVIO marketplace MVP with an AI shopping assistant.',
                },
                {
                    num: '04',
                    title: 'Automation & Foundation',
                    text: 'Telegram bots and parsers (Python, Playwright, multi-provider LLM routing). IT Park University, IT Academy, English B1.',
                },
            ],
        },
        certificates: {
            label: 'Certificates',
            title: 'Certifications',
            description:
                'Credentials that back up the skills I bring to every project.',
            viewFull: 'View full size',
            items: {
                itAcademy: {
                    title: 'Front-end Development',
                    issuer: 'IT-Academy, powered by IT Park',
                    date: 'Grade A',
                    meta: 'Completed the front-end development course with a top grade.',
                },
                cefr: {
                    title: 'English Proficiency — CEFR B1',
                    issuer: 'Agency for Assessment of Knowledge and Competences',
                    date: 'Issued Jun 2026 · Valid until Jun 2028',
                    meta: 'Certified B1 level across listening, reading, writing and speaking.',
                },
            },
        },
        process: {
            label: 'Process',
            title: 'How I work',
            steps: {
                discovery: {
                    title: 'Discovery',
                    description:
                        'Understand the idea, audience and goals before starting the project.',
                },
                design: {
                    title: 'Design',
                    description:
                        'Create the visual direction, structure and user experience.',
                },
                development: {
                    title: 'Development',
                    description:
                        'Build the website with clean, scalable and maintainable code.',
                },
                launch: {
                    title: 'Launch',
                    description:
                        'Deploy, test and optimize the final product for real users.',
                },
            },
        },
        faq: {
            label: 'FAQ',
            titleLine1: 'Questions,',
            titleLine2: 'answered.',
            description: 'A few common questions about my work and the projects I build.',
            items: [
                { question: 'What technologies do you use?', answer: 'I mainly work with React, JavaScript, CSS, React Router, Supabase, REST APIs and responsive UI techniques.' },
                { question: 'Do you build websites from scratch?', answer: 'Yes. I can take a project from the initial idea and structure through development, responsive adaptation and deployment.' },
                { question: 'How can I contact you?', answer: 'You can contact me through Telegram, email or the contact form on this website.' },
                { question: 'Do you provide post-launch support?', answer: 'Yes. I can help with fixes, improvements, integrations and further development after launch.' },
                { question: 'Do you work with clients remotely?', answer: 'Yes. I can work remotely and communicate online throughout the project.' },
                { question: 'Can I order frontend development only?', answer: 'Yes. I can work specifically on the frontend, including responsive layouts, interactions and API integration.' },
                { question: 'Can you improve an existing website?', answer: 'Yes. I can redesign, refactor or extend an existing website and add new functionality.' },
            ],
        },
        connect: {
            label: 'Get in touch',
            titleLine1: 'Have a project in mind?',
            titleLine2: "Let's build something great.",
            description:
                'Reach out through any of the channels below or tell me about your project.',
            channels: {
                Telegram: 'Telegram',
                Email: 'Email',
                GitHub: 'GitHub',
            },
            githubSoon: 'GitHub link coming soon',
            formNumber: '01 / START A PROJECT',
            formTitleLine1: 'Tell me about',
            formTitleLine2: 'your project.',
            formDescription:
                "A few details are enough to get started. Tell me what you have in mind and I'll get back to you with the next steps.",
            available: 'Available for new projects',
            labelName: 'Your name',
            placeholderName: 'Daniil',
            labelContact: 'Telegram or email',
            placeholderContact: '@username or email',
            labelMessage: 'Tell me about the project',
            placeholderMessage: 'I need a website for...',
            submit: 'Send request',
            submitting: 'Sending...',
            successTitle: 'Request sent',
            successText:
                'Thanks! Your message has been sent. For the fastest reply, reach out directly on Telegram (@dleaRx).',
            telegramCta: 'Open Telegram (@dleaRx)',
            sendAnother: 'Send another message',
            errors: {
                name: 'Please enter your name (at least 2 characters).',
                contact: 'Please enter a Telegram handle or email.',
                message: 'Please describe your project (at least 10 characters).',
                submit: 'Could not send the form right now. Please message me directly on Telegram:',
            },
            builtWith: 'Designed & built with React',
        },
        footer: {
            role: 'Frontend Developer',
            description:
                'Designing and developing modern web experiences with clean UI and real functionality.',
            nav: {
                home: 'Home',
                projects: 'Projects',
                services: 'Services',
                about: 'About',
                contact: 'Contact',
            },
            socials: {
                Telegram: 'Telegram',
                Email: 'Email',
                GitHub: 'GitHub',
            },
            githubSoon: 'GitHub link coming soon',
        },
    },
    ru: {
        nav: {
            home: 'Главная',
            projects: 'Проекты',
            services: 'Услуги',
            about: 'Обо мне',
            contact: 'Контакты',
            talk: 'Связаться',
        },
        build: {
            kicker: 'Даниил Емшанов · Frontend & Full-Stack',
            titleLine1: 'Веб-продукты,',
            titleLine2: 'которые работают на бизнес.',
            description:
                'Интерфейсы и веб-приложения на React, Vite и FastAPI — без лишнего шума.',
            contactCta: 'Обсудить проект',
            viewProjects: 'Смотреть проекты',
            meta: [
                { label: 'Локация', value: 'Ташкент, UZ' },
                { label: 'Стек', value: 'React · Vite · FastAPI' },
                { label: 'Ключевой кейс', value: 'UrbanKey (urbankey.uz)', to: '/projects/urbankey' },
            ],
        },
        stack: {
            kicker: 'Стек',
            title: 'Технологии',
            description:
                'Инструменты, которые я использую для создания быстрых, надёжных и красивых продуктов.',
            technologies: {
                React: 'React',
                JavaScript: 'JavaScript',
                'CSS Modules': 'CSS Modules',
                'React Router': 'React Router',
                Supabase: 'Supabase',
                'REST API': 'REST API',
                'Responsive UI': 'Responsive UI',
                Git: 'Git',
            },
        },
        work: {
            kicker: 'Работы',
            title: 'Избранные проекты',
            description: 'Подборка проектов, которые я спроектировал и разработал.',
            viewProject: 'Смотреть проект',
            liveSite: 'Открыть сайт',
            projects: {
                UrbanKey: {
                    type: 'ПЛАТФОРМА НЕДВИЖИМОСТИ',
                    title: 'UrbanKey',
                    description:
                        'Современная платформа недвижимости с каталогом объектов, поиском, админ-панелью и интеграцией с Telegram.',
                    alt: 'Превью главной страницы платформы недвижимости UrbanKey',
                },
                Realestatein: {
                    type: 'ВЕБ-ПРИЛОЖЕНИЕ НЕДВИЖИМОСТИ',
                    title: 'Realestatein',
                    description:
                        'Современная платформа недвижимости с каталогом объектов, формами обратной связи и информационными страницами.',
                    alt: 'Превью главной страницы веб-приложения недвижимости Realestatein',
                },
                Savio: {
                    type: 'AI-МАРКЕТПЛЕЙС',
                    title: 'SAVIO',
                    description:
                        'Кураторский маркетплейс с AI-помощником на базе Gemini, умным сравнением товаров и поддержкой 3 языков.',
                    alt: 'Превью главной страницы AI-маркетплейса SAVIO',
                },
                ApexGym: {
                    type: 'САЙТ ФИТНЕС-КЛУБА',
                    title: 'APEX GYM',
                    description:
                        'Сайт закрытого фитнес-клуба в центре Ташкента: 3 языка (RU/EN/UZ), детальные программы тренировок, тарифы и запись на пробную сессию.',
                    alt: 'Интерфейс сайта фитнес-клуба APEX GYM в Ташкенте — первый экран со статистикой и кнопкой записи',
                },
            },
        },
        what: {
            label: 'Услуги',
            title: 'Что я могу создать',
            services: {
                landing: {
                    title: 'Лендинги',
                    description:
                        'Современные конверсионные страницы для продуктов, услуг и брендов.',
                    technologies: 'React · Адаптивность · SEO',
                },
                business: {
                    title: 'Сайты для бизнеса',
                    description:
                        'Адаптивные сайты, созданные под вашу компанию, бренд и цели.',
                    technologies: 'React · UI/UX · Адаптивность',
                },
                webapps: {
                    title: 'Веб-приложения',
                    description:
                        'Интерактивные веб-приложения с современным функционалом и чистым UX.',
                    technologies: 'React · JavaScript · Supabase',
                },
                custom: {
                    title: 'Индивидуальные решения',
                    description:
                        'Кастомный функционал, интеграции и решения под ваши задачи.',
                    technologies: 'React · API · Интеграции',
                },
            },
        },
        me: {
            label: 'Обо мне',
            name: 'Даниил',
            role: 'Frontend & Full-Stack разработчик',
            description:
                'Делаю продукты под ключ — от интерфейса на React и CSS Modules до бэкенда на FastAPI, PostgreSQL, Telegram-ботов и парсеров на Playwright. Учусь на Software Engineering в IT Park University (Ташкент), закончил Frontend в IT Academy, английский B1.',
            viewWork: 'Смотреть работы',
            contactMe: 'Написать мне',
            facts: [
                {
                    num: '01',
                    title: 'Full-Stack',
                    text: 'React, Vite, JS, CSS Modules, Supabase + Python, FastAPI, PostgreSQL, aiogram. Продукты под ключ — от UI до деплоя и автоматизаций.',
                },
                {
                    num: '02',
                    title: 'Коммерческий прод',
                    text: 'Создал и поддерживаю UrbanKey (urbankey.uz) — трёхъязычную платформу недвижимости (RU/EN/UZ) с Binotel Smart CRM, аналитикой и автопостингом в Telegram.',
                },
                {
                    num: '03',
                    title: '1 место на IT League 2026',
                    text: 'Team Lead в команде из двух человек — собрали маркетплейс-MVP SAVIO с AI-ассистентом.',
                },
                {
                    num: '04',
                    title: 'Автоматизация и база',
                    text: 'Telegram-боты и парсеры (Python, Playwright, мульти-провайдерный роутинг LLM). IT Park University (Ташкент), IT Academy, английский B1.',
                },
            ],
        },
        certificates: {
            label: 'Сертификаты',
            title: 'Сертификаты',
            description:
                'Подтверждённые навыки, на которые я опираюсь в каждом проекте.',
            viewFull: 'Смотреть полностью',
            items: {
                itAcademy: {
                    title: 'Front-end Development',
                    issuer: 'IT-Academy, powered by IT Park',
                    date: 'Оценка A',
                    meta: 'Прошёл курс по front-end разработке с высшей оценкой.',
                },
                cefr: {
                    title: 'Английский язык — CEFR B1',
                    issuer: 'Агентство по оценке знаний и компетенций',
                    date: 'Выдан в июне 2026 · Действителен до июня 2028',
                    meta: 'Подтверждён уровень B1: аудирование, чтение, письмо и говорение.',
                },
            },
        },
        process: {
            label: 'Процесс',
            title: 'Как я работаю',
            steps: {
                discovery: {
                    title: 'Изучение',
                    description:
                        'Разбираюсь в идее, аудитории и целях перед началом проекта.',
                },
                design: {
                    title: 'Дизайн',
                    description:
                        'Создаю визуальное направление, структуру и пользовательский опыт.',
                },
                development: {
                    title: 'Разработка',
                    description:
                        'Разрабатываю сайт на чистом, масштабируемом и поддерживаемом коде.',
                },
                launch: {
                    title: 'Запуск',
                    description:
                        'Публикую, тестирую и оптимизирую финальный продукт для реальных пользователей.',
                },
            },
        },
        faq: {
            label: 'FAQ',
            titleLine1: 'Ответы на',
            titleLine2: 'частые вопросы.',
            description: 'Несколько ответов на частые вопросы о моей работе и проектах.',
            items: [
                { question: 'Какие технологии вы используете?', answer: 'В основном я работаю с React, JavaScript, CSS, React Router, Supabase, REST API и адаптивной вёрсткой.' },
                { question: 'Вы делаете сайты с нуля?', answer: 'Да. Могу провести проект от идеи и структуры до разработки, адаптации под устройства и запуска.' },
                { question: 'Как связаться с вами?', answer: 'Связаться со мной можно через Telegram, email или форму обратной связи на сайте.' },
                { question: 'Поддерживаете ли вы сайт после запуска?', answer: 'Да. Могу заниматься исправлениями, улучшениями, интеграциями и дальнейшей разработкой после запуска.' },
                { question: 'Работаете ли вы с клиентами удалённо?', answer: 'Да. Работаю удалённо и поддерживаю связь онлайн на протяжении всего проекта.' },
                { question: 'Можно ли заказать только frontend?', answer: 'Да. Могу заниматься только frontend-разработкой: адаптивной вёрсткой, интерактивом и интеграцией API.' },
                { question: 'Можно ли доработать уже существующий сайт?', answer: 'Да. Могу переработать дизайн, улучшить код, добавить новый функционал или расширить существующий сайт.' },
            ],
        },
        connect: {
            label: 'Связаться',
            titleLine1: 'Есть идея проекта?',
            titleLine2: 'Давайте создадим что-то крутое.',
            description:
                'Напишите мне через любой из каналов ниже или расскажите о своём проекте.',
            channels: {
                Telegram: 'Telegram',
                Email: 'Email',
                GitHub: 'GitHub',
            },
            githubSoon: 'Ссылка на GitHub скоро появится',
            formNumber: '01 / НАЧАТЬ ПРОЕКТ',
            formTitleLine1: 'Расскажите о',
            formTitleLine2: 'своём проекте.',
            formDescription:
                'Достаточно пары деталей, чтобы начать. Напишите, что вы задумали, и я свяжусь с вами по следующим шагам.',
            available: 'Открыт для новых проектов',
            labelName: 'Ваше имя',
            placeholderName: 'Даниил',
            labelContact: 'Telegram или email',
            placeholderContact: '@username или email',
            labelMessage: 'Расскажите о проекте',
            placeholderMessage: 'Мне нужен сайт для...',
            submit: 'Отправить заявку',
            submitting: 'Отправка...',
            successTitle: 'Заявка отправлена',
            successText:
                'Спасибо! Сообщение успешно отправлено. Для самого быстрого ответа напишите напрямую в Telegram (@dleaRx).',
            telegramCta: 'Написать в Telegram (@dleaRx)',
            sendAnother: 'Отправить ещё',
            errors: {
                name: 'Введите имя (минимум 2 символа).',
                contact: 'Укажите Telegram или email для связи.',
                message: 'Опишите задачу (минимум 10 символов).',
                submit: 'Не удалось отправить форму. Напишите напрямую в Telegram:',
            },
            builtWith: 'Спроектировано и создано на React',
        },
        footer: {
            role: 'Frontend-разработчик',
            description:
                'Проектирую и разрабатываю современный веб с чистым интерфейсом и реальным функционалом.',
            nav: {
                home: 'Главная',
                projects: 'Проекты',
                services: 'Услуги',
                about: 'Обо мне',
                contact: 'Контакты',
            },
            socials: {
                Telegram: 'Telegram',
                Email: 'Email',
                GitHub: 'GitHub',
            },
            githubSoon: 'Ссылка на GitHub скоро появится',
        },
    },
    uz: {
        nav: {
            home: 'Bosh sahifa',
            projects: 'Loyihalar',
            services: 'Xizmatlar',
            about: 'Men haqimda',
            contact: 'Aloqa',
            talk: "Bog'lanish",
        },
        build: {
            kicker: 'Daniil Yemshanov · Frontend & Full-Stack',
            titleLine1: 'Biznes uchun ishlaydigan',
            titleLine2: 'veb-mahsulotlar.',
            description:
                'React, Vite va FastAPI asosidagi interfeyslar va veb-ilovalar — tez, tartibli va ortiqcha shovqinsiz.',
            contactCta: 'Loyihani muhokama qilish',
            viewProjects: "Loyihalarni ko'rish",
            meta: [
                { label: 'Joylashuv', value: 'Toshkent, UZ' },
                { label: 'Stek', value: 'React · Vite · FastAPI' },
                { label: 'Asosiy keys', value: 'UrbanKey (urbankey.uz)', to: '/projects/urbankey' },
            ],
        },
        stack: {
            kicker: 'Stek',
            title: 'Texnologiyalar',
            description:
                'Tezkor, ishonchli va sifatli mahsulotlar yaratishda foydalanadigan vositalarim.',
            technologies: {
                React: 'React',
                JavaScript: 'JavaScript',
                'CSS Modules': 'CSS Modules',
                'React Router': 'React Router',
                Supabase: 'Supabase',
                'REST API': 'REST API',
                'Responsive UI': 'Responsive UI',
                Git: 'Git',
            },
        },
        work: {
            kicker: 'Ishlar',
            title: 'Tanlangan loyihalar',
            description: 'Men loyihalagan va ishlab chiqqan loyihalar to‘plami.',
            viewProject: "Loyihani ko'rish",
            liveSite: 'Saytni ochish',
            projects: {
                UrbanKey: {
                    type: "KO'CHMAS MULK PLATFORMASI",
                    title: 'UrbanKey',
                    description:
                        "Obyektlar katalogi, qidiruv, admin-panel va Telegram integratsiyasiga ega zamonaviy ko'chmas mulk platformasi.",
                    alt: "UrbanKey Toshkent ko'chmas mulk platformasi bosh sahifasi",
                },
                Realestatein: {
                    type: "KO'CHMAS MULK VEB-ILOVASI",
                    title: 'Realestatein',
                    description:
                        "Obyektlar katalogi, qayta aloqa formalari va ma'lumot sahifalariga ega zamonaviy ko'chmas mulk platformasi.",
                    alt: "Realestatein ko'chmas mulk veb-ilovasi bosh sahifasi",
                },
                Savio: {
                    type: 'AI-MARKETPLEYS',
                    title: 'SAVIO',
                    description:
                        "Gemini bazasidagi AI-yordamchi, xususiyatlarni aqlli taqqoslash va 3 tilni qo'llab-quvvatlaydigan kuratorlik marketpleysi.",
                    alt: 'SAVIO AI-marketpleysi bosh sahifasi',
                },
                ApexGym: {
                    type: 'FITNES-KLUB SAYTI',
                    title: 'APEX GYM',
                    description:
                        "Toshkent markazidagi yopiq fitnes-klub sayti: 3 til (RU/EN/UZ), mashg'ulot dasturlari, tariflar va sinov mashg'ulotiga yozilish.",
                    alt: "Toshkentdagi APEX GYM fitnes-klubi sayti interfeysi — asosiy ekran",
                },
            },
        },
        what: {
            label: 'Xizmatlar',
            title: 'Nimalar yarata olaman',
            services: {
                landing: {
                    title: 'Lending sahifalar',
                    description:
                        'Mahsulotlar, xizmatlar va brendlar uchun yuqori konversiyali zamonaviy sahifalar.',
                    technologies: 'React · Moslashuvchanlik · SEO',
                },
                business: {
                    title: 'Biznes saytlar',
                    description:
                        'Kompaniyangiz, brendingiz va maqsadlaringizga moslab yaratilgan moslashuvchan saytlar.',
                    technologies: 'React · UI/UX · Moslashuvchanlik',
                },
                webapps: {
                    title: 'Veb-ilovalar',
                    description:
                        'Zamonaviy funksional va toza UXga ega interaktiv veb-ilovalar.',
                    technologies: 'React · JavaScript · Supabase',
                },
                custom: {
                    title: 'Individual yechimlar',
                    description:
                        'Vazifalaringizga mos maxsus funksional, integratsiyalar va yechimlar.',
                    technologies: 'React · API · Integratsiyalar',
                },
            },
        },
        me: {
            label: 'Men haqimda',
            name: 'Daniil',
            role: 'Frontend & Full-Stack dasturchi',
            description:
                "Mahsulotlarni to'liq tayyor holatda yarataman — React va CSS Modules interfeysidan tortib FastAPI, PostgreSQL, Telegram-botlar va Playwright parserlarigacha. IT Park University (Toshkent)da Software Engineering yo'nalishida o'qiyman, IT Academy Frontend bitiruvchisiman, ingliz tili B1.",
            viewWork: "Ishlarimni ko'rish",
            contactMe: 'Menga yozish',
            facts: [
                {
                    num: '01',
                    title: 'Full-Stack',
                    text: 'React, Vite, JS, CSS Modules, Supabase + Python, FastAPI, PostgreSQL, aiogram. UI dan tortib deploy va avtomatlashtirishgacha tayyor mahsulotlar.',
                },
                {
                    num: '02',
                    title: 'Tijorat prodakshen',
                    text: "UrbanKey (urbankey.uz) — Binotel Smart CRM, analitika va Telegramga avtopostingli uch tilli (RU/EN/UZ) ko'chmas mulk platformasini yaratdim va qo'llab-quvvatlayman.",
                },
                {
                    num: '03',
                    title: "IT League 2026 · 1-o'rin",
                    text: 'Ikki kishilik jamoada Team Lead — AI-yordamchiga ega SAVIO marketpleysi MVP sini yaratdik.',
                },
                {
                    num: '04',
                    title: 'Avtomatlashtirish va baza',
                    text: 'Telegram-botlar va parserlar (Python, Playwright, multi-provayder LLM routing). IT Park University, IT Academy, ingliz tili B1.',
                },
            ],
        },
        certificates: {
            label: 'Sertifikatlar',
            title: 'Sertifikatlar',
            description:
                'Har bir loyihada tayanadigan tasdiqlangan ko‘nikma va bilimlarim.',
            viewFull: "To'liq o'lchamda ko'rish",
            items: {
                itAcademy: {
                    title: 'Front-end Development',
                    issuer: 'IT-Academy, powered by IT Park',
                    date: 'Baho: A',
                    meta: "Front-end dasturlash kursini eng yuqori baho bilan tamomlagan.",
                },
                cefr: {
                    title: 'Ingliz tili — CEFR B1',
                    issuer: 'Bilim va malakalarni baholash agentligi',
                    date: 'Berilgan: 2026-yil iyun · Amal qilish muddati: 2028-yil iyun',
                    meta: "Tinglab tushunish, o'qish, yozish va gapirish bo'yicha B1 darajasi tasdiqlangan.",
                },
            },
        },
        process: {
            label: 'Jarayon',
            title: 'Qanday ishlayman',
            steps: {
                discovery: {
                    title: "O'rganish",
                    description:
                        "Loyihani boshlashdan oldin g'oya, auditoriya va maqsadlarni chuqur tahlil qilaman.",
                },
                design: {
                    title: 'Dizayn',
                    description:
                        "Vizual yo'nalish, tuzilma va qulay foydalanuvchi tajribasini yarataman.",
                },
                development: {
                    title: 'Dasturlash',
                    description:
                        "Saytni toza, kengaytiriladigan va qo'llab-quvvatlashga qulay kod bilan yozaman.",
                },
                launch: {
                    title: 'Ishga tushirish',
                    description:
                        'Yakuniy mahsulotni joylashtiraman, testdan o‘tkazaman va real foydalanuvchilar uchun optimallashtiraman.',
                },
            },
        },
        faq: {
            label: 'FAQ',
            titleLine1: 'Ko‘p beriladigan',
            titleLine2: 'savollarga javoblar.',
            description: 'Ish jarayoni va yaratadigan loyihalarim haqida asosiy savollar.',
            items: [
                { question: 'Qaysi texnologiyalardan foydalanasiz?', answer: 'Asosan React, JavaScript, CSS, React Router, Supabase, REST API va moslashuvchan interfeys texnologiyalari bilan ishlayman.' },
                { question: 'Saytlarni noldan yaratasizmi?', answer: "Ha. Loyihani boshlang'ich g'oya va tuzilmadan tortib dasturlash, qurilmalarga moslashtirish va ishga tushirishgacha olib boraman." },
                { question: "Siz bilan qanday bog'lanish mumkin?", answer: "Telegram, email yoki saytdagi aloqa formasi orqali bog'lanishingiz mumkin." },
                { question: "Ishga tushirilgandan keyin qo'llab-quvvatlaysizmi?", answer: "Ha. Ishga tushirilgandan so'ng tuzatishlar, yaxshilashlar, integratsiyalar va keyingi rivojlantirishda yordam beraman." },
                { question: 'Mijozlar bilan masofaviy ishlaysizmi?', answer: "Ha. Masofadan ishlayman va loyiha davomida onlayn aloqada bo'laman." },
                { question: 'Faqat frontend qismini buyurtma qilish mumkinmi?', answer: "Ha. Faqat frontend — moslashuvchan sahifalash, interaktivlik va API integratsiyasi bo'yicha ham ishlay olaman." },
                { question: 'Mavjud saytni yaxshilash mumkinmi?', answer: "Ha. Mavjud sayt dizaynini yangilash, kodini tartibga solish va yangi funksiyalar qo'shishim mumkin." },
            ],
        },
        connect: {
            label: 'Aloqa',
            titleLine1: "Loyiha g'oyangiz bormi?",
            titleLine2: 'Keling, kuchli mahsulot yaratamiz.',
            description:
                "Quyidagi kanallardan biri orqali yozing yoki loyihangiz haqida so'zlab bering.",
            channels: {
                Telegram: 'Telegram',
                Email: 'Email',
                GitHub: 'GitHub',
            },
            githubSoon: "GitHub havolasi tez orada qo'shiladi",
            formNumber: '01 / LOYIHA BOSHLASH',
            formTitleLine1: 'Loyihangiz haqida',
            formTitleLine2: 'yozing.',
            formDescription:
                "Boshlash uchun bir nechta tafsilot kifoya. Nima rejalashtirganingizni yozing — keyingi qadamlar bo'yicha aloqaga chiqaman.",
            available: 'Yangi loyihalar uchun ochiqman',
            labelName: 'Ismingiz',
            placeholderName: 'Daniil',
            labelContact: 'Telegram yoki email',
            placeholderContact: '@username yoki email',
            labelMessage: 'Loyiha haqida yozing',
            placeholderMessage: 'Menga ... uchun sayt kerak',
            submit: "So'rov yuborish",
            submitting: 'Yuborilmoqda...',
            successTitle: "So'rov yuborildi",
            successText:
                "Rahmat! Xabaringiz muvaffaqiyatli yuborildi. Eng tezkor javob uchun to'g'ridan-to'g'ri Telegram (@dleaRx) orqali yozing.",
            telegramCta: 'Telegramga yozish (@dleaRx)',
            sendAnother: 'Yana xabar yuborish',
            errors: {
                name: 'Ismingizni kiriting (kamida 2 ta belgi).',
                contact: "Bog'lanish uchun Telegram yoki email kiriting.",
                message: 'Vazifani qisqacha tasvirlang (kamida 10 ta belgi).',
                submit: "Formani yuborib bo'lmadi. To'g'ridan-to'g'ri Telegramga yozing:",
            },
            builtWith: 'React asosida loyihalangan va yaratilgan',
        },
        footer: {
            role: 'Frontend dasturchi',
            description:
                'Toza interfeys va real funksionalga ega zamonaviy veb-mahsulotlarni loyihalayman va yarataman.',
            nav: {
                home: 'Bosh sahifa',
                projects: 'Loyihalar',
                services: 'Xizmatlar',
                about: 'Men haqimda',
                contact: 'Aloqa',
            },
            socials: {
                Telegram: 'Telegram',
                Email: 'Email',
                GitHub: 'GitHub',
            },
            githubSoon: "GitHub havolasi tez orada qo'shiladi",
        },
    },
}
