import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { useTheme } from '../theme/ThemeContext'
import Footer from '../components/Footer'
import s from './Savio.module.css'

const getScreens = (lang, theme) => {
  const mode = theme === 'light' ? 'light' : 'dark'
  if (lang === 'ru') {
    return [
      [`/screens/savio-${mode}-ru.webp`, 'Главная страница'],
      ['/screens/savio-catalog-ru.webp', 'Каталог и фильтрация'],
      ['/screens/savio-product-ru.webp', 'Карточка товара'],
      ['/screens/savio-compare-ru.webp', 'Умное сравнение'],
      ['/screens/savio-about-ru.webp', 'О платформе'],
      ['/screens/savio-support-ru.webp', 'Поддержка и FAQ'],
    ]
  }
  if (lang === 'uz') {
    return [
      [`/screens/savio-${mode}-uz.webp`, 'Bosh sahifa'],
      ['/screens/savio-catalog-uz.webp', 'Katalog va filtrlar'],
      ['/screens/savio-product-uz.webp', 'Mahsulot kartochkasi'],
      ['/screens/savio-compare-uz.webp', 'Aqlli taqqoslash'],
      ['/screens/savio-about-uz.webp', 'Platforma haqida'],
      ['/screens/savio-support-uz.webp', 'Yordam va FAQ'],
    ]
  }
  return [
    [`/screens/savio-${mode}-en.webp`, 'Homepage'],
    ['/screens/savio-catalog-en.webp', 'Catalog & Filters'],
    ['/screens/savio-product-en.webp', 'Product Details'],
    ['/screens/savio-compare-en.webp', 'Smart Comparison'],
    ['/screens/savio-about-en.webp', 'About Platform'],
    ['/screens/savio-support-en.webp', 'Support & FAQ'],
  ]
}

const stack = [
  'React',
  'Vite',
  'React Router',
  'Tailwind CSS',
  'Framer Motion',
  'Supabase',
  'Gemini AI',
  'Telegram API',
]

