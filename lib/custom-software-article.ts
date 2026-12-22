// A single independently translated article; the existing blog stays English-first.
import { SOFTWARE_ARTICLE_SLUG } from "./custom-software-article-route";
export { SOFTWARE_ARTICLE_SLUG, SOFTWARE_ARTICLE_PATH } from "./custom-software-article-route";
export const SOFTWARE_ARTICLE_DATE = "2026-12-22";
export const SOFTWARE_ARTICLE_IMAGE = "/images/projects/protecta/hero-banner.png";
export type ArticleLocale = "en" | "es";
export type Section = { heading: string; paragraphs: string[]; list?: string[]; examples?: { title: string; url: string; body: string }[]; evidence?: { prefix: string; label: string; url: string } };
export type ArticleCopy = {
  title: string; description: string; type: string; date: string; time: string; intro: string;
  sections: Section[]; ctaTitle: string; ctaBody: string; ctaButton: string; portfolioButton: string;
  home: string; blog: string; breadcrumb: string; byline: string; coverAlt: string;
};
export const softwareArticle: Record<ArticleLocale, ArticleCopy> = {
  "en": {
    "title": "Custom Software Development in Fuengirola: From Idea to Launch",
    "description": "I help teams and businesses in Fuengirola and Málaga take digital products from idea to launch, combining product design, development, accessibility and practical AI.",
    "type": "Article",
    "date": "December 22, 2026",
    "time": "5 min read",
    "intro": "If you need custom software in Fuengirola, you may not need a full agency or a team of separate specialists. You may need someone who understands the problem, designs the solution, builds it and takes responsibility for getting it launched. I'm Greddys Martinez, a Senior Product Designer and design engineer based in Fuengirola, Málaga, with more than ten years of international product design experience. That's how I work.",
    "sections": [
      {
        "heading": "What services can I provide?",
        "paragraphs": [
          "I help businesses and product teams turn an idea or an existing problem into usable software. My work goes beyond visual design or a front-end handoff: depending on your project, I can take responsibility for the work from research and strategy to design, development, testing and launch.",
          "I bring design and engineering together, so decisions about the experience, technical feasibility and business needs happen throughout the project, not in separate conversations."
        ],
        "list": [
          "Custom web applications and websites built around your business needs.",
          "Product strategy, UX research, workflows, prototypes and product design.",
          "Design systems, reusable components and accessibility improvements.",
          "AI-assisted experiences and workflows, where AI genuinely adds value and users can understand and trust the outcome.",
          "Development, testing, technical handoff and launch support, depending on the project's scope."
        ]
      },
      {
        "heading": "How do I work with clients?",
        "paragraphs": [
          "I start by understanding what you want to achieve, who will use the product and what already exists. Then I help define the scope, identify the most valuable opportunities and agree on milestones and deliverables.",
          "I don't wait for a perfect brief. Part of my role is to notice what hasn't been considered yet: unclear workflows, accessibility gaps, assumptions, edge cases and risks that could slow down a release. I share them early, propose options and explain the trade-offs so we can decide together.",
          "Throughout the project, I keep the work organized and the timing visible. You know what I'm working on, what decisions are needed and what comes next. I use AI to support research, prototyping and development when appropriate, but I review the work and take responsibility for its quality."
        ],
        "evidence": {
          "prefix": "People I have worked with have highlighted my proactive approach, communication, strategic execution and accessibility work in the",
          "label": "recommendations on my LinkedIn profile",
          "url": "https://www.linkedin.com/in/greddysmartinez/"
        }
      },
      {
        "heading": "Can I work independently or within an existing team?",
        "paragraphs": [
          "Yes. I can take ownership of a clearly scoped project independently or join an existing team alongside product managers, engineers, researchers and stakeholders. If you already have a design system or codebase, I can work within those standards and improve them where needed rather than starting over.",
          "For larger or specialist requirements, I discuss the right division of responsibilities with you before committing. The aim is to fit the work to the project, not to sell you a team or a fixed process you don't need."
        ]
      },
      {
        "heading": "What kind of work have I delivered?",
        "paragraphs": [
          "I work across both business-facing projects and complex enterprise products. Here are four examples of where design, technical thinking and measurable outcomes come together:"
        ],
        "examples": [
          {
            "title": "Protecta",
            "url": "/projects/protecta/",
            "body": "I researched, designed and developed a bilingual brand and website, built reusable components, carried out accessibility quality checks and deployed the project."
          },
          {
            "title": "Nayya AI Benefits Integration",
            "url": "/projects/nayya-ai-benefits/",
            "body": "Over a six-month project, I designed how users moved from Paychex Flex into an AI-powered benefits recommendation experience. After launch, 67% of users who received recommendations that matched their needs enrolled in a plan."
          },
          {
            "title": "Paychex Self-Service Access and Role Management",
            "url": "/benefits/",
            "body": "I helped replace a manual permissions workflow with a centralized self-service experience, reducing processing time by 72%."
          },
          {
            "title": "Flock Accessibility & Design System Audit",
            "url": "/projects/flock-accessibility-system/",
            "body": "I led an accessibility audit and helped unify reusable design-system patterns, improving consistency and collaboration between design and development."
          }
        ]
      },
      {
        "heading": "How do scope, cost and timeline work?",
        "paragraphs": [
          "Affordable software development starts with understanding what is worth building. I don't quote an arbitrary price before seeing the problem, its complexity, integrations and the work required. Together, we can prioritize the essentials, agree on milestones and make cost and timing expectations explicit.",
          "If your budget is limited, I would rather help you identify a useful first release and plan improvements in stages than promise an oversized product. A clear scope protects your budget and gives us a way to evaluate whether the work is solving the problem."
        ]
      },
      {
        "heading": "Why work with an independent design engineer instead of a traditional agency?",
        "paragraphs": [
          "An agency can be a good fit for a project that requires many specialist disciplines or a large delivery team. Working directly with an independent design engineer makes sense when you want a close collaboration, a clear point of accountability and someone who connects product decisions with implementation.",
          "I can bring experience from international enterprise teams while keeping the collaboration personal and practical. What matters is that you understand what you're investing in and that the result is useful, accessible and ready for the people who need it."
        ]
      }
    ],
    "ctaTitle": "Have a project in mind?",
    "ctaBody": "Tell me what you're trying to achieve, whether you're starting from scratch or improving an existing product. We can discuss the scope, your budget and the next steps.",
    "ctaButton": "Get in touch",
    "portfolioButton": "Explore my work",
    "home": "Home",
    "blog": "Blog",
    "breadcrumb": "Breadcrumb",
    "byline": "By Greddys Martinez",
    "coverAlt": "Protecta brand and responsive website shown on a laptop and phone"
  },
  "es": {
    "title": "Desarrollo de software a medida en Fuengirola: de la idea al lanzamiento",
    "description": "Ayudo a empresas y equipos de Fuengirola y Málaga a llevar sus productos digitales de la idea al lanzamiento, combinando diseño de producto, desarrollo, accesibilidad e IA.",
    "type": "Artículo",
    "date": "22 de diciembre de 2026",
    "time": "5 min de lectura",
    "intro": "Si necesitas desarrollar software a medida en Fuengirola, quizá no haga falta contratar una agencia completa ni un equipo de especialistas por separado. Tal vez necesites a alguien que entienda el problema, diseñe la solución, la desarrolle y se responsabilice de ponerla en marcha. Soy Greddys Martinez, diseñadora sénior de producto e ingeniera de diseño de producto digital en Fuengirola, Málaga, con más de diez años de experiencia internacional en diseño de producto. Así es como trabajo.",
    "sections": [
      {
        "heading": "¿Qué servicios puedo ofrecerte?",
        "paragraphs": [
          "Ayudo a empresas y equipos de producto a convertir una idea o un problema existente en software útil. Mi trabajo va más allá del diseño visual o de entregar una interfaz para su desarrollo: según el proyecto, puedo responsabilizarme de todo el proceso, desde la investigación y la estrategia hasta el diseño, el desarrollo, las pruebas y el lanzamiento.",
          "Combino diseño e ingeniería para que las decisiones sobre la experiencia, la viabilidad técnica y las necesidades del negocio se tomen durante todo el proyecto, no en conversaciones aisladas."
        ],
        "list": [
          "Aplicaciones web y páginas web a medida, adaptadas a las necesidades de tu negocio.",
          "Estrategia de producto, investigación UX, flujos de trabajo, prototipos y diseño de producto.",
          "Sistemas de diseño, componentes reutilizables y mejoras de accesibilidad.",
          "Experiencias y flujos de trabajo asistidos por IA, cuando aporten valor real y las personas puedan comprender el resultado y confiar en él.",
          "Desarrollo, pruebas, documentación para el equipo y apoyo en el lanzamiento, según el alcance del proyecto."
        ]
      },
      {
        "heading": "¿Cómo trabajo con mis clientes?",
        "paragraphs": [
          "Empiezo por comprender qué quieres conseguir, quién utilizará el producto y qué existe actualmente. Después ayudo a definir el alcance, identificar las oportunidades de mayor valor y acordar hitos y entregables.",
          "No espero a tener un documento de requisitos perfecto. Parte de mi trabajo consiste en detectar lo que todavía no se ha tenido en cuenta: flujos poco claros, problemas de accesibilidad, suposiciones, casos límite y riesgos que podrían retrasar el lanzamiento. Los comparto cuanto antes, propongo alternativas y explico sus ventajas e inconvenientes para que podamos decidir juntos.",
          "Durante el proyecto mantengo el trabajo organizado y los plazos visibles. Sabes en qué estoy trabajando, qué decisiones hacen falta y cuál es el siguiente paso. Utilizo la IA como apoyo a la investigación, el prototipado y el desarrollo cuando tiene sentido, pero reviso el trabajo y me responsabilizo de su calidad."
        ],
        "evidence": {
          "prefix": "Personas con las que he trabajado han destacado mi iniciativa, comunicación, capacidad de ejecución estratégica y trabajo en accesibilidad en las",
          "label": "recomendaciones de mi perfil de LinkedIn",
          "url": "https://es.linkedin.com/in/greddysmartinez/es"
        }
      },
      {
        "heading": "¿Puedo trabajar de forma independiente o dentro de un equipo existente?",
        "paragraphs": [
          "Sí. Puedo asumir la responsabilidad de un proyecto con un alcance bien definido o integrarme en un equipo existente junto a responsables de producto, desarrolladores, investigadores y otros colaboradores. Si ya tienes un sistema de diseño o una base de código, puedo respetar esos estándares y mejorarlos cuando sea necesario, en lugar de empezar de cero.",
          "Para necesidades más amplias o especializadas, acordamos de antemano cómo repartir las responsabilidades. Se trata de adaptar el trabajo al proyecto, no de venderte un equipo o un proceso fijo que no necesitas."
        ]
      },
      {
        "heading": "¿Qué tipo de proyectos he realizado?",
        "paragraphs": [
          "Trabajo tanto en proyectos para empresas como en productos empresariales complejos. Estos son cuatro ejemplos en los que se unen el diseño, el criterio técnico y resultados medibles:"
        ],
        "examples": [
          {
            "title": "Protecta",
            "url": "/es/projects/protecta/",
            "body": "Investigué, diseñé y desarrollé una marca y una página web bilingüe, construí componentes reutilizables, realicé comprobaciones de accesibilidad y publiqué el proyecto."
          },
          {
            "title": "Integración de beneficios con IA (Nayya)",
            "url": "/es/projects/nayya-ai-benefits/",
            "body": "Durante un proyecto de seis meses diseñé la transición de los usuarios de Paychex Flex hacia una experiencia de recomendaciones de beneficios impulsada por IA. Tras el lanzamiento, el 67 % de los usuarios que recibieron recomendaciones ajustadas a sus necesidades se inscribieron en un plan."
          },
          {
            "title": "Acceso de autoservicio y gestión de roles (Paychex)",
            "url": "/es/benefits/",
            "body": "Ayudé a sustituir un proceso manual de gestión de permisos por una experiencia de autoservicio centralizada, reduciendo el tiempo de procesamiento un 72 %."
          },
          {
            "title": "Auditoría de accesibilidad y unificación del sistema de diseño de Flock",
            "url": "/es/projects/flock-accessibility-system/",
            "body": "Lideré una auditoría de accesibilidad y ayudé a unificar los patrones reutilizables del sistema de diseño, mejorando la coherencia y la colaboración entre diseño y desarrollo."
          }
        ]
      },
      {
        "heading": "¿Cómo definimos el alcance, el coste y los plazos?",
        "paragraphs": [
          "El desarrollo de software a un precio razonable empieza por entender qué merece la pena construir. No doy un presupuesto arbitrario sin conocer el problema, su complejidad, las integraciones y el trabajo necesario. Podemos priorizar lo esencial, acordar hitos y dejar claras las expectativas sobre el coste y los plazos.",
          "Si tienes un presupuesto ajustado, prefiero ayudarte a identificar una primera versión útil y planificar las mejoras por etapas antes que prometer un producto demasiado ambicioso. Un alcance claro protege tu presupuesto y nos permite comprobar si el trabajo está resolviendo el problema."
        ]
      },
      {
        "heading": "¿Por qué trabajar con una profesional independiente que combina diseño e ingeniería en lugar de una agencia tradicional?",
        "paragraphs": [
          "Una agencia puede ser una buena opción para un proyecto que requiere muchas especialidades o un equipo de ejecución amplio. Trabajar directamente con una profesional independiente que combina diseño e ingeniería tiene sentido cuando buscas una colaboración cercana, una responsable clara y alguien que conecte las decisiones de producto con su implementación.",
          "Puedo aportar experiencia en equipos internacionales de productos empresariales sin perder una colaboración personal y práctica. Lo importante es que entiendas en qué estás invirtiendo y que el resultado sea útil, accesible y esté listo para las personas que lo necesitan."
        ]
      }
    ],
    "ctaTitle": "¿Tienes un proyecto en mente?",
    "ctaBody": "Cuéntame qué quieres conseguir, tanto si estás empezando desde cero como si quieres mejorar un producto existente. Podemos hablar del alcance, tu presupuesto y los siguientes pasos.",
    "ctaButton": "Ponte en contacto",
    "portfolioButton": "Explora mis proyectos",
    "home": "Inicio",
    "blog": "Blog",
    "breadcrumb": "Ruta de navegación",
    "byline": "Por Greddys Martinez",
    "coverAlt": "Identidad visual y página web adaptable de Protecta en un portátil y un móvil"
  }
};
export const softwareArticleSummary = {
  slug: SOFTWARE_ARTICLE_SLUG, type: "Article", time: "5 min", publishedAt: SOFTWARE_ARTICLE_DATE, published: true,
  date: softwareArticle.en.date, title: softwareArticle.en.title, description: softwareArticle.en.description,
  cover: {src: SOFTWARE_ARTICLE_IMAGE, alt: softwareArticle.en.coverAlt},
};
