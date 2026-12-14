export interface ProjectScreenshot {
  label: string;
  src: string;
  url?: string;
}

export interface ProjectFeature {
  title: string;
  description: string;
  images: ProjectScreenshot[];
  isMobile?: boolean;
}

export interface ArchitectureCard {
  title: string;
  description: string;
  tag: string;
}

export interface ProjectKPI {
  value: string;
  label: string;
  detail?: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: "live" | "demo" | "repo";
}

export type ProjectCategory = "Enterprise" | "SaaS" | "Desktop" | "Web";

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  client: string;
  companyId?: "donemilio" | "mharnes" | "duyamis";
  featured: boolean;
  badge?: string;
  summary: string;
  heroDescription: string;
  logo: string;
  coverImage: string;
  stack: string[];
  stackUsage?: Record<string, string>;
  links: ProjectLink[];
  kpis?: ProjectKPI[];
  features: ProjectFeature[];
  architectureSubtitle: string;
  architecture: ArchitectureCard[];
}

export interface Company {
  id: "donemilio" | "mharnes" | "duyamis";
  name: string;
  shortName: string;
  sector: string;
  logo: string;
  description: string;
  projectSlugs: string[];
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  items: string[];
}

export const PROFILE = {
  name: "Lautaro Martínez",
  firstName: "Lautaro",
  lastName: "Martínez",
  role: "Desarrollador Full Stack & Mobile",
  degree: "Técnico Universitario en Programación",
  location: "Villa Nueva, Córdoba, Argentina",
  availability: "Disponible para nuevos proyectos y oportunidades",
  shortIntro:
    "Diseño y construyo plataformas web, aplicaciones móviles nativas y sistemas de escritorio en producción para empresas reales.",
  about: [
    "Soy Técnico Universitario en Programación apasionado por construir software sólido de punta a punta: desde la arquitectura de APIs y bases de datos hasta interfaces rápidas para web, escritorio y móvil.",
    "He desarrollado ecosistemas en producción para empresas del sector retail, logística e industria láctea —abarcando firma electrónica con validez legal, monorepos corporativos con Docker, sistemas POS en tiempo real y productos SaaS propios. Además administro mi propio servidor Linux con Coolify y un panel visual a medida para gestionar actualizaciones, reinicios y backups automáticos en Google Drive.",
  ],
  photo: "/images/lautaro.webp",
  email: "lautarom403@gmail.com",
  whatsapp: {
    display: "+54 9 353 482 6765",
    href: "https://wa.me/5493534826765",
  },
  instagram: {
    display: "@lautaro_martinez.04",
    href: "https://instagram.com/lautaro_martinez.04",
  },
  github: {
    display: "github.com/lautaromartinez04",
    href: "https://github.com/lautaromartinez04",
  },
  highlights: [
    { value: "8+", label: "Sistemas en producción" },
    { value: "180+", label: "Usuarios en nómina productiva" },
    { value: "Web · Mobile · Desktop", label: "Desarrollo multiplataforma" },
  ],
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Frontend & Mobile",
    subtitle: "Interfaces reactivas, diseño responsivo y apps nativas",
    items: [
      "React",
      "Next.js",
      "React Native",
      "Expo",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Vite",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Chart.js",
    ],
  },
  {
    title: "Backend, IA & Tiempo Real",
    subtitle: "APIs asíncronas, integración con modelos de IA y eventos en vivo",
    items: [
      "Python",
      "FastAPI",
      "Claude API (Haiku)",
      "Node.js",
      "Express",
      "PHP",
      "WebSockets",
      "Socket.io",
      "REST APIs",
      "JWT / OAuth2",
      "PyMuPDF",
    ],
  },
  {
    title: "Datos, Server & DevOps",
    subtitle: "Bases de datos, servidor propio Linux/Coolify y despliegues automatizados",
    items: [
      "SQL Server",
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "MongoDB",
      "Supabase",
      "Linux",
      "Coolify",
      "Docker",
      "Git",
      "GitHub",
      "GitHub Actions",
      "Firebase",
      "Render",
    ],
  },
  {
    title: "Escritorio & Hardware",
    subtitle: "Clientes nativos offline-first e integración con periféricos",
    items: [
      "Electron",
      "Hardware Binding",
      "Biometría Móvil",
      "Lectores de Barras",
      "Impresión de Etiquetas",
      "Arduino",
    ],
  },
];

export const COMPANIES: Company[] = [
  {
    id: "donemilio",
    name: "Don Emilio Autoservicio Mayorista",
    shortName: "Grupo Don Emilio",
    sector: "Retail mayorista & ecosistema corporativo",
    logo: "/images/empresas/DonEmilio.webp",
    description:
      "Supermercado mayorista líder con el que construí plataformas críticas de Recursos Humanos, gestión de precios, terminales de autoconsulta y su suite web unificada.",
    projectSlugs: [
      "recibos-don-emilio",
      "grupo-don-emilio-suite",
      "app-precios",
      "app-lectores",
      "gestor-cvs",
    ],
  },
  {
    id: "mharnes",
    name: "Grupo MHARNES",
    shortName: "Grupo MHARNES",
    sector: "Producción láctea & transporte",
    logo: "/images/empresas/mharnes.webp",
    description:
      "Tambo modelo y división logística comprometida con la innovación tecnológica, presencia web multiidioma e indicadores operativos administrables.",
    projectSlugs: ["grupo-don-emilio-suite", "gestor-cvs"],
  },
  {
    id: "duyamis",
    name: "Duy Amis",
    shortName: "Duy Amis",
    sector: "Industria láctea & logística",
    logo: "/images/empresas/DuyAmis.webp",
    description:
      "Socio estratégico en trazabilidad de recolección láctea, análisis de calidad de laboratorio, catálogo digital y geolocalización de puntos de venta.",
    projectSlugs: ["lactalog", "grupo-don-emilio-suite", "gestor-cvs"],
  },
];

