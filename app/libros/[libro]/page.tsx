import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { books, bookPath } from "../books";
import { MarketChooser } from "../market-chooser";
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
  const description = "Elige tu país para encontrar este libro para colorear de Greddys Martinez en Amazon.";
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

  return (
    <main lang="es" className={styles.main}>
      <Link href="/libros/" className={styles.more}>← Todos los libros</Link>
      <div className={styles.bookLayout}>
        <div className={styles.cover}>
          <Image unoptimized priority fill sizes="(max-width: 720px) 94vw, 420px" src={`/images/libros/${book.cover}.webp`} alt={`Portada de ${book.title}`} />
        </div>
        <div className={styles.bookDetails}>
          <p className={styles.byline}>By Greddys Martinez</p>
          <h1 lang={book.language}>{book.title}</h1>
          <MarketChooser book={book} />
        </div>
      </div>
    </main>
  );
}
