export const PROFILE_MODES = [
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
]

export const ACADEMIC_DEGREES = [
  {
    title: 'Ingeniería de Sistemas (Estudiando)',
    institution: 'Escuela ISIL',
    area: 'tech',
    detail: 'Arquitectura de sistemas, ingeniería de software y gestión tecnológica.'
  },
  {
    title: 'Técnico en Desarrollo de Software',
    institution: 'ISIL',
    area: 'tech',
    detail: 'Desarrollo Full-Stack, bases de datos SQL Server, Web Services API y aplicaciones móviles.'
  },
  {
    title: 'Neurociencias',
    institution: 'Universidad Peruana Cayetano Heredia (UPCH)',
    area: 'mind',
    detail: 'Bases neurobiológicas de la cognición, conducta y plasticidad cerebral.'
  },
  {
    title: 'Neurociencia',
    institution: 'Universidad Nacional Mayor de San Marcos (UNMSM)',
    area: 'mind',
    detail: 'Estudio científico del sistema nervioso, funciones ejecutivas y prevención cognitiva.'
  },
  {
    title: 'Maestría en Política Social con Mención en Gestión de Proyectos Sociales',
    institution: 'Universidad Nacional Mayor de San Marcos (UNMSM)',
    area: 'mind',
    detail: 'Diseño, monitoreo, evaluación y sistematización de programas y políticas sociales.'
  },
  {
    title: 'Psicología',
    institution: 'Universidad Nacional Mayor de San Marcos (UNMSM)',
    area: 'mind',
    detail: 'Psicología Social-Comunitaria, consejería, procesos grupales e intervención psicosocial.'
  },
  {
    title: 'Técnico en Fisioterapia y Rehabilitación',
    institution: 'Instituto San Pablo',
    area: 'health',
    detail: 'Rehabilitación física y deportiva, evaluación funcional y terapia física.'
  },
  {
    title: 'Masoterapia Integral',
    institution: 'Instituto San Pablo',
    area: 'health',
    detail: 'Masaje terapéutico, descontracturante, deportivo y técnicas de relajación.'
  },
  {
    title: 'Escuela de Verano en Integralidad',
    institution: 'Universidad de la República (UdelaR, Uruguay)',
    area: 'mind',
    detail: 'Articulación de investigación, extensión universitaria y trabajo comunitario.'
  }
]

export const CISCO_BADGES = [
  'JavaScript Essentials 1',
  'Python Essentials 1',
  'HTML Essentials',
  'Introduction to Data Science',
  'Introduction to Cybersecurity',
  'Introduction to IoT',
  'IT Essentials',
  'Computer Hardware Basics',
  'IT Customer Support Basics'
]

export const TRAJECTORY_ITEMS = [
  {
    id: 'alternativa',
    domain: 'mind',
    period: '2015 – Actualidad',
    role: 'Responsable MEL & Asesor Psicológico',
    organization: 'Alternativa - Centro de Investigación Social y Educación Popular',
    summary: 'Más de 11 años formulando, monitoreando y evaluando proyectos sociales, gestionando bases de datos (SPSS / Excel Avanzado) y facilitando procesos grupales.'
  },
  {
    id: 'isil-tech',
    domain: 'tech',
    period: '2023 – Actualidad',
    role: 'Técnico en Desarrollo de Software & Estudiante de Ingeniería de Sistemas',
    organization: 'ISIL / Escuela ISIL',
    summary: 'Desarrollo de aplicaciones web y plataformas Full-Stack con Vue 3, Vite, TypeScript, Angular CLI, Python, Kotlin y Microsoft SQL Server.'
  },
  {
    id: 'ccomunes-vp',
    domain: 'mind',
    period: 'Trayectoria Institucional',
    role: 'Vicepresidente, Consultor & Desarrollador Principal',
    organization: 'Colectivo Comunitario de Egresados y Estudiantes de Psicología (CCOMUNES)',
    summary: 'Dirección institucional, diseño de programas formativos y creación de todo su ecosistema digital (Portal Web SSG 100/100 Lighthouse y Aula Virtual).'
  },
  {
    id: 'fisio-sp',
    domain: 'health',
    period: '2023 – 2026',
    role: 'Técnico en Fisioterapia y Rehabilitación · Masoterapia Integral',
    organization: 'Instituto San Pablo',
    summary: 'Atención en rehabilitación física y deportiva, masoterapia terapéutica, descontracturante y programas de salud corporal.'
  },
  {
    id: 'world-vision',
    domain: 'mind',
    period: 'Consultoría',
    role: 'Consultor Independiente de Evidencias',
    organization: 'World Vision Perú',
    summary: 'Revisión sistemática de evidencias sobre empleo juvenil y desarrollo de habilidades para la vida.'
  },
  {
    id: 'montreal',
    domain: 'mind',
    period: 'Pasantía Internacional',
    role: 'Pasante Internacional en Inserción Juvenil',
    organization: 'Carrefour jeunesse-emploi Hochelaga-Maisonneuve (Montreal, Canadá · Oxfam Quebec)',
    summary: 'Acompañamiento psicosocial y estrategias de empleabilidad juvenil en entorno francófono e intercultural.'
  },
  {
    id: 'clinical-ceaal',
    domain: 'mind',
    period: 'Experiencia Clínica y Educativa',
    role: 'Psicólogo Clínico y Comunitario · Miembro CEAAL',
    organization: 'DIRESA Ayacucho · Organización Educativa TRILCE · Grupo Educación para la Paz (CEAAL)',
    summary: 'Intervención clínica, comunitaria y promoción de cultura de paz y convivencia escolar.'
  }
]

