import { useState } from 'react'
import { motion } from 'framer-motion'
import s from './Connect.module.css'
import { useLanguage } from '../i18n/LanguageContext'
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '../motion'

const channelMeta = [
    {
        key: 'Telegram',
        href: 'https://t.me/dleaR1',
        className: s.telegram,
    },
    {
        key: 'Email',
        href: 'mailto:daniiemsanov004@gmail.com',
        className: '',
    },
    {
        key: 'GitHub',
        href: 'https://github.com/daniilyemshanov',
        className: '',
    },
]

const Connect = () => {
    const { t } = useLanguage()
    const [form, setForm] = useState({
        name: '',
        contact: '',
        message: '',
    })
    const [errors, setErrors] = useState({})
    const [status, setStatus] = useState('idle') // 'idle' | 'submitting' | 'sent'

    const handleChange = (e) => {
        const { name, value } = e.target

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }))

        if (errors[name]) {
            setErrors((prev) => ({
                ...prev,
                [name]: '',
            }))
        }
    }

    const validate = () => {
        const next = {}
        if (form.name.trim().length < 2) {
            next.name = t.connect.errors.name
        }
        if (form.contact.trim().length < 3) {
            next.contact = t.connect.errors.contact
        }
        if (form.message.trim().length < 10) {
            next.message = t.connect.errors.message
        }
        return next
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        const nextErrors = validate()
        if (Object.keys(nextErrors).length > 0) {
            setErrors(nextErrors)
            return
        }

        setStatus('submitting')
        setTimeout(() => {
            setStatus('sent')
        }, 400)
    }

    const handleReset = () => {
        setForm({ name: '', contact: '', message: '' })
        setErrors({})
        setStatus('idle')
    }

    return (
        <section className={s.connect} id="contact">
            <div className={s.block}>
                <motion.div
                    className={s.heading}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                    variants={fadeUp}
                >
                    <span className={s.label}>
                        {t.connect.label}
                    </span>

                    <h2>
                        {t.connect.titleLine1}
                        <span>{t.connect.titleLine2}</span>
                    </h2>

                    <p>
                        {t.connect.description}
                    </p>
                </motion.div>

                <motion.div
                    className={s.channels}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                    variants={staggerContainer}
                >
                    {channelMeta.map((channel) => (
                        <motion.a
                            key={channel.key}
                            href={channel.href}
                            target={
                                channel.key === 'Email'
                                    ? undefined
                                    : '_blank'
                            }
                            rel={
                                channel.key === 'Email'
                                    ? undefined
                                    : 'noreferrer'
                            }
                            className={`${s.channel} ${channel.className}`}
                            variants={staggerItem}
                        >
                            <span>{t.connect.channels[channel.key]}</span>
                            <span className={s.arrow}>↗</span>
                        </motion.a>
                    ))}
                </motion.div>

                <div className={s.divider}>
                    <span />
                </div>

                <motion.div
                    className={s.formWrapper}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                    variants={fadeUp}
                >
                    <div className={s.formInfo}>
                        <span className={s.formNumber}>
                            {t.connect.formNumber}
                        </span>

                        <h3>
                            {t.connect.formTitleLine1}
                            <br />
                            <span>{t.connect.formTitleLine2}</span>
                        </h3>

                        <p>
                            {t.connect.formDescription}
                        </p>

                        <div className={s.available}>
                            <span className={s.status} />
                            <span>{t.connect.available}</span>
                        </div>
                    </div>

                    {status === 'sent' ? (
                        <div className={s.successBox} role="status">
                            <span className={s.successBadge}>OK</span>
                            <h4>{t.connect.successTitle}</h4>
                            <p>{t.connect.successText}</p>
                            <div className={s.successActions}>
                                <a
                                    href="https://t.me/dleaR1"
                                    target="_blank"
                                    rel="noreferrer"
                                    className={s.telegramQuick}
                                >
                                    <span>{t.connect.telegramCta}</span>
                                    <span>↗</span>
                                </a>
                                <button
                                    type="button"
                                    className={s.resetBtn}
                                    onClick={handleReset}
                                >
                                    {t.connect.sendAnother}
                                </button>
                            </div>
                        </div>
                    ) : (
                        <form
                            className={s.form}
                            onSubmit={handleSubmit}
                            noValidate
                        >
                            <div className={s.inputGroup}>
                                <label htmlFor="name">
                                    {t.connect.labelName}
                                </label>

                                <div className={`${s.inputWrapper} ${errors.name ? s.inputError : ''}`}>
                                    <span className={s.inputNumber}>
                                        01
                                    </span>

                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        placeholder={t.connect.placeholderName}
                                        value={form.name}
                                        onChange={handleChange}
                                        aria-invalid={Boolean(errors.name)}
                                    />
                                </div>
                                {errors.name && (
                                    <span className={s.errorText} role="alert">
                                        {errors.name}
                                    </span>
                                )}
                            </div>

                            <div className={s.inputGroup}>
                                <label htmlFor="contact-handle">
                                    {t.connect.labelContact}
                                </label>

                                <div className={`${s.inputWrapper} ${errors.contact ? s.inputError : ''}`}>
                                    <span className={s.inputNumber}>
                                        02
                                    </span>

                                    <input
                                        id="contact-handle"
                                        name="contact"
                                        type="text"
                                        placeholder={t.connect.placeholderContact}
                                        value={form.contact}
                                        onChange={handleChange}
                                        aria-invalid={Boolean(errors.contact)}
                                    />
                                </div>
                                {errors.contact && (
                                    <span className={s.errorText} role="alert">
                                        {errors.contact}
                                    </span>
                                )}
                            </div>

                            <div className={s.inputGroup}>
                                <label htmlFor="message">
                                    {t.connect.labelMessage}
                                </label>

                                <div className={`${s.inputWrapper} ${errors.message ? s.inputError : ''}`}>
                                    <span className={s.inputNumber}>
                                        03
                                    </span>

                                    <textarea
                                        id="message"
                                        name="message"
                                        placeholder={t.connect.placeholderMessage}
                                        rows="5"
                                        value={form.message}
                                        onChange={handleChange}
                                        aria-invalid={Boolean(errors.message)}
                                    />
                                </div>
                                {errors.message && (
                                    <span className={s.errorText} role="alert">
                                        {errors.message}
                                    </span>
                                )}
                            </div>

                            <button
                                type="submit"
                                className={s.submit}
                                disabled={status === 'submitting'}
                            >
                                <span>
                                    {status === 'submitting'
                                        ? t.connect.submitting
                                        : t.connect.submit}
                                </span>

                                <span className={s.submitArrow}>
                                    ↗
                                </span>
                            </button>
                        </form>
                    )}
                </motion.div>
            </div>
        </section>
    )
}

export default Connect
