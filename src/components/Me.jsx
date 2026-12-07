import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import s from './Me.module.css'
import { useLanguage } from '../i18n/LanguageContext'
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '../motion'

const Me = () => {
    const { t } = useLanguage()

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

                    <h2>
                        {t.me.name}
                        <span>{t.me.role}</span>
                    </h2>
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
                            <h3>{fact.title}</h3>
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
