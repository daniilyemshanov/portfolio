import { useState } from 'react'
import { motion } from 'framer-motion'
import s from './Connect.module.css'
import { useLanguage } from '../i18n/LanguageContext'
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '../motion'

const channelMeta = [
    {
        key: 'Telegram',
        href: 'https://t.me/dleaRx',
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

const Connect = ({ headingAs = 'h2' }) => {
    const { t } = useLanguage()
    const HeadingTag = headingAs
    const SubHeading = headingAs === 'h1' ? 'h2' : 'h3'
    const [form, setForm] = useState({
        name: '',
        contact: '',
        message: '',
        website: '',
    })
    const [errors, setErrors] = useState({})
    const [submitError, setSubmitError] = useState('')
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

        if (submitError) {
            setSubmitError('')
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

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (status === 'submitting') return

        const nextErrors = validate()
        if (Object.keys(nextErrors).length > 0) {
            setErrors(nextErrors)
            return
        }

        setStatus('submitting')
        setSubmitError('')

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: form.name.trim(),
                    contact: form.contact.trim(),
                    message: form.message.trim(),
                    website: form.website,
                }),
            })

            const data = await response.json().catch(() => null)

            if (!response.ok || !data?.ok) {
                throw new Error(data?.error || 'Request failed')
            }

            setStatus('sent')
        } catch {
            setStatus('idle')
            setSubmitError(t.connect.errors.submit)
        }
    }

    const handleReset = () => {
        setForm({ name: '', contact: '', message: '', website: '' })
        setErrors({})
        setSubmitError('')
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

                    <HeadingTag>
                        {t.connect.titleLine1}
                        <span>{t.connect.titleLine2}</span>
                    </HeadingTag>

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
                                    : 'noopener noreferrer'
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

                        <SubHeading>
                            {t.connect.formTitleLine1}
                            <br />
                            <span>{t.connect.formTitleLine2}</span>
                        </SubHeading>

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
                            <SubHeading>{t.connect.successTitle}</SubHeading>
                            <p>{t.connect.successText}</p>
                            <div className={s.successActions}>
                                <a
                                    href="https://t.me/dleaRx"
                                    target="_blank"
                                    rel="noopener noreferrer"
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
                            <div className={s.honeypot} aria-hidden="true">
                                <label htmlFor="website">Website</label>
                                <input
                                    id="website"
                                    name="website"
                                    type="text"
                                    tabIndex={-1}
                                    autoComplete="off"
                                    value={form.website}
                                    onChange={handleChange}
                                />
                            </div>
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

                            {submitError && (
                                <p className={s.submitError} role="alert">
                                    {submitError}{' '}
                                    <a
                                        href="https://t.me/dleaRx"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        @dleaRx
                                    </a>
                                </p>
                            )}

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
