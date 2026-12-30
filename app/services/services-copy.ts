// Copy for /services/ (English) and /es/services/ (Spanish).
// Spanish is a natural translation written for Spanish-speaking clients, not a literal one.

export type ServicesLocale = "en" | "es";

export type CaseLink = { label: string; href: string };

export type Service = {
  id: string;
  /** Old service anchors that now point to this merged service. */
  aliases?: string[];
  /** One-line description used on the homepage services section. */
  summary: string;
  title: string;
  accent: string;
  description: string;
  included: string[];
  /** 3–4 short bullets shown on the compact service card. */
  highlights: string[];
  proof?: string;
  cases?: CaseLink[];
  note?: string;
};

export type ServiceGroup = { id: string; eyebrow: string; title: string; accent: string; services: Service[] };

export type ServicesCopy = {
  breadcrumbHome: string;
  breadcrumbCurrent: string;
  breadcrumbLabel: string;
  eyebrow: string;
  heroTitle: string;
  heroAccent: string;
  heroIntro: string;
  bookCall: string;
  getInTouch: string;
  collageAlts: { protecta: string; nayya: string; flock: string };
  groupNavLabel: string;
  howIWorkNav: string;
  faqNav: string;
  includedLabel: string;
  relatedLabel: string;
  seeDetails: string;
  dialogClose: string;
  dialogContact: string;
  dialogProcessLabel: string;
  dialogResultLabel: string;
  cardCta: string;
  groups: ServiceGroup[];
  processEyebrow: string;
  processTitle: string;
  processAccent: string;
  steps: { title: string; text: string }[];
  whoEyebrow: string;
  whoTitle: string;
  whoAccent: string;
  audiences: { title: string; text: string; services: CaseLink[] }[];
  proofEyebrow: string;
  proofTitle: string;
  proofAccent: string;
  proof: { value: string; label: string; href: string }[];
  aboutEyebrow: string;
  aboutTitle: string;
  aboutAccent: string;
  aboutParagraphs: string[];
  aboutFacts: { label: string; value: string }[];
  faqEyebrow: string;
  faqTitle: string;
  faqAccent: string;
  faqIntro: string;
  faqs: { q: string; a: string }[];
  ctaTitle: string;
  ctaAccent: string;
  ctaText: string;
  visualAlts: Record<string, string>;
  toolTasks: string[];
};

