import type { Metadata } from "next";
import type { Language } from "@/lib/i18n/language-context";
import { getAbsoluteUrl } from "@/lib/seo";

export const personalCases = {
  portfolio: {
    slug: "personal-portfolio",
    asset: "portfolio",
    animated: true,
    mediaWidth: 800,
    mediaHeight: 640,
    label: "Personal Portfolio",
    title: "Designing my portfolio directly in code",
    summary: "I used an existing component library and AI agents to design, build, and launch a portfolio that makes my product decisions easy to explore.",
    role: "Product design & front-end development",
    stat: "4 days",
    statLabel: "from concept to launch",
    project: "https://greddys.com/",
    cta: "Explore the live portfolio",
    mediaLabel: "Animated walkthrough of the portfolio homepage and project cards",
    sections: [
      { title: "The challenge", body: "A gallery can show what a designer made. I wanted my portfolio to show how I think: what problem I started with, what trade-offs I made, and what changed after launch. A recruiter should be able to scan the work quickly, while a hiring manager should be able to follow the decisions behind it." },
      { title: "My role", body: "I owned the project from content structure and visual design through implementation and launch. I used AI agents to help organize the material, explore layouts, and speed up implementation. I decided what each project needed to show." },
      { title: "Design & build", body: "I started with an existing component library so I could spend my time on how people would find and read the work. I adapted the components to give each project a clear entry point, then used the full case study to explain the decisions and outcomes. Because I can read and edit code, I iterated directly in the browser. I could see how the cards worked together without maintaining a separate Figma mockup." },
      { title: "Results & learnings", body: "I designed, built, and launched the portfolio in four days. Working directly in code let me make layout decisions against a real page instead of recreating those decisions after a separate design pass." },
    ],
  },
  shop: {
    slug: "venezuelan-mug-shop",
    asset: "mug-shop",
    animated: true,
    mediaWidth: 800,
    mediaHeight: 640,
    label: "Venezuelan Mug Shop",
    title: "From paper sketches to 25 mug designs",
    summary: "I turned sketches of the things I missed about Venezuela into a print-on-demand shop, from researching fulfillment to publishing the storefront.",
    role: "Illustration, market research & e-commerce",
    stat: "8 hours",
    statLabel: "to launch with 25 mug designs",
    project: "https://shop.greddys.com/",
    cta: "Visit the live shop",
    mediaLabel: "Animated walkthrough of the Venezuelan mug shop and its collections",
    sections: [
      { title: "The idea", body: "I started with the things I missed about Venezuela: the bridge in Maracaibo, the string around a hallaca, the little figures in a Christmas pesebre. I wanted to put those details on a mug someone could reach for every morning." },
      { title: "Research & decisions", body: "I’d sold mugs and T-shirts in Venezuela before, so I knew the work didn’t end with the illustration. I used AI agents to help compare similar products, printing costs, how orders would be fulfilled, and where I could ship. I chose Fourthwall and connected it to my existing domain through GoDaddy, keeping the shop separate from my portfolio." },
      { title: "Design & build", body: "I photographed my paper sketches and used AI to help turn them into designs I could refine. I checked how the artwork wrapped near the handle and how the illustrations read at different mug sizes. Some decisions came down to one detail: if the hallaca looked like a tamal, it went back to the sketch. I organized the shop into collections so people could find the cities, foods, and traditions they recognized." },
      { title: "Results & next steps", body: "I launched the shop in eight hours with 25 mug designs. That measures what I shipped, not what sold. The next question is whether the stories behind the designs can bring people to the shop without paid ads." },
    ],
  },
  books: {
    slug: "venezuelan-coloring-books",
    asset: "venezuelan-books",
    label: "Venezuelan Coloring Books",
    title: "Illustrating Venezuela, one page at a time",
    summary: "I designed and published a series of coloring books that make Venezuelan places and traditions something you can explore with a pencil.",
    role: "Research, illustration, editorial design & self-publishing",
    stat: "Print series",
    statLabel: "from research to paperback",
    project: "https://www.amazon.es/dp/B0HTCP5FG5",
    cta: "See Viaja a Caracas on Amazon",
    mediaLabel: "The illustrated Viaja a Maracaibo cover beside a black-and-white coloring page featuring the Rafael Urdaneta Bridge",
    mediaWidth: 1200,
    mediaHeight: 675,
    sections: [
      { title: "The idea", body: "When I think of Caracas, I think of the Ávila rising behind the city. I wanted people who grew up with that view, and children seeing it for the first time, to be able to spend a little time there on the page. I started with recognizable places and traditions, not a generic picture of Venezuela." },
      { title: "Research & illustration", body: "For each book I choose what belongs in the story, look at references, and work out what a reader should recognize at a glance. I use AI to help explore and refine selected illustrations, but I make the editorial decisions and review details against references. The line art needs to stay simple enough to color without losing what makes the place recognizable." },
      { title: "Design & production", body: "I built a repeatable layout for the interiors and covers so the books can feel like a series without looking interchangeable. I check line weight, margins, and how the pages sit opposite each other, then prepare the cover and interior separately for print and review the proofs in Amazon KDP." },
      { title: "What shipped & what’s next", body: "The series includes published paperbacks such as Viaja a Caracas and Viaja a Barquisimeto. I’m continuing the series and testing how clearly cover images and real interior samples explain what readers will get." },
    ],
  },
} as const;

