import React, { useState, useEffect } from 'react'
import Starfield from './components/Starfield'
import TerminalProjects from './components/TerminalProjects'
import CodeEditorAbout from './components/CodeEditorAbout'
import NpmInstallSkills from './components/NpmInstallSkills'
import AppStoreCards from './components/AppStoreCards'
import ChatContact from './components/ChatContact'
import emailjs from '@emailjs/browser'
import { LanguageProvider, useLanguage } from './context/LanguageContext'
import { HiUser, HiCalendar, HiLocationMarker, HiMail, HiChevronDown, HiChevronRight, HiServer, HiCode, HiChip, HiEye, HiPhone } from 'react-icons/hi'
import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiNodedotjs,
  SiNextdotjs,
  SiTypescript,
  SiGit,
  SiGithub,
  SiVisualstudiocode,
  SiFlutter,
  SiFastapi,
  SiFirebase,
  SiMysql,
  SiPython,
  SiTensorflow,
  SiPandas,
  SiNumpy,
  SiOpencv,
  SiDocker,
  SiSupabase,
  SiGooglecloud,
  SiLinkedin,
  SiCsharp,
} from 'react-icons/si'

function PortfolioContent() {
  const { t, language, toggleLanguage } = useLanguage()
  const birthYear = 2003
  const currentYear = new Date().getFullYear()
  const age = currentYear - birthYear

  const frontendSkills = [
    {
      id: 'flutter',
      title: 'Flutter',
      icon: <SiFlutter />,
      iconColor: 'text-cyan-400',
    },
    {
      id: 'html',
      title: 'HTML5',
      icon: <SiHtml5 />,
      iconColor: 'text-orange-400',
    },
    {
      id: 'tailwind',
      title: 'Tailwind CSS',
      icon: <SiTailwindcss />,
      iconColor: 'text-cyan-400',
    },
  ]

  const backendSkills = [
    {
      id: 'fastapi',
      title: 'FastAPI',
      icon: <SiFastapi />,
      iconColor: 'text-emerald-400',
    },
    {
      id: 'mysql',
      title: 'MySQL',
      icon: <SiMysql />,
      iconColor: 'text-blue-400',
    },
    {
      id: 'rest',
      title: 'REST API',
      icon: <HiServer />,
      iconColor: 'text-purple-400',
    },
    {
      id: 'csharp',
      title: 'C#',
      icon: <SiCsharp />,
      iconColor: 'text-violet-400',
    },
  ]

  const aiDataSkills = [
    {
      id: 'python',
      title: 'Python',
      icon: <SiPython />,
      iconColor: 'text-yellow-400',
    },
    {
      id: 'tensorflow',
      title: 'TensorFlow',
      icon: <SiTensorflow />,
      iconColor: 'text-orange-500',
    },
    {
      id: 'yolo',
      title: 'YOLO',
      icon: <HiEye />,
      iconColor: 'text-red-400',
    },
    {
      id: 'scikit-learn',
      title: 'scikit-learn',
      icon: <HiChip />,
      iconColor: 'text-orange-400',
    },
    {
      id: 'pandas',
      title: 'pandas',
      icon: <SiPandas />,
      iconColor: 'text-blue-500',
    },
    {
      id: 'numpy',
      title: 'numpy',
      icon: <SiNumpy />,
      iconColor: 'text-blue-400',
    },
    {
      id: 'opencv',
      title: 'OpenCV',
      icon: <SiOpencv />,
      iconColor: 'text-green-500',
    },
  ]

  const toolSkills = [
    {
      id: 'git',
      title: 'Git',
      icon: <SiGit />,
      iconColor: 'text-orange-400',
    },
    {
      id: 'github',
      title: 'GitHub',
      icon: <SiGithub />,
      iconColor: 'text-slate-100',
    },
    {
      id: 'vscode',
      title: 'VS Code',
      icon: <SiVisualstudiocode />,
      iconColor: 'text-sky-400',
    },
    {
      id: 'docker',
      title: 'Docker',
      icon: <SiDocker />,
      iconColor: 'text-blue-500',
    },
    {
      id: 'firebase',
      title: 'Firebase',
      icon: <SiFirebase />,
      iconColor: 'text-orange-400',
    },
    {
      id: 'supabase',
      title: 'Supabase',
      icon: <SiSupabase />,
      iconColor: 'text-emerald-400',
    },
    {
      id: 'googlecloud',
      title: 'Google Cloud',
      icon: <SiGooglecloud />,
      iconColor: 'text-blue-400',
    },
    {
      id: 'cursor',
      title: 'Cursor',
      icon: <HiCode />,
      iconColor: 'text-purple-400',
    },
  ]

  const skillCategories = [
    {
      id: 'frontend',
      title: 'Frontend',
      color: 'sky',
      dotColor: 'bg-sky-500',
      lineFrom: 'from-sky-500/60',
      items: ['Flutter', 'HTML5', 'Tailwind CSS'],
    },
    {
      id: 'backend',
      title: 'Backend',
      color: 'emerald',
      dotColor: 'bg-emerald-500',
      lineFrom: 'from-emerald-500/60',
      items: ['FastAPI', 'MySQL', 'REST API'],
    },
    {
      id: 'ai-data',
      title: 'AI & Data',
      color: 'purple',
      dotColor: 'bg-purple-500',
      lineFrom: 'from-purple-500/60',
      items: ['Python', 'TensorFlow', 'YOLO', 'scikit-learn', 'pandas', 'numpy', 'OpenCV'],
    },
    {
      id: 'tools',
      title: 'Tools',
      color: 'amber',
      dotColor: 'bg-amber-500',
      lineFrom: 'from-amber-500/60',
      items: ['Git', 'GitHub', 'VS Code', 'Docker', 'Firebase', 'Supabase', 'Google Cloud', 'Cursor'],
    },
  ]

  const [openCategory, setOpenCategory] = useState('frontend')
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)
  const [apiError, setApiError] = useState(null)
  const [selectedFilter, setSelectedFilter] = useState('All')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  // EmailJS ayarları - Bu değerleri EmailJS dashboard'dan alacaksınız
  const EMAILJS_SERVICE_ID = 'service_uh8jxjd' // EmailJS Service ID'nizi buraya yazın
  const EMAILJS_TEMPLATE_ID = 'template_udppxlp' // EmailJS Template ID'nizi buraya yazın
  const EMAILJS_PUBLIC_KEY = 'JNyS7CmojsODCnf-h' // EmailJS Public Key'inizi buraya yazın

  // GitHub kullanıcı adını buraya ekleyin
  const githubUsername = 'haknozer' // GitHub kullanıcı adınızı buraya yazın
  // Opsiyonel: GitHub Personal Access Token (rate limit'i artırmak için)
  // Token oluşturmak için: https://github.com/settings/tokens
  // Sadece 'public_repo' scope'u yeterli
  const githubToken = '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' // Token'ınızı buraya yazın (opsiyonel)

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        setLoading(true)
        setApiError(null)

        const headers = {}
        if (githubToken) {
          headers['Authorization'] = `token ${githubToken}`
        }

        const apiUrl = `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=30&type=all`

        const response = await fetch(apiUrl, { headers })

        if (response.ok) {
          const data = await response.json()
          console.log('GitHub API - Toplam repo:', data.length)
          setRepos(data)
        } else if (response.status === 403) {
          const errorData = await response.json().catch(() => ({}))
          if (errorData.message?.includes('rate limit')) {
            setApiError('GitHub API rate limit aşıldı. Birkaç dakika sonra tekrar deneyin veya Personal Access Token ekleyin.')
          } else {
            setApiError('GitHub API erişim hatası. Token kontrol edin.')
          }
          setRepos([])
        } else if (response.status === 404) {
          setApiError('Kullanıcı bulunamadı. GitHub kullanıcı adını kontrol edin.')
          setRepos([])
        } else {
          const errorData = await response.json().catch(() => ({}))
          console.error('GitHub API hatası:', response.status, errorData)
          setApiError(`GitHub API hatası: ${response.status}`)
          setRepos([])
        }
      } catch (error) {
        console.error('Repolar yüklenirken hata:', error)
        setApiError('Bağlantı hatası. İnternet bağlantınızı kontrol edin.')
        setRepos([])
      } finally {
        setLoading(false)
      }
    }

    if (githubUsername) {
      fetchRepos()
    } else {
      setLoading(false)
    }
  }, [githubUsername, githubToken])

  // Scroll spy - Hangi bölümde olduğumuzu takip et
  useEffect(() => {
    const sections = ['hero', 'about', 'skills', 'apps', 'projects', 'contact']

    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3 // Viewport'un üçte biri
      let currentSection = 'hero'

      // Her bölüm için kontrol et
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i])
        if (section) {
          const rect = section.getBoundingClientRect()
          const sectionTop = window.scrollY + rect.top
          const sectionBottom = sectionTop + rect.height

          // Scroll pozisyonu bu bölümün içindeyse
          if (scrollPosition >= sectionTop && scrollPosition <= sectionBottom) {
            currentSection = sections[i]
            break
          }
        }
      }

      setActiveSection(currentSection)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // İlk yüklemede kontrol et

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Bölüme scroll etme fonksiyonu
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      if (sectionId === 'hero') {
        // Hero için en üste git
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        })
      } else if (sectionId === 'apps') {
        // Uygulamalar bölümü için daha fazla offset (aşağıya kayması için)
        const elementTop = element.offsetTop
        const offset = 80 // Aşağıya kayması için pozitif offset
        window.scrollTo({
          top: elementTop + offset,
          behavior: 'smooth'
        })
      } else {
        // Diğer bölümler için scroll-mt kullan (CSS ile ayarlanmış)
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })
      }
    }
  }

  const sections = [
    { id: 'hero', label: t('header.about') },
    { id: 'about', label: t('header.about') },
    { id: 'skills', label: t('header.skills') },
    { id: 'apps', label: t('header.apps') },
    { id: 'projects', label: t('header.projects') },
    { id: 'contact', label: t('header.contact') },
  ]

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Siyah arka plan + hareketli beyaz noktalar */}
      <Starfield />

      {/* Dil Değiştirme Butonu */}
      <div className="fixed top-6 right-6 z-[100]">
        <button
          onClick={() => {
            console.log('Language toggled')
            toggleLanguage()
          }}
          className="px-4 py-2 bg-slate-800/90 hover:bg-slate-700 border border-slate-600 rounded-lg text-white font-bold transition-all shadow-lg cursor-pointer hover:scale-105 active:scale-95"
        >
          {language === 'tr' ? 'EN' : 'TR'}
        </button>
      </div>

      {/* Sağ Taraf Navigasyon Menüsü */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:block">
        <div className="flex flex-col items-center gap-3 p-4 bg-slate-900/80 backdrop-blur-sm border border-slate-800/70 rounded-full">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className={`relative group transition-all duration-300 ${activeSection === section.id
                ? 'scale-110'
                : 'scale-100 hover:scale-105'
                }`}
              aria-label={section.label}
            >
              <div
                className={`w-3 h-3 rounded-full transition-all duration-300 ${activeSection === section.id
                  ? 'bg-sky-500 shadow-[0_0_12px_rgba(56,189,248,0.6)] scale-125'
                  : 'bg-slate-600 hover:bg-slate-500'
                  }`}
              />
              {/* Tooltip */}
              <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="bg-slate-800 text-slate-200 text-xs px-2 py-1 rounded whitespace-nowrap">
                  {section.label}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* İlk ekranda görünen başlık (Hero) */}
      <div id="hero" className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="text-center space-y-8">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            <span className="block mb-3">{t('hero.greeting')}</span>
            <span className="block glow-text text-5xl md:text-7xl lg:text-8xl">
              Hakan ÖZER
            </span>
          </h1>

          {/* Alan kartları */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6">
            <div className="px-8 py-4 md:px-10 md:py-5 border border-slate-700/60 bg-sky-500/15 text-sky-300 rounded-md shadow-[0_0_25px_rgba(56,189,248,0.25)] backdrop-blur-sm transform transition-transform duration-200 hover:scale-105">
              <span className="text-lg md:text-xl font-bold tracking-wide">
                {t('hero.role')}
              </span>
            </div>
            <div className="px-8 py-4 md:px-10 md:py-5 border border-slate-700/60 bg-emerald-500/15 text-emerald-300 rounded-md shadow-[0_0_25px_rgba(16,185,129,0.25)] backdrop-blur-sm transform transition-transform duration-200 hover:scale-105">
              <span className="text-lg md:text-xl font-bold tracking-wide">
                Data Science
              </span>
            </div>
          </div>

          <p className="max-w-2xl mx-auto text-sm md:text-base text-slate-300 font-bold">
            {t('about.desc_main')}
          </p>

          {/* Aksiyon butonları */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2">
            <button
              onClick={() => scrollToSection('projects')}
              className="px-6 py-2.5 rounded-lg border border-sky-400/70 bg-gradient-to-r from-sky-500 via-sky-400 to-fuchsia-500 text-white text-sm md:text-base font-semibold shadow-[0_0_20px_rgba(56,189,248,0.35)] hover:from-sky-400 hover:via-sky-300 hover:to-fuchsia-400 transition-colors"
            >
              {t('hero.cta_projects')}
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-6 py-2.5 rounded-lg border border-slate-600/80 text-sm md:text-base font-semibold text-slate-200 hover:border-sky-500/80 hover:text-sky-300 transition-colors"
            >
              {t('hero.cta_contact')}
            </button>
          </div>
        </div>
      </div>

      {/* Hakkımda Bölümü */}
      <section id="about" className="relative z-10 px-4 py-16 md:py-20 scroll-mt-0">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">{t('about.title')}</h2>
            <div className="h-px w-16 mx-auto bg-slate-600/80" />
            <p className="text-slate-400 text-sm mt-4">
              {t('about.subtitle')}
            </p>
            <p className="text-slate-300 text-base mt-4 max-w-2xl mx-auto leading-relaxed">
              {t('about.desc_main')}
            </p>
          </div>

          {/* VS Code Style About */}
          <CodeEditorAbout age={age} />
        </div>
      </section>

      {/* Teknik Bilgilerim Bölümü */}
      <section id="skills" className="relative z-10 px-4 py-16 md:py-20 scroll-mt-0">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">{t('skills.title')}</h2>
            <div className="h-px w-16 mx-auto bg-slate-600/80" />
            <p className="text-slate-400 text-sm mt-4">
              {t('skills.subtitle')}
            </p>
          </div>

          {/* NPM Install Animation */}
          <NpmInstallSkills />
        </div>
      </section>

      {/* Uygulamalarım Bölümü */}
      <section id="apps" className="relative z-10 px-4 py-16 md:py-20 scroll-mt-0">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">{t('apps.title')}</h2>
            <div className="h-px w-16 mx-auto bg-slate-600/80" />
            <p className="text-slate-400 text-sm mt-4">
              {t('apps.subtitle')}
            </p>
          </div>

          {/* App Store Style Cards */}
          <AppStoreCards />
        </div>
      </section>

      {/* Projelerim Bölümü */}
      <section id="projects" className="relative z-10 px-4 py-16 md:py-20 scroll-mt-0">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">{t('projects.title')}</h2>
            <div className="h-px w-16 mx-auto bg-slate-600/80" />
            <p className="text-slate-400 text-sm mt-4">
              {t('projects.subtitle')}
            </p>
          </div>

          {/* Interactive Terminal */}
          <TerminalProjects
            repos={repos}
            loading={loading}
            apiError={apiError}
            githubUsername={githubUsername}
          />
        </div>
      </section>

      {/* İletişim Bölümü */}
      <section id="contact" className="relative z-10 px-4 py-16 md:py-20 scroll-mt-0">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">{t('contact.title')}</h2>
            <div className="h-px w-16 mx-auto bg-slate-600/80" />
            <p className="text-slate-400 text-sm mt-4">
              {t('contact.subtitle')}
            </p>
          </div>

          {/* Chat Contact Component */}
          <ChatContact githubUsername={githubUsername} />
        </div>
      </section>


      {/* Footer Banner */}
      <footer className="relative z-10 border-t border-slate-800/50 bg-slate-900/40">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Sol Taraf - Metin */}
            <div className="text-center md:text-left">
              <p className="text-slate-300 text-sm md:text-base">
                {t('contact.banner')}
              </p>
            </div>

            {/* Sağ Taraf - Sosyal Medya Iconları */}
            <div className="flex gap-4">
              <a
                href={`https://github.com/${githubUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-800/70 rounded-lg hover:bg-slate-800 transition-all duration-200 group"
              >
                <SiGithub className="text-2xl text-slate-300 group-hover:text-white transition-colors" />
              </a>
              <a
                href="https://www.linkedin.com/in/hakan-%C3%B6zer-8bab761b7/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-800/70 rounded-lg hover:bg-slate-800 transition-all duration-200 group"
              >
                <SiLinkedin className="text-2xl text-slate-300 group-hover:text-white transition-colors" />
              </a>
            </div>
          </div>
        </div>
      </footer >
    </div >
  )
}

import GhostAI from './components/GhostAI'

function App() {
  return (
    <LanguageProvider>
      <GhostAI />
      <PortfolioContent />
    </LanguageProvider>
  )
}

export default App


