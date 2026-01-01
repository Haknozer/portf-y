import React, { createContext, useState, useContext } from 'react'
import translations from '../constants/translations'

const LanguageContext = createContext()

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('tr') // Default language is Turkish

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'tr' ? 'en' : 'tr')
    }

    const t = (key) => {
        // keys is a string like "header.title"
        const keys = key.split('.')
        let value = translations[language]

        for (const k of keys) {
            if (value && value[k]) {
                value = value[k]
            } else {
                return key // Return key if not found
            }
        }

        return value
    }

    const value = {
        language,
        toggleLanguage,
        t
    }

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    )
}

export const useLanguage = () => {
    const context = useContext(LanguageContext)
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider')
    }
    return context
}