type SourcePersonalCase = (typeof personalCases)[keyof typeof personalCases];
type LocalizedFields = Record<"label" | "title" | "summary" | "role" | "stat" | "statLabel" | "cta" | "mediaLabel", string> & {
  sections: readonly { title: string; body: string }[];
};
export type PersonalCase = Omit<SourcePersonalCase, keyof LocalizedFields> & LocalizedFields & { animated?: boolean };
const spanishCases: Record<keyof typeof personalCases, LocalizedFields> = {
  "portfolio": {
    "label": "Portafolio personal",
    "title": "Diseñé mi portafolio directamente en código",
    "summary": "Usé una biblioteca de componentes existente y agentes de IA para diseñar, desarrollar y publicar un portafolio que permite entender cómo tomo decisiones de producto.",
    "role": "Diseño de producto y desarrollo frontend",
    "stat": "4 días",
    "statLabel": "de la idea a la publicación",
    "cta": "Explorar el portafolio",
    "mediaLabel": "Recorrido animado por la página de inicio y las tarjetas de proyectos del portafolio",
    "sections": [
      {
        "title": "El reto",
        "body": "Una galería puede mostrar el resultado de un diseño. Yo quería que mi portafolio mostrara también cómo llegué a él: de qué problema partí, qué alternativas descarté y qué cambió después del lanzamiento. Quería que una persona de selección pudiera revisar el trabajo rápidamente y que un responsable de diseño pudiera seguir el razonamiento en detalle."
      },
      {
        "title": "Mi papel",
        "body": "Me encargué de todo el proyecto, desde la estructura del contenido y el diseño visual hasta la implementación y la publicación. Usé agentes de IA para ordenar el material, explorar composiciones y agilizar el desarrollo. Yo decidí qué debía contar cada proyecto."
      },
      {
        "title": "Diseño y desarrollo",
        "body": "Partí de una biblioteca de componentes existente para centrarme en cómo se encuentra y se lee el trabajo. Adapté los componentes para que cada proyecto tuviera una entrada clara y reservé el caso completo para explicar decisiones y resultados. Como puedo trabajar con el código, iteré directamente en el navegador y comprobé cómo funcionaban juntas las tarjetas sin mantener una maqueta aparte en Figma."
      },
      {
        "title": "Resultados y aprendizajes",
        "body": "Diseñé, desarrollé y publiqué el portafolio en cuatro días. Trabajar directamente en código me permitió decidir sobre una página real sin tener que repetir esas decisiones al pasar del diseño a la implementación."
      }
    ]
  },
  "shop": {
    "label": "Tienda de tazas venezolanas",
    "title": "Del papel a 25 diseños de tazas",
    "summary": "Convertí bocetos de lo que echaba de menos de Venezuela en una tienda de impresión bajo demanda. Investigué cómo producir y enviar los pedidos y publiqué la tienda.",
    "role": "Ilustración, investigación de mercado y comercio electrónico",
    "stat": "8 horas",
    "statLabel": "para lanzar la tienda con 25 diseños",
    "cta": "Visitar la tienda",
    "mediaLabel": "Recorrido animado por la tienda de tazas venezolanas y sus colecciones",
    "sections": [
      {
        "title": "La idea",
        "body": "Empecé por las cosas que echaba de menos de Venezuela: el puente de Maracaibo, el hilo con el que se amarra una hallaca y las figuritas del pesebre. Quería llevar esos detalles a una taza que alguien pudiera usar todas las mañanas."
      },
      {
        "title": "Investigación y decisiones",
        "body": "Ya había vendido tazas y camisetas en Venezuela, así que sabía que el trabajo no terminaba con la ilustración. Usé agentes de IA para comparar productos similares, costes de impresión, gestión de pedidos y destinos de envío. Elegí Fourthwall y lo conecté a mi dominio con GoDaddy, manteniendo la tienda separada del portafolio."
      },
      {
        "title": "Diseño y desarrollo",
        "body": "Fotografié mis bocetos y usé IA para convertirlos en diseños que pudiera refinar. Revisé cómo se adaptaban alrededor del asa y a distintos tamaños de taza. A veces todo dependía de un detalle: si la hallaca parecía un tamal, volvía al boceto. Organicé la tienda en colecciones para que fuera fácil encontrar ciudades, comidas y tradiciones conocidas."
      },
      {
        "title": "Resultados y próximos pasos",
        "body": "Lancé la tienda en ocho horas con 25 diseños. Esa cifra mide lo que publiqué, no lo que vendí. El siguiente paso es comprobar si las historias detrás de las ilustraciones pueden atraer visitas sin publicidad pagada."
      }
    ]
  },
  "books": {
    "label": "Libros de Venezuela para colorear",
    "title": "Ilustrar Venezuela, página a página",
    "summary": "Diseñé y publiqué una colección de libros para recorrer con lápices de colores los lugares y tradiciones de Venezuela.",
    "role": "Investigación, ilustración, diseño editorial y autopublicación",
    "stat": "Colección impresa",
    "statLabel": "de la investigación al libro",
    "cta": "Ver Viaja a Caracas en Amazon",
    "mediaLabel": "Portada ilustrada de Viaja a Maracaibo junto a una página para colorear con el puente Rafael Urdaneta",
    "sections": [
      {
        "title": "La idea",
        "body": "Cuando pienso en Caracas, pienso en el Ávila detrás de la ciudad. Quería que quienes crecieron con esa vista y quienes la conocen por primera vez pudieran pasar un rato allí, lápiz en mano. Empecé por lugares y tradiciones reconocibles."
      },
      {
        "title": "Investigación e ilustración",
        "body": "Decido qué incluir en cada libro, busco referencias y reviso qué debería reconocerse de un vistazo. Uso IA para explorar y refinar algunas ilustraciones, pero tomo las decisiones editoriales y compruebo los detalles con las referencias."
      },
      {
        "title": "Diseño y producción",
        "body": "Creé una estructura común para interiores y cubiertas sin hacer que todos los libros se vieran iguales. Reviso márgenes, grosor del trazo y orden de páginas, y preparo los dos archivos por separado para comprobarlos en Amazon KDP."
      },
      {
        "title": "Publicación y próximos pasos",
        "body": "La colección incluye libros impresos como Viaja a Caracas y Viaja a Barquisimeto. Sigo ampliándola y probando si las portadas y las muestras explican bien lo que incluye cada título."
      }
    ]
  }
};

export function getPersonalCases(language: Language): Record<keyof typeof personalCases, PersonalCase> {
  if (language !== "es") return personalCases;
  return {
    portfolio: { ...personalCases.portfolio, ...spanishCases.portfolio },
    shop: { ...personalCases.shop, ...spanishCases.shop },
    books: { ...personalCases.books, ...spanishCases.books },
  };
}

export function getPersonalCase(study: PersonalCase, language: Language): PersonalCase {
  return Object.values(getPersonalCases(language)).find((candidate) => candidate.slug === study.slug) ?? study;
}

export function personalCaseMetadata(study: PersonalCase): Metadata {
  const url = getAbsoluteUrl(`/projects/${study.slug}/`);
  const images = [{ url: getAbsoluteUrl(`/projects/personal/${study.asset}-social.jpg`), width: 1200, height: 630, alt: study.mediaLabel }];
  return {
    title: `${study.label} | Case Study`,
    description: study.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", title: study.title, description: study.summary, url, images },
    twitter: { card: "summary_large_image", title: study.title, description: study.summary, images: images.map((image) => image.url) },
  };
}