const copyByLang = {
  ru: {
    back: '← Все проекты',
    kicker: 'Избранный проект · AI E-Commerce Marketplace',
    lead: 'Кураторский маркетплейс с AI-подбором',
    text: 'Премиальный маркетплейс электроники, аксессуаров, одежды и товаров для дома с AI-ассистентом на базе Gemini, умным сравнением характеристик и мультиязычностью.',
    open: 'Открыть сайт',
    source: 'GitHub',
    stats: [
      ['3', "языка (RU / EN / O'Z)"],
      ['Gemini', 'AI-подбор товаров'],
      ['18+', 'товаров в каталоге'],
      ['2', 'темы (Dark / Light)'],
    ],
    about: 'О проекте',
    aboutSub: 'Что было сделано',
    blocks: [
      [
        'Задача',
        'Собрать эстетичный маркетплейс с быстрым подбором товаров, понятным сравнением характеристик и единой дизайн-системой.',
      ],
      [
        'Решение',
        'Реализован полный e-commerce цикл: каталог с фильтрами, детальные карточки, корзина, избранное, сравнение до 4 позиций и чат-помощник SAVIO AI.',
      ],
      [
        'Фокус',
        'Скорость интерфейса, тёмная и светлая темы, локализация на 3 языка и интеграция с Gemini AI и Supabase.',
      ],
    ],
    featuresTitle: 'Возможности',
    featuresSub: 'Ключевые функции продукта',
    features: [
      [
        'SAVIO AI-помощник',
        'Интерактивный подбор подарков и товаров по бюджету, рейтингу и запросу через API на базе Gemini.',
      ],
      [
        'Каталог и фильтры',
        'Живой поиск, сортировка по цене и рейтингу, фильтр по категориям, наличию и диапазону цен.',
      ],
      [
        'Умное сравнение',
        'Таблица сравнения до 4 товаров с выделением лучшей цены, высшего рейтинга и переключателем отличий.',
      ],
      [
        'Мультиязычность',
        "Мгновенное переключение интерфейса между русским, английским и узбекским языками (RU / EN / O'Z).",
      ],
      [
        'Dark & Light темы',
        'Адаптивная цветовая система с тёмным обсидиановым режимом по умолчанию и светлой темой.',
      ],
      [
        'Полный e-commerce flow',
        'Карточка товара, карусель популярных позиций, избранное, корзина, профиль и FAQ поддержки.',
      ],
    ],
    uiTitle: 'Интерфейс проекта',
    uiSub: 'Реальные экраны SAVIO',
    ctaTitle: 'Посмотреть SAVIO вживую',
    ctaText: 'Открой рабочую версию маркетплейса и протестируй AI-подбор.',
    ctaButton: 'Открыть SAVIO',
  },
  uz: {
    back: '← Barcha loyihalar',
    kicker: 'Tanlangan loyiha · AI E-Commerce Marketplace',
    lead: 'AI-tanlovga ega kuratorlik marketpleysi',
    text: "Gemini bazasidagi AI-yordamchi, xususiyatlarni aqlli taqqoslash va ko'p tillilikka ega elektronika, aksessuarlar, kiyim-kechak va uy jihozlari premium marketpleysi.",
    open: 'Saytni ochish',
    source: 'GitHub',
    stats: [
      ['3', "til (RU / EN / O'Z)"],
      ['Gemini', 'AI mahsulot tanlash'],
      ['18+', 'katalogdagi tovarlar'],
      ['2', 'mavzu (Dark / Light)'],
    ],
    about: 'Loyiha haqida',
    aboutSub: 'Nimalar qilindi',
    blocks: [
      [
        'Vazifa',
        'Tezkor mahsulot topish, tushunarli xususiyatlar taqqoslash va yagona dizayn tizimiga ega estetik marketpleys yaratish.',
      ],
      [
        'Yechim',
        "To'liq e-commerce sikli amalga oshirildi: filtrli katalog, batafsil kartochkalar, savat, sevimlilar, 4 tagacha mahsulotni taqqoslash va SAVIO AI chat-yordamchisi.",
      ],
      [
        'Fokus',
        "Interfeys tezligi, qorong'i va yorug' mavzular, 3 tilga lokalizatsiya hamda Gemini AI va Supabase bilan integratsiya.",
      ],
    ],
    featuresTitle: 'Imkoniyatlar',
    featuresSub: 'Mahsulotning asosiy funksiyalari',
    features: [
      [
        'SAVIO AI-yordamchi',
        "Gemini API orqali byudjet, reyting va so'rov bo'yicha sovg'a va mahsulotlarni interaktiv tanlash.",
      ],
      [
        'Katalog va filtrlar',
        "Jonli qidiruv, narx va reyting bo'yicha saralash, toifalar, mavjudlik va narx oralig'i filtrlari.",
      ],
      [
        'Aqlli taqqoslash',
        '4 tagacha mahsulotni yonma-yon taqqoslash, eng yaxshi narx va reytingni ajratib ko‘rsatish.',
      ],
      [
        "Ko'p tillilik",
        "Interfeysni rus, ingliz va o'zbek tillari (RU / EN / O'Z) o'rtasida tezkor almashtirish.",
      ],
      [
        'Dark & Light mavzular',
        "Qorong'i obsidian rejimi va to'liq yorug' mavzuni qo'llab-quvvatlovchi moslashuvchan rang tizimi.",
      ],
      [
        "To'liq e-commerce jarayoni",
        "Mahsulot kartochkasi, ommabop tovarlar karuseli, sevimlilar, savat, profil va FAQ yordam bo'limi.",
      ],
    ],
    uiTitle: 'Loyiha interfeysi',
    uiSub: 'SAVIO real ekranlari',
    ctaTitle: "SAVIO ni jonli ko'rish",
    ctaText: "Marketpleysning ishlayotgan versiyasini oching va AI-tanlovni sinab ko'ring.",
    ctaButton: 'SAVIO ni ochish',
  },
  en: {
    back: '← All projects',
    kicker: 'Featured project · AI E-Commerce Marketplace',
    lead: 'Curated Marketplace with Smart AI Matching',
    text: 'A curated marketplace for electronics, urban accessories, apparel and home goods featuring a Gemini-powered AI assistant, side-by-side spec comparison and multilingual UI.',
    open: 'Open website',
    source: 'GitHub',
    stats: [
      ['3', "languages (RU / EN / O'Z)"],
      ['Gemini', 'AI product matching'],
      ['18+', 'catalog items'],
      ['2', 'themes (Dark / Light)'],
    ],
    about: 'About the project',
    aboutSub: 'What was built',
    blocks: [
      [
        'Goal',
        'Build an aesthetic marketplace with fast product discovery, clear specification comparison and a cohesive design system.',
      ],
      [
        'Solution',
        'Delivered a complete e-commerce flow: filterable catalog, product pages, cart, favorites, 4-item comparison and the SAVIO AI assistant.',
      ],
      [
        'Focus',
        'UI responsiveness, dark and light themes, 3-language localization and Gemini AI + Supabase integrations.',
      ],
    ],
    featuresTitle: 'Features',
    featuresSub: 'Core product functionality',
    features: [
      [
        'SAVIO AI Assistant',
        'Interactive gift and product matching by budget, rating and natural-language prompts via Gemini API.',
      ],
      [
        'Catalog & Filters',
        'Live search, price and rating sorting, category pills, stock filter and min/max price range.',
      ],
      [
        'Smart Comparison',
        'Compare up to 4 products side by side with best-price and top-rating highlights plus a differences-only toggle.',
      ],
      [
        'Multilingual UI',
        "Instant client-side switching between Russian, English and Uzbek (RU / EN / O'Z).",
      ],
      [
        'Dark & Light Themes',
        'Obsidian dark mode by default with gold accents and full light-theme support.',
      ],
      [
        'Complete E-Commerce Flow',
        'Product detail view, popular items carousel, favorites, cart, user profile and support FAQ.',
      ],
    ],
    uiTitle: 'Project interface',
    uiSub: 'Real SAVIO screens',
    ctaTitle: 'See SAVIO live',
    ctaText: 'Open the live marketplace and try the AI assistant.',
    ctaButton: 'Open SAVIO',
  },
}

