import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { books } from "../../books";
import { BookProduct } from "../../book-product";
import { BookPageSchema, singleBookMetadata } from "../../book-seo";

type PageProps = { params: Promise<{ libro: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return books.map((book) => ({ libro: book.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { libro } = await params;
  const book = books.find((option) => option.slug === libro);
  return book ? singleBookMetadata(book, "en") : {};
}

export default async function EnglishBookPage({ params }: PageProps) {
  const { libro } = await params;
  const book = books.find((option) => option.slug === libro);
  if (!book) notFound();

  return <><BookPageSchema book={book} locale="en" /><BookProduct book={book} locale="en" /></>;
}
