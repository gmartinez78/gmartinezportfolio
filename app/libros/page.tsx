import type { Metadata } from "next";
import Image from "next/image";
import styles from "./page.module.css";

const url = "https://greddys.com/libros/";
const title = "Libros para colorear | Greddys Martinez";
const description = "Viaja por Venezuela, redescubre sus tradiciones y celebra la Navidad con los libros para colorear de Greddys Martinez.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", url, title, description, locale: "es_ES", images: ["/images/libros/belen.webp"] },
};

const books = [
  [
    "maracaibo",
    "Viaja a Maracaibo",
    "B0HTTW17H2",
    true
  ],
  [
    "caracas",
    "Viaja a Caracas",
    "B0HTCP5FG5",
    true
  ],
  [
    "barquisimeto",
    "Viaja a Barquisimeto",
    "B0HTGT4FFP",
    true
  ],
  [
    "merida",
    "Viaja a Mérida",
    "B0HVXYCF7H",
    false
  ],
  [
    "abc",
    "ABC de los estados de Venezuela",
    "B0HV2G4XBR",
    true
  ],
  [
    "belen",
    "Camino a Belén",
    "B0HTQGBRM6",
    true
  ],
  [
    "recetas",
    "Navidad venezolana: Recetas para colorear",
    "B0HV2KG4CT",
    false
  ],
  [
    "cozy",
    "Cozy Venezuelan Christmas",
    "B0HVY1GDF1",
    false
  ]
] as const;
const collections = [
  { title: "Viaja por Venezuela", books: books.slice(0, 5) },
  { title: "Navidad venezolana", books: books.slice(5) },
];

export default function LibrosPage() {
  return (
    <main lang="es" className={styles.main}>
      <header className={styles.hero}>
        <p className={styles.byline}>By Greddys Martinez</p>
        <h1>Libros para colorear</h1>
        <p>Un pedacito de Venezuela para colorear. Recorre sus ciudades, vuelve a los sabores de casa y celebra sus tradiciones, página a página.</p>
        <nav className={styles.stores} aria-label="Catálogo por país">
          <a href="https://www.amazon.com/stores/author/B0HTSQHSCT/allbooks">Libros en USA</a>
          <a href="https://www.amazon.es/stores/author/B0HTSQHSCT/allbooks">Libros en España</a>
        </nav>
      </header>
      {collections.map((collection) => (
        <section key={collection.title} className={styles.collection}>
          <h2>{collection.title}</h2>
          <ul className={styles.grid}>
            {collection.books.map(([cover, name, asin, usa]) => (
              <li key={asin} className={styles.card}>
                <div className={styles.cover}>
                  <Image unoptimized fill sizes="(max-width: 720px) 46vw, 260px" src={`/images/libros/${cover}.webp`} alt={`Portada de ${name}`} />
                </div>
                <h3 lang={cover === "cozy" ? "en" : undefined}>{name}</h3>
                <div className={styles.links}>
                  <a aria-label={`${name} en Amazon España`} href={`https://www.amazon.es/dp/${asin}`}>Amazon España</a>
                  {usa && <a aria-label={`${name} en Amazon USA`} href={`https://www.amazon.com/dp/${asin}`}>Amazon USA</a>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