export const PROJECTS: Project[] = [
  {
    slug: "recibos-don-emilio",
    title: "Recibos Don Emilio",
    subtitle: "Plataforma Enterprise de RRHH & Firma Electrónica",
    category: "Enterprise",
    client: "Grupo Don Emilio",
    companyId: "donemilio",
    featured: true,
    badge: "Ley N° 25.506 · Res. 346/2019",
    summary:
      "Distribución masiva de recibos de sueldo, corte automático de PDFs, firma electrónica con validez legal, Hardware Binding y gestión de tickets para 180 empleados.",
    heroDescription:
      "Plataforma corporativa Full Stack (Web + App Móvil + API REST + WebSockets) que automatiza la liquidación, envío y firma electrónica de recibos de sueldo con biometría nativa y vinculación única de dispositivo.",
    logo: "/images/recibos/icono.webp",
    coverImage: "/images/recibos/dashboard-v2.jpg",
    stack: [
      "Python",
      "FastAPI",
      "Next.js",
      "React Native",
      "Expo",
      "TypeScript",
      "SQL Server",
      "Docker",
      "WebSockets",
      "Firebase",
    ],
    stackUsage: {
      Python:
        "Motor de parsing de PDFs con PyMuPDF que analiza cada liquidación por CUIL/DNI y fracciona los recibos individuales en milisegundos.",
      FastAPI:
        "API REST asíncrona que gestiona la distribución masiva de recibos, firma electrónica con auditoría SHA-256 (Ley 25.506) y el sistema de tickets.",
      "Next.js":
        "Portal web administrativo de RRHH con dashboard de métricas en vivo, seguimiento de firmas, gestión de tickets y revocación remota de dispositivos.",
      "React Native":
        "App móvil nativa utilizada por los 180 empleados para consultar recibos, firmar en lienzo táctil con biometría y cargar solicitudes de RRHH.",
      Expo:
        "Compilación nativa con Expo SDK 54, almacenamiento cifrado en SecureStore, Hardware Binding por dispositivo y publicación en Play Store.",
      TypeScript:
        "Tipado estricto compartido entre el portal administrativo de RRHH y la aplicación móvil nativa para mayor seguridad en producción.",
      "SQL Server":
        "Base de datos corporativa que persiste la nómina, recibos firmados, pistas de auditoría UTC y vinculación única de hardware.",
      Docker:
        "Contenedorización multi-stage para desplegar la API y los servicios de la plataforma de forma unificada y reproducible.",
      WebSockets:
        "Actualización en tiempo real del estado de firma de la nómina, tickets entrantes y eventos de seguridad en el panel de RRHH.",
      Firebase:
        "Notificaciones push vía Firebase Cloud Messaging (FCM) para avisar a cada empleado al instante cuando tiene un nuevo recibo o respuesta de ticket.",
    },
    links: [],
    kpis: [
      {
        value: "< 30s",
        label: "Distribución masiva",
        detail: "Antes demoraba de 5 a 7 días hábiles en formato físico",
      },
      {
        value: "100%",
        label: "Cero papel",
        detail: "Digitalización total de la nómina de 180 empleados",
      },
      {
        value: "~15 hs/mes",
        label: "Tiempo recuperado",
        detail: "Eliminación de traslados y firmas presenciales en oficina",
      },
      {
        value: "SHA-256",
        label: "Blindaje jurídico",
        detail: "Hardware Binding, biometría nativa y pista de auditoría UTC",
      },
    ],
    features: [
      {
        title: "1. Visor de RRHH con Dashboard e Indicadores",
        description:
          "Panel administrativo centralizado para monitorear el estado de firma de recibos en tiempo real, visualizar métricas de la nómina y controlar las solicitudes entrantes.",
        images: [
          {
            label: "Dashboard RRHH",
            src: "/images/recibos/dashboard-v2.jpg",
          },
        ],
      },
      {
        title: "2. Motor de Parsing y Corte Automático de PDFs",
        description:
          "Recibe un único PDF consolidado del sistema de liquidación. El motor en Python con PyMuPDF analiza cada página por CUIL/DNI, fracciona los documentos y los asigna individualmente en milisegundos.",
        images: [
          {
            label: "Divisor de PDFs",
            src: "/images/recibos/divisorpdf.png",
          },
        ],
      },
      {
        title: "3. App Móvil Nativa con Biometría & Hardware Binding",
        description:
          "Desarrollada en React Native con Expo SDK 54. Incorpora acceso con TouchID/FaceID, vinculación única de hardware y almacenamiento cifrado en bóveda nativa para firmar recibos con validez legal.",
        images: [
          {
            label: "Publicación en Play Store",
            src: "/images/recibos/playstore.png",
          },
        ],
      },
      {
        title: "4. Sistema de Tickets y Gestión Móvil para Empleados",
        description:
          "Reemplaza el protocolo presencial permitiendo solicitar turnos médicos, retiros anticipados, licencias de examen, uniformes/EPP y anticipos de sueldo con seguimiento en tiempo real.",
        isMobile: true,
        images: [
          { label: "Inicio", src: "/images/recibos/Celular1.jpeg" },
          { label: "Recibos", src: "/images/recibos/celular2.jpeg" },
          { label: "Firma", src: "/images/recibos/celular3.jpeg" },
          { label: "Tickets", src: "/images/recibos/celular4.jpeg" },
          { label: "Perfil", src: "/images/recibos/celular5.jpeg" },
        ],
      },
    ],
    architectureSubtitle:
      "Interacción entre API, portal administrativo, app nativa y base de datos corporativa para garantizar validez legal y baja latencia.",
    architecture: [
      {
        tag: "Backend",
        title: "API Divisora de PDFs (FastAPI + PyMuPDF)",
        description:
          "Microservicio asíncrono en Python 3.11 que procesa lotes de liquidación, detecta CUIL/DNI y distribuye recibos firmables con auditoría criptográfica.",
      },
      {
        tag: "Web Admin",
        title: "Portal RRHH (Next.js + React + TypeScript)",
        description:
          "Frontend administrativo de alto rendimiento con indicadores de firma, control de tickets y revocación remota de dispositivos en vivo.",
      },
      {
        tag: "Mobile",
        title: "App Nativa (React Native + Expo SDK 54)",
        description:
          "Experiencia móvil con biometría local, SecureStore cifrado, lienzo táctil de firma y notificaciones push vía Firebase FCM.",
      },
      {
        tag: "Seguridad & Infra",
        title: "Hardware Binding, Docker Multi-Stage & SQL Server",
        description:
          "Despliegue unificado en contenedores Docker sobre MS SQL Server, vinculando el Hardware ID del equipo con cada firma conforme a Ley 25.506.",
      },
    ],
  },
  {
    slug: "grupo-don-emilio-suite",
    title: "Grupo Don Emilio — SuperApi & Web Suite",
    subtitle: "Ecosistema Monorepo Corporativo (4 SPAs + Backend Unificado)",
    category: "Enterprise",
    client: "Grupo Don Emilio",
    companyId: "donemilio",
    featured: true,
    badge: "Producción · 4 Portales + Admin",
    summary:
      "Plataforma monorepo que une un backend FastAPI sobre SQL Server multiesquema con 4 aplicaciones React en producción: Hub/Admin, Don Emilio, Duy Amis y Grupo Mharnes.",
    heroDescription:
      "Arquitectura web corporativa unificada en producción bajo grupodonemilio.com. Un único contenedor Docker Multi-Stage sirve la API REST con caché en memoria, SSO con JWT y las 4 aplicaciones cliente del grupo.",
    logo: "/images/superapi/logo.webp",
    coverImage: "/images/superapi/1 pagina.png",
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "Python",
      "FastAPI",
      "SQL Server",
      "Docker",
      "GitHub Actions",
      "JWT SSO",
    ],
    stackUsage: {
      React:
        "Construcción de las 4 SPAs en producción (Hub/Admin, Don Emilio, Duy Amis y Grupo Mharnes) con sus paneles autogestionables.",
      TypeScript:
        "Tipado estático para catálogos, horarios por sucursal, geolocalización de puntos de venta, moderación y bandeja centralizada de contactos.",
      "Tailwind CSS":
        "Sistema de diseño responsivo adaptado a la identidad visual de cada marca dentro del ecosistema corporativo.",
      Vite:
        "Build optimizado de los 4 frontends React que se embeben y sirven directamente desde el backend sin fricción de CORS.",
      Python:
        "Lenguaje base de la SuperApi (Python 3.11) con validación Pydantic v2, envío de correos SMTP TLS y aprovisionamiento JIT de usuarios.",
      FastAPI:
        "Backend asíncrono con Uvicorn y caché en memoria (fastapi-cache2) que unifica la API REST y la entrega de las 4 SPAs.",
      "SQL Server":
        "Persistencia multiesquema (wde, wda, wmh y cvs) mediante SQLAlchemy 2.0 y driver nativo msodbcsql17 con DDL autoverificado.",
      Docker:
        "Imagen multi-stage (Node 20 + Python 3.11) desplegada con Docker Compose y healthchecks en VPS para servir todo el monorepo.",
      "GitHub Actions":
        "Pipeline CI/CD que compila las 4 apps, construye la imagen Docker, la publica en GHCR y automatiza la actualización en producción.",
      "JWT SSO":
        "Autenticación corporativa unificada con tokens firmados (cookies, headers y query params) compartida entre todos los portales y el admin.",
    },
    links: [
      { label: "Grupo Don Emilio", href: "https://grupodonemilio.com/", kind: "live" },
      { label: "Don Emilio", href: "https://grupodonemilio.com/donemilio/", kind: "live" },
      { label: "Duy Amis", href: "https://grupodonemilio.com/duyamis/", kind: "live" },
      { label: "Grupo Mharnes", href: "https://grupodonemilio.com/mharnes/", kind: "live" },
    ],
    kpis: [
      {
        value: "4 SPAs",
        label: "Portales unificados",
        detail: "Hub/Admin, Don Emilio, Duy Amis y Mharnes servidos desde un mismo núcleo",
      },
      {
        value: "4 Esquemas",
        label: "SQL Server aislado",
        detail: "wde, wda, wmh y cvs con DDL autoverificado al iniciar",
      },
      {
        value: "SSO + JIT",
        label: "Seguridad centralizada",
        detail: "JWT compartido con aprovisionamiento automático de usuarios",
      },
      {
        value: "CI/CD",
        label: "Docker & GHCR",
        detail: "Pipeline GitHub Actions multi-stage con despliegue hot-reload en VPS",
      },
    ],
    features: [
      {
        title: "1. Cuatro Portales Web Institucionales en Producción",
        description:
          "Desarrollo e integración de las 4 presencias digitales del grupo: portal institucional Grupo Don Emilio, supermercados Don Emilio, catálogo comercial Duy Amis y portal logístico Grupo Mharnes.",
        images: [
          {
            label: "Grupo Don Emilio",
            src: "/images/superapi/1 pagina.png",
            url: "https://grupodonemilio.com/",
          },
          {
            label: "Don Emilio",
            src: "/images/superapi/1paginade.png",
            url: "https://grupodonemilio.com/donemilio/",
          },
          {
            label: "Duy Amis",
            src: "/images/superapi/1paginada.png",
            url: "https://grupodonemilio.com/duyamis/",
          },
          {
            label: "Grupo Mharnes",
            src: "/images/superapi/1paginagm.png",
            url: "https://grupodonemilio.com/mharnes/",
          },
        ],
      },
      {
        title: "2. Gestión en Tiempo Real de Horarios (Don Emilio)",
        description:
          "Módulo administrativo que sincroniza los horarios de atención de cada sucursal directamente desde SQL Server hacia la web pública sin necesidad de redespliegues.",
        images: [
          {
            label: "Panel Admin Horarios",
            src: "/images/superapi/2horariosdeadmin.png",
          },
          {
            label: "Vista Pública",
            src: "/images/superapi/2horariosde.png",
          },
        ],
      },
      {
        title: "3. Catálogo de Categorías y Productos (Duy Amis)",
        description:
          "Control comercial completo para administrar categorías jerárquicas y fichas de productos del catálogo multi-idioma con respuesta acelerada mediante caché en memoria.",
        images: [
          {
            label: "Admin Categorías",
            src: "/images/superapi/3admincatda.png",
          },
          {
            label: "Admin Productos",
            src: "/images/superapi/3adminprodda.png",
          },
        ],
      },
      {
        title: "4. Puntos de Venta & Geolocalización de Cercanía",
        description:
          "Detecta la ubicación del usuario en tiempo real y sugiere el punto de venta más cercano, con alta y edición de sucursales desde el panel central.",
        images: [
          {
            label: "Admin Sucursales",
            src: "/images/superapi/4ventasdaadmin.png",
          },
          {
            label: "Buscador de Cercanía",
            src: "/images/superapi/4ventasda.png",
          },
        ],
      },
      {
        title: "5. Métricas e Indicadores Operativos (Grupo Mharnes)",
        description:
          "Tablero dedicado para actualizar los indicadores cuantitativos de flota y operación publicados en el portal de Grupo Mharnes.",
        images: [
          {
            label: "Admin Estadísticas",
            src: "/images/superapi/5adminstatsgm.png",
          },
        ],
      },
      {
        title: "6. Moderación de Comentarios y Testimonios",
        description:
          "Flujo de aprobación previa antes de publicar testimonios en el sitio institucional, protegiendo la reputación de la marca.",
        images: [
          {
            label: "Panel Moderación",
            src: "/images/superapi/6comentariosadmingm.png",
          },
          {
            label: "Comentarios Publicados",
            src: "/images/superapi/6comentariosmoderados.png",
          },
        ],
      },
      {
        title: "7. Bandeja Centralizada de Contactos + WhatsApp",
        description:
          "Unifica los formularios de contacto de todas las marcas en una sola bandeja con respuestas rápidas prearmadas que abren la API de WhatsApp directamente.",
        images: [
          {
            label: "Bandeja Central",
            src: "/images/superapi/7contactoscenter.png",
          },
          {
            label: "Plantillas WhatsApp",
            src: "/images/superapi/7contactoscenterauto.png",
          },
          {
            label: "Contacto Duy Amis",
            src: "/images/superapi/7contactoda.png",
          },
          {
            label: "Contacto Don Emilio",
            src: "/images/superapi/7contactode.png",
          },
          {
            label: "Contacto Mharnes",
            src: "/images/superapi/7contactogm.png",
          },
        ],
      },
    ],
    architectureSubtitle:
      "Infraestructura monorepo con FastAPI, SQL Server multiesquema, SSO corporativo y entrega continua con Docker.",
    architecture: [
      {
        tag: "Core API",
        title: "FastAPI Async Engine & Servidor SPA",
        description:
          "Python 3.11 + Uvicorn con validación Pydantic v2, fastapi-cache2 in-memory y entrega directa de las 4 SPAs compiladas sin fricción de CORS.",
      },
      {
        tag: "Base de Datos",
        title: "MS SQL Server Multi-Esquema",
        description:
          "SQLAlchemy 2.0 ORM y driver nativo msodbcsql17 con separación lógica en 4 esquemas (wde, wda, wmh y cvs).",
      },
      {
        tag: "Seguridad",
        title: "SSO JWT, API Keys & Sincronización JIT",
        description:
          "Tokens JWT firmados con extracción jerárquica (cookies, headers y query params) y aprovisionamiento Just-In-Time de usuarios.",
      },
      {
        tag: "DevOps",
        title: "GitHub Actions, Docker Multi-Stage & SMTP",
        description:
          "Build en dos etapas (Node 20 + Python 3.11), publicación automática en GHCR, Docker Compose con healthchecks y correos SMTP TLS.",
      },
    ],
  },
  {
    slug: "auro-gastos",
    title: "Auro Gastos",
    subtitle: "SaaS de Finanzas Personales Bimonetario (ARS / USD)",
    category: "SaaS",
    client: "Proyecto Propio (SaaS)",
    featured: true,
    badge: "En Vivo · Web App & Desktop",
    summary:
      "Control de gastos e ingresos bimonetario con arquitectura híbrida offline-first, cotización del dólar en vivo, Google OAuth2 y sincronización en la nube.",
    heroDescription:
      "Producto propio de gestión financiera personal diseñado para el contexto bimonetario (ARS/USD). Combina una Web App desplegada en Netlify y cliente Desktop en Electron con API en Render (FastAPI) y PostgreSQL en Supabase.",
    logo: "/images/auro/logo.png",
    coverImage: "/images/auro/dahsboard.png",
    stack: [
      "React",
      "Vite",
      "Electron",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "SQLite",
      "Render",
      "Google OAuth2",
      "Mercado Pago",
    ],
    stackUsage: {
      React:
        "Interfaz del dashboard financiero bimonetario (ARS/USD), carga ágil de movimientos, categorías personalizadas y reportes de cierre mensual.",
      Vite:
        "Empaquetado veloz tanto de la Web App desplegada en Netlify como del cliente de escritorio.",
      Electron:
        "Aplicación de escritorio con arquitectura híbrida offline-first para registrar gastos e ingresos incluso sin conexión a internet.",
      "Tailwind CSS":
        "Estilizado responsivo de métricas financieras, balances en pesos y dólares y paneles de análisis por periodo.",
      Python:
        "Lógica backend con SQLAlchemy 2.0, validación Pydantic v2 y consumo en vivo de cotizaciones del dólar vía DolarApi.",
      FastAPI:
        "API RESTful asíncrona stateless protegida por JWT encargada de la sincronización incremental entre dispositivos.",
      PostgreSQL:
        "Base de datos relacional en la nube que almacena cuentas bimonetarias, categorías, transacciones y cierres contables.",
      Supabase:
        "Hosting gestionado de PostgreSQL para garantizar respaldo en la nube y disponibilidad multidispositivo.",
      SQLite:
        "Persistencia local integrada en la versión Electron para trabajar offline y sincronizar automáticamente al recuperar conexión.",
      Render:
        "Infraestructura cloud donde corre la API FastAPI en producción con despliegue continuo.",
      "Google OAuth2":
        "Inicio de sesión rápido y seguro que unifica la cuenta del usuario entre la Web App y la app de escritorio.",
      "Mercado Pago":
        "Integración de Checkout Pro y Webhooks automáticos para gestionar planes y suscripciones Freemium/Premium del SaaS.",
    },
    links: [
      { label: "Probar Web App", href: "https://auro-gastos.netlify.app/", kind: "live" },
      { label: "Ver Landing Page", href: "https://landing-auro.netlify.app/", kind: "live" },
    ],
    kpis: [
      {
        value: "ARS ↔ USD",
        label: "Conversión en vivo",
        detail: "Integración con DolarApi (blue y oficial) para balances reales",
      },
      {
        value: "~5 hs/mes",
        label: "Ahorro en conciliación",
        detail: "Cierres contables mensuales y métricas automatizadas",
      },
      {
        value: "100%",
        label: "Multidispositivo",
        detail: "Sincronización cloud con Google OAuth2 + soporte offline en SQLite",
      },
      {
        value: "SaaS",
        label: "Suscripciones",
        detail: "Checkout Pro y Webhooks automáticos con Mercado Pago",
      },
    ],
    features: [
      {
        title: "1. Dashboard de Salud Financiera Bimonetario",
        description:
          "Resumen consolidado de cuentas en pesos y dólares: balances totales, evolución mensual de gastos, saldo neto disponible y accesos rápidos a movimientos.",
        images: [{ label: "Dashboard Principal", src: "/images/auro/dahsboard.png" }],
      },
      {
        title: "2. Carga Ágil de Ingresos y Egresos",
        description:
          "Registro inmediato de transacciones con monto, moneda, categoría personalizada, fecha y notas, recalculando todos los indicadores al instante.",
        images: [{ label: "Carga de Movimientos", src: "/images/auro/carga.png" }],
      },
      {
        title: "3. Categorías Personalizadas & Cotización en Tiempo Real",
        description:
          "Administración completa de categorías contables junto con consulta automática a DolarApi para mantener tipos de cambio siempre actualizados.",
        images: [
          {
            label: "Gestión de Categorías",
            src: "/images/auro/gestion de categorias.png",
          },
          {
            label: "Cotización Dólar",
            src: "/images/auro/cotizacion.png",
          },
        ],
      },
      {
        title: "4. Reportes Financieros & Cierres Contables",
        description:
          "Análisis por periodos, cierres de mes y rangos personalizados para auditar hábitos de consumo y exportar balances.",
        images: [{ label: "Reportes y Cierres", src: "/images/auro/reportes.png" }],
      },
    ],
    architectureSubtitle:
      "Servicios cloud distribuidos pensados para alta disponibilidad, acceso desde cualquier dispositivo y privacidad de datos.",
    architecture: [
      {
        tag: "Backend",
        title: "API RESTful en Render (FastAPI)",
        description:
          "Backend asíncrono con SQLAlchemy 2.0 y Pydantic v2, endpoints stateless protegidos por JWT y sincronización incremental.",
      },
      {
        tag: "Persistencia",
        title: "PostgreSQL en Supabase + SQLite Local",
        description:
          "Almacenamiento relacional escalable en la nube combinado con persistencia offline-first para la versión de escritorio.",
      },
      {
        tag: "Auth & Pagos",
        title: "Google OAuth2 & Mercado Pago",
        description:
          "Inicio de sesión sin fricción multidispositivo y monetización Freemium/Premium automatizada mediante Webhooks.",
      },
      {
        tag: "Integración",
        title: "Cotización en Vivo con DolarApi",
        description:
          "Sincronización dinámica de cotizaciones del mercado para convertir gastos y metas de ahorro sin carga manual.",
      },
    ],
  },
  {
    slug: "nox",
    title: "Nox — Sistema de Gestión Integral",
    subtitle: "ERP / Punto de Venta, Stock, Caja y Reportes en Tiempo Real",
    category: "Desktop",
    client: "Comercio e Industria",
    featured: true,
    badge: "11 Módulos · Desktop + Realtime",
    summary:
      "Solución robusta de punto de venta, facturación, inventario, cuentas corrientes, arqueo de caja, impresión de etiquetas y métricas comerciales en tiempo real.",
    heroDescription:
      "Sistema integral de gestión comercial construido con arquitectura híbrida: cliente de escritorio rápido en Electron + React y backend asíncrono en FastAPI con eventos en vivo vía Socket.io sobre MySQL.",
    logo: "/images/nox/Logo.webp",
    coverImage: "/images/nox/nox-imagen1.webp",
    stack: [
      "React",
      "Vite",
      "Electron",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "Socket.io",
      "MySQL",
    ],
    stackUsage: {
      React:
        "Interfaz completa de los 11 módulos del sistema: dashboard ejecutivo, POS, stock, cuentas corrientes, arqueo de caja, etiquetas y roles.",
      Vite:
        "Compilación rápida del cliente frontend embebido en la aplicación de escritorio.",
      Electron:
        "Cliente nativo de Windows optimizado para operación intensiva en mostrador, con atajos de teclado, lectores de barras e impresoras.",
      "Tailwind CSS":
        "Diseño ágil y legible pensado para operar el punto de venta y los reportes comerciales con velocidad.",
      Python:
        "Motor de reglas comerciales para facturación, trazabilidad de inventario, combos, promociones y auditoría por empleado.",
      FastAPI:
        "Servidor REST asíncrono sobre Uvicorn que procesa ventas, actualizaciones de stock y consultas de caja con baja latencia.",
      "Socket.io":
        "Eventos bidireccionales en tiempo real para sincronizar caja, alertas de stock mínimo e impresión coordinada entre puestos.",
      MySQL:
        "Base de datos relacional centralizada con índices optimizados para respuesta instantánea en caja y reportes de rentabilidad.",
    },
    links: [],
    kpis: [
      { value: "11", label: "Módulos integrados", detail: "De POS e inventario hasta roles y auditoría" },
      { value: "Realtime", label: "Socket.io", detail: "Sincronización instantánea de caja, stock e impresión" },
      { value: "Windows", label: "App Nativa", detail: "Empaquetada en Electron para operación intensiva en mostrador" },
    ],
    features: [
      {
        title: "1. Dashboard Ejecutivo",
        description:
          "Indicadores clave de ventas, estado de caja e inventario actualizados en tiempo real.",
        images: [{ label: "Dashboard General", src: "/images/nox/nox-imagen1.webp" }],
      },
      {
        title: "2. Punto de Venta (POS)",
        description:
          "Facturación veloz con lectura de códigos de barras, múltiples medios de pago y emisión de comprobantes.",
        images: [{ label: "Punto de Venta", src: "/images/nox/nox-imagen2.webp" }],
      },
      {
        title: "3. Control de Stock & Trazabilidad",
        description:
          "Alertas de stock mínimo, actualización ágil de precios y seguimiento completo de movimientos de inventario.",
        images: [{ label: "Control de Stock", src: "/images/nox/nox-imagen3.webp" }],
      },
      {
        title: "4. Clientes, Proveedores y Arqueo de Caja",
        description:
          "Cuentas corrientes de clientes, registro de compras a proveedores y cierres diarios conciliando efectivo, tarjetas y transferencias.",
        images: [
          { label: "Clientes", src: "/images/nox/nox-imagen4.webp" },
          { label: "Proveedores", src: "/images/nox/nox-imagen5.webp" },
          { label: "Arqueo de Caja", src: "/images/nox/nox-imagen6.webp" },
        ],
      },
      {
        title: "5. Reportes, Etiquetas y Promociones",
        description:
          "Estadísticas de rentabilidad y productos más vendidos, generación de etiquetas de góndola con código de barras y combos/descuentos dinámicos.",
        images: [
          { label: "Reportes", src: "/images/nox/nox-imagen7.webp" },
          { label: "Etiquetas", src: "/images/nox/nox-imagen8.webp" },
          { label: "Promociones", src: "/images/nox/nox-imagen10.webp" },
        ],
      },
      {
        title: "6. Roles, Permisos y Configuración",
        description:
          "Control jerárquico de accesos con auditoría por empleado, configuración de empresa, impresoras y respaldos.",
        images: [
          { label: "Usuarios y Roles", src: "/images/nox/nox-imagen9.webp" },
          { label: "Configuración", src: "/images/nox/nox-imagen11.webp" },
        ],
      },
    ],
    architectureSubtitle:
      "Infraestructura híbrida de escritorio y servidor web optimizada para mostradores de alta demanda.",
    architecture: [
      {
        tag: "Backend",
        title: "FastAPI & Uvicorn Async Server",
        description:
          "Endpoints RESTful de alta velocidad en Python para operaciones críticas de facturación y sincronización.",
      },
      {
        tag: "Desktop",
        title: "Electron + React + Vite",
        description:
          "Cliente multiplataforma fluido con atajos de teclado y soporte directo para lectores e impresoras.",
      },
      {
        tag: "Realtime",
        title: "Motor de Eventos Socket.io",
        description:
          "Comunicación bidireccional en vivo para ventas, alertas de stock e impresiones coordinadas.",
      },
      {
        tag: "Datos",
        title: "MySQL & Caché Local",
        description:
          "Persistencia relacional centralizada con consultas indexadas para respuesta instantánea en caja.",
      },
    ],
  },
  {
    slug: "app-precios",
    title: "App de Precios",
    subtitle: "Gestión de Precios y Cartelería Automática para Retail",
    category: "Desktop",
    client: "Don Emilio Autoservicio Mayorista",
    companyId: "donemilio",
    featured: false,
    badge: "Demo Interactiva",
    summary:
      "Aplicación de escritorio para auditoría de precios, lectura de códigos de barra y generación automática de cartelería A4/A5 y etiquetas de góndola.",
    heroDescription:
      "Herramienta retail diseñada para mantener sincronizados góndola y sistema central. Permite escanear productos, detectar variaciones por fecha, imprimir cartelería estandarizada y exportar reportes en Excel y PDF.",
    logo: "/images/precios/precios-icono.webp",
    coverImage: "/images/precios/precios-imagen1.webp",
    stack: ["React", "Vite", "Electron", "FastAPI", "Python", "MySQL", "Bootstrap"],
    stackUsage: {
      React:
        "Pantallas de escaneo de productos, generación en un clic de cartelería A4/A5, etiquetas de góndola y auditoría histórica de precios.",
      Vite:
        "Empaquetado ligero y rápido del cliente frontend para la app de escritorio.",
      Electron:
        "Aplicación nativa integrada con lectores de códigos de barra USB e impresoras en estaciones de salón y depósito.",
      FastAPI:
        "API de alta velocidad para consultar y actualizar en lote catálogos de miles de artículos sin bloqueos.",
      Python:
        "Motor de cálculo de costos, márgenes e impuestos y exportación inmediata de reportes a Excel y PDF.",
      MySQL:
        "Base de datos indexada para resolver lecturas de códigos de barra y variaciones históricas por fecha en milisegundos.",
      Bootstrap:
        "Componentes y grillas estructuradas para las tablas de auditoría, filtros y plantillas de cartelería imprimible.",
    },
    links: [
      {
        label: "Probar Demo Interactiva",
        href: "/projects/app-precios/index.html",
        kind: "demo",
      },
      {
        label: "Ver Código",
        href: "https://github.com/lautaromartinez04/App-de-Precios-FastAPI-",
        kind: "repo",
      },
    ],
    features: [
      {
        title: "1. Escaneo Instantáneo de Productos",
        description:
          "Identificación al segundo mediante lector de códigos de barra o cámara para consultar precios vigentes, stock y promociones.",
        images: [{ label: "Escaneo y Consulta", src: "/images/precios/precios-imagen1.webp" }],
      },
      {
        title: "2. Cartelería Automática Lista para Imprimir",
        description:
          "Generación en un clic de carteles A4, A5 y etiquetas de góndola estandarizadas ante cada actualización de precios.",
        images: [{ label: "Cartelería Automática", src: "/images/precios/precios-imagen2.webp" }],
      },
      {
        title: "3. Auditoría por Fecha & Exportación",
        description:
          "Consulta histórica de cambios de precio por fecha específica con exportación inmediata a Excel y PDF.",
        images: [{ label: "Historial y Reportes", src: "/images/precios/precios-imagen3.webp" }],
      },
    ],
    architectureSubtitle:
      "Plataforma comercial de baja latencia pensada para operación continua en salón y depósito.",
    architecture: [
      {
        tag: "Backend",
        title: "FastAPI High-Speed API",
        description:
          "Actualización y consulta en lote sobre catálogos de miles de artículos sin bloqueos.",
      },
      {
        tag: "Desktop",
        title: "Cliente Nativo Electron",
        description:
          "Integración fluida con impresoras y escáneres USB en estaciones de punto de venta.",
      },
      {
        tag: "Base de Datos",
        title: "MySQL Indexado",
        description:
          "Índices optimizados para resolución de códigos de barra en milisegundos.",
      },
      {
        tag: "Cálculo",
        title: "Motor de Márgenes e Impuestos",
        description:
          "Cálculo automático de costos, márgenes y actualización masiva de listas en ARS.",
      },
    ],
  },
  {
    slug: "app-lectores",
    title: "App Lectores",
    subtitle: "Red de Terminales de Autoconsulta & Señalización Digital",
    category: "Desktop",
    client: "Don Emilio Autoservicio Mayorista",
    companyId: "donemilio",
    featured: false,
    badge: "Demo Interactiva · IoT Retail",
    summary:
      "Terminales kiosco de verificación de precios en salón con monitoreo de red en vivo, publicidad digital en reposo y auditoría de escaneos.",
    heroDescription:
      "Sistema integral que convierte cada verificador de precios en un canal inteligente: consulta ultrarrápida para el cliente, pantalla publicitaria administrable remotamente y panel en tiempo real del estado de cada terminal.",
    logo: "/images/lectores/lectores-icono.webp",
    coverImage: "/images/lectores/lectores-imagen1.webp",
    stack: [
      "React",
      "Vite",
      "Electron",
      "Python",
      "FastAPI",
      "Socket.io",
      "MySQL",
      "Bootstrap",
    ],
    stackUsage: {
      React:
        "Interfaz en modo kiosco para las terminales de autoconsulta y panel central para monitoreo de red y campañas multimedia.",
      Vite:
        "Compilación optimizada del cliente web ejecutado dentro de las terminales y el panel administrativo.",
      Electron:
        "Modo pantalla completa resistente 24/7 en cada verificador de precios, enlazado directamente a lectores láser y CCD.",
      Python:
        "Puente de captura de hardware (Scanner Engine) y lógica de programación remota de publicidad por sucursal o terminal.",
      FastAPI:
        "API de baja latencia que resuelve las consultas de precio y promociones en menos de 50 ms.",
      "Socket.io":
        "Heartbeat en vivo de terminales online/offline, despliegue remoto de piezas publicitarias y feed en tiempo real de escaneos.",
      MySQL:
        "Persistencia del catálogo de precios, promociones activas y auditoría de los productos más consultados en salón.",
      Bootstrap:
        "Maquetación clara del panel de estado de terminales, gestor multimedia y monitor de lecturas.",
    },
    links: [
      {
        label: "Probar Demo Interactiva",
        href: "/projects/app-lectores/index.html",
        kind: "demo",
      },
      {
        label: "Ver Código",
        href: "https://github.com/lautaromartinez04/Gestor-de-Verificadores",
        kind: "repo",
      },
    ],
    features: [
      {
        title: "1. Monitoreo de Red en Tiempo Real",
        description:
          "Panel central que identifica al instante qué terminales están online y cuáles requieren asistencia técnica.",
        images: [{ label: "Monitoreo de Terminales", src: "/images/lectores/lectores-imagen1.webp" }],
      },
      {
        title: "2. Señalización Digital Dinámica",
        description:
          "En reposo, los verificadores reproducen videos e imágenes promocionales para potenciar ofertas en el salón.",
        images: [{ label: "Pantalla Publicitaria", src: "/images/lectores/lectores-imagen2.webp" }],
      },
      {
        title: "3. Gestión Remota de Contenidos",
        description:
          "Carga y programación de piezas multimedia asignables por sucursal o a terminales individuales.",
        images: [{ label: "Gestor Multimedia", src: "/images/lectores/lectores-imagen3.webp" }],
      },
      {
        title: "4. Auditoría en Vivo de Consultas",
        description:
          "Feed en tiempo real de las lecturas de códigos de barra para detectar qué productos consultan más los clientes.",
        images: [{ label: "Feed de Lecturas", src: "/images/lectores/lectores-imagen4.webp" }],
      },
    ],
    architectureSubtitle:
      "Integración de hardware de salón, sockets en tiempo real y administración centralizada.",
    architecture: [
      {
        tag: "Hardware Bridge",
        title: "FastAPI Scanner Engine",
        description:
          "Captura y resolución instantánea de eventos provenientes de lectores láser y CCD.",
      },
      {
        tag: "Kiosco",
        title: "Interfaz React + Electron",
        description:
          "Modo pantalla completa resistente para operación 24/7 en terminales de autoservicio.",
      },
      {
        tag: "Base de Datos",
        title: "MySQL de Baja Latencia",
        description:
          "Consultas de precios y promociones respondidas en menos de 50 ms.",
      },
      {
        tag: "Realtime",
        title: "WebSockets / Socket.io",
        description:
          "Heartbeat de terminales, actualización remota de campañas y feed en vivo de escaneos.",
      },
    ],
  },
  {
    slug: "lactalog",
    title: "LactaLog",
    subtitle: "Trazabilidad Logística & Calidad para la Industria Láctea",
    category: "Web",
    client: "Duy Amis",
    companyId: "duyamis",
    featured: false,
    badge: "Demo Interactiva",
    summary:
      "Control integral desde el tambo hasta el laboratorio: monitoreo de camiones, temperaturas, litros recolectados y validación de análisis de calidad.",
    heroDescription:
      "Plataforma web diseñada para asegurar la trazabilidad de cada litro de leche en planta, vinculando logística de transporte con controles de laboratorio (grasa, proteína y antibióticos).",
    logo: "/images/lactalog/lactalog-icono.webp",
    coverImage: "/images/lactalog/lactalog-imagen1.webp",
    stack: ["React", "Vite", "Python", "FastAPI", "MySQL", "Bootstrap"],
    stackUsage: {
      React:
        "SPA operativa con control panorámico en tiempo real, registro de transportes y módulo de validación de muestras de laboratorio.",
      Vite:
        "Desarrollo y compilación ágil del portal web para carga rápida desde planta y recepción.",
      Python:
        "Reglas de trazabilidad tambo-transporte-laboratorio, alertas automáticas de temperatura y bloqueo de lotes fuera de estándar.",
      FastAPI:
        "API REST con validación estricta en Pydantic v2 para registros críticos de litros recolectados y análisis (grasa, proteína y antibióticos).",
      MySQL:
        "Modelo relacional diseñado para trazabilidad completa por ruta, tambo, camión y periodo.",
      Bootstrap:
        "Diseño adaptativo para operar indistintamente desde oficinas de planta y dispositivos móviles en recepción.",
    },
    links: [
      {
        label: "Probar Demo Interactiva",
        href: "/projects/lactilog_demo/index.html",
        kind: "demo",
      },
      {
        label: "Ver Código",
        href: "https://github.com/lautaromartinez04/lactalog",
        kind: "repo",
      },
    ],
    features: [
      {
        title: "1. Control Panorámico en Tiempo Real",
        description:
          "Dashboard centralizado con estado de todos los transportes, volumen recolectado y alertas tempranas de anomalías.",
        images: [{ label: "Dashboard Logístico", src: "/images/lactalog/lactalog-imagen1.webp" }],
      },
      {
        title: "2. Gestión de Transportes & Temperaturas",
        description:
          "Registro detallado de camiones, choferes, litros y tiempos de arribo con alertas automáticas si la temperatura supera el límite.",
        images: [{ label: "Registro de Transportes", src: "/images/lactalog/lactalog-imagen2.webp" }],
      },
      {
        title: "3. Calidad de Laboratorio",
        description:
          "Carga y validación de muestras (grasa, proteína, antibióticos) con bloqueo automático de lotes fuera de estándar.",
        images: [{ label: "Control de Laboratorio", src: "/images/lactalog/lactalog-imagen3.webp" }],
      },
    ],
    architectureSubtitle:
      "Ecosistema modular web enfocado en trazabilidad industrial y control de calidad.",
    architecture: [
      {
        tag: "Backend",
        title: "FastAPI REST Engine",
        description:
          "Validación estricta con Pydantic v2 para registros críticos de recolección y laboratorio.",
      },
      {
        tag: "Frontend",
        title: "React SPA",
        description:
          "Interfaz responsiva con filtros rápidos e indicadores visuales para operación en planta.",
      },
      {
        tag: "Persistencia",
        title: "Base de Datos MySQL",
        description:
          "Modelo relacional optimizado para consultas de rendimiento por ruta, tambo y periodo.",
      },
      {
        tag: "Acceso",
        title: "Diseño Adaptativo",
        description:
          "Operable tanto desde oficinas de planta como desde dispositivos móviles en recepción.",
      },
    ],
  },
  {
    slug: "gestor-cvs",
    title: "Gestor de CVs",
    subtitle: "Portal de Postulantes, Análisis con IA (Claude Haiku) & Dashboard RRHH",
    category: "Web",
    client: "Grupo Don Emilio",
    companyId: "donemilio",
    featured: false,
    badge: "IA Claude Haiku · Demo Interactiva",
    summary:
      "Digitalización integral del reclutamiento: carga de CVs en PDF, análisis y clasificación asistida por IA mediante API de Claude (Haiku), filtros avanzados y auditoría de decisiones.",
    heroDescription:
      "Plataforma corporativa que centraliza las postulaciones laborales del grupo, integrando la API de Claude (modelo Haiku) para procesar y extraer información clave de cada CV en segundos, acelerando la preselección de RRHH.",
    logo: "/images/cv/cv.webp",
    coverImage: "/images/cv/cv-imagen1.webp",
    stack: ["React", "Vite", "Python", "FastAPI", "Claude AI (Haiku)", "Socket.io", "MySQL", "Bootstrap"],
    stackUsage: {
      React:
        "Portal público guiado de postulantes y dashboard de RRHH con filtrado por puesto, estado y vista previa rápida de perfiles.",
      Vite:
        "Build liviano y rápido del portal de postulaciones y del tablero interno de reclutamiento.",
      Python:
        "Recepción y procesamiento de CVs en PDF, integración por tokens con la API de IA y exportación de reportes ejecutivos.",
      FastAPI:
        "Backend REST que gestiona postulaciones, orquesta el análisis automático con IA y registra la trazabilidad auditable de decisiones.",
      "Claude AI (Haiku)":
        "Procesamiento inteligente de cada currículum en PDF para extraer datos clave, resumir y preclasificar perfiles en segundos.",
      "Socket.io":
        "Actualizaciones en tiempo real en el dashboard de RRHH ante nuevas postulaciones o cambios de estado.",
      MySQL:
        "Persistencia relacional de candidatos, búsquedas abiertas, resúmenes generados e historial de evaluaciones.",
      Bootstrap:
        "Componentes responsivos para el formulario público de postulación, filtros multi-criterio y panel de seguimiento.",
    },
    links: [
      {
        label: "Probar Demo Interactiva",
        href: "/projects/don-emilio-cvs/index.html",
        kind: "demo",
      },
      {
        label: "Ver Código",
        href: "https://github.com/lautaromartinez04/Gestor-de-CV",
        kind: "repo",
      },
    ],
    features: [
      {
        title: "1. Portal de Postulantes",
        description:
          "Formulario claro y guiado donde los candidatos cargan sus datos y adjuntan su currículum en PDF con validación automática.",
        images: [{ label: "Portal Público", src: "/images/cv/cv-imagen1.webp" }],
      },
      {
        title: "2. Dashboard Administrativo de RRHH",
        description:
          "Filtrado ágil por puesto, estado (pendiente, entrevista, rechazado) y fecha con previsualización rápida de perfiles.",
        images: [{ label: "Panel RRHH", src: "/images/cv/cv-imagen2.webp" }],
      },
      {
        title: "3. Trazabilidad de Decisiones",
        description:
          "Historial auditable de cambios de estado, responsables y motivos para garantizar transparencia en el proceso.",
        images: [{ label: "Gestión de Estados", src: "/images/cv/cv-imagen3.webp" }],
      },
    ],
    architectureSubtitle:
      "Flujo completo de recepción, clasificación y seguimiento de talento humano.",
    architecture: [
      {
        tag: "Backend & IA",
        title: "FastAPI + Claude Haiku Resume Parser",
        description:
          "Recepción de adjuntos PDF e integración por tokens con la API de Claude (Haiku) para analizar, resumir y clasificar perfiles de forma rápida y económica, arquitectura replicable a otros módulos del ecosistema.",
      },
      {
        tag: "Frontend",
        title: "React HR Dashboard",
        description:
          "Búsqueda y filtrado multi-criterio orientado a acelerar la revisión diaria del equipo de RRHH.",
      },
      {
        tag: "Datos",
        title: "MySQL Relacional",
        description:
          "Persistencia estructurada de postulantes, búsquedas abiertas e historial de evaluaciones.",
      },
      {
        tag: "Comunicación",
        title: "Notificaciones & Reportes",
        description:
          "Confirmaciones automáticas por correo y exportación ejecutiva para seguimiento interno.",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
