import type { BlogPostSummary } from "./blog-posts";

export const HUMAN_ARTICLE_SLUG = "this-year-i-want-to-be-human";
export const HUMAN_ARTICLE_ES_SLUG = "este-ano-quiero-ser-humana";
export const HUMAN_ARTICLE_PATH = "/blog/" + HUMAN_ARTICLE_SLUG;
export const HUMAN_ARTICLE_DATE = "2026-12-29";
export const HUMAN_ARTICLE_IMAGE = "/blog/this-year-i-want-to-be-human.jpg";
export const HUMAN_ARTICLE_CARD_GIF = "/blog/this-year-i-want-to-be-human.gif";
export const HUMAN_ARTICLE_GIF = "/blog/this-year-i-want-to-be-human-square.gif";
export const HUMAN_ARTICLE_STILL = "/blog/this-year-i-want-to-be-human-still.jpg";

export const HUMAN_SOURCES = {
  wef: "https://www.weforum.org/publications/the-future-of-jobs-report-2025/",
  ilo: "https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure",
};

export type HumanArticleLocale = "en" | "es";

export const humanArticleCopy = {
  en: {
    title: "This Year, I Want to Be Human.",
    metaTitle: "This Year, I Want to Be Human | AI & the Future of Work",
    description: "Product designer Greddys Martinez reflects on AI, the changing job market, career growth and what it means to start again in 2027.",
    date: "December 29, 2026",
    read: "2 min read",
    type: "Article",
    byline: "Greddys Martinez · Senior Product Designer",
    intro: "The world of work is changing, and it won't stop in 2027.",
    factsA: "The World Economic Forum estimates that employers expect 39% of workers’ existing skills to change by 2030.",
    factsB: "The International Labour Organization also found that one in four workers is in an occupation with some exposure to generative AI, with job transformation more likely than outright replacement.",
    question: "But what if we looked at these changes from a different perspective?",
    paragraphs: [
      "A new challenge can introduce us to people we would never have met, skills we didn’t know we had, and possibilities we hadn’t imagined for ourselves.",
      "As a product designer working with AI, I’m learning that the tools will keep changing, but understanding what people need, asking better questions and exercising human judgment still matter.",
      "This past year taught me that we’re often stronger than we think. Yet we spend so much time looking at other people’s achievements online that we forget how much time, uncertainty and effort it took them to get there.",
      "So this year, I want to give myself permission to learn, to change direction, and to start again when I need to.",
      "Because starting over doesn’t mean I’ve failed. And I don’t want to measure my growth against someone else’s timeline.",
    ],
    closing: "This year, I want to be human.",
    alt: "The words ‘This year, I want to be’ appear one by one on a warm ivory background, ending with ‘human.’ in large burgundy italic lettering.",
    sources: "Sources",
    more: "More about my work",
    bio: "I’m a senior product designer focused on AI experiences, enterprise UX and accessibility. If you’re curious about how I work, you can explore my case studies.",
    project: "AI benefits recommendations: Paychex × Nayya",
    resume: "View my résumé",
    contact: "Get in touch",
    home: "Home",
    blog: "Blog",
    back: "Read in Spanish",
    play: "Play animation",
    pause: "Pause animation",
    keywords: ["future of work", "AI and employment", "career growth", "career transitions", "human-centered AI", "product design careers", "senior product designer", "UX design", "AI product design", "recruitment"],
  },
  es: {
    title: "Este año, quiero ser humana.",
    metaTitle: "Este año, quiero ser humana | La IA y el futuro del trabajo",
    description: "Greddys Martínez, diseñadora de producto, reflexiona sobre la IA, el mercado laboral, el crecimiento profesional y volver a empezar en 2027.",
    date: "29 de diciembre de 2026",
    read: "2 min de lectura",
    type: "Artículo",
    byline: "Greddys Martínez · Diseñadora sénior de producto",
    intro: "El mundo laboral está cambiando, y no va a dejar de hacerlo en 2027.",
    factsA: "Según el Foro Económico Mundial, los empleadores esperan que el 39 % de las habilidades actuales de los trabajadores cambien de aquí a 2030.",
    factsB: "La Organización Internacional del Trabajo también descubrió que uno de cada cuatro trabajadores está en una ocupación con algún grado de exposición a la IA generativa, y que es más probable que los empleos se transformen a que desaparezcan por completo.",
    question: "Pero ¿y si miráramos estos cambios desde otra perspectiva?",
    paragraphs: [
      "Un nuevo reto puede acercarnos a personas que nunca habríamos conocido, habilidades que no sabíamos que teníamos y posibilidades que no habíamos imaginado para nosotros mismos.",
      "Como diseñadora de producto que trabaja con IA, estoy aprendiendo que las herramientas seguirán cambiando, pero comprender lo que las personas necesitan, hacer mejores preguntas y aplicar el criterio humano sigue siendo importante.",
      "Este año me enseñó que muchas veces somos más fuertes de lo que creemos. Sin embargo, pasamos tanto tiempo viendo los logros de los demás en internet que olvidamos cuánto tiempo, incertidumbre y esfuerzo les llevó llegar hasta allí.",
      "Por eso, este año quiero darme permiso para aprender, cambiar de rumbo y volver a empezar cuando lo necesite.",
      "Porque empezar de nuevo no significa que haya fracasado. Y no quiero medir mi crecimiento según los tiempos de los demás.",
    ],
    closing: "Este año, quiero ser humana.",
    alt: "Animación en inglés: las palabras «This year, I want to be» aparecen una a una y terminan con «human.» en grandes letras granates. En español: «Este año, quiero ser humana».",
    sources: "Fuentes",
    more: "Más sobre mi trabajo",
    bio: "Soy diseñadora sénior de producto, especializada en experiencias con IA, UX para productos empresariales y accesibilidad. Si te interesa conocer cómo trabajo, puedes explorar mis casos de estudio.",
    project: "Recomendaciones de beneficios con IA: Paychex × Nayya",
    resume: "Ver mi currículum",
    contact: "Contactar",
    home: "Inicio",
    blog: "Blog",
    back: "Leer en inglés",
    play: "Reproducir animación",
    pause: "Pausar animación",
    keywords: ["futuro del trabajo", "IA y empleo", "crecimiento profesional", "cambio de carrera", "IA centrada en las personas", "diseño de producto", "diseñadora sénior de producto", "diseño UX", "diseño de productos con IA", "selección de talento"],
  },
} as const;

export function humanArticlePath(locale: HumanArticleLocale) {
  return locale === "es" ? "/es/blog/" + HUMAN_ARTICLE_ES_SLUG + "/" : HUMAN_ARTICLE_PATH + "/";
}

export const HUMAN_ARTICLE_SUMMARY: BlogPostSummary = {
  slug: HUMAN_ARTICLE_SLUG,
  title: humanArticleCopy.en.title,
  description: humanArticleCopy.en.description,
  publishedAt: HUMAN_ARTICLE_DATE,
  date: humanArticleCopy.en.date,
  type: "Article",
  time: "2 min",
  published: true,
  homeLine: "Starting over doesn’t mean I’ve failed. Progress is human, and it takes time.",
  cover: { src: HUMAN_ARTICLE_CARD_GIF, alt: humanArticleCopy.en.alt },
};
