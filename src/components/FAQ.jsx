import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import s from './FAQ.module.css'
import { useLanguage } from '../i18n/LanguageContext'
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '../motion'

const FAQ = () => {
    const { t } = useLanguage()
    const [open, setOpen] = useState(0)

    return (
        <section className={s.faq} id="faq">
            <div className={s.block}>
                <motion.div className={s.heading} initial="hidden" whileInView="visible" viewport={viewportOnce} variants={fadeUp}>
                    <span className={s.label}>{t.faq.label}</span>
                    <h2>{t.faq.titleLine1}<span>{t.faq.titleLine2}</span></h2>
                    <p>{t.faq.description}</p>
                </motion.div>

                <motion.div className={s.list} initial="hidden" whileInView="visible" viewport={viewportOnce} variants={staggerContainer}>
                    {t.faq.items.map((item, index) => {
                        const isOpen = open === index
                        return (
                            <motion.div key={item.question} className={`${s.item} ${isOpen ? s.active : ''}`} variants={staggerItem}>
                                <button className={s.question} onClick={() => setOpen(isOpen ? -1 : index)} aria-expanded={isOpen}>
                                    <span className={s.number}>{String(index + 1).padStart(2, '0')}</span>
                                    <span>{item.question}</span>
                                    <span className={s.icon}>{isOpen ? '−' : '+'}</span>
                                </button>
                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div className={s.answer} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
                                            <p>{item.answer}</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        )
                    })}
                </motion.div>
            </div>
        </section>
    )
}

export default FAQ