export default function Savio() {
  const { lang } = useLanguage()
  const { theme } = useTheme()
  const copy = copyByLang[lang] || copyByLang.en
  const list = getScreens(lang, theme)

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
            SAV<span>IO</span>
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
              href="https://savio-three.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className={s.primary}
            >
              {copy.open}
              <ArrowUpRight size={17} />
            </a>
            <a
              href="https://github.com/daniilyemshanov"
              target="_blank"
              rel="noopener noreferrer"
              className={s.secondary}
            >
              {copy.source}
            </a>
          </div>
        </div>
        <div className={s.heroVisual}>
          <div className={s.browser}>
            <div className={s.browserBar}>
              <i />
              <i />
              <i />
              <span>savio-three.vercel.app</span>
            </div>
            <img
              src={list[0][0]}
              alt={list[0][1]}
              width="1024"
              height="640"
              decoding="async"
              fetchPriority="high"
            />
          </div>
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
          {list.map(([src, label], i) => (
            <motion.figure
              key={`${src}-${label}`}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.02 }}
              transition={{ delay: (i % 2) * 0.05 }}
            >
              <div>
                <img
                  src={src}
                  alt={label}
                  width="1024"
                  height="640"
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
          <span className={s.kicker}>SAVIO</span>
          <h2>{copy.ctaTitle}</h2>
          <p>{copy.ctaText}</p>
        </div>
        <a
          href="https://savio-three.vercel.app/"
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
