import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { useTheme } from '../theme/ThemeContext'
import Footer from '../components/Footer'
import s from './Realestatein.module.css'

const getScreens = (lang, theme) => {
  const mode = theme === 'light' ? 'light' : 'dark'
  if (lang === 'ru') {
    return [
      [`/screens/realestatein-${mode}-ru.webp`, 'Главная'],
      ['/screens/realestatein-catalog-ru.webp', 'Каталог недвижимости'],
      ['/screens/realestatein-property-ru.webp', 'Детали объекта'],
      ['/screens/realestatein-services-ru.webp', 'Услуги'],
      ['/screens/realestatein-contact-ru.webp', 'Контакты'],
    ]
  }
  if (lang === 'uz') {
    return [
      [`/screens/realestatein-${mode}-uz.webp`, 'Bosh sahifa'],
      ['/screens/realestatein-catalog-uz.webp', 'Obyektlar katalogi'],
      ['/screens/realestatein-property-uz.webp', 'Obyekt tafsilotlari'],
      ['/screens/realestatein-services-uz.webp', 'Xizmatlar'],
      ['/screens/realestatein-contact-uz.webp', 'Aloqa'],
    ]
  }
  return [
    [`/screens/realestatein-${mode}-en.webp`, 'Homepage'],
    ['/screens/realestatein-catalog-en.webp', 'Property catalog'],
    ['/screens/realestatein-property-en.webp', 'Property details'],
    ['/screens/realestatein-services-en.webp', 'Services'],
    ['/screens/realestatein-contact-en.webp', 'Contact'],
  ]
}

const stack = ['React 19', 'Vite 8', 'React Router 7', 'Supabase', 'React Hook Form', 'Sass', 'Leaflet', 'Swiper', 'Framer Motion', 'AOS', 'i18next']

const copyByLang = {
  ru: {
    back: '← Все проекты',
    kicker: 'Избранный проект · Real Estate Web App',
    lead: 'Платформа недвижимости',
    text: 'Полноценный многостраничный сайт недвижимости с каталогом объектов, детальными страницами, услугами, мультиязычностью, картами и формами заявок.',
    open: 'Открыть сайт',
    source: 'Source',
    stats: [['3', 'языка'], ['React 19', 'frontend'], ['Supabase', 'backend'], ['100%', 'responsive UI']],
    about: 'О проекте',
    aboutSub: 'Что было сделано',
    blocks: [
      ['Задача', 'Создать современный сайт недвижимости с понятной навигацией и быстрым доступом к объектам.'],
      ['Решение', 'Собран единый продукт с каталогом, страницами объектов, услугами, картами и контактными сценариями.'],
      ['Фокус', 'Адаптивность, мультиязычность, чистая структура интерфейса и реальные интеграции.'],
    ],
    featuresTitle: 'Возможности',
    featuresSub: 'Основные функции продукта',
    features: [
      ['Каталог', 'Карточки объектов с ценой, характеристиками и переходом к деталям.'],
      ['Детали объектов', 'Фотографии, параметры, удобства и информация об объекте.'],
      ['Мультиязычность', 'Русский, английский и узбекский языки.'],
      ['Карты', 'Интерактивные карты и маршруты для объектов.'],
      ['Формы', 'Адаптивные формы для заявок и связи с клиентом.'],
      ['Адаптивность', 'Интерфейс подготовлен для desktop и mobile.'],
    ],
    uiTitle: 'Интерфейс проекта',
    uiSub: 'Реальные экраны Realestatein',
    ctaTitle: 'Посмотреть Realestatein вживую',
    ctaText: 'Открой рабочую версию сайта и изучи интерфейс.',
    ctaButton: 'Открыть Realestatein',
  },
  uz: {
    back: '← Barcha loyihalar',
    kicker: "Tanlangan loyiha · Real Estate Web App",
    lead: "Ko'chmas mulk platformasi",
    text: "Obyektlar katalogi, batafsil sahifalar, xizmatlar, ko'p tillilik, xaritalar va ariza formalariga ega to'liq ko'p sahifali ko'chmas mulk sayti.",
    open: 'Saytni ochish',
    source: 'Source',
    stats: [['3', 'til'], ['React 19', 'frontend'], ['Supabase', 'backend'], ['100%', 'responsive UI']],
    about: 'Loyiha haqida',
    aboutSub: 'Nimalar qilindi',
    blocks: [
      ['Vazifa', "Tushunarli navigatsiya va obyektlarga tezkor kirish imkonini beruvchi zamonaviy ko'chmas mulk saytini yaratish."],
      ['Yechim', "Katalog, obyekt sahifalari, xizmatlar, xaritalar va aloqa ssenariylariga ega yagona mahsulot yig'ildi."],
      ['Fokus', "Moslashuvchanlik, ko'p tillilik, toza interfeys tuzilmasi va real integratsiyalar."],
    ],
    featuresTitle: 'Imkoniyatlar',
    featuresSub: 'Mahsulotning asosiy funksiyalari',
    features: [
      ['Katalog', "Narxi, xususiyatlari va batafsil sahifaga o'tish imkoniga ega obyekt kartochkalari."],
      ['Obyekt tafsilotlari', "Suratlar, parametrlar, qulayliklar va obyekt haqida to'liq ma'lumot."],
      ["Ko'p tillilik", "O'zbek, rus va ingliz tillarini qo'llab-quvvatlash."],
      ['Xaritalar', "Obyektlar joylashuvi uchun interaktiv xaritalar va yo'nalishlar."],
      ['Formalar', "Mijozlardan keladigan arizalar va aloqa uchun moslashuvchan formalar."],
      ['Moslashuvchanlik', 'Interfeys desktop va mobile ekranlar uchun tayyorlangan.'],
    ],
    uiTitle: 'Loyiha interfeysi',
    uiSub: 'Realestatein real ekranlari',
    ctaTitle: "Realestatein ni jonli ko'rish",
    ctaText: "Saytning ishlayotgan versiyasini oching va interfeysni o'rganing.",
    ctaButton: 'Realestatein ni ochish',
  },
  en: {
    back: '← All projects',
    kicker: 'Featured project · Real Estate Web App',
    lead: 'Real Estate Platform',
    text: 'A complete multi-page real-estate website with property listings, detailed pages, services, multilingual support, maps and lead forms.',
    open: 'Open website',
    source: 'Source',
    stats: [['3', 'languages'], ['React 19', 'frontend'], ['Supabase', 'backend'], ['100%', 'responsive UI']],
    about: 'About the project',
    aboutSub: 'What was built',
    blocks: [
      ['Goal', 'Create a modern property website with clear navigation and fast access to relevant listings.'],
      ['Solution', 'Built a unified product with listings, property pages, services, maps and contact flows.'],
      ['Focus', 'Responsiveness, multilingual UI, clean structure and real integrations.'],
    ],
    featuresTitle: 'Features',
    featuresSub: 'Core product functionality',
    features: [
      ['Property catalog', 'Listings with pricing, specifications and clear paths into details.'],
      ['Property details', 'Photos, specifications, amenities and property information.'],
      ['Multilingual UI', 'English, Russian and Uzbek support.'],
      ['Maps', 'Interactive maps and routing for property locations.'],
      ['Contact forms', 'Responsive forms for incoming property requests.'],
      ['Responsive UI', 'Desktop and mobile-ready interface.'],
    ],
    uiTitle: 'Project interface',
    uiSub: 'Real Realestatein screens only',
    ctaTitle: 'See Realestatein live',
    ctaText: 'Open the working website and explore the interface.',
    ctaButton: 'Open Realestatein',
  },
}

