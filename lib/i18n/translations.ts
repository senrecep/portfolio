export type Translations = {
  [locale: string]: {
    nav: {
      home: string;
      about: string;
      projects: string;
      blog: string;
      certificates: string;
    };
    sections: {
      about: {
        title: string;
        skills: string;
        languages: string;
        resume: string;
        frontend: string;
        backend: string;
        databases: string;
        tools: string;
      };
      projects: {
        title: string;
        viewProject: string;
        tags: string;
      };
      gists: {
        title: string;
        viewGist: string;
      };
      blog: {
        title: string;
        readMore: string;
        publishedOn: string;
        description: string;
        copyForLLM: string;
        copied: string;
        copyLink: string;
        copyCode: string;
        tableOfContents: string;
        minRead: string;
      };
      certificates: {
        title: string;
        viewCredential: string;
      };
    };
    actions: {
      downloadCV: string;
      downloadPDF: string;
    };
    contact: {
      sendEmail: string;
      sendWhatsApp: string;
      openMenu: string;
      closeMenu: string;
    };
    footer: {
      allRightsReserved: string;
    };
    ui: {
      skipToContent: string;
      mainNav: string;
      nav: {
        work: string;
        gists: string;
        writing: string;
        resume: string;
        contact: string;
      };
      getInTouch: string;
      email: string;
      backHome: string;
      backToBlog: string;
      originallyOnMedium: string;
      privacyPolicy: string;
      rss: string;
      theme: {
        toggle: string;
        light: string;
        dark: string;
        system: string;
      };
      language: string;
      cookie: {
        message: string;
        accept: string;
        decline: string;
      };
      resumeNotFound: string;
      breadcrumb: string;
      published: string;
      updated: string;
      flagship: string;
      tldr: string;
      faq: string;
      writtenBy: string;
      alsoAvailableIn: string;
      atAGlance: string;
      focus: string;
      openPdf: string;
      notFoundTitle: string;
      notFoundBody: string;
      layers: {
        all: string;
        ai: string;
        platform: string;
        oss: string;
        products: string;
      };
      hero: {
        positioningBefore: string;
        positioningAccent: string;
        positioningAfter: string;
        explore: string;
      };
      summary: {
        title: string;
        role: string;
        architectOf: string;
        projects: string;
        gists: string;
        posts: string;
        certificates: string;
      };
      latestPosts: string;
      live: string;
      workByLayer: string;
      map: {
        captionHover: string;
        captionTap: string;
        title: string;
        filter: string;
        nodes: string;
      };
      recentlyAdded: string;
      viewAll: string;
    };
  };
};

export type UiStrings = Translations[string]["ui"];