export const PROJECTS_REEL = [
  {
    id: 'ccomunes-portal',
    title: 'Ecosistema Digital CCOMUNES',
    category: 'Vue 3 + Vite + Motor SSG en Node.js',
    duration: 6000,
    description: 'Portal web institucional con prerenderizado estático propio para 14+ rutas, mascota virtual interactiva con 9 variantes contextuales, llms.txt, sitemap.xml, PWA y 100/100 en Google Lighthouse.',
    metrics: [
      { label: 'Lighthouse', value: '100/100' },
      { label: 'LCP', value: '0.4s' },
      { label: 'CLS', value: '0.00' }
    ],
    tags: ['Vue 3', 'Vite', 'Node.js SSG', 'PWA', 'llms.txt'],
    liveUrl: 'https://jesusjimenezj.github.io/ccomunes-web-portal/',
    repoUrl: 'https://github.com/jesusJimenezJ/ccomunes-web-portal',
    themeColor: '#0284C7'
  },
  {
    id: 'aula-virtual',
    title: 'Plataforma Aula Virtual CCOMUNES',
    category: 'EdTech Full-Stack · Vue, TypeScript & Python',
    duration: 6000,
    description: 'Entorno formativo digital para cursos, gestión académica y seguimiento de participantes desarrollado con Vue, TypeScript y backend en Python.',
    metrics: [
      { label: 'Stack', value: 'Vue + Py' },
      { label: 'Tipado', value: 'TypeScript' },
      { label: 'Accesibilidad', value: '100/100' }
    ],
    tags: ['Vue', 'TypeScript', 'Python', 'API REST', 'EdTech'],
    liveUrl: 'https://jesusjimenezj.github.io/aula-virtual-ccomunes-pages/',
    repoUrl: 'https://github.com/jesusJimenezJ/aula-virtual-ccomunes-pages',
    themeColor: '#0D9488'
  },
  {
    id: 'orquidea-wellness',
    title: 'Orquídea Wellness',
    category: 'Salud Integral, Terapias & Diseño UX',
    duration: 6000,
    description: 'Proyecto web especializado en salud integral, fisioterapia y terapias de bienestar con estética limpia y conversión orientada a reservas.',
    metrics: [
      { label: 'Enfoque', value: 'Bienestar' },
      { label: 'Rendimiento', value: '< 0.6s' },
      { label: 'Diseño', value: 'Responsive' }
    ],
    tags: ['HTML5/CSS3', 'JavaScript', 'UI/UX Salud', 'Web Performance'],
    liveUrl: 'https://github.com/jesusJimenezJ/Orquidea-Wellness',
    repoUrl: 'https://github.com/jesusJimenezJ/Orquidea-Wellness',
    themeColor: '#7C3AED'
  }
]

