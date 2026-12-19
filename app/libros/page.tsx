import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { books, bookPath, getBookLink, primaryMarkets } from "./books";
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

const collections = [
  { title: "Viaja por Venezuela", books: books.filter((book) => !book.christmas) },
  { title: "Navidad venezolana", books: books.filter((book) => book.christmas) },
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
            {collection.books.map((book) => (
              <li key={book.asin} className={styles.card}>
                <Link href={bookPath(book)} className={styles.cardTitle}>
                  <div className={styles.cover}>
                    <Image unoptimized fill sizes="(max-width: 720px) 46vw, 260px" src={`/images/libros/${book.cover}.webp`} alt="" />
                  </div>
                  <h3 lang={book.language}>{book.title}</h3>
                </Link>
                <div className={styles.links}>
                  {primaryMarkets.map((country) => {
                    const { label, url } = getBookLink(book, country);
                    return <a key={country} aria-label={`${label}: ${book.title}`} href={url}>{label}</a>;
                  })}
                </div>
                <Link href={bookPath(book)} className={styles.more} aria-label={`Ver todas las tiendas para ${book.title}`}>Ver todas las tiendas <span aria-hidden="true">→</span></Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
