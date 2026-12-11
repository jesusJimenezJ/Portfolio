export const LANGUAGES = [
  { code: 'es', label: 'ES', name: 'Español' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'fr', label: 'FR', name: 'Français' },
  { code: 'pt', label: 'PT', name: 'Português' }
]

export const I18N = {
  es: {
    nav: {
      trajectory: 'Trayectoria y Estudios',
      projects: 'Proyectos',
      services: 'Servicios',
      cta: 'Agendar / Cotizar',
      themeLight: 'Activar modo claro',
      themeDark: 'Activar modo oscuro'
    },
    hero: {
      exploreLabel: 'Explorar perfil:',
      ctaPrimary: 'Explorar 4 Ejes de Servicio',
      ctaSecondary: 'Ver Reel Interactivo',
      location: '📍 Lima, Perú (Remoto Global)',
      cardTechTitle: 'Tecnología & Sistemas',
      cardTechDesc: 'Téc. Desarrollo de Software (ISIL) · Est. Ing. de Sistemas (Escuela ISIL)',
      cardMindTitle: 'Psicología, Política Social & Neurociencias',
      cardMindDesc: 'Psicología y Maestría en Política Social (UNMSM) · Neurociencia (UNMSM) · Neurociencias (UPCH)',
      cardHealthTitle: 'Fisioterapia & Bienestar',
      cardHealthDesc: 'Téc. en Fisioterapia y Rehabilitación · Masoterapia Integral (Instituto San Pablo)'
    },
    modes: [
      {
        id: 'all',
        label: 'Visión Integral',
        badge: 'Perfil Multidisciplinario · Lima, Perú',
        headline: 'Ingeniería de software, neurociencias, datos y rehabilitación física.',
        subheadline: 'Articúlo el desarrollo Full-Stack y análisis MEL con formación en Psicología (UNMSM), Neurociencia (UNMSM), Neurociencias (UPCH), Ingeniería de Sistemas (Escuela ISIL) y Fisioterapia (Instituto San Pablo).',
        recommendedAxis: 'tech'
      },
      {
        id: 'tech',
        label: 'Software, Datos & SEO',
        badge: 'Téc. Desarrollo de Software · Est. Ing. Sistemas (Escuela ISIL)',
        headline: 'Aplicaciones web de alto rendimiento, sistemas de datos MEL y SEO técnico.',
        subheadline: 'Desarrollo en Vue 3, TypeScript, Python, Kotlin y SQL Server con puntuación 100/100 en Google Lighthouse y arquitectura de prerenderizado estático.',
        recommendedAxis: 'tech'
      },
      {
        id: 'mind',
        label: 'Psicología & Neurociencias',
        badge: 'UNMSM · UPCH · 11+ años en Proyectos Sociales',
        headline: 'Psicología, estimulación neurocognitiva y gestión de proyectos sociales.',
        subheadline: 'Más de una década como Responsable MEL y asesor psicológico, integrando Neurociencia (UNMSM / UPCH) y Política Social (UNMSM) en intervenciones basadas en evidencia.',
        recommendedAxis: 'mind'
      },
      {
        id: 'health',
        label: 'Fisioterapia & Bienestar',
        badge: 'Téc. Fisioterapia y Rehabilitación · Masoterapia Integral (San Pablo)',
        headline: 'Rehabilitación física y deportiva, terapia manual y autocuidado integral.',
        subheadline: 'Abordaje personalizado en recuperación funcional, masoterapia descontracturante, deportiva y relajante, y programas preventivos de salud.',
        recommendedAxis: 'health'
      }
    ],
    trajectory: {
      eyebrow: 'Formación & Trayectoria',
      title: 'Formación interdisciplinaria y experiencia comprobada',
      lead: 'Filtra por área para explorar mi recorrido académico (UNMSM, UPCH, Escuela ISIL, Instituto San Pablo) y experiencia profesional en proyectos sociales, tecnología y salud.',
      filters: { all: 'Vista Completa', tech: 'Software & Datos', mind: 'Psicología, Neuro & Social', health: 'Fisioterapia & Masoterapia' },
      degreesTitle: 'Formación Académica',
      ciscoTitle: 'Certificaciones Cisco (9)'
    },
    reel: {
      eyebrow: 'Portafolio Destacado · Interactive Reel',
      title: 'Proyectos reales desplegados en producción',
      lead: 'Presentación interactiva acelerada por GPU (sin archivos de video pesados) mostrando mis plataformas reales en GitHub.',
      pause: '❚❚ Pausar',
      play: '▶ Reproducir',
      liveBtn: 'Ver Proyecto en Vivo ↗',
      repoBtn: 'Repositorio GitHub'
    },
    services: {
      eyebrow: 'Arquitectura de Servicios',
      title: 'Cuatro ejes especializados, un mismo estándar de rigor',
      lead: 'Navega por cada eje para revisar los servicios disponibles, entregables y modalidades de atención presencial o virtual.',
      idealFor: 'Ideal para:',
      detailBtn: 'Ver detalle',
      quoteBtn: 'Agendar / Cotizar',
      modalIncludes: 'Qué incluye este servicio:',
      modalTarget: 'Dirigido a:',
      modalCta: 'Solicitar este servicio ahora →'
    },
    contact: {
      eyebrow: 'Contacto Inteligente',
      title: 'Coordina tu sesión, taller o proyecto',
      lead: 'Elige el servicio específico y genera automáticamente tu mensaje listo para enviar por WhatsApp o correo electrónico.',
      nameLabel: 'Tu nombre o institución',
      namePlaceholder: 'Ej. Ana Torres / Organización...',
      serviceLabel: 'Servicio específico',
      modalityLabel: 'Modalidad',
      modalities: ['Virtual / Remoto', 'Presencial en Lima, Perú', 'Híbrido / Por definir'],
      notesLabel: 'Detalles o consulta (opcional)',
      notesPlaceholder: 'Cuéntame brevemente qué necesitas...',
      previewLabel: 'Vista previa del mensaje generado',
      whatsappBtn: 'Enviar por WhatsApp ↗',
      emailBtn: 'Enviar por Correo ✉',
      msgGreetingNamed: (name) => `Hola Jesús, soy ${name}.`,
      msgGreetingAnon: 'Hola Jesús,',
      msgBody: (srv, mod) => `Me interesa coordinar respecto al servicio de "${srv}" (Modalidad: ${mod}).`,
      msgContext: (note) => `\nContexto adicional: ${note}`,
      msgClosing: '\n\nQuedo atento a tu disponibilidad.',
      mailSubject: (srv) => `Consulta: ${srv}`
    },
    footer: {
      summary: 'Lima, Perú · Software & Sistemas (ISIL), Psicología y Política Social (UNMSM), Neurociencias (UNMSM / UPCH) y Fisioterapia (San Pablo).'
    }
  },
  en: {
    nav: {
      trajectory: 'Background & Education',
      projects: 'Projects',
      services: 'Services',
      cta: 'Book / Quote',
      themeLight: 'Enable light mode',
      themeDark: 'Enable dark mode'
    },
    hero: {
      exploreLabel: 'Explore profile:',
      ctaPrimary: 'Explore 4 Service Pillars',
      ctaSecondary: 'Watch Interactive Reel',
      location: '📍 Lima, Peru (Global Remote)',
      cardTechTitle: 'Technology & Systems',
      cardTechDesc: 'Software Development Tech. (ISIL) · Systems Engineering Student (Escuela ISIL)',
      cardMindTitle: 'Psychology, Social Policy & Neurosciences',
      cardMindDesc: 'Psychology & M.A. in Social Policy (UNMSM) · Neuroscience (UNMSM) · Neurosciences (UPCH)',
      cardHealthTitle: 'Physiotherapy & Wellness',
      cardHealthDesc: 'Physiotherapy & Rehabilitation Tech. · Integral Massage Therapy (Instituto San Pablo)'
    },
    modes: [
      {
        id: 'all',
        label: 'Holistic View',
        badge: 'Multidisciplinary Profile · Lima, Peru',
        headline: 'Software engineering, neurosciences, data & physical rehabilitation.',
        subheadline: 'Bridging Full-Stack development and MEL analytics with academic training in Psychology (UNMSM), Neuroscience (UNMSM), Neurosciences (UPCH), Systems Engineering (Escuela ISIL), and Physiotherapy (Instituto San Pablo).',
        recommendedAxis: 'tech'
      },
      {
        id: 'tech',
        label: 'Software, Data & SEO',
        badge: 'Software Dev Tech. · Systems Engineering Student (Escuela ISIL)',
        headline: 'High-performance web apps, MEL data systems & technical SEO.',
        subheadline: 'Building with Vue 3, TypeScript, Python, Kotlin, and SQL Server achieving 100/100 Google Lighthouse scores and static prerendering (SSG).',
        recommendedAxis: 'tech'
      },
      {
        id: 'mind',
        label: 'Psychology & Neurosciences',
        badge: 'UNMSM · UPCH · 11+ Years in Social Projects',
        headline: 'Psychology, neurocognitive stimulation & social project management.',
        subheadline: 'Over a decade as MEL Lead and psychological advisor, integrating Neuroscience (UNMSM / UPCH) and Social Policy (UNMSM) into evidence-based programs.',
        recommendedAxis: 'mind'
      },
      {
        id: 'health',
        label: 'Physiotherapy & Wellness',
        badge: 'Physiotherapy & Rehab Tech. · Integral Massage Therapy (San Pablo)',
        headline: 'Physical & sports rehabilitation, manual therapy & holistic self-care.',
        subheadline: 'Personalized functional recovery, deep-tissue, sports, and relaxation massage therapy, plus preventive health programs.',
        recommendedAxis: 'health'
      }
    ],
    trajectory: {
      eyebrow: 'Education & Experience',
      title: 'Interdisciplinary education and proven track record',
      lead: 'Filter by domain to explore my academic degrees (UNMSM, UPCH, Escuela ISIL, Instituto San Pablo) and experience across social projects, tech, and healthcare.',
      filters: { all: 'Full Overview', tech: 'Software & Data', mind: 'Psychology, Neuro & Social', health: 'Physiotherapy & Massage' },
      degreesTitle: 'Academic Education',
      ciscoTitle: 'Cisco Certifications (9)'
    },
    reel: {
      eyebrow: 'Featured Portfolio · Interactive Reel',
      title: 'Live production projects on GitHub',
      lead: 'GPU-accelerated interactive showcase (zero heavy video files) highlighting real platforms deployed in production.',
      pause: '❚❚ Pause',
      play: '▶ Play',
      liveBtn: 'View Live Project ↗',
      repoBtn: 'GitHub Repository'
    },
    services: {
      eyebrow: 'Service Architecture',
      title: 'Four specialized pillars, one standard of rigor',
      lead: 'Browse each pillar to review available services, deliverables, and in-person or remote modalities.',
      idealFor: 'Ideal for:',
      detailBtn: 'View details',
      quoteBtn: 'Book / Quote',
      modalIncludes: 'What is included:',
      modalTarget: 'Designed for:',
      modalCta: 'Request this service now →'
    },
    contact: {
      eyebrow: 'Smart Contact',
      title: 'Schedule your session, workshop, or project',
      lead: 'Select a specific service to auto-generate a ready-to-send message for WhatsApp or Email.',
      nameLabel: 'Your name or organization',
      namePlaceholder: 'e.g. Jane Doe / Organization...',
      serviceLabel: 'Specific service',
      modalityLabel: 'Modality',
      modalities: ['Virtual / Remote', 'In-person in Lima, Peru', 'Hybrid / TBD'],
      notesLabel: 'Details or inquiry (optional)',
      notesPlaceholder: 'Briefly describe what you need...',
      previewLabel: 'Generated message preview',
      whatsappBtn: 'Send via WhatsApp ↗',
      emailBtn: 'Send via Email ✉',
      msgGreetingNamed: (name) => `Hello Jesús, my name is ${name}.`,
      msgGreetingAnon: 'Hello Jesús,',
      msgBody: (srv, mod) => `I would like to coordinate regarding "${srv}" (Modality: ${mod}).`,
      msgContext: (note) => `\nAdditional context: ${note}`,
      msgClosing: '\n\nLooking forward to your availability.',
      mailSubject: (srv) => `Inquiry: ${srv}`
    },
    footer: {
      summary: 'Lima, Peru · Software & Systems (ISIL), Psychology & Social Policy (UNMSM), Neurosciences (UNMSM / UPCH) & Physiotherapy (San Pablo).'
    }
  },
  fr: {
    nav: {
      trajectory: 'Parcours & Études',
      projects: 'Projets',
      services: 'Services',
      cta: 'Réserver / Devis',
      themeLight: 'Activer le mode clair',
      themeDark: 'Activer le mode sombre'
    },
    hero: {
      exploreLabel: 'Explorer le profil :',
      ctaPrimary: 'Explorer les 4 Axes de Services',
      ctaSecondary: 'Voir le Reel Interactif',
      location: '📍 Lima, Pérou (Télétravail International)',
      cardTechTitle: 'Technologie & Systèmes',
      cardTechDesc: 'Tech. Développement Logiciel (ISIL) · Étudiant Ingénierie des Systèmes (Escuela ISIL)',
      cardMindTitle: 'Psychologie, Politique Sociale & Neurosciences',
      cardMindDesc: 'Psychologie & Master Politique Sociale (UNMSM) · Neuroscience (UNMSM) · Neurosciences (UPCH)',
      cardHealthTitle: 'Physiothérapie & Bien-être',
      cardHealthDesc: 'Tech. Physiothérapie et Rééducation · Massothérapie Intégrale (Instituto San Pablo)'
    },
    modes: [
      {
        id: 'all',
        label: 'Vision Intégrale',
        badge: 'Profil Multidisciplinaire · Lima, Pérou',
        headline: 'Ingénierie logicielle, neurosciences, données et rééducation physique.',
        subheadline: 'J’allie le développement Full-Stack et l’analyse MEL à une formation en Psychologie (UNMSM), Neuroscience (UNMSM), Neurosciences (UPCH), Ingénierie des Systèmes (Escuela ISIL) et Physiothérapie (Instituto San Pablo).',
        recommendedAxis: 'tech'
      },
      {
        id: 'tech',
        label: 'Logiciel, Données & SEO',
        badge: 'Tech. Développement Logiciel · Étudiant Ing. Systèmes (Escuela ISIL)',
        headline: 'Applications web haute performance, systèmes MEL et SEO technique.',
        subheadline: 'Développement en Vue 3, TypeScript, Python, Kotlin et SQL Server avec un score de 100/100 sur Google Lighthouse et pré-rendu statique (SSG).',
        recommendedAxis: 'tech'
      },
      {
        id: 'mind',
        label: 'Psychologie & Neurosciences',
        badge: 'UNMSM · UPCH · 11+ ans en Projets Sociaux',
        headline: 'Psychologie, stimulation neurocognitive et gestion de projets sociaux.',
        subheadline: 'Plus d’une décennie comme Responsable MEL et conseiller psychologique, intégrant Neurosciences (UNMSM / UPCH) et Politique Sociale (UNMSM).',
        recommendedAxis: 'mind'
      },
      {
        id: 'health',
        label: 'Physiothérapie & Bien-être',
        badge: 'Tech. Physiothérapie & Rééducation · Massothérapie Intégrale (San Pablo)',
        headline: 'Rééducation physique et sportive, thérapie manuelle et bien-être global.',
        subheadline: 'Approche personnalisée en récupération fonctionnelle, massothérapie décontracturante, sportive et relaxante, et programmes de prévention.',
        recommendedAxis: 'health'
      }
    ],
    trajectory: {
      eyebrow: 'Formation & Parcours',
      title: 'Formation interdisciplinaire et expérience confirmée',
      lead: 'Filtrez par domaine pour découvrir mon parcours académique (UNMSM, UPCH, Escuela ISIL, Instituto San Pablo) et mon expérience professionnelle.',
      filters: { all: 'Vue Complète', tech: 'Logiciel & Données', mind: 'Psychologie, Neuro & Social', health: 'Physiothérapie & Massage' },
      degreesTitle: 'Formation Académique',
      ciscoTitle: 'Certifications Cisco (9)'
    },
    reel: {
      eyebrow: 'Portfolio · Reel Interactif',
      title: 'Projets réels déployés en production',
      lead: 'Présentation interactive accélérée par GPU mettant en valeur mes plateformes déployées sur GitHub.',
      pause: '❚❚ Pause',
      play: '▶ Lecture',
      liveBtn: 'Voir le Projet ↗',
      repoBtn: 'Dépôt GitHub'
    },
    services: {
      eyebrow: 'Architecture de Services',
      title: 'Quatre axes spécialisés, une même exigence de rigueur',
      lead: 'Parcourez chaque axe pour consulter les services disponibles, livrables et modalités en présentiel ou à distance.',
      idealFor: 'Idéal pour :',
      detailBtn: 'Détails',
      quoteBtn: 'Réserver / Devis',
      modalIncludes: 'Ce que comprend ce service :',
      modalTarget: 'Public cible :',
      modalCta: 'Demander ce service maintenant →'
    },
    contact: {
      eyebrow: 'Contact Intelligent',
      title: 'Planifiez votre séance, atelier ou projet',
      lead: 'Sélectionnez le service souhaité pour générer automatiquement votre message prêt à envoyer par WhatsApp ou e-mail.',
      nameLabel: 'Votre nom ou organisation',
      namePlaceholder: 'Ex. Camille Laurent / Organisation...',
      serviceLabel: 'Service spécifique',
      modalityLabel: 'Modalité',
      modalities: ['Virtuel / À distance', 'Présentiel à Lima, Pérou', 'Hybride / À définir'],
      notesLabel: 'Détails ou demande (optionnel)',
      notesPlaceholder: 'Décrivez brièvement votre besoin...',
      previewLabel: 'Aperçu du message généré',
      whatsappBtn: 'Envoyer via WhatsApp ↗',
      emailBtn: 'Envoyer par E-mail ✉',
      msgGreetingNamed: (name) => `Bonjour Jesús, je m'appelle ${name}.`,
      msgGreetingAnon: 'Bonjour Jesús,',
      msgBody: (srv, mod) => `Je souhaite échanger concernant le service « ${srv} » (Modalité : ${mod}).`,
      msgContext: (note) => `\nContexte supplémentaire : ${note}`,
      msgClosing: '\n\nDans l’attente de vos disponibilités.',
      mailSubject: (srv) => `Demande : ${srv}`
    },
    footer: {
      summary: 'Lima, Pérou · Logiciel & Systèmes (ISIL), Psychologie & Politique Sociale (UNMSM), Neurosciences (UNMSM / UPCH) & Physiothérapie (San Pablo).'
    }
  },
  pt: {
    nav: {
      trajectory: 'Trajetória e Formação',
      projects: 'Projetos',
      services: 'Serviços',
      cta: 'Agendar / Orçamento',
      themeLight: 'Ativar modo claro',
      themeDark: 'Ativar modo escuro'
    },
    hero: {
      exploreLabel: 'Explorar perfil:',
      ctaPrimary: 'Explorar 4 Eixos de Serviço',
      ctaSecondary: 'Ver Reel Interativo',
      location: '📍 Lima, Peru (Remoto Global)',
      cardTechTitle: 'Tecnologia & Sistemas',
      cardTechDesc: 'Téc. Desenvolvimento de Software (ISIL) · Est. Eng. de Sistemas (Escuela ISIL)',
      cardMindTitle: 'Psicologia, Política Social & Neurociências',
      cardMindDesc: 'Psicologia e Mestrado em Política Social (UNMSM) · Neurociência (UNMSM) · Neurociências (UPCH)',
      cardHealthTitle: 'Fisioterapia & Bem-estar',
      cardHealthDesc: 'Téc. em Fisioterapia e Reabilitação · Massoterapia Integral (Instituto San Pablo)'
    },
    modes: [
      {
        id: 'all',
        label: 'Visão Integral',
        badge: 'Perfil Multidisciplinar · Lima, Peru',
        headline: 'Engenharia de software, neurociências, dados e reabilitação física.',
        subheadline: 'Integro desenvolvimento Full-Stack e análise MEL com formação em Psicologia (UNMSM), Neurociência (UNMSM), Neurociências (UPCH), Engenharia de Sistemas (Escuela ISIL) e Fisioterapia (Instituto San Pablo).',
        recommendedAxis: 'tech'
      },
      {
        id: 'tech',
        label: 'Software, Dados & SEO',
        badge: 'Téc. Desenvolvimento de Software · Est. Eng. Sistemas (Escuela ISIL)',
        headline: 'Aplicações web de alto desempenho, sistemas de dados MEL e SEO técnico.',
        subheadline: 'Desenvolvimento em Vue 3, TypeScript, Python, Kotlin e SQL Server com pontuação 100/100 no Google Lighthouse e pré-renderização estática (SSG).',
        recommendedAxis: 'tech'
      },
      {
        id: 'mind',
        label: 'Psicologia & Neurociências',
        badge: 'UNMSM · UPCH · 11+ anos em Projetos Sociais',
        headline: 'Psicologia, estimulação neurocognitiva e gestão de projetos sociais.',
        subheadline: 'Mais de uma década como Responsável MEL e assessor psicológico, unindo Neurociência (UNMSM / UPCH) e Política Social (UNMSM) em intervenções baseadas em evidências.',
        recommendedAxis: 'mind'
      },
      {
        id: 'health',
        label: 'Fisioterapia & Bem-estar',
        badge: 'Téc. Fisioterapia e Reabilitação · Massoterapia Integral (San Pablo)',
        headline: 'Reabilitação física e esportiva, terapia manual e autocuidado integral.',
        subheadline: 'Abordagem personalizada em recuperação funcional, massoterapia descontraturante, esportiva e relaxante, e programas preventivos de saúde.',
        recommendedAxis: 'health'
      }
    ],
    trajectory: {
      eyebrow: 'Formação & Trajetória',
      title: 'Formação interdisciplinar e experiência comprovada',
      lead: 'Filtre por área para explorar minha formação acadêmica (UNMSM, UPCH, Escuela ISIL, Instituto San Pablo) e experiência profissional.',
      filters: { all: 'Visão Completa', tech: 'Software & Dados', mind: 'Psicologia, Neuro & Social', health: 'Fisioterapia & Massoterapia' },
      degreesTitle: 'Formação Acadêmica',
      ciscoTitle: 'Certificações Cisco (9)'
    },
    reel: {
      eyebrow: 'Portfólio em Destaque · Interactive Reel',
      title: 'Projetos reais em produção',
      lead: 'Apresentação interativa acelerada por GPU destacando minhas plataformas reais publicadas no GitHub.',
      pause: '❚❚ Pausar',
      play: '▶ Reproduzir',
      liveBtn: 'Ver Projeto ao Vivo ↗',
      repoBtn: 'Repositório GitHub'
    },
    services: {
      eyebrow: 'Arquitetura de Serviços',
      title: 'Quatro eixos especializados, um mesmo padrão de rigor',
      lead: 'Navegue por cada eixo para conferir os serviços disponíveis, entregáveis e modalidades presencial ou online.',
      idealFor: 'Ideal para:',
      detailBtn: 'Ver detalhes',
      quoteBtn: 'Agendar / Orçamento',
      modalIncludes: 'O que está incluído:',
      modalTarget: 'Indicado para:',
      modalCta: 'Solicitar este serviço agora →'
    },
    contact: {
      eyebrow: 'Contato Inteligente',
      title: 'Agende sua sessão, workshop ou projeto',
      lead: 'Escolha o serviço específico e gere automaticamente sua mensagem pronta para enviar pelo WhatsApp ou e-mail.',
      nameLabel: 'Seu nome ou instituição',
      namePlaceholder: 'Ex. Mariana Silva / Organização...',
      serviceLabel: 'Serviço específico',
      modalityLabel: 'Modalidade',
      modalities: ['Virtual / Remoto', 'Presencial em Lima, Peru', 'Híbrido / A definir'],
      notesLabel: 'Detalhes ou dúvida (opcional)',
      notesPlaceholder: 'Conte brevemente o que você precisa...',
      previewLabel: 'Pré-visualização da mensagem gerada',
      whatsappBtn: 'Enviar pelo WhatsApp ↗',
      emailBtn: 'Enviar por E-mail ✉',
      msgGreetingNamed: (name) => `Olá Jesús, meu nome é ${name}.`,
      msgGreetingAnon: 'Olá Jesús,',
      msgBody: (srv, mod) => `Tenho interesse em coordenar o serviço de "${srv}" (Modalidade: ${mod}).`,
      msgContext: (note) => `\nContexto adicional: ${note}`,
      msgClosing: '\n\nFico no aguardo da sua disponibilidade.',
      mailSubject: (srv) => `Consulta: ${srv}`
    },
    footer: {
      summary: 'Lima, Peru · Software & Sistemas (ISIL), Psicologia e Política Social (UNMSM), Neurociências (UNMSM / UPCH) e Fisioterapia (San Pablo).'
    }
  }
}