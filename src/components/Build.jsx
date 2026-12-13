import s from './Build.module.css'
import { useLanguage } from '../i18n/LanguageContext'

const Build = () => {
    const { t, lang } = useLanguage()

    return (
        <section className={s.build} id="home">
            <div className={s.block}>
                <div className={s.texts}>
                    <div className={s.frontend}>
                        <span></span>
                        {t.build.badge}
                    </div>

                    <h1 className={lang === 'ru' ? s.ru : ''}>
                        {t.build.titleLine1}
                        <br />
                        {t.build.titleLine2}
                    </h1>

                    <p>
                        {t.build.description}
                    </p>

                    <div className={s.btns}>
                        <a href="#projects" className={s.btn1}>
                            {t.build.viewProjects}
                        </a>

                        <a href="#contact" className={s.btn2}>
                            {t.build.letsTalk}
                        </a>
                    </div>

                    <div className={s.frlnc}>
                        <span></span>
                        {t.build.freelance}
                        <i></i>
                    </div>
                </div>

                <div className={s.visual}>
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
        </section>
    )
}

export default Build
