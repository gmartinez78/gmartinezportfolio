"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { books, bookPath, getBookLink, markets, primaryMarkets, type MarketCode } from "./books";
import styles from "./page.module.css";

const marketCodes = Object.keys(markets) as MarketCode[];
const collections = [
  { title: "Navidad venezolana", id: "navidad", books: books.filter((book) => book.christmas) },
  { title: "Viaja por Venezuela", id: "viaja", books: books.filter((book) => !book.christmas) },
];

export function Catalog() {
  const [selected, setSelected] = useState<MarketCode | null>(null);
  return (
    <section id="colecciones" className={styles.storeCatalog} aria-labelledby="collections-title">
      <h2 id="collections-title" className={styles.storeCatalogTitle}>Explora los libros</h2>
      <nav className={styles.collectionNav} aria-label="Colecciones de libros">
        {collections.map((collection) => <a key={collection.id} href={`#${collection.id}`}>{collection.title}</a>)}
      </nav>
      <div id="catalog-books">
        {collections.map((collection) => (
          <section id={collection.id} key={collection.id} className={styles.storeCollection} aria-labelledby={`${collection.id}-heading`}>
            <h2 id={`${collection.id}-heading`}>{collection.title}</h2>
            <ul className={`${styles.storeGrid} ${collection.id === "navidad" ? styles.christmasGrid : ""}`}>
              {collection.books.map((book) => (
                <li key={book.asin} className={styles.storeCard}>
                  <Link href={bookPath(book)} className={styles.storeCardTitle}>
                    <div className={styles.storeCover}>
                      <Image unoptimized fill sizes="(max-width: 700px) 46vw, (max-width: 1000px) 28vw, 320px" src={`/images/libros/${book.cover}.webp`} alt={`Portada de ${book.title}`} />
                    </div>
                    <h3 lang={book.language}>{book.title}</h3>
                  </Link>
                  <p className={styles.storeBookType}>Libro para colorear</p>
                  {selected && <div className={styles.storeSelectedLinks}>
                    <a href={getBookLink(book, selected).url} aria-label={`${getBookLink(book, selected).label}: ${book.title}`}>{getBookLink(book, selected).label}</a>
                  </div>}
                  <details className={styles.storeMarkets}>
                    <summary aria-label={`Comprar en Amazon: ver las 14 tiendas para ${book.title}`}>Comprar en Amazon</summary>
                    <ul aria-label={`Tiendas de Amazon para ${book.title}`}>
                      {marketCodes.map((country) => {
                        const { label, url } = getBookLink(book, country);
                        return <li key={country}><a href={url} aria-label={`${label}: ${book.title}`} target="_blank" rel="noopener noreferrer">{label}</a></li>;
                      })}
                    </ul>
                  </details>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <section className={styles.storeMarketSelector} aria-labelledby="catalog-market-heading">
        <h2 id="catalog-market-heading">Todas las tiendas de Amazon</h2>
        <label htmlFor="book-country">Selecciona tu país para mostrar su enlace en cada libro.</label>
        <select id="book-country" value={selected ?? ""} onChange={(event) => setSelected((event.target.value || null) as MarketCode | null)} aria-controls="catalog-books">
          <option value="">Todas las tiendas</option>
          {marketCodes.map((country) => <option key={country} value={country}>{markets[country].label.replace(/^Amazon /, "")}</option>)}
        </select>
        <p role="status">{selected ? `Mostrando ${markets[selected].label} en cada libro.` : "Puedes ver las 14 tiendas directamente debajo de cada libro."}</p>
        {selected && <a href="#catalog-books">Ir a los libros ↑</a>}
        <nav className={styles.storeAuthorLinks} aria-label="Catálogo completo por país">
          {primaryMarkets.map((country) => <a key={country} href={`https://www.${markets[country].domain}/stores/author/B0HTSQHSCT/allbooks`}>Libros en {country === "US" ? "USA" : "España"}</a>)}
        </nav>
      </section>
    </section>
  );
}