const en: ServicesCopy = {
  breadcrumbHome: "Home",
  breadcrumbCurrent: "Services",
  breadcrumbLabel: "Breadcrumb",
  eyebrow: "services",
  heroTitle: "Design, build and AI,",
  heroAccent: "from idea to launch.",
  heroIntro:
    "I'm a senior product designer with 10+ years in UX/UI, B2B SaaS and accessibility, and I also build what I design in React. I help teams design better products, launch landing pages, and adopt AI in their daily work.",
  bookCall: "Book a 20-min call",
  getInTouch: "Get in touch",
  collageAlts: {
    protecta: "Protecta bilingual website on a laptop and phone",
    nayya: "Nayya benefits experience on a mobile phone",
    flock: "Flock design system components",
  },
  groupNavLabel: "Services",
  howIWorkNav: "How I work",
  faqNav: "FAQ",
  includedLabel: "What's included",
  relatedLabel: "Related work",
  cardCta: "Book a 20-min call",
  seeDetails: "See details",
  dialogClose: "Close",
  dialogContact: "Contact me",
  dialogProcessLabel: "How we'll work",
  dialogResultLabel: "Result",
  groups: [
    {
      id: "services-list",
      eyebrow: "Services",
      title: "Six ways I can",
      accent: "help your team",
      services: [
        {
          id: "saas-product",
          aliases: ["mobile-app"],
          title: "Product & SaaS UX/UI Design",
          accent: "design systems, dashboards & mobile apps",
          summary: "B2B SaaS, dashboards, design systems and mobile app UI, from research to handoff.",
          description:
            "End-to-end product design for B2B SaaS, enterprise tools and mobile apps: complex workflows, data-heavy dashboards and design systems that keep product and engineering aligned.",
          included: [
            "UX research, user flows and clickable prototypes",
            "High-fidelity UI for web, iOS and Android",
            "Dashboard and data-heavy interface design",
            "Design system components and developer handoff",
          ],

          highlights: [
            "UX research, flows and prototypes",
            "High-fidelity UI for web and mobile",
            "Dashboards and data-heavy screens",
            "Design system and developer handoff",
          ],
          proof: "67% of users who received matching Nayya recommendations enrolled in a plan, and redesigned Paychex HR flows led to 9,000+ fewer support calls a year.",
          cases: [
            { label: "Nayya AI benefits integration", href: "/projects/nayya-ai-benefits/" },
            { label: "Self-service access & role management", href: "/benefits/" },
            { label: "I-9 & E-Verify integration", href: "/projects/i9-everify-integration/" },
          ],
        },
        {
          id: "landing-page",
          title: "Websites & Landing Pages",
          accent: "designed in Figma, built in React",
          summary: "Websites and landing pages designed in Figma and built in React, ready to launch.",
          description:
            "Websites and landing pages that explain your product fast and turn visitors into sign-ups or demo requests. I design them in Figma and build them in React with AI-assisted development, so what you approve is what goes live.",
          included: [
            "Clear structure: value proposition, proof, features, call to action",
            "Desktop, tablet and mobile layouts designed for each size",
            "Accessible patterns (WCAG): contrast, focus states, readable type",
            "Responsive React build with clean, reusable components",
          ],

          highlights: [
            "Clear structure and call to action",
            "Desktop, tablet and mobile layouts",
            "Accessible (WCAG) patterns",
            "Responsive build in React",
          ],
          cases: [
            { label: "Protecta: brand & bilingual website", href: "/projects/protecta/" },
            { label: "My portfolio, designed and built in code", href: "/projects/personal-portfolio/" },
          ],
        },
        {
          id: "ux-audit",
          title: "UX & Accessibility Audits",
          accent: "website & app interfaces, WCAG",
          summary: "A usability and WCAG accessibility review of your website or app, with prioritized fixes.",
          description:
            "If visitors struggle to complete tasks, I review your website or app interface for usability and accessibility: navigation, layout, readability, interaction patterns and error messages. Each issue is rated by user impact and effort.",
          included: [
            "Usability review of screens, navigation, forms and user flows",
            "Accessibility findings against WCAG: contrast, keyboard, focus, screen readers",
            "Annotated screens with each issue and why it matters",
            "A prioritized list of fixes: quick wins vs. bigger changes",
          ],

          highlights: [
            "Usability review of screens and flows",
            "WCAG accessibility check",
            "Annotated screens with each issue",
            "Prioritized list of fixes",
          ],
          note: "This audit covers your digital interface. For your company's internal processes, see Process Audit & AI Adoption Consulting.",
          proof: "In the I-9 and E-Verify redesign, completion went from 69% to 81% after launch.",
          cases: [
            { label: "Flock accessibility & design system audit", href: "/projects/flock-accessibility-system/" },
            { label: "I-9 & E-Verify integration", href: "/projects/i9-everify-integration/" },
          ],
        },
        {
          id: "process-audit",
          aliases: ["ai-adoption"],
          title: "Process Audit & AI Adoption Consulting",
          accent: "improve how your team works",
          summary: "An audit of your company's internal processes, plus a practical plan to adopt AI in daily work.",
          description:
            "I audit how your teams actually work, from the first step to the handoff between people, departments and tools. Together we find bottlenecks and repetitive work, and I help your team adopt AI where it saves the most time, with a prioritized roadmap.",
          included: [
            "Interviews and a map of current processes, tools and handoffs",
            "Bottlenecks, delays, repetitive tasks and manual workarounds",
            "AI tool recommendations and AI-assisted workflows for presentations, documents, research and admin tasks",
            "Prompt guides, team training and a prioritized roadmap",
          ],

          highlights: [
            "Map of processes, tools and handoffs",
            "Bottlenecks and repetitive tasks",
            "AI tool recommendations and workflows",
            "Team training and a prioritized roadmap",
          ],
          note: "Hands-on consulting for any business or team, not software or API development.",
          cases: [
            { label: "Calendar Keeper: clinical scheduling discovery", href: "/projects/calendar-keeper/" },
            { label: "Self-service access & role management", href: "/benefits/" },
          ],
        },
        {
          id: "ai-implementation",
          title: "AI Implementation & Agents",
          accent: "from idea to working setup",
          summary: "AI assistants and agents for repeat tasks, and AI features designed into your product.",
          description:
            "I set up AI assistants and agents that take repeat work off your team's plate, and I design AI features inside products so people understand what the AI does and stay in control.",
          included: [
            "Setup of simple AI agents or assistants for repeat tasks",
            "AI workflows connected to the tools your team already uses",
            "Design of AI product features: clear inputs, useful feedback, review and recovery",
            "Documentation so your team can keep using and improving the setup",
          ],

          highlights: [
            "AI agents for repeat tasks",
            "Connected to the tools you already use",
            "AI features designed into your product",
            "Documentation for your team",
          ],
          cases: [
            { label: "Nayya AI benefits integration", href: "/projects/nayya-ai-benefits/" },
            { label: "Social growth agent", href: "/social-growth-agent/" },
          ],
        },
        {
          id: "brand-identity",
          aliases: ["pitch-deck", "ai-images", "ai-video"],
          title: "Brand, Presentations & AI Visuals",
          accent: "a consistent look, from logo to slides",
          summary: "Brand identity and logo, pitch decks and presentations, and AI-generated images and video.",
          description:
            "A distinctive logo and brand identity, clear pitch decks and presentations, and on-brand AI-generated images and short videos, so your business looks consistent everywhere it shows up.",
          included: [
            "Logo concepts, refined final logo, color palette and typography",
            "Brand guide and brand applications",
            "Pitch deck and presentation design, with an editable template",
            "AI images and short videos (5 to 15 seconds) in one consistent style",
          ],

          highlights: [
            "Logo, color palette and typography",
            "Brand guide and applications",
            "Pitch decks and presentations",
            "AI images and short videos",
          ],
          note: "Original AI visuals only: no real people's likeness or copyrighted characters.",
          cases: [
            { label: "Protecta: brand & bilingual website", href: "/projects/protecta/" },
            { label: "Classical Word: brand & editorial trifold", href: "/classical-word/" },
            { label: "Mug shop: from paper sketches to 25 designs", href: "/projects/venezuelan-mug-shop/" },
          ],
        },
      ],
    },
  ],
  processEyebrow: "How I work",
  processTitle: "A clear process,",
  processAccent: "from start to delivery",
  steps: [
    { title: "Discover", text: "A short call to understand your goals, your users or team, and what you have today: product, website, brand or processes." },
    { title: "Plan", text: "I define the scope, the deliverables and the phases, with an hour range for each phase, so you know what to expect." },
    { title: "Design & build", text: "I design in Figma and, when the project includes it, build in React. You review the work at each phase and give feedback." },
    { title: "Deliver", text: "Final revision and delivery: files, source code or documentation, ready for your team to use and extend." },
  ],
  whoEyebrow: "Who it's for",
  whoTitle: "Find the right",
  whoAccent: "starting point",
  audiences: [
    {
      title: "Founders & startups",
      text: "Launching a product, website or brand and need it to look clear and credible from the start.",
      services: [
        { label: "Websites & Landing Pages", href: "#landing-page" },
        { label: "Brand, Presentations & AI Visuals", href: "#brand-identity" },
      ],
    },
    {
      title: "Product & SaaS teams",
      text: "Improving an existing product, untangling complex workflows or making the interface more accessible.",
      services: [
        { label: "Product & SaaS UX/UI Design", href: "#saas-product" },
        { label: "UX & Accessibility Audits", href: "#ux-audit" },
      ],
    },
    {
      title: "Companies & teams",
      text: "Looking at how the business works today and where AI can save time in everyday tasks.",
      services: [
        { label: "Process Audit & AI Adoption Consulting", href: "#process-audit" },
        { label: "AI Implementation & Agents", href: "#ai-implementation" },
      ],
    },
  ],
  proofEyebrow: "Evidence in the work",
  proofTitle: "Measured",
  proofAccent: "in outcomes.",
  proof: [
    { value: "35%", label: "Less time to complete I-9 forms", href: "/projects/i9-everify-integration/" },
    { value: "81%", label: "Completion after the I-9 & E-Verify launch, up from 69%", href: "/projects/i9-everify-integration/" },
    { value: "67%", label: "Enrollment conversion with matching Nayya recommendations", href: "/projects/nayya-ai-benefits/" },
    { value: "9,000+", label: "Fewer support calls a year across Paychex HR flows", href: "/benefits/" },
  ],
  aboutEyebrow: "About these services",
  aboutTitle: "UX/UI design, development and AI,",
  aboutAccent: "from one person.",
  aboutParagraphs: [
    "Greddys Martinez is a senior product designer and UX/UI designer based in Málaga, Spain, who works remotely with clients worldwide, in English and Spanish. She offers six services: Product & SaaS UX/UI design (including design systems, dashboards and mobile apps), websites and landing pages designed in Figma and built in React, UX and accessibility audits, process audits with AI adoption consulting for companies and teams, AI implementation and AI agents, and brand identity, presentations and AI-generated images and video.",
  ],
  aboutFacts: [
    { label: "Experience", value: "10+ years in UX/UI, B2B SaaS and accessibility" },
    { label: "Based in", value: "Málaga, Spain, working remotely worldwide" },
    { label: "Languages", value: "English and Spanish" },
    { label: "Tools", value: "Figma, React (TypeScript, CSS), Storybook, AI tools" },
  ],
  faqEyebrow: "FAQ",
  faqTitle: "Common",
  faqAccent: "questions",
  faqIntro: "Can't find your answer? Send me a message and I'll get back to you.",
  faqs: [
    {
      q: "What services does Greddys Martinez offer?",
      a: "Greddys Martinez offers six services: Product & SaaS UX/UI design, websites and landing pages, UX and accessibility audits, process audit and AI adoption consulting, AI implementation and AI agents, and brand, presentations and AI visuals.",
    },
    {
      q: "How do we start?",
      a: "Book a 20-minute call or send me a message through the contact page. Tell me what you need, and I'll suggest the best way to approach it.",
    },
    {
      q: "Do you only design, or do you also build?",
      a: "Both. I design in Figma and also build websites and front-end in React, with AI-assisted development. For websites and landing pages, what you approve is what goes live.",
    },
    {
      q: "What is the difference between a UX audit and a process audit?",
      a: "A UX and accessibility audit reviews your website or app interface: usability and WCAG accessibility. A process audit reviews how your teams work: processes, handoffs, bottlenecks and repetitive tasks, and where AI or automation fits.",
    },
    {
      q: "What does process audit and AI adoption consulting include?",
      a: "It includes interviews with your team, a map of your current processes, tools and handoffs, and a list of bottlenecks and repetitive tasks. It also covers AI tool recommendations, AI-assisted workflows for presentations, documents, research and admin tasks, prompt guides, team training and a prioritized roadmap. It works for any business, startup or team, not only tech companies.",
    },
    {
      q: "How is a project planned?",
      a: "Before starting, I share a plan with the phases of the project and an hour range for each phase, so the scope is clear from the beginning.",
    },
    {
      q: "Do you work with clients outside Spain?",
      a: "Yes. I'm based in Málaga, Spain, and work remotely with clients worldwide, in English and Spanish.",
    },
  ],
  ctaTitle: "Have a project in mind?",
  ctaAccent: "Let's talk.",
  ctaText: "Tell me what you need and I'll suggest the best way to approach it.",
  visualAlts: {
    "saas-product": "Laptop showing a SaaS analytics dashboard, a phone with a mobile app and a tablet with design system components on a desk",
    "landing-page": "Desktop monitor, laptop and phone showing the same website landing page layout, with a code editor on the laptop",
    "ux-audit": "Laptop showing a website interface with highlighted usability issues, printed wireframes, sticky notes and a magnifying glass",
    "process-audit": "Hand drawing a process flow on paper with sticky notes, next to a laptop showing an AI assistant",
    "ai-implementation": "Laptop showing an AI assistant chat next to a tablet showing a workflow of connected AI agent steps",
    "brand-identity": "Brand identity sheets with logo sketches and color swatches, presentation slides and a tablet with abstract AI-generated artwork",
  },
  toolTasks: ["Presentations", "Documents", "Research", "Admin tasks"],
};

