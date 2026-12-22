"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { books, bookPath, getBookLink, markets, primaryMarkets, type MarketCode, type Book } from "./books";
import styles from "./page.module.css";
import { bookImageProtection, AmazonAvailability } from "./book-detail";
import { getDetailCover } from "./book-content";

const marketCodes = Object.keys(markets) as MarketCode[];
const collections = [
  { title: "Navidad venezolana", id: "navidad", books: books.filter((book) => book.christmas) },
  { title: "Viaja por Venezuela", id: "viaja", books: books.filter((book) => !book.christmas) },
];

function BookCardActions({ book }: { book: Book }) {
  const [country, setCountry] = useState<MarketCode>("US");
  const directMarkets = marketCodes.filter(code => getBookLink(book, code).direct);
  const link = getBookLink(book, country);
  return (
    <div className={styles.cardActions}>
      <Link href={bookPath(book)} className={styles.detailButton} aria-label={`Ver detalles de ${book.title}`}>Ver detalles</Link>
      <label className={styles.cardCountryLabel} htmlFor={`country-${book.slug}`}>País de Amazon<span className={styles.srOnly}> para {book.title}</span></label>
      <select className={styles.cardCountry} id={`country-${book.slug}`} value={country} onChange={event => setCountry(event.target.value as MarketCode)}>
        {directMarkets.map(code => <option key={code} value={code}>{markets[code].label.replace(/^Amazon /, "")}</option>)}
      </select>
      {link.direct && <a className={styles.amazonBuy} href={link.url} target="_blank" rel={link.affiliate ? "sponsored noopener noreferrer" : "noopener noreferrer"} aria-label={`Comprar en ${link.label}: ${book.title}`}>
        <span>Comprar en Amazon</span>
        <AmazonAvailability light decorative />
      </a>}
      <p className={styles.cardAffiliateNote}>{link.affiliate ? "Enlace de afiliado: puedo recibir una comisión." : "El precio y la disponibilidad se consultan en Amazon."}</p>
    </div>
  );
}

export function Catalog() {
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
                      <Image {...bookImageProtection} unoptimized fill sizes="(max-width: 700px) 46vw, (max-width: 1000px) 28vw, 320px" src={getDetailCover(book)} alt={`Portada de ${book.title}`} />
                    </div>
                    <h3 lang={book.language}>{book.title}</h3>
                  </Link>
                  <p className={styles.storeBookType}>Libro para colorear</p>
                  <BookCardActions book={book} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <section className={styles.storeMarketSelector} aria-labelledby="catalog-market-heading">
        <h2 id="catalog-market-heading">Todas las tiendas de Amazon</h2>
        <nav className={styles.storeAuthorLinks} aria-label="Catálogo completo por país">
          {primaryMarkets.map((country) => <a key={country} href={`https://www.${markets[country].domain}/stores/author/B0HTSQHSCT/allbooks`}>Libros en {country === "US" ? "USA" : "España"}</a>)}
        </nav>
      </section>
    </section>
  );
}