export const SERVICES_AXES = [
  {
    id: 'tech',
    number: '01',
    title: 'Tecnología, Datos & Presencia Digital',
    shortTitle: 'Tech, Datos & SEO',
    description: 'Ingeniería web de alto rendimiento, sistemas de monitoreo MEL y visibilidad orgánica.',
    services: [
      {
        id: 'dev-web',
        name: 'Desarrollo de Software y Aplicaciones Web a Medida',
        tagline: 'Arquitecturas modernas con 100/100 en Google Lighthouse.',
        deliverables: [
          'Desarrollo Full-Stack en Vue 3, TypeScript, Python, Kotlin y SQL Server',
          'Prerenderizado estático (SSG), PWA y optimización extrema de velocidad',
          'Integración de Web Services API y despliegue continuo'
        ],
        idealFor: 'Empresas, instituciones, startups y marcas personales.'
      },
      {
        id: 'mel-data',
        name: 'Consultoría MEL & Gestión de Bases de Datos',
        tagline: 'Monitoreo, Evaluación, Sistematización y análisis estadístico.',
        deliverables: [
          'Diseño de marcos lógicos, indicadores y sistemas MEL',
          'Procesamiento y análisis en SPSS, Python y Excel Avanzado',
          'Sistematización de proyectos sociales e informes de impacto'
        ],
        idealFor: 'ONGs, cooperación internacional, entidades públicas e investigadores.'
      },
      {
        id: 'seo-redes',
        name: 'Creación de Redes Sociales, Identidad Digital y SEO',
        tagline: 'Posicionamiento en buscadores e inteligencia artificial.',
        deliverables: [
          'Auditoría SEO técnico, datos estructurados JSON-LD, sitemap y llms.txt',
          'Creación y optimización profesional de redes sociales y marca digital',
          'Estrategia de visibilidad web para captar clientes reales'
        ],
        idealFor: 'Consultorios, profesionales independientes y negocios.'
      }
    ]
  },
  {
    id: 'mind',
    number: '02',
    title: 'Psicología, Neurociencias & Talleres',
    shortTitle: 'Psicología & Neuro',
    description: 'Intervención sustentada en Psicología (UNMSM) y Neurociencias (UNMSM / UPCH).',
    services: [
      {
        id: 'consejeria',
        name: 'Orientación y Consejería Psicológica',
        tagline: 'Atención Individual, de Pareja y Familia con rigor y calidez.',
        deliverables: [
          'Acompañamiento emocional, gestión del estrés y toma de decisiones',
          'Orientación en dinámica familiar y comunicación de pareja',
          'Modalidad presencial en Lima o atención virtual internacional'
        ],
        idealFor: 'Jóvenes, adultos, parejas y familias.'
      },
      {
        id: 'neuro-prevencion',
        name: 'Talleres de Prevención del Deterioro Cognitivo',
        tagline: 'Estimulación neurocognitiva basada en Neurociencias.',
        deliverables: [
          'Evaluación funcional de atención, memoria y funciones ejecutivas',
          'Ejercicios prácticos de reserva cognitiva y neuroplasticidad',
          'Programas individuales o grupales para adultos y adultos mayores'
        ],
        idealFor: 'Adultos mayores, centros especializados y familias.'
      },
      {
        id: 'talleres-socioeducativos',
        name: 'Talleres Formativos y Socioeducativos',
        tagline: 'Para Niños, Adolescentes y Jóvenes.',
        deliverables: [
          'Habilidades sociales, inteligencia emocional y proyecto de vida',
          'Prevención de riesgos y cultura de paz y convivencia',
          'Metodología participativa con evaluación de resultados'
        ],
        idealFor: 'Instituciones educativas, municipalidades y organizaciones juveniles.'
      }
    ]
  },
  {
    id: 'health',
    number: '03',
    title: 'Fisioterapia, Rehabilitación & Bienestar Corporal',
    shortTitle: 'Fisio & Bienestar',
    description: 'Atención especializada como Técnico en Fisioterapia y Rehabilitación y Masoterapia Integral.',
    services: [
      {
        id: 'rehab-fisica',
        name: 'Rehabilitación Física y Deportiva',
        tagline: 'Recuperación funcional, alivio del dolor y readaptación.',
        deliverables: [
          'Evaluación postural, articular y funcional personalizada',
          'Tratamiento de lumbalgias, cervicalgias, contracturas y lesiones deportivas',
          'Plan de ejercicios terapéuticos y fortalecimiento progresivo'
        ],
        idealFor: 'Deportistas, personas con dolor musculoesquelético o post-lesión.'
      },
      {
        id: 'masoterapia',
        name: 'Masajes Especializados (Masoterapia Integral)',
        tagline: 'Descontracturante, relajante, deportivo y terapéutico.',
        deliverables: [
          'Masaje descontracturante profundo para sobrecarga cervical y lumbar',
          'Masaje relajante antiestrés y regulación neuromuscular',
          'Masaje deportivo de descarga y recuperación muscular'
        ],
        idealFor: 'Personas con tensión muscular, estrés laboral o entrenamiento físico.'
      },
      {
        id: 'autocuidado',
        name: 'Programas de Hábitos Saludables y Autocuidado Integral',
        tagline: 'Integración cuerpo-mente para el bienestar sostenible.',
        deliverables: [
          'Ergonomía laboral, higiene postural y pausas activas',
          'Rutinas personalizadas de movilidad, descanso y manejo del estrés',
          'Talleres de bienestar integral para equipos de trabajo'
        ],
        idealFor: 'Equipos corporativos, trabajadores remotos y público general.'
      }
    ]
  },
  {
    id: 'visual',
    number: '04',
    title: 'Producción Visual',
    shortTitle: 'Fotografía Digital',
    description: 'Registro visual profesional con sensibilidad estética y narrativa documental.',
    services: [
      {
        id: 'foto-digital',
        name: 'Fotografía Digital (Retrato, Eventos y Contenido)',
        tagline: 'Imágenes auténticas que comunican confianza y profesionalismo.',
        deliverables: [
          'Sesiones de retrato profesional y marca personal',
          'Cobertura fotográfica de eventos institucionales, talleres y proyectos',
          'Producción visual optimizada para sitios web y redes sociales'
        ],
        idealFor: 'Profesionales, instituciones, eventos culturales y emprendimientos.'
      }
    ]
  }
]
