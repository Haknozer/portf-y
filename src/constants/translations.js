const translations = {
  tr: {
    header: {
      about: 'Hakkımda',
      skills: 'Yetenekler',
      apps: 'Uygulamalar',
      projects: 'Projeler',
      contact: 'İletişim'
    },
    hero: {
      greeting: 'Merhaba, Ben',
      role: 'Full Stack Developer',
      scroll: 'Aşağı Kaydır',
      cta_projects: 'Projelerim',
      cta_contact: 'Benimle İletişime Geç'
    },
    about: {
      title: 'Hakkımda',
      subtitle: '💻 Bilgilerimi kod editöründe inceleyin',
      desc_main: 'Modern teknolojilerle yenilikçi çözümler üretiyorum. Yapay zeka, mobil uygulama geliştirme ve etkileyici dijital deneyimler yaratma konusunda tutkuluyum.'
    },
    skills: {
      title: 'Teknik Bilgilerim',
      subtitle: '📦 Yetenek paketlerimin kurulumunu izleyin',
      npm_command: 'npm install hakan-skills --save',
      installing: 'Bağımlılıklar yükleniyor...',
      resolving: '@hakan/skills-registry paketinden çözümleniyor',
      success: 'paket başarıyla yüklendi!',
      added: 'paket 2.3s içinde eklendi',
      ready: 'Hazır',
      reload: 'Tekrar',
      categories: {
        frontend: 'Frontend',
        backend: 'Backend',
        'ai-data': 'AI & Data',
        tools: 'Araçlar'
      }
    },
    apps: {
      title: 'Uygulamalarım',
      subtitle: '📱 Geliştirdiğim mobil ve masaüstü uygulamalar',
      badge_published: 'Yayında',
      badge_development: 'Geliştiriliyor',
      badge_concept: 'Konsept',
      private_project: 'Özel Proje',
      view_github: "GitHub'da Görüntüle",
      view_store: "Mağazada Görüntüle",
      view_play: "Google Play'den İndir",
      cuber_crash: {
        subtitle: '3B Küp Eşleştirme Bulmacası',
        desc: '5x5x5 küpün katmanlarını çevirip aynı renkten 5+ bloğu eşleştirdiğin, zincirleme kombolu 3B zeka oyunu.'
      },
      photofly: {
        subtitle: 'Konum Tabanlı Fotoğraf Keşif Oyunu',
        desc: 'Fotoğrafını kağıt uçağa katlayıp gerçek dünya haritasında fırlat; yakınına inen fotoğrafları bul ve topla.'
      },
      closed_testing: 'Google Play · Kapalı Testte',
      chefs_journey: {
        subtitle: 'Dünya Mutfağı Yemek Oyunu',
        desc: 'Dünya küresinde rota seçip 10 mutfaktan 200 yemeği pişirdiğin, günlük bulmaca modlu hızlı mutfak oyunu.'
      },
      catch_and_cook: {
        subtitle: 'Idle Balık Restoranı Oyunu',
        desc: 'Balıkçılar balık tutar, aşçılar pişirip servis eder; istasyon ve personel yükselterek sahil restoranını büyüttüğün low-poly idle oyun.'
      },
      masraf_takip: {
        subtitle: 'Grup Harcama Yönetimi',
        desc: 'Grup bazlı harcama yönetimi ve borç-alacak takibi. Firebase backend ile MVC mimarisi.'
      },
      ai_asistan: {
        subtitle: 'Yapay Zeka Kişisel Asistan',
        desc: 'Bitirme projesi. Gününü planlayan, n8n workflow\'ları ile entegre masaüstü uygulama.'
      },
      yogunluk_takip: {
        subtitle: 'Toplu Taşıma Yoğunluk Tespiti',
        desc: 'YOLO algoritması ile gerçek zamanlı toplu taşıma yoğunluk tespiti sistemi.'
      },
      ghost_ai: {
        subtitle: 'AI Destekli Kopya Eklentisi',
        desc: 'Ekrandaki herhangi bir metni veya kodu Alt+A ile seçip anında AI analizi almanızı sağlayan tarayıcı yardımcısı.'
      }
    },
    projects: {
      title: 'Projelerim',
      subtitle: '💻 Terminalde gezinerek projelerimi keşfedin',
      terminal: {
        help_desc: 'Mevcut komutları listeler',
        clear_desc: 'Terminal ekranını temizler',
        ls_desc: 'Dizindeki dosyaları listeler',
        cd_desc: 'Dizin değiştirir',
        cat_desc: 'Dosya içeriğini görüntüler',
        open_desc: 'Projeyi GitHub\'da açar',
        welcome: 'Portföy Terminaline Hoşgeldiniz! Komutları görmek için "help" yazın.',
        command_not_found: 'komutu bulunamadı',
        usage: 'Kullanım',
        projects_loaded: 'proje yüklendi.',
        categories: 'Proje Kategorileri',
        projects_in: 'Projeleri',
        dir_home: 'Ana dizine dönüldü',
        dir_up: 'Üst dizine çıkıldı',
        dir_entered: 'dizinine girildi',
        dir_not_found: 'Dizin bulunamadı',
        file_content: 'Dosya içeriği',
        opening: 'açılıyor...',
        hint_ls: 'Projeleri görmek için: ls',
        hint_help: 'Mevcut komutları listeler'
      }
    },
    contact: {
      title: 'İletişim',
      subtitle: '💬 Benimle sohbet edin',
      chat: {
        bot_greeting: 'Merhaba! 👋 Ben Hakan\'ın asistanıyım.',
        bot_help: 'Size nasıl yardımcı olabilirim? Aşağıdaki formu doldurarak bana ulaşabilirsiniz.',
        bot_success: '✅ Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağım.',
        bot_error: '❌ Bir hata oluştu. Lütfen tekrar deneyin veya doğrudan email gönderin.',
        placeholder_name: 'Adınız',
        placeholder_email: 'Email',
        placeholder_message: 'Mesajınızı yazın...',
        send: 'Gönder',
        sending: '...',
        online: 'Çevrimiçi',
        social: 'Sosyal Medya',
        location: 'Konum',
        phone: 'Telefon'
      },
      banner: 'Temiz, anlaşılabilir ve optimize edilmiş kodlar yazmaya özen gösteriyorum.'
    }
  },
  en: {
    header: {
      about: 'About',
      skills: 'Skills',
      apps: 'Apps',
      projects: 'Projects',
      contact: 'Contact'
    },
    hero: {
      greeting: 'Hello, I am',
      role: 'Full Stack Developer',
      scroll: 'Scroll Down',
      cta_projects: 'My Projects',
      cta_contact: 'Contact Me'
    },
    about: {
      title: 'About Me',
      subtitle: '💻 Inspect my info in code editor',
      desc_main: 'I create innovative solutions with modern technologies. I am passionate about AI, mobile app development, and creating impressive digital experiences.'
    },
    skills: {
      title: 'Technical Skills',
      subtitle: '📦 Watch my skill packages being installed',
      npm_command: 'npm install hakan-skills --save',
      installing: 'Installing dependencies...',
      resolving: 'Resolving packages from @hakan/skills-registry',
      success: 'packages successfully installed!',
      added: 'packages added in 2.3s',
      ready: 'Ready',
      reload: 'Reload',
      categories: {
        frontend: 'Frontend',
        backend: 'Backend',
        'ai-data': 'AI & Data',
        tools: 'Tools'
      }
    },
    apps: {
      title: 'My Applications',
      subtitle: '📱 Mobile and desktop apps I developed',
      badge_published: 'Published',
      badge_development: 'In Development',
      badge_concept: 'Concept',
      private_project: 'Private Project',
      view_github: 'View on GitHub',
      view_store: 'View on Store',
      view_play: 'Get it on Google Play',
      cuber_crash: {
        subtitle: '3D Cube Matching Puzzle',
        desc: 'A 3D puzzle game where you rotate the layers of a 5x5x5 cube to match 5+ same-colored blocks and trigger chain combos.'
      },
      photofly: {
        subtitle: 'Location-Based Photo Exploration Game',
        desc: 'Fold your photo into a paper plane and launch it across the real-world map; find and collect photos that land near you.'
      },
      closed_testing: 'Google Play · Closed Testing',
      chefs_journey: {
        subtitle: 'World Cuisine Cooking Game',
        desc: 'A fast kitchen game where you pick your route on a globe and cook 200 dishes from 10 cuisines, with a daily puzzle mode.'
      },
      catch_and_cook: {
        subtitle: 'Idle Fish Restaurant Game',
        desc: 'A low-poly idle game where fishers catch, chefs cook and serve, and you grow a seaside restaurant by upgrading stations and staff.'
      },
      masraf_takip: {
        subtitle: 'Group Expense Management',
        desc: 'Group-based expense management and debt tracking. MVC architecture with Firebase backend.'
      },
      ai_asistan: {
        subtitle: 'AI Personal Assistant',
        desc: 'Graduation project. Desktop app that plans your day, integrated with n8n workflows.'
      },
      yogunluk_takip: {
        subtitle: 'Public Transport Density Detection',
        desc: 'Real-time density detection system using YOLO algorithm.'
      },
      ghost_ai: {
        subtitle: 'AI-Powered Assistant Extension',
        desc: 'Browser assistant that lets you select any text or code on screen with Alt+A for instant AI analysis.'
      }
    },
    projects: {
      title: 'My Projects',
      subtitle: '💻 Explore my projects navigating the terminal',
      terminal: {
        help_desc: 'Lists available commands',
        clear_desc: 'Clears the terminal screen',
        ls_desc: 'Lists files in directory',
        cd_desc: 'Changes directory',
        cat_desc: 'Displays file content',
        open_desc: 'Opens project in GitHub',
        welcome: 'Welcome to Portfolio Terminal! Type "help" to see commands.',
        command_not_found: 'command not found',
        usage: 'Usage',
        projects_loaded: 'projects loaded.',
        categories: 'Project Categories',
        projects_in: 'Projects',
        dir_home: 'Returned to home directory',
        dir_up: 'Moved up directory',
        dir_entered: 'Entered directory',
        dir_not_found: 'Directory not found',
        file_content: 'File content',
        opening: 'opening...',
        hint_ls: 'To see projects: ls',
        hint_help: 'Lists available commands'
      }
    },
    contact: {
      title: 'Contact',
      subtitle: '💬 Chat with me',
      chat: {
        bot_greeting: 'Hello! 👋 I am Hakan\'s assistant.',
        bot_help: 'How can I help you? You can reach me by filling out the form below.',
        bot_success: '✅ Message sent successfully! I will get back to you as soon as possible.',
        bot_error: '❌ An error occurred. Please try again or send an email directly.',
        placeholder_name: 'Name',
        placeholder_email: 'Email',
        placeholder_message: 'Type your message...',
        send: 'Send',
        sending: '...',
        online: 'Online',
        social: 'Social Media',
        location: 'Location',
        phone: 'Phone'
      },
      banner: 'I strive to write clean, understandable, and optimized code.'
    }
  }
}

export default translations
