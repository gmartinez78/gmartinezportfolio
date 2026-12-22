import type { Metadata } from "next";
import { BookProduct } from "../book-product";
import { CookieSettingsButton } from "@/components/consent-banner";
import Link from "next/link";
import { notFound } from "next/navigation";
import { books, bookPath, type BookLocale, type Book } from "../books";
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
    alternates: { canonical: url, languages:{es:url,en:`https://greddys.com${bookPath(book,"en")}`} },
    openGraph: { type: "website", url, title, description, locale: "es_ES", images: [`/images/libros/${book.cover}.webp`] },
  };
}

export default async function BookPage({ params }: PageProps) {
  const { libro } = await params;
  const book = books.find((option) => option.slug === libro);
  if (!book) notFound();

  return <BookProduct book={book} locale="es" />;
}
