import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { useTheme } from '../theme/ThemeContext'
import Footer from '../components/Footer'
import s from './UrbanKey.module.css'

const getScreens = (lang, theme) => {
  const mode = theme === 'light' ? 'light' : 'dark'
  if (lang === 'ru') {
    return [
      [`/screens/urbankey-${mode}-ru.webp`, 'Главная'],
      ['/screens/urbankey-catalog-ru.webp', 'Каталог недвижимости'],
      ['/screens/urbankey-property-ru.webp', 'Страница жилого объекта'],
      ['/screens/urbankey-commercial-ru.webp', 'Коммерческий объект'],
      ['/screens/urbankey-company-ru.webp', 'Компания'],
      ['/screens/urbankey-services-ru.webp', 'Сервисы'],
      ['/screens/urbankey-contact-ru.webp', 'Контакты'],
    ]
  }
  if (lang === 'uz') {
    return [
      [`/screens/urbankey-${mode}-uz.webp`, 'Bosh sahifa'],
      ['/screens/urbankey-catalog-uz.webp', "Ko'chmas mulk katalogi"],
      ['/screens/urbankey-property-uz.webp', 'Turar-joy obyekti'],
      ['/screens/urbankey-commercial-uz.webp', 'Tijorat obyekti'],
      ['/screens/urbankey-company-uz.webp', 'Kompaniya'],
      ['/screens/urbankey-services-uz.webp', 'Xizmatlar'],
      ['/screens/urbankey-contact-uz.webp', 'Aloqa'],
    ]
  }
  return [
    [`/screens/urbankey-${mode}-en.webp`, 'Home'],
    ['/screens/urbankey-catalog-en.webp', 'Property catalog'],
    ['/screens/urbankey-property-en.webp', 'Residential property'],
    ['/screens/urbankey-commercial-en.webp', 'Commercial property'],
    ['/screens/urbankey-company-en.webp', 'Company'],
    ['/screens/urbankey-services-en.webp', 'Services'],
    ['/screens/urbankey-contact-en.webp', 'Contact'],
  ]
}

const stack = ['React', 'React Router', 'CSS Modules', 'Supabase', 'Framer Motion', 'Swiper', 'Leaflet', 'i18next', 'Telegram Bot']

