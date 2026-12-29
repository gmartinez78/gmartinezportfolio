"use client";

import Image from "next/image";
import { Fragment } from "react";
import Link from "next/link";
import { books, bookCollections, bookPath, bookTitle, bookTitleLanguage, type Book, type BookLocale } from "./books";
import styles from "./page.module.css";
import { BookImage, bookImageProtection, AmazonAvailability, BookReleaseUpdates } from "./book-detail";
import { withBasePath } from "@/lib/site";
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
      </GeoPurchase> : <><p className={styles.comingSoon}>{en ? "Coming soon" : "Próximamente"}</p><BookReleaseUpdates book={book} locale={locale} /></>}
    </div>
  );
}

function FamilyBooksBanner({ locale }: { locale: BookLocale }) {
  const en = locale === "en";
  return (
    <aside className={styles.familyBooksBanner} aria-labelledby="family-books-heading">
      <picture className={styles.familyBooksPicture}>
        <source media="(max-width: 850px)" srcSet={withBasePath("/images/libros/family-coloring-mobile.webp")} />
        <BookImage src={withBasePath("/images/libros/family-coloring-desktop.webp")} width={1942} height={809} loading="lazy"
          alt={en ? "Five children color four open Venezuelan coloring books together around a wooden table." : "Cinco niños colorean juntos cuatro libros de Venezuela abiertos sobre una mesa de madera."} />
      </picture>
      <div className={styles.familyBooksCopy}>
        <h2 id="family-books-heading">{en ? <>Venezuela,<br />one color at a time.</> : <>Venezuela,<br />un color a la vez.</>}</h2>
        <p>{en ? "Discover coloring books to enjoy together." : "Descubre nuestros libros para colorear y compartir en familia."}</p>
        <a href="#colecciones" className={styles.familyBooksCta}>{en ? "Explore the books" : "Explora los libros"}</a>
      </div>
    </aside>
  );
}

function AdultBooksBanner({ locale }: { locale: BookLocale }) {
  const en = locale === "en";
  return (
    <aside className={styles.adultBooksBanner} aria-labelledby="adult-books-heading">
      <picture className={styles.adultBooksPicture}>
        <source media="(max-width: 850px)" srcSet={withBasePath("/images/libros/relax-coloring-mobile.webp")} />
        <BookImage src={withBasePath("/images/libros/relax-coloring-desktop.webp")} width={1946} height={808} loading="lazy"
          alt={en ? "An open coloring book showing Venezuela's El Ávila mountain in rich marker colors, with a candle, Maracaibo mug, and soft blankets." : "Un libro para colorear abierto con el Ávila en colores vivos de marcador, junto a una vela, una taza de Maracaibo y mantas suaves."} />
      </picture>
      <div className={styles.adultBooksCopy}>
        <h2 id="adult-books-heading">{en ? <>Find your calm<br />in Venezuela</> : <>Encuentra tu<br />calma en<br />Venezuela</>}</h2>
        <p>{en ? "Landscapes, flowers and a moment for yourself." : "Paisajes, flores y momentos para ti."}</p>
        <a href="#relajate" className={styles.adultBooksCta}>{en ? "Explore the collection" : "Explora la colección"}</a>
      </div>
    </aside>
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
          <Fragment key={collection.id}>
          {collection.id === "historias" && <FamilyBooksBanner locale={locale} />}
          {collection.id === "relajate" && <AdultBooksBanner locale={locale} />}
          <section id={collection.id} className={styles.storeCollection} aria-labelledby={`${collection.id}-heading`}>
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
          </Fragment>
        ))}
      </div>
    </section>
  );
}
