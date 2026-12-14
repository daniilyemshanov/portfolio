import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import Footer from '../components/Footer'
import s from './ApexGym.module.css'

const screensByLang = {
  ru: [
    [
      '/screens/apex-gym-ru.webp',
      'Первый экран APEX GYM (Desktop 1440×900)',
      'Главный экран сайта фитнес-клуба APEX GYM в Ташкенте на русском языке с ключевыми метриками и кнопкой записи на пробную тренировку',
    ],
    [
      '/screens/apex-gym-rates-ru.webp',
      'Тарифы и форматы членства (/rates)',
      'Страница тарифов APEX GYM с планами Base, Performance и Elite и разовыми абонементами',
    ],
    [
      '/screens/apex-gym-coaches-ru.webp',
      'Команда тренеров клуба',
      'Секция с четырьмя тренерами APEX GYM, их специализацией и лимитом до 25 подопечных',
    ],
    [
      '/screens/apex-gym-mobile-ru.webp',
      'Мобильная версия (390×844)',
      'Адаптивный первый экран APEX GYM на мобильном экране 390×844 с переключателем языков и меню',
    ],
  ],
  uz: [
    [
      '/screens/apex-gym-uz.webp',
      'APEX GYM bosh ekrani (Desktop 1440×900)',
      "Toshkentdagi APEX GYM fitnes-klubi saytining o'zbek tilidagi asosiy ekrani — klub ko'rsatkichlari va sinov mashg'ulotiga yozilish tugmasi",
    ],
    [
      '/screens/apex-gym-rates-uz.webp',
      "Tariflar va a'zolik formatlari (/rates)",
      "Base, Performance va Elite rejalari hamda bir martalik abonementlarni taqqoslaydigan APEX GYM tariflar sahifasi",
    ],
    [
      '/screens/apex-gym-coaches-uz.webp',
      'Klub murabbiylari jamoasi',
      "APEX GYM ning to'rt nafar murabbiyi, ularning ixtisosligi va 25 mijozgacha bo'lgan limiti",
    ],
    [
      '/screens/apex-gym-mobile-uz.webp',
      'Mobil versiya (390×844)',
      "Til almashtirgich va menyuga ega 390×844 o'lchamdagi moslashuvchan APEX GYM mobil bosh ekrani",
    ],
  ],
  en: [
    [
      '/screens/apex-gym-en.webp',
      'APEX GYM Hero Screen (Desktop 1440×900)',
      'English homepage hero of APEX GYM Tashkent with navigation, trial CTA and club metrics',
    ],
    [
      '/screens/apex-gym-rates-en.webp',
      'Membership Plans & Rates (/rates)',
      'APEX GYM membership tiers comparing Base, Performance and Elite monthly plans',
    ],
    [
      '/screens/apex-gym-coaches-en.webp',
      'Coaching Team Roster',
      'Four-column coach grid highlighting each trainer specialty and 25-client cap',
    ],
    [
      '/screens/apex-gym-mobile-en.webp',
      'Mobile Viewport (390×844)',
      'Responsive mobile hero layout of APEX GYM at 390×844 with language toggle and menu trigger',
    ],
  ],
}

const stack = [
  'React',
  'Vite',
  'React Router',
  'CSS Modules',
  'i18n (RU / EN / UZ)',
]

