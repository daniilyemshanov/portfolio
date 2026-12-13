import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import s from './Work.module.css'
import { useLanguage } from '../i18n/LanguageContext'
import { fadeUp, fadeUpSoft, viewportOnce } from '../motion'

const projectMeta = [
    {
        key: 'UrbanKey',
        tags: ['React', 'Supabase', 'AI', 'Telegram Bot'],
        image: {
            ru: '/urbankey/screens/hero-desktop.webp',
            en: '/urbankey/screens/en/hero-desktop.webp',
        },
        link: '/projects/urbankey',
        externalLink: 'https://urbankeyy.vercel.app/',
    },
    {
        key: 'Realestatein',
        tags: ['React', 'JavaScript', 'Supabase', 'CSS Modules'],
        image: {
            ru: '/realestatein/screens/ru/home.webp',
            en: '/realestatein/screens/en/home.webp',
        },
        link: '/projects/realestatein',
        externalLink: 'https://realestatein.vercel.app/',
    },
    {
        key: 'Savio',
        tags: ['React', 'Gemini AI', 'Supabase', 'Tailwind CSS'],
        image: {
            ru: '/savio/screens/ru/hero.webp',
            en: '/savio/screens/en/hero.webp',
        },
        link: '/projects/savio',
        externalLink: 'https://savio-three.vercel.app/',
    },
    {
        key: 'ApexGym',
        tags: ['React', 'Vite', 'React Router', 'CSS Modules', 'i18n'],
        image: {
            ru: '/apex-gym/screens/hero-desktop-ru.webp',
            en: '/apex-gym/screens/hero-desktop-en.webp',
        },
        link: '/projects/apex-gym',
        externalLink: 'https://apex-gym-tashkent.vercel.app/',
    },
]

const WorkCard = ({
    project,
    info,
    viewProjectLabel,
    liveSiteLabel,
    lang,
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
                    src={typeof project.image === 'string' ? project.image : (project.image[lang] || project.image.en)}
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