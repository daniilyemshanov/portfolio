import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import s from './Work.module.css'
import { useLanguage } from '../i18n/LanguageContext'
import { useTheme } from '../theme/ThemeContext'
import { fadeUp, fadeUpSoft, viewportOnce } from '../motion'

const projectMeta = [
    {
        key: 'UrbanKey',
        tags: ['React', 'Supabase', 'AI', 'Telegram Bot'],
        image: {
            dark: {
                ru: '/screens/urbankey-dark-ru.webp',
                uz: '/screens/urbankey-dark-uz.webp',
                en: '/screens/urbankey-dark-en.webp',
            },
            light: {
                ru: '/screens/urbankey-light-ru.webp',
                uz: '/screens/urbankey-light-uz.webp',
                en: '/screens/urbankey-light-en.webp',
            },
        },
        link: '/projects/urbankey',
        externalLink: 'https://urbankey.uz/',
    },
    {
        key: 'Realestatein',
        tags: ['React', 'JavaScript', 'Supabase', 'CSS Modules'],
        image: {
            dark: {
                ru: '/screens/realestatein-dark-ru.webp',
                uz: '/screens/realestatein-dark-uz.webp',
                en: '/screens/realestatein-dark-en.webp',
            },
            light: {
                ru: '/screens/realestatein-light-ru.webp',
                uz: '/screens/realestatein-light-uz.webp',
                en: '/screens/realestatein-light-en.webp',
            },
        },
        link: '/projects/realestatein',
        externalLink: 'https://realestatein.vercel.app/',
    },
    {
        key: 'Savio',
        tags: ['React', 'Gemini AI', 'Supabase', 'Tailwind CSS'],
        image: {
            dark: {
                ru: '/screens/savio-dark-ru.webp',
                uz: '/screens/savio-dark-uz.webp',
                en: '/screens/savio-dark-en.webp',
            },
            light: {
                ru: '/screens/savio-light-ru.webp',
                uz: '/screens/savio-light-uz.webp',
                en: '/screens/savio-light-en.webp',
            },
        },
        link: '/projects/savio',
        externalLink: 'https://savio-three.vercel.app/',
    },
    {
        key: 'ApexGym',
        tags: ['React', 'Vite', 'React Router', 'CSS Modules', 'i18n'],
        image: {
            ru: '/screens/apex-gym-ru.webp',
            uz: '/screens/apex-gym-uz.webp',
            en: '/screens/apex-gym-en.webp',
        },
        link: '/projects/apex-gym',
        externalLink: 'https://apex-gym-tashkent.vercel.app/',
    },
]

const resolveProjectImage = (image, lang, theme) => {
    if (typeof image === 'string') return image
    const byTheme = image[theme] || image.dark || image
    return byTheme[lang] || byTheme.en || byTheme.ru
}

const WorkCard = ({
    project,
    info,
    viewProjectLabel,
    liveSiteLabel,
    lang,
    theme,
    reverse,
    cardHeadingAs = 'h3',
}) => {
    if (!info) return null
    const CardHeading = cardHeadingAs

    return (
        <motion.article
            className={`${s.card} ${reverse ? s.reverse : ''}`}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUpSoft}
        >
            <div className={s.preview}>
                <img
                    src={resolveProjectImage(project.image, lang, theme)}
                    alt={info.alt || `${info.title} interface preview`}
                    width="1024"
                    height="640"
                    loading="lazy"
                    decoding="async"
                />
            </div>

            <div className={s.content}>
                <span className={s.type}>
                    {info.type}
                </span>

                <CardHeading>{info.title}</CardHeading>

                <p>{info.description}</p>

                <div className={s.tags}>
                    {project.tags.map((tag) => (
                        <span key={tag}>
                            {tag}
                        </span>
                    ))}
                </div>

                <div className={s.links}>
                    <Link
                        to={project.link}
                        className={s.link}
                    >
                        {viewProjectLabel}
                        <span aria-hidden="true">→</span>
                    </Link>
                    {project.externalLink && (
                        <a
                            href={project.externalLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={s.linkSecondary}
                        >
                            {liveSiteLabel}
                            <span aria-hidden="true">↗</span>
                        </a>
                    )}
                </div>
            </div>
        </motion.article>
    )
}

const Work = ({ headingAs = 'h2' }) => {
    const { lang, t } = useLanguage()
    const { theme } = useTheme()

    const work = t?.work

    if (!work) {
        return null
    }

    const HeadingTag = headingAs
    const cardHeadingAs = headingAs === 'h1' ? 'h2' : 'h3'

    return (
        <section className={s.work} id="projects">
            <div className={s.block}>
                <motion.div
                    className={s.texts}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                    variants={fadeUp}
                >
                    <span className={s.kicker}>{work.kicker}</span>

                    <HeadingTag>{work.title}</HeadingTag>

                    <p>{work.description}</p>
                </motion.div>

                <div className={s.cards}>
                    {projectMeta.map((project, index) => {
                        const info =
                            work.projects?.[project.key]

                        if (!info) {
                            console.warn(
                                `Translation missing for project: ${project.key}`
                            )

                            return null
                        }

                        return (
                            <WorkCard
                                key={project.key}
                                project={project}
                                info={info}
                                viewProjectLabel={work.viewProject}
                                liveSiteLabel={work.liveSite}
                                lang={lang}
                                theme={theme}
                                reverse={index % 2 !== 0}
                                cardHeadingAs={cardHeadingAs}
                            />
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default Work