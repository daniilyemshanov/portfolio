import { useEffect, useRef, useState } from 'react'
import s from './Nav.module.css'
import { useLanguage } from '../i18n/LanguageContext'
import { Link } from 'react-router-dom'

const HIDE_AFTER = 80 // px scrolled before hiding is allowed
const SCROLL_DELTA = 5 // px of movement needed to trigger a change

const Nav = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const [hidden, setHidden] = useState(false)
    const lastScrollY = useRef(typeof window !== 'undefined' ? window.scrollY : 0)
    const { lang, setLang, t } = useLanguage()

    const closeMenu = () => setMenuOpen(false)

    useEffect(() => {
        // Never hide the nav while the mobile menu is open.
        if (menuOpen) {
            setHidden(false)
            return
        }

        const handleScroll = () => {
            const currentY = window.scrollY
            const diff = currentY - lastScrollY.current

            if (currentY < HIDE_AFTER) {
                setHidden(false)
            } else if (diff > SCROLL_DELTA) {
                setHidden(true) // scrolling down
            } else if (diff < -SCROLL_DELTA) {
                setHidden(false) // scrolling up
            }

            lastScrollY.current = currentY
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [menuOpen])

    const LangSwitch = ({ className }) => (
        <div className={className}>
            <button
                type="button"
                className={s.btn}
                aria-pressed={lang === 'en'}
                onClick={() => setLang('en')}
            >
                EN
            </button>
            <span>/</span>
            <button
                type="button"
                className={s.btn}
                aria-pressed={lang === 'ru'}
                onClick={() => setLang('ru')}
            >
                RU
            </button>
        </div>
    )

    return (
        <nav className={`${s.Navbar} ${hidden ? s.hidden : ''}`}>
            <header className={s.nav}>

                <Link to="/" className={s.logo} onClick={closeMenu}>
                    <img
                        src="/ChatGPT Image 28 авг. 2026 г., 18_25_57.png"
                        alt="Daniil"
                    />
                </Link>

                <div className={`${s.links} ${menuOpen ? s.open : ''}`}>
                    <Link to="/" className={s.link} onClick={closeMenu}>
                        {t.nav.home}
                    </Link>

                    <Link to="/projects" className={s.link} onClick={closeMenu}>
                        {t.nav.projects}
                    </Link>

                    <Link to="/services" className={s.link} onClick={closeMenu}>
                        {t.nav.services}
                    </Link>

                    <Link to="/about" className={s.link} onClick={closeMenu}>
                        {t.nav.about}
                    </Link>

                    <Link to="/contact" className={s.link} onClick={closeMenu}>
                        {t.nav.contact}
                    </Link>

                    <div className={s.mobileActions}>
                        <LangSwitch className={s.btns} />

                        <Link
                            className={s.talkButton}
                            to="/contact"
                            onClick={closeMenu}
                        >
                            {t.nav.talk} <span>→</span>
                        </Link>
                    </div>
                </div>

                <LangSwitch className={s.btns} />

                <Link className={s.talkButton} to="/contact">
                    {t.nav.talk} <span>→</span>
                </Link>

                <button
                    className={`${s.burger} ${menuOpen ? s.active : ''}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                    aria-expanded={menuOpen}
                >
                    <span />
                    <span />
                </button>

            </header>

            {menuOpen && (
                <div
                    className={s.overlay}
                    onClick={closeMenu}
                />
            )}
        </nav>
    )
}

export default Nav
