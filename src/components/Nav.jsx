import { useEffect, useRef, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import s from './Nav.module.css'
import { useLanguage } from '../i18n/LanguageContext'
import { useTheme } from '../theme/ThemeContext'
import { Link, useLocation } from 'react-router-dom'

const HIDE_AFTER = 80 // px scrolled before hiding is allowed
const SCROLL_DELTA = 5 // px of movement needed to trigger a change

const LangSwitch = ({ className, lang, setLang }) => (
    <div className={className} role="group" aria-label="Language switch">
        <button
            type="button"
            className={s.btn}
            aria-pressed={lang === 'ru'}
            onClick={() => setLang('ru')}
        >
            RU
        </button>
        <span aria-hidden="true">/</span>
        <button
            type="button"
            className={s.btn}
            aria-pressed={lang === 'uz'}
            onClick={() => setLang('uz')}
        >
            UZ
        </button>
        <span aria-hidden="true">/</span>
        <button
            type="button"
            className={s.btn}
            aria-pressed={lang === 'en'}
            onClick={() => setLang('en')}
        >
            EN
        </button>
    </div>
)

const ThemeSwitch = ({ theme, toggleTheme }) => (
    <button
        type="button"
        className={s.themeBtn}
        onClick={toggleTheme}
        aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
    >
        {theme === 'dark' ? <Sun size={15} strokeWidth={1.75} aria-hidden="true" /> : <Moon size={15} strokeWidth={1.75} aria-hidden="true" />}
    </button>
)

const Nav = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const [hidden, setHidden] = useState(false)
    const lastScrollY = useRef(typeof window !== 'undefined' ? window.scrollY : 0)
    const { lang, setLang, t } = useLanguage()
    const { theme, toggleTheme } = useTheme()
    const { pathname } = useLocation()

    const closeMenu = () => setMenuOpen(false)
    const isHidden = hidden && !menuOpen
    const isActive = (path) =>
        path === '/' ? pathname === '/' : pathname === path || pathname.startsWith(`${path}/`)

    useEffect(() => {
        if (menuOpen) return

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

    return (
        <header className={`${s.Navbar} ${isHidden ? s.hidden : ''}`}>
            <nav className={s.nav} aria-label="Main navigation">

                <Link to="/" className={s.logo} onClick={closeMenu}>
                    <img
                        src="/nav-logo.webp"
                        alt="Daniil"
                        width="100"
                        height="33"
                        decoding="async"
                    />
                </Link>

                <div className={`${s.links} ${menuOpen ? s.open : ''}`}>
                    <Link
                        to="/"
                        className={`${s.link} ${isActive('/') ? s.activeLink : ''}`}
                        aria-current={isActive('/') ? 'page' : undefined}
                        onClick={closeMenu}
                    >
                        {t.nav.home}
                    </Link>

                    <Link
                        to="/projects"
                        className={`${s.link} ${isActive('/projects') ? s.activeLink : ''}`}
                        aria-current={isActive('/projects') ? 'page' : undefined}
                        onClick={closeMenu}
                    >
                        {t.nav.projects}
                    </Link>

                    <Link
                        to="/services"
                        className={`${s.link} ${isActive('/services') ? s.activeLink : ''}`}
                        aria-current={isActive('/services') ? 'page' : undefined}
                        onClick={closeMenu}
                    >
                        {t.nav.services}
                    </Link>

                    <Link
                        to="/about"
                        className={`${s.link} ${isActive('/about') ? s.activeLink : ''}`}
                        aria-current={isActive('/about') ? 'page' : undefined}
                        onClick={closeMenu}
                    >
                        {t.nav.about}
                    </Link>

                    <Link
                        to="/contact"
                        className={`${s.link} ${isActive('/contact') ? s.activeLink : ''}`}
                        aria-current={isActive('/contact') ? 'page' : undefined}
                        onClick={closeMenu}
                    >
                        {t.nav.contact}
                    </Link>

                    <div className={s.mobileActions}>
                        <div className={s.mobileControls}>
                            <LangSwitch className={s.btns} lang={lang} setLang={setLang} />
                            <ThemeSwitch theme={theme} toggleTheme={toggleTheme} />
                        </div>

                        <Link
                            className={s.talkButton}
                            to="/contact"
                            onClick={closeMenu}
                        >
                            {t.nav.talk} <span aria-hidden="true">→</span>
                        </Link>
                    </div>
                </div>

                <div className={s.desktopActions}>
                    <LangSwitch className={s.btns} lang={lang} setLang={setLang} />
                    <ThemeSwitch theme={theme} toggleTheme={toggleTheme} />

                    <Link className={s.talkButton} to="/contact">
                        {t.nav.talk} <span aria-hidden="true">→</span>
                    </Link>
                </div>

                <button
                    className={`${s.burger} ${menuOpen ? s.active : ''}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                    aria-expanded={menuOpen}
                >
                    <span />
                    <span />
                </button>

            </nav>

            {menuOpen && (
                <div
                    className={s.overlay}
                    onClick={closeMenu}
                />
            )}
        </header>
    )
}

export default Nav
