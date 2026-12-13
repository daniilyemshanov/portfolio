import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import s from './Savio.module.css'

const screens = {
  ru: [
    ['/savio/screens/ru/hero.png', 'Главная страница'],
    ['/savio/screens/ru/catalog.png', 'Каталог и фильтрация'],
    ['/savio/screens/ru/product.png', 'Карточка товара'],
    ['/savio/screens/ru/compare.png', 'Умное сравнение'],
    ['/savio/screens/ru/about.png', 'О платформе'],
    ['/savio/screens/ru/support.png', 'Поддержка и FAQ'],
  ],
  en: [
    ['/savio/screens/en/hero.png', 'Homepage'],
    ['/savio/screens/en/catalog.png', 'Catalog & Filters'],
    ['/savio/screens/en/product.png', 'Product Details'],
    ['/savio/screens/en/compare.png', 'Smart Comparison'],
    ['/savio/screens/en/about.png', 'About Platform'],
    ['/savio/screens/en/support.png', 'Support & FAQ'],
  ],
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

export default function Savio() {
  const { lang } = useLanguage()
  const ru = lang === 'ru'

  const copy = ru
    ? {
        back: '← Все проекты',
        kicker: 'Избранный проект · AI E-Commerce Marketplace',
        lead: 'Кураторский маркетплейс с AI-подбором',
        text: 'Премиальный маркетплейс электроники, аксессуаров, одежды и товаров для дома с AI-ассистентом на базе Gemini, умным сравнением характеристик и мультиязычностью.',
        open: 'Открыть сайт',
        source: 'GitHub',
        stats: [
          ['3', 'языка (RU / EN / O\'Z)'],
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
            'Мгновенное переключение интерфейса между русским, английским и узбекским языками (RU / EN / O\'Z).',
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
      }
    : {
        back: '← All projects',
        kicker: 'Featured project · AI E-Commerce Marketplace',
        lead: 'Curated Marketplace with Smart AI Matching',
        text: 'A curated marketplace for electronics, urban accessories, apparel and home goods featuring a Gemini-powered AI assistant, side-by-side spec comparison and multilingual UI.',
        open: 'Open website',
        source: 'GitHub',
        stats: [
          ['3', 'languages (RU / EN / O\'Z)'],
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
            'Instant client-side switching between Russian, English and Uzbek (RU / EN / O\'Z).',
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
      }

  const list = screens[lang] || screens.en

  return (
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
            <img src={list[0][0]} alt={list[0][1]} decoding="async" />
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
              key={src}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ delay: (i % 2) * 0.05 }}
            >
              <div>
                <img src={src} alt={label} loading="lazy" decoding="async" />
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
  )
}