export const translations: Translations = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      blog: "Blog",
      certificates: "Certificates",
    },
    sections: {
      about: {
        title: "About Me",
        skills: "Skills",
        languages: "Programming Languages",
        resume: "Resume",
        frontend: "Frontend",
        backend: "Backend",
        databases: "Databases",
        tools: "Tools & Technologies",
      },
      projects: {
        title: "Projects",
        viewProject: "View Project",
        tags: "Tags",
      },
      gists: {
        title: "Gists",
        viewGist: "View Gist",
      },
      blog: {
        title: "Posts",
        readMore: "Read Article",
        publishedOn: "Published on",
        description: "Latest articles and technical blog posts",
        copyForLLM: "Copy for AI",
        copied: "Copied!",
        copyLink: "Copy link to section",
        copyCode: "Copy code",
        tableOfContents: "In this article",
        minRead: "min read",
      },
      certificates: {
        title: "Certificates & Licenses",
        viewCredential: "View Credential",
      },
    },
    actions: {
      downloadCV: "Download CV",
      downloadPDF: "Download PDF",
    },
    contact: {
      sendEmail: "Send email",
      sendWhatsApp: "Send WhatsApp message",
      openMenu: "Open contact menu",
      closeMenu: "Close menu",
    },
    footer: {
      allRightsReserved: "All rights reserved.",
    },
    ui: {
      skipToContent: "Skip to content",
      mainNav: "Main",
      nav: {
        work: "Work",
        gists: "Gists",
        writing: "Writing",
        resume: "Resume",
        contact: "Contact",
      },
      getInTouch: "Get in touch",
      email: "Email",
      backHome: "Home",
      backToBlog: "Back to Blog",
      originallyOnMedium: "Originally published on Medium",
      privacyPolicy: "Privacy Policy",
      rss: "RSS feed",
      theme: {
        toggle: "Toggle theme",
        light: "Light",
        dark: "Dark",
        system: "System",
      },
      language: "Change language",
      cookie: {
        message:
          "This site uses cookies for analytics (Google Analytics, Microsoft Clarity).",
        accept: "Accept",
        decline: "Decline",
      },
      resumeNotFound: "Resume not found",
      breadcrumb: "Breadcrumb",
      published: "Published",
      updated: "Updated",
      flagship: "Flagship",
      tldr: "TL;DR",
      faq: "Frequently asked questions",
      writtenBy: "Written by",
      alsoAvailableIn: "Also available in",
      atAGlance: "At a glance",
      focus: "Focus",
      openPdf: "Open PDF",
      notFoundTitle: "Page not found",
      notFoundBody: "This page doesn't exist or has moved.",
      layers: {
        all: "All",
        ai: "AI & Agents",
        platform: "Platform & Infra",
        oss: "Libraries & OSS",
        products: "Products",
      },
      hero: {
        positioningBefore: "I architect systems that ",
        positioningAccent: "ship",
        positioningAfter: " — distributed systems & AI agents.",
        explore: "Explore the system",
      },
      summary: {
        title: "Executive summary",
        role: "Role",
        architectOf: "Architect of",
        projects: "Projects",
        gists: "Gists",
        posts: "Posts",
        certificates: "Certificates",
      },
      latestPosts: "Latest posts",
      live: "live",
      workByLayer: "Selected work, by layer",
      map: {
        captionHover: "hover a node for its stack",
        captionTap: "tap a node for its stack",
        title: "System map",
        filter: "Filter by layer",
        nodes: "Nodes",
      },
      recentlyAdded: "Recently added",
      viewAll: "All posts",
    },
  },
  tr: {
    nav: {
      home: "Ana Sayfa",
      about: "Hakkımda",
      projects: "Projeler",
      blog: "Blog",
      certificates: "Sertifikalar",
    },
    sections: {
      about: {
        title: "Hakkımda",
        skills: "Yetenekler",
        languages: "Programlama Dilleri",
        resume: "Özgeçmiş",
        frontend: "Frontend",
        backend: "Backend",
        databases: "Veritabanları",
        tools: "Araçlar ve Teknolojiler",
      },
      projects: {
        title: "Projeler",
        viewProject: "Projeyi Görüntüle",
        tags: "Etiketler",
      },
      gists: {
        title: "Gist'ler",
        viewGist: "Gist'i Görüntüle",
      },
      blog: {
        title: "Yazılar",
        readMore: "Yazıyı Oku",
        publishedOn: "Yayınlanma Tarihi",
        description: "En son makaleler ve teknik blog yazıları",
        copyForLLM: "AI için Kopyala",
        copied: "Kopyalandı!",
        copyLink: "Bölüm bağlantısını kopyala",
        copyCode: "Kodu kopyala",
        tableOfContents: "Bu makalede",
        minRead: "dakika okuma",
      },
      certificates: {
        title: "Sertifikalar ve Lisanslar",
        viewCredential: "Sertifikayı Görüntüle",
      },
    },
    actions: {
      downloadCV: "CV'yi İndir",
      downloadPDF: "PDF İndir",
    },
    contact: {
      sendEmail: "E-posta gönder",
      sendWhatsApp: "WhatsApp ile mesaj gönder",
      openMenu: "İletişim menüsünü aç",
      closeMenu: "Menüyü kapat",
    },
    footer: {
      allRightsReserved: "Tüm hakları saklıdır.",
    },
    ui: {
      skipToContent: "İçeriğe geç",
      mainNav: "Ana menü",
      nav: {
        work: "Projeler",
        gists: "Gist'ler",
        writing: "Yazılar",
        resume: "Özgeçmiş",
        contact: "İletişim",
      },
      getInTouch: "İletişime geç",
      email: "E-posta",
      backHome: "Ana Sayfa",
      backToBlog: "Blog'a dön",
      originallyOnMedium: "İlk olarak Medium'da yayımlandı",
      privacyPolicy: "Gizlilik Politikası",
      rss: "RSS akışı",
      theme: {
        toggle: "Temayı değiştir",
        light: "Açık",
        dark: "Koyu",
        system: "Sistem",
      },
      language: "Dili değiştir",
      cookie: {
        message:
          "Bu site analiz için çerez kullanır (Google Analytics, Microsoft Clarity).",
        accept: "Kabul et",
        decline: "Reddet",
      },
      resumeNotFound: "Özgeçmiş bulunamadı",
      breadcrumb: "Gezinti yolu",
      published: "Yayınlandı",
      updated: "Güncellendi",
      flagship: "Ana proje",
      tldr: "Özetle",
      faq: "Sıkça sorulan sorular",
      writtenBy: "Yazar",
      alsoAvailableIn: "Diğer dillerde",
      atAGlance: "Kısaca",
      focus: "Odak",
      openPdf: "PDF'i aç",
      notFoundTitle: "Sayfa bulunamadı",
      notFoundBody: "Bu sayfa yok ya da taşındı.",
      layers: {
        all: "Tümü",
        ai: "Yapay Zeka ve Ajanlar",
        platform: "Platform ve Altyapı",
        oss: "Kütüphaneler ve Açık Kaynak",
        products: "Ürünler",
      },
      hero: {
        positioningBefore: "",
        positioningAccent: "Canlıya çıkan",
        positioningAfter:
          " sistemler tasarlıyorum: dağıtık sistemler ve yapay zekâ ajanları.",
        explore: "Sistemi keşfet",
      },
      summary: {
        title: "Yönetici özeti",
        role: "Rol",
        architectOf: "Mimarı olduğu",
        projects: "Projeler",
        gists: "Gist'ler",
        posts: "Yazılar",
        certificates: "Sertifikalar",
      },
      latestPosts: "Son yazılar",
      live: "canlı",
      workByLayer: "Katmanlara göre seçili işler",
      map: {
        captionHover:
          "teknoloji yığınını görmek için bir düğümün üzerine gelin",
        captionTap: "teknoloji yığınını görmek için bir düğüme dokunun",
        title: "Sistem haritası",
        filter: "Katmana göre filtrele",
        nodes: "Düğüm",
      },
      recentlyAdded: "Son eklenenler",
      viewAll: "Tüm yazılar",
    },
  },
  de: {
    nav: {
      home: "Startseite",
      about: "Über mich",
      projects: "Projekte",
      blog: "Blog",
      certificates: "Zertifikate",
    },
    sections: {
      about: {
        title: "Über mich",
        skills: "Fähigkeiten",
        languages: "Programmiersprachen",
        resume: "Lebenslauf",
        frontend: "Frontend",
        backend: "Backend",
        databases: "Datenbanken",
        tools: "Tools & Technologien",
      },
      projects: {
        title: "Projekte",
        viewProject: "Projekt ansehen",
        tags: "Tags",
      },
      gists: {
        title: "Gists",
        viewGist: "Gist ansehen",
      },
      blog: {
        title: "Beiträge",
        readMore: "Artikel lesen",
        publishedOn: "Veröffentlicht am",
        description: "Aktuelle Artikel und technische Blogbeiträge",
        copyForLLM: "Für AI kopieren",
        copied: "Kopiert!",
        copyLink: "Link zum Abschnitt kopieren",
        copyCode: "Code kopieren",
        tableOfContents: "In diesem Artikel",
        minRead: "Min. Lesezeit",
      },
      certificates: {
        title: "Zertifikate & Lizenzen",
        viewCredential: "Zertifikat ansehen",
      },
    },
    actions: {
      downloadCV: "Lebenslauf herunterladen",
      downloadPDF: "PDF herunterladen",
    },
    contact: {
      sendEmail: "E-Mail senden",
      sendWhatsApp: "WhatsApp-Nachricht senden",
      openMenu: "Kontaktmenü öffnen",
      closeMenu: "Menü schließen",
    },
    footer: {
      allRightsReserved: "Alle Rechte vorbehalten.",
    },
    ui: {
      skipToContent: "Zum Inhalt springen",
      mainNav: "Hauptnavigation",
      nav: {
        work: "Projekte",
        gists: "Gists",
        writing: "Artikel",
        resume: "Lebenslauf",
        contact: "Kontakt",
      },
      getInTouch: "Kontakt aufnehmen",
      email: "E-Mail",
      backHome: "Startseite",
      backToBlog: "Zurück zum Blog",
      originallyOnMedium: "Ursprünglich auf Medium veröffentlicht",
      privacyPolicy: "Datenschutzerklärung",
      rss: "RSS-Feed",
      theme: {
        toggle: "Design wechseln",
        light: "Hell",
        dark: "Dunkel",
        system: "System",
      },
      language: "Sprache ändern",
      cookie: {
        message:
          "Diese Website verwendet Cookies für Analysen (Google Analytics, Microsoft Clarity).",
        accept: "Akzeptieren",
        decline: "Ablehnen",
      },
      resumeNotFound: "Lebenslauf nicht gefunden",
      breadcrumb: "Brotkrumen",
      published: "Veröffentlicht",
      updated: "Aktualisiert",
      flagship: "Flaggschiff",
      tldr: "Kurz gesagt",
      faq: "Häufig gestellte Fragen",
      writtenBy: "Geschrieben von",
      alsoAvailableIn: "Auch verfügbar auf",
      atAGlance: "Auf einen Blick",
      focus: "Schwerpunkt",
      openPdf: "PDF öffnen",
      notFoundTitle: "Seite nicht gefunden",
      notFoundBody: "Diese Seite existiert nicht oder wurde verschoben.",
      layers: {
        all: "Alle",
        ai: "KI & Agenten",
        platform: "Plattform & Infrastruktur",
        oss: "Bibliotheken & Open Source",
        products: "Produkte",
      },
      hero: {
        positioningBefore: "Ich entwerfe Systeme, die ",
        positioningAccent: "live gehen",
        positioningAfter: " – verteilte Systeme & KI-Agenten.",
        explore: "System erkunden",
      },
      summary: {
        title: "Kurzprofil",
        role: "Rolle",
        architectOf: "Architekt von",
        projects: "Projekte",
        gists: "Gists",
        posts: "Artikel",
        certificates: "Zertifikate",
      },
      latestPosts: "Neueste Artikel",
      live: "live",
      workByLayer: "Ausgewählte Arbeiten nach Ebene",
      map: {
        captionHover: "Knoten überfahren, um den Stack zu sehen",
        captionTap: "Knoten antippen, um den Stack zu sehen",
        title: "Systemkarte",
        filter: "Nach Ebene filtern",
        nodes: "Knoten",
      },
      recentlyAdded: "Neu hinzugefügt",
      viewAll: "Alle Artikel",
    },
  },
  fr: {
    nav: {
      home: "Accueil",
      about: "À propos",
      projects: "Projets",
      blog: "Blog",
      certificates: "Certificats",
    },
    sections: {
      about: {
        title: "À propos de moi",
        skills: "Compétences",
        languages: "Langages de programmation",
        resume: "CV",
        frontend: "Frontend",
        backend: "Backend",
        databases: "Bases de données",
        tools: "Outils & Technologies",
      },
      projects: {
        title: "Projets",
        viewProject: "Voir le projet",
        tags: "Tags",
      },
      gists: {
        title: "Gists",
        viewGist: "Voir le gist",
      },
      blog: {
        title: "Articles",
        readMore: "Lire l'article",
        publishedOn: "Publié le",
        description: "Derniers articles et publications techniques",
        copyForLLM: "Copier pour AI",
        copied: "Copié !",
        copyLink: "Copier le lien de la section",
        copyCode: "Copier le code",
        tableOfContents: "Dans cet article",
        minRead: "min de lecture",
      },
      certificates: {
        title: "Certificats & Licences",
        viewCredential: "Voir le certificat",
      },
    },
    actions: {
      downloadCV: "Télécharger le CV",
      downloadPDF: "Télécharger le PDF",
    },
    contact: {
      sendEmail: "Envoyer un email",
      sendWhatsApp: "Envoyer un message WhatsApp",
      openMenu: "Ouvrir le menu de contact",
      closeMenu: "Fermer le menu",
    },
    footer: {
      allRightsReserved: "Tous droits réservés.",
    },
    ui: {
      skipToContent: "Aller au contenu",
      mainNav: "Navigation principale",
      nav: {
        work: "Projets",
        gists: "Gists",
        writing: "Articles",
        resume: "CV",
        contact: "Contact",
      },
      getInTouch: "Me contacter",
      email: "E-mail",
      backHome: "Accueil",
      backToBlog: "Retour au blog",
      originallyOnMedium: "Publié initialement sur Medium",
      privacyPolicy: "Politique de confidentialité",
      rss: "Flux RSS",
      theme: {
        toggle: "Changer de thème",
        light: "Clair",
        dark: "Sombre",
        system: "Système",
      },
      language: "Changer de langue",
      cookie: {
        message:
          "Ce site utilise des cookies à des fins d'analyse (Google Analytics, Microsoft Clarity).",
        accept: "Accepter",
        decline: "Refuser",
      },
      resumeNotFound: "CV introuvable",
      breadcrumb: "Fil d'Ariane",
      published: "Publié",
      updated: "Mis à jour",
      flagship: "Projet phare",
      tldr: "En bref",
      faq: "Questions fréquentes",
      writtenBy: "Écrit par",
      alsoAvailableIn: "Également disponible en",
      atAGlance: "En bref",
      focus: "Domaine",
      openPdf: "Ouvrir le PDF",
      notFoundTitle: "Page introuvable",
      notFoundBody: "Cette page n'existe pas ou a été déplacée.",
      layers: {
        all: "Tout",
        ai: "IA & agents",
        platform: "Plateforme & infra",
        oss: "Bibliothèques & open source",
        products: "Produits",
      },
      hero: {
        positioningBefore: "Je conçois des systèmes qui ",
        positioningAccent: "partent en production",
        positioningAfter: " — systèmes distribués & agents IA.",
        explore: "Explorer le système",
      },
      summary: {
        title: "Synthèse",
        role: "Rôle",
        architectOf: "Architecte de",
        projects: "Projets",
        gists: "Gists",
        posts: "Articles",
        certificates: "Certificats",
      },
      latestPosts: "Derniers articles",
      live: "en ligne",
      workByLayer: "Travaux choisis, par couche",
      map: {
        captionHover: "survolez un nœud pour voir sa stack",
        captionTap: "touchez un nœud pour voir sa stack",
        title: "Carte du système",
        filter: "Filtrer par couche",
        nodes: "Nœuds",
      },
      recentlyAdded: "Ajouts récents",
      viewAll: "Tous les articles",
    },
  },
  es: {
    nav: {
      home: "Inicio",
      about: "Sobre mí",
      projects: "Proyectos",
      blog: "Blog",
      certificates: "Certificados",
    },
    sections: {
      about: {
        title: "Sobre mí",
        skills: "Habilidades",
        languages: "Lenguajes de programación",
        resume: "Currículum",
        frontend: "Frontend",
        backend: "Backend",
        databases: "Bases de datos",
        tools: "Herramientas y Tecnologías",
      },
      projects: {
        title: "Proyectos",
        viewProject: "Ver proyecto",
        tags: "Etiquetas",
      },
      gists: {
        title: "Gists",
        viewGist: "Ver gist",
      },
      blog: {
        title: "Publicaciones",
        readMore: "Leer artículo",
        publishedOn: "Publicado el",
        description: "Últimos artículos y publicaciones técnicas",
        copyForLLM: "Copiar para AI",
        copied: "¡Copiado!",
        copyLink: "Copiar enlace a la sección",
        copyCode: "Copiar código",
        tableOfContents: "En este artículo",
        minRead: "min de lectura",
      },
      certificates: {
        title: "Certificados y Licencias",
        viewCredential: "Ver certificado",
      },
    },
    actions: {
      downloadCV: "Descargar CV",
      downloadPDF: "Descargar PDF",
    },
    contact: {
      sendEmail: "Enviar correo electrónico",
      sendWhatsApp: "Enviar mensaje de WhatsApp",
      openMenu: "Abrir menú de contacto",
      closeMenu: "Cerrar menú",
    },
    footer: {
      allRightsReserved: "Todos los derechos reservados.",
    },
    ui: {
      skipToContent: "Saltar al contenido",
      mainNav: "Navegación principal",
      nav: {
        work: "Proyectos",
        gists: "Gists",
        writing: "Artículos",
        resume: "Currículum",
        contact: "Contacto",
      },
      getInTouch: "Contactar",
      email: "Correo",
      backHome: "Inicio",
      backToBlog: "Volver al blog",
      originallyOnMedium: "Publicado originalmente en Medium",
      privacyPolicy: "Política de privacidad",
      rss: "Feed RSS",
      theme: {
        toggle: "Cambiar tema",
        light: "Claro",
        dark: "Oscuro",
        system: "Sistema",
      },
      language: "Cambiar idioma",
      cookie: {
        message:
          "Este sitio usa cookies para analítica (Google Analytics, Microsoft Clarity).",
        accept: "Aceptar",
        decline: "Rechazar",
      },
      resumeNotFound: "Currículum no encontrado",
      breadcrumb: "Ruta de navegación",
      published: "Publicado",
      updated: "Actualizado",
      flagship: "Proyecto insignia",
      tldr: "En resumen",
      faq: "Preguntas frecuentes",
      writtenBy: "Escrito por",
      alsoAvailableIn: "También disponible en",
      atAGlance: "De un vistazo",
      focus: "Enfoque",
      openPdf: "Abrir PDF",
      notFoundTitle: "Página no encontrada",
      notFoundBody: "Esta página no existe o se ha movido.",
      layers: {
        all: "Todo",
        ai: "IA y agentes",
        platform: "Plataforma e infraestructura",
        oss: "Librerías y código abierto",
        products: "Productos",
      },
      hero: {
        positioningBefore: "Diseño sistemas que ",
        positioningAccent: "llegan a producción",
        positioningAfter: " — sistemas distribuidos y agentes de IA.",
        explore: "Explorar el sistema",
      },
      summary: {
        title: "Resumen ejecutivo",
        role: "Rol",
        architectOf: "Arquitecto de",
        projects: "Proyectos",
        gists: "Gists",
        posts: "Artículos",
        certificates: "Certificados",
      },
      latestPosts: "Últimos artículos",
      live: "en vivo",
      workByLayer: "Trabajo seleccionado, por capa",
      map: {
        captionHover: "pasa el cursor sobre un nodo para ver su stack",
        captionTap: "toca un nodo para ver su stack",
        title: "Mapa del sistema",
        filter: "Filtrar por capa",
        nodes: "Nodos",
      },
      recentlyAdded: "Añadido recientemente",
      viewAll: "Todos los artículos",
    },
  },
  nl: {
    nav: {
      home: "Home",
      about: "Over mij",
      projects: "Projecten",
      blog: "Blog",
      certificates: "Certificaten",
    },
    sections: {
      about: {
        title: "Over mij",
        skills: "Vaardigheden",
        languages: "Programmeertalen",
        resume: "CV",
        frontend: "Frontend",
        backend: "Backend",
        databases: "Databases",
        tools: "Tools & Technologieën",
      },
      projects: {
        title: "Projecten",
        viewProject: "Bekijk project",
        tags: "Tags",
      },
      gists: {
        title: "Gists",
        viewGist: "Bekijk gist",
      },
      blog: {
        title: "Artikelen",
        readMore: "Lees artikel",
        publishedOn: "Gepubliceerd op",
        description: "Laatste artikelen en technische blogposts",
        copyForLLM: "Kopiëren voor AI",
        copied: "Gekopieerd!",
        copyLink: "Link naar sectie kopiëren",
        copyCode: "Code kopiëren",
        tableOfContents: "In dit artikel",
        minRead: "min leestijd",
      },
      certificates: {
        title: "Certificaten & Licenties",
        viewCredential: "Bekijk certificaat",
      },
    },
    actions: {
      downloadCV: "Download CV",
      downloadPDF: "PDF downloaden",
    },
    contact: {
      sendEmail: "E-mail verzenden",
      sendWhatsApp: "WhatsApp-bericht verzenden",
      openMenu: "Contactmenu openen",
      closeMenu: "Menu sluiten",
    },
    footer: {
      allRightsReserved: "Alle rechten voorbehouden.",
    },
    ui: {
      skipToContent: "Naar inhoud",
      mainNav: "Hoofdnavigatie",
      nav: {
        work: "Projecten",
        gists: "Gists",
        writing: "Artikelen",
        resume: "Cv",
        contact: "Contact",
      },
      getInTouch: "Neem contact op",
      email: "E-mail",
      backHome: "Home",
      backToBlog: "Terug naar blog",
      originallyOnMedium: "Oorspronkelijk gepubliceerd op Medium",
      privacyPolicy: "Privacybeleid",
      rss: "RSS-feed",
      theme: {
        toggle: "Thema wisselen",
        light: "Licht",
        dark: "Donker",
        system: "Systeem",
      },
      language: "Taal wijzigen",
      cookie: {
        message:
          "Deze site gebruikt cookies voor analyse (Google Analytics, Microsoft Clarity).",
        accept: "Accepteren",
        decline: "Weigeren",
      },
      resumeNotFound: "Cv niet gevonden",
      breadcrumb: "Kruimelpad",
      published: "Gepubliceerd",
      updated: "Bijgewerkt",
      flagship: "Vlaggenschip",
      tldr: "Kort gezegd",
      faq: "Veelgestelde vragen",
      writtenBy: "Geschreven door",
      alsoAvailableIn: "Ook beschikbaar in",
      atAGlance: "In één oogopslag",
      focus: "Focus",
      openPdf: "PDF openen",
      notFoundTitle: "Pagina niet gevonden",
      notFoundBody: "Deze pagina bestaat niet of is verplaatst.",
      layers: {
        all: "Alles",
        ai: "AI & agents",
        platform: "Platform & infra",
        oss: "Bibliotheken & open source",
        products: "Producten",
      },
      hero: {
        positioningBefore: "Ik ontwerp systemen die ",
        positioningAccent: "live gaan",
        positioningAfter: " — gedistribueerde systemen & AI-agents.",
        explore: "Verken het systeem",
      },
      summary: {
        title: "Samenvatting",
        role: "Rol",
        architectOf: "Architect van",
        projects: "Projecten",
        gists: "Gists",
        posts: "Artikelen",
        certificates: "Certificaten",
      },
      latestPosts: "Nieuwste artikelen",
      live: "live",
      workByLayer: "Geselecteerd werk, per laag",
      map: {
        captionHover: "beweeg over een node voor de stack",
        captionTap: "tik op een node voor de stack",
        title: "Systeemkaart",
        filter: "Filteren op laag",
        nodes: "Nodes",
      },
      recentlyAdded: "Recent toegevoegd",
      viewAll: "Alle artikelen",
    },
  },
  pt: {
    nav: {
      home: "Início",
      about: "Sobre",
      projects: "Projetos",
      blog: "Blog",
      certificates: "Certificados",
    },
    sections: {
      about: {
        title: "Sobre mim",
        skills: "Habilidades",
        languages: "Linguagens de programação",
        resume: "Currículo",
        frontend: "Frontend",
        backend: "Backend",
        databases: "Bancos de dados",
        tools: "Ferramentas & Tecnologias",
      },
      projects: {
        title: "Projetos",
        viewProject: "Ver projeto",
        tags: "Tags",
      },
      gists: {
        title: "Gists",
        viewGist: "Ver gist",
      },
      blog: {
        title: "Publicações",
        readMore: "Ler artigo",
        publishedOn: "Publicado em",
        description: "Últimos artigos e posts técnicos",
        copyForLLM: "Copiar para AI",
        copied: "Copiado!",
        copyLink: "Copiar link da seção",
        copyCode: "Copiar código",
        tableOfContents: "Neste artigo",
        minRead: "min de leitura",
      },
      certificates: {
        title: "Certificados & Licenças",
        viewCredential: "Ver certificado",
      },
    },
    actions: {
      downloadCV: "Baixar CV",
      downloadPDF: "Baixar PDF",
    },
    contact: {
      sendEmail: "Enviar email",
      sendWhatsApp: "Enviar mensagem do WhatsApp",
      openMenu: "Abrir menu de contato",
      closeMenu: "Fechar menu",
    },
    footer: {
      allRightsReserved: "Todos os direitos reservados.",
    },
    ui: {
      skipToContent: "Pular para o conteúdo",
      mainNav: "Navegação principal",
      nav: {
        work: "Projetos",
        gists: "Gists",
        writing: "Artigos",
        resume: "Currículo",
        contact: "Contato",
      },
      getInTouch: "Entrar em contato",
      email: "E-mail",
      backHome: "Início",
      backToBlog: "Voltar ao blog",
      originallyOnMedium: "Publicado originalmente no Medium",
      privacyPolicy: "Política de Privacidade",
      rss: "Feed RSS",
      theme: {
        toggle: "Alternar tema",
        light: "Claro",
        dark: "Escuro",
        system: "Sistema",
      },
      language: "Mudar idioma",
      cookie: {
        message:
          "Este site usa cookies para análise (Google Analytics, Microsoft Clarity).",
        accept: "Aceitar",
        decline: "Recusar",
      },
      resumeNotFound: "Currículo não encontrado",
      breadcrumb: "Trilha de navegação",
      published: "Publicado",
      updated: "Atualizado",
      flagship: "Projeto principal",
      tldr: "Em resumo",
      faq: "Perguntas frequentes",
      writtenBy: "Escrito por",
      alsoAvailableIn: "Também disponível em",
      atAGlance: "Em resumo",
      focus: "Foco",
      openPdf: "Abrir PDF",
      notFoundTitle: "Página não encontrada",
      notFoundBody: "Esta página não existe ou foi movida.",
      layers: {
        all: "Todos",
        ai: "IA e agentes",
        platform: "Plataforma e infraestrutura",
        oss: "Bibliotecas e código aberto",
        products: "Produtos",
      },
      hero: {
        positioningBefore: "Projeto sistemas que ",
        positioningAccent: "chegam à produção",
        positioningAfter: " — sistemas distribuídos e agentes de IA.",
        explore: "Explorar o sistema",
      },
      summary: {
        title: "Resumo executivo",
        role: "Função",
        architectOf: "Arquiteto de",
        projects: "Projetos",
        gists: "Gists",
        posts: "Artigos",
        certificates: "Certificados",
      },
      latestPosts: "Artigos recentes",
      live: "ao vivo",
      workByLayer: "Trabalhos selecionados, por camada",
      map: {
        captionHover: "passe o cursor sobre um nó para ver a stack",
        captionTap: "toque em um nó para ver a stack",
        title: "Mapa do sistema",
        filter: "Filtrar por camada",
        nodes: "Nós",
      },
      recentlyAdded: "Adicionados recentemente",
      viewAll: "Todos os artigos",
    },
  },
  it: {
    nav: {
      home: "Home",
      about: "Chi sono",
      projects: "Progetti",
      blog: "Blog",
      certificates: "Certificati",
    },
    sections: {
      about: {
        title: "Chi sono",
        skills: "Competenze",
        languages: "Linguaggi di programmazione",
        resume: "Curriculum",
        frontend: "Frontend",
        backend: "Backend",
        databases: "Database",
        tools: "Strumenti & Tecnologie",
      },
      projects: {
        title: "Progetti",
        viewProject: "Vedi progetto",
        tags: "Tag",
      },
      gists: {
        title: "Gist",
        viewGist: "Vedi gist",
      },
      blog: {
        title: "Articoli",
        readMore: "Leggi articolo",
        publishedOn: "Pubblicato il",
        description: "Ultimi articoli e post tecnici",
        copyForLLM: "Copia per AI",
        copied: "Copiato!",
        copyLink: "Copia link alla sezione",
        copyCode: "Copia codice",
        tableOfContents: "In questo articolo",
        minRead: "min di lettura",
      },
      certificates: {
        title: "Certificati & Licenze",
        viewCredential: "Vedi certificato",
      },
    },
    actions: {
      downloadCV: "Scarica CV",
      downloadPDF: "Scarica PDF",
    },
    contact: {
      sendEmail: "Invia email",
      sendWhatsApp: "Invia messaggio WhatsApp",
      openMenu: "Apri menu contatti",
      closeMenu: "Chiudi menu",
    },
    footer: {
      allRightsReserved: "Tutti i diritti riservati.",
    },
    ui: {
      skipToContent: "Vai al contenuto",
      mainNav: "Navigazione principale",
      nav: {
        work: "Progetti",
        gists: "Gist",
        writing: "Articoli",
        resume: "Curriculum",
        contact: "Contatti",
      },
      getInTouch: "Contattami",
      email: "Email",
      backHome: "Home",
      backToBlog: "Torna al blog",
      originallyOnMedium: "Pubblicato originariamente su Medium",
      privacyPolicy: "Informativa sulla privacy",
      rss: "Feed RSS",
      theme: {
        toggle: "Cambia tema",
        light: "Chiaro",
        dark: "Scuro",
        system: "Sistema",
      },
      language: "Cambia lingua",
      cookie: {
        message:
          "Questo sito utilizza cookie per l'analisi (Google Analytics, Microsoft Clarity).",
        accept: "Accetta",
        decline: "Rifiuta",
      },
      resumeNotFound: "Curriculum non trovato",
      breadcrumb: "Percorso di navigazione",
      published: "Pubblicato",
      updated: "Aggiornato",
      flagship: "Progetto di punta",
      tldr: "In breve",
      faq: "Domande frequenti",
      writtenBy: "Scritto da",
      alsoAvailableIn: "Disponibile anche in",
      atAGlance: "In sintesi",
      focus: "Focus",
      openPdf: "Apri PDF",
      notFoundTitle: "Pagina non trovata",
      notFoundBody: "Questa pagina non esiste o è stata spostata.",
      layers: {
        all: "Tutti",
        ai: "IA e agenti",
        platform: "Piattaforma e infrastruttura",
        oss: "Librerie e open source",
        products: "Prodotti",
      },
      hero: {
        positioningBefore: "Progetto sistemi che ",
        positioningAccent: "arrivano in produzione",
        positioningAfter: " — sistemi distribuiti e agenti IA.",
        explore: "Esplora il sistema",
      },
      summary: {
        title: "Sintesi",
        role: "Ruolo",
        architectOf: "Architetto di",
        projects: "Progetti",
        gists: "Gist",
        posts: "Articoli",
        certificates: "Certificati",
      },
      latestPosts: "Ultimi articoli",
      live: "live",
      workByLayer: "Lavori selezionati, per livello",
      map: {
        captionHover: "passa sopra un nodo per vederne lo stack",
        captionTap: "tocca un nodo per vederne lo stack",
        title: "Mappa del sistema",
        filter: "Filtra per livello",
        nodes: "Nodi",
      },
      recentlyAdded: "Aggiunti di recente",
      viewAll: "Tutti gli articoli",
    },
  },
  pl: {
    nav: {
      home: "Strona główna",
      about: "O mnie",
      projects: "Projekty",
      blog: "Blog",
      certificates: "Certyfikaty",
    },
    sections: {
      about: {
        title: "O mnie",
        skills: "Umiejętności",
        languages: "Języki programowania",
        resume: "CV",
        frontend: "Frontend",
        backend: "Backend",
        databases: "Bazy danych",
        tools: "Narzędzia i Technologie",
      },
      projects: {
        title: "Projekty",
        viewProject: "Zobacz projekt",
        tags: "Tagi",
      },
      gists: {
        title: "Gisty",
        viewGist: "Zobacz gist",
      },
      blog: {
        title: "Wpisy",
        readMore: "Czytaj artykuł",
        publishedOn: "Opublikowano",
        description: "Najnowsze artykuły i posty techniczne",
        copyForLLM: "Kopiuj dla AI",
        copied: "Skopiowano!",
        copyLink: "Kopiuj link do sekcji",
        copyCode: "Kopiuj kod",
        tableOfContents: "W tym artykule",
        minRead: "min czytania",
      },
      certificates: {
        title: "Certyfikaty i Licencje",
        viewCredential: "Zobacz certyfikat",
      },
    },
    actions: {
      downloadCV: "Pobierz CV",
      downloadPDF: "Pobierz PDF",
    },
    contact: {
      sendEmail: "Wyślij email",
      sendWhatsApp: "Wyślij wiadomość WhatsApp",
      openMenu: "Otwórz menu kontaktu",
      closeMenu: "Zamknij menu",
    },
    footer: {
      allRightsReserved: "Wszelkie prawa zastrzeżone.",
    },
    ui: {
      skipToContent: "Przejdź do treści",
      mainNav: "Nawigacja główna",
      nav: {
        work: "Projekty",
        gists: "Gisty",
        writing: "Artykuły",
        resume: "CV",
        contact: "Kontakt",
      },
      getInTouch: "Skontaktuj się",
      email: "E-mail",
      backHome: "Strona główna",
      backToBlog: "Wróć do bloga",
      originallyOnMedium: "Pierwotnie opublikowano na Medium",
      privacyPolicy: "Polityka prywatności",
      rss: "Kanał RSS",
      theme: {
        toggle: "Zmień motyw",
        light: "Jasny",
        dark: "Ciemny",
        system: "Systemowy",
      },
      language: "Zmień język",
      cookie: {
        message:
          "Ta strona używa plików cookie do analityki (Google Analytics, Microsoft Clarity).",
        accept: "Akceptuję",
        decline: "Odrzucam",
      },
      resumeNotFound: "Nie znaleziono CV",
      breadcrumb: "Ścieżka nawigacji",
      published: "Opublikowano",
      updated: "Zaktualizowano",
      flagship: "Flagowy projekt",
      tldr: "W skrócie",
      faq: "Często zadawane pytania",
      writtenBy: "Autor",
      alsoAvailableIn: "Dostępne także w",
      atAGlance: "W skrócie",
      focus: "Specjalizacja",
      openPdf: "Otwórz PDF",
      notFoundTitle: "Nie znaleziono strony",
      notFoundBody: "Ta strona nie istnieje lub została przeniesiona.",
      layers: {
        all: "Wszystko",
        ai: "AI i agenci",
        platform: "Platforma i infrastruktura",
        oss: "Biblioteki i open source",
        products: "Produkty",
      },
      hero: {
        positioningBefore: "Projektuję systemy, które ",
        positioningAccent: "trafiają na produkcję",
        positioningAfter: " — systemy rozproszone i agenci AI.",
        explore: "Poznaj system",
      },
      summary: {
        title: "Podsumowanie",
        role: "Rola",
        architectOf: "Architekt",
        projects: "Projekty",
        gists: "Gisty",
        posts: "Artykuły",
        certificates: "Certyfikaty",
      },
      latestPosts: "Najnowsze artykuły",
      live: "na żywo",
      workByLayer: "Wybrane prace według warstw",
      map: {
        captionHover: "najedź na węzeł, aby zobaczyć stos",
        captionTap: "dotknij węzła, aby zobaczyć stos",
        title: "Mapa systemu",
        filter: "Filtruj według warstwy",
        nodes: "Węzły",
      },
      recentlyAdded: "Ostatnio dodane",
      viewAll: "Wszystkie artykuły",
    },
  },
  ja: {
    nav: {
      home: "ホーム",
      about: "自己紹介",
      projects: "プロジェクト",
      blog: "ブログ",
      certificates: "資格",
    },
    sections: {
      about: {
        title: "自己紹介",
        skills: "スキル",
        languages: "プログラミング言語",
        resume: "履歴書",
        frontend: "フロントエンド",
        backend: "バックエンド",
        databases: "データベース",
        tools: "ツール＆テクノロジー",
      },
      projects: {
        title: "プロジェクト",
        viewProject: "プロジェクトを見る",
        tags: "タグ",
      },
      gists: {
        title: "Gist",
        viewGist: "Gistを見る",
      },
      blog: {
        title: "記事",
        readMore: "記事を読む",
        publishedOn: "公開日",
        description: "最新の記事と技術ブログ投稿",
        copyForLLM: "AI用にコピー",
        copied: "コピーしました！",
        copyLink: "セクションのリンクをコピー",
        copyCode: "コードをコピー",
        tableOfContents: "この記事の内容",
        minRead: "分で読める",
      },
      certificates: {
        title: "資格＆ライセンス",
        viewCredential: "資格を見る",
      },
    },
    actions: {
      downloadCV: "履歴書をダウンロード",
      downloadPDF: "PDFをダウンロード",
    },
    contact: {
      sendEmail: "メールを送る",
      sendWhatsApp: "WhatsAppメッセージを送る",
      openMenu: "連絡先メニューを開く",
      closeMenu: "メニューを閉じる",
    },
    footer: {
      allRightsReserved: "無断転載禁止",
    },
    ui: {
      skipToContent: "本文へスキップ",
      mainNav: "メインナビゲーション",
      nav: {
        work: "プロジェクト",
        gists: "Gist",
        writing: "記事",
        resume: "履歴書",
        contact: "お問い合わせ",
      },
      getInTouch: "連絡する",
      email: "メール",
      backHome: "ホーム",
      backToBlog: "ブログに戻る",
      originallyOnMedium: "Medium で最初に公開",
      privacyPolicy: "プライバシーポリシー",
      rss: "RSS フィード",
      theme: {
        toggle: "テーマを切り替え",
        light: "ライト",
        dark: "ダーク",
        system: "システム",
      },
      language: "言語を変更",
      cookie: {
        message:
          "このサイトは分析のために Cookie を使用しています（Google Analytics、Microsoft Clarity）。",
        accept: "同意する",
        decline: "拒否する",
      },
      resumeNotFound: "履歴書が見つかりません",
      breadcrumb: "パンくずリスト",
      published: "公開",
      updated: "更新",
      flagship: "代表プロジェクト",
      tldr: "要約",
      faq: "よくある質問",
      writtenBy: "執筆者",
      alsoAvailableIn: "他の言語",
      atAGlance: "概要",
      focus: "専門分野",
      openPdf: "PDFを開く",
      notFoundTitle: "ページが見つかりません",
      notFoundBody: "このページは存在しないか、移動しました。",
      layers: {
        all: "すべて",
        ai: "AI・エージェント",
        platform: "プラットフォーム・インフラ",
        oss: "ライブラリ・OSS",
        products: "プロダクト",
      },
      hero: {
        positioningBefore: "",
        positioningAccent: "本番で動く",
        positioningAfter:
          "システムを設計しています — 分散システムと AI エージェント。",
        explore: "システムを見る",
      },
      summary: {
        title: "エグゼクティブサマリー",
        role: "役職",
        architectOf: "設計を担当",
        projects: "プロジェクト",
        gists: "Gist",
        posts: "記事",
        certificates: "資格",
      },
      latestPosts: "最新記事",
      live: "稼働中",
      workByLayer: "レイヤー別の主な実績",
      map: {
        captionHover: "ノードにカーソルを合わせると技術スタックを表示",
        captionTap: "ノードをタップすると技術スタックを表示",
        title: "システムマップ",
        filter: "レイヤーで絞り込む",
        nodes: "ノード",
      },
      recentlyAdded: "最近の追加",
      viewAll: "すべての記事",
    },
  },
  ko: {
    nav: {
      home: "홈",
      about: "소개",
      projects: "프로젝트",
      blog: "블로그",
      certificates: "자격증",
    },
    sections: {
      about: {
        title: "소개",
        skills: "기술",
        languages: "프로그래밍 언어",
        resume: "이력서",
        frontend: "프론트엔드",
        backend: "백엔드",
        databases: "데이터베이스",
        tools: "도구 & 기술",
      },
      projects: {
        title: "프로젝트",
        viewProject: "프로젝트 보기",
        tags: "태그",
      },
      gists: {
        title: "Gist",
        viewGist: "Gist 보기",
      },
      blog: {
        title: "글",
        readMore: "글 읽기",
        publishedOn: "게시일",
        description: "최신 기사 및 기술 블로그 포스트",
        copyForLLM: "AI용 복사",
        copied: "복사됨!",
        copyLink: "섹션 링크 복사",
        copyCode: "코드 복사",
        tableOfContents: "이 글에서",
        minRead: "분 읽기",
      },
      certificates: {
        title: "자격증 & 라이선스",
        viewCredential: "자격증 보기",
      },
    },
    actions: {
      downloadCV: "이력서 다운로드",
      downloadPDF: "PDF 다운로드",
    },
    contact: {
      sendEmail: "이메일 보내기",
      sendWhatsApp: "WhatsApp 메시지 보내기",
      openMenu: "연락처 메뉴 열기",
      closeMenu: "메뉴 닫기",
    },
    footer: {
      allRightsReserved: "모든 권리 보유.",
    },
    ui: {
      skipToContent: "본문으로 건너뛰기",
      mainNav: "주 메뉴",
      nav: {
        work: "프로젝트",
        gists: "Gist",
        writing: "글",
        resume: "이력서",
        contact: "연락처",
      },
      getInTouch: "연락하기",
      email: "이메일",
      backHome: "홈",
      backToBlog: "블로그로 돌아가기",
      originallyOnMedium: "Medium에 처음 게시됨",
      privacyPolicy: "개인정보 처리방침",
      rss: "RSS 피드",
      theme: {
        toggle: "테마 전환",
        light: "라이트",
        dark: "다크",
        system: "시스템",
      },
      language: "언어 변경",
      cookie: {
        message:
          "이 사이트는 분석을 위해 쿠키를 사용합니다(Google Analytics, Microsoft Clarity).",
        accept: "동의",
        decline: "거부",
      },
      resumeNotFound: "이력서를 찾을 수 없습니다",
      breadcrumb: "이동 경로",
      published: "게시",
      updated: "업데이트",
      flagship: "대표 프로젝트",
      tldr: "요약",
      faq: "자주 묻는 질문",
      writtenBy: "작성자",
      alsoAvailableIn: "다른 언어",
      atAGlance: "한눈에 보기",
      focus: "전문 분야",
      openPdf: "PDF 열기",
      notFoundTitle: "페이지를 찾을 수 없습니다",
      notFoundBody: "이 페이지는 존재하지 않거나 이동되었습니다.",
      layers: {
        all: "전체",
        ai: "AI 및 에이전트",
        platform: "플랫폼 및 인프라",
        oss: "라이브러리 및 오픈소스",
        products: "제품",
      },
      hero: {
        positioningBefore: "",
        positioningAccent: "실제로 출시되는",
        positioningAfter: " 시스템을 설계합니다 — 분산 시스템과 AI 에이전트.",
        explore: "시스템 살펴보기",
      },
      summary: {
        title: "요약",
        role: "역할",
        architectOf: "설계 담당",
        projects: "프로젝트",
        gists: "Gist",
        posts: "글",
        certificates: "자격증",
      },
      latestPosts: "최근 글",
      live: "라이브",
      workByLayer: "레이어별 주요 작업",
      map: {
        captionHover: "노드에 마우스를 올리면 기술 스택이 보입니다",
        captionTap: "노드를 탭하면 기술 스택이 보입니다",
        title: "시스템 맵",
        filter: "레이어별 필터",
        nodes: "노드",
      },
      recentlyAdded: "최근 추가",
      viewAll: "모든 글",
    },
  },
  zh: {
    nav: {
      home: "首页",
      about: "关于",
      projects: "项目",
      blog: "博客",
      certificates: "证书",
    },
    sections: {
      about: {
        title: "关于我",
        skills: "技能",
        languages: "编程语言",
        resume: "简历",
        frontend: "前端",
        backend: "后端",
        databases: "数据库",
        tools: "工具与技术",
      },
      projects: {
        title: "项目",
        viewProject: "查看项目",
        tags: "标签",
      },
      gists: {
        title: "Gist",
        viewGist: "查看 Gist",
      },
      blog: {
        title: "文章",
        readMore: "阅读文章",
        publishedOn: "发布于",
        description: "最新文章和技术博客",
        copyForLLM: "复制给AI",
        copied: "已复制！",
        copyLink: "复制段落链接",
        copyCode: "复制代码",
        tableOfContents: "本文内容",
        minRead: "分钟阅读",
      },
      certificates: {
        title: "证书与执照",
        viewCredential: "查看证书",
      },
    },
    actions: {
      downloadCV: "下载简历",
      downloadPDF: "下载 PDF",
    },
    contact: {
      sendEmail: "发送邮件",
      sendWhatsApp: "发送 WhatsApp 消息",
      openMenu: "打开联系菜单",
      closeMenu: "关闭菜单",
    },
    footer: {
      allRightsReserved: "版权所有",
    },
    ui: {
      skipToContent: "跳到正文",
      mainNav: "主导航",
      nav: {
        work: "项目",
        gists: "Gist",
        writing: "文章",
        resume: "简历",
        contact: "联系",
      },
      getInTouch: "联系我",
      email: "邮箱",
      backHome: "首页",
      backToBlog: "返回博客",
      originallyOnMedium: "最初发布于 Medium",
      privacyPolicy: "隐私政策",
      rss: "RSS 订阅",
      theme: {
        toggle: "切换主题",
        light: "浅色",
        dark: "深色",
        system: "跟随系统",
      },
      language: "切换语言",
      cookie: {
        message:
          "本网站使用 Cookie 进行分析（Google Analytics、Microsoft Clarity）。",
        accept: "接受",
        decline: "拒绝",
      },
      resumeNotFound: "未找到简历",
      breadcrumb: "面包屑导航",
      published: "发布于",
      updated: "更新于",
      flagship: "旗舰项目",
      tldr: "摘要",
      faq: "常见问题",
      writtenBy: "作者",
      alsoAvailableIn: "其他语言版本",
      atAGlance: "概览",
      focus: "专注领域",
      openPdf: "打开 PDF",
      notFoundTitle: "页面未找到",
      notFoundBody: "此页面不存在或已移动。",
      layers: {
        all: "全部",
        ai: "AI 与智能体",
        platform: "平台与基础设施",
        oss: "库与开源",
        products: "产品",
      },
      hero: {
        positioningBefore: "我设计能",
        positioningAccent: "真正上线",
        positioningAfter: "的系统 —— 分布式系统与 AI 智能体。",
        explore: "探索系统",
      },
      summary: {
        title: "概要",
        role: "职位",
        architectOf: "架构负责",
        projects: "项目",
        gists: "Gist",
        posts: "文章",
        certificates: "证书",
      },
      latestPosts: "最新文章",
      live: "运行中",
      workByLayer: "按层级精选作品",
      map: {
        captionHover: "将鼠标悬停在节点上查看技术栈",
        captionTap: "点按节点查看技术栈",
        title: "系统地图",
        filter: "按层筛选",
        nodes: "节点",
      },
      recentlyAdded: "最近添加",
      viewAll: "全部文章",
    },
  },
  ru: {
    nav: {
      home: "Главная",
      about: "Обо мне",
      projects: "Проекты",
      blog: "Блог",
      certificates: "Сертификаты",
    },
    sections: {
      about: {
        title: "Обо мне",
        skills: "Навыки",
        languages: "Языки программирования",
        resume: "Резюме",
        frontend: "Фронтенд",
        backend: "Бэкенд",
        databases: "Базы данных",
        tools: "Инструменты и технологии",
      },
      projects: {
        title: "Проекты",
        viewProject: "Посмотреть проект",
        tags: "Теги",
      },
      gists: {
        title: "Гисты",
        viewGist: "Открыть гист",
      },
      blog: {
        title: "Публикации",
        readMore: "Читать статью",
        publishedOn: "Опубликовано",
        description: "Последние статьи и технические публикации",
        copyForLLM: "Копировать для AI",
        copied: "Скопировано!",
        copyLink: "Скопировать ссылку на раздел",
        copyCode: "Скопировать код",
        tableOfContents: "В этой статье",
        minRead: "мин чтения",
      },
      certificates: {
        title: "Сертификаты и лицензии",
        viewCredential: "Посмотреть сертификат",
      },
    },
    actions: {
      downloadCV: "Скачать резюме",
      downloadPDF: "Скачать PDF",
    },
    contact: {
      sendEmail: "Отправить email",
      sendWhatsApp: "Отправить сообщение WhatsApp",
      openMenu: "Открыть меню контактов",
      closeMenu: "Закрыть меню",
    },
    footer: {
      allRightsReserved: "Все права защищены.",
    },
    ui: {
      skipToContent: "Перейти к содержимому",
      mainNav: "Основная навигация",
      nav: {
        work: "Проекты",
        gists: "Гисты",
        writing: "Статьи",
        resume: "Резюме",
        contact: "Контакты",
      },
      getInTouch: "Связаться",
      email: "Эл. почта",
      backHome: "Главная",
      backToBlog: "Назад к блогу",
      originallyOnMedium: "Впервые опубликовано на Medium",
      privacyPolicy: "Политика конфиденциальности",
      rss: "RSS-лента",
      theme: {
        toggle: "Сменить тему",
        light: "Светлая",
        dark: "Тёмная",
        system: "Системная",
      },
      language: "Сменить язык",
      cookie: {
        message:
          "Этот сайт использует файлы cookie для аналитики (Google Analytics, Microsoft Clarity).",
        accept: "Принять",
        decline: "Отклонить",
      },
      resumeNotFound: "Резюме не найдено",
      breadcrumb: "Навигационная цепочка",
      published: "Опубликовано",
      updated: "Обновлено",
      flagship: "Флагманский проект",
      tldr: "Кратко",
      faq: "Частые вопросы",
      writtenBy: "Автор",
      alsoAvailableIn: "Также доступно на",
      atAGlance: "Коротко",
      focus: "Специализация",
      openPdf: "Открыть PDF",
      notFoundTitle: "Страница не найдена",
      notFoundBody: "Эта страница не существует или была перемещена.",
      layers: {
        all: "Все",
        ai: "ИИ и агенты",
        platform: "Платформа и инфраструктура",
        oss: "Библиотеки и open source",
        products: "Продукты",
      },
      hero: {
        positioningBefore: "Я проектирую системы, которые ",
        positioningAccent: "доходят до продакшена",
        positioningAfter: " — распределённые системы и ИИ-агенты.",
        explore: "Исследовать систему",
      },
      summary: {
        title: "Краткое резюме",
        role: "Должность",
        architectOf: "Архитектор",
        projects: "Проекты",
        gists: "Гисты",
        posts: "Статьи",
        certificates: "Сертификаты",
      },
      latestPosts: "Последние статьи",
      live: "онлайн",
      workByLayer: "Избранные работы по слоям",
      map: {
        captionHover: "наведите на узел, чтобы увидеть стек",
        captionTap: "нажмите на узел, чтобы увидеть стек",
        title: "Карта системы",
        filter: "Фильтр по слою",
        nodes: "Узлы",
      },
      recentlyAdded: "Недавно добавлено",
      viewAll: "Все статьи",
    },
  },
};
