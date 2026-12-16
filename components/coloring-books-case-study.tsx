"use client";

import Link from "@/components/locale-link";
import { ColoringBookMarketCards, type ColoringBookCard } from "@/components/coloring-book-market-cards";
import { PersonalCaseCards } from "@/components/personal-case-study";
import { PersonalCaseMedia } from "@/components/personal-case-media";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { BOOKS, BOOK_PROMOS } from "@/lib/blog-promo";
import { useLanguage } from "@/lib/i18n/language-context";
import { withBasePath } from "@/lib/site";

const wrap = "mx-auto max-w-[1200px] px-6 md:px-10 xl:px-20";
const heading = "font-inter text-[clamp(1.9rem,4vw,2.7rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-[#141114]";
const body = "max-w-3xl text-[17px] leading-[1.75] text-[#5c5960]";
const paperbacks: ColoringBookCard[] = [
  { title: "Viaja a Caracas", description: "From El Ávila to Petare, a walk through the city in pencil.", image: BOOKS.caracas.image.src, alt: BOOKS.caracas.image.alt, asin: "B0HTCP5FG5", us: BOOKS.caracas.amazonUs },
  { title: "Viaja a Barquisimeto", description: "Color the Flor de Venezuela, the Obelisco, and other familiar landmarks.", image: "/blog/books/barquisimeto-inside-en.webp", alt: "Four actual coloring pages from Viaja a Barquisimeto, including the Flor de Venezuela and the theater.", asin: "B0HTGT4FFP", us: BOOKS.barquisimeto.amazonUs },
  { title: "Viaja a Maracaibo", description: "A trip around my hometown, from the bridge over Lake Maracaibo to the Basilica and the palafitos.", image: "/blog/books/maracaibo-three-views-en.webp", alt: "Three circular illustrations: the bridge, the Basilica, and stilt houses on the lake.", asin: "B0HTTW17H2", us: "https://www.amazon.com/dp/B0HTTW17H2" },
  { title: "Camino a Belén", description: "Short stories, coloring scenes, and activities that follow the journey to the Nativity.", image: "/blog/books/camino-a-belen-coffee-en.webp", alt: "The Camino a Belén cover and an open spread next to coffee and pencils.", asin: "B0HTQGBRM6", us: "https://www.amazon.com/dp/B0HTQGBRM6" },
  { title: "Navidad venezolana: Recetas para colorear", description: "Illustrated recipes and coloring pages inspired by a Venezuelan Christmas table.", image: "/blog/books/navidad-recetas-inside-en.webp", alt: "Four actual interior pages showing recipes and Venezuelan Christmas dishes to color.", asin: "B0HV2KG4CT" },
];
const steps = [
  ["Research the material", "I assigned a research agent to gather references on the places, landmarks, and traditions. I decided what belonged in each book."],
  ["Sketch and iterate", "I drew the first illustration drafts myself. A separate design agent helped me iterate on the line art, covers, and page layouts from those drafts."],
  ["Prepare the print files", "I set the shared layout and print rules, then reviewed the covers and interiors for legibility, page order, and margins."],
  ["Coordinate Amazon", "A publishing agent handled the Amazon workflow instead of me working in KDP. It briefed the design agent on the listing sections and assets it needed, then organized them for publication."],
  ["Research pricing", "I ran a separate pricing research pass to compare similar coloring books and use those benchmarks to decide how to price the series."],
  ["Promote organically", "I used Grok to organize the book information and plan a series of social posts. This part is ongoing: I’m promoting the books organically and seeing which pieces get people to explore the series."],
];
const rules = [
  ["A shared page template", "The 8.25 × 6-inch landscape format gave the illustrations room to breathe. I kept titles and short text separate from the drawing area so readers could focus on coloring."],
  ["A visual rule for the artwork", "Use clean black-and-white line art inside, keep the forms easy to color, and preserve the features that make each place recognizable. Covers could use full color and a different palette for each title."],
  ["A print checklist for every title", "Keep essential details out of the trim and gutter, review the order of the spreads, and check the interior and wraparound cover separately in KDP. I could carry these checks forward without resetting the layout each time."],
];
const stepsEs = [["Investigar el contenido", "Asigné a un agente de investigación la búsqueda de referencias sobre lugares y tradiciones. Yo decidí qué iba en cada libro."], ["Bocetar e iterar", "Dibujé los primeros bocetos. A partir de ellos, otro agente me ayudó a ajustar las líneas, cubiertas y composiciones."], ["Preparar los archivos de impresión", "Definí la plantilla y las reglas comunes, y revisé cubiertas e interiores para comprobar la legibilidad, el orden y los márgenes."], ["Coordinar la publicación en Amazon", "Un agente se encargó del flujo de Amazon KDP. Explicó al agente de diseño qué secciones y recursos necesitaba para cada ficha y los organizó para su publicación."], ["Investigar precios", "Comparé por separado libros para colorear similares y usé esas referencias para definir los precios de la colección."], ["Difundir sin publicidad pagada", "Usé Grok para organizar la información y planificar una serie de publicaciones. Sigo probando qué piezas ayudan a descubrir los libros."]];
const rulesEs = [["Una plantilla compartida", "El formato horizontal de 8,25 × 6 pulgadas permite dar espacio a los dibujos. Separé los títulos y los textos breves del área para colorear."], ["Criterios para las ilustraciones", "Los interiores usan líneas limpias en blanco y negro, formas fáciles de colorear y detalles reconocibles de cada lugar. Las cubiertas podían ir a todo color y tener una paleta distinta en cada libro."], ["Una lista de comprobación para imprimir", "Mantener los detalles importantes lejos del corte y el lomo, revisar el orden de las páginas y comprobar por separado el interior y la cubierta completa en KDP. Así pude repetir las comprobaciones sin diseñar de nuevo la plantilla."]];
const cardsEs = [["Del Ávila a Petare, un paseo por Caracas lápiz en mano.", "Portada de Viaja a Caracas junto a una muestra de las páginas para colorear"], ["Colorea la Flor de Venezuela, el Obelisco y otros lugares reconocibles.", "Cuatro páginas de Viaja a Barquisimeto, con la Flor de Venezuela y el teatro"], ["Un recorrido por mi ciudad: desde el puente sobre el lago de Maracaibo hasta la Basílica y los palafitos.", "Tres ilustraciones circulares con el puente, la Basílica y los palafitos del lago"], ["Cuentos breves, escenas para colorear y actividades sobre el camino al pesebre.", "La portada de Camino a Belén y el libro abierto junto a un café y lápices"], ["Recetas ilustradas y dibujos para colorear inspirados en la mesa de Navidad venezolana.", "Cuatro páginas del libro con recetas y platos navideños venezolanos para colorear"]];
const flip = BOOK_PROMOS["for-anyone-who-lives-away"].media!;