const copyByLang = {
  ru: {
    back: '← Все проекты',
    kicker: 'Избранный проект · Real Estate Platform',
    lead: 'Платформа недвижимости',
    text: 'Полноценная платформа недвижимости для Ташкента: каталог объектов, детальные страницы, коммерческие предложения, формы заявок, мультиязычность и административная часть.',
    open: 'Открыть сайт',
    source: 'Source',
    stats: [['21+', 'доступных объектов'], ['6+', 'лет работы'], ['3', 'языка сайта'], ['100%', 'адаптивный UI']],
    about: 'О проекте',
    aboutSub: 'Что было сделано',
    blocks: [
      ['Задача', 'Создать премиальную площадку недвижимости, где пользователь быстро находит подходящий объект и получает всю ключевую информацию без перегруженного интерфейса.'],
      ['Решение', 'Собран единый продукт с каталогом, детальными страницами объектов, фильтрами, картами, контактными формами, мультиязычностью и административной частью.'],
      ['Фокус', 'UX, адаптивность, понятная структура данных, переиспользуемые React-компоненты и интеграции с backend-сервисами.'],
    ],
    featuresTitle: 'Возможности',
    featuresSub: 'Основные функции продукта',
    features: [
      ['Каталог', 'Поиск, категории, фильтры и карточки жилой и коммерческой недвижимости.'],
      ['Страницы объектов', 'Галереи, характеристики, стоимость и отдельные сценарии для разных типов недвижимости.'],
      ['Админ-панель', 'Управление объектами и данными через Supabase.'],
      ['Мультиязычность', 'Русский, английский и узбекский языки.'],
      ['Карты', 'Интеграция карты и маршрута для объектов.'],
      ['Заявки', 'Контактные формы и отправка обращений через Telegram.'],
    ],
    uiTitle: 'Интерфейс проекта',
    uiSub: 'Реальные экраны UrbanKey',
    responsive: 'Desktop + Mobile',
    ctaTitle: 'Посмотреть проект вживую',
    ctaText: 'Открой рабочую версию платформы и изучи интерфейс самостоятельно.',
    ctaButton: 'Открыть UrbanKey',
  },
  uz: {
    back: '← Barcha loyihalar',
    kicker: 'Tanlangan loyiha · Real Estate Platform',
    lead: "Ko'chmas mulk platformasi",
    text: "Toshkent uchun to'liq ko'chmas mulk platformasi: obyektlar katalogi, batafsil sahifalar, tijorat takliflari, ariza formalari, ko'p tillilik va admin-panel.",
    open: 'Saytni ochish',
    source: 'Source',
    stats: [['21+', 'mavjud obyektlar'], ['6+', 'yillik tajriba'], ['3', 'sayt tili'], ['100%', 'responsive UI']],
    about: 'Loyiha haqida',
    aboutSub: 'Nimalar qilindi',
    blocks: [
      ['Vazifa', "Foydalanuvchi kerakli obyektni tez topadigan va ortiqcha yuklamasiz barcha asosiy ma'lumotlarni oladigan premium ko'chmas mulk platformasini yaratish."],
      ['Yechim', "Katalog, batafsil obyekt sahifalari, filtrlar, xaritalar, aloqa formalari, ko'p tillilik va admin qismiga ega yagona mahsulot ishlab chiqildi."],
      ['Fokus', "UX, moslashuvchanlik, aniq ma'lumotlar tuzilmasi, qayta ishlatiladigan React-komponentlar va backend integratsiyalari."],
    ],
    featuresTitle: 'Imkoniyatlar',
    featuresSub: 'Mahsulotning asosiy funksiyalari',
    features: [
      ['Katalog', "Turar-joy va tijorat ko'chmas mulki uchun qidiruv, toifalar, filtrlar va kartochkalar."],
      ['Obyekt sahifalari', "Galereyalar, xususiyatlar, narxlar va turli mulk turlari uchun alohida ssenariylar."],
      ['Admin-panel', "Supabase orqali obyektlar va ma'lumotlarni boshqarish."],
      ["Ko'p tillilik", "Rus, ingliz va o'zbek tillarini qo'llab-quvvatlash."],
      ['Xaritalar', "Obyektlar uchun xarita va yo'nalish integratsiyasi."],
      ['Arizalar', 'Aloqa formalari va murojaatlarni Telegram orqali yuborish.'],
    ],
    uiTitle: 'Loyiha interfeysi',
    uiSub: 'UrbanKey real ekranlari',
    responsive: 'Desktop + Mobile',
    ctaTitle: "Loyihani jonli ko'rish",
    ctaText: "Platformaning ishlayotgan versiyasini oching va interfeysni o'zingiz sinab ko'ring.",
    ctaButton: 'UrbanKey ni ochish',
  },
  en: {
    back: '← All projects',
    kicker: 'Featured project · Real Estate Platform',
    lead: 'Real Estate Platform',
    text: 'A complete real-estate platform for Tashkent with property listings, detailed property pages, commercial offers, contact forms, multilingual support and an admin area.',
    open: 'Open website',
    source: 'Source',
    stats: [['21+', 'available properties'], ['6+', 'years of work'], ['3', 'site languages'], ['100%', 'responsive UI']],
    about: 'About the project',
    aboutSub: 'What was built',
    blocks: [
      ['Goal', 'Create a premium real-estate platform where users can quickly find the right property and get all key information without a cluttered interface.'],
      ['Solution', 'Built a unified product with listings, detailed property pages, filters, maps, contact forms, multilingual support and an admin area.'],
      ['Focus', 'UX, responsiveness, clear data structure, reusable React components and backend integrations.'],
    ],
    featuresTitle: 'Features',
    featuresSub: 'Core product functionality',
    features: [
      ['Listings', 'Search, categories, filters and cards for residential and commercial properties.'],
      ['Property pages', 'Galleries, specifications, pricing and dedicated flows for different property types.'],
      ['Admin panel', 'Property and data management powered by Supabase.'],
      ['Multilingual', 'Russian, English and Uzbek language support.'],
      ['Maps', 'Map and route integration for properties.'],
      ['Lead forms', 'Contact forms with Telegram submission integration.'],
    ],
    uiTitle: 'Project interface',
    uiSub: 'Real UrbanKey screens',
    responsive: 'Desktop + Mobile',
    ctaTitle: 'See the project live',
    ctaText: 'Open the working platform and explore the interface yourself.',
    ctaButton: 'Open UrbanKey',
  },
}

