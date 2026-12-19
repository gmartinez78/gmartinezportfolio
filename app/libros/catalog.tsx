"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { books, bookPath, getBookLink, markets, primaryMarkets, type MarketCode } from "./books";
import styles from "./page.module.css";

const marketCodes = Object.keys(markets) as MarketCode[];
const collections = [
  { title: "Viaja por Venezuela", books: books.filter((book) => !book.christmas) },
  { title: "Navidad venezolana", books: books.filter((book) => book.christmas) },
];

export function Catalog() {
  const [selected, setSelected] = useState<MarketCode | null>(null);
  return (
    <>
      <section aria-labelledby="catalog-market-heading" className={styles.catalogMarket}>
        <h2 id="catalog-market-heading">Todas las tiendas de Amazon</h2>
        <p>Selecciona un país para ver los enlaces de cada libro en esa tienda.</p>
        <div role="group" aria-labelledby="catalog-market-heading" className={styles.marketButtons}>
          {marketCodes.map((country) => (
            <button type="button" key={country} aria-pressed={selected === country} aria-controls="catalog-books" onClick={() => setSelected(country)}>
              {markets[country].label.replace(/^Amazon /, "")}
            </button>
          ))}
        </div>
        <p role="status" className={styles.marketStatus}>
          {selected ? `Mostrando ${markets[selected].label}. Si ves “Buscar”, el enlace busca la edición exacta, pero no confirma que esté disponible.` : "Puedes elegir cualquiera de las 14 tiendas. Por ahora se muestran USA y España en cada libro."}
        </p>
        {selected && <a className={styles.more} href="#catalog-books">Ir a los libros ↓</a>}
      </section>
      <div id="catalog-books" className={styles.catalogBooks}>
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
                    {(selected ? [selected] : primaryMarkets).map((country) => {
                      const { label, url } = getBookLink(book, country);
                      return <a key={country} aria-label={`${label}: ${book.title}`} href={url}>{label}</a>;
                    })}
                  </div>
                  <details className={styles.catalogCardMarkets}>
                    <summary aria-label={`Ver las 14 tiendas de Amazon para ${book.title}`}>Ver las 14 tiendas de Amazon</summary>
                    <ul aria-label={`Tiendas de Amazon para ${book.title}`}>
                      {marketCodes.map((country) => {
                        const { label, url } = getBookLink(book, country);
                        return <li key={country}><a aria-label={`${label}: ${book.title}`} href={url}>{label}</a></li>;
                      })}
                    </ul>
                    {book.markets.length < marketCodes.length && <p>“Buscar” no confirma que el libro esté disponible en esa tienda.</p>}
                  </details>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <nav className={styles.marketFooter} aria-label="Catálogo completo por país">
        <p>También puedes ver mi catálogo completo:</p>
        <a href="https://www.amazon.com/stores/author/B0HTSQHSCT/allbooks">Libros en USA</a>
        <a href="https://www.amazon.es/stores/author/B0HTSQHSCT/allbooks">Libros en España</a>
      </nav>
    </>
  );
}
