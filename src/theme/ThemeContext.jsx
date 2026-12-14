import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext(null)

const STORAGE_KEY = 'theme'

export const getInitialTheme = () => {
    if (typeof window === 'undefined') return 'dark'

    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'light' || saved === 'dark') return saved

    return 'dark'
}

export const applyTheme = (theme) => {
    if (typeof document === 'undefined') return
    document.documentElement.setAttribute('data-theme', theme)
}

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState(getInitialTheme)

    useEffect(() => {
        window.localStorage.setItem(STORAGE_KEY, theme)
        applyTheme(theme)
    }, [theme])

    const value = {
        theme,
        setTheme,
        toggleTheme: () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark')),
    }

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    )
}

export const useTheme = () => {
    const context = useContext(ThemeContext)

    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider')
    }

    return context
}
