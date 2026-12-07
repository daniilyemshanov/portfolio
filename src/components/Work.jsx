import { motion } from 'framer-motion'
import s from './Work.module.css'
import { useLanguage } from '../i18n/LanguageContext'
import { fadeUp, fadeUpSoft, viewportOnce } from '../motion'

const projectMeta = [
    {
        key: 'UrbanKey',
        tags: ['React', 'Supabase', 'AI', 'Telegram Bot'],
        image: {
            ru: '/urbankey/screens/hero-desktop.png',
            en: '/urbankey/screens/en/hero-desktop.png',
        },
        link: '/projects/urbankey',
        externalLink: 'https://urbankeyy.vercel.app/',
    },
    {
        key: 'Realestatein',
        tags: ['React', 'JavaScript', 'Supabase', 'CSS Modules'],
        image: {
            ru: '/realestatein/screens/ru/home.png',
            en: '/realestatein/screens/en/home.png',
        },
        link: '/projects/realestatein',
        externalLink: 'https://realestatein.vercel.app/',
    },
    {
        key: 'Savio',
        tags: ['React', 'Gemini AI', 'Supabase', 'Tailwind CSS'],
        image: {
            ru: '/savio/screens/ru/hero.png',
            en: '/savio/screens/en/hero.png',
        },
        link: '/projects/savio',
        externalLink: 'https://savio-three.vercel.app/',
    },
]

const WorkCard = ({
    project,
    info,
    viewProjectLabel,
    liveSiteLabel,
    lang,
    reverse,
}) => {
    if (!info) return null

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
                    alt={`${info.title} preview`}
                />
            </div>

            <div className={s.content}>
                <span className={s.type}>
                    {info.type}
                </span>

                <h2>{info.title}</h2>

                <p>{info.description}</p>

                <div className={s.tags}>
                    {project.tags.map((tag) => (
                        <span key={tag}>
                            {tag}
                        </span>
                    ))}
                </div>

                <div className={s.links}>
                    <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={s.link}
                    >
                        {viewProjectLabel}
                        <span>→</span>
                    </a>
                    {project.externalLink && (
                        <a
                            href={project.externalLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={s.linkSecondary}
                        >
                            {liveSiteLabel}
                            <span>↗</span>
                        </a>
                    )}
                </div>
            </div>
        </motion.article>
    )
}

const Work = () => {
    const { lang, t } = useLanguage()

    const work = t?.work

    if (!work) {
        return null
    }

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

                    <h2>{work.title}</h2>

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
                            />
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default Work