const copyByLang = {
  ru: {
    back: '← Все проекты',
    kicker: 'Избранный проект · Fitness Club Web App',
    lead: 'Закрытый фитнес-клуб в центре Ташкента',
    text: 'Многостраничный сайт премиального фитнес-клуба: тёмная редакционная эстетика, три языка (RU / EN / UZ), детальные страницы тренировок, команда тренеров, прозрачные тарифы и форма записи на пробную тренировку.',
    open: 'Открыть сайт',
    source: 'Тарифы live',
    responsive: 'Desktop + Mobile',
    stats: [
      ['3', 'языка (RU / EN / UZ)'],
      ['7+', 'страниц и маршрутов'],
      ['3', 'тарифа членства'],
      ['100%', 'адаптивный UI'],
    ],
    about: 'О проекте',
    aboutSub: 'Что было сделано',
    blocks: [
      [
        'Задача',
        'Передать атмосферу закрытого клуба без визуального шума: чётко показать программы, тренеров и стоимость членства с первого посещения.',
      ],
      [
        'Решение',
        'Собрано React-приложение с маршрутизацией по разделам (/club, /workout/*, /coaches, /rates, /faq, /reviews), переключателем RU/EN/UZ и заявкой на пробную сессию.',
      ],
      [
        'Фокус',
        'Контрастная типографика, продуманная мобильная версия с компактным меню, оптимизированная графика и быстрый путь до целевого действия.',
      ],
    ],
    featuresTitle: 'Возможности',
    featuresSub: 'Ключевые функции сайта',
    features: [
      [
        'Мультиязычность RU / EN / UZ',
        'Мгновенное переключение всего интерфейса между русским, английским и узбекским языками прямо в шапке сайта.',
      ],
      [
        'Программы тренировок',
        'Разделы «Сила», «Кардио» и «Персональные» с фокус-блоками, структурой сессии и пошаговым онбордингом первой недели.',
      ],
      [
        'Прозрачные тарифы',
        'Карточки планов Base, Performance и Elite, а также разовые визиты, утренние, студенческие и семейные абонементы.',
      ],
      [
        'Тренеры с лимитом 25 клиентов',
        'Сетка специалистов по силовой, функциональной подготовке, нутрициологии и персональному коучингу.',
      ],
      [
        'Запись на пробную тренировку',
        'Форма заявки на странице клуба с выбором формата (абонемент, персональные, пробная тренировка) и контактами.',
      ],
      [
        'FAQ и слайдер отзывов',
        'Интерактивный аккордеон частых вопросов о заморозке и парковке, а также карусель отзывов с пагинацией.',
      ],
    ],
    uiTitle: 'Интерфейс проекта',
    uiSub: 'Реальные экраны APEX GYM',
    ctaTitle: 'Посмотреть APEX GYM вживую',
    ctaText: 'Открой рабочую версию сайта и проверь переключение языков, программы и тарифы.',
    ctaButton: 'Открыть APEX GYM',
  },
  uz: {
    back: '← Barcha loyihalar',
    kicker: 'Tanlangan loyiha · Fitness Club Web App',
    lead: 'Toshkent markazidagi yopiq fitnes-klub',
    text: "Premium fitnes-klubning ko'p sahifali sayti: tahririy qorong'i estetika, uch til (RU / EN / UZ), batafsil mashg'ulot sahifalari, murabbiylar jamoasi, shaffof tariflar va sinov mashg'ulotiga yozilish formasi.",
    open: 'Saytni ochish',
    source: 'Tariflar live',
    responsive: 'Desktop + Mobile',
    stats: [
      ['3', 'til (RU / EN / UZ)'],
      ['7+', 'sahifa va marshrutlar'],
      ['3', "a'zolik tarifi"],
      ['100%', 'responsive UI'],
    ],
    about: 'Loyiha haqida',
    aboutSub: 'Nimalar qilindi',
    blocks: [
      [
        'Vazifa',
        "Yopiq klub muhitini vizual shovqinsiz yetkazish: birinchi tashrifdayoq dasturlar, murabbiylar va a'zolik narxlarini aniq ko'rsatish.",
      ],
      [
        'Yechim',
        "Bo'limlar bo'yicha marshrutlash (/club, /workout/*, /coaches, /rates, /faq, /reviews), RU/EN/UZ almashtirgich va sinov mashg'ulotiga ariza bilan React ilovasi yig'ildi.",
      ],
      [
        'Fokus',
        "Kontrastli tipografika, ixcham menyuli qulay mobil versiya, optimallashtirilgan grafika va maqsadli harakatga tezkor yo'l.",
      ],
    ],
    featuresTitle: 'Imkoniyatlar',
    featuresSub: 'Saytning asosiy funksiyalari',
    features: [
      [
        'RU / EN / UZ lokalizatsiyasi',
        "Butun interfeysni to'g'ridan-to'g'ri sayt sarlavhasidan rus, ingliz va o'zbek tillariga tezkor almashtirish.",
      ],
      [
        "Mashg'ulot dasturlari",
        "Kuch, Kardio va Shaxsiy mashg'ulotlar bo'limlari — sessiya tuzilmasi va birinchi hafta uchun bosqichma-bosqich kirish.",
      ],
      [
        'Shaffof tariflar',
        "Base, Performance va Elite rejalari kartochkalari, shuningdek bir martalik tashriflar, ertalabki, talaba va oilaviy abonementlar.",
      ],
      [
        '25 mijoz limitli murabbiylar',
        "Kuch, funksional tayyorgarlik, nutritsiologiya va shaxsiy kouching bo'yicha mutaxassislar jamoasi.",
      ],
      [
        "Sinov mashg'ulotiga yozilish",
        "Klub sahifasida formatni tanlash (abonement, shaxsiy, sinov mashg'uloti) va kontaktlar bilan ariza formasi.",
      ],
      [
        'FAQ va sharhlar slayderi',
        "Muzlatish va avtoturargoh bo'yicha ko'p beriladigan savollar akkordeoni hamda sahifalangan mijoz sharhlari karuseli.",
      ],
    ],
    uiTitle: 'Loyiha interfeysi',
    uiSub: 'APEX GYM real ekranlari',
    ctaTitle: "APEX GYM ni jonli ko'rish",
    ctaText: "Saytning ishlayotgan versiyasini oching va til almashtirish, dasturlar hamda tariflarni tekshiring.",
    ctaButton: 'APEX GYM ni ochish',
  },
  en: {
    back: '← All projects',
    kicker: 'Featured project · Fitness Club Web App',
    lead: 'Private Fitness Club in Central Tashkent',
    text: 'Multi-page React web app for a private Tashkent fitness club featuring dark editorial visuals, 3-language support (RU / EN / UZ), dedicated workout routes, coach profiles, transparent pricing and trial booking.',
    open: 'Open website',
    source: 'Live rates',
    responsive: 'Desktop + Mobile',
    stats: [
      ['3', 'languages (RU / EN / UZ)'],
      ['7+', 'routes & subpages'],
      ['3', 'membership tiers'],
      ['100%', 'responsive UI'],
    ],
    about: 'About the project',
    aboutSub: 'What was built',
    blocks: [
      [
        'Goal',
        'Convey the feel of a private fitness club without visual clutter while making programs, coaches and membership terms clear from the first screen.',
      ],
      [
        'Solution',
        'Built a React SPA with dedicated routes (/club, /workout/*, /coaches, /rates, /faq, /reviews), live RU/EN/UZ switching and a trial booking form.',
      ],
      [
        'Focus',
        'High-contrast typography, clean mobile navigation, fast route transitions and a direct conversion path to booking a trial workout.',
      ],
    ],
    featuresTitle: 'Features',
    featuresSub: 'Core website functionality',
    features: [
      [
        'RU / EN / UZ Localization',
        'Instant client-side language switching across navigation, copy, programs and pricing directly from the header.',
      ],
      [
        'Workout Program Routes',
        'Dedicated detail pages for Strength, Cardio and Personal Training with session structure and 4-step first-week onboarding.',
      ],
      [
        'Transparent Membership Tiers',
        'Side-by-side Base, Performance and Elite plans plus single-visit, morning, student and family options.',
      ],
      [
        'Coaching Team Roster',
        'Four-column coach cards detailing each trainer specialty and a strict cap of 25 active clients per coach.',
      ],
      [
        'Trial Session Booking',
        'Lead form on /club#contact with interest selector (membership, personal training, trial session) and direct club contacts.',
      ],
      [
        'Interactive FAQ & Reviews',
        'Expandable FAQ accordion covering freeze policy and parking alongside a paginated client review slider.',
      ],
    ],
    uiTitle: 'Project interface',
    uiSub: 'Real APEX GYM screens',
    ctaTitle: 'See APEX GYM live',
    ctaText: 'Open the live site to test language switching, workout programs and membership rates.',
    ctaButton: 'Open APEX GYM',
  },
}