const UrbanKey = () => {
  const { lang } = useLanguage()
  const { theme } = useTheme()
  const screens = getScreens(lang, theme)
  const copy = copyByLang[lang] || copyByLang.en

  return (
    <>
    <main className={s.page}>
      <section className={s.hero}>
        <div className={s.heroCopy}>
          <Link to="/projects" className={s.back}>{copy.back}</Link>
          <span className={s.kicker}>{copy.kicker}</span>
          <h1>Urban<span>Key</span></h1>
          <p className={s.lead}>{copy.lead}</p>
          <p className={s.text}>{copy.text}</p>
          <div className={s.tags}>{stack.map((x) => <span key={x}>{x}</span>)}</div>
          <div className={s.actions}>
            <a href="https://urbankey.uz/" target="_blank" rel="noopener noreferrer" className={s.primary}>
              {copy.open} <ArrowUpRight size={17} />
            </a>
            <a href="https://github.com/daniilyemshanov" target="_blank" rel="noopener noreferrer" className={s.secondary}>
              {copy.source}
            </a>
          </div>
        </div>
        <div className={s.heroVisual}>
          <div className={s.desktopShot}>
            <img
              src={screens[0][0]}
              alt="UrbanKey desktop"
              width="1024"
              height="640"
              decoding="async"
              fetchPriority="high"
            />
          </div>
          <div className={s.mobileShot}>
            <img
              src={`/screens/urbankey-mobile-${lang === 'ru' || lang === 'uz' ? lang : 'en'}.webp`}
              alt="UrbanKey mobile"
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
        {copy.stats.map(([value, label]) => <div key={label}><b>{value}</b><span>{label}</span></div>)}
      </section>

      <section className={s.section}>
        <div className={s.sectionHead}><span>01</span><div><h2>{copy.about}</h2><p>{copy.aboutSub}</p></div></div>
        <div className={s.overview}>
          {copy.blocks.map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}
        </div>
      </section>

      <section className={s.section}>
        <div className={s.sectionHead}><span>02</span><div><h2>{copy.featuresTitle}</h2><p>{copy.featuresSub}</p></div></div>
        <div className={s.featureGrid}>
          {copy.features.map(([title, desc]) => <article key={title}><div className={s.icon}><Check size={17} /></div><h3>{title}</h3><p>{desc}</p></article>)}
        </div>
      </section>

      <section className={s.section}>
        <div className={s.sectionHead}><span>03</span><div><h2>{copy.uiTitle}</h2><p>{copy.uiSub}</p></div></div>
        <div className={s.gallery}>
          {screens.map(([src, label], i) => (
            <motion.figure
              key={`${src}-${label}`}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.02 }}
              transition={{ delay: (i % 2) * 0.05 }}
            >
              <div><img src={src} alt={label} width="1024" height="640" loading="lazy" decoding="async" /></div>
              <figcaption><span>0{i + 1}</span>{label}</figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      <section className={s.cta}>
        <div><span className={s.kicker}>UrbanKey</span><h2>{copy.ctaTitle}</h2><p>{copy.ctaText}</p></div>
        <a href="https://urbankey.uz/" target="_blank" rel="noopener noreferrer">
          {copy.ctaButton} <ExternalLink size={17} />
        </a>
      </section>
    </main>
    <Footer />
    </>
  )
}

export default UrbanKey
