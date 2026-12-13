export const LANGUAGES = [
  { code: 'es', label: 'ES', name: 'Español' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'fr', label: 'FR', name: 'Français' },
  { code: 'pt', label: 'PT', name: 'Português' },
  { code: 'it', label: 'IT', name: 'Italiano' }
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
      ctaPrimary: 'Explorar 5 Ejes de Servicio',
      ctaSecondary: 'Ver Reel Interactivo',
      location: '📍 Lima, Perú (Remoto Global)',
      cardTechTitle: 'Tecnología & Sistemas',
      cardTechDesc: 'Téc. Desarrollo de Software (ISIL) · Est. Ing. de Sistemas (Escuela ISIL)',
      cardMindTitle: 'Psicología, Neurociencias & Política Social',
      cardMindDesc: 'Psicología y Maestría en Política Social (UNMSM) · Neurociencia (UNMSM) · Neurociencias (UPCH)',
      cardHealthTitle: 'Fisioterapia, Bienestar & Producción Audiovisual',
      cardHealthDesc: 'Téc. en Fisioterapia y Masoterapia Integral (San Pablo) · Fotografía y Filmografía Documental'
    },
    modes: [
      {
        id: 'all',
        label: 'Visión Integral',
        badge: 'Perfil Multidisciplinario · Lima, Perú',
        headline: 'Software, neurociencias, proyectos sociales, fisioterapia y producción audiovisual.',
        subheadline: 'Articúlo el desarrollo Full-Stack y análisis MEL con formación en Psicología y Política Social (UNMSM), Neurociencias (UNMSM / UPCH), Ingeniería de Sistemas (Escuela ISIL), Fisioterapia (San Pablo) y Fotografía & Filmografía.',
        recommendedAxis: 'tech'
      },
      {
        id: 'tech',
        label: 'Software, Datos & SEO',
        badge: 'Téc. Desarrollo de Software · Est. Ing. Sistemas (Escuela ISIL)',
        headline: 'Aplicaciones web de alto rendimiento, sistemas de datos y SEO técnico.',
        subheadline: 'Desarrollo en Vue 3, TypeScript, Python, Kotlin y SQL Server con puntuación 100/100 en Google Lighthouse y arquitectura de prerenderizado estático.',
        recommendedAxis: 'tech'
      },
      {
        id: 'mind',
        label: 'Psicología, Neuro & Actitudes',
        badge: 'Psicología (UNMSM) · Neurociencia (UNMSM) · Neurociencias (UPCH)',
        headline: 'Psicología, estimulación neurocognitiva y cambio de actitudes.',
        subheadline: 'Orientación psicológica, prevención del deterioro cognitivo y estrategias basadas en neurociencias para la regulación emocional, toma de decisiones y transformación de hábitos.',
        recommendedAxis: 'mind'
      },
      {
        id: 'social',
        label: 'Proyectos Sociales & Comunidad',
        badge: 'Maestría en Política Social (UNMSM) · 11+ años en Gestión MEL',
        headline: 'Psicología social, proyectos sociales y fortalecimiento comunitario.',
        subheadline: 'Más de una década formulando, monitoreando y evaluando programas sociales (MEL), sistematizando experiencias y fortaleciendo capacidades en organizaciones y territorios.',
        recommendedAxis: 'social'
      },
      {
        id: 'health',
        label: 'Fisioterapia & Bienestar',
        badge: 'Téc. Fisioterapia y Rehabilitación · Masoterapia Integral (San Pablo)',
        headline: 'Rehabilitación física y deportiva, terapia manual y autocuidado integral.',
        subheadline: 'Abordaje personalizado en recuperación funcional, masoterapia descontracturante, deportiva y relajante, y programas preventivos de salud.',
        recommendedAxis: 'health'
      },
      {
        id: 'visual',
        label: 'Fotografía & Filmografía',
        badge: 'Narrativa Visual · Registro Documental & Producción Audiovisual',
        headline: 'Fotografía digital, filmografía documental y producción audiovisual.',
        subheadline: 'Dirección visual, retratos profesionales, cobertura de eventos y piezas audiovisuales documentales o institucionales con estética cuidada y narrativa humana.',
        recommendedAxis: 'visual'
      }
    ],
    trajectory: {
      eyebrow: 'Formación & Trayectoria',
      title: 'Formación interdisciplinaria y experiencia comprobada',
      lead: 'Filtra por área para explorar mi recorrido académico (UNMSM, UPCH, Escuela ISIL, Instituto San Pablo) y experiencia en tecnología, neurociencias, proyectos sociales, salud y producción audiovisual.',
      filters: {
        all: 'Vista Completa',
        tech: 'Software & Datos',
        mind: 'Psicología & Neuro',
        social: 'Social & Comunitario',
        health: 'Fisioterapia & Masoterapia',
        visual: 'Fotografía & Filmografía'
      },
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
      repoBtn: 'Repositorio GitHub',
      instaBtn: 'Ver Galería en Instagram (@elisee.centro) ↗'
    },
    services: {
      eyebrow: 'Arquitectura de Servicios',
      title: 'Cinco ejes especializados, un mismo estándar de rigor',
      lead: 'Navega por cada eje para revisar los servicios disponibles, entregables y modalidades de atención presencial o virtual.',
      idealFor: 'Ideal para:',
      detailBtn: 'Ver detalle',
      quoteBtn: 'Agendar / Cotizar',
      modalIncludes: 'Qué incluye este servicio:',
      modalTarget: 'Dirigido a:',
      modalCta: 'Solicitar este servicio ahora →',
      visualPortfolioLabel: 'Portafolio Fotográfico y Audiovisual:',
      visualPortfolioBtn: 'Explorar galería en @elisee.centro ↗'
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
      summary: 'Lima, Perú · Software & Sistemas (ISIL), Psicología y Política Social (UNMSM), Neurociencias (UNMSM / UPCH), Fisioterapia (San Pablo) y Fotografía & Filmografía.'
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
      ctaPrimary: 'Explore 5 Service Pillars',
      ctaSecondary: 'Watch Interactive Reel',
      location: '📍 Lima, Peru (Global Remote)',
      cardTechTitle: 'Technology & Systems',
      cardTechDesc: 'Software Development Tech. (ISIL) · Systems Engineering Student (Escuela ISIL)',
      cardMindTitle: 'Psychology, Neurosciences & Social Policy',
      cardMindDesc: 'Psychology & M.A. in Social Policy (UNMSM) · Neuroscience (UNMSM) · Neurosciences (UPCH)',
      cardHealthTitle: 'Physiotherapy, Wellness & Audiovisual Production',
      cardHealthDesc: 'Physiotherapy & Integral Massage Tech. (San Pablo) · Documentary Photography & Filmmaking'
    },
    modes: [
      {
        id: 'all',
        label: 'Holistic View',
        badge: 'Multidisciplinary Profile · Lima, Peru',
        headline: 'Software, neurosciences, social projects, physiotherapy & filmmaking.',
        subheadline: 'Bridging Full-Stack development and MEL analytics with academic training in Psychology & Social Policy (UNMSM), Neurosciences (UNMSM / UPCH), Systems Engineering (Escuela ISIL), Physiotherapy (San Pablo), and Photography & Filmmaking.',
        recommendedAxis: 'tech'
      },
      {
        id: 'tech',
        label: 'Software, Data & SEO',
        badge: 'Software Dev Tech. · Systems Engineering Student (Escuela ISIL)',
        headline: 'High-performance web apps, data systems & technical SEO.',
        subheadline: 'Building with Vue 3, TypeScript, Python, Kotlin, and SQL Server achieving 100/100 Google Lighthouse scores and static prerendering (SSG).',
        recommendedAxis: 'tech'
      },
      {
        id: 'mind',
        label: 'Psychology, Neuro & Attitudes',
        badge: 'Psychology (UNMSM) · Neuroscience (UNMSM) · Neurosciences (UPCH)',
        headline: 'Psychology, neurocognitive stimulation & attitude change.',
        subheadline: 'Psychological counseling, cognitive decline prevention, and neuroscience-based interventions for emotional regulation, decision-making, and habit change.',
        recommendedAxis: 'mind'
      },
      {
        id: 'social',
        label: 'Social Projects & Community',
        badge: 'M.A. in Social Policy (UNMSM) · 11+ Years in MEL Management',
        headline: 'Social psychology, social projects & community strengthening.',
        subheadline: 'Over a decade designing, monitoring, and evaluating social programs (MEL), systematizing field learnings, and strengthening community organizations.',
        recommendedAxis: 'social'
      },
      {
        id: 'health',
        label: 'Physiotherapy & Wellness',
        badge: 'Physiotherapy & Rehab Tech. · Integral Massage Therapy (San Pablo)',
        headline: 'Physical & sports rehabilitation, manual therapy & holistic self-care.',
        subheadline: 'Personalized functional recovery, deep-tissue, sports, and relaxation massage therapy, plus preventive health programs.',
        recommendedAxis: 'health'
      },
      {
        id: 'visual',
        label: 'Photography & Filmmaking',
        badge: 'Visual Storytelling · Documentary & Audiovisual Production',
        headline: 'Digital photography, documentary filmmaking & audiovisual production.',
        subheadline: 'Visual direction, executive portraits, event coverage, and documentary or institutional video pieces with refined aesthetics and human-centered storytelling.',
        recommendedAxis: 'visual'
      }
    ],
    trajectory: {
      eyebrow: 'Education & Experience',
      title: 'Interdisciplinary education and proven track record',
      lead: 'Filter by domain to explore my academic degrees (UNMSM, UPCH, Escuela ISIL, Instituto San Pablo) and experience across tech, neurosciences, social projects, health, and audiovisuals.',
      filters: {
        all: 'Full Overview',
        tech: 'Software & Data',
        mind: 'Psychology & Neuro',
        social: 'Social & Community',
        health: 'Physiotherapy & Massage',
        visual: 'Photography & Film'
      },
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
      repoBtn: 'GitHub Repository',
      instaBtn: 'View Instagram Gallery (@elisee.centro) ↗'
    },
    services: {
      eyebrow: 'Service Architecture',
      title: 'Five specialized pillars, one standard of rigor',
      lead: 'Browse each pillar to review available services, deliverables, and in-person or remote modalities.',
      idealFor: 'Ideal for:',
      detailBtn: 'View details',
      quoteBtn: 'Book / Quote',
      modalIncludes: 'What is included:',
      modalTarget: 'Designed for:',
      modalCta: 'Request this service now →',
      visualPortfolioLabel: 'Photography & Filmmaking Portfolio:',
      visualPortfolioBtn: 'Explore gallery on @elisee.centro ↗'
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
      summary: 'Lima, Peru · Software & Systems (ISIL), Psychology & Social Policy (UNMSM), Neurosciences (UNMSM / UPCH), Physiotherapy (San Pablo) & Photography/Filmmaking.'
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
      ctaPrimary: 'Explorer les 5 Axes de Services',
      ctaSecondary: 'Voir le Reel Interactif',
      location: '📍 Lima, Pérou (Télétravail International)',
      cardTechTitle: 'Technologie & Systèmes',
      cardTechDesc: 'Tech. Développement Logiciel (ISIL) · Étudiant Ingénierie des Systèmes (Escuela ISIL)',
      cardMindTitle: 'Psychologie, Neurosciences & Politique Sociale',
      cardMindDesc: 'Psychologie & Master Politique Sociale (UNMSM) · Neuroscience (UNMSM) · Neurosciences (UPCH)',
      cardHealthTitle: 'Physiothérapie, Bien-être & Production Audiovisuelle',
      cardHealthDesc: 'Tech. Physiothérapie & Massothérapie (San Pablo) · Photographie & Réalisation Documentaire'
    },
    modes: [
      {
        id: 'all',
        label: 'Vision Intégrale',
        badge: 'Profil Multidisciplinaire · Lima, Pérou',
        headline: 'Logiciel, neurosciences, projets sociaux, physiothérapie et cinéma documentaire.',
        subheadline: 'J’allie le développement Full-Stack et l’analyse MEL à une formation en Psychologie et Politique Sociale (UNMSM), Neurosciences (UNMSM / UPCH), Ingénierie des Systèmes (Escuela ISIL), Physiothérapie (San Pablo) et Photographie & Filmographie.',
        recommendedAxis: 'tech'
      },
      {
        id: 'tech',
        label: 'Logiciel, Données & SEO',
        badge: 'Tech. Développement Logiciel · Étudiant Ing. Systèmes (Escuela ISIL)',
        headline: 'Applications web haute performance, systèmes de données et SEO technique.',
        subheadline: 'Développement en Vue 3, TypeScript, Python, Kotlin et SQL Server avec un score de 100/100 sur Google Lighthouse et pré-rendu statique (SSG).',
        recommendedAxis: 'tech'
      },
      {
        id: 'mind',
        label: 'Psychologie, Neuro & Attitudes',
        badge: 'Psychologie (UNMSM) · Neuroscience (UNMSM) · Neurosciences (UPCH)',
        headline: 'Psychologie, stimulation neurocognitive et changement d’attitudes.',
        subheadline: 'Conseil psychologique, prévention du déclin cognitif et stratégies fondées sur les neurosciences pour la régulation émotionnelle et le changement d’habitudes.',
        recommendedAxis: 'mind'
      },
      {
        id: 'social',
        label: 'Projets Sociaux & Communauté',
        badge: 'Master en Politique Sociale (UNMSM) · 11+ ans en Gestion MEL',
        headline: 'Psychologie sociale, projets sociaux et renforcement communautaire.',
        subheadline: 'Plus d’une décennie dans la conception, le suivi et l’évaluation de projets sociaux (MEL), la capitalisation d’expériences et le développement communautaire.',
        recommendedAxis: 'social'
      },
      {
        id: 'health',
        label: 'Physiothérapie & Bien-être',
        badge: 'Tech. Physiothérapie & Rééducation · Massothérapie Intégrale (San Pablo)',
        headline: 'Rééducation physique et sportive, thérapie manuelle et bien-être global.',
        subheadline: 'Approche personnalisée en récupération fonctionnelle, massothérapie décontracturante, sportive et relaxante, et programmes de prévention.',
        recommendedAxis: 'health'
      },
      {
        id: 'visual',
        label: 'Photographie & Filmographie',
        badge: 'Narration Visuelle · Documentaire & Production Audiovisuelle',
        headline: 'Photographie numérique, filmographie documentaire et production audiovisuelle.',
        subheadline: 'Direction visuelle, portraits professionnels, reportages d’événements et films documentaires ou institutionnels à haute valeur narrative.',
        recommendedAxis: 'visual'
      }
    ],
    trajectory: {
      eyebrow: 'Formation & Parcours',
      title: 'Formation interdisciplinaire et expérience confirmée',
      lead: 'Filtrez par domaine pour découvrir mon parcours académique (UNMSM, UPCH, Escuela ISIL, Instituto San Pablo) et mon expérience professionnelle.',
      filters: {
        all: 'Vue Complète',
        tech: 'Logiciel & Données',
        mind: 'Psychologie & Neuro',
        social: 'Social & Communautaire',
        health: 'Physiothérapie & Massage',
        visual: 'Photo & Filmographie'
      },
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
      repoBtn: 'Dépôt GitHub',
      instaBtn: 'Voir la Galerie Instagram (@elisee.centro) ↗'
    },
    services: {
      eyebrow: 'Architecture de Services',
      title: 'Cinq axes spécialisés, une même exigence de rigueur',
      lead: 'Parcourez chaque axe pour consulter les services disponibles, livrables et modalités en présentiel ou à distance.',
      idealFor: 'Idéal pour :',
      detailBtn: 'Détails',
      quoteBtn: 'Réserver / Devis',
      modalIncludes: 'Ce que comprend ce service :',
      modalTarget: 'Public cible :',
      modalCta: 'Demander ce service maintenant →',
      visualPortfolioLabel: 'Portfolio Photo & Vidéo :',
      visualPortfolioBtn: 'Explorer la galerie sur @elisee.centro ↗'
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
      summary: 'Lima, Pérou · Logiciel & Systèmes (ISIL), Psychologie & Politique Sociale (UNMSM), Neurosciences (UNMSM / UPCH), Physiothérapie (San Pablo) & Photo/Filmographie.'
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
      ctaPrimary: 'Explorar 5 Eixos de Serviço',
      ctaSecondary: 'Ver Reel Interativo',
      location: '📍 Lima, Peru (Remoto Global)',
      cardTechTitle: 'Tecnologia & Sistemas',
      cardTechDesc: 'Téc. Desenvolvimento de Software (ISIL) · Est. Eng. de Sistemas (Escuela ISIL)',
      cardMindTitle: 'Psicologia, Neurociências & Política Social',
      cardMindDesc: 'Psicologia e Mestrado em Política Social (UNMSM) · Neurociência (UNMSM) · Neurociências (UPCH)',
      cardHealthTitle: 'Fisioterapia, Bem-estar & Produção Audiovisual',
      cardHealthDesc: 'Téc. em Fisioterapia e Massoterapia (San Pablo) · Fotografia e Filmografia Documental'
    },
    modes: [
      {
        id: 'all',
        label: 'Visão Integral',
        badge: 'Perfil Multidisciplinar · Lima, Peru',
        headline: 'Software, neurociências, projetos sociais, fisioterapia e produção audiovisual.',
        subheadline: 'Integro desenvolvimento Full-Stack e análise MEL com formação em Psicologia e Política Social (UNMSM), Neurociências (UNMSM / UPCH), Engenharia de Sistemas (Escuela ISIL), Fisioterapia (San Pablo) e Fotografia & Filmografia.',
        recommendedAxis: 'tech'
      },
      {
        id: 'tech',
        label: 'Software, Dados & SEO',
        badge: 'Téc. Desenvolvimento de Software · Est. Eng. Sistemas (Escuela ISIL)',
        headline: 'Aplicações web de alto desempenho, sistemas de dados e SEO técnico.',
        subheadline: 'Desenvolvimento em Vue 3, TypeScript, Python, Kotlin e SQL Server com pontuação 100/100 no Google Lighthouse e pré-renderização estática (SSG).',
        recommendedAxis: 'tech'
      },
      {
        id: 'mind',
        label: 'Psicologia, Neuro & Atitudes',
        badge: 'Psicologia (UNMSM) · Neurociência (UNMSM) · Neurociências (UPCH)',
        headline: 'Psicologia, estimulação neurocognitiva e mudança de atitudes.',
        subheadline: 'Aconselhamento psicológico, prevenção do declínio cognitivo e estratégias baseadas em neurociências para regulação emocional, tomada de decisão e mudança de hábitos.',
        recommendedAxis: 'mind'
      },
      {
        id: 'social',
        label: 'Projetos Sociais & Comunidade',
        badge: 'Mestrado em Política Social (UNMSM) · 11+ anos em Gestão MEL',
        headline: 'Psicologia social, projetos sociais e fortalecimento comunitário.',
        subheadline: 'Mais de uma década formulando, monitorando e avaliando programas sociais (MEL), sistematizando experiências e fortalecendo organizações e territórios.',
        recommendedAxis: 'social'
      },
      {
        id: 'health',
        label: 'Fisioterapia & Bem-estar',
        badge: 'Téc. Fisioterapia e Reabilitação · Massoterapia Integral (San Pablo)',
        headline: 'Reabilitação física e esportiva, terapia manual e autocuidado integral.',
        subheadline: 'Abordagem personalizada em recuperação funcional, massoterapia descontraturante, esportiva e relaxante, e programas preventivos de saúde.',
        recommendedAxis: 'health'
      },
      {
        id: 'visual',
        label: 'Fotografia & Filmografia',
        badge: 'Narrativa Visual · Registro Documental & Produção Audiovisual',
        headline: 'Fotografia digital, filmografia documental e produção audiovisual.',
        subheadline: 'Direção visual, retratos profissionais, cobertura de eventos e peças audiovisuais documentais ou institucionais com estética apurada e narrativa humana.',
        recommendedAxis: 'visual'
      }
    ],
    trajectory: {
      eyebrow: 'Formação & Trajetória',
      title: 'Formação interdisciplinar e experiência comprovada',
      lead: 'Filtre por área para explorar minha formação acadêmica (UNMSM, UPCH, Escuela ISIL, Instituto San Pablo) e experiência profissional.',
      filters: {
        all: 'Visão Completa',
        tech: 'Software & Dados',
        mind: 'Psicologia & Neuro',
        social: 'Social & Comunitário',
        health: 'Fisioterapia & Massoterapia',
        visual: 'Fotografia & Filmografia'
      },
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
      repoBtn: 'Repositório GitHub',
      instaBtn: 'Ver Galeria no Instagram (@elisee.centro) ↗'
    },
    services: {
      eyebrow: 'Arquitetura de Serviços',
      title: 'Cinco eixos especializados, um mesmo padrão de rigor',
      lead: 'Navegue por cada eixo para conferir os serviços disponíveis, entregáveis e modalidades presencial ou online.',
      idealFor: 'Ideal para:',
      detailBtn: 'Ver detalhes',
      quoteBtn: 'Agendar / Orçamento',
      modalIncludes: 'O que está incluído:',
      modalTarget: 'Indicado para:',
      modalCta: 'Solicitar este serviço agora →',
      visualPortfolioLabel: 'Portfólio Fotográfico e Audiovisual:',
      visualPortfolioBtn: 'Explorar galeria em @elisee.centro ↗'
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
      summary: 'Lima, Peru · Software & Sistemas (ISIL), Psicologia e Política Social (UNMSM), Neurociências (UNMSM / UPCH), Fisioterapia (San Pablo) e Fotografia & Filmografia.'
    }
  },
  it: {
    nav: {
      trajectory: 'Percorso e Studi',
      projects: 'Progetti',
      services: 'Servizi',
      cta: 'Prenota / Preventivo',
      themeLight: 'Attiva modalità chiara',
      themeDark: 'Attiva modalità scura'
    },
    hero: {
      exploreLabel: 'Esplora profilo:',
      ctaPrimary: 'Esplora 5 Assi di Servizio',
      ctaSecondary: 'Guarda Reel Interattivo',
      location: '📍 Lima, Perù (Remoto Globale)',
      cardTechTitle: 'Tecnologia & Sistemi',
      cardTechDesc: 'Tec. Sviluppo Software (ISIL) · Stud. Ing. dei Sistemi (Escuela ISIL)',
      cardMindTitle: 'Psicologia, Neuroscienze & Politica Sociale',
      cardMindDesc: 'Psicologia e Master in Politica Sociale (UNMSM) · Neuroscienza (UNMSM) · Neuroscienze (UPCH)',
      cardHealthTitle: 'Fisioterapia, Benessere & Produzione Audiovisiva',
      cardHealthDesc: 'Tec. in Fisioterapia e Massoterapia (San Pablo) · Fotografia e Filmografia Documentaria'
    },
    modes: [
      {
        id: 'all',
        label: 'Visione Integrale',
        badge: 'Profilo Multidisciplinare · Lima, Perù',
        headline: 'Software, neuroscienze, progetti sociali, fisioterapia e produzione audiovisiva.',
        subheadline: 'Integro sviluppo Full-Stack e analisi MEL con formazione in Psicologia e Politica Sociale (UNMSM), Neuroscienze (UNMSM / UPCH), Ingegneria dei Sistemi (Escuela ISIL), Fisioterapia (San Pablo) e Fotografia & Filmografia.',
        recommendedAxis: 'tech'
      },
      {
        id: 'tech',
        label: 'Software, Dati & SEO',
        badge: 'Tec. Sviluppo Software · Stud. Ing. Sistemi (Escuela ISIL)',
        headline: 'Applicazioni web ad alte prestazioni, sistemi di dati e SEO tecnico.',
        subheadline: 'Sviluppo in Vue 3, TypeScript, Python, Kotlin e SQL Server con punteggio 100/100 su Google Lighthouse e pre-rendering statico (SSG).',
        recommendedAxis: 'tech'
      },
      {
        id: 'mind',
        label: 'Psicologia, Neuro & Atteggiamenti',
        badge: 'Psicologia (UNMSM) · Neuroscienza (UNMSM) · Neuroscienze (UPCH)',
        headline: 'Psicologia, stimolazione neurocognitiva e cambiamento degli atteggiamenti.',
        subheadline: 'Consulenza psicologica, prevenzione del declino cognitivo e strategie basate sulle neuroscienze per la regolazione emotiva, il processo decisionale e il cambiamento delle abitudini.',
        recommendedAxis: 'mind'
      },
      {
        id: 'social',
        label: 'Progetti Sociali & Comunità',
        badge: 'Master in Politica Sociale (UNMSM) · 11+ anni in Gestione MEL',
        headline: 'Psicologia sociale, progetti sociali e rafforzamento comunitario.',
        subheadline: 'Oltre un decennio nella formulazione, monitoraggio e valutazione di programmi sociali (MEL), sistematizzazione di esperienze e rafforzamento di organizzazioni e territori.',
        recommendedAxis: 'social'
      },
      {
        id: 'health',
        label: 'Fisioterapia & Benessere',
        badge: 'Tec. Fisioterapia e Riabilitazione · Massoterapia Integrale (San Pablo)',
        headline: 'Riabilitazione fisica e sportiva, terapia manuale e cura di sé integrale.',
        subheadline: 'Approccio personalizzato nel recupero funzionale, massoterapia decontratturante, sportiva e rilassante, e programmi preventivi di salute.',
        recommendedAxis: 'health'
      },
      {
        id: 'visual',
        label: 'Fotografia & Filmografia',
        badge: 'Narrativa Visiva · Documentario & Produzione Audiovisiva',
        headline: 'Fotografia digitale, filmografia documentaria e produzione audiovisiva.',
        subheadline: 'Direzione visiva, ritratti professionali, copertura di eventi e produzioni audiovisive documentarie o istituzionali con estetica curata e narrativa umana.',
        recommendedAxis: 'visual'
      }
    ],
    trajectory: {
      eyebrow: 'Formazione & Percorso',
      title: 'Formazione interdisciplinare ed esperienza comprovata',
      lead: 'Filtra per area per esplorare la mia formazione accademica (UNMSM, UPCH, Escuela ISIL, Instituto San Pablo) ed esperienza professionale.',
      filters: {
        all: 'Visione Completa',
        tech: 'Software & Dati',
        mind: 'Psicologia & Neuro',
        social: 'Sociale & Comunitario',
        health: 'Fisioterapia & Massoterapia',
        visual: 'Fotografia & Filmografia'
      },
      degreesTitle: 'Formazione Accademica',
      ciscoTitle: 'Certificazioni Cisco (9)'
    },
    reel: {
      eyebrow: 'Portfolio in Evidenza · Interactive Reel',
      title: 'Progetti reali in produzione',
      lead: 'Presentazione interattiva accelerata da GPU che mette in risalto le mie piattaforme reali pubblicate su GitHub.',
      pause: '⏸ Pausa',
      play: '▶ Riproduci',
      liveBtn: 'Vedi Progetto Live ↗',
      repoBtn: 'Repository GitHub',
      instaBtn: 'Vedi Galleria su Instagram (@elisee.centro) ↗'
    },
    services: {
      eyebrow: 'Architettura dei Servizi',
      title: 'Cinque assi specializzati, un unico standard di rigore',
      lead: 'Esplora ciascun asse per scoprire i servizi disponibili, i deliverable e le modalità in presenza o online.',
      idealFor: 'Ideale per:',
      detailBtn: 'Vedi dettagli',
      quoteBtn: 'Prenota / Preventivo',
      modalIncludes: 'Cosa è incluso:',
      modalTarget: 'Indicato per:',
      modalCta: 'Richiedi questo servizio ora →',
      visualPortfolioLabel: 'Portfolio Fotografico e Audiovisivo:',
      visualPortfolioBtn: 'Esplora galleria su @elisee.centro ↗'
    },
    contact: {
      eyebrow: 'Contatto Intelligente',
      title: 'Prenota la tua sessione, workshop o progetto',
      lead: 'Scegli il servizio specifico e genera automaticamente il messaggio pronto da inviare su WhatsApp o e-mail.',
      nameLabel: 'Il tuo nome o istituzione',
      namePlaceholder: 'Es. Giulia Rossi / Organizzazione...',
      serviceLabel: 'Servizio specifico',
      modalityLabel: 'Modalità',
      modalities: ['Virtuale / Remoto', 'In presenza a Lima, Perù', 'Ibrido / Da definire'],
      notesLabel: 'Dettagli o richiesta (opzionale)',
      notesPlaceholder: 'Descrivi brevemente ciò di cui hai bisogno...',
      previewLabel: 'Anteprima del messaggio generato',
      whatsappBtn: 'Invia su WhatsApp ↗',
      emailBtn: 'Invia per E-mail ✉',
      msgGreetingNamed: (name) => `Ciao Jesús, sono ${name}.`,
      msgGreetingAnon: 'Ciao Jesús,',
      msgBody: (srv, mod) => `Vorrei coordinare riguardo al servizio di "${srv}" (Modalità: ${mod}).`,
      msgContext: (note) => `\nContesto aggiuntivo: ${note}`,
      msgClosing: '\n\nResto in attesa della tua disponibilità.',
      mailSubject: (srv) => `Richiesta: ${srv}`
    },
    footer: {
      summary: 'Lima, Perù · Software & Sistemi (ISIL), Psicologia e Politica Sociale (UNMSM), Neuroscienze (UNMSM / UPCH), Fisioterapia (San Pablo) e Fotografia & Filmografia.'
    }
  }
}