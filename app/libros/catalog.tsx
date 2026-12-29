"use client";

import Image from "next/image";
import Link from "next/link";
import { books, bookCollections, bookPath, bookTitle, bookTitleLanguage, type Book, type BookLocale } from "./books";
import styles from "./page.module.css";
import { bookImageProtection, AmazonAvailability, BookReleaseUpdates } from "./book-detail";
import { getDetailCover } from "./book-content";

import { GeoPurchase } from "./geo-purchase";
const collections = bookCollections.map(collection => ({
  ...collection,
  books: books.filter(book => book.collection === collection.id),
}));

function BookCardActions({ book, locale }: { book: Book; locale: BookLocale }) {
  const en = locale === "en";
  return (
    <div className={styles.cardActions}>
      <Link href={bookPath(book, locale)} className={styles.detailButton} aria-label={`${en ? "View details of" : "Ver detalles de"} ${bookTitle(book, locale)}`}>{en ? "View details" : "Ver detalles"}</Link>
      {book.asin && book.markets.length > 0 ? <GeoPurchase book={book} locale={locale} className={styles.amazonBuy} helperClassName={styles.geoHelper}>
        <span>{en ? "Buy on Amazon" : "Comprar en Amazon"}</span>
        <AmazonAvailability light decorative locale={locale} />
      </GeoPurchase> : <><p className={styles.comingSoon}>{en ? "Coming soon" : "Próximamente"}</p><BookReleaseUpdates locale={locale} /></>}
    </div>
  );
}

export function Catalog({ locale = "es" }: { locale?: BookLocale }) {
  const en = locale === "en";
  const collectionTitle = (collection: typeof collections[number]) => collection[locale];
  return (
    <section id="colecciones" className={styles.storeCatalog} aria-labelledby="collections-title">
      <h2 id="collections-title" className={styles.storeCatalogTitle}>{en ? "Explore the books" : "Explora los libros"}</h2>
      <div id="catalog-books">
        {collections.map((collection) => (
          <section id={collection.id} key={collection.id} className={styles.storeCollection} aria-labelledby={`${collection.id}-heading`}>
            <h2 id={`${collection.id}-heading`}>{collectionTitle(collection)}</h2>
            <ul className={`${styles.storeGrid} ${collection.id === "navidad" ? styles.christmasGrid : ""}`}>
              {collection.books.map((book) => (
                <li key={book.slug} className={styles.storeCard}>
                  <Link href={bookPath(book, locale)} className={styles.storeCardTitle}>
                    <div className={styles.storeCover}>
                      <Image {...bookImageProtection} unoptimized fill sizes="(max-width: 700px) 46vw, (max-width: 1000px) 28vw, 320px" src={getDetailCover(book)} alt={`${en ? "Cover of" : "Portada de"} ${bookTitle(book, locale)}`} />
                    </div>
                    <h3 lang={bookTitleLanguage(book, locale)}>{bookTitle(book, locale)}</h3>
                  </Link>
                  <p className={styles.storeBookType}>{en ? "Coloring book" : "Libro para colorear"}</p>
                  <BookCardActions book={book} locale={locale} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
