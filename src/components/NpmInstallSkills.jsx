import React, { useState, useEffect, useRef } from 'react'
import { SiFlutter, SiHtml5, SiTailwindcss, SiFastapi, SiMysql, SiCsharp, SiPython, SiTensorflow, SiPandas, SiNumpy, SiOpencv, SiGit, SiGithub, SiVisualstudiocode, SiDocker, SiFirebase, SiSupabase, SiGooglecloud } from 'react-icons/si'
import { HiServer, HiCode, HiChip, HiEye } from 'react-icons/hi'
import { useLanguage } from '../context/LanguageContext'

function NpmInstallSkills() {
    const { t } = useLanguage()
    const [installedPackages, setInstalledPackages] = useState([])
    const [currentInstalling, setCurrentInstalling] = useState(null)
    const [installComplete, setInstallComplete] = useState(false)
    const [started, setStarted] = useState(false)
    const terminalRef = useRef(null)

    const allPackages = [
        // Frontend
        { name: 'flutter', version: '3.16.0', category: 'frontend', icon: SiFlutter, color: 'text-cyan-400' },
        { name: 'html5', version: '5.0.0', category: 'frontend', icon: SiHtml5, color: 'text-orange-400' },
        { name: 'tailwindcss', version: '3.4.0', category: 'frontend', icon: SiTailwindcss, color: 'text-cyan-400' },
        // Backend
        { name: 'fastapi', version: '0.109.0', category: 'backend', icon: SiFastapi, color: 'text-emerald-400' },
        { name: 'mysql', version: '8.0.35', category: 'backend', icon: SiMysql, color: 'text-blue-400' },
        { name: 'csharp', version: '12.0.0', category: 'backend', icon: SiCsharp, color: 'text-violet-400' },
        // AI & Data
        { name: 'python', version: '3.12.0', category: 'ai-data', icon: SiPython, color: 'text-yellow-400' },
        { name: 'tensorflow', version: '2.15.0', category: 'ai-data', icon: SiTensorflow, color: 'text-orange-500' },
        { name: 'yolo', version: '8.0.0', category: 'ai-data', icon: HiEye, color: 'text-red-400' },
        { name: 'scikit-learn', version: '1.3.2', category: 'ai-data', icon: HiChip, color: 'text-orange-400' },
        { name: 'pandas', version: '2.1.4', category: 'ai-data', icon: SiPandas, color: 'text-blue-500' },
        { name: 'numpy', version: '1.26.2', category: 'ai-data', icon: SiNumpy, color: 'text-blue-400' },
        { name: 'opencv', version: '4.8.1', category: 'ai-data', icon: SiOpencv, color: 'text-green-500' },
        // Tools
        { name: 'git', version: '2.43.0', category: 'tools', icon: SiGit, color: 'text-orange-400' },
        { name: 'github', version: '1.0.0', category: 'tools', icon: SiGithub, color: 'text-slate-100' },
        { name: 'vscode', version: '1.85.0', category: 'tools', icon: SiVisualstudiocode, color: 'text-sky-400' },
        { name: 'docker', version: '24.0.7', category: 'tools', icon: SiDocker, color: 'text-blue-500' },
        { name: 'n8n', version: '1.22.0', category: 'tools', icon: HiServer, color: 'text-orange-500' },
        { name: 'firebase', version: '13.0.0', category: 'tools', icon: SiFirebase, color: 'text-orange-400' },
        { name: 'supabase', version: '2.39.0', category: 'tools', icon: SiSupabase, color: 'text-emerald-400' },
        { name: 'gcloud', version: '458.0.0', category: 'tools', icon: SiGooglecloud, color: 'text-blue-400' },
    ]

    // Scroll to bottom
    useEffect(() => {
        if (terminalRef.current) {
            terminalRef.current.scrollTop = terminalRef.current.scrollHeight
        }
    }, [installedPackages, currentInstalling])

    // Start installation when component is in view
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !started) {
                    setStarted(true)
                    startInstallation()
                }
            },
            { threshold: 0.3 }
        )

        if (terminalRef.current) {
            observer.observe(terminalRef.current)
        }

        return () => observer.disconnect()
    }, [started])

    const startInstallation = async () => {
        for (let i = 0; i < allPackages.length; i++) {
            const pkg = allPackages[i]
            setCurrentInstalling(pkg)

            // Random delay between 100-300ms
            await new Promise(resolve => setTimeout(resolve, 100 + Math.random() * 200))

            setInstalledPackages(prev => [...prev, pkg])
            setCurrentInstalling(null)
        }

        setInstallComplete(true)
    }

    const resetInstallation = () => {
        setInstalledPackages([])
        setCurrentInstalling(null)
        setInstallComplete(false)
        setTimeout(() => startInstallation(), 500)
    }

    const getCategoryColor = (category) => {
        switch (category) {
            case 'frontend': return 'text-sky-400'
            case 'backend': return 'text-emerald-400'
            case 'ai-data': return 'text-purple-400'
            case 'tools': return 'text-amber-400'
            default: return 'text-slate-400'
        }
    }

    const getCategoryName = (category) => {
        return t(`skills.categories.${category}`)
    }

    return (
        <div className="w-full max-w-4xl mx-auto rounded-lg overflow-hidden border border-slate-700/50 shadow-2xl">
            {/* Terminal Header */}
            <div className="bg-[#1e1e1e] px-4 py-3 flex items-center justify-between border-b border-slate-700/50">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="text-slate-400 text-sm font-mono">
                    {t('skills.npm_command')}
                </div>
                <button
                    onClick={resetInstallation}
                    className="text-slate-500 hover:text-white text-xs px-2 py-1 rounded hover:bg-slate-700 transition-colors"
                >
                    ↻ {t('skills.reload')}
                </button>
            </div>

            {/* Terminal Body */}
            <div
                ref={terminalRef}
                className="bg-[#0d1117] p-4 md:p-6 font-mono text-sm h-[400px] md:h-[450px] overflow-y-auto"
            >
                {/* Command */}
                <div className="flex items-center gap-2 mb-4">
                    <span className="text-green-400">$</span>
                    <span className="text-white">{t('skills.npm_command')}</span>
                </div>

                {/* Installing message */}
                <div className="text-slate-400 mb-4">
                    <p>📦 {t('skills.installing')}</p>
                    <p className="text-slate-500 text-xs mt-1">{t('skills.resolving')}</p>
                </div>

                {/* Package tree */}
                <div className="space-y-1">
                    {installedPackages.map((pkg, index) => {
                        const isLast = index === installedPackages.length - 1 && !currentInstalling
                        const Icon = pkg.icon

                        return (
                            <div key={pkg.name} className="flex items-center gap-2 animate-fade-in">
                                <span className="text-slate-600 w-4">{isLast ? '└' : '├'}──</span>
                                <Icon className={`${pkg.color} text-base`} />
                                <span className={getCategoryColor(pkg.category)}>
                                    {pkg.name}
                                </span>
                                <span className="text-slate-500">@{pkg.version}</span>
                                <span className="text-green-500 ml-2">✓</span>
                            </div>
                        )
                    })}

                    {/* Currently installing */}
                    {currentInstalling && (
                        <div className="flex items-center gap-2">
                            <span className="text-slate-600 w-4">├──</span>
                            <currentInstalling.icon className={`${currentInstalling.color} text-base animate-pulse`} />
                            <span className={getCategoryColor(currentInstalling.category)}>
                                {currentInstalling.name}
                            </span>
                            <span className="text-slate-500">@{currentInstalling.version}</span>
                            <span className="text-yellow-500 ml-2 animate-spin">⟳</span>
                        </div>
                    )}
                </div>

                {/* Installation complete */}
                {installComplete && (
                    <div className="mt-6 space-y-2 border-t border-slate-700/50 pt-4">
                        <p className="text-green-400">
                            ✅ {allPackages.length} {t('skills.success')}
                        </p>
                        <p className="text-slate-400 text-xs">
                            {allPackages.length} {t('skills.added')}
                        </p>

                        {/* Summary by category */}
                        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
                            {['frontend', 'backend', 'ai-data', 'tools'].map(cat => {
                                const count = allPackages.filter(p => p.category === cat).length
                                return (
                                    <div key={cat} className="bg-slate-800/50 rounded-lg p-3 text-center">
                                        <div className={`text-lg font-bold ${getCategoryColor(cat)}`}>
                                            {count}
                                        </div>
                                        <div className="text-slate-400 text-xs">
                                            {getCategoryName(cat)}
                                        </div>
                                    </div>
                                )
                            })}
                        </div>

                        {/* Ready message */}
                        <div className="mt-4 flex items-center gap-2">
                            <span className="text-green-400">$</span>
                            <span className="text-white">hakan-skills --ready</span>
                            <span className="w-2 h-4 bg-green-400 animate-pulse" />
                        </div>
                    </div>
                )}
            </div>

            {/* Status Bar */}
            <div className="bg-[#007acc] px-4 py-1 flex items-center justify-between text-white text-xs">
                <div className="flex items-center gap-4">
                    <span>📦 npm</span>
                    <span>v10.2.0</span>
                </div>
                <div className="flex items-center gap-4">
                    <span>{installedPackages.length}/{allPackages.length} paket</span>
                    <span>{installComplete ? '✓ ' + t('skills.ready') : '⟳ ...'}</span>
                </div>
            </div>
        </div>
    )
}

export default NpmInstallSkills