export default function Realestatein() {
  const { lang } = useLanguage()
  const { theme } = useTheme()
  const copy = copyByLang[lang] || copyByLang.en
  const list = getScreens(lang, theme)

  return (
    <>
    <main className={s.page}>
      <section className={s.hero}>
        <div className={s.heroCopy}>
          <Link to="/projects" className={s.back}>{copy.back}</Link>
          <span className={s.kicker}>{copy.kicker}</span>
          <h1>Real<span>estatein</span></h1>
          <p className={s.lead}>{copy.lead}</p>
          <p className={s.text}>{copy.text}</p>
          <div className={s.tags}>{stack.map((x) => <span key={x}>{x}</span>)}</div>
          <div className={s.actions}>
            <a href="https://realestatein.vercel.app/" target="_blank" rel="noopener noreferrer" className={s.primary}>
              {copy.open}<ArrowUpRight size={17} />
            </a>
            <a href="https://github.com/daniilyemshanov" target="_blank" rel="noopener noreferrer" className={s.secondary}>
              {copy.source}
            </a>
          </div>
        </div>
        <div className={s.heroVisual}>
          <div className={s.browser}>
            <div className={s.browserBar}><i /><i /><i /><span>realestatein.vercel.app</span></div>
            <img src={list[0][0]} alt={list[0][1]} width="1024" height="640" decoding="async" fetchPriority="high" />
          </div>
        </div>
      </section>

      <section className={s.stats}>
        {copy.stats.map(([v, l]) => <div key={l}><b>{v}</b><span>{l}</span></div>)}
      </section>

      <section className={s.section}>
        <div className={s.sectionHead}><span>01</span><div><h2>{copy.about}</h2><p>{copy.aboutSub}</p></div></div>
        <div className={s.overview}>{copy.blocks.map(([t, p]) => <div key={t}><h3>{t}</h3><p>{p}</p></div>)}</div>
      </section>

      <section className={s.section}>
        <div className={s.sectionHead}><span>02</span><div><h2>{copy.featuresTitle}</h2><p>{copy.featuresSub}</p></div></div>
        <div className={s.featureGrid}>
          {copy.features.map(([t, p]) => <article key={t}><div className={s.icon}><Check size={17} /></div><h3>{t}</h3><p>{p}</p></article>)}
        </div>
      </section>

      <section className={s.section}>
        <div className={s.sectionHead}><span>03</span><div><h2>{copy.uiTitle}</h2><p>{copy.uiSub}</p></div></div>
        <div className={s.gallery}>
          {list.map(([src, label], i) => (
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
        <div><span className={s.kicker}>Realestatein</span><h2>{copy.ctaTitle}</h2><p>{copy.ctaText}</p></div>
        <a href="https://realestatein.vercel.app/" target="_blank" rel="noopener noreferrer">
          {copy.ctaButton}<ExternalLink size={17} />
        </a>
      </section>
    </main>
    <Footer />
    </>
  )
}
