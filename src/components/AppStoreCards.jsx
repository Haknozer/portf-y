import React from 'react'
import { SiGithub, SiGoogleplay } from 'react-icons/si'
import { HiCode, HiExternalLink, HiTag } from 'react-icons/hi'
import { MdOutlineStorefront } from 'react-icons/md'
import { useLanguage } from '../context/LanguageContext'

function AppStoreCards() {
    const { t } = useLanguage()

    const apps = [
        {
            id: 'cuber-crash',
            name: 'Cuber Crash',
            subtitle: t('apps.cuber_crash.subtitle'),
            icon: '🧊',
            iconImage: `${import.meta.env.BASE_URL}cuber-crash-icon.png`,
            iconBg: 'from-violet-500 to-indigo-700',
            technologies: ['React', 'Three.js', 'Capacitor', 'Firebase'],
            playUrl: 'https://play.google.com/store/apps/details?id=com.hozer.cubercrash',
            image: `${import.meta.env.BASE_URL}cuber-crash.png`
        },
        {
            id: 'photofly',
            name: 'PhotoFly',
            subtitle: t('apps.photofly.subtitle'),
            icon: '✈️',
            iconImage: `${import.meta.env.BASE_URL}photofly-icon.png`,
            iconBg: 'from-sky-400 to-yellow-400',
            technologies: ['Flutter', 'FastAPI', 'PostGIS'],
            playUrl: 'https://play.google.com/store/apps/details?id=com.hozer.photofly',
            image: `${import.meta.env.BASE_URL}photofly.png`
        },
        {
            id: 'chefs-journey',
            name: "Chef's Journey",
            subtitle: t('apps.chefs_journey.subtitle'),
            icon: '👨‍🍳',
            iconImage: `${import.meta.env.BASE_URL}chefs-journey-icon.png`,
            iconBg: 'from-orange-400 to-amber-600',
            technologies: ['Unity', 'C#', 'LevelPlay', 'Unity IAP'],
            closedTesting: true,
            image: `${import.meta.env.BASE_URL}chefs-journey.jpg`
        },
        {
            id: 'catch-and-cook',
            name: 'Catch & Cook',
            subtitle: t('apps.catch_and_cook.subtitle'),
            icon: '🎣',
            iconImage: `${import.meta.env.BASE_URL}catch-and-cook-icon.png`,
            iconBg: 'from-sky-400 to-green-600',
            technologies: ['Unity', 'C#', 'URP', 'Blender'],
            closedTesting: true,
            image: `${import.meta.env.BASE_URL}catch-and-cook.png`
        },
        {
            id: 'masraf-takip',
            name: 'Masraf Takip',
            subtitle: t('apps.masraf_takip.subtitle'),
            icon: '💰',
            iconBg: 'from-yellow-400 to-orange-500',
            technologies: ['Flutter', 'Firebase', 'Dart'],
            githubUrl: 'https://github.com/Haknozer/Masraf-Takip',
            image: `${import.meta.env.BASE_URL}masraf-takip.png`
        },
        {
            id: 'ai-asistan',
            name: 'AI Asistan',
            subtitle: t('apps.ai_asistan.subtitle'),
            icon: '🤖',
            iconBg: 'from-purple-500 to-blue-500',
            technologies: ['Flutter', 'Supabase', 'n8n', 'FastAPI'],
            githubUrl: 'https://github.com/Haknozer/ai_assistan',
            image: `${import.meta.env.BASE_URL}ai-asistan.png`
        },
        {
            id: 'yogunluk-takip',
            name: 'Yoğunluk Takip',
            subtitle: t('apps.yogunluk_takip.subtitle'),
            icon: '🚌',
            iconBg: 'from-green-400 to-teal-500',
            technologies: ['Python', 'YOLO', 'OpenCV'],
            githubUrl: null,
            image: null
        },
        {
            id: 'ghost-ai',
            name: 'Ghost AI',
            subtitle: t('apps.ghost_ai.subtitle'),
            icon: '👻',
            iconBg: 'from-sky-400 to-blue-600',
            technologies: ['React', 'Gemini API', 'Chrome Extension'],
            storeUrl: 'https://chromewebstore.google.com/detail/ghost-ai/ofeoiehecmpoboipjgjhhloipnpnejnj?hl=tr',
            image: `${import.meta.env.BASE_URL}ghost_ai.png`
        }
    ]

    return (
        <div className="grid md:grid-cols-3 gap-6">
            {apps.map((app) => (
                <div
                    key={app.id}
                    className="group relative bg-[#1c1c1e] border border-slate-700/50 rounded-2xl overflow-hidden hover:border-sky-500/30 hover:shadow-[0_0_30px_rgba(56,189,248,0.1)] transition-all duration-300 flex flex-col h-full"
                >
                    {/* Image / Icon Area */}
                    <div className="h-48 w-full overflow-hidden relative">
                        {app.image ? (
                            <img
                                src={app.image}
                                alt={app.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        ) : (
                            <div className={`w-full h-full bg-gradient-to-br ${app.iconBg} flex items-center justify-center`}>
                                <div className="text-6xl drop-shadow-lg">
                                    {app.icon}
                                </div>
                            </div>
                        )}

                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1c1c1e] to-transparent opacity-80" />
                    </div>

                    {/* Content Section */}
                    <div className="p-6 flex-1 flex flex-col -mt-12 relative z-10">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${app.iconBg} p-0.5 shadow-lg mb-4`}>
                            <div className="w-full h-full bg-[#1c1c1e] rounded-[10px] flex items-center justify-center text-xl overflow-hidden">
                                {app.iconImage ? (
                                    <img src={app.iconImage} alt="" className="w-full h-full object-cover" />
                                ) : (
                                    app.icon
                                )}
                            </div>
                        </div>

                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-sky-400 transition-colors">
                            {app.name}
                        </h3>

                        <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-1">
                            {app.subtitle}
                        </p>

                        {/* Technologies */}
                        <div className="mb-6">
                            <div className="flex flex-wrap gap-2">
                                {app.technologies.map((tech, i) => (
                                    <span
                                        key={i}
                                        className="text-xs font-medium text-slate-300 bg-slate-800/80 px-2.5 py-1 rounded-md border border-slate-700/50"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Footer / Link */}
                        <div className="pt-4 border-t border-slate-700/50 mt-auto">
                            {app.playUrl ? (
                                <a
                                    href={app.playUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2 w-full py-2.5 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 hover:border-emerald-500/50 rounded-xl text-emerald-400 hover:text-emerald-300 transition-all duration-300 text-sm font-medium group/btn"
                                >
                                    <SiGoogleplay className="text-base" />
                                    <span>{t('apps.view_play')}</span>
                                    <HiExternalLink className="group-hover/btn:translate-x-1 transition-transform" />
                                </a>
                            ) : app.closedTesting ? (
                                <div className="flex items-center justify-center gap-2 w-full py-2.5 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-400 text-sm font-medium cursor-default">
                                    <SiGoogleplay className="text-base" />
                                    <span>{t('apps.closed_testing')}</span>
                                </div>
                            ) : app.storeUrl ? (
                                <a
                                    href={app.storeUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2 w-full py-2.5 bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 hover:border-sky-500/50 rounded-xl text-sky-400 hover:text-sky-300 transition-all duration-300 text-sm font-medium group/btn"
                                >
                                    <MdOutlineStorefront className="text-lg" />
                                    <span>{t('apps.view_store')}</span>
                                    <HiExternalLink className="group-hover/btn:translate-x-1 transition-transform" />
                                </a>
                            ) : app.githubUrl ? (
                                <a
                                    href={app.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2 w-full py-2.5 bg-slate-800/50 hover:bg-sky-500/10 border border-slate-700 hover:border-sky-500/50 rounded-xl text-slate-300 hover:text-sky-400 transition-all duration-300 text-sm font-medium group/btn"
                                >
                                    <SiGithub className="text-lg" />
                                    <span>{t('apps.view_github')}</span>
                                    <HiExternalLink className="group-hover/btn:translate-x-1 transition-transform" />
                                </a>
                            ) : (
                                <div className="flex items-center justify-center gap-2 w-full py-2.5 bg-slate-800/30 border border-slate-700/30 rounded-xl text-slate-500 text-sm font-medium cursor-not-allowed">
                                    <HiCode className="text-lg" />
                                    <span>{t('apps.private_project')}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default AppStoreCards
