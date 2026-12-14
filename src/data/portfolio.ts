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
  kind: "live" | "repo";
}

export type ProjectCategory = "Enterprise" | "SaaS" | "Desktop" | "Web";

export interface ProjectHighlight {
  title: string;
  description: string;
}

export interface ProjectSecurityItem {
  badge?: string;
  prevents: string;
  description: string;
  mechanism: string;
}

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
  securityProtections?: ProjectSecurityItem[];
  highlights?: ProjectHighlight[];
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
      "Socio estratégico en el desarrollo de su catálogo lácteo interactivo multi-idioma, fichas nutricionales administrables, localizador GPS de puntos de venta y plataformas de gestión.",
    projectSlugs: ["grupo-don-emilio-suite", "recibos-don-emilio", "gestor-cvs"],
  },
];

export const PROJECTS: Project[] = [
  {
    slug: "recibos-don-emilio",
    title: "Recibos Grupo Don Emilio",
    subtitle:
      "Plataforma Enterprise de RRHH, Recibos Digitales y Firma Electrónica",
    category: "Enterprise",
    client: "Grupo Don Emilio",
    companyId: "donemilio",
    featured: true,
    badge: "Producción · Web + Android & iOS",
    summary:
      "Ecosistema multiempresa de Recursos Humanos (Web + App nativa Android/iOS) para distribución masiva y firma electrónica de recibos de sueldo, adelantos, dotación diaria y certificados médicos.",
    heroDescription:
      "Plataforma productiva desarrollada para digitalizar la operación integral de RRHH y Contabilidad de todas las unidades de negocio del Grupo Don Emilio. Reemplaza el circuito en papel mediante segmentación automática de PDFs consolidados por CUIL/DNI/legajo, estampado de firma electrónica manuscrita con evidencia legal (Ley N° 25.506 / Res. MTEySS N° 346/2019), flujo de aprobación de solicitudes y adelantos de sueldo, tablero de dotación diaria en tiempo real y apps nativas publicadas en Google Play y App Store.",
    logo: "/images/recibos/icono.webp",
    coverImage: "/images/recibos/dashboard-v2.jpg",
    stack: [
      "Next.js",
      "React Native",
      "Expo",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "SQL Server",
      "PyMuPDF",
      "WebSockets",
      "Firebase",
      "Docker",
    ],
    stackUsage: {
      "Next.js":
        "Compila el portal web administrativo (RRHH, Contabilidad, Encargados y Empleados) como exportación estática con Turbopack y App Router, servida directamente desde el backend en un único despliegue.",
      "React Native":
        "Impulsa la aplicación móvil nativa para Android e iOS donde los empleados consultan y firman recibos, envían solicitudes, adjuntan certificados médicos desde cámara o galería y reciben avisos en tiempo real.",
      Expo:
        "Gestiona los módulos nativos de la app (biometría Face ID / Huella, almacenamiento cifrado en SecureStore, notificaciones push y selector de cámara/archivos) junto a config plugins propios para compatibilidad con iOS y Xcode 27.",
      TypeScript:
        "Aporta tipado estricto de modelos de dominio, sesiones, recibos, tickets y respuestas de API tanto en el portal web como en la aplicación móvil.",
      "Tailwind CSS":
        "Estiliza la interfaz oscura responsiva del portal web de gestión con tableros métricos, visores de comprobantes con zoom y paneles multiempresa.",
      Python:
        "Lenguaje base del servidor de negocio, el procesamiento binario de documentos PDF e imágenes (conversión HEIC de iPhone a JPEG al vuelo) y el motor de análisis financiero de recibos.",
      FastAPI:
        "Expone 112 endpoints REST y WebSocket organizados en 16 routers v1 con validación Pydantic, control de acceso por roles (RBAC), rate limiting anti fuerza bruta y headers de seguridad OWASP.",
      "SQL Server":
        "Base de datos relacional empresarial con 23 entidades bajo esquema rde (SQLAlchemy 2 + Alembic + ODBC), almacenando recibos firmados, certificados versionados, costos laborales y pistas de auditoría.",
      PyMuPDF:
        "Segmenta automáticamente lotes PDF consolidados detectando CUIL, DNI y legajo por página, extrae métricas financieras por coordenadas de bloques y estampa firmas manuscritas en tinta negra con sello de fecha y hora.",
      WebSockets:
        "Mantiene conexiones persistentes autenticadas por JWT con heartbeat para actualizar en vivo el panel de RRHH cuando se firman recibos, se cargan tickets o se suben certificados.",
      Firebase:
        "Integra Firebase Admin SDK junto con Expo Push API para despachar notificaciones push nativas en Android e iOS ante nuevos recibos, cambios de estado de solicitudes y comunicados.",
      Docker:
        "Empaqueta el frontend compilado y el backend FastAPI con drivers oficiales de Microsoft ODBC en una imagen multi-stage reproducible, validada automáticamente en cada push con GitHub Actions.",
    },
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.grupodonemilio.recibos",
        kind: "live",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/recibos-grupo-don-emilio/id6802696968",
        kind: "live",
      },
    ],
    kpis: [
      {
        value: "112",
        label: "Endpoints API v1",
        detail:
          "16 módulos de servidor que atienden recibos, firma electrónica, adelantos, certificados, dotación, ausencias, costos y actualizaciones en vivo.",
      },
      {
        value: "3",
        label: "Plataformas Activas",
        detail:
          "Portal Web adaptable y apps nativas publicadas en Google Play Store y Apple App Store conectadas al mismo servidor.",
      },
      {
        value: "4",
        label: "Perfiles Operativos",
        detail:
          "Vistas y permisos estrictamente separados según el puesto: RRHH/Admin, Contabilidad, Encargados de Sector/Empresa y Empleados.",
      },
      {
        value: "23",
        label: "Entidades en SQL Server",
        detail:
          "Base de datos empresarial con auditoría legal de firmas (huella criptográfica SHA-256, IP y dispositivo), certificados versionados y trazabilidad completa.",
      },
    ],
    features: [
      {
        title: "1. Dashboard Ejecutivo y Costos Laborales",
        description:
          "Panel global de RRHH con tasas en tiempo real de visualización, firma y firmas registradas por empresa. Además extrae automáticamente sueldo bruto, neto, contribuciones y costo empleador mediante análisis posicional de los recibos PDF publicados, con desgloses por empresa, período y sector.",
        images: [
          {
            label: "Dashboard RRHH",
            src: "/images/recibos/dashboard-v2.jpg",
          },
        ],
      },
      {
        title: "2. Carga Masiva y Firma Electrónica de Recibos",
        description:
          "RRHH sube un único PDF con todos los recibos del mes y el sistema separa automáticamente cada hoja detectando CUIL, DNI o legajo, permitiendo asignar hojas sin reconocer y estampar la firma del empleador antes de publicar. Cada empleado firma conforme o disconforme trazando su firma en pantalla, sellada en el PDF con una huella digital única (SHA-256) que delata cualquier modificación posterior conforme a la Ley 25.506 / Res. 346/2019.",
        images: [
          {
            label: "Divisor y Lotes PDF",
            src: "/images/recibos/divisorpdf.png",
          },
        ],
      },
      {
        title: "3. App Móvil del Empleado (Android & iOS)",
        description:
          "Aplicación nativa publicada en Google Play y App Store con acceso por huella o Face ID, vinculación a un único teléfono por empleado (con bloqueo remoto al instante si pierde el celular) y control obligatorio de versión mínima. Permite leer y firmar recibos en orden cronológico, configurar CBU/Alias, sacar foto a certificados médicos y gestionar solicitudes.",
        isMobile: true,
        images: [
          { label: "Recibos", src: "/images/recibos/celular2.jpeg" },
          { label: "Avisos", src: "/images/recibos/celular4.jpeg" },
          { label: "Documentación", src: "/images/recibos/celular3.jpeg" },
          { label: "Solicitudes", src: "/images/recibos/Celular1.jpeg" },
          { label: "Nueva Solicitud", src: "/images/recibos/celular5.jpeg" },
        ],
      },
      {
        title: "4. Gestión de Solicitudes y Circuito de Adelantos de Sueldo",
        description:
          "Flujo integral para permisos, turnos médicos, indumentaria/EPP y adelantos de sueldo con validación de CBU/Alias, ventana configurable de días habilitados por mes (hora oficial de Argentina), monto mínimo y confirmación en palabras legibles. Conecta Empleados, Encargados de Sector (visto bueno operativo), RRHH (aprobación) y Contabilidad (ejecución, calculadora de pagos y exportación CSV).",
        images: [
          {
            label: "Solicitudes y Adelantos",
            src: "/images/recibos/solicitudes-adelantos.jpg",
          },
        ],
      },
      {
        title: "5. Tablero de Dotación Diaria, Ausentismo y Certificados Médicos",
        description:
          "Consolida en tiempo real quién está trabajando hoy por empresa y sector combinando ausencias, vacaciones, francos por cumpleaños según antigüedad, certificados de reposo y turnos médicos (descontando presentes al llegar la hora del turno con reincorporación en un clic). El módulo de certificados incluye visor con zoom, historial por versiones y convierte automáticamente las fotos de iPhone (formato HEIC) a JPG para verlas desde cualquier computadora.",
        images: [
          {
            label: "Ausencias y Novedades",
            src: "/images/recibos/ausencias-novedades.jpg",
          },
        ],
      },
    ],
    architectureSubtitle:
      "Un solo servidor centralizado que conecta el portal web, las apps móviles y la base de datos corporativa en tiempo real, blindado para resguardar datos sensibles de sueldos y personas.",
    architecture: [
      {
        tag: "Motor Central",
        title: "Servidor API, Procesador PDF y Tiempo Real",
        description:
          "Centraliza toda la lógica de negocio en 112 funciones de servidor: divide lotes masivos de PDFs automáticamente por empleado, estampa firmas con validez legal, convierte fotos de iPhone (HEIC) a JPG al instante y actualiza los paneles en vivo sin recargar la página.",
      },
      {
        tag: "Portal Web",
        title: "Panel Multi-Rol Ultrarrápido (Next.js)",
        description:
          "Se compila como sitio estático liviano (sin necesidad de mantener un servidor web aparte) y entrega pantallas separadas para RRHH, Contabilidad, Encargados y Empleados que se actualizan solas apenas alguien firma o envía un pedido.",
      },
      {
        tag: "App Móvil",
        title: "Experiencia Nativa en Android e iOS",
        description:
          "Publicada en Google Play y App Store con acceso biométrico (huella o Face ID), credenciales cifradas en el llavero seguro del teléfono, actualización obligatoria remota y bloqueo nativo contra conexiones inseguras.",
      },
      {
        tag: "Base y Despliegue",
        title: "SQL Server Empresarial y Contenedor Docker",
        description:
          "Guarda las 23 tablas y recibos firmados en Microsoft SQL Server con consultas optimizadas para documentos pesados. Todo se empaqueta en un solo contenedor Docker (entorno aislado reproducible) verificado automáticamente en cada cambio.",
      },
    ],
    securityProtections: [
      {
        badge: "Identidad",
        prevents: "Robo de cuenta o suplantación desde otro celular",
        description:
          "Cada cuenta queda atada a un único teléfono físico con huella o Face ID. Si un empleado pierde o le roban el celular, RRHH bloquea ese dispositivo en un clic y cierra su sesión al instante.",
        mechanism: "Biometría · X-Device-ID · Revocación remota",
      },
      {
        badge: "Acceso",
        prevents: "Intentos automáticos de adivinar contraseñas",
        description:
          "Si una persona o un bot prueba contraseñas repetidas veces para entrar a una cuenta, el sistema detecta el patrón y bloquea automáticamente los intentos por IP y por usuario.",
        mechanism: "Rate Limiting anti fuerza bruta",
      },
      {
        badge: "Archivos",
        prevents: "Virus o archivos falsos disfrazados de certificados o PDFs",
        description:
          "No alcanza con renombrar un archivo malicioso a .pdf o .jpg: el servidor inspecciona su firma binaria real y limpia cualquier código oculto en gráficos antes de aceptarlo.",
        mechanism: "Validación Magic Bytes · Sanitización Anti-XSS",
      },
      {
        badge: "Red",
        prevents: "Espionaje de sueldos en Wi-Fi públicos o redes intervenidas",
        description:
          "La app móvil rechaza conexiones sin cifrar o proxies intrusos (ataques de intermediario o MITM) y la web blinda las sesiones para que ningún script externo pueda robarlas.",
        mechanism: "Anti-MITM · HTTPS/HSTS · Cookies HttpOnly",
      },
      {
        badge: "Permisos",
        prevents: "Accesos indebidos a recibos de otra empresa o sector",
        description:
          "El servidor impone muros estrictos según el puesto (RRHH, Contabilidad, Encargado y Empleado): nadie puede espiar información de otra razón social ni de otro empleado manipulando enlaces.",
        mechanism: "Aislamiento RBAC · CORS estricto",
      },
      {
        badge: "Validez legal",
        prevents: "Alteraciones posteriores o desconocimiento de una firma",
        description:
          "Cada recibo firmado guarda una huella criptográfica única (SHA-256) junto a IP, fecha, hora y dispositivo (Ley 25.506). Si alguien modificara una sola letra después, el sistema detecta la alteración al instante.",
        mechanism: "Hash SHA-256 · Auditoría legal",
      },
    ],
    highlights: [
      {
        title: "Estampado y análisis posicional de PDFs en memoria",
        description:
          "El motor PDF (PyMuPDF) divide lotes por CUIL/DNI/legajo, busca el lugar exacto donde va la firma incluso si la hoja viene rotada, estampa el trazo en tinta negra transparente y calcula costos laborales leyendo los montos por su posición en la página.",
      },
      {
        title: "Un único contenedor y plugins nativos a medida para iOS/Android",
        description:
          "El portal web y el servidor corren juntos dentro de un solo paquete Docker (menos mantenimiento y cero desincronización), mientras la app móvil suma ajustes nativos propios para compatibilidad con iOS y control remoto de versión mínima.",
      },
      {
        title: "Base de datos veloz incluso guardando miles de PDFs y fotos de iPhone",
        description:
          "Los listados cargan sin traer el peso de los archivos PDF hasta que el usuario abre uno (evitando pantallas lentas), y las fotos HEIC sacadas con iPhone se convierten automáticamente a JPG para que cualquier navegador las abra sin fallas.",
      },
    ],
  },
  {
    slug: "grupo-don-emilio-suite",
    title: "Grupo Don Emilio — SuperApi & Web Suite",
    subtitle: "Ecosistema Web Multi-Marca, API Central y Panel de Gestión (CMS)",
    category: "Enterprise",
    client: "Grupo Don Emilio",
    companyId: "donemilio",
    featured: true,
    badge: "Producción · 4 Sitios + Panel Admin",
    summary:
      "Plataforma web unificada que reúne 4 sitios web modernos (SPAs) y un único servidor sobre SQL Server. Centraliza el catálogo lácteo, sucursales, métricas ambientales, puntos de venta por GPS y un panel administrador con inicio de sesión único.",
    heroDescription:
      "El Grupo Don Emilio necesitaba unificar la presencia digital y la gestión diaria de sus tres marcas (autoservicio mayorista Don Emilio, lácteos Duy Amis y tambo sustentable Grupo Mharnes) sin mantener servidores ni paneles separados. Se construyó un único servidor central que atiende los 4 sitios web modernos (SPAs, aplicaciones rápidas que navegan sin recargar toda la página) y un panel de contenidos (CMS) conectado al inicio de sesión único del portal interno (SSO), con memoria rápida de carga (caché), imágenes guardadas dentro de la base de datos y publicación automática ante cada mejora.",
    logo: "/images/superapi/logo.webp",
    coverImage: "/images/superapi/1 pagina.png",
    stack: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "i18next",
      "Python",
      "FastAPI",
      "SQL Server",
      "JWT SSO",
      "Pillow",
      "Docker",
      "GitHub Actions",
    ],
    stackUsage: {
      React:
        "Desarrolla las 4 SPAs independientes del ecosistema (React 19 en Hub/Admin, Don Emilio y Duy Amis; React 18 en Mharnes) con React Router DOM y Axios para el consumo de la API.",
      Vite:
        "Empaqueta los 4 frontends en builds optimizados (Vite 7/8) inyectando variables VITE_* durante la etapa Node del Dockerfile multi-stage para servirlos directamente desde FastAPI.",
      "Tailwind CSS":
        "Estiliza con Tailwind CSS v4 el Hub corporativo, el panel administrativo centralizado en modo oscuro, el sitio de Don Emilio y el catálogo interactivo tematizado de Duy Amis.",
      "Framer Motion":
        "Impulsa las transiciones de foco/zoom del Hub, menús desplegables del CMS, animaciones al scroll y filtros interactivos en Grupo Don Emilio, Don Emilio y Duy Amis.",
      i18next:
        "Provee internacionalización completa Español/Inglés (react-i18next) en los tres portales públicos de marca, incluyendo fichas nutricionales y mapa interactivo del tambo.",
      Python:
        "Runtime 3.11 del backend, servicios de correo transaccional SMTP TLS, procesamiento de fotografías de visitantes y scripts de migración de datos.",
      FastAPI:
        "Expone 44 endpoints REST en 9 routers con validación Pydantic v2 y caché in-memory (fastapi-cache2) con invalidación automática, además de servir las 4 SPAs compiladas.",
      "SQL Server":
        "Persiste 13 tablas vía SQLAlchemy 2.0 y pyodbc (msodbcsql17) aisladas en 4 esquemas dedicados (wda, wmh, wde y cvs), incluyendo el depósito binario de imágenes en wde.images_storage.",
      "JWT SSO":
        "Protege el panel /admin y las operaciones de escritura validando tokens HS256 (PyJWT) emitidos por el portal corporativo vía cookie SSO, query param o Bearer header con sincronización Just-In-Time.",
      Pillow:
        "Procesa en el servidor las fotos subidas por visitantes en las reseñas de Mharnes, generando automáticamente miniaturas JPEG de 300 px (filtro Lanczos) almacenadas junto al original en SQL Server.",
      Docker:
        "Empaqueta las 4 SPAs y el backend Python con driver msodbcsql17 en una imagen multi-stage (node:20-alpine + python:3.11-slim), desplegada con Docker Compose, healthcheck /health y rotación de logs.",
      "GitHub Actions":
        "Compila y publica automáticamente imágenes versionadas (latest, SemVer y SHA) en GitHub Container Registry (GHCR) usando caché de build en cada push o release.",
    },
    links: [
      { label: "Hub Corporativo", href: "https://grupodonemilio.com/", kind: "live" },
      { label: "Don Emilio", href: "https://grupodonemilio.com/donemilio/", kind: "live" },
      { label: "Duy Amis", href: "https://grupodonemilio.com/duyamis/", kind: "live" },
      { label: "Grupo Mharnes", href: "https://grupodonemilio.com/mharnes/", kind: "live" },
    ],
    kpis: [
      {
        value: "4 Webs",
        label: "Portales Unificados",
        detail:
          "Hub corporativo con panel de administración y los 3 sitios de marca (Don Emilio, Duy Amis y Mharnes) servidos desde un solo contenedor.",
      },
      {
        value: "44",
        label: "Endpoints REST",
        detail:
          "9 módulos de servidor con memoria rápida (caché de 1 hora) que se limpia sola en el segundo en que alguien edita un dato.",
      },
      {
        value: "4 Esquemas",
        label: "Base de Datos Aislada",
        detail:
          "13 tablas separadas en espacios independientes por marca (wda, wmh, wde y cvs) dentro de SQL Server para evitar cruces de datos.",
      },
      {
        value: "Automático",
        label: "Publicación Continua",
        detail:
          "Cada cambio compila las 4 webs y empaqueta el servidor en Docker automáticamente vía GitHub Actions listo para producción.",
      },
    ],
    features: [
      {
        title: "1. Hub Corporativo & 4 Portales Web en Producción",
        description:
          "Portal de entrada en grupodonemilio.com con navegación interactiva de foco y zoom hacia las tres marcas del grupo (Don Emilio, Duy Amis y Grupo Mharnes), acoplado a un CMS centralizado en /admin bajo JWT SSO que administra aliados, contenido y operación sin duplicar infraestructura.",
        images: [
          {
            label: "Hub Corporativo",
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
          {
            label: "Red de Aliados",
            src: "/images/superapi/aliados.png",
          },
        ],
      },
      {
        title: "2. Catálogo Lácteo Tematizado & Ficha Nutricional (Duy Amis)",
        description:
          "Catálogo interactivo ES/EN donde cada categoría aplica dinámicamente su propia paleta de colores, patrón de mantel Gingham y bordes de encaje generados en SVG desde SQL Server. Cada ficha muestra tabla nutricional, ingredientes y sello condicional Sin TACC, heredando datos de su categoría cuando el producto no los sobreescribe.",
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
        title: "3. Localizador GPS de Puntos de Venta (Duy Amis)",
        description:
          "Buscador interactivo de comercios adheridos que toma la ubicación GPS del navegador y calcula la distancia real sobre el mapa (fórmula de Haversine) para detectar automáticamente la ciudad más cercana, ordenar locales por proximidad, mostrar años de trayectoria y abrir la ruta directa en Google Maps.",
        images: [
          {
            label: "Buscador de Cercanía",
            src: "/images/superapi/4ventasda.png",
          },
          {
            label: "Admin Puntos de Venta",
            src: "/images/superapi/4ventasdaadmin.png",
          },
        ],
      },
      {
        title: "4. Portal Mayorista, Sucursales & Horarios en Vivo (Don Emilio)",
        description:
          "Sitio corporativo con video hero diferenciado para escritorio y móvil, propuesta B2B (Gift Card Corporativa), red de aliados e internacionalización ES/EN. Los horarios y sucursales se actualizan desde el CMS directamente hacia la web pública sin redespliegues, con invalidación inmediata del caché.",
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
        title: "5. Tambo Sustentable, Métricas Ambientales & Reseñas (Mharnes)",
        description:
          "Portal del tambo modelo robotizado con tablero animado de indicadores reales (energía solar en kWh, árboles plantados, visitantes y agua almacenada), mapa interactivo de 13 sectores y sistema de reseñas con carga múltiple de fotos, miniaturas automáticas de 300 px en Pillow, lightbox y moderación previa.",
        images: [
          {
            label: "Admin Estadísticas",
            src: "/images/superapi/5adminstatsgm.png",
          },
          {
            label: "Panel Moderación",
            src: "/images/superapi/6comentariosadmingm.png",
          },
          {
            label: "Reseñas Publicadas",
            src: "/images/superapi/6comentariosmoderados.png",
          },
        ],
      },
      {
        title: "6. Bandeja Omnicanal de Contactos + WhatsApp",
        description:
          "Centraliza en una sola bandeja los formularios de contacto de Don Emilio, Duy Amis y Mharnes con filtro por marca, notas internas, auditoría de quién resolvió cada consulta, alertas automáticas por correo SMTP TLS y plantillas rápidas que abren WhatsApp directo con el cliente.",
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
            label: "Contacto Don Emilio",
            src: "/images/superapi/7contactode.png",
          },
          {
            label: "Contacto Duy Amis",
            src: "/images/superapi/7contactoda.png",
          },
          {
            label: "Contacto Mharnes",
            src: "/images/superapi/7contactogm.png",
          },
        ],
      },
    ],
    architectureSubtitle:
      "Un solo servidor en Docker que reúne la API, el panel de gestión y las 4 páginas web del grupo sobre SQL Server, evitando mantener servidores separados y asegurando velocidad y control total.",
    architecture: [
      {
        tag: "Motor Central",
        title: "API FastAPI y Entrega Unificada de las 4 Webs",
        description:
          "Concentra 44 endpoints en 9 módulos con caché en memoria que acelera las visitas públicas y se limpia automáticamente en el segundo en que alguien edita un dato. Además sirve las 4 aplicaciones React compiladas directamente sin servidores intermedios.",
      },
      {
        tag: "Base de Datos",
        title: "SQL Server Multi-Esquema y Depósito de Imágenes",
        description:
          "Organiza 13 tablas separadas por empresa (wda, wmh, wde y cvs) que se inicializan solas al arrancar. Guarda las imágenes subidas en formato binario dentro de la base junto a miniaturas de 300 px hechas con Pillow y caché inmutable de 1 año.",
      },
      {
        tag: "Acceso y Control",
        title: "Inicio de Sesión Único (SSO) y Auditoría Operativa",
        description:
          "El panel /admin reutiliza la sesión del portal interno corporativo mediante tokens JWT firmados sin obligar a manejar otra contraseña, sincroniza usuarios al instante y registra quién resolvió cada contacto o aprobó cada reseña.",
      },
      {
        tag: "Despliegue",
        title: "Docker Multi-Stage, CI/CD en GHCR y Alertas SMTP",
        description:
          "GitHub Actions compila las 4 webs en Node y las empaqueta sobre Python + driver SQL Server en una imagen versionada. En producción corre con monitoreo /health, rotación de logs y envío automático de avisos por correo cifrado SMTP TLS.",
      },
    ],
    securityProtections: [
      {
        badge: "Acceso",
        prevents: "Accesos no autorizados al panel de administración o cambios indebidos",
        description:
          "Solo el personal validado desde el portal interno del grupo puede entrar a /admin o modificar horarios, productos y métricas. El sistema reutiliza ese inicio de sesión único (SSO) sin obligar a recordar otra contraseña.",
        mechanism: "JWT SSO (HS256) · Sincronización JIT",
      },
      {
        badge: "Anti-Spam",
        prevents: "Bots, spam y envíos malformados en formularios o consultas públicas",
        description:
          "Los formularios y consultas públicas exigen clave de aplicación y validan automáticamente cada campo antes de tocar la base de datos, frenando envíos automatizados o datos rotos.",
        mechanism: "Cabecera X-API-Key · Validación Pydantic v2",
      },
      {
        badge: "Reputación",
        prevents: "Publicación de comentarios ofensivos o spam en los sitios de marca",
        description:
          "Ninguna reseña ni fotografía cargada por visitantes aparece directamente en el sitio de Mharnes sin aprobación previa del equipo, y cada consulta en la bandeja registra qué persona la atendió.",
        mechanism: "Moderación previa · Auditoría resolved_by",
      },
      {
        badge: "Resguardo",
        prevents: "Cruce de datos entre marcas o pérdida de imágenes al actualizar el servidor",
        description:
          "Cada unidad de negocio vive en su propio espacio separado de SQL Server (wde, wda, wmh, cvs) y todas las fotos se guardan dentro de la base de datos en vez de carpetas temporales que pueden borrarse.",
        mechanism: "4 Esquemas aislados · Imágenes en BD (BLOB)",
      },
      {
        badge: "Velocidad",
        prevents: "Sitios lentos o mostrar horarios y catálogos desactualizados",
        description:
          "Las páginas cargan rapidísimo desde memoria temporal (caché de 1 hora), pero en el instante en que alguien edita un horario o producto en el panel, el caché viejo se borra solo y el cambio sale en vivo.",
        mechanism: "Caché en memoria · Invalidación automática",
      },
      {
        badge: "Estabilidad",
        prevents: "Caídas o despliegues rotos al publicar mejoras en cualquiera de las 4 webs",
        description:
          "Cada mejora se compila y empaqueta automáticamente en un contenedor Docker versionado y reproducible, vigilado en producción con chequeos de salud constantes y rotación de registros.",
        mechanism: "Docker Multi-Stage · CI/CD GHCR · /health",
      },
    ],
    highlights: [
      {
        title: "Estética dinámica por categoría y herencia nutricional automática (Duy Amis)",
        description:
          "Cada línea de productos guarda su propia paleta de colores en la base de datos y el sitio dibuja al vuelo el mantel a cuadros y los bordes gráficos alineados. Además, cada producto hereda automáticamente la tabla nutricional e ingredientes de su categoría si no necesita una propia.",
      },
      {
        title: "Fotos guardadas dentro de la base de datos + miniaturas automáticas",
        description:
          "En lugar de depender de carpetas sueltas que se pierden al migrar servidores, las fotos viven dentro de SQL Server; las imágenes de visitantes generan miniaturas livianas de 300 px automáticamente y el navegador las recuerda hasta 1 año para cargar instantáneo.",
      },
      {
        title: "Inicio de sesión único sin cortes y memoria rápida auto-actualizable",
        description:
          "El servidor entrega el panel /admin sin redirecciones que pierdan la sesión corporativa, y un sistema propio de caché identifica qué datos cambiaron en cada guardado para limpiar únicamente lo necesario y mantener las 4 webs siempre rápidas y al día.",
      },
    ],
  },
  {
    slug: "auro-gastos",
    title: "Auro Gastos",
    subtitle: "Plataforma en la Nube por Suscripción (SaaS) de Finanzas Personales en Pesos y Dólares",
    category: "SaaS",
    client: "Proyecto Propio (SaaS)",
    featured: true,
    badge: "Web · Mobile · Desktop",
    summary:
      "Software en la nube por suscripción (SaaS) para llevar gastos, ahorros, vencimientos y cierres mensuales en ARS y USD. Funciona sin internet en celular y PC, sincroniza todo al volver la señal y cobra automáticamente con Mercado Pago.",
    heroDescription:
      "Auro Gastos es una plataforma SaaS (software por suscripción en la nube) pensada para ordenar finanzas personales en pesos y dólares sin depender de planillas manuales ni de tener internet todo el tiempo. Su arquitectura offline-first guarda cada gasto en el dispositivo al instante y lo sincroniza automáticamente con la nube al recuperar señal. Reúne aplicación web, app móvil iOS/Android con widgets de pantalla de inicio y Centro de Control de iOS 18, programa de escritorio Windows, acceso con Google y suscripciones automáticas en Mercado Pago.",
    logo: "/images/auro/logo.png",
    coverImage: "/images/auro/dahsboard.png",
    stack: [
      "React",
      "React Native",
      "Expo",
      "Electron",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLite",
      "Google OAuth2",
      "Mercado Pago",
      "Docker",
      "Coolify",
    ],
    stackUsage: {
      React:
        "Interfaz de la SPA web en producción, el cliente de escritorio y la landing promocional (React 19), con modo claro/oscuro, gráficos SVG tipo donut sin dependencias externas y formateo bimonetario ARS/USD.",
      "React Native":
        "App móvil nativa para iOS y Android con navegación por pestañas, gráficos vectoriales SVG y pantallas optimizadas para cargar ingresos o gastos en segundos.",
      Expo:
        "SDK 54 con expo-router, biometría (Face ID / huella), SecureStore, notificaciones locales, actualizaciones OTA y Config Plugins propios que inyectan widgets SwiftUI/WidgetKit en iOS y Quick Settings Tile en Android.",
      Electron:
        "Cliente de escritorio Windows (Electron 34 + instalador NSIS) con IPC aislado mediante contextBridge, deep-link miscuentas://, servidor HTTP efímero para Google OAuth2 y respaldos .db / .sql.",
      Python:
        "Lenguaje base del backend (Python 3.12 en contenedor slim sin usuario root) con validación estricta de contratos y montos decimales mediante Pydantic v2.",
      FastAPI:
        "API REST asíncrona con 32 endpoints organizados en 5 routers (auth, users, subscriptions, webhooks y sync), migración automática al arrancar y motor de alertas de vencimientos de servicios.",
      PostgreSQL:
        "Base de datos relacional en producción (PostgreSQL 17) consultada vía SQLAlchemy 2.0 AsyncIO y asyncpg, con bloqueos pesimistas (FOR UPDATE) e índice único parcial para garantizar integridad contable.",
      SQLite:
        "Motor local offline-first en móvil (expo-sqlite con cola sync_queue y mapeo de IDs locales/cloud) y en escritorio (sqlite3 nativo con respaldo manual y migración masiva a la nube).",
      "Google OAuth2":
        "Autenticación federada con verificación criptográfica de ID Tokens en el servidor (google-auth) y emisión de JWT propios (HS256) adaptada a web, móvil nativo y escritorio.",
      "Mercado Pago":
        "SDK oficial para suscripciones mensuales recurrentes (preapproval) y webhook que consulta siempre el estado real contra la API de Mercado Pago antes de activar o revocar el plan Premium.",
      Docker:
        "Orquestación multi-contenedor con Docker Compose (Nginx + SPA web, FastAPI/Uvicorn sin root y PostgreSQL 17 con healthchecks y volumen persistente).",
      Coolify:
        "Despliegue autogestionado en servidor propio Linux con Coolify detrás de Cloudflare Tunnel, sin exponer puertos internos y con despliegues reproducibles.",
    },
    links: [
      { label: "Abrir Web App", href: "https://auro.castaneus.com.ar", kind: "live" },
    ],
    kpis: [
      {
        value: "3 Apps",
        label: "Ecosistema Multiplataforma",
        detail:
          "SPA Web, app móvil nativa (iOS y Android) y cliente Desktop Windows sincronizados contra la misma API y base de datos.",
      },
      {
        value: "100%",
        label: "Funciona Sin Internet",
        detail:
          "Arquitectura offline-first: guardás gastos al instante en el dispositivo (SQLite) y se sincronizan solos apenas vuelve la conexión.",
      },
      {
        value: "32",
        label: "Endpoints REST Async",
        detail:
          "Servidor rápido en FastAPI + PostgreSQL 17 que maneja cuentas Google, sincronización entre dispositivos, ahorros, cierres y cobros.",
      },
      {
        value: "ARS / USD",
        label: "Contabilidad Bimonetaria",
        detail:
          "Saldos separados y balance consolidado con cotización automática del Dólar Blue y tipo de cambio histórico por movimiento.",
      },
    ],
    features: [
      {
        title: "1. Dashboard Bimonetario, Carga Rápida y Balance Consolidado",
        description:
          "Panel principal reactivo con saldos independientes en ARS y USD junto al balance consolidado usando la cotización automática del Dólar Blue. Incorpora gráfico donut SVG por categoría, carga ágil de ingresos/gastos, filtros por período activo o rango de fechas y alertas de servicios próximos a vencer.",
        images: [
          { label: "Dashboard Web", src: "/images/auro/dahsboard.png" },
          { label: "Carga de Movimientos", src: "/images/auro/carga.png" },
          { label: "Cotización Dólar", src: "/images/auro/cotizacion.png" },
        ],
      },
      {
        title: "2. App Móvil Offline-First y Seguridad Biométrica (iOS & Android)",
        description:
          "Aplicación nativa en React Native y Expo diseñada para registrar ingresos o gastos en segundos incluso sin señal, escribiendo en SQLite local y encolando cambios en sync_queue para sincronizar automáticamente vía NetInfo. Protege los datos con bloqueo biométrico (Face ID, huella o PIN) y sesión cifrada en SecureStore.",
        isMobile: true,
        images: [
          { label: "Inicio Móvil", src: "/images/auro/mobile-inicio.jpg" },
        ],
      },
      {
        title: "3. Widgets Nativos y Centro de Control iOS 18 / Android",
        description:
          "Integración directa con el sistema operativo mediante Expo Config Plugins propios: en iOS inyecta una extensión WidgetKit/SwiftUI con 3 widgets de pantalla de inicio (Resumen, Gastos por Categoría y Acceso Rápido) más 2 controles nativos del Centro de Control de iOS 18 (AppIntents); en Android suma Quick Settings Tile y widgets de acceso rápido.",
        isMobile: true,
        images: [
          { label: "Widgets Home", src: "/images/auro/widgets-home.jpg" },
        ],
      },
      {
        title: "4. Ahorros Personales Idempotentes y Metas Acumulativas",
        description:
          "Bóveda independiente de ahorros en ARS y USD sincronizada entre web y móvil, con aportes y retiros protegidos por código único UUID y validación transaccional de saldo disponible. Se complementa con Metas de Ahorro configurables por moneda, objetivo, fecha límite y seguimiento visual.",
        isMobile: true,
        images: [
          { label: "Ahorros Personales", src: "/images/auro/mobile-ahorros.png" },
        ],
      },
      {
        title: "5. Cierres Contables, Reportes e Historial Filtrable",
        description:
          "Motor de cierre de mes atómico que congela todos los movimientos abiertos bajo un período cerrado y traslada opcionalmente el sobrante en ARS/USD al nuevo ciclo. Los reportes auditan meses cerrados o rangos personalizados respetando el tipo de cambio histórico guardado al cargar cada transacción.",
        images: [
          { label: "Reportes Históricos", src: "/images/auro/reportes.png" },
        ],
      },
      {
        title: "6. Servicios Recurrentes, Desktop Electron y Suscripción SaaS",
        description:
          "Detecta automáticamente vencimientos mensuales de servicios con alertas a 5 días y notificaciones locales móviles, permite personalizar categorías y ofrece cliente Desktop Windows en Electron con backups .db/.sql y suscripción mensual automatizada con Mercado Pago.",
        images: [
          {
            label: "Categorías y Ajustes",
            src: "/images/auro/gestion de categorias.png",
          },
        ],
      },
    ],
    architectureSubtitle:
      "Plataforma SaaS pensada para funcionar aunque te quedes sin internet y sincronizar web, celular y computadora contra un único núcleo en PostgreSQL 17 y Docker.",
    architecture: [
      {
        tag: "Frontend & Desktop",
        title: "SPA Web (React 19) y App de Escritorio Electron",
        description:
          "La web se sirve desde Nginx con proxy inverso hacia la API, mientras el cliente Windows en Electron 34 opera con SQLite local, ventana aislada por contextBridge, enlaces propios (miscuentas://) y exportación de copias de seguridad .db y .sql.",
      },
      {
        tag: "App Móvil",
        title: "Expo Offline-First y Extensiones Nativas SwiftUI / Android",
        description:
          "Funciona 100% sin conexión sobre SQLite local con motor de sincronización en cola (sync_queue), desbloqueo biométrico y Config Plugins a medida que generan widgets nativos de iOS 18 (WidgetKit/AppIntents) y accesos rápidos en Android.",
      },
      {
        tag: "Motor Central",
        title: "API Asíncrona FastAPI y PostgreSQL 17",
        description:
          "32 endpoints sobre SQLAlchemy 2.0 y asyncpg que coordinan Google OAuth2, sincronización bidireccional, alertas de vencimientos, operaciones contables con bloqueo transaccional y suscripciones recurrentes en Mercado Pago.",
      },
      {
        tag: "Despliegue",
        title: "Docker Compose en Coolify detrás de Cloudflare Tunnel",
        description:
          "Tres contenedores coordinados (Nginx, API sin privilegios root y PostgreSQL 17 con chequeos de salud y volumen persistente) alojados en servidor propio Linux con Coolify, más distribución móvil vía EAS Build y actualizaciones OTA.",
      },
    ],
    securityProtections: [
      {
        badge: "Privacidad",
        prevents: "Accesos ajenos a tus finanzas si alguien agarra tu celular o PC",
        description:
          "Iniciás sesión validando tu cuenta de Google directamente en el servidor, la app móvil exige Face ID, huella o PIN con credenciales en el llavero seguro y la versión de PC suma bloqueo local con contraseña cifrada.",
        mechanism: "Google OAuth2 · Biometría · SecureStore",
      },
      {
        badge: "Integridad",
        prevents: "Traspasos duplicados o saldos negativos en tus ahorros",
        description:
          "Si tocás dos veces el botón o falla internet justo al mover plata a tus ahorros, cada operación lleva un código único (idempotencia) y bloqueo en base de datos para que jamás se transfiera dos veces.",
        mechanism: "Idempotencia UUID · Bloqueo FOR UPDATE",
      },
      {
        badge: "Sin señal",
        prevents: "Perder gastos cargados cuando no tenés internet (Offline-First)",
        description:
          "Offline-first significa que primero se guarda en tu dispositivo y después se sube solo a la nube cuando vuelve la señal, sin perder un solo movimiento y con copias de seguridad descargables en PC.",
        mechanism: "SQLite Local · Cola de sincronización",
      },
      {
        badge: "Pagos",
        prevents: "Activaciones falsas o cobros fantasmas en las suscripciones Premium",
        description:
          "Cuando Mercado Pago avisa que entró un cobro (webhook), el servidor nunca confía ciegamente en el mensaje: consulta directo la API oficial de Mercado Pago antes de activar o dar de baja el plan.",
        mechanism: "Webhooks verificados · Mercado Pago API",
      },
      {
        badge: "Escritorio",
        prevents: "Robo de claves secretas o acceso al sistema desde la app Windows",
        description:
          "El programa de escritorio corre aislado de Windows y abre el inicio de sesión de Google en tu navegador oficial usando un canal temporal local, sin guardar nunca claves secretas dentro del instalador.",
        mechanism: "IPC aislado · OAuth2 local efímero",
      },
      {
        badge: "Historial",
        prevents: "Ataques al servidor o romper el balance de meses ya cerrados",
        description:
          "El servidor corre sin permisos de administrador oculto detrás de Cloudflare Tunnel en Coolify; además, si borrás un movimiento de un mes ya cerrado, genera un ajuste compensatorio automático sin alterar el cierre anterior.",
        mechanism: "Cloudflare Tunnel · Non-root · Contra-asientos",
      },
    ],
    highlights: [
      {
        title: "Widgets nativos propios para iPhone (iOS 18) y Android sin salir de la pantalla",
        description:
          "Un complemento a medida de más de 1.000 líneas compila 3 widgets de pantalla de inicio (saldos, gráfico y acceso rápido) más 2 botones nativos en el Centro de Control de iOS 18, leyendo directamente los datos guardados en el teléfono.",
      },
      {
        title: "Protección contra duplicados y ajustes automáticos en meses cerrados",
        description:
          "Cada movimiento de ahorro usa un código único para evitar que un doble toque o una reconexión duplique plata. Y si eliminás un gasto de un mes ya cerrado, el sistema crea un contra-asiento en el mes actual para mantener exacto el historial.",
      },
      {
        title: "Sincronización automática entre dispositivos e inicio con Google seguro en PC",
        description:
          "La app móvil reconcilia automáticamente los datos creados sin internet contra la nube (respetando también borrados hechos en otro equipo), y la app de Windows completa Google OAuth2 desde el navegador oficial sin exponer secretos.",
      },
    ],
  },
  {
    slug: "nox",
    title: "NOX App",
    subtitle: "Sistema de Punto de Venta (POS), Inventario y Gestión Comercial en Red Local",
    category: "Desktop",
    client: "Proyecto Propio (Software Comercial Local)",
    featured: true,
    badge: "Windows · POS & Stock sin Internet",
    summary:
      "Programa instalable para comercios que reúne caja rápida con escáner, impresión automática de tickets térmicos de 70 mm, stock sincronizado en vivo entre cajas de la red local y reportes de ganancia real.",
    heroDescription:
      "NOX App resuelve el día a día de comercios que necesitan vender rápido sin depender de internet, manteniendo varias cajas sincronizadas dentro de la propia red interna del local (LAN). Se instala como un programa nativo de Windows conectado a un servidor local que arranca solo con la PC (servicio Windows) y guarda todo en MySQL 8. Reúne 11 módulos —desde punto de venta (POS) con descuentos, tickets térmicos instantáneos y devoluciones hasta editor masivo de precios y reportes de rentabilidad real— con permisos por rol y licencias.",
    logo: "/images/nox/Logo.webp",
    coverImage: "/images/nox/nox-imagen3.webp",
    stack: [
      "Electron",
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Vite",
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "MySQL",
      "WebSockets",
      "JWT",
    ],
    stackUsage: {
      Electron:
        "Empaqueta la aplicación como instalador Windows NSIS, gestiona instancia única, guarda la configuración local en userData y expone por IPC seguro (contextBridge) la detección de impresoras, pruebas /health e impresión térmica silenciosa de 70 mm.",
      React:
        "Construye las 11 pantallas operativas y administrativas con React Router, carrito POS reactivo, modales de búsqueda rápida y plantillas imprimibles dedicadas.",
      JavaScript:
        "Lenguaje base del frontend React, hooks personalizados de impresión térmica (usePrintTicket) y proceso principal/preload de Electron.",
      "Tailwind CSS":
        "Estiliza toda la aplicación con interfaz clara para mostrador, utilidades de control de impresión (print:hidden) y formatos limpios para reportes A4 y tickets.",
      Vite:
        "Compila y empaqueta el frontend con recarga rápida integrada al desarrollo paralelo con Electron y salida optimizada para electron-builder.",
      Python:
        "Impulsa el backend de negocio, el servidor ASGI, scripts de migración/backfill de base de datos y la importación masiva de planillas Excel con OpenPyXL.",
      FastAPI:
        "Expone 9 routers REST y WebSocket con validación Pydantic, inyección de dependencias para sesiones de BD y JWT, carga de fotos de productos y tareas en segundo plano.",
      SQLAlchemy:
        "Modela las 9 tablas relacionales en MySQL, gestiona transacciones atómicas en ventas y devoluciones con rollback ante falta de stock y resguarda el costo histórico de cada ítem vendido.",
      MySQL:
        "Base de datos relacional on-premise (MySQL 8) que centraliza inventario, ventas, detalles con costo histórico, devoluciones, gastos, clientes y usuarios en el servidor local del comercio.",
      WebSockets:
        "Sincroniza en tiempo real múltiples terminales conectadas a la misma LAN mediante dos canales autenticados con JWT (/ws/ventas y /ws/stock) para reflejar ventas y stock al instante.",
      JWT:
        "Protege los endpoints REST (PyJWT HS256) y las conexiones WebSocket, complementado con hashing bcrypt vía passlib y control de acceso por roles (Administrador / Vendedor).",
    },
    links: [],
    kpis: [
      {
        value: "11",
        label: "Módulos Integrados",
        detail:
          "Unifica POS, panel diario, inventario, ventas, devoluciones, gastos, clientes, categorías, reportes, usuarios y configuración de hardware.",
      },
      {
        value: "70 mm",
        label: "Impresión Silenciosa",
        detail:
          "Emite tickets térmicos directos a la ticketera vía Electron IPC sin abrir diálogos de Windows, con fallback automático a impresión estándar.",
      },
      {
        value: "2 Canales",
        label: "Tiempo Real LAN",
        detail:
          "WebSockets autenticados (/ws/ventas y /ws/stock) mantienen sincronizadas ventas y existencias al instante entre distintas cajas de la red local.",
      },
      {
        value: "100% LAN",
        label: "Sin Depender de Internet",
        detail:
          "Instalado en la red interna del comercio (on-premise) con servidor automático de Windows y MySQL 8 local para vender aunque se caiga internet.",
      },
    ],
    features: [
      {
        title: "1. Punto de Venta (POS) e Impresión Térmica",
        description:
          "Pantalla diseñada para vender rápido con lector de códigos de barras o teclado: admite sintaxis cantidad*código (incluso decimales), doble confirmación con Enter y aviso inmediato de stock bajo. Permite descuentos por ítem o globales, selección de cliente, medio de pago (Efectivo / Transferencia) e impresión silenciosa de ticket térmico de 70 mm con logo del comercio.",
        images: [
          { label: "POS y Alerta Stock", src: "/images/nox/nox-imagen3.webp" },
          { label: "Caja / Escáner", src: "/images/nox/nox-imagen2.webp" },
        ],
      },
      {
        title: "2. Panel de Control Diario y Alertas de Stock",
        description:
          "Consolida la jornada en curso: cantidad de ventas, ingreso neto desglosado en efectivo (descontando devoluciones) y transferencias, gastos diarios, margen promedio y ganancia estimada. Incluye panel de productos por debajo de su umbral individual de stock bajo con listado imprimible para reposición y control de ventas pagadas vs. pendientes.",
        images: [
          { label: "Panel de Control", src: "/images/nox/nox-imagen4.webp" },
        ],
      },
      {
        title: "3. Gestión de Inventario y Editor Masivo de Precios",
        description:
          "Catálogo visual con imágenes, búsqueda por nombre o código, filtros multicategoría y stock en vivo vía WebSocket. Incorpora un Editor Masivo con recálculo bidireccional automático entre costo, porcentaje de margen y precio de venta, historial Deshacer/Rehacer (Undo/Redo), guardado diferencial e importación masiva desde Excel.",
        images: [
          { label: "Catálogo de Stock", src: "/images/nox/nox-imagen5.webp" },
          { label: "Edición de Producto", src: "/images/nox/nox-imagen6.webp" },
        ],
      },
      {
        title: "4. Ventas, Devoluciones Trazables y Control de Gastos",
        description:
          "Historial paginado de ventas en tiempo real con vista de detalle, reimpresión de ticket y cobro posterior de ventas pendientes. El módulo de devoluciones valida cuántas unidades siguen disponibles para devolver, registra el motivo y permite elegir si reponer o no el artículo al stock, junto al registro de gastos operativos.",
        images: [
          { label: "Historial de Ventas", src: "/images/nox/nox-imagen7.webp" },
          { label: "Detalle de Venta", src: "/images/nox/nox-imagen8.webp" },
          { label: "Devoluciones", src: "/images/nox/nox-imagen9.webp" },
        ],
      },
      {
        title: "5. Reportes Financieros y Rentabilidad Real (Solo Admin)",
        description:
          "Genera balances por rango de fechas cruzando ventas, devoluciones, gastos y el costo histórico congelado en cada línea vendida. Calcula Ingresos Netos, Saldo real en Caja, Costo de Mercadería Vendida, Ganancia Exacta y rankings de productos más vendidos y de baja rotación, listos para imprimir en formato A4.",
        images: [
          { label: "Resumen Financiero", src: "/images/nox/nox-imagen10.webp" },
        ],
      },
      {
        title: "6. Configuración Desktop, Hardware y Control de Acceso",
        description:
          "Asistente de arranque y panel administrativo para enlazar cada caja con la IP del servidor LAN mediante prueba /health, seleccionar y probar la impresora térmica nativa de Windows y personalizar nombre y logo del comercio. Completa con gestión de usuarios por rol (Administrador / Vendedor) y validación/renovación automática de licencia.",
        images: [
          { label: "Configuración LAN y Ticketera", src: "/images/nox/nox-imagen11.webp" },
          { label: "Acceso por Usuario", src: "/images/nox/nox-imagen1.webp" },
        ],
      },
    ],
    architectureSubtitle:
      "Arquitectura cliente-servidor en red local (LAN) pensada para comercios: app instalable de escritorio conectada en tiempo real a un servicio Windows FastAPI con MySQL 8.",
    architecture: [
      {
        tag: "App Escritorio",
        title: "Cliente Electron + React con Puente de Hardware",
        description:
          "Instalador Windows NSIS con instancia única y configuración local en userData. Mediante un puente IPC aislado (contextIsolation) detecta impresoras del sistema, prueba conectividad LAN sin bloqueos CORS e imprime tickets térmicos de 70 mm sin abrir ventanas emergentes.",
      },
      {
        tag: "Motor Central",
        title: "API REST y WebSockets FastAPI como Servicio Windows",
        description:
          "Corre en segundo plano como servicio persistente de Windows mediante NSSM. Organiza 9 módulos en capas (routers, validadores Pydantic y servicios) y difunde eventos de nuevas ventas y stock en vivo al resto de las cajas con BackgroundTasks.",
      },
      {
        tag: "Base de Datos",
        title: "MySQL 8 Local y Transacciones Atómicas SQLAlchemy",
        description:
          "Esquema relacional de 9 tablas en la red del comercio con transacciones atómicas para descontar o reponer mercadería y registro del costo histórico unitario en cada venta para calcular ganancias reales sin alteraciones.",
      },
      {
        tag: "Control Comercial",
        title: "Roles, Licenciamiento y Carga Masiva Excel",
        description:
          "Distingue permisos entre Administrador y Vendedor, integra verificación y renovación automática de licencia al iniciar el programa y soporta actualización masiva de precios desde Excel con OpenPyXL.",
      },
    ],
    securityProtections: [
      {
        badge: "Permisos",
        prevents: "Que un vendedor vea ganancias reales o toque ajustes críticos",
        description:
          "El sistema separa los permisos desde el servidor: los vendedores operan caja y consultas habilitadas, mientras reportes de rentabilidad, altas de usuarios, costos y configuración de hardware quedan exclusivos para administradores.",
        mechanism: "Roles Admin / Vendedor · JWT HS256",
      },
      {
        badge: "Stock exacto",
        prevents: "Descuadres de stock al vender desde varias cajas a la vez",
        description:
          "Cada venta y devolución funciona como operación todo-o-nada (transacción atómica): si dos cajas intentan vender la última unidad juntas o devolver de más, el sistema la cancela limpia sin descuadrar el inventario.",
        mechanism: "Transacciones atómicas · Rollback SQLAlchemy",
      },
      {
        badge: "Seguridad",
        prevents: "Robo de contraseñas o escuchas indebidas dentro de la red local",
        description:
          "Las contraseñas jamás se guardan legibles sino cifradas (bcrypt), y tanto las consultas como la sincronización en vivo entre cajas (WebSockets) exigen una sesión firmada válida.",
        mechanism: "Bcrypt · Auth REST y WebSockets",
      },
      {
        badge: "Sin internet",
        prevents: "Frenar las ventas del local cuando se corta internet",
        description:
          "Al funcionar 100% en la red interna del local (LAN / on-premise) con MySQL 8 y un servidor que arranca solo con Windows, las cajas siguen cobrando, descontando stock e imprimiendo tickets aunque se caiga internet.",
        mechanism: "100% On-Premise LAN · Servicio Windows",
      },
      {
        badge: "Rentabilidad",
        prevents: "Que una suba de precios futura arruine tus reportes pasados",
        description:
          "Cada producto vendido congela en la base el costo que tenía ese día. Si la semana que viene aumenta el proveedor, tus balances de meses anteriores siguen mostrando la ganancia exacta que obtuviste.",
        mechanism: "Costo histórico congelado · Auditoría",
      },
      {
        badge: "Estabilidad",
        prevents: "Accesos riesgosos a Windows, ventanas duplicadas o uso sin licencia",
        description:
          "La app aísla su interfaz del sistema operativo, impide abrir dos copias en la misma PC (evitando conflictos con la ticketera) y verifica o renueva la licencia del comercio al iniciar.",
        mechanism: "IPC aislado · Instancia única · Licencia",
      },
    ],
    highlights: [
      {
        title: "Impresión directa de tickets de 70 mm sin ventanas molestas",
        description:
          "El programa detecta las ticketeras instaladas en Windows, arma el ticket con el logo del negocio en segundo plano y lo imprime directo sin abrir cuadros de confirmación en cada venta (y si no hay ticketera, ofrece impresión común automáticamente).",
      },
      {
        title: "Costo histórico congelado por venta y devoluciones exactas",
        description:
          "Cada venta guarda el costo que tenía cada producto en ese momento para calcular ganancias netas reales; además, devoluciones controla cuántas unidades quedan por devolver, respeta descuentos previos y deja elegir si volver la mercadería al stock.",
      },
      {
        title: "Cajas sincronizadas en vivo por red local y Editor Masivo con Deshacer/Rehacer",
        description:
          "Apenas se confirma una venta, el resto de las computadoras del local actualizan su stock al instante por WebSocket. El Editor Masivo recalcula costo, margen y precio de venta en simultáneo, permite Deshacer/Rehacer y guarda solo los cambios.",
      },
    ],
  },
  {
    slug: "app-precios",
    title: "Precios Don Emilio",
    subtitle: "Aplicación de Escritorio para Gestión de Precios y Cartelería Retail",
    category: "Desktop",
    client: "Grupo Don Emilio",
    companyId: "donemilio",
    featured: false,
    badge: "Producción · Windows · Auto-Update",
    summary:
      "Programa de escritorio en Windows que centraliza el control diario de precios, detecta errores de carga sospechosos y ofrece un editor visual en tamaño real para diseñar e imprimir carteles A4/A5 sin descuadres.",
    heroDescription:
      "Aplicación de escritorio desarrollada para el salón de ventas de Grupo Don Emilio. Conecta en vivo con el sistema central para auditar cambios diarios de precios, controlar qué ofertas empiezan o vencen hoy y diseñar cartelería en formatos A4, A5, Destacado y grillas 2x3 mediante un editor visual arrastrable (WYSIWYG: lo que ves en pantalla sale exacto en el papel). Imprime directo sin abrir ventanas de diálogo, bloquea la PC a los 2 minutos de inactividad y se actualiza sola en segundo plano (OTA).",
    logo: "/images/precios/precios-icono.webp",
    coverImage: "/images/precios/editor-a4.jpg",
    stack: [
      "Electron",
      "React",
      "JavaScript",
      "Vite",
      "React Router",
      "Bootstrap",
      "React Draggable",
      "PDF-to-Printer",
      "Electron Updater",
      "SweetAlert2",
    ],
    stackUsage: {
      Electron:
        "Empaqueta la aplicación de escritorio para Windows con instancia única, persistencia de ventana (electron-window-state), puente IPC seguro vía contextBridge y ventanas ocultas para renderizar carteles en PDF A4 a escala real 1:1.",
      React:
        "Construye toda la interfaz interactiva en React 18: pantallas de cambios de precios y ofertas, editores visuales de cartelería en tiempo real, contexto de autenticación con bloqueo por inactividad y tema claro/oscuro.",
      JavaScript:
        "Lenguaje principal en los procesos Main, Preload y Renderer; implementa el motor de reglas comerciales (pricing.js), parsers multi-formato de fechas, heurísticas de anomalías y plantillas HTML imprimibles.",
      Vite:
        "Compila y empaqueta de forma rápida los procesos main, preload y renderer mediante electron-vite, junto a un build web con mocks de IPC para pruebas en navegador.",
      "React Router":
        "Gestiona la navegación SPA con HashRouter, rutas protegidas, paso de artículos entre listados y diseñadores de carteles, y atajos globales de teclado (Esc, F1–F4).",
      Bootstrap:
        "Estructura las tablas de alta densidad, formularios de búsqueda, grillas y controles en Cambio de Precios, Ofertas Activas y carga manual de etiquetas.",
      "React Draggable":
        "Junto con React Rnd habilita el editor WYSIWYG directo sobre el cartel: arrastre libre con ajuste magnético al centro para marca, descripción, precios y códigos de barras, más redimensionamiento de imágenes extra.",
      "PDF-to-Printer":
        "Ejecuta la impresión física silenciosa en Windows desde el proceso Main, listando impresoras reales (filtrando virtuales) y despachando PDFs A4 directo al spooler sin diálogos.",
      "Electron Updater":
        "Gestiona instaladores NSIS (electron-builder) y actualizaciones automáticas OTA desde GitHub Releases privado, con chequeo cada 5 minutos e instalación aprovechando ventanas de inactividad.",
      SweetAlert2:
        "Provee los modales interactivos para desbloquear la edición manual de precios con clave supervisora, confirmar actualizaciones descargadas y consultar datos técnicos de la versión.",
    },
    links: [],
    kpis: [
      {
        value: "4 Formatos",
        label: "Diseñadores de Cartelería",
        detail:
          "Editores visuales en tamaño real para Oferta A4, Oferta A5, Media Destacado y grilla 2x3 (6 por hoja), más grilla de 18 etiquetas.",
      },
      {
        value: "1:1 A4",
        label: "Impresión Exacta Sin Descuadres",
        detail:
          "Bloquea el tamaño real de la hoja A4 y manda directo a la impresora física sin que el zoom de Windows corra los textos ni corte bordes.",
      },
      {
        value: "40+",
        label: "Versiones en Producción",
        detail:
          "Más de 40 actualizaciones desplegadas (v5.9.2) en los puestos de venta mediante auto-actualización en segundo plano (OTA).",
      },
      {
        value: "2 min",
        label: "Seguridad de Terminal",
        detail:
          "Bloqueo automático de pantalla por inactividad que preserva la vista actual y protege la edición manual de precios bajo clave.",
      },
    ],
    features: [
      {
        title: "1. Monitoreo de Cambio de Precios y Alertas Heurísticas",
        description:
          "Consulta diaria de variaciones contra la API corporativa con filtros acumulativos por proveedor, marca y descripción, ordenamiento multicriterio y persistencia de sesión. Un motor heurístico marca automáticamente oportunidades de cartelería (Gangas con bajas ≥ 15%) y posibles errores de carga (subas ≥ 50% o bajas ≥ 20% en 30 días), con exportación a Excel, impresión compacta y salto en un clic al diseñador.",
        images: [
          { label: "Cambios de Precios", src: "/images/precios/cambio-de-precios.jpg" },
        ],
      },
      {
        title: "2. Gestión de Ofertas Activas y Vigencias",
        description:
          "Panel segmentado en tres pestañas operativas (Nuevas, Vigentes y Expiran Hoy) con contadores automáticos para coordinar el recambio diario de cartelería en salón. Permite filtrado múltiple, agrupamiento persistente, descarga en Excel, impresión directa A4 y envío directo del código de barras al generador.",
        images: [
          { label: "Nuevas", src: "/images/precios/ofertas-nuevas.jpg" },
          { label: "Vigentes", src: "/images/precios/ofertas-vigentes.jpg" },
          { label: "Expiran Hoy", src: "/images/precios/ofertas-expiran-hoy.jpg" },
        ],
      },
      {
        title: "3. Buscador Rápido y Motor de Reglas Comerciales",
        description:
          "Búsqueda optimizada para escáner de códigos de barras o código interno que interpreta automáticamente la acción comercial del sistema (Default, Oferta, Promo con multiplicadores tipo 'Lleve 3 Pague 2', Puntos de Quiebre por volumen y Caja Cerrada con precio por bulto y unitario) antes de abrir el editor.",
        images: [
          { label: "Consulta", src: "/images/precios/generar-consulta.jpg" },
          { label: "Oferta", src: "/images/precios/generar-oferta.jpg" },
          { label: "Caja Cerrada", src: "/images/precios/generar-caja-cerrada.jpg" },
          { label: "Punto de Quiebre", src: "/images/precios/generar-punto-quiebre.jpg" },
        ],
      },
      {
        title: "4. Estudio WYSIWYG de Cartelería (A4, A5, Destacado y 2x3)",
        description:
          "Suite de diseñadores en tiempo real para arrastrar cada bloque con guías magnéticas de centrado, redimensionar imágenes extra, ajustar fuentes con rueda del mouse o gestos pinch-to-zoom y editar precios bajo clave supervisora. Soporta inversión de precios (Unitario Grande / Pack Pequeño), etiquetas de Nuevo Lanzamiento y selector de 6 slots activos por hoja en formato 2x3.",
        images: [
          { label: "Editor de Cartel A4", src: "/images/precios/editor-a4.jpg" },
        ],
      },
      {
        title: "5. Seguridad de Terminal, Impresoras y Auto-Update OTA",
        description:
          "Control de acceso autenticado con pantalla de bloqueo automática tras 2 minutos de inactividad que conserva el contexto de trabajo. Incluye selector de impresora física real (filtrando PDF/XPS/Fax), cambio rápido de tema Claro/Oscuro (F4), atajos de teclado y actualizaciones automáticas OTA desde GitHub Releases.",
        isMobile: true,
        images: [
          { label: "Impresoras y OTA", src: "/images/precios/config-ota.png" },
        ],
      },
    ],
    architectureSubtitle:
      "Aplicación de escritorio multiproceso en Electron y React integrada a la API corporativa, con pipeline determinístico de impresión A4 1:1 y actualizaciones automáticas OTA.",
    architecture: [
      {
        tag: "App Escritorio",
        title: "Proceso Principal Electron e IPC Seguro",
        description:
          "Controla instancia única, recuerda tamaño y posición de ventana (electron-window-state), levanta ventanas ocultas de renderizado A4 y expone una interfaz mínima y aislada hacia React mediante contextBridge.",
      },
      {
        tag: "Frontend",
        title: "SPA React 18 y Estudio WYSIWYG",
        description:
          "Interfaz modular sobre HashRouter con hooks compartidos (useOfertaTemplate), motor de reglas comerciales (pricing.js), arrastre/redimensionado directo (react-draggable / react-rnd), modo claro/oscuro y atajos globales.",
      },
      {
        tag: "Impresión",
        title: "Pipeline Determinístico HTML → PDF → Spooler",
        description:
          "Inyecta tipografías e imágenes locales en Base64, fuerza viewport fijo A4 a 794×1123 px sin márgenes mediante printToPDF y envía el archivo directo a la impresora física seleccionada con pdf-to-printer.",
      },
      {
        tag: "Despliegue",
        title: "Red Resiliente y Auto-Update OTA",
        description:
          "Cliente HTTP useFetch con autenticación Bearer/Cookie, cancelación con AbortController y reintentos ante errores 502/503/504; empaquetado NSIS con electron-builder y actualizaciones en segundo plano vía electron-updater.",
      },
    ],
    securityProtections: [
      {
        badge: "Control",
        prevents: "Cambios manuales no autorizados en precios de cartelería",
        description:
          "Los importes se leen directamente del sistema central; si excepcionalmente hace falta modificar un precio a mano en un cartel, la app exige clave de supervisor antes de destrabar el campo.",
        mechanism: "Clave supervisora · SweetAlert2",
      },
      {
        badge: "Privacidad",
        prevents: "Que otra persona use la terminal si el operador se aleja",
        description:
          "Al cumplirse 2 minutos sin actividad en el puesto, la pantalla se bloquea automáticamente y solicita clave nuevamente, preservando intacta la vista o el cartel en edición.",
        mechanism: "Bloqueo automático 2 min · Sesión protegida",
      },
      {
        badge: "Auditoría",
        prevents: "Imprimir carteles con errores graves de carga de precios",
        description:
          "Reglas automáticas revisan cada variación diaria y marcan visualmente subas sospechosas (≥ 50%), bajas bruscas (≥ 20%) o gangas destacadas para verificar antes de llevar carteles a góndola.",
        mechanism: "Alertas inteligentes · pricing.js",
      },
      {
        badge: "Precisión",
        prevents: "Carteles descuadrados o enviados por error a impresoras virtuales",
        description:
          "Fuerza una escala A4 milimétrica 1:1 inmune al zoom de Windows y oculta impresoras virtuales (PDF, XPS, Fax) para que cada cartel salga directo por la impresora física correcta.",
        mechanism: "Escala fija 794×1123 px · Filtro impresoras",
      },
      {
        badge: "Continuidad",
        prevents: "Interrupciones en hora pico por micro-cortes o actualizaciones",
        description:
          "Reintenta consultas automáticamente ante caídas breves de red, pre-calienta la conexión al desbloquear e instala actualizaciones en segundo plano (OTA) aprovechando pausas de inactividad.",
        mechanism: "Reintentos automáticos · OTA en inactividad",
      },
      {
        badge: "Escritorio",
        prevents: "Accesos inseguros a Windows o duplicación de ventanas",
        description:
          "Aísla por completo la interfaz del sistema operativo con permisos acotados solo a impresión y actualizaciones, y garantiza una sola ventana abierta por puesto de trabajo.",
        mechanism: "IPC aislado · Instancia única",
      },
    ],
    highlights: [
      {
        title: "Impresión milimétrica 1:1 inmune al zoom de Windows",
        description:
          "Cada impresión fija exactamente el tamaño real de una hoja A4 (794×1123 px), incrusta las tipografías e imágenes dentro del documento y lo envía directo a la impresora física sin cuadros de diálogo, logrando que el papel salga idéntico a la pantalla en cualquier PC.",
      },
      {
        title: "Motor propio de reglas comerciales y detector de precios sospechosos",
        description:
          "Reconoce automáticamente promociones tipo 'Lleve 3 Pague 2', calcula precios por volumen y Caja Cerrada, permite invertir qué precio se ve más grande (unitario o pack) y alerta sobre gangas (≤ -15%) o posibles errores de carga.",
      },
      {
        title: "Actualizaciones silenciosas y ergonomía pensada para el piso de venta",
        description:
          "Se recupera sola ante micro-cortes de red, instala nuevas versiones automáticamente durante pausas de 2 minutos sin interrumpir al operador y agiliza el trabajo diario con pistola lectora, atajos F1–F4 y zoom táctil.",
      },
    ],
  },
  {
    slug: "app-lectores",
    title: "AppLectores",
    subtitle: "Plataforma Kiosco de Consulta de Precios, Cartelería Digital y Monitoreo en Tiempo Real",
    category: "Desktop",
    client: "Grupo Don Emilio · Operación Multisucursal",
    companyId: "donemilio",
    featured: false,
    badge: "Electron · FastAPI · WebSockets",
    summary:
      "Sistema integral para verificadores de precios y pantallas publicitarias en el salón de ventas, con gestión remota de videos sin cortes y monitoreo en vivo de cada escaneo y terminal.",
    heroDescription:
      "Los supermercados multisucursal necesitan verificadores de precios estables las 24 horas que muestren publicidad cuando nadie escanea y avisen al instante si una pantalla falla. AppLectores une una app kiosco en pantalla completa conectada a lectores de códigos de barras USB con un servidor central que administra toda la flota de pantallas, envía videos publicitarios de forma fluida (por tramos y precargados en memoria) y muestra cada escaneo en vivo en un panel web.",
    logo: "/images/lectores/lectores-icono.webp",
    coverImage: "/images/lectores/lectores-imagen4.webp",
    stack: [
      "React",
      "Electron",
      "Vite",
      "JavaScript",
      "Python",
      "FastAPI",
      "WebSockets",
      "MySQL",
      "Docker",
      "GitHub Actions",
    ],
    stackUsage: {
      React:
        "Construye las dos interfaces SPA (v19): el cliente kiosco a pantalla completa con tarjetas dinámicas de tarifas y el panel web AdminLectores para monitoreo en vivo y playlists.",
      Electron:
        "Empaqueta el cliente kiosco como instalador Windows 32-bit (ia32 NSIS) con pantalla completa, prioridad screen-saver, watchdog de foco cada 3 s, persistencia de servidor vía IPC y fallback local.",
      Vite:
        "Compila de forma independiente AdminLectores (/admin/) y AppLectores (/), inyectando la versión del build (__APP_VERSION__) en tiempo de compilación.",
      JavaScript:
        "Lenguaje principal de ambos frontends, hooks personalizados de captura de escáner HID (useScanner) y WebSockets (useWebSocket), más el proceso principal Electron.",
      Python:
        "Runtime 3.11 del servidor central encargado de la lógica de negocio, tareas concurrentes con offloading a hilos (asyncio.to_thread) y compatibilidad Linux/Windows.",
      FastAPI:
        "Expone la API REST de dispositivos, multimedia e historial, implementa streaming de video HTTP 206 (Byte-Range en chunks de 1 MB) y sirve ambas SPAs compiladas desde un único puerto.",
      WebSockets:
        "Mantiene canales bidireccionales persistentes (/ws/device y /ws/admin) para heartbeats cada 5 s, transmisión en vivo de escaneos y sincronización remota de playlists.",
      MySQL:
        "Base de datos MySQL 8.0 operada con SQLAlchemy ORM y PyMySQL para persistir dispositivos, videos, relaciones muchos-a-muchos (device_media) e historial auditable de lecturas (scan_logs).",
      Docker:
        "Dockerfile multi-stage de 3 etapas (2 builders Node 20 + runtime python:3.11-slim) y Docker Compose con volúmenes persistentes para videos y base de datos.",
      "GitHub Actions":
        "Pipeline CI/CD que compila y publica automáticamente imágenes Docker etiquetadas por rama, SHA y versión semántica (v*) en GitHub Container Registry (ghcr.io).",
    },
    links: [],
    kpis: [
      {
        value: "5 modos",
        label: "Tarjetas de Precio",
        detail:
          "Renderizado automático según regla comercial (Normal, Promo, Oferta Especial, escala mayorista PQUIEBRE y Caja Cerrada) con tiempos adaptativos de 3 s a 6 s.",
      },
      {
        value: "24/7",
        label: "Auto-Recuperación Kiosco",
        detail:
          "Supervisores automáticos (watchdogs) devuelven el foco en 3 s, destraban videos congelados en 15 s, reconectan la red y limpian memoria solos.",
      },
      {
        value: "2 SPAs + .exe",
        label: "Despliegue Híbrido",
        detail:
          "Un solo contenedor Docker sirve el panel Admin, el Lector Web y la API, junto a un instalador liviano Windows 32-bit para terminales.",
      },
      {
        value: "Sin cortes",
        label: "Streaming + Memoria Local",
        detail:
          "Entrega videos por tramos (HTTP 206 en bloques de 1 MB) y los precarga en memoria de cada visor para reproducir campañas sin tirones.",
      },
    ],
    features: [
      {
        title: "1. Terminal Kiosco de Consulta de Precios",
        description:
          "Captura instantánea de códigos desde escáneres USB/HID con buffer de 200 ms y normalización EAN-12 a EAN-13. Consulta en vivo la API comercial detectando automáticamente la sucursal del visor, renueva el Bearer token de forma transparente (cada 7 h o ante 401/403) y presenta tarjetas glassmorphism adaptadas a 5 reglas comerciales.",
        images: [
          { label: "Precio / Oferta", src: "/images/lectores/lectores-imagen2.webp" },
        ],
      },
      {
        title: "2. Cartelería Digital con Streaming HTTP 206 y Caché Local",
        description:
          "Entre escaneos, cada terminal o televisor reproduce en bucle los videos promocionales asignados a su perfil. El servidor entrega MP4/WebM por rangos de bytes (chunks de 1 MB) y el visor los precarga como Blob URL en memoria, con un watchdog que remonta el reproductor si detecta congelamiento por más de 15 segundos.",
        images: [
          { label: "Cartelería Activa", src: "/images/lectores/kiosk-signage.jpg" },
        ],
      },
      {
        title: "3. Dashboard de Escaneos en Vivo",
        description:
          "Panel de monitoreo en tiempo real conectado por WebSocket (/ws/admin) con reconexión automática cada 3 s e historial inicial desde MySQL. Muestra cada lectura al instante con hora local, lector, código, producto, precio, badges de oferta/mayorista, alertas de error y buscador instantáneo.",
        images: [
          { label: "Dashboard en Vivo", src: "/images/lectores/lectores-imagen4.webp" },
        ],
      },
      {
        title: "4. Gestión de Flota de Visores y Sincronización Remota",
        description:
          "Módulo para administrar terminales y televisores con estado ONLINE/OFFLINE e IP actualizados cada 5 s, alta y baja de equipos, asignación individual de playlists con vista previa acelerada (2x en hover) y comando global 'Sincronizar Todos' por broadcast WebSocket.",
        images: [
          { label: "Flota de Visores", src: "/images/lectores/lectores-imagen1.webp" },
        ],
      },
      {
        title: "5. Biblioteca Multimedia y Segmentación de Campañas",
        description:
          "Subida de videos MP4/WebM con autoasignación opcional a toda la flota, activación o pausa en un clic, vista previa acelerada y matriz muchos-a-muchos (device_media) para definir con precisión en qué pantallas o sucursales se proyecta cada campaña.",
        images: [
          { label: "Biblioteca Videos", src: "/images/lectores/lectores-imagen3.webp" },
        ],
      },
      {
        title: "6. Cliente Desktop Electron, Auto-Configuración y Menú Técnico",
        description:
          "Wrapper Windows ia32 pensado para terminales sin teclado ni mouse: incluye auto-conexión con reintentos, teclado numérico táctil para configurar IP/puerto vía IPC, selector de identidad que bloquea visores ya 'En uso' y menú técnico oculto (10 toques o atajos) con modo de pruebas y autocierre de seguridad a los 5 segundos.",
        images: [
          { label: "Configuración Táctil", src: "/images/lectores/kiosk-server-config.jpg" },
        ],
      },
    ],
    architectureSubtitle:
      "Arquitectura Full-Stack orientada a eventos en tiempo real que coordina terminales kiosco Electron, streaming de video HTTP 206, WebSockets bidireccionales y despliegue centralizado en Docker.",
    architecture: [
      {
        tag: "App Escritorio",
        title: "Cliente Kiosco Electron y React 19",
        description:
          "Aplicación Windows 32-bit (NSIS) que carga la interfaz directo desde el servidor con respaldo local offline, manteniendo pantalla completa, prioridad screen-saver, watchdog de foco cada 3 s y captura continua de escáneres USB/HID.",
      },
      {
        tag: "Motor Central",
        title: "API FastAPI, Streaming HTTP 206 y WebSockets",
        description:
          "Sirve desde un solo puerto las rutas de dispositivos, media e historial, entrega videos por rangos de bytes (1 MB), aloja las dos SPAs compiladas y gestiona WebSockets concurrentes con bloqueo independiente por conexión.",
      },
      {
        tag: "Base de Datos",
        title: "MySQL 8.0 con Protección de Escrituras",
        description:
          "Persiste equipos, videos, asignaciones muchos-a-muchos (device_media) y logs de escaneos con debounce de lecturas repetidas (5 s), throttling de heartbeats en RAM (60 s) y reseteo limpio de estados al arrancar.",
      },
      {
        tag: "Despliegue",
        title: "Docker Multi-Stage (3 Etapas) y CI/CD GHCR",
        description:
          "Compila ambos frontends en Node 20 y los empaqueta en python:3.11-slim junto a Docker Compose con volúmenes persistentes, publicando imágenes versionadas automáticamente en ghcr.io vía GitHub Actions.",
      },
    ],
    securityProtections: [
      {
        badge: "Kiosco",
        prevents: "Que clientes salgan a Windows o manipulen el menú técnico",
        description:
          "Cada terminal queda bloqueada a pantalla completa por encima de Windows; el menú técnico permanece oculto (requiere 10 toques o atajo) y se cierra solo a los 5 segundos si alguien lo deja abierto.",
        mechanism: "Kiosco screen-saver · Autocierre 5 s",
      },
      {
        badge: "Estabilidad",
        prevents: "Pantallas colgadas, videos congelados o pérdida de foco del escáner",
        description:
          "Supervisores automáticos (watchdogs) recuperan el foco cada 3 segundos, reinician el video si se traba más de 15 segundos y refrescan la memoria cada hora solo cuando nadie está escaneando.",
        mechanism: "Watchdogs 24/7 · Recuperación automática",
      },
      {
        badge: "Sin cortes",
        prevents: "Fallas de consulta por sesiones vencidas o micro-caídas de red",
        description:
          "El visor renueva su acceso a la API de precios cada 7 horas automáticamente, reproduce videos precargados en memoria local sin tirones y usa una copia interna si el servidor se reinicia.",
        mechanism: "Auto-refresh Token · Caché local · Fallback",
      },
      {
        badge: "Orden",
        prevents: "Duplicar identidades o pisar un lector que ya está activo",
        description:
          "Al configurar una terminal nueva, la pantalla detecta qué visores están conectados en ese momento y bloquea elegir un equipo que ya figura como 'En uso'.",
        mechanism: "Control de identidad · Estado ONLINE/OFFLINE",
      },
      {
        badge: "Rendimiento",
        prevents: "Saturar la base de datos por escaneos repetidos o tráfico masivo",
        description:
          "Descarta lecturas repetidas del mismo producto dentro de 5 segundos (debounce), agrupa señales de conexión en memoria antes de guardar y sincroniza cada pantalla sin choques.",
        mechanism: "Debounce 5 s · Throttling 60 s · Lock por socket",
      },
      {
        badge: "Mantenimiento",
        prevents: "Tener que reinstalar cada equipo del salón ante mejoras visuales",
        description:
          "Como cada terminal carga su interfaz desde el servidor central (modelo Thin-Client), basta actualizar el contenedor Docker para renovar al instante todas las pantallas sin ir PC por PC.",
        mechanism: "Thin-Client Zero-Touch · Docker CI/CD",
      },
    ],
    highlights: [
      {
        title: "Terminales que se arreglan solas las 24 horas (Watchdogs multicapa)",
        description:
          "Si una ventana de Windows tapa el lector, el foco vuelve en 3 s; si un video se congela, el reproductor se reinicia solo a los 15 s; cada 60 minutos en reposo libera memoria preventivamente y cualquier menú técnico se cierra solo a los 5 s.",
      },
      {
        title: "Sincronización masiva segura y base de datos siempre liviana",
        description:
          "Cada pantalla conectada tiene su propio turno de envío para evitar choques al actualizar todas a la vez; los avisos de 'estoy encendido' se agrupan en memoria (guardando cada 60 s) y se filtran escaneos duplicados en menos de 5 s.",
      },
      {
        title: "Actualización remota de toda la flota sin tocar ninguna computadora",
        description:
          "El instalador Windows carga la pantalla directamente desde el servidor central (usando su copia interna solo si se cae la red), así cualquier mejora visual o nueva regla de precios se aplica a todos los visores actualizando un solo contenedor.",
      },
    ],
  },
  {
    slug: "gestor-cvs",
    title: "GDE CVs",
    subtitle: "Plataforma de Reclutamiento (ATS) y Evaluación de Currículums con IA",
    category: "Enterprise",
    client: "Grupo Don Emilio",
    companyId: "donemilio",
    featured: false,
    badge: "Producción · IA Claude Haiku",
    summary:
      "Sistema integral de selección de personal (ATS) para Grupo Don Emilio con puntaje automático de currículums mediante Claude AI, buscador de candidatos en lenguaje natural, antivirus propio para PDFs y colaboración en vivo.",
    heroDescription:
      "Centraliza todo el proceso de reclutamiento de las distintas unidades de negocio de Grupo Don Emilio, reemplazando carpetas y revisión manual por un sistema de seguimiento de candidatos (ATS). Combina un portal público de postulación —con detección automática de duplicados por DNI y antivirus propio que analiza cada PDF en memoria— junto a un panel interno de RRHH potenciado por Claude AI para puntuar afinidad (0–100), resumir experiencia y buscar perfiles preguntando en español cotidiano. Corre sobre FastAPI y SQL Server con presencia colaborativa en vivo e inicio de sesión único corporativo (SSO).",
    logo: "/images/cv/cv.webp",
    coverImage: "/images/cv/dashboard-ia.png",
    stack: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Vite",
      "Python",
      "FastAPI",
      "Claude AI (Haiku)",
      "WebSockets",
      "SQL Server",
      "JWT SSO",
      "Docker",
      "GitHub Actions",
    ],
    stackUsage: {
      React:
        "Construye las dos aplicaciones web del sistema (React 19): el panel interno de RRHH con dashboard, buscador con IA y visor PDF, y el formulario público de postulación.",
      JavaScript:
        "Lenguaje base de ambos portales (React Router v7 y Context API) manejando sesión SSO, reconexión automática de WebSockets y persistencia de filtros de búsqueda.",
      "Tailwind CSS":
        "Estilizado completo con Tailwind v4 combinando un diseño oscuro translúcido para el panel de RRHH y una interfaz limpia y adaptable en el portal de candidatos.",
      Vite:
        "Compila ambas aplicaciones web (usando rolldown-vite en el panel admin) directamente hacia las carpetas /admin y /form servidas por FastAPI.",
      Python:
        "Motor del servidor (Python 3.11) encargado de la API, el antivirus heurístico de PDFs en memoria, los avisos por correo SMTP y la comunicación con Claude AI.",
      FastAPI:
        "Expone rutas públicas y administrativas, corre los análisis de IA en segundo plano sin trabar la página (BackgroundTasks), sirve ambos portales y gestiona WebSockets.",
      "Claude AI (Haiku)":
        "Se conecta directo a la API de Anthropic con formato estructurado forzado (Tool Use): lee PDFs nativos, imágenes y Word para puntuar CVs (0–100), sugerir puestos alternativos y buscar candidatos en lenguaje natural con tope semanal de gasto.",
      WebSockets:
        "Sincroniza en vivo a todo el equipo de RRHH: actualiza contadores, resultados de IA sin recargar la página y muestra qué compañeros están viendo el mismo CV en ese instante.",
      "SQL Server":
        "Base de datos empresarial en el esquema dedicado cvs que guarda postulaciones, catálogos, evaluaciones IA, registro de costos en USD y los archivos CV directamente en binario.",
      "JWT SSO":
        "Reutiliza el inicio de sesión único del portal interno corporativo mediante cookie firmada, valida permisos (admin / cvs_admin) y crea/sincroniza el usuario automáticamente al entrar.",
      Docker:
        "Empaqueta el microservicio sobre Python 3.11 + drivers Microsoft ODBC corriendo sin privilegios de administrador (non-root) y orquestado con Docker Compose.",
      "GitHub Actions":
        "Compila y publica automáticamente cada nueva versión de la imagen Docker en GitHub Container Registry (ghcr.io) con caché acelerada.",
    },
    links: [],
    kpis: [
      {
        value: "2 Portales",
        label: "Público + Panel RRHH",
        detail:
          "Formulario abierto para postulantes y consola interna de selección servidos juntos desde un único servidor FastAPI.",
      },
      {
        value: "0–100",
        label: "Puntaje IA Automático",
        detail:
          "Claude AI analiza cada currículum en segundo plano al ingresar o en lotes de hasta 20 perfiles según los requisitos del puesto.",
      },
      {
        value: "6 Estados",
        label: "Embudo con Auditoría",
        detail:
          "Seguimiento completo (Nueva → Destacada / Posible / Entrevistado → Contratado o Descartada) registrando revisor, motivo y reasignaciones.",
      },
      {
        value: "En Vivo",
        label: "Colaboración y Presupuesto",
        detail:
          "Presencia en vivo por CV, antivirus propio de PDFs en memoria y límite semanal automático de gasto IA en dólares.",
      },
    ],
    features: [
      {
        title: "1. Dashboard de Reclutamiento y Cobertura IA en Tiempo Real",
        description:
          "Tablero principal con contadores clicables para los 6 estados de selección (Nuevas, Posibles, Destacadas, Entrevistados, Contratados y Descartadas) y el progreso de análisis IA: porcentaje evaluado, nivel de exigencia activo y gasto semanal en USD. Todo se actualiza solo en vivo por WebSockets.",
        images: [
          { label: "Dashboard IA", src: "/images/cv/dashboard-ia.png" },
        ],
      },
      {
        title: "2. Asistente IA de Selección en Lenguaje Natural",
        description:
          "Buscador donde RRHH pide candidatos escribiendo normalmente (por ejemplo: 'Busco 6 cajeros para entrevistar' o 'Quiero contratar un repositor'). La IA entiende la intención —excluyendo o priorizando automáticamente a quienes ya tuvieron entrevista—, pre-ordena perfiles en SQL Server y entrega los mejores con porcentaje de afinidad y justificación.",
        images: [
          { label: "Buscador IA", src: "/images/cv/asistente-ia.jpg" },
        ],
      },
      {
        title: "3. Gestión de Postulaciones, Filtros y Configuración IA",
        description:
          "Listado con búsqueda tanto sobre datos personales como sobre lo que extrajo la IA (experiencia, habilidades y resumen), filtros por estado, empresa, puesto y recomendación IA, análisis masivo por lotes y panel para regular la exigencia (flexible, equilibrada o exigente), requisitos por puesto y tope semanal en dólares.",
        images: [
          { label: "Postulaciones", src: "/images/cv/postulaciones-lista.jpg" },
        ],
      },
      {
        title: "4. Ficha del Candidato, Reporte IA y Visor PDF con Presencia Live",
        description:
          "Reúne datos del postulante, historial de cambios de puesto, visor PDF integrado desde SQL Server y el informe completo de Claude: puntaje 0–100, resumen ejecutivo, fortalezas, alertas a validar, línea de tiempo laboral, sugerencia de puesto alternativo y preguntas recomendadas para la entrevista. Además indica en vivo si otro reclutador está viendo el mismo CV.",
        images: [
          { label: "Evaluación IA", src: "/images/cv/evaluacion-ia.jpg" },
          { label: "Experiencias y Preguntas", src: "/images/cv/experiencias-preguntas.png" },
          { label: "Visor PDF", src: "/images/cv/visor-pdf.png" },
        ],
      },
      {
        title: "5. Portal Público de Postulación con Detección por DNI",
        description:
          "Formulario abierto y adaptable conectado al catálogo real de empresas y puestos activos. Si un candidato ya se había postulado antes, detecta su DNI para actualizar su puesto y CV sin generar duplicados, revisa la seguridad del PDF en memoria antes de aceptarlo y envía confirmaciones por correo.",
        isMobile: true,
        images: [
          { label: "Portal Candidatos", src: "/images/cv/cv-imagen1.webp" },
        ],
      },
      {
        title: "6. Administración de Unidades de Negocio y Puestos",
        description:
          "Panel para activar, pausar y describir las unidades de negocio y puestos del grupo. Cada requisito cargado acá actualiza al instante las opciones del formulario público y sirve como guía exacta para que Claude AI puntúe y sugiera reasignaciones.",
        images: [
          { label: "Unidades de Negocio", src: "/images/cv/unidades-negocio.png" },
          { label: "Puestos Activos", src: "/images/cv/puestos-unidad.png" },
        ],
      },
    ],
    architectureSubtitle:
      "Microservicio FastAPI que sirve el formulario público y el panel interno de RRHH, integrando evaluación estructurada con Claude AI, presencia en vivo y guardado seguro en SQL Server.",
    architecture: [
      {
        tag: "Frontend",
        title: "Dos Portales React 19 (Público + Panel RRHH)",
        description:
          "Compilados con Vite y Tailwind v4 y entregados directamente por el servidor bajo /form y /admin, con filtros que no se pierden al navegar y visor PDF protegido con credenciales de sesión.",
      },
      {
        tag: "Motor Central",
        title: "API FastAPI, WebSockets, SSO y Antivirus PDF",
        description:
          "Unifica inicio de sesión único corporativo (JWT SSO), clave para rutas públicas, presencia colaborativa en vivo, escáner heurístico de amenazas en PDFs y correos automáticos por SMTP.",
      },
      {
        tag: "Inteligencia Artificial",
        title: "Claude AI Estructurado y Control de Presupuesto",
        description:
          "Se comunica directo con Anthropic forzando salidas estructuradas (Tool Use) para leer PDFs, Word e imágenes en segundo plano, buscar candidatos en 2 fases y frenar consumo si se llega al tope semanal en USD.",
      },
      {
        tag: "Base y Despliegue",
        title: "SQL Server Binario, Docker Non-Root y CI/CD",
        description:
          "Guarda postulaciones, evaluaciones, costos de IA y los propios archivos CV dentro de SQL Server (esquema cvs), empaquetado en contenedor Docker sin permisos root y publicado automáticamente en ghcr.io.",
      },
    ],
    securityProtections: [
      {
        badge: "Antivirus PDF",
        prevents: "Virus, scripts ocultos o ejecutables disfrazados de currículum",
        description:
          "Antes de guardar cualquier archivo subido desde internet, un escáner propio en memoria verifica que sea un PDF real y puntúa señales peligrosas (JavaScript embebido, acciones automáticas o ejecutables ocultos) rechazando amenazas sin tocar el disco.",
        mechanism: "Escáner heurístico en memoria · Magic Bytes",
      },
      {
        badge: "Costos IA",
        prevents: "Gastos descontrolados en la API de Inteligencia Artificial",
        description:
          "Cada evaluación registra los tokens usados y el costo estimado en dólares dentro de SQL Server. Si se alcanza el tope semanal configurado por RRHH, frena nuevos análisis solos y se reinicia cada lunes a las 00:00 hs.",
        mechanism: "Tope semanal USD · Auditoría ia_usage_log",
      },
      {
        badge: "Colaboración",
        prevents: "Que dos personas de RRHH evalúen o pisen el mismo CV a la vez",
        description:
          "WebSockets muestran en tiempo real un aviso de presencia ('+1 persona viendo') dentro de cada ficha y actualizan cambios de estado o resultados de IA en todas las pantallas abiertas al instante.",
        mechanism: "Presencia Live · WebSockets bidireccionales",
      },
      {
        badge: "Sin duplicados",
        prevents: "Tener múltiples currículums repetidos del mismo postulante",
        description:
          "El portal público chequea automáticamente el DNI antes de enviar: si la persona ya existe, le permite actualizar puesto, empresa y archivo CV sobre su mismo legajo y dispara una re-evaluación automática.",
        mechanism: "Detección por DNI · Actualización limpia",
      },
      {
        badge: "Acceso",
        prevents: "Ingresos no autorizados a datos personales de candidatos",
        description:
          "El panel /admin exige sesión corporativa única (JWT SSO) con permisos específicos de reclutamiento, los archivos CV se cargan con token autenticado y el contenedor corre sin privilegios de administrador.",
        mechanism: "JWT SSO · Permisos cvs_admin · Docker non-root",
      },
      {
        badge: "Transparencia",
        prevents: "Decisiones de selección sin registro ni criterio consistente",
        description:
          "Cada cambio de estado guarda quién decidió y por qué, conserva el historial de reasignaciones entre puestos y utiliza respuestas estructuradas de IA ajustables a 3 niveles de exigencia.",
        mechanism: "Auditoría de decisiones · Tool Use estructurado",
      },
    ],
    highlights: [
      {
        title: "Búsqueda inteligente en 2 fases y control semanal de presupuesto IA",
        description:
          "Usa respuestas estructuradas (Tool Use) directo contra Anthropic sin librerías pesadas. Al buscar en lenguaje natural, primero entiende si RRHH quiere entrevistar o contratar, pre-puntúa hasta 55 finalistas en SQL Server y luego justifica la terna final, todo vigilado por un tope semanal en dólares.",
      },
      {
        title: "Antivirus propio para PDFs en memoria + archivos guardados en SQL Server",
        description:
          "Valida cada PDF subido al formulario público buscando código JavaScript oculto, acciones automáticas o ejecutables embebidos antes de tocar disco; si pasa el control, se guarda en binario dentro de SQL Server sin depender de carpetas locales.",
      },
      {
        title: "Presencia en vivo por currículum e inicio de sesión único corporativo",
        description:
          "Coordina en tiempo real qué reclutadores están mirando cada ficha y notifica apenas termina un análisis de IA en segundo plano, mientras valida el inicio de sesión único del grupo (SSO) sincronizando automáticamente al usuario en la base.",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