const es: ServicesCopy = {
  breadcrumbHome: "Inicio",
  breadcrumbCurrent: "Servicios",
  breadcrumbLabel: "Ruta de navegación",
  eyebrow: "servicios",
  heroTitle: "Diseño, desarrollo e IA,",
  heroAccent: "de la idea al lanzamiento.",
  heroIntro:
    "Soy diseñadora de producto sénior, con más de 10 años de experiencia en UX/UI, SaaS B2B y accesibilidad, y también desarrollo en React lo que diseño. Ayudo a equipos a diseñar mejores productos, lanzar landing pages y adoptar la IA en su día a día.",
  bookCall: "Reserva una llamada de 20 min",
  getInTouch: "Escríbeme",
  collageAlts: {
    protecta: "Web bilingüe de Protecta en un portátil y un móvil",
    nayya: "Experiencia de beneficios de Nayya en un móvil",
    flock: "Componentes del sistema de diseño Flock",
  },
  groupNavLabel: "Grupos de servicios",
  howIWorkNav: "Cómo trabajo",
  faqNav: "Preguntas frecuentes",
  includedLabel: "Qué incluye",
  relatedLabel: "Trabajos relacionados",
  cardCta: "Reserva una llamada de 20 min",
  seeDetails: "Ver detalles",
  dialogClose: "Cerrar",
  dialogContact: "Escríbeme",
  dialogProcessLabel: "Cómo trabajaremos",
  dialogResultLabel: "Resultado",
  groups: [
    {
      id: "services-list",
      eyebrow: "Servicios",
      title: "Seis formas de",
      accent: "ayudar a tu equipo",
      services: [
        {
          id: "saas-product",
          aliases: ["mobile-app"],
          title: "Diseño UX/UI de producto y SaaS",
          accent: "sistemas de diseño, dashboards y apps móviles",
          summary: "SaaS B2B, dashboards, sistemas de diseño e interfaces de apps móviles, de la investigación a la entrega.",
          description:
            "Diseño de producto de principio a fin para SaaS B2B, herramientas empresariales y apps móviles: flujos complejos, dashboards con muchos datos y sistemas de diseño que mantienen alineados a los equipos de producto y desarrollo.",
          included: [
            "Investigación UX, flujos de usuario y prototipos clicables",
            "Interfaz de alta fidelidad para web, iOS y Android",
            "Diseño de dashboards e interfaces con muchos datos",
            "Componentes del sistema de diseño y entrega a desarrollo",
          ],

          highlights: [
            "Investigación UX, flujos y prototipos",
            "Interfaz de alta fidelidad para web y móvil",
            "Dashboards y pantallas con muchos datos",
            "Sistema de diseño y entrega a desarrollo",
          ],
          proof: "El 67 % de los usuarios que recibieron recomendaciones de Nayya acordes a su perfil contrataron un plan, y el rediseño de los flujos de RR. HH. de Paychex redujo en más de 9.000 las llamadas a soporte al año.",
          cases: [
            { label: "Integración de beneficios con IA en Nayya", href: "/projects/nayya-ai-benefits/" },
            { label: "Accesos y gestión de roles en autoservicio", href: "/benefits/" },
            { label: "Integración de I-9 y E-Verify", href: "/projects/i9-everify-integration/" },
          ],
        },
        {
          id: "landing-page",
          title: "Webs y landing pages",
          accent: "diseñadas en Figma, desarrolladas en React",
          summary: "Webs y landing pages diseñadas en Figma y desarrolladas en React, listas para publicar.",
          description:
            "Webs y landing pages que explican tu producto en segundos y convierten visitas en registros o solicitudes de demo. Las diseño en Figma y las desarrollo en React con ayuda de IA, así que lo que apruebas es exactamente lo que se publica.",
          included: [
            "Estructura clara: propuesta de valor, pruebas, funcionalidades y llamada a la acción",
            "Versiones de escritorio, tablet y móvil diseñadas para cada tamaño",
            "Patrones accesibles (WCAG): contraste, estados de foco y tipografía legible",
            "Desarrollo responsive en React con componentes limpios y reutilizables",
          ],

          highlights: [
            "Estructura clara y llamada a la acción",
            "Versiones de escritorio, tablet y móvil",
            "Patrones accesibles (WCAG)",
            "Desarrollo responsive en React",
          ],
          cases: [
            { label: "Protecta: marca y web bilingüe", href: "/projects/protecta/" },
            { label: "Mi portafolio, diseñado y desarrollado en código", href: "/projects/personal-portfolio/" },
          ],
        },
        {
          id: "ux-audit",
          title: "Auditorías UX y de accesibilidad",
          accent: "interfaces de webs y apps, WCAG",
          summary: "Revisión de usabilidad y accesibilidad (WCAG) de tu web o app, con mejoras priorizadas.",
          description:
            "Si a tus usuarios les cuesta completar tareas, reviso la interfaz de tu web o app desde la usabilidad y la accesibilidad: navegación, maquetación, legibilidad, patrones de interacción y mensajes de error. Cada problema se valora según su impacto en el usuario y el esfuerzo necesario.",
          included: [
            "Revisión de usabilidad de pantallas, navegación, formularios y flujos",
            "Hallazgos de accesibilidad según las WCAG: contraste, teclado, foco y lectores de pantalla",
            "Pantallas anotadas con cada problema y por qué importa",
            "Lista priorizada de mejoras: cambios rápidos frente a cambios mayores",
          ],

          highlights: [
            "Revisión de usabilidad de pantallas y flujos",
            "Revisión de accesibilidad WCAG",
            "Pantallas anotadas con cada problema",
            "Lista priorizada de mejoras",
          ],
          note: "Esta auditoría se centra en tu interfaz digital. Para los procesos internos de tu empresa, consulta la Auditoría de procesos y adopción de IA.",
          proof: "En el rediseño de I-9 y E-Verify, la tasa de finalización pasó del 69 % al 81 % tras el lanzamiento.",
          cases: [
            { label: "Flock: auditoría de accesibilidad y sistema de diseño", href: "/projects/flock-accessibility-system/" },
            { label: "Integración de I-9 y E-Verify", href: "/projects/i9-everify-integration/" },
          ],
        },
        {
          id: "process-audit",
          aliases: ["ai-adoption"],
          title: "Auditoría de procesos y adopción de IA",
          accent: "mejora cómo trabaja tu equipo",
          summary: "Auditoría de los procesos internos de tu empresa y un plan práctico para adoptar la IA en el día a día.",
          description:
            "Analizo cómo trabajan realmente tus equipos, desde el primer paso hasta el traspaso entre personas, departamentos y herramientas. Juntos detectamos cuellos de botella y tareas repetitivas, y ayudo a tu equipo a adoptar la IA donde más tiempo ahorra, con una hoja de ruta priorizada.",
          included: [
            "Entrevistas y mapa de los procesos, herramientas y traspasos actuales",
            "Cuellos de botella, retrasos, tareas repetitivas y soluciones manuales",
            "Recomendaciones de herramientas de IA y flujos asistidos por IA para presentaciones, documentos, investigación y tareas administrativas",
            "Guías de prompts, formación del equipo y hoja de ruta priorizada",
          ],

          highlights: [
            "Mapa de procesos, herramientas y traspasos",
            "Cuellos de botella y tareas repetitivas",
            "Herramientas y flujos de IA recomendados",
            "Formación del equipo y hoja de ruta",
          ],
          note: "Consultoría práctica para cualquier empresa o equipo; no incluye desarrollo de software ni de APIs.",
          cases: [
            { label: "Calendar Keeper: investigación sobre agendas clínicas", href: "/projects/calendar-keeper/" },
            { label: "Accesos y gestión de roles en autoservicio", href: "/benefits/" },
          ],
        },
        {
          id: "ai-implementation",
          title: "Implementación de IA y agentes",
          accent: "de la idea a una solución que funciona",
          summary: "Asistentes y agentes de IA para tareas repetitivas, y funciones de IA diseñadas dentro de tu producto.",
          description:
            "Configuro asistentes y agentes de IA que liberan a tu equipo de las tareas repetitivas, y diseño funciones de IA dentro de los productos para que las personas entiendan qué hace la IA y mantengan el control.",
          included: [
            "Configuración de agentes o asistentes de IA sencillos para tareas repetitivas",
            "Flujos de IA conectados con las herramientas que tu equipo ya usa",
            "Diseño de funciones de IA en productos: entradas claras, feedback útil, revisión y recuperación",
            "Documentación para que tu equipo siga usando y mejorando la solución",
          ],

          highlights: [
            "Agentes de IA para tareas repetitivas",
            "Conectados con las herramientas que ya usas",
            "Funciones de IA diseñadas en tu producto",
            "Documentación para tu equipo",
          ],
          cases: [
            { label: "Integración de beneficios con IA en Nayya", href: "/projects/nayya-ai-benefits/" },
            { label: "Agente de crecimiento para redes sociales", href: "/social-growth-agent/" },
          ],
        },
        {
          id: "brand-identity",
          aliases: ["pitch-deck", "ai-images", "ai-video"],
          title: "Marca, presentaciones e imágenes con IA",
          accent: "una imagen coherente, del logotipo a las diapositivas",
          summary: "Identidad de marca y logotipo, pitch decks y presentaciones, e imágenes y vídeos creados con IA.",
          description:
            "Un logotipo y una identidad de marca con personalidad, pitch decks y presentaciones claras, e imágenes y vídeos cortos creados con IA y fieles a tu marca, para que tu negocio se vea coherente en todos los sitios donde aparece.",
          included: [
            "Propuestas de logotipo, logotipo final, paleta de color y tipografía",
            "Guía de marca y aplicaciones de la marca",
            "Diseño de pitch decks y presentaciones, con una plantilla editable",
            "Imágenes y vídeos cortos (de 5 a 15 segundos) con IA, en un mismo estilo",
          ],

          highlights: [
            "Logotipo, paleta de color y tipografía",
            "Guía de marca y aplicaciones",
            "Pitch decks y presentaciones",
            "Imágenes y vídeos cortos con IA",
          ],
          note: "Solo imágenes originales creadas con IA: sin la imagen de personas reales ni personajes con derechos de autor.",
          cases: [
            { label: "Protecta: marca y web bilingüe", href: "/projects/protecta/" },
            { label: "Classical Word: marca y tríptico editorial", href: "/classical-word/" },
            { label: "Tienda de tazas: de bocetos en papel a 25 diseños", href: "/projects/venezuelan-mug-shop/" },
          ],
        },
      ],
    },
  ],
  processEyebrow: "Cómo trabajo",
  processTitle: "Un proceso claro,",
  processAccent: "del inicio a la entrega",
  steps: [
    { title: "Descubrir", text: "Una llamada breve para entender tus objetivos, a tus usuarios o a tu equipo, y lo que tienes hoy: producto, web, marca o procesos." },
    { title: "Planificar", text: "Defino el alcance, los entregables y las fases, con un rango de horas para cada fase, para que sepas qué esperar." },
    { title: "Diseñar y desarrollar", text: "Diseño en Figma y, cuando el proyecto lo incluye, desarrollo en React. Revisas el trabajo en cada fase y me das tu feedback." },
    { title: "Entregar", text: "Revisión final y entrega: archivos, código fuente o documentación, listos para que tu equipo los use y los amplíe." },
  ],
  whoEyebrow: "Para quién es",
  whoTitle: "Encuentra el mejor",
  whoAccent: "punto de partida",
  audiences: [
    {
      title: "Fundadores y startups",
      text: "Estás lanzando un producto, una web o una marca y necesitas que se vea clara y fiable desde el principio.",
      services: [
        { label: "Webs y landing pages", href: "#landing-page" },
        { label: "Marca, presentaciones e imágenes con IA", href: "#brand-identity" },
      ],
    },
    {
      title: "Equipos de producto y SaaS",
      text: "Quieres mejorar un producto existente, ordenar flujos complejos o hacer la interfaz más accesible.",
      services: [
        { label: "Diseño UX/UI de producto y SaaS", href: "#saas-product" },
        { label: "Auditorías UX y de accesibilidad", href: "#ux-audit" },
      ],
    },
    {
      title: "Empresas y equipos",
      text: "Quieres revisar cómo funciona hoy el negocio y ver dónde puede ahorrar tiempo la IA en las tareas diarias.",
      services: [
        { label: "Auditoría de procesos y adopción de IA", href: "#process-audit" },
        { label: "Implementación de IA y agentes", href: "#ai-implementation" },
      ],
    },
  ],
  proofEyebrow: "Resultados del trabajo",
  proofTitle: "Resultados",
  proofAccent: "que se miden.",
  proof: [
    { value: "35%", label: "Menos tiempo para completar los formularios I-9", href: "/projects/i9-everify-integration/" },
    { value: "81%", label: "Finalización tras el lanzamiento de I-9 y E-Verify, frente al 69 % anterior", href: "/projects/i9-everify-integration/" },
    { value: "67%", label: "Conversión en la contratación con recomendaciones de Nayya acordes al perfil", href: "/projects/nayya-ai-benefits/" },
    { value: "9,000+", label: "Menos llamadas a soporte al año en los flujos de RR. HH. de Paychex", href: "/benefits/" },
  ],
  aboutEyebrow: "Sobre estos servicios",
  aboutTitle: "Diseño UX/UI, desarrollo e IA,",
  aboutAccent: "con una sola profesional.",
  aboutParagraphs: [
    "Greddys Martinez es diseñadora de producto sénior y diseñadora UX/UI afincada en Málaga, y trabaja en remoto con clientes de todo el mundo, en español y en inglés. Ofrece seis servicios: diseño UX/UI de producto y SaaS (incluidos sistemas de diseño, dashboards y apps móviles), webs y landing pages diseñadas en Figma y desarrolladas en React, auditorías UX y de accesibilidad, auditoría de procesos y consultoría de adopción de IA para empresas y equipos, implementación de IA y agentes de IA, y marca, presentaciones e imágenes y vídeos creados con IA.",
  ],
  aboutFacts: [
    { label: "Experiencia", value: "Más de 10 años en UX/UI, SaaS B2B y accesibilidad" },
    { label: "Ubicación", value: "Málaga, España; trabajo en remoto con todo el mundo" },
    { label: "Idiomas", value: "Español e inglés" },
    { label: "Herramientas", value: "Figma, React (TypeScript, CSS), Storybook, herramientas de IA" },
  ],
  faqEyebrow: "Preguntas frecuentes",
  faqTitle: "Preguntas",
  faqAccent: "frecuentes",
  faqIntro: "¿No encuentras tu respuesta? Escríbeme y te respondo.",
  faqs: [
    {
      q: "¿Qué servicios ofrece Greddys Martinez?",
      a: "Greddys Martinez ofrece seis servicios: diseño UX/UI de producto y SaaS, webs y landing pages, auditorías UX y de accesibilidad, auditoría de procesos y adopción de IA, implementación de IA y agentes, y marca, presentaciones e imágenes con IA.",
    },
    {
      q: "¿Cómo empezamos?",
      a: "Reserva una llamada de 20 minutos o escríbeme desde la página de contacto. Cuéntame qué necesitas y te propongo la mejor forma de abordarlo.",
    },
    {
      q: "¿Solo diseñas o también desarrollas?",
      a: "Las dos cosas. Diseño en Figma y también desarrollo webs y front-end en React, con desarrollo asistido por IA. En las webs y landing pages, lo que apruebas es lo que se publica.",
    },
    {
      q: "¿Qué diferencia hay entre una auditoría UX y una auditoría de procesos?",
      a: "Una auditoría UX y de accesibilidad revisa la interfaz de tu web o app: usabilidad y accesibilidad según las WCAG. Una auditoría de procesos revisa cómo trabajan tus equipos: procesos, traspasos, cuellos de botella y tareas repetitivas, y dónde encaja la IA o la automatización.",
    },
    {
      q: "¿Qué incluye la auditoría de procesos y adopción de IA?",
      a: "Incluye entrevistas con tu equipo, un mapa de tus procesos, herramientas y traspasos actuales, y una lista de cuellos de botella y tareas repetitivas. También abarca recomendaciones de herramientas de IA, flujos asistidos por IA para presentaciones, documentos, investigación y tareas administrativas, guías de prompts, formación del equipo y una hoja de ruta priorizada. Sirve para cualquier empresa, startup o equipo, no solo para empresas tecnológicas.",
    },
    {
      q: "¿Cómo se planifica un proyecto?",
      a: "Antes de empezar, comparto un plan con las fases del proyecto y un rango de horas para cada fase, para que el alcance quede claro desde el principio.",
    },
    {
      q: "¿Trabajas con clientes de fuera de España?",
      a: "Sí. Vivo en Málaga y trabajo en remoto con clientes de todo el mundo, en español y en inglés.",
    },
  ],
  ctaTitle: "¿Tienes un proyecto en mente?",
  ctaAccent: "Hablemos.",
  ctaText: "Cuéntame qué necesitas y te propongo la mejor forma de abordarlo.",
  visualAlts: {
    "saas-product": "Portátil con un dashboard de analítica SaaS, un móvil con una app y una tablet con componentes de un sistema de diseño sobre un escritorio",
    "landing-page": "Monitor, portátil y móvil mostrando la misma landing page, con un editor de código en el portátil",
    "ux-audit": "Portátil con la interfaz de una web y problemas de usabilidad señalados, wireframes impresos, notas adhesivas y una lupa",
    "process-audit": "Una mano dibujando un flujo de procesos en papel con notas adhesivas, junto a un portátil con un asistente de IA",
    "ai-implementation": "Portátil con el chat de un asistente de IA junto a una tablet con un flujo de pasos de agentes de IA conectados",
    "brand-identity": "Láminas de identidad de marca con bocetos de logotipo y muestras de color, diapositivas de presentación y una tablet con una imagen abstracta creada con IA",
  },
  toolTasks: ["Presentaciones", "Documentos", "Investigación", "Tareas administrativas"],
};

export const servicesCopy: Record<ServicesLocale, ServicesCopy> = { en, es };

export function getServicesCopy(language: string): ServicesCopy {
  return language === "es" ? es : en;
}
