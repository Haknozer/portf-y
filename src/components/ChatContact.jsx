import React, { useState, useEffect } from 'react'
import emailjs from '@emailjs/browser'
import { SiGithub, SiLinkedin } from 'react-icons/si'
import { HiLocationMarker, HiMail, HiPhone } from 'react-icons/hi'
import { useLanguage } from '../context/LanguageContext'

// EmailJS yapılandırma
const EMAILJS_SERVICE_ID = 'service_o3t8s4f'
const EMAILJS_TEMPLATE_ID = 'template_a17bscq'
const EMAILJS_PUBLIC_KEY = 'CmJcE05fM2F1qJ1W3'

function ChatContact({ githubUsername = 'Haknozer' }) {
    const { t } = useLanguage()
    const [formData, setFormData] = useState({ name: '', email: '', message: '' })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [formError, setFormError] = useState('')
    // Initial messages state only runs once, using keys for bot messages
    const [messages, setMessages] = useState([
        { type: 'bot', key: 'contact.chat.bot_greeting' },
        { type: 'bot', key: 'contact.chat.bot_help' }
    ])

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsSubmitting(true)
        setFormError('')

        // Add user message directly (no translation key)
        setMessages(prev => [
            ...prev,
            { type: 'user', text: `${formData.name}: ${formData.message}` }
        ])

        try {
            const now = new Date()
            const timeString = now.toLocaleString('tr-TR', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            })

            const templateParams = {
                name: formData.name,
                from_name: formData.name,
                from_email: formData.email,
                time: timeString,
                message: formData.message,
            }

            await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                templateParams,
                EMAILJS_PUBLIC_KEY
            )

            setMessages(prev => [
                ...prev,
                { type: 'bot', key: 'contact.chat.bot_success' }
            ])
            setFormData({ name: '', email: '', message: '' })

        } catch (error) {
            console.error('Email gönderme hatası:', error)
            setFormError(t('contact.chat.bot_error'))
            setMessages(prev => [
                ...prev,
                { type: 'bot', key: 'contact.chat.bot_error' }
            ])
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="grid md:grid-cols-2 gap-8">
            {/* Chat Window */}
            <div className="bg-[#1c1c1e] rounded-2xl border border-slate-700/50 overflow-hidden">
                {/* Chat Header */}
                <div className="bg-slate-800/50 px-4 py-3 flex items-center gap-3 border-b border-slate-700/50">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center text-xl">
                        🤖
                    </div>
                    <div>
                        <h3 className="font-semibold text-white">Hakan Özer</h3>
                        <p className="text-xs text-green-400">● {t('contact.chat.online')}</p>
                    </div>
                </div>

                {/* Chat Messages */}
                <div className="h-64 md:h-80 overflow-y-auto p-4 space-y-3">
                    {messages.map((msg, i) => (
                        <div
                            key={i}
                            className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div
                                className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${msg.type === 'user'
                                        ? 'bg-sky-500 text-white rounded-br-sm'
                                        : 'bg-slate-800 text-slate-200 rounded-bl-sm'
                                    }`}
                            >
                                {/* If key exists, translate it. Otherwise use raw text (for user messages) */}
                                {msg.key ? t(msg.key) : msg.text}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Chat Input Form */}
                <form onSubmit={handleSubmit} className="border-t border-slate-700/50 p-4 space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                            placeholder={t('contact.chat.placeholder_name')}
                            className="px-3 py-2 bg-slate-800/70 border border-slate-700 rounded-lg text-slate-200 text-sm placeholder-slate-500 focus:outline-none focus:border-sky-500"
                        />
                        <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                            placeholder={t('contact.chat.placeholder_email')}
                            className="px-3 py-2 bg-slate-800/70 border border-slate-700 rounded-lg text-slate-200 text-sm placeholder-slate-500 focus:outline-none focus:border-sky-500"
                        />
                    </div>
                    <div className="flex gap-3">
                        <input
                            type="text"
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            required
                            placeholder={t('contact.chat.placeholder_message')}
                            className="flex-1 px-3 py-2 bg-slate-800/70 border border-slate-700 rounded-lg text-slate-200 text-sm placeholder-slate-500 focus:outline-none focus:border-sky-500"
                        />
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-4 py-2 bg-sky-500 hover:bg-sky-600 rounded-lg text-white text-sm font-medium transition-colors disabled:opacity-50"
                        >
                            {isSubmitting ? t('contact.chat.sending') : '➤'}
                        </button>
                    </div>
                    {formError && (
                        <p className="text-xs text-red-400">{formError}</p>
                    )}
                </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
                {/* Info Cards */}
                <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex items-center gap-4 hover:border-slate-600 transition-colors">
                    <div className="p-3 bg-slate-800/70 rounded-lg">
                        <HiLocationMarker className="text-xl text-sky-400" />
                    </div>
                    <div>
                        <p className="text-xs text-slate-500">{t('contact.chat.location')}</p>
                        <p className="text-slate-200">Istanbul, Turkey</p>
                    </div>
                </div>

                <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex items-center gap-4 hover:border-slate-600 transition-colors">
                    <div className="p-3 bg-slate-800/70 rounded-lg">
                        <HiMail className="text-xl text-sky-400" />
                    </div>
                    <div>
                        <p className="text-xs text-slate-500">Email</p>
                        <a href="mailto:hkanoer@gmail.com" className="text-slate-200 hover:text-sky-400 transition-colors">
                            hkanoer@gmail.com
                        </a>
                    </div>
                </div>

                <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex items-center gap-4 hover:border-slate-600 transition-colors">
                    <div className="p-3 bg-slate-800/70 rounded-lg">
                        <HiPhone className="text-xl text-sky-400" />
                    </div>
                    <div>
                        <p className="text-xs text-slate-500">{t('contact.chat.phone')}</p>
                        <a href="tel:+905377726003" className="text-slate-200 hover:text-sky-400 transition-colors">
                            0537 772 60 03
                        </a>
                    </div>
                </div>

                {/* Social Links */}
                <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
                    <p className="text-xs text-slate-500 mb-3">{t('contact.chat.social')}</p>
                    <div className="flex gap-3">
                        <a
                            href={`https://github.com/${githubUsername}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 bg-slate-800/70 rounded-lg hover:bg-slate-700 transition-colors"
                        >
                            <SiGithub className="text-2xl text-slate-300 hover:text-white" />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/hakan-%C3%B6zer-8bab761b7/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 bg-slate-800/70 rounded-lg hover:bg-slate-700 transition-colors"
                        >
                            <SiLinkedin className="text-2xl text-slate-300 hover:text-white" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ChatContact
