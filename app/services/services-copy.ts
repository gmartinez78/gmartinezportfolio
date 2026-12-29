// Copy for /services/ (English) and /es/services/ (Spanish).
// Spanish is a natural translation written for Spanish-speaking clients, not a literal one.

export type ServicesLocale = "en" | "es";

export type CaseLink = { label: string; href: string };

export type Service = {
  id: string;
  title: string;
  accent: string;
  description: string;
  included: string[];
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
  groupNavLabel: "Service groups",
  howIWorkNav: "How I work",
  faqNav: "FAQ",
  includedLabel: "What's included",
  relatedLabel: "Related work",
  groups: [
    {
      id: "design-build",
      eyebrow: "Design & build",
      title: "Websites, products and",
      accent: "interfaces",
      services: [
        {
          id: "landing-page",
          title: "Landing Page Design & Build",
          accent: "Figma + React",
          description:
            "A landing page that explains your product fast and turns visitors into sign-ups or demo requests. I design it in Figma and build it in React (TypeScript, CSS), so what you approve is what goes live.",
          included: [
            "Clear page structure: value proposition, proof, features, objections, call to action",
            "Desktop, tablet and mobile layouts designed for each size",
            "Accessible patterns (WCAG): contrast, focus states, readable type",
            "Reusable components and clean, responsive source code",
          ],
          cases: [
            { label: "Protecta: brand & bilingual website", href: "/projects/protecta/" },
            { label: "My portfolio, designed and built in code", href: "/projects/personal-portfolio/" },
          ],
        },
        {
          id: "ux-audit",
          title: "UX Audit",
          accent: "website & app interfaces",
          description:
            "An audit of your website or app interface. If visitors struggle to complete tasks, I review the screens and user flows for usability and accessibility: navigation, layout, readability, interaction patterns, error messages and WCAG compliance. Each issue is rated by user impact and effort.",
          included: [
            "Usability review of screens, navigation, forms and user flows",
            "Review of layout, visual hierarchy, content clarity and error states",
            "Accessibility findings against WCAG: contrast, keyboard navigation, focus states and screen reader support",
            "Annotated screens with each issue and why it matters",
            "A prioritized list of interface fixes: quick wins vs. bigger changes",
          ],
          note: "This audit covers your digital interface. For your company's internal processes, see Process & Workflow Audit.",
          proof: "In the I-9 and E-Verify redesign, completion went from 69% to 81% after launch.",
          cases: [
            { label: "Flock accessibility & design system audit", href: "/projects/flock-accessibility-system/" },
            { label: "I-9 & E-Verify integration", href: "/projects/i9-everify-integration/" },
          ],
        },
        {
          id: "mobile-app",
          title: "Mobile App UI/UX Design",
          accent: "iOS & Android",
          description:
            "Clear, polished mobile screens your users understand and your developers can build. I design iOS and Android app UI/UX in Figma, starting from your core user flow, with real states (empty, loading, error) so the design holds up in development.",
          included: [
            "User flow and screen map before visual design",
            "Clean, modern UI for iOS and Android",
            "Clickable Figma prototype",
            "Component library and developer handoff",
            "Accessible choices: contrast, touch targets, readable type",
          ],
        },
        {
          id: "saas-product",
          title: "Product & SaaS UX/UI Design",
          accent: "design systems & dashboards",
          description:
            "End-to-end product design for B2B SaaS and enterprise tools: complex workflows, data-heavy dashboards and design systems that keep product and engineering teams aligned.",
          included: [
            "UX research, problem framing and user flows",
            "Wireframes, prototypes and high-fidelity UI",
            "Dashboard and data-heavy interface design",
            "Design system components and patterns",
            "Collaboration with product and engineering through delivery",
          ],
          proof: "67% of users who received matching Nayya recommendations enrolled in a plan, and redesigned Paychex HR flows led to 9,000+ fewer support calls a year.",
          cases: [
            { label: "Nayya AI benefits integration", href: "/projects/nayya-ai-benefits/" },
            { label: "Self-service access & role management", href: "/benefits/" },
            { label: "I-9 & E-Verify integration", href: "/projects/i9-everify-integration/" },
          ],
        },
      ],
    },
    {
      id: "ai",
      eyebrow: "AI",
      title: "Adopt AI and put it",
      accent: "to work",
      services: [
        {
          id: "process-audit",
          title: "Process & Workflow Audit",
          accent: "improve how your team works",
          description:
            "I audit how your teams actually work, from the first step to the handoff between people, departments and tools. Together we find bottlenecks and repetitive work, and I recommend where to improve the process and where AI or automation fits, with a prioritized roadmap.",
          included: [
            "Interviews with the people involved to understand how work gets done today",
            "A map of current processes, tools, responsibilities and handoffs",
            "Bottlenecks, delays, repetitive tasks and manual workarounds",
            "Recommended process improvements, and where AI or automation does or doesn't fit",
            "A prioritized roadmap of improvements",
          ],
          cases: [
            { label: "Calendar Keeper: clinical scheduling discovery", href: "/projects/calendar-keeper/" },
            { label: "Self-service access & role management", href: "/benefits/" },
            { label: "I-9 & E-Verify integration", href: "/projects/i9-everify-integration/" },
          ],
        },
        {
          id: "ai-adoption",
          title: "AI Adoption Consulting",
          accent: "AI in your daily work",
          description:
            "Want your team to use AI in daily work, but don't know which tools to choose or where to start? I help businesses, startups and teams adopt AI in a practical way: presentations, documents, research and everyday workflows.",
          included: [
            "A review of your daily tasks to find where AI saves the most time",
            "AI tool recommendations for your needs",
            "AI-assisted workflows for content, presentations, documents, research and admin tasks",
            "Prompt guides and team training",
            "A prioritized adoption roadmap",
          ],
          note: "Hands-on adoption consulting for any business or team, not software or API development.",
        },
        {
          id: "ai-implementation",
          title: "AI Implementation & AI Agents",
          accent: "from idea to working setup",
          description:
            "I set up AI assistants and agents that take repeat work off your team's plate, and I design AI features inside products so people understand what the AI does and stay in control.",
          included: [
            "Setup of simple AI agents or assistants for repeat tasks",
            "AI workflows connected to the tools your team already uses",
            "Design of AI product features: clear inputs, useful feedback, review and recovery",
            "Documentation so your team can keep using and improving the setup",
          ],
          cases: [
            { label: "Nayya AI benefits integration", href: "/projects/nayya-ai-benefits/" },
            { label: "Social growth agent", href: "/social-growth-agent/" },
          ],
        },
        {
          id: "ai-images",
          title: "AI Image Generation",
          accent: "on-brand visuals",
          description:
            "On-brand visuals for your product without repeating the same stock photos. I create AI-generated images guided by your colors, products and visual references, then review and select them to keep your brand consistent.",
          included: [
            "Images in one consistent visual style",
            "Visual direction based on your brand assets and references",
            "Formats for your website, social media and marketing",
            "Visual style guide for larger sets",
          ],
          cases: [{ label: "Mug shop: from paper sketches to 25 designs", href: "/projects/venezuelan-mug-shop/" }],
        },
        {
          id: "ai-video",
          title: "AI Video Generation",
          accent: "short clips for brand & social",
          description:
            "Short videos that bring your brand or product to life on social media, ads or your website. I create original AI-generated video clips guided by your brief, brand colors and visual references, reviewed and edited for a consistent look.",
          included: [
            "Short clips of 5 to 15 seconds for brand, product or social content",
            "Vertical 9:16 or horizontal 16:9 video",
            "Edited MP4 files ready to publish",
            "A combined video and cover frames for larger sets",
          ],
          note: "Original visuals only: no real people's likeness or copyrighted characters.",
          cases: [{ label: "Bringing dreams to life with AI (blog)", href: "/blog/bringing-dreams-to-life-with-ai/" }],
        },
      ],
    },
    {
      id: "brand-presentations",
      eyebrow: "Brand & presentations",
      title: "Make your message",
      accent: "memorable",
      services: [
        {
          id: "pitch-deck",
          title: "Pitch Deck & Presentation Design",
          accent: "clear slides, clear story",
          description:
            "Need investors or customers to understand your startup or SaaS product from the first few slides? I turn your content into a clear, polished pitch deck or presentation in Figma, with a clear visual hierarchy, readable text and a design that matches your brand.",
          included: [
            "Slide structure built around your message",
            "Consistent layouts, typography and visual hierarchy",
            "Graphics or icons where they help the story",
            "An editable template for future decks",
          ],
        },
        {
          id: "brand-identity",
          title: "Brand Identity & Logo Design",
          accent: "a consistent look from day one",
          description:
            "Launching a new business and need people to recognize and remember it? I design a distinctive logo and brand identity, with each concept based on your customers and the personality you want your brand to show. I've been doing brand and graphic design since 2014.",
          included: [
            "Logo concepts and a refined final logo",
            "Color palette and typography",
            "Basic logo usage",
            "Full brand identity with a brand guide and brand applications",
          ],
          cases: [
            { label: "Protecta: brand & bilingual website", href: "/projects/protecta/" },
            { label: "Classical Word: brand & editorial trifold", href: "/classical-word/" },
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
        { label: "Landing Page Design & Build", href: "#landing-page" },
        { label: "Pitch Deck & Presentation Design", href: "#pitch-deck" },
        { label: "Brand Identity & Logo Design", href: "#brand-identity" },
      ],
    },
    {
      title: "Product & SaaS teams",
      text: "Improving an existing product, untangling complex workflows or making the interface more accessible.",
      services: [
        { label: "UX Audit", href: "#ux-audit" },
        { label: "Product & SaaS UX/UI Design", href: "#saas-product" },
        { label: "Mobile App UI/UX Design", href: "#mobile-app" },
      ],
    },
    {
      title: "Companies & teams",
      text: "Looking at how the business works today and where AI can save time in everyday tasks.",
      services: [
        { label: "Process & Workflow Audit", href: "#process-audit" },
        { label: "AI Adoption Consulting", href: "#ai-adoption" },
        { label: "AI Implementation & AI Agents", href: "#ai-implementation" },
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
    "Greddys Martinez is a senior product designer and UX/UI designer based in Málaga, Spain, who works remotely with clients worldwide, in English and Spanish. She offers UX/UI design services for websites, mobile apps and B2B SaaS products, landing page design and build in Figma and React, UX and accessibility audits, and product design with design systems and dashboards.",
    "For companies and teams, she runs Process & Workflow Audits of internal processes, offers AI adoption consulting to bring AI into daily work such as presentations, documents and research, and sets up AI implementation and AI agents. She also designs pitch decks and presentations, brand identity and logos, and creates AI-generated images and videos.",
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
      a: "Greddys Martinez offers UX/UI design services for websites, mobile apps and SaaS products, landing page design and build, UX and accessibility audits, Product & SaaS UX/UI design, Process & Workflow Audits, AI adoption consulting, AI implementation and AI agents, pitch deck and presentation design, brand identity and logo design, and AI image and video generation.",
    },
    {
      q: "How do we start?",
      a: "Book a 20-minute call or send me a message through the contact page. Tell me what you need, and I'll suggest the best way to approach it.",
    },
    {
      q: "Do you only design, or do you also build?",
      a: "Both. I design in Figma and also build websites and front-end in React, with AI-assisted development. For landing pages, what you approve is what goes live.",
    },
    {
      q: "What is the difference between a UX audit and a process audit?",
      a: "A UX audit reviews your website or app interface: usability and WCAG accessibility. A Process & Workflow Audit reviews how your teams work: processes, handoffs, bottlenecks and repetitive tasks, and where AI or automation fits.",
    },
    {
      q: "What does AI adoption consulting include?",
      a: "AI adoption consulting helps your team use AI in daily work. It includes a review of your daily tasks, AI tool recommendations, AI-assisted workflows for presentations, documents, research and admin tasks, prompt guides, team training and a prioritized adoption roadmap.",
    },
    {
      q: "Is AI adoption consulting only for tech companies?",
      a: "No. It works for any business, startup or team that wants to use AI in daily work, such as presentations, documents, research and admin tasks.",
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
    "landing-page": "Protecta bilingual website shown on a laptop and phone",
    "ux-audit": "Flock design system components, colors and accessibility states",
    "mobile-app": "Nayya benefits experience shown on a mobile phone",
    "saas-product": "Nayya AI benefits recommendations shown on a laptop",
    "process-audit": "Calendar Keeper scheduling workflow map",
    "ai-implementation": "Nayya AI assistant conversation helping an employee with benefits",
    "ai-images": "Venezuelan-themed mug designs created with AI assistance",
    "ai-video": "Still from an AI-generated video: a dragon over a burning city",
    "brand-identity": "Classical Word Arabic Institute trifold brochure",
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
  groups: [
    {
      id: "design-build",
      eyebrow: "Diseño y desarrollo",
      title: "Webs, productos e",
      accent: "interfaces",
      services: [
        {
          id: "landing-page",
          title: "Diseño y desarrollo de landing pages",
          accent: "Figma + React",
          description:
            "Una landing page que explica tu producto en segundos y convierte visitas en registros o solicitudes de demo. La diseño en Figma y la desarrollo en React (TypeScript, CSS), así que lo que apruebas es exactamente lo que se publica.",
          included: [
            "Estructura clara: propuesta de valor, pruebas, funcionalidades, objeciones y llamada a la acción",
            "Versiones de escritorio, tablet y móvil diseñadas para cada tamaño",
            "Patrones accesibles (WCAG): contraste, estados de foco y tipografía legible",
            "Componentes reutilizables y código fuente limpio y responsive",
          ],
          cases: [
            { label: "Protecta: marca y web bilingüe", href: "/projects/protecta/" },
            { label: "Mi portafolio, diseñado y desarrollado en código", href: "/projects/personal-portfolio/" },
          ],
        },
        {
          id: "ux-audit",
          title: "Auditoría UX",
          accent: "interfaces de webs y apps",
          description:
            "Una auditoría de la interfaz de tu web o app. Si a tus usuarios les cuesta completar tareas, reviso las pantallas y los flujos desde la usabilidad y la accesibilidad: navegación, maquetación, legibilidad, patrones de interacción, mensajes de error y cumplimiento de las WCAG. Cada problema se valora según su impacto en el usuario y el esfuerzo necesario para resolverlo.",
          included: [
            "Revisión de usabilidad de pantallas, navegación, formularios y flujos de usuario",
            "Revisión de maquetación, jerarquía visual, claridad del contenido y estados de error",
            "Hallazgos de accesibilidad según las WCAG: contraste, navegación por teclado, estados de foco y lectores de pantalla",
            "Pantallas anotadas con cada problema y por qué importa",
            "Lista priorizada de mejoras de la interfaz: cambios rápidos frente a cambios mayores",
          ],
          note: "Esta auditoría se centra en tu interfaz digital. Para los procesos internos de tu empresa, consulta la Auditoría de procesos y flujos de trabajo.",
          proof: "En el rediseño de I-9 y E-Verify, la tasa de finalización pasó del 69 % al 81 % tras el lanzamiento.",
          cases: [
            { label: "Flock: auditoría de accesibilidad y sistema de diseño", href: "/projects/flock-accessibility-system/" },
            { label: "Integración de I-9 y E-Verify", href: "/projects/i9-everify-integration/" },
          ],
        },
        {
          id: "mobile-app",
          title: "Diseño UI/UX de apps móviles",
          accent: "iOS y Android",
          description:
            "Pantallas móviles claras y cuidadas, que tus usuarios entienden y tus desarrolladores pueden construir. Diseño la UI/UX de apps iOS y Android en Figma a partir del flujo principal, con los estados reales (vacío, carga, error) para que el diseño funcione también en desarrollo.",
          included: [
            "Flujo de usuario y mapa de pantallas antes del diseño visual",
            "Interfaz limpia y moderna para iOS y Android",
            "Prototipo clicable en Figma",
            "Biblioteca de componentes y entrega a desarrollo",
            "Decisiones accesibles: contraste, tamaño de los elementos táctiles y tipografía legible",
          ],
        },
        {
          id: "saas-product",
          title: "Diseño UX/UI de producto y SaaS",
          accent: "sistemas de diseño y dashboards",
          description:
            "Diseño de producto de principio a fin para SaaS B2B y herramientas empresariales: flujos complejos, dashboards con muchos datos y sistemas de diseño que mantienen alineados a los equipos de producto y desarrollo.",
          included: [
            "Investigación UX, definición del problema y flujos de usuario",
            "Wireframes, prototipos e interfaz de alta fidelidad",
            "Diseño de dashboards e interfaces con muchos datos",
            "Componentes y patrones del sistema de diseño",
            "Colaboración con producto y desarrollo hasta la entrega",
          ],
          proof: "El 67 % de los usuarios que recibieron recomendaciones de Nayya acordes a su perfil contrataron un plan, y los flujos de RR. HH. rediseñados en Paychex redujeron en más de 9.000 las llamadas a soporte al año.",
          cases: [
            { label: "Integración de beneficios con IA en Nayya", href: "/projects/nayya-ai-benefits/" },
            { label: "Accesos y gestión de roles en autoservicio", href: "/benefits/" },
            { label: "Integración de I-9 y E-Verify", href: "/projects/i9-everify-integration/" },
          ],
        },
      ],
    },
    {
      id: "ai",
      eyebrow: "IA",
      title: "Adopta la IA y ponla",
      accent: "a trabajar",
      services: [
        {
          id: "process-audit",
          title: "Auditoría de procesos y flujos de trabajo",
          accent: "mejora cómo trabaja tu equipo",
          description:
            "Analizo cómo trabajan realmente tus equipos, desde el primer paso hasta el traspaso entre personas, departamentos y herramientas. Juntos detectamos cuellos de botella y tareas repetitivas, y te recomiendo dónde mejorar el proceso y dónde encaja la IA o la automatización, con una hoja de ruta priorizada.",
          included: [
            "Entrevistas con las personas implicadas para entender cómo se trabaja hoy",
            "Mapa de los procesos, herramientas, responsabilidades y traspasos actuales",
            "Cuellos de botella, retrasos, tareas repetitivas y soluciones manuales improvisadas",
            "Mejoras de proceso recomendadas, y dónde encaja o no la IA o la automatización",
            "Hoja de ruta priorizada de mejoras",
          ],
          cases: [
            { label: "Calendar Keeper: investigación sobre agendas clínicas", href: "/projects/calendar-keeper/" },
            { label: "Accesos y gestión de roles en autoservicio", href: "/benefits/" },
            { label: "Integración de I-9 y E-Verify", href: "/projects/i9-everify-integration/" },
          ],
        },
        {
          id: "ai-adoption",
          title: "Consultoría de adopción de IA",
          accent: "IA en tu trabajo diario",
          description:
            "¿Quieres que tu equipo use la IA en el día a día, pero no sabes qué herramientas elegir ni por dónde empezar? Ayudo a empresas, startups y equipos a adoptar la IA de forma práctica: presentaciones, documentos, investigación y tareas cotidianas.",
          included: [
            "Revisión de tus tareas diarias para ver dónde ahorra más tiempo la IA",
            "Recomendación de herramientas de IA según tus necesidades",
            "Flujos de trabajo asistidos por IA para contenido, presentaciones, documentos, investigación y tareas administrativas",
            "Guías de prompts y formación para el equipo",
            "Hoja de ruta de adopción priorizada",
          ],
          note: "Consultoría práctica de adopción para cualquier empresa o equipo; no incluye desarrollo de software ni de APIs.",
        },
        {
          id: "ai-implementation",
          title: "Implementación de IA y agentes de IA",
          accent: "de la idea a una solución que funciona",
          description:
            "Configuro asistentes y agentes de IA que liberan a tu equipo de las tareas repetitivas, y diseño funciones de IA dentro de productos para que las personas entiendan qué hace la IA y mantengan el control.",
          included: [
            "Configuración de agentes o asistentes de IA sencillos para tareas repetitivas",
            "Flujos de IA conectados con las herramientas que tu equipo ya usa",
            "Diseño de funciones de IA en productos: entradas claras, feedback útil, revisión y recuperación ante errores",
            "Documentación para que tu equipo pueda seguir usando y mejorando la solución",
          ],
          cases: [
            { label: "Integración de beneficios con IA en Nayya", href: "/projects/nayya-ai-benefits/" },
            { label: "Agente de crecimiento para redes sociales", href: "/social-growth-agent/" },
          ],
        },
        {
          id: "ai-images",
          title: "Generación de imágenes con IA",
          accent: "imágenes fieles a tu marca",
          description:
            "Imágenes fieles a tu marca para tu producto, sin repetir siempre las mismas fotos de stock. Creo imágenes con IA guiándome por tus colores, productos y referencias visuales, y después las reviso y selecciono para mantener la coherencia de tu marca.",
          included: [
            "Imágenes con un mismo estilo visual",
            "Dirección visual basada en los recursos y referencias de tu marca",
            "Formatos para tu web, redes sociales y marketing",
            "Guía de estilo visual para series más grandes",
          ],
          cases: [{ label: "Tienda de tazas: de bocetos en papel a 25 diseños", href: "/projects/venezuelan-mug-shop/" }],
        },
        {
          id: "ai-video",
          title: "Generación de vídeo con IA",
          accent: "clips cortos para marca y redes",
          description:
            "Vídeos cortos que dan vida a tu marca o producto en redes sociales, anuncios o tu web. Creo clips de vídeo originales con IA a partir de tu brief, los colores de tu marca y tus referencias visuales, y los reviso y edito para que tengan un aspecto coherente.",
          included: [
            "Clips de 5 a 15 segundos para marca, producto o redes sociales",
            "Vídeo vertical 9:16 u horizontal 16:9",
            "Archivos MP4 editados y listos para publicar",
            "Vídeo combinado y fotogramas de portada para series más grandes",
          ],
          note: "Solo imágenes originales: sin la imagen de personas reales ni personajes con derechos de autor.",
          cases: [{ label: "Dar vida a los sueños con IA (blog, en inglés)", href: "/blog/bringing-dreams-to-life-with-ai/" }],
        },
      ],
    },
    {
      id: "brand-presentations",
      eyebrow: "Marca y presentaciones",
      title: "Haz que tu mensaje",
      accent: "se recuerde",
      services: [
        {
          id: "pitch-deck",
          title: "Diseño de pitch decks y presentaciones",
          accent: "diapositivas claras, historia clara",
          description:
            "¿Necesitas que inversores o clientes entiendan tu startup o tu producto SaaS desde las primeras diapositivas? Convierto tu contenido en un pitch deck o una presentación clara y cuidada en Figma, con una jerarquía visual clara, texto legible y un diseño acorde a tu marca.",
          included: [
            "Estructura de diapositivas construida en torno a tu mensaje",
            "Maquetación, tipografía y jerarquía visual coherentes",
            "Gráficos o iconos cuando ayudan a contar la historia",
            "Plantilla editable para futuras presentaciones",
          ],
        },
        {
          id: "brand-identity",
          title: "Identidad de marca y diseño de logotipo",
          accent: "una imagen coherente desde el primer día",
          description:
            "¿Vas a lanzar un negocio y quieres que la gente lo reconozca y lo recuerde? Diseño un logotipo y una identidad de marca con personalidad propia, y cada propuesta parte de tus clientes y de la personalidad que quieres transmitir. Trabajo en diseño de marca y diseño gráfico desde 2014.",
          included: [
            "Propuestas de logotipo y logotipo final refinado",
            "Paleta de color y tipografía",
            "Uso básico del logotipo",
            "Identidad de marca completa con manual de marca y aplicaciones",
          ],
          cases: [
            { label: "Protecta: marca y web bilingüe", href: "/projects/protecta/" },
            { label: "Classical Word: marca y tríptico editorial", href: "/classical-word/" },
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
      text: "Vais a lanzar un producto, una web o una marca y necesitáis que se vea claro y fiable desde el principio.",
      services: [
        { label: "Diseño y desarrollo de landing pages", href: "#landing-page" },
        { label: "Diseño de pitch decks y presentaciones", href: "#pitch-deck" },
        { label: "Identidad de marca y diseño de logotipo", href: "#brand-identity" },
      ],
    },
    {
      title: "Equipos de producto y SaaS",
      text: "Queréis mejorar un producto existente, simplificar flujos complejos o hacer la interfaz más accesible.",
      services: [
        { label: "Auditoría UX", href: "#ux-audit" },
        { label: "Diseño UX/UI de producto y SaaS", href: "#saas-product" },
        { label: "Diseño UI/UX de apps móviles", href: "#mobile-app" },
      ],
    },
    {
      title: "Empresas y equipos",
      text: "Queréis revisar cómo funciona hoy el negocio y ver dónde puede ahorrar tiempo la IA en las tareas diarias.",
      services: [
        { label: "Auditoría de procesos y flujos de trabajo", href: "#process-audit" },
        { label: "Consultoría de adopción de IA", href: "#ai-adoption" },
        { label: "Implementación de IA y agentes de IA", href: "#ai-implementation" },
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
    "Greddys Martinez es diseñadora de producto sénior y diseñadora UX/UI afincada en Málaga, y trabaja en remoto con clientes de todo el mundo, en español y en inglés. Ofrece servicios de diseño UX/UI para webs, apps móviles y productos SaaS B2B, diseño y desarrollo de landing pages en Figma y React, auditorías UX y de accesibilidad, y diseño de producto con sistemas de diseño y dashboards.",
    "Para empresas y equipos, realiza auditorías de procesos y flujos de trabajo internos, ofrece consultoría de adopción de IA para incorporar la IA al trabajo diario, como presentaciones, documentos o investigación, e implementa soluciones de IA y agentes de IA. También diseña pitch decks y presentaciones, identidad de marca y logotipos, y crea imágenes y vídeos con IA.",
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
      a: "Greddys Martinez ofrece servicios de diseño UX/UI para webs, apps móviles y productos SaaS, diseño y desarrollo de landing pages, auditorías UX y de accesibilidad, diseño UX/UI de producto y SaaS, auditorías de procesos y flujos de trabajo, consultoría de adopción de IA, implementación de IA y agentes de IA, diseño de pitch decks y presentaciones, identidad de marca y logotipos, y generación de imágenes y vídeos con IA.",
    },
    {
      q: "¿Cómo empezamos?",
      a: "Reserva una llamada de 20 minutos o escríbeme desde la página de contacto. Cuéntame qué necesitas y te propongo la mejor forma de abordarlo.",
    },
    {
      q: "¿Solo diseñas o también desarrollas?",
      a: "Las dos cosas. Diseño en Figma y también desarrollo webs y front-end en React, con desarrollo asistido por IA. En las landing pages, lo que apruebas es lo que se publica.",
    },
    {
      q: "¿Qué diferencia hay entre una auditoría UX y una auditoría de procesos?",
      a: "Una auditoría UX revisa la interfaz de tu web o app: usabilidad y accesibilidad según las WCAG. Una auditoría de procesos y flujos de trabajo revisa cómo trabajan tus equipos: procesos, traspasos, cuellos de botella y tareas repetitivas, y dónde encaja la IA o la automatización.",
    },
    {
      q: "¿Qué incluye la consultoría de adopción de IA?",
      a: "La consultoría de adopción de IA ayuda a tu equipo a usar la IA en el trabajo diario. Incluye una revisión de tus tareas diarias, recomendaciones de herramientas de IA, flujos asistidos por IA para presentaciones, documentos, investigación y tareas administrativas, guías de prompts, formación del equipo y una hoja de ruta de adopción priorizada.",
    },
    {
      q: "¿La consultoría de adopción de IA es solo para empresas tecnológicas?",
      a: "No. Sirve para cualquier empresa, startup o equipo que quiera usar la IA en su día a día, por ejemplo en presentaciones, documentos, investigación y tareas administrativas.",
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
    "landing-page": "Web bilingüe de Protecta mostrada en un portátil y un móvil",
    "ux-audit": "Componentes, colores y estados de accesibilidad del sistema de diseño Flock",
    "mobile-app": "Experiencia de beneficios de Nayya mostrada en un móvil",
    "saas-product": "Recomendaciones de beneficios con IA de Nayya mostradas en un portátil",
    "process-audit": "Mapa del flujo de programación de agendas de Calendar Keeper",
    "ai-implementation": "Conversación con el asistente de IA de Nayya que ayuda a un empleado con sus beneficios",
    "ai-images": "Diseños de tazas con temática venezolana creados con ayuda de IA",
    "ai-video": "Fotograma de un vídeo generado con IA: un dragón sobre una ciudad en llamas",
    "brand-identity": "Tríptico del instituto de árabe Classical Word",
  },
  toolTasks: ["Presentaciones", "Documentos", "Investigación", "Tareas administrativas"],
};

export const servicesCopy: Record<ServicesLocale, ServicesCopy> = { en, es };

export function getServicesCopy(language: string): ServicesCopy {
  return language === "es" ? es : en;
}
