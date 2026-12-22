"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { books, bookPath, getBookLink, markets, primaryMarkets, type MarketCode, type Book, type BookLocale, marketName } from "./books";
import styles from "./page.module.css";
import { bookImageProtection, AmazonAvailability } from "./book-detail";
import { getDetailCover } from "./book-content";

const marketCodes = Object.keys(markets) as MarketCode[];
const collections = [
  { title: "Navidad venezolana", id: "navidad", books: books.filter((book) => book.christmas) },
  { title: "Viaja por Venezuela", id: "viaja", books: books.filter((book) => !book.christmas) },
];

function BookCardActions({ book, locale }: { book: Book; locale: BookLocale }) {
  const en = locale === "en";
  const [country, setCountry] = useState<MarketCode>("US");
  const directMarkets = marketCodes.filter(code => getBookLink(book, code).direct);
  const link = getBookLink(book, country);
  return (
    <div className={styles.cardActions}>
      <Link href={bookPath(book, locale)} className={styles.detailButton} aria-label={`${en ? "View details of" : "Ver detalles de"} ${book.title}`}>{en ? "View details" : "Ver detalles"}</Link>
      <label className={styles.cardCountryLabel} htmlFor={`country-${book.slug}`}>{en ? "Amazon country" : "País de Amazon"}<span className={styles.srOnly}> {en ? "for" : "para"} {book.title}</span></label>
      <select className={styles.cardCountry} id={`country-${book.slug}`} value={country} onChange={event => setCountry(event.target.value as MarketCode)}>
        {directMarkets.map(code => <option key={code} value={code}>{marketName(code,locale)}</option>)}
      </select>
      {link.direct && <a className={styles.amazonBuy} href={link.url} target="_blank" rel={link.affiliate ? "sponsored noopener noreferrer" : "noopener noreferrer"} aria-label={`${en ? "Buy on Amazon " + marketName(country,locale) : "Comprar en " + link.label}: ${book.title}`}>
        <span>{en ? "Buy on Amazon" : "Comprar en Amazon"}</span>
        <AmazonAvailability light decorative locale={locale} />
      </a>}
      <p className={styles.cardAffiliateNote}>{link.affiliate ? (en ? "Affiliate link: I may earn a commission." : "Enlace de afiliado: puedo recibir una comisión.") : (en ? "Check price and availability on Amazon." : "El precio y la disponibilidad se consultan en Amazon.")}</p>
    </div>
  );
}

export function Catalog({ locale = "es" }: { locale?: BookLocale }) {
  const en = locale === "en";
  const collectionTitle = (collection: typeof collections[number]) => en ? (collection.id === "navidad" ? "Venezuelan Christmas" : "Travel through Venezuela") : collection.title;
  return (
    <section id="colecciones" className={styles.storeCatalog} aria-labelledby="collections-title">
      <h2 id="collections-title" className={styles.storeCatalogTitle}>{en ? "Explore the books" : "Explora los libros"}</h2>
      <nav className={styles.collectionNav} aria-label={en ? "Book collections" : "Colecciones de libros"}>
        {collections.map((collection) => <a key={collection.id} href={`#${collection.id}`}>{collectionTitle(collection)}</a>)}
      </nav>
      <div id="catalog-books">
        {collections.map((collection) => (
          <section id={collection.id} key={collection.id} className={styles.storeCollection} aria-labelledby={`${collection.id}-heading`}>
            <h2 id={`${collection.id}-heading`}>{collectionTitle(collection)}</h2>
            <ul className={`${styles.storeGrid} ${collection.id === "navidad" ? styles.christmasGrid : ""}`}>
              {collection.books.map((book) => (
                <li key={book.asin} className={styles.storeCard}>
                  <Link href={bookPath(book, locale)} className={styles.storeCardTitle}>
                    <div className={styles.storeCover}>
                      <Image {...bookImageProtection} unoptimized fill sizes="(max-width: 700px) 46vw, (max-width: 1000px) 28vw, 320px" src={getDetailCover(book)} alt={`${en ? "Cover of" : "Portada de"} ${book.title}`} />
                    </div>
                    <h3 lang={book.language ?? "es"}>{book.title}</h3>
                  </Link>
                  <p className={styles.storeBookType}>{en ? "Coloring book" : "Libro para colorear"}</p>
                  <BookCardActions book={book} locale={locale} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <section className={styles.storeMarketSelector} aria-labelledby="catalog-market-heading">
        <h2 id="catalog-market-heading">{en ? "All Amazon stores" : "Todas las tiendas de Amazon"}</h2>
        <nav className={styles.storeAuthorLinks} aria-label={en ? "Complete catalog by country" : "Catálogo completo por país"}>
          {primaryMarkets.map((country) => <a key={country} href={`https://www.${markets[country].domain}/stores/author/B0HTSQHSCT/allbooks`}>{en ? "Books in" : "Libros en"} {marketName(country,locale)}</a>)}
        </nav>
      </section>
    </section>
  );
}
