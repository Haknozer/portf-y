import React, { useState, useEffect } from 'react'
import Starfield from './components/Starfield'
import emailjs from '@emailjs/browser'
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

function App() {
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
    { id: 'hero', label: 'Ana Sayfa' },
    { id: 'about', label: 'Hakkımda' },
    { id: 'skills', label: 'Teknik Bilgilerim' },
    { id: 'apps', label: 'Uygulamalarım' },
    { id: 'projects', label: 'Projelerim' },
    { id: 'contact', label: 'İletişim' },
  ]

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Siyah arka plan + hareketli beyaz noktalar */}
      <Starfield />

      {/* Sağ Taraf Navigasyon Menüsü */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:block">
        <div className="flex flex-col items-center gap-3 p-4 bg-slate-900/80 backdrop-blur-sm border border-slate-800/70 rounded-full">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className={`relative group transition-all duration-300 ${
                activeSection === section.id
                  ? 'scale-110'
                  : 'scale-100 hover:scale-105'
              }`}
              aria-label={section.label}
            >
              <div
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  activeSection === section.id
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
            <span className="block mb-3">Merhaba, Ben</span>
            <span className="block glow-text text-5xl md:text-7xl lg:text-8xl">
              Hakan ÖZER
            </span>
          </h1>

          {/* Alan kartları */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6">
            <div className="px-8 py-4 md:px-10 md:py-5 border border-slate-700/60 bg-sky-500/15 text-sky-300 rounded-md shadow-[0_0_25px_rgba(56,189,248,0.25)] backdrop-blur-sm transform transition-transform duration-200 hover:scale-105">
              <span className="text-lg md:text-xl font-bold tracking-wide">
                Full Stack Developer
              </span>
            </div>
            <div className="px-8 py-4 md:px-10 md:py-5 border border-slate-700/60 bg-emerald-500/15 text-emerald-300 rounded-md shadow-[0_0_25px_rgba(16,185,129,0.25)] backdrop-blur-sm transform transition-transform duration-200 hover:scale-105">
              <span className="text-lg md:text-xl font-bold tracking-wide">
                Data Science
              </span>
            </div>
          </div>

          <p className="max-w-2xl mx-auto text-sm md:text-base text-slate-300 font-bold">
            Modern teknolojilerle yenilikçi çözümler üretiyorum. Yapay zeka,
            mobil uygulama geliştirme ve etkileyici dijital deneyimler yaratma
            konusunda tutkuluyum.
          </p>

          {/* Aksiyon butonları */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2">
            <button
              onClick={() => scrollToSection('projects')}
              className="px-6 py-2.5 rounded-lg border border-sky-400/70 bg-gradient-to-r from-sky-500 via-sky-400 to-fuchsia-500 text-white text-sm md:text-base font-semibold shadow-[0_0_20px_rgba(56,189,248,0.35)] hover:from-sky-400 hover:via-sky-300 hover:to-fuchsia-400 transition-colors"
            >
              Projelerim
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-6 py-2.5 rounded-lg border border-slate-600/80 text-sm md:text-base font-semibold text-slate-200 hover:border-sky-500/80 hover:text-sky-300 transition-colors"
            >
              Benimle İletişime Geç
            </button>
          </div>
        </div>
      </div>

      {/* Hakkımda Bölümü */}
      <section id="about" className="relative z-10 px-4 py-16 md:py-20 scroll-mt-0">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Hakkımda</h2>
            <div className="h-px w-16 mx-auto bg-slate-600/80" />
          </div>

          {/* Kişisel Bilgiler */}
          <div className="space-y-4">
            <h3 className="text-lg md:text-xl font-semibold text-slate-100 text-center">
              Kişisel Bilgiler
            </h3>
            <div className="grid sm:grid-cols-2 gap-4 text-sm md:text-base text-slate-300 max-w-xl mx-auto">
              <div className="border border-slate-800/70 rounded-md px-4 py-3 bg-slate-900/40">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-slate-400 text-xs md:text-sm">
                    <HiUser className="text-sky-400" />
                    <span className="font-semibold text-slate-200">Name</span>
                  </div>
                  <div className="font-semibold text-sm md:text-base text-right">
                    Hakan Özer
                  </div>
                </div>
              </div>
              <div className="border border-slate-800/70 rounded-md px-4 py-3 bg-slate-900/40">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-slate-400 text-xs md:text-sm">
                    <HiCalendar className="text-emerald-400" />
                    <span className="font-semibold text-slate-200">Age</span>
                  </div>
                  <div className="font-semibold text-sm md:text-base text-right">
                    {age}
                  </div>
                </div>
              </div>
              <div className="border border-slate-800/70 rounded-md px-4 py-3 bg-slate-900/40">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-slate-400 text-xs md:text-sm">
                    <HiLocationMarker className="text-pink-400" />
                    <span className="font-semibold text-slate-200">Location</span>
                  </div>
                  <div className="font-semibold text-sm md:text-base text-right">
                    Istanbul, Turkey
                  </div>
                </div>
              </div>
              <div className="border border-slate-800/70 rounded-md px-4 py-3 bg-slate-900/40">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-slate-400 text-xs md:text-sm">
                    <HiMail className="text-violet-400" />
                    <span className="font-semibold text-slate-200">Email</span>
                  </div>
                  <div className="font-semibold text-sm md:text-base text-right break-all">
                    hkanoer@gmail.com
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Deneyim ve Eğitim Bilgileri */}
          <div className="space-y-4">
            <h3 className="text-lg md:text-xl font-semibold text-slate-100 text-center">
              Deneyim ve Eğitim Bilgileri
            </h3>

            <div className="relative max-w-3xl mx-auto space-y-4">
              {/* Dikey çizgi */}
              <div className="absolute left-4 md:left-6 top-0 bottom-0 border-l border-slate-700/70" />

              {/* En güncel: ERP Yazılım Danışmanlık */}
              <div className="relative pl-10 md:pl-14">
                <div className="absolute left-3.5 md:left-5 top-0 w-2.5 h-2.5 rounded-full bg-fuchsia-400 shadow-[0_0_12px_rgba(232,121,249,0.9)]" />
                <div className="border border-slate-800/70 rounded-md px-4 py-3 bg-slate-900/60">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <h4 className="font-semibold text-slate-100">
                      ERP Yazılım Danışmanlık
                    </h4>
                    <span className="text-xs md:text-sm text-slate-400">
                      Haziran 2025 - Eylül 2025
                    </span>
                  </div>
                  <p className="text-sm md:text-base text-slate-300 mt-1">
                    Bilgisayar Mühendisi Stajyeri
                  </p>
                </div>
              </div>

              {/* Selçuk Üniversitesi */}
              <div className="relative pl-10 md:pl-14">
                <div className="absolute left-3.5 md:left-5 top-0 w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.9)]" />
                <div className="border border-slate-800/70 rounded-md px-4 py-3 bg-slate-900/60">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <h4 className="font-semibold text-slate-100">
                      Selçuk Üniversitesi
                    </h4>
                    <span className="text-xs md:text-sm text-slate-400">
                      2022 - 2026
                    </span>
                  </div>
                  <p className="text-sm md:text-base text-slate-300 mt-1">
                    Bilgisayar Mühendisliği
                  </p>
                </div>
              </div>

              {/* En eski: INDATA Teknoloji */}
              <div className="relative pl-10 md:pl-14">
                <div className="absolute left-3.5 md:left-5 top-0 w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
                <div className="border border-slate-800/70 rounded-md px-4 py-3 bg-slate-900/60">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <h4 className="font-semibold text-slate-100">
                      INDATA Teknoloji
                    </h4>
                    <span className="text-xs md:text-sm text-slate-400">
                      2020 - 2021
                    </span>
                  </div>
                  <p className="text-sm md:text-base text-slate-300 mt-1">
                    Yazılım Geliştirme Stajyeri
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Teknik Bilgilerim */}
          <div id="skills" className="space-y-6 pt-4 scroll-mt-8">
            <h3 className="text-lg md:text-xl font-semibold text-slate-100 text-center">
              Teknik Bilgilerim
            </h3>
            <div className="space-y-7 text-sm md:text-base text-slate-300 max-w-4xl mx-auto">
              {skillCategories.map((cat) => (
                <div key={cat.id} className="space-y-3">
                  {(() => {
                    const isOpen = openCategory === cat.id
                    return (
                      <>
                        {/* Kategori başlığı satırı */}
                        <button
                          type="button"
                          onClick={() =>
                            setOpenCategory((prev) =>
                              prev === cat.id ? '' : cat.id,
                            )
                          }
                          className="w-full flex items-center gap-5 py-2"
                        >
                          <div
                            className={`w-8 h-8 rounded-full ${cat.dotColor} shadow-[0_0_22px_rgba(248,250,252,0.45)] flex items-center justify-center`}
                          >
                            <span className="w-3 h-3 rounded-full bg-black/40" />
                          </div>
                          <span className="font-semibold text-slate-100 text-lg md:text-2xl">
                            {cat.title}
                          </span>
                          <div
                            className={`flex-1 h-[2px] bg-gradient-to-r ${cat.lineFrom} to-transparent ml-3`}
                          />
                          <span className="text-slate-400 text-xl">
                            {isOpen ? <HiChevronDown /> : <HiChevronRight />}
                          </span>
                        </button>

                        {/* İçerik (animasyonlu açılma) */}
                        <div
                          className={`pl-9 md:pl-10 overflow-hidden transition-all duration-300 ${
                            isOpen
                              ? 'max-h-80 md:max-h-96 opacity-100 mt-2'
                              : 'max-h-0 opacity-0'
                          }`}
                        >
                          {cat.id === 'frontend' && (
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                              {frontendSkills.map((skill) => (
                                <div
                                  key={skill.id}
                                  className="flex items-center gap-3 border border-slate-800/80 rounded-xl bg-slate-900/60 px-4 py-3 hover:border-slate-600 transition-colors"
                                >
                                  <div className={`w-10 h-10 rounded-lg bg-slate-950 flex items-center justify-center text-xl ${skill.iconColor}`}>
                                    {skill.icon}
                                  </div>
                                  <div className="text-left">
                                    <div className="font-semibold text-slate-100 text-sm md:text-base">
                                      {skill.title}
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          {cat.id === 'backend' && (
                            <div className="grid sm:grid-cols-2 gap-3 md:gap-4">
                              {backendSkills.map((skill) => (
                                <div
                                  key={skill.id}
                                  className="flex items-center gap-3 border border-slate-800/80 rounded-xl bg-slate-900/60 px-4 py-3 hover:border-slate-600 transition-colors"
                                >
                                  <div className={`w-10 h-10 rounded-lg bg-slate-950 flex items-center justify-center text-xl ${skill.iconColor}`}>
                                    {skill.icon}
                                  </div>
                                  <div className="text-left">
                                    <div className="font-semibold text-slate-100 text-sm md:text-base">
                                      {skill.title}
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          {cat.id === 'ai-data' && (
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                              {aiDataSkills.map((skill) => (
                                <div
                                  key={skill.id}
                                  className="flex items-center gap-3 border border-slate-800/80 rounded-xl bg-slate-900/60 px-4 py-3 hover:border-slate-600 transition-colors"
                                >
                                  <div className={`w-10 h-10 rounded-lg bg-slate-950 flex items-center justify-center text-xl ${skill.iconColor}`}>
                                    {skill.icon}
                                  </div>
                                  <div className="text-left">
                                    <div className="font-semibold text-slate-100 text-sm md:text-base">
                                      {skill.title}
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          {cat.id === 'tools' && (
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                              {toolSkills.map((skill) => (
                                <div
                                  key={skill.id}
                                  className="flex items-center gap-3 border border-slate-800/80 rounded-xl bg-slate-900/60 px-4 py-3 hover:border-slate-600 transition-colors"
                                >
                                  <div className={`w-10 h-10 rounded-lg bg-slate-950 flex items-center justify-center text-xl ${skill.iconColor}`}>
                                    {skill.icon}
                                  </div>
                                  <div className="text-left">
                                    <div className="font-semibold text-slate-100 text-sm md:text-base">
                                      {skill.title}
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </>
                    )
                  })()}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Uygulamalarım Bölümü */}
      <section id="apps" className="relative z-10 px-4 py-16 md:py-20 scroll-mt-0">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Uygulamalarım</h2>
            <div className="h-px w-16 mx-auto bg-slate-600/80" />
          </div>

          <div className="grid sm:grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {/* Masraf Takip Uygulaması */}
            <div className="border border-slate-800/70 rounded-xl bg-slate-900/60 p-6 md:p-8 hover:border-slate-600 hover:bg-slate-900/80 transition-all duration-200 group">
              {/* Uygulama Görseli */}
              <div className="mb-6 rounded-lg overflow-hidden flex items-center justify-center">
                <img 
                  src="/masraf-takip.png" 
                  alt="Masraf Takip Uygulaması" 
                  className="w-full h-auto rounded-xl shadow-2xl object-contain"
                  onError={(e) => {
                    // Eğer resim yüklenemezse fallback göster
                    e.target.style.display = 'none'
                    e.target.nextSibling.style.display = 'block'
                  }}
                />
                <div className="w-full max-w-xs bg-black rounded-2xl p-2 shadow-2xl hidden">
                  <div className="bg-slate-900 rounded-xl p-4 space-y-4">
                    {/* Status Bar */}
                    <div className="flex justify-between items-center text-xs text-slate-400 mb-2">
                      <span>00:50</span>
                      <div className="flex gap-1">
                        <span>0.00 KB/s</span>
                        <span>VoLTE</span>
                        <span>4.5G</span>
                        <span>69%</span>
                      </div>
                    </div>
                    {/* App Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500"></div>
                        <span className="text-white font-semibold text-sm">Masraf Takip</span>
                      </div>
                      <button className="px-2 py-1 bg-slate-800 text-slate-300 text-xs rounded text-[10px]">Yeni Grup</button>
                    </div>
                    {/* Debt Summary */}
                    <div className="space-y-3">
                      <div className="text-slate-300 text-xs font-semibold">Borç Özeti</div>
                      <div className="grid grid-cols-3 gap-2">
                        <div className="bg-red-500/20 border border-red-500/30 rounded p-1.5 text-center">
                          <div className="text-red-400 text-[10px]">Borçlu</div>
                          <div className="text-white text-xs font-bold">0.00 ₺</div>
                        </div>
                        <div className="bg-green-500/20 border border-green-500/30 rounded p-1.5 text-center">
                          <div className="text-green-400 text-[10px]">Alacaklı</div>
                          <div className="text-white text-xs font-bold">300.00 ₺</div>
                        </div>
                        <div className="bg-green-500/20 border border-green-500/30 rounded p-1.5 text-center">
                          <div className="text-green-400 text-[10px]">Net</div>
                          <div className="text-white text-xs font-bold">+300.00 ₺</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Uygulama Bilgileri */}
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-sky-400 text-xl md:text-2xl mb-2 group-hover:text-sky-300 transition-colors">
                    Masraf Takip
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Flutter ile geliştirilmiş, Firebase backend altyapısı kullanan ve MVC mimari prensiplerine uygun olarak tasarlanmış mobil masraf takip uygulaması. Grup bazlı harcama yönetimi ve borç-alacak takibi özellikleri sunar.
                  </p>
                </div>

                {/* Teknolojiler */}
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-slate-800/70 text-slate-300 rounded-full text-xs font-medium">
                    Flutter
                  </span>
                  <span className="px-3 py-1 bg-slate-800/70 text-slate-300 rounded-full text-xs font-medium">
                    Firebase
                  </span>
                  <span className="px-3 py-1 bg-slate-800/70 text-slate-300 rounded-full text-xs font-medium">
                    MVC
                  </span>
                  <span className="px-3 py-1 bg-slate-800/70 text-slate-300 rounded-full text-xs font-medium">
                    Dart
                  </span>
                </div>

                {/* GitHub Linki */}
                <a
                  href="https://github.com/Haknozer/Masraf-Takip"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-400 hover:text-sky-400 transition-colors text-sm"
                >
                  <SiGithub className="text-base" />
                  <span>GitHub'da Görüntüle</span>
                </a>
              </div>
            </div>

            {/* AI Asistan Uygulaması */}
            <div className="border border-slate-800/70 rounded-xl bg-slate-900/60 p-6 md:p-8 hover:border-slate-600 hover:bg-slate-900/80 transition-all duration-200 group">
              {/* Uygulama Görseli */}
              <div className="mb-6 rounded-lg overflow-hidden flex items-center justify-center">
                <img 
                  src="/ai-asistan.png" 
                  alt="AI Asistan Uygulaması" 
                  className="w-full h-auto rounded-xl shadow-2xl object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none'
                  }}
                />
              </div>

              {/* Uygulama Bilgileri */}
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-sky-400 text-xl md:text-2xl mb-2 group-hover:text-sky-300 transition-colors">
                    AI Asistan
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Bitirme projesi olarak geliştirilen yapay zeka destekli kişisel asistan uygulaması. Gününü planlamana yardımcı olan, n8n workflow'ları ile entegre çalışan ve Supabase backend altyapısı kullanan Flutter tabanlı masaüstü uygulama.
                  </p>
                </div>

                {/* Teknolojiler */}
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-slate-800/70 text-slate-300 rounded-full text-xs font-medium">
                    Flutter
                  </span>
                  <span className="px-3 py-1 bg-slate-800/70 text-slate-300 rounded-full text-xs font-medium">
                    Supabase
                  </span>
                  <span className="px-3 py-1 bg-slate-800/70 text-slate-300 rounded-full text-xs font-medium">
                    n8n
                  </span>
                  <span className="px-3 py-1 bg-slate-800/70 text-slate-300 rounded-full text-xs font-medium">
                    AI
                  </span>
                  <span className="px-3 py-1 bg-amber-500/20 text-amber-300 rounded-full text-xs font-medium border border-amber-500/30">
                    Geliştirme Aşamasında
                  </span>
                </div>
              </div>
            </div>

            {/* Toplu Taşımada Yoğunluk Takip Sistemi */}
            <div className="border border-slate-800/70 rounded-xl bg-slate-900/60 p-6 md:p-8 hover:border-slate-600 hover:bg-slate-900/80 transition-all duration-200 group">
              {/* Uygulama Görseli */}
              <div className="mb-6 rounded-lg overflow-hidden flex items-center justify-center">
                <div className="w-full h-48 bg-gradient-to-br from-purple-900/30 to-blue-900/30 rounded-xl flex items-center justify-center border border-slate-800/50">
                  <HiEye className="text-6xl text-purple-400/50" />
                </div>
              </div>

              {/* Uygulama Bilgileri */}
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-sky-400 text-xl md:text-2xl mb-2 group-hover:text-sky-300 transition-colors">
                    Toplu Taşımada Yoğunluk Takip Sistemi
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Kişilerin binmek istedikleri otobüs/metro gibi toplu taşıma araçlarına binmeden önce yoğunluğu öğrenmelerini sağlayan görüntü işleme tabanlı sistem. YOLO algoritması kullanılarak gerçek zamanlı yoğunluk tespiti yapılır.
                  </p>
                </div>

                {/* Teknolojiler */}
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-slate-800/70 text-slate-300 rounded-full text-xs font-medium">
                    Görüntü İşleme
                  </span>
                  <span className="px-3 py-1 bg-slate-800/70 text-slate-300 rounded-full text-xs font-medium">
                    YOLO
                  </span>
                  <span className="px-3 py-1 bg-slate-800/70 text-slate-300 rounded-full text-xs font-medium">
                    Python
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projelerim Bölümü */}
      <section id="projects" className="relative z-10 px-4 py-16 md:py-20 scroll-mt-0">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Projelerim</h2>
            <div className="h-px w-16 mx-auto bg-slate-600/80" />
          </div>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-slate-400">Projeler yükleniyor...</p>
            </div>
          ) : apiError ? (
            <div className="text-center py-12 space-y-4">
              <p className="text-red-400 font-semibold">{apiError}</p>
              <div className="text-sm text-slate-400 max-w-2xl mx-auto space-y-2">
                <p>Token eklemek için:</p>
                <ol className="list-decimal list-inside space-y-1 text-left">
                  <li>GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)</li>
                  <li>"Generate new token" → Sadece <code className="bg-slate-800 px-1 rounded">public_repo</code> seç</li>
                  <li>Token'ı kopyala ve kodda <code className="bg-slate-800 px-1 rounded">githubToken</code> değişkenine yapıştır</li>
                </ol>
              </div>
            </div>
          ) : repos.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-slate-400">Henüz proje bulunmuyor.</p>
            </div>
          ) : (
            <>
              {/* Filtre Butonları */}
              <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
                <button
                  onClick={() => setSelectedFilter('All')}
                  className={`px-5 py-2 rounded-lg font-medium transition-all ${
                    selectedFilter === 'All'
                      ? 'bg-sky-500 text-white'
                      : 'border border-slate-600 text-slate-200 hover:border-slate-500'
                  }`}
                >
                  All
                </button>
                {Array.from(new Set(repos.map((repo) => repo.language).filter(Boolean)))
                  .sort()
                  .map((language) => (
                    <button
                      key={language}
                      onClick={() => setSelectedFilter(language)}
                      className={`px-5 py-2 rounded-lg font-medium transition-all ${
                        selectedFilter === language
                          ? 'bg-sky-500 text-white'
                          : 'border border-slate-600 text-slate-200 hover:border-slate-500'
                      }`}
                    >
                      {language}
                    </button>
                  ))}
              </div>

              {/* Proje Kartları */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {repos
                  .filter((repo) => selectedFilter === 'All' || repo.language === selectedFilter)
                  .slice(0, 6)
                  .map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-slate-800/70 rounded-xl bg-slate-900/60 p-6 md:p-8 hover:border-slate-600 hover:bg-slate-900/80 transition-all duration-200 group flex flex-col"
                    >
                      {/* Üst kısım - GitHub ikonu */}
                      <div className="flex items-center gap-2 mb-4 text-slate-400">
                        <SiGithub className="text-xl" />
                        <span className="text-sm">GitHub</span>
                      </div>

                      {/* Proje adı */}
                      <h3 className="font-bold text-sky-400 text-xl md:text-2xl mb-4 group-hover:text-sky-300 transition-colors">
                        {repo.name}
                      </h3>

                      {/* Açıklama */}
                      {repo.description && (
                        <p className="text-sm text-slate-400 mb-6 line-clamp-3 flex-grow">
                          {repo.description}
                        </p>
                      )}

                      {/* Alt kısım - Teknoloji tag'i ve GitHub linki */}
                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-800/50">
                        {repo.language && (
                          <span className="px-3 py-1 bg-slate-800/70 text-slate-300 rounded-full text-xs font-medium">
                            {repo.language}
                          </span>
                        )}
                        <div className="flex items-center gap-2 text-slate-400 text-sm">
                          <SiGithub className="text-base" />
                          <span>GitHub</span>
                        </div>
                      </div>
                    </a>
                  ))}
              </div>

              {/* Tüm Projeler İçin GitHub Butonu */}
              <div className="text-center mt-12 pt-8 border-t border-slate-800/50">
                <p className="text-slate-400 mb-6">
                  Tüm projeler için aşağıdaki linki kullanabilirsiniz
                </p>
                <a
                  href={`https://github.com/${githubUsername}?tab=repositories`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3 bg-slate-800/70 border border-slate-700 rounded-lg hover:bg-slate-800 hover:border-slate-600 transition-all duration-200 group"
                >
                  <SiGithub className="text-2xl text-slate-300 group-hover:text-white transition-colors" />
                  <span className="text-slate-200 font-medium group-hover:text-white transition-colors">
                    GitHub Profilim
                  </span>
                </a>
              </div>
            </>
          )}
        </div>
      </section>

      {/* İletişim Bölümü */}
      <section id="contact" className="relative z-10 px-4 py-16 md:py-20 scroll-mt-0">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">İletişim</h2>
            <div className="h-px w-16 mx-auto bg-slate-600/80" />
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            {/* Sol Taraf - Bilgiler */}
            <div className="space-y-6">
              {/* Location Card */}
              <div className="border border-slate-800/70 rounded-xl bg-slate-900/60 p-5 hover:border-slate-600 transition-all duration-200">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-800/70 rounded-lg">
                    <HiLocationMarker className="text-2xl text-sky-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-slate-400 mb-1">Location</p>
                    <p className="text-slate-200 font-medium">Istanbul, Turkey</p>
                  </div>
                </div>
              </div>

              {/* Email Card */}
              <div className="border border-slate-800/70 rounded-xl bg-slate-900/60 p-5 hover:border-slate-600 transition-all duration-200">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-800/70 rounded-lg">
                    <HiMail className="text-2xl text-sky-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-slate-400 mb-1">Email</p>
                    <a href="mailto:hkanoer@gmail.com" className="text-slate-200 font-medium hover:text-sky-400 transition-colors">
                      hkanoer@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Telefon Card */}
              <div className="border border-slate-800/70 rounded-xl bg-slate-900/60 p-5 hover:border-slate-600 transition-all duration-200">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-800/70 rounded-lg">
                    <HiPhone className="text-2xl text-sky-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-slate-400 mb-1">Telefon</p>
                    <a href="tel:+905377726003" className="text-slate-200 font-medium hover:text-sky-400 transition-colors">
                      0537 772 60 03
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Media Card */}
              <div className="border border-slate-800/70 rounded-xl bg-slate-900/60 p-5 hover:border-slate-600 transition-all duration-200">
                <p className="text-sm text-slate-400 mb-4 text-center">Sosyal Medya</p>
                <div className="flex gap-4 justify-center">
                  <a
                    href={`https://github.com/${githubUsername}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-slate-800/70 rounded-lg hover:bg-slate-800 transition-all duration-200 group"
                  >
                    <SiGithub className="text-4xl text-slate-300 group-hover:text-white transition-colors" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/hakan-%C3%B6zer-8bab761b7/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-slate-800/70 rounded-lg hover:bg-slate-800 transition-all duration-200 group"
                  >
                    <SiLinkedin className="text-4xl text-slate-300 group-hover:text-white transition-colors" />
                  </a>
                </div>
              </div>
            </div>

            {/* Sağ Taraf - Form */}
            <div>
              <form
                onSubmit={async (e) => {
                  e.preventDefault()
                  setIsSubmitting(true)
                  setFormError('')

                  try {
                    // EmailJS ile email gönderme
                    // Template'deki değişken isimleri: {{name}}, {{time}}, {{message}}
                    // Subject'te: {{from_name}} kullanılıyor
                    const now = new Date()
                    const timeString = now.toLocaleString('tr-TR', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })

                    const templateParams = {
                      name: formData.name, // Template'de {{name}} olarak kullanılıyor
                      from_name: formData.name, // Subject'te {{from_name}} olarak kullanılıyor
                      from_email: formData.email, // İsteğe bağlı, template'de kullanılmıyor
                      time: timeString, // Template'de {{time}} olarak kullanılıyor
                      message: formData.message, // Template'de {{message}} olarak kullanılıyor
                    }

                    console.log('Gönderilen parametreler:', templateParams)
                    
                    const result = await emailjs.send(
                      EMAILJS_SERVICE_ID,
                      EMAILJS_TEMPLATE_ID,
                      templateParams,
                      EMAILJS_PUBLIC_KEY
                    )

                    console.log('Email başarıyla gönderildi:', result)
                    setFormSubmitted(true)
                    setFormData({ name: '', email: '', message: '' })
                    setTimeout(() => {
                      setFormSubmitted(false)
                    }, 5000)
                  } catch (error) {
                    console.error('Email gönderme hatası detayları:', error)
                    console.error('Hata kodu:', error.code)
                    console.error('Hata mesajı:', error.text)
                    
                    let errorMessage = 'Mesaj gönderilirken bir hata oluştu. Lütfen tekrar deneyin.'
                    if (error.text) {
                      errorMessage = `Hata: ${error.text}`
                    } else if (error.message) {
                      errorMessage = `Hata: ${error.message}`
                    }
                    setFormError(errorMessage)
                  } finally {
                    setIsSubmitting(false)
                  }
                }}
                className="space-y-5"
              >
                <div>
                  <label htmlFor="name" className="block text-slate-300 mb-2 text-sm font-medium">
                    İsim
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-slate-900/60 border border-slate-800/70 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all"
                    placeholder="Adınız"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-slate-300 mb-2 text-sm font-medium">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-slate-900/60 border border-slate-800/70 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all"
                    placeholder="email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-slate-300 mb-2 text-sm font-medium">
                    Mesaj
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-slate-900/60 border border-slate-800/70 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all resize-none"
                    placeholder="Mesajınızı buraya yazın..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 border border-blue-400 rounded-lg font-medium text-white hover:from-blue-600 hover:to-purple-600 transition-all duration-200 shadow-lg shadow-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Gönderiliyor...' : formSubmitted ? 'Mesaj Gönderildi!' : 'Gönder'}
                </button>

                {formError && (
                  <p className="text-sm text-red-400 text-center">
                    {formError}
                  </p>
                )}

                {formSubmitted && !formError && (
                  <p className="text-sm text-green-400 text-center">
                    Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağım.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Banner */}
      <footer className="relative z-10 border-t border-slate-800/50 bg-slate-900/40">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Sol Taraf - Metin */}
            <div className="text-center md:text-left">
              <p className="text-slate-300 text-sm md:text-base">
                Temiz, anlaşılabilir ve optimize edilmiş kodlar yazmaya özen gösteriyorum.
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
      </footer>
    </div>
  )
}

export default App


