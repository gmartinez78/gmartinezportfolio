import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { books, bookPath } from "../books";
import { BookGallery, BookPurchase, BookImage } from "../book-detail";
import { getBookContent, getBookGallery, getDetailCover } from "../book-content";
import { withBasePath } from "@/lib/site";
import detailStyles from "../detail.module.css";
import styles from "../page.module.css";

type PageProps = { params: Promise<{ libro: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return books.map((book) => ({ libro: book.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { libro } = await params;
  const book = books.find((option) => option.slug === libro);
  if (!book) return {};
  const title = `${book.title} | Greddys Martinez`;
  const description = getBookContent(book).description;
  const url = `https://greddys.com${bookPath(book)}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title, description, locale: "es_ES", images: [`/images/libros/${book.cover}.webp`] },
  };
}

export default async function BookPage({ params }: PageProps) {
  const { libro } = await params;
  const book = books.find((option) => option.slug === libro);
  if (!book) notFound();

  const content = getBookContent(book);
  const related = book.cover === "recetas"
    ? ["belen", "cozy", "abc", "maracaibo"].map(cover => books.find(candidate => candidate.cover === cover)!).filter(Boolean)
    : books.filter(candidate => candidate.slug !== book.slug)
      .sort((a,b) => Number(Boolean(b.christmas) === Boolean(book.christmas)) - Number(Boolean(a.christmas) === Boolean(book.christmas)))
      .slice(0,4);

  return (
    <main lang="es" className={styles.storeHome}>
      <a href="#product" className={styles.skipLink}>Ir al libro</a>
      <header className={styles.storeHeader}>
        <nav className={styles.storeNav} aria-label="Navegación de la tienda de libros">
          <a href="/libros/">Home</a>
          <details className={detailStyles.navMenu}>
            <summary>Colecciones <span aria-hidden="true">⌄</span></summary>
            <div className={detailStyles.navItems}>
              <a href="/libros/#navidad">Navidad venezolana</a>
              <a href="/libros/#viaja">Viaja por Venezuela</a>
            </div>
          </details>
        </nav>
        <a href="/libros/" className={styles.storeLogo} aria-label="By Greddys Martinez, libros">
          <img src={withBasePath("/images/libros/shop-logo.webp")} alt="Greddys Martinez" width={320} height={107} />
        </a>
        <nav className={styles.storeLinks} aria-label="Otras tiendas">
          <a href="https://shop.greddys.com/">Tazas</a>
          <a href="https://pinta.greddys.com/">Pinta</a>
        </nav>
      </header>
      <div id="product" className={detailStyles.container}>
        <section className={detailStyles.detail} aria-labelledby="book-title">
          <BookGallery title={book.title} slides={getBookGallery(book)} />
          <div className={detailStyles.details}>
            <h1 id="book-title" lang={book.language}>{book.title}</h1>
            <p className={detailStyles.byline}>Por Greddys Martinez</p>
            <p className={detailStyles.copy}>{content.description}</p>
            <BookPurchase book={book} />
            <div className={detailStyles.accordions}>
              <details>
                <summary>Más detalles</summary>
                <ul>{content.details.map(item => <li key={item}>{item}</li>)}</ul>
              </details>
              <details>
                <summary>Detalles del libro</summary>
                <dl>
                  <dt>Autora</dt><dd>Greddys Martinez</dd>
                  <dt>Formato</dt><dd>Tapa blanda</dd>
                  <dt>Idioma</dt><dd>{book.language==="en" ? "Inglés" : "Español"}</dd>
                  <dt>ASIN</dt><dd>{book.asin}</dd>
                </dl>
              </details>
            </div>
          </div>
        </section>
        <section className={detailStyles.related} aria-labelledby="related-title">
          <h2 id="related-title">También te pueden gustar</h2>
          <div className={detailStyles.relatedGrid}>
            {related.map(candidate => <Link key={candidate.slug} href={bookPath(candidate)} className={detailStyles.relatedCard}>
              <div><BookImage src={withBasePath(getDetailCover(candidate))} alt={`Portada de ${candidate.title}`} loading="lazy" /></div>
              <h3 lang={candidate.language}>{candidate.title}</h3>
              <span>Libro para colorear</span>
            </Link>)}
          </div>
        </section>
      </div>
      <footer className={detailStyles.footer}>
        <nav aria-label="Información">
          <a href="/libros/">Libros</a>
          <a href="https://shop.greddys.com/contact">Contacto</a>
          <a href="https://shop.greddys.com/pages/privacy-policy">Política de privacidad</a>
        </nav>
        © 2026 Greddys Martinez
        <p className={styles.amazonTrademark}>En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.</p>
        <p className={styles.amazonTrademark}>Amazon y el logotipo de Amazon son marcas comerciales de Amazon.com, Inc. o de sus filiales.</p>
      </footer>
    </main>
  );
}
