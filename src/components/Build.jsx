import { Link } from 'react-router-dom'
import s from './Build.module.css'
import { useLanguage } from '../i18n/LanguageContext'

const Build = () => {
    const { t, lang } = useLanguage()

    return (
        <section className={s.build} id="home">
            <div className={s.block}>
                <div className={s.grid}>
                    <div className={s.texts}>
                        <p className={s.kicker}>
                            <span className={s.kickerRule} aria-hidden="true" />
                            {t.build.kicker}
                        </p>

                        <h1 className={lang === 'ru' ? s.ru : ''}>
                            {t.build.titleLine1}
                            <br />
                            {t.build.titleLine2}
                        </h1>

                        <p className={s.description}>{t.build.description}</p>

                        <div className={s.actions}>
                            <Link to="/contact" className={s.btnPrimary}>
                                {t.build.contactCta}
                            </Link>

                            <Link to="/projects" className={s.btnSecondary}>
                                {t.build.viewProjects}
                                <span aria-hidden="true">→</span>
                            </Link>
                        </div>
                    </div>

                    <div className={s.visual}>
                        <div className={s.frame}>
                            <img
                                src="/preview (1).webp"
                                alt="Daniil Yemshanov — Frontend Developer"
                                width="600"
                                height="620"
                                decoding="async"
                                fetchPriority="high"
                            />
                        </div>
                    </div>
                </div>

                <dl className={s.metaStrip}>
                    {t.build.meta.map((item) => (
                        <div className={s.metaItem} key={item.label}>
                            <dt className={s.metaLabel}>{item.label}</dt>
                            <dd className={s.metaValue}>
                                {item.to ? (
                                    <Link to={item.to} className={s.metaLink}>
                                        {item.value}
                                        <span aria-hidden="true">↗</span>
                                    </Link>
                                ) : (
                                    item.value
                                )}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    )
}

export default Build
