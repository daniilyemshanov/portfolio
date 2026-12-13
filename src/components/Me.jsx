import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import s from './Me.module.css'
import { useLanguage } from '../i18n/LanguageContext'
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '../motion'

const Me = ({ headingAs = 'h2' }) => {
    const { t } = useLanguage()
    const HeadingTag = headingAs
    const CardHeading = headingAs === 'h1' ? 'h2' : 'h3'

    return (
        <section className={s.me} id="about">
            <div className={s.block}>
                <motion.div
                    className={s.header}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                    variants={fadeUp}
                >
                    <span className={s.label}>{t.me.label}</span>

                    <HeadingTag>
                        {t.me.name}
                        <span>{t.me.role}</span>
                    </HeadingTag>
                </motion.div>

                <motion.div
                    className={s.facts}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                    variants={staggerContainer}
                >
                    {t.me.facts.map((fact) => (
                        <motion.article
                            className={s.factCard}
                            key={fact.num}
                            variants={staggerItem}
                        >
                            <span className={s.factNum}>{fact.num}</span>
                            <CardHeading>{fact.title}</CardHeading>
                            <p>{fact.text}</p>
                        </motion.article>
                    ))}
                </motion.div>

                <motion.div
                    className={s.summary}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                    variants={fadeUp}
                >
                    <p>{t.me.description}</p>

                    <div className={s.buttons}>
                        <Link to="/projects" className={s.primary}>
                            {t.me.viewWork}
                            <span>↗</span>
                        </Link>

                        <Link to="/contact" className={s.secondary}>
                            {t.me.contactMe}
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default Me
