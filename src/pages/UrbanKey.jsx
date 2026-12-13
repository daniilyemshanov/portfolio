import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import s from './UrbanKey.module.css'

const screensByLang = {
  ru: [
    ['/urbankey/screens/hero-desktop.png', 'home'],
    ['/urbankey/screens/1.png', 'catalog'],
    ['/urbankey/screens/4.png', 'property'],
    ['/urbankey/screens/5.png', 'commercial'],
    ['/urbankey/screens/6.png', 'company'],
    ['/urbankey/screens/7.png', 'services'],
    ['/urbankey/screens/8.png', 'contact'],
  ],
  en: [
    ['/urbankey/screens/en/hero-desktop.png', 'home'],
    ['/urbankey/screens/en/1.png', 'catalog'],
    ['/urbankey/screens/en/4.png', 'property'],
    ['/urbankey/screens/en/5.png', 'commercial'],
    ['/urbankey/screens/en/6.png', 'company'],
    ['/urbankey/screens/en/7.png', 'services'],
    ['/urbankey/screens/en/8.png', 'contact'],
  ],
}

const stack = ['React', 'React Router', 'CSS Modules', 'Supabase', 'Framer Motion', 'Swiper', 'Leaflet', 'i18next', 'Telegram Bot']

const UrbanKey = () => {
  const { lang } = useLanguage()
  const ru = lang === 'ru'
  const screens = screensByLang[lang] || screensByLang.en

  const copy = ru ? {
    back: '← Все проекты', kicker: 'Избранный проект · Real Estate Platform', lead: 'Платформа недвижимости',
    text: 'Полноценная платформа недвижимости для Ташкента: каталог объектов, детальные страницы, коммерческие предложения, формы заявок, мультиязычность и административная часть.',
    open: 'Открыть сайт', source: 'Source', stats: [['21+', 'доступных объектов'], ['6+', 'лет работы'], ['3', 'языка сайта'], ['100%', 'адаптивный UI']],
    about: 'О проекте', aboutSub: 'Что было сделано',
    task: ['Задача', 'Создать премиальную площадку недвижимости, где пользователь быстро находит подходящий объект и получает всю ключевую информацию без перегруженного интерфейса.'],
    solution: ['Решение', 'Собран единый продукт с каталогом, детальными страницами объектов, фильтрами, картами, контактными формами, мультиязычностью и административной частью.'],
    focus: ['Фокус', 'UX, адаптивность, понятная структура данных, переиспользуемые React-компоненты и интеграции с backend-сервисами.'],
    featuresTitle: 'Возможности', featuresSub: 'Основные функции продукта',
    features: [['Каталог', 'Поиск, категории, фильтры и карточки жилой и коммерческой недвижимости.'], ['Страницы объектов', 'Галереи, характеристики, стоимость и отдельные сценарии для разных типов недвижимости.'], ['Админ-панель', 'Управление объектами и данными через Supabase.'], ['Мультиязычность', 'Русский, английский и узбекский языки.'], ['Карты', 'Интеграция карты и маршрута для объектов.'], ['Заявки', 'Контактные формы и отправка обращений через Telegram.']],
    uiTitle: 'Интерфейс проекта', uiSub: 'Реальные экраны UrbanKey', responsive: 'Desktop + Mobile',
    ctaTitle: 'Посмотреть проект вживую', ctaText: 'Открой рабочую версию платформы и изучи интерфейс самостоятельно.', ctaButton: 'Открыть UrbanKey',
    labels: ['Главная', 'Каталог недвижимости', 'Страница жилого объекта', 'Коммерческий объект', 'Компания', 'Сервисы', 'Контакты']
  } : {
    back: '← All projects', kicker: 'Featured project · Real Estate Platform', lead: 'Real Estate Platform',
    text: 'A complete real-estate platform for Tashkent with property listings, detailed property pages, commercial offers, contact forms, multilingual support and an admin area.',
    open: 'Open website', source: 'Source', stats: [['21+', 'available properties'], ['6+', 'years of work'], ['3', 'site languages'], ['100%', 'responsive UI']],
    about: 'About the project', aboutSub: 'What was built',
    task: ['Goal', 'Create a premium real-estate platform where users can quickly find the right property and get all key information without a cluttered interface.'],
    solution: ['Solution', 'Built a unified product with listings, detailed property pages, filters, maps, contact forms, multilingual support and an admin area.'],
    focus: ['Focus', 'UX, responsiveness, clear data structure, reusable React components and backend integrations.'],
    featuresTitle: 'Features', featuresSub: 'Core product functionality',
    features: [['Listings', 'Search, categories, filters and cards for residential and commercial properties.'], ['Property pages', 'Galleries, specifications, pricing and dedicated flows for different property types.'], ['Admin panel', 'Property and data management powered by Supabase.'], ['Multilingual', 'Russian, English and Uzbek language support.'], ['Maps', 'Map and route integration for properties.'], ['Lead forms', 'Contact forms with Telegram submission integration.']],
    uiTitle: 'Project interface', uiSub: 'Real UrbanKey screens', responsive: 'Desktop + Mobile',
    ctaTitle: 'See the project live', ctaText: 'Open the working platform and explore the interface yourself.', ctaButton: 'Open UrbanKey',
    labels: ['Home', 'Property catalog', 'Residential property', 'Commercial property', 'Company', 'Services', 'Contact']
  }

  return (
    <main className={s.page}>
      <section className={s.hero}>
        <div className={s.heroCopy}>
          <Link to="/projects" className={s.back}>{copy.back}</Link>
          <span className={s.kicker}>{copy.kicker}</span>
          <h1>Urban<span>Key</span></h1>
          <p className={s.lead}>{copy.lead}</p>
          <p className={s.text}>{copy.text}</p>
          <div className={s.tags}>{stack.map(x => <span key={x}>{x}</span>)}</div>
          <div className={s.actions}>
            <a href="https://urbankeyy.vercel.app/" target="_blank" rel="noopener noreferrer" className={s.primary}>{copy.open} <ArrowUpRight size={17}/></a>
            <a href="https://github.com/daniilyemshanov" target="_blank" rel="noopener noreferrer" className={s.secondary}>{copy.source}</a>
          </div>
        </div>
        <div className={s.heroVisual}>
          <div className={s.desktopShot}>
            <img src={screens[0][0]} alt="UrbanKey desktop" decoding="async" />
          </div>
          <div className={s.mobileShot}>
            <img src={lang === 'ru' ? '/urbankey/screens/hero-mobile.png' : '/urbankey/screens/en/hero-mobile.png'} alt="UrbanKey mobile" loading="lazy" decoding="async" />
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
          {[copy.task, copy.solution, copy.focus].map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}
        </div>
      </section>

      <section className={s.section}>
        <div className={s.sectionHead}><span>02</span><div><h2>{copy.featuresTitle}</h2><p>{copy.featuresSub}</p></div></div>
        <div className={s.featureGrid}>{copy.features.map(([title, desc]) => <article key={title}><div className={s.icon}><Check size={17}/></div><h3>{title}</h3><p>{desc}</p></article>)}</div>
      </section>

      <section className={s.section}>
        <div className={s.sectionHead}><span>03</span><div><h2>{copy.uiTitle}</h2><p>{copy.uiSub}</p></div></div>
        <div className={s.gallery}>{screens.map(([src], i) => <motion.figure key={src} initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{delay:(i%2)*.05}}><div><img src={src} alt={copy.labels[i]} loading="lazy" decoding="async"/></div><figcaption><span>0{i+1}</span>{copy.labels[i]}</figcaption></motion.figure>)}</div>
      </section>

      <section className={s.cta}>
        <div><span className={s.kicker}>UrbanKey</span><h2>{copy.ctaTitle}</h2><p>{copy.ctaText}</p></div>
        <a href="https://urbankeyy.vercel.app/" target="_blank" rel="noopener noreferrer">{copy.ctaButton} <ExternalLink size={17}/></a>
      </section>
    </main>
  )
}

export default UrbanKey
