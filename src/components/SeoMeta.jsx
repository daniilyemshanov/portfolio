import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'

const DEFAULT_ORIGIN = 'https://yemshanov.dev'

const routeMeta = {
  en: {
    '/': {
      title: 'Daniil Yemshanov — Frontend & Full-Stack Developer · Portfolio',
      description:
        'Portfolio of Daniil Yemshanov — Frontend & Full-Stack Developer building React, Vite, Supabase, and AI-powered web applications. Case studies: UrbanKey, Realestatein, SAVIO, and APEX GYM.',
    },
    '/projects': {
      title: 'Projects — Daniil Yemshanov · Frontend Developer',
      description:
        'Selected web development case studies by Daniil Yemshanov: UrbanKey real estate platform, Realestatein, SAVIO AI marketplace, and APEX GYM Tashkent.',
    },
    '/projects/apex-gym': {
      title: 'APEX GYM Case Study — Daniil Yemshanov · Portfolio',
      description:
        'Case study for APEX GYM Tashkent: multi-page React fitness club web app with RU/EN/UZ localization, workout program routes, transparent rates, and trial booking.',
    },
    '/projects/urbankey': {
      title: 'UrbanKey Case Study — Daniil Yemshanov · Portfolio',
      description:
        'Case study for UrbanKey: multilingual real estate platform for Tashkent with property catalog, interactive maps, admin panel, and Telegram integration.',
    },
    '/projects/realestatein': {
      title: 'Realestatein Case Study — Daniil Yemshanov · Portfolio',
      description:
        'Case study for Realestatein: responsive React 19 real estate web application with property filtering, detail pages, Leaflet maps, and lead forms.',
    },
    '/projects/savio': {
      title: 'SAVIO Case Study — Daniil Yemshanov · Portfolio',
      description:
        'Case study for SAVIO: curated marketplace featuring a Gemini AI shopping assistant, smart spec comparison, and 3-language support.',
    },
    '/services': {
      title: 'Services — Daniil Yemshanov · Frontend Developer',
      description:
        'Frontend and full-stack web development services: landing pages, business websites, React web applications, and custom API integrations.',
    },
    '/about': {
      title: 'About — Daniil Yemshanov · Frontend & Full-Stack Developer',
      description:
        'About Daniil Yemshanov: React, Vite, CSS Modules, Python, FastAPI, PostgreSQL, IT Park University Software Engineering, and verified certifications.',
    },
    '/contact': {
      title: 'Contact — Daniil Yemshanov · Frontend Developer',
      description:
        'Start a web development project with Daniil Yemshanov. Reach out via Telegram, email, GitHub, or the project inquiry form.',
    },
  },
  ru: {
    '/': {
      title: 'Даниил Емшанов — Frontend & Full-Stack разработчик · Портфолио',
      description:
        'Портфолио Даниила Емшанова — Frontend и Full-Stack разработка на React, Vite, Supabase и Python. Кейсы: UrbanKey, Realestatein, SAVIO и APEX GYM.',
    },
    '/projects': {
      title: 'Проекты — Даниил Емшанов · Портфолио',
      description:
        'Избранные веб-проекты Даниила Емшанова: платформа недвижимости UrbanKey, Realestatein, AI-маркетплейс SAVIO и фитнес-клуб APEX GYM.',
    },
    '/projects/apex-gym': {
      title: 'Кейс APEX GYM — Даниил Емшанов · Портфолио',
      description:
        'Кейс сайта фитнес-клуба APEX GYM в Ташкенте: React SPA, мультиязычность RU/EN/UZ, программы тренировок, тарифы и запись на пробную сессию.',
    },
    '/projects/urbankey': {
      title: 'Кейс UrbanKey — Даниил Емшанов · Портфолио',
      description:
        'Кейс платформы недвижимости UrbanKey для Ташкента: каталог объектов, карты, админ-панель на Supabase и интеграция с Telegram.',
    },
    '/projects/realestatein': {
      title: 'Кейс Realestatein — Даниил Емшанов · Портфолио',
      description:
        'Кейс веб-приложения недвижимости Realestatein на React 19: каталог, детальные карточки объектов, карты и формы заявок.',
    },
    '/projects/savio': {
      title: 'Кейс SAVIO — Даниил Емшанов · Портфолио',
      description:
        'Кейс AI-маркетплейса SAVIO: ассистент на базе Gemini, умное сравнение товаров и интерфейс на 3 языках.',
    },
    '/services': {
      title: 'Услуги — Даниил Емшанов · Frontend-разработчик',
      description:
        'Разработка лендингов, сайтов для бизнеса, веб-приложений на React и кастомных интеграций под ключ.',
    },
    '/about': {
      title: 'Обо мне — Даниил Емшанов · Frontend & Full-Stack разработчик',
      description:
        'О разработчике: стек React, Vite, Python, FastAPI, PostgreSQL, обучение в IT Park University и сертификаты.',
    },
    '/contact': {
      title: 'Контакты — Даниил Емшанов · Frontend-разработчик',
      description:
        'Связаться с Даниилом Емшановым для запуска проекта через Telegram, email, GitHub или форму заявки.',
    },
  },
  uz: {
    '/': {
      title: 'Daniil Yemshanov — Frontend & Full-Stack dasturchi · Portfolio',
      description:
        'Daniil Yemshanov portfoliosi — React, Vite, Supabase va FastAPI asosida zamonaviy veb-ilovalar yaratish. Keyslar: UrbanKey, Realestatein, SAVIO va APEX GYM.',
    },
    '/projects': {
      title: 'Loyihalar — Daniil Yemshanov · Portfolio',
      description:
        'Tanlangan veb-loyihalar: UrbanKey ko‘chmas mulk platformasi, Realestatein, SAVIO AI-marketpleysi va APEX GYM Toshkent.',
    },
    '/projects/apex-gym': {
      title: 'APEX GYM keysi — Daniil Yemshanov · Portfolio',
      description:
        'Toshkentdagi APEX GYM fitnes-klubi sayti keysi: React SPA, RU/EN/UZ tillari, mashg‘ulot dasturlari, tariflar va sinov mashg‘ulotiga yozilish.',
    },
    '/projects/urbankey': {
      title: 'UrbanKey keysi — Daniil Yemshanov · Portfolio',
      description:
        'Toshkent uchun UrbanKey ko‘chmas mulk platformasi keysi: obyektlar katalogi, xaritalar, Supabase admin-paneli va Telegram integratsiyasi.',
    },
    '/projects/realestatein': {
      title: 'Realestatein keysi — Daniil Yemshanov · Portfolio',
      description:
        'React 19 asosidagi Realestatein ko‘chmas mulk veb-ilovasi keysi: katalog, batafsil sahifalar, xaritalar va ariza formalari.',
    },
    '/projects/savio': {
      title: 'SAVIO keysi — Daniil Yemshanov · Portfolio',
      description:
        'SAVIO AI-marketpleysi keysi: Gemini AI yordamchisi, aqlli taqqoslash va 3 tildagi interfeys.',
    },
    '/services': {
      title: 'Xizmatlar — Daniil Yemshanov · Frontend dasturchi',
      description:
        'Lending sahifalar, biznes saytlar, React veb-ilovalar va maxsus API integratsiyalarini tayyor holda yaratish.',
    },
    '/about': {
      title: 'Men haqimda — Daniil Yemshanov · Frontend & Full-Stack dasturchi',
      description:
        'Dasturchi haqida: React, Vite, Python, FastAPI, PostgreSQL, IT Park University va tasdiqlangan sertifikatlar.',
    },
    '/contact': {
      title: 'Aloqa — Daniil Yemshanov · Frontend dasturchi',
      description:
        'Loyihani boshlash uchun Daniil Yemshanov bilan Telegram, email, GitHub yoki aloqa formasi orqali bog‘laning.',
    },
  },
}

const setMetaTag = (attrName, attrValue, content) => {
  let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attrName, attrValue)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

export default function SeoMeta() {
  const { pathname } = useLocation()
  const { lang } = useLanguage()

  useEffect(() => {
    const dict = routeMeta[lang] || routeMeta.en
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
    const meta = dict[normalizedPath] || dict['/']
    const canonicalUrl = `${DEFAULT_ORIGIN}${normalizedPath}`

    document.title = meta.title
    setMetaTag('name', 'description', meta.description)
    setMetaTag('property', 'og:title', meta.title)
    setMetaTag('property', 'og:description', meta.description)
    setMetaTag('property', 'og:url', canonicalUrl)
    setMetaTag('property', 'og:locale', lang === 'ru' ? 'ru_RU' : lang === 'uz' ? 'uz_UZ' : 'en_US')
    setMetaTag('name', 'twitter:title', meta.title)
    setMetaTag('name', 'twitter:description', meta.description)

    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', canonicalUrl)
  }, [pathname, lang])

  return null
}