export default function ApexGym() {
  const { lang } = useLanguage()
  const screens = screensByLang[lang] || screensByLang.en
  const copy = copyByLang[lang] || copyByLang.en

  return (
    <>
    <main className={s.page}>
      <section className={s.hero}>
        <div className={s.heroCopy}>
          <Link to="/projects" className={s.back}>
            {copy.back}
          </Link>
          <span className={s.kicker}>{copy.kicker}</span>
          <h1>
            APEX <span>GYM</span>
          </h1>
          <p className={s.lead}>{copy.lead}</p>
          <p className={s.text}>{copy.text}</p>
          <div className={s.tags}>
            {stack.map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
          <div className={s.actions}>
            <a
              href="https://apex-gym-tashkent.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className={s.primary}
            >
              {copy.open}
              <ArrowUpRight size={17} />
            </a>
            <a
              href="https://apex-gym-tashkent.vercel.app/rates"
              target="_blank"
              rel="noopener noreferrer"
              className={s.secondary}
            >
              {copy.source}
            </a>
          </div>
        </div>
        <div className={s.heroVisual}>
          <div className={s.desktopShot}>
            <img
              src={screens[0][0]}
              alt={screens[0][2]}
              width="1024"
              height="640"
              decoding="async"
              fetchPriority="high"
            />
          </div>
          <div className={s.mobileShot}>
            <img
              src={`/screens/apex-gym-mobile-${lang === 'ru' || lang === 'uz' ? lang : 'en'}.webp`}
              alt={screens[3][2]}
              width="390"
              height="844"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className={s.mobileBadge}>{copy.responsive}</div>
        </div>
      </section>

      <section className={s.stats}>
        {copy.stats.map(([v, l]) => (
          <div key={l}>
            <b>{v}</b>
            <span>{l}</span>
          </div>
        ))}
      </section>

      <section className={s.section}>
        <div className={s.sectionHead}>
          <span>01</span>
          <div>
            <h2>{copy.about}</h2>
            <p>{copy.aboutSub}</p>
          </div>
        </div>
        <div className={s.overview}>
          {copy.blocks.map(([t, p]) => (
            <div key={t}>
              <h3>{t}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={s.section}>
        <div className={s.sectionHead}>
          <span>02</span>
          <div>
            <h2>{copy.featuresTitle}</h2>
            <p>{copy.featuresSub}</p>
          </div>
        </div>
        <div className={s.featureGrid}>
          {copy.features.map(([t, p]) => (
            <article key={t}>
              <div className={s.icon}>
                <Check size={17} />
              </div>
              <h3>{t}</h3>
              <p>{p}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={s.section}>
        <div className={s.sectionHead}>
          <span>03</span>
          <div>
            <h2>{copy.uiTitle}</h2>
            <p>{copy.uiSub}</p>
          </div>
        </div>
        <div className={s.gallery}>
          {screens.map(([src, label, alt], i) => (
            <motion.figure
              key={`${src}-${label}`}
              className={i === 3 ? s.mobileFigure : undefined}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.02 }}
              transition={{ delay: (i % 2) * 0.05 }}
            >
              <div>
                <img
                  src={src}
                  alt={alt}
                  width={i === 3 ? 390 : 1024}
                  height={i === 3 ? 844 : 640}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption>
                <span>0{i + 1}</span>
                {label}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      <section className={s.cta}>
        <div>
          <span className={s.kicker}>APEX GYM</span>
          <h2>{copy.ctaTitle}</h2>
          <p>{copy.ctaText}</p>
        </div>
        <a
          href="https://apex-gym-tashkent.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
        >
          {copy.ctaButton}
          <ExternalLink size={17} />
        </a>
      </section>
    </main>
    <Footer />
    </>
  )
}
