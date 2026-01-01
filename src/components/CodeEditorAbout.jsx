import React, { useState, useEffect } from 'react'
import { SiVisualstudiocode } from 'react-icons/si'
import { HiFolder, HiDocumentText } from 'react-icons/hi'
import { useLanguage } from '../context/LanguageContext'

function CodeEditorAbout({ age }) {
    const { language } = useLanguage()
    const [activeTab, setActiveTab] = useState('about_me.json')
    const [typingComplete, setTypingComplete] = useState(false)

    // Typing animation
    useEffect(() => {
        const timer = setTimeout(() => setTypingComplete(true), 1500)
        return () => clearTimeout(timer)
    }, [])

    // Basitleştirilmiş JSON render
    const renderJSONLine = (line, lineNum) => {
        // Syntax highlighting için regex
        const parts = []
        let remaining = line

        // Key: "xxx"
        const keyMatch = remaining.match(/^(\s*)"([^"]+)"(:)/)
        if (keyMatch) {
            parts.push(<span key="space" className="text-slate-300">{keyMatch[1]}</span>)
            parts.push(<span key="quote1" className="text-slate-400">"</span>)
            parts.push(<span key="key" className="text-cyan-400">{keyMatch[2]}</span>)
            parts.push(<span key="quote2" className="text-slate-400">"</span>)
            parts.push(<span key="colon" className="text-slate-300">{keyMatch[3]}</span>)
            remaining = remaining.slice(keyMatch[0].length)
        }

        // String value: "xxx"
        const stringMatch = remaining.match(/^\s*"([^"]*)"(.*)$/)
        if (stringMatch) {
            parts.push(<span key="valspace" className="text-slate-300"> </span>)
            parts.push(<span key="valquote1" className="text-slate-400">"</span>)
            parts.push(<span key="value" className="text-emerald-400">{stringMatch[1]}</span>)
            parts.push(<span key="valquote2" className="text-slate-400">"</span>)
            parts.push(<span key="rest" className="text-slate-300">{stringMatch[2]}</span>)
            remaining = ''
        }

        // Number value
        const numMatch = remaining.match(/^\s*(\d+)(.*)$/)
        if (numMatch) {
            parts.push(<span key="numspace" className="text-slate-300"> </span>)
            parts.push(<span key="num" className="text-orange-400">{numMatch[1]}</span>)
            parts.push(<span key="numrest" className="text-slate-300">{numMatch[2]}</span>)
            remaining = ''
        }

        // Brackets
        if (remaining) {
            const colored = remaining
                .replace(/\{/g, '⟨BRACE_OPEN⟩')
                .replace(/\}/g, '⟨BRACE_CLOSE⟩')
                .replace(/\[/g, '⟨BRACKET_OPEN⟩')
                .replace(/\]/g, '⟨BRACKET_CLOSE⟩')

            parts.push(
                <span key="remaining" className="text-slate-300">
                    {colored
                        .split(/⟨(BRACE_OPEN|BRACE_CLOSE|BRACKET_OPEN|BRACKET_CLOSE)⟩/)
                        .map((part, i) => {
                            if (part === 'BRACE_OPEN') return <span key={i} className="text-yellow-400">{'{'}</span>
                            if (part === 'BRACE_CLOSE') return <span key={i} className="text-yellow-400">{'}'}</span>
                            if (part === 'BRACKET_OPEN') return <span key={i} className="text-purple-400">{'['}</span>
                            if (part === 'BRACKET_CLOSE') return <span key={i} className="text-purple-400">{']'}</span>
                            return part
                        })
                    }
                </span>
            )
        }

        return parts.length > 0 ? parts : <span className="text-slate-300">{line}</span>
    }

    const tabs = [
        { name: 'about_me.json', icon: '📄' },
    ]

    // JSON satırları
    const jsonLines = language === 'tr' ? [
        '{',
        '  "personal": {',
        `    "name": "Hakan Özer",`,
        `    "age": ${age},`,
        '    "location": "Istanbul, Turkey",',
        '    "email": "hkanoer@gmail.com",',
        '    "role": ["Full Stack Developer", "Data Science"]',
        '  },',
        '  "education": {',
        '    "university": "Selçuk Üniversitesi",',
        '    "department": "Bilgisayar Mühendisliği",',
        '    "period": "2022 - 2026"',
        '  },',
        '  "experience": [',
        '    {',
        '      "company": "ERP Yazılım Danışmanlık",',
        '      "role": "Bilgisayar Mühendisi Stajyeri",',
        '      "period": "Haziran 2025 - Eylül 2025"',
        '    },',
        '    {',
        '      "company": "INDATA Teknoloji",',
        '      "role": "Yazılım Geliştirme Stajyeri",',
        '      "period": "2020 - 2021"',
        '    }',
        '  ]',
        '}'
    ] : [
        '{',
        '  "personal": {',
        `    "name": "Hakan Özer",`,
        `    "age": ${age},`,
        '    "location": "Istanbul, Turkey",',
        '    "email": "hkanoer@gmail.com",',
        '    "role": ["Full Stack Developer", "Data Science"]',
        '  },',
        '  "education": {',
        '    "university": "Selcuk University",',
        '    "department": "Computer Engineering",',
        '    "period": "2022 - 2026"',
        '  },',
        '  "experience": [',
        '    {',
        '      "company": "ERP Software Consultancy",',
        '      "role": "Computer Engineering Intern",',
        '      "period": "June 2025 - September 2025"',
        '    },',
        '    {',
        '      "company": "INDATA Technology",',
        '      "role": "Software Development Intern",',
        '      "period": "2020 - 2021"',
        '    }',
        '  ]',
        '}'
    ]

    return (
        <div className="w-full max-w-4xl mx-auto rounded-lg overflow-hidden border border-slate-700/50 shadow-2xl bg-[#1e1e1e]">
            {/* VS Code Title Bar */}
            <div className="bg-[#323233] px-4 py-2 flex items-center justify-between border-b border-slate-700/50">
                <div className="flex items-center gap-2">
                    {/* MacOS buttons */}
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                </div>
                <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <SiVisualstudiocode className="text-blue-400" />
                    <span>about_me.json - Visual Studio Code</span>
                </div>
                <div className="w-16" />
            </div>

            {/* Tab Bar */}
            <div className="bg-[#252526] flex items-center border-b border-slate-700/50">
                {tabs.map((tab) => (
                    <div
                        key={tab.name}
                        className={`flex items-center gap-2 px-4 py-2 text-sm cursor-pointer border-r border-slate-700/30 ${activeTab === tab.name
                            ? 'bg-[#1e1e1e] text-white border-t-2 border-t-blue-500'
                            : 'text-slate-400 hover:bg-[#2d2d2d]'
                            }`}
                        onClick={() => setActiveTab(tab.name)}
                    >
                        <span>{tab.icon}</span>
                        <span>{tab.name}</span>
                        <span className="text-slate-500 hover:text-white ml-2">×</span>
                    </div>
                ))}
            </div>

            {/* Editor Area */}
            <div className="flex">
                {/* Sidebar */}
                <div className="w-12 bg-[#252526] border-r border-slate-700/30 py-3 hidden md:flex flex-col items-center gap-4">
                    <HiDocumentText className="text-slate-400 text-xl hover:text-white cursor-pointer" />
                    <HiFolder className="text-slate-400 text-xl hover:text-white cursor-pointer" />
                </div>

                {/* Code Area */}
                <div className="flex-1 bg-[#1e1e1e] p-4 font-mono text-sm overflow-x-auto">
                    <div className="flex">
                        {/* Line Numbers */}
                        <div className="text-slate-500 text-right pr-4 select-none border-r border-slate-700/30 mr-4">
                            {jsonLines.map((_, i) => (
                                <div key={i} className="leading-6">
                                    {i + 1}
                                </div>
                            ))}
                        </div>

                        {/* Code Content */}
                        <div className="flex-1">
                            {jsonLines.map((line, i) => (
                                <div
                                    key={i}
                                    className={`leading-6 whitespace-pre ${!typingComplete && i > jsonLines.length * 0.7
                                        ? 'opacity-0'
                                        : 'opacity-100'
                                        } transition-opacity duration-300`}
                                    style={{
                                        transitionDelay: typingComplete ? '0ms' : `${i * 50}ms`
                                    }}
                                >
                                    {renderJSONLine(line, i)}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Status Bar */}
            <div className="bg-[#007acc] px-4 py-1 flex items-center justify-between text-white text-xs">
                <div className="flex items-center gap-4">
                    <span>📄 JSON</span>
                    <span>UTF-8</span>
                </div>
                <div className="flex items-center gap-4">
                    <span>Ln 1, Col 1</span>
                    <span>Spaces: 2</span>
                </div>
            </div>
        </div>
    )
}

export default CodeEditorAbout