export function ColoringBooksCaseStudy() {
  const { language } = useLanguage();
  const es = language === "es";
  const L = (en: string, spanish: string) => es ? spanish : en;
  return (
    <>
      <SiteHeader active="Projects" behavior="reveal" />
      <main data-case-study="venezuelan-coloring-books" className="bg-white text-[#141114]">
        <article>
          <header className="bg-[#faf8f7]">
            <div className={`${wrap} pb-12 pt-6 md:pb-16`}>
              <nav aria-label={L("Breadcrumb", "Ruta de navegación")} className="flex flex-wrap items-center gap-3 text-sm text-[#5c5960]">
                <Link href="/" className="text-[#451044] hover:text-[#0E6FB4]">{L("Home", "Inicio")}</Link>
                <span aria-hidden="true">›</span>
                <Link href="/projects/" className="hover:text-[#0E6FB4]">{L("Projects", "Proyectos")}</Link>
                <span aria-hidden="true">›</span>
                <span aria-current="page" className="font-semibold text-[#141114]">{L("Venezuelan Coloring Books", "Libros de Venezuela para colorear")}</span>
              </nav>
              <div className="mt-12 max-w-[1040px] py-6">
                <p className="mb-3 inline-flex rounded-full bg-[#f8df36] px-4 py-2 text-xs font-semibold">{L("Editorial Design / Self-Publishing", "Diseño editorial / Autopublicación")}</p>
                <h1 className="max-w-[1000px] font-inter text-[clamp(2.5rem,5.5vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.055em]">{L("Venezuelan", "Libros para colorear")} <span className="font-playfair font-normal italic tracking-[-0.045em]">{L("Coloring Books", "sobre Venezuela")}</span></h1>
                <p className="mt-7 max-w-[40rem] text-[clamp(1rem,1.5vw,1.25rem)] leading-[1.55] text-[#5c5960]">{L("I led this project solo, from the first sketches to five published paperbacks. I designed the workflow, assigned research, design, and Amazon publishing to separate AI agents, and kept the creative and product decisions.", "Dirigí este proyecto por mi cuenta, desde los primeros bocetos hasta la publicación de cinco libros impresos. Diseñé el proceso, asigné la investigación, el diseño y la publicación en Amazon a agentes de IA distintos y tomé las decisiones creativas y de producto.")}</p>
                <p className="mt-6 text-sm text-[#5c5960]">{L("2026 · Independent project · End-to-end design and publishing", "2026 · Proyecto independiente · Diseño y publicación de principio a fin")}</p>
              </div>
            </div>
          </header>

          <section aria-labelledby="book-structure" className={`${wrap} py-10 md:py-14`}>
            <div className="rounded-[24px] border-l-[3px] border-[#f8df36] bg-white px-6 py-7 shadow-[8px_10px_0_#c7e8f7] md:px-10 md:py-9">
              <h2 id="book-structure" className="mb-5 text-[15px] font-semibold uppercase tracking-[0.16em]">{L("Structure", "Cómo organicé el trabajo")}</h2>
              <p className={body}>{L("I set up the roles, inputs, and handoffs so I could run the project end to end on my own. My job was to decide what belonged in the books, create the initial artwork, and review the work as it moved from one agent to the next.", "Definí qué recibía y qué entregaba cada agente para poder llevar el proyecto completo por mi cuenta. Decidí qué incluir en los libros, hice las primeras ilustraciones y revisé el trabajo en cada etapa.")}</p>
              <p className="mb-3 mt-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#5c5960]">{L("Tools used", "Herramientas")}</p>
              <ul className="flex flex-wrap gap-3">{["ChatGPT", "Grok", "Amazon KDP"].map(tool => <li key={tool} className="rounded-xl border border-[#d7d2d3] px-3 py-2 text-sm">{tool}</li>)}</ul>
            </div>
          </section>

          <section aria-labelledby="book-challenge" className={`${wrap} py-10 md:py-14`}>
            <h2 id="book-challenge" className={heading}>{L("The design challenge", "El reto de diseño")}</h2>
            <p className={`mt-4 ${body}`}>{L("How could I grow a series across cities and traditions without redesigning every book from scratch or making them all look alike? Each title had to feel easy to color, recognizable to someone who knew the place, and clear enough online that a reader could tell what they were buying.", "¿Cómo ampliar una colección de ciudades y tradiciones sin rediseñar cada libro desde cero ni hacer que todos se parecieran? Las ilustraciones tenían que ser fáciles de colorear y reconocibles para quien conociera el lugar. Además, la ficha debía mostrar con claridad qué iba a recibir el lector.")}</p>
            <p className={`mt-4 ${body}`}>{L("I’m from Maracaibo, so the bridge across the lake gave me a concrete test: simplify the drawing enough to color comfortably, but keep the shape that makes it unmistakably our bridge.", "Soy de Maracaibo, y el puente sobre el lago me dio una prueba concreta: simplificar el dibujo para que fuera cómodo colorearlo sin perder la forma que lo hace inconfundible.")}</p>
          </section>

          <section aria-labelledby="book-process" className={`${wrap} py-10 md:py-14`}>
            <h2 id="book-process" className={heading}>{L("How I ran the project with AI agents", "Cómo coordiné el proyecto con agentes de IA")}</h2>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {(es ? stepsEs : steps).map(([title, detail], i) => <li key={title} className="rounded-[18px] border border-[#d7e8f7] bg-[#f8fbff] p-5">
                <span aria-hidden="true" className="text-sm font-bold text-[#0E6FB4]">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#5c5960]">{detail}</p>
              </li>)}
            </ol>
          </section>

          <section aria-labelledby="book-system" className="border-y border-[#ece7e4] bg-[#faf8f7]">
            <div className={`${wrap} space-y-8 py-12 md:py-16`}>
              <div>
                <h2 id="book-system" className={heading}>{L("What I standardized, and what I kept distinct", "Qué unifiqué y qué mantuve propio de cada libro")}</h2>
                <p className={`mt-4 ${body}`}>{L("I standardized the decisions that would otherwise slow down every title: page size, layout, and print checks. I kept the landmarks, stories, and cover palettes specific to each book. The design agent worked from my sketches and the shared rules. I checked the results against references and chose what made it into print.", "Fijé el tamaño de página, la composición y las comprobaciones de impresión para no decidirlos cada vez. Cada libro conservó sus propios lugares, historias y colores de portada. El agente de diseño trabajó a partir de mis bocetos y las reglas compartidas. Yo contrasté el resultado con las referencias y decidí qué llegaba a imprenta.")}</p>
              </div>
              <ul className="grid gap-4 md:grid-cols-3">
                {(es ? rulesEs : rules).map(([title, detail]) => <li key={title} className="rounded-[18px] border border-[#ece7e4] bg-white p-5 md:p-6">
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-base leading-7 text-[#5c5960]">{detail}</p>
                </li>)}
              </ul>
              <div>
                <h3 className="text-xl font-semibold">{L("See the page template in use:", "Así se ve la plantilla en:")} <cite className="not-italic" lang="es">Viaja a Caracas</cite></h3>
                <PersonalCaseMedia animated={withBasePath(flip.src)} still={withBasePath("/blog/for-anyone-who-lives-away.jpg")} alt={L(flip.alt, "Páginas para colorear de Viaja a Caracas con el teleférico, plazas, iglesias y calles")} width={flip.width} height={flip.height} lazy />
              </div>
            </div>
          </section>

          <section aria-labelledby="book-marketing" className={`${wrap} py-12 md:py-16`}>
            <h2 id="book-marketing" className={heading}>{L("Turning the books into a marketing series", "Cómo presenté la colección")}</h2>
            <p className={`mt-4 ${body}`}>{L("I used Grok to consolidate the information for each book and plan a series of promotional pieces. I gave each piece a job: a coffee-table mockup shows the book in use, a look-inside panel shows the real pages, and a three-view panel highlights the landmarks that make a city recognizable.", "Usé Grok para reunir la información de cada libro y planificar las piezas promocionales. Cada formato cumple una función: una escena con café muestra cómo se disfruta el libro, una vista del interior enseña páginas reales y una composición con tres detalles destaca los lugares más reconocibles.")}</p>
            <p className={`mt-4 ${body}`}>{L("I can reuse those formats across titles without repeating the same post. Some previews use English copy, but the original pages stay in Spanish. The project is still open: now I’m testing how people discover the books through unpaid social posts and which formats prompt them to click through to a listing.", "Puedo usar esos formatos en distintos libros sin repetir la misma publicación. Algunas imágenes promocionales llevan texto en inglés, pero las páginas originales siguen en español. Ahora estoy probando qué publicaciones sin publicidad pagada sirven para descubrir la colección y animan a visitar la ficha en Amazon.")}</p>
          </section>

          <section aria-labelledby="book-collection" className={`${wrap} py-12 md:py-20`}>
            <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0E6FB4]">{L("What shipped", "Qué publiqué")}</p>
            <h2 id="book-collection" className={heading}>{L("Five paperbacks on Amazon", "Cinco libros impresos en Amazon")}</h2>
            <p className={`mt-4 ${body}`}>{L("Five paperbacks are now listed on Amazon. The cards below show how I presented each title using covers, real sample pages, and promotional artwork. Choose a store to browse the paperbacks.", "Las tarjetas muestran cómo presenté cinco títulos con sus portadas, páginas de muestra reales e imágenes promocionales. Elige una tienda de Amazon para ver los libros impresos.")}</p>
            <ColoringBookMarketCards books={es ? paperbacks.map((book, i) => ({ ...book, description: cardsEs[i][0], alt: cardsEs[i][1] })) : paperbacks} />
          </section>
        </article>
        <PersonalCaseCards except="venezuelan-coloring-books" />
      </main>
      <SiteFooter />
    </>
  );
}
