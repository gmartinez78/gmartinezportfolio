import { StoreHeader } from "./store-header";
import { StoreFooter } from "./store-footer";
import Link from "next/link";
import { books, bookPath, bookTitle, bookTitleLanguage, type BookLocale, type Book } from "./books";
import { BookGallery, BookPurchase, BookImage } from "./book-detail";
import { getBookContent, getBookGallery, getDetailCover } from "./book-content";
import { withBasePath } from "@/lib/site";
import detailStyles from "./detail.module.css";
import styles from "./page.module.css";

export function BookProduct({book,locale}:{book:Book;locale:BookLocale}) {
  const en=locale==="en";
  const content = getBookContent(book,locale);
  const related = book.cover === "recetas"
    ? ["belen", "cozy", "abc", "maracaibo"].map(cover => books.find(candidate => candidate.cover === cover)!).filter(Boolean)
    : books.filter(candidate => candidate.slug !== book.slug)
      .sort((a,b) => Number(Boolean(b.christmas) === Boolean(book.christmas)) - Number(Boolean(a.christmas) === Boolean(book.christmas)))
      .slice(0,4);

  return (
    <main lang={locale} className={styles.storeHome}>
      <a href="#product" className={styles.skipLink}>{en ? "Skip to book" : "Ir al libro"}</a>
      <StoreHeader locale={locale} slug={book.slug} />
      <div id="product" className={detailStyles.container}>
        <section className={detailStyles.detail} aria-labelledby="book-title">
          <BookGallery title={bookTitle(book, locale)} slides={getBookGallery(book,locale)} locale={locale} />
          <div className={detailStyles.details}>
            <h1 id="book-title" lang={bookTitleLanguage(book, locale)}>{bookTitle(book, locale)}</h1>
            {book.subtitle && <p className={detailStyles.copy} lang="en">{book.subtitle}</p>}
            <p className={detailStyles.byline}>{en ? "By Greddys Martinez" : "Por Greddys Martinez"}</p>
            <p className={detailStyles.copy}>{content.description}</p>
            <BookPurchase book={book} locale={locale} />
            <div className={detailStyles.accordions}>
              <details>
                <summary>{en ? "More details" : "Más detalles"}</summary>
                <ul>{content.details.map(item => <li key={item}>{item}</li>)}</ul>
              </details>
              <details>
                <summary>{en ? "Book details" : "Detalles del libro"}</summary>
                <dl>
                  <dt>{en ? "Author" : "Autora"}</dt><dd>Greddys Martinez</dd>
                  <dt>{en ? "Format" : "Formato"}</dt><dd>{en ? "Paperback" : "Tapa blanda"}</dd>
                  <dt>{en ? "Language" : "Idioma"}</dt><dd>{(book.interiorLanguage ?? book.language)==="en" ? (en ? "English" : "Inglés") : (en ? "Spanish" : "Español")}</dd>
                  {book.pages && <><dt>{en ? "Pages" : "Páginas"}</dt><dd>{book.pages}</dd></>}
                  {book.asin && <><dt>ASIN</dt><dd>{book.asin}</dd></>}
                </dl>
              </details>
            </div>
          </div>
        </section>
        <section className={detailStyles.related} aria-labelledby="related-title">
          <h2 id="related-title">{en ? "You may also like" : "También te pueden gustar"}</h2>
          <div className={detailStyles.relatedGrid}>
            {related.map(candidate => <Link key={candidate.slug} href={bookPath(candidate,locale)} className={detailStyles.relatedCard}>
              <div><BookImage src={withBasePath(getDetailCover(candidate))} alt={`${en ? "Cover of" : "Portada de"} ${candidate.title}`} loading="lazy" /></div>
              <h3 lang={candidate.language ?? "es"}>{candidate.title}</h3>
              <span>{en ? "Coloring book" : "Libro para colorear"}</span>
            </Link>)}
          </div>
        </section>
      </div>
      <StoreFooter locale={locale} />
    </main>
  );
}
