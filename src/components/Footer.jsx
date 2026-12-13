import { motion } from 'framer-motion'
import s from './Footer.module.css'
import { useLanguage } from '../i18n/LanguageContext'
import { Link } from 'react-router-dom'
import { fade } from '../motion'

const Footer = () => {
    const { t } = useLanguage()

    return (
        <footer className={s.footer}>
            <motion.div
                className={s.block}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.05 }}
                variants={fade}
            >
                <div className={s.main}>
                    <Link to="/" className={s.brand}>
                        <img
                            src="/logo.webp"
                            alt="Daniil"
                            width="70"
                            height="48"
                            loading="lazy"
                            decoding="async"
                            className={s.logo}
                        />

                        <div className={s.brandText}>
                            <span>Daniil</span>
                            <small>{t.footer.role}</small>
                        </div>
                    </Link>

                    <p className={s.text}>
                        {t.footer.description}
                    </p>

                    <a
                        href="mailto:daniiemsanov004@gmail.com"
                        className={s.email}
                    >
                        daniiemsanov004@gmail.com
                    </a>
                </div>

                <div className={s.line} />

                <div className={s.bottom}>
                    <span className={s.copy}>
                        © {new Date().getFullYear()} Daniil
                    </span>

                    <nav className={s.nav}>
                        <Link to="/">{t.footer.nav.home}</Link>
                        <Link to="/projects">{t.footer.nav.projects}</Link>
                        <Link to="/services">{t.footer.nav.services}</Link>
                        <Link to="/about">{t.footer.nav.about}</Link>
                        <Link to="/contact">{t.footer.nav.contact}</Link>
                    </nav>

                    <div className={s.socials}>
                        <a
                            href="https://t.me/dleaRx"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {t.footer.socials.Telegram}
                        </a>

                        <a href="mailto:daniiemsanov004@gmail.com">
                            {t.footer.socials.Email}
                        </a>

                        <a
                            href="https://github.com/daniilyemshanov"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {t.footer.socials.GitHub}
                        </a>
                    </div>
                </div>
            </motion.div>
        </footer>
    )
}

export default Footer
