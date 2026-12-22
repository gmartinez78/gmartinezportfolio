import type { Metadata } from "next";
import { BooksHome } from "./books-home";
import { BooksCollectionSchema, booksMetadata } from "./book-seo";

export const metadata: Metadata = booksMetadata("es");

export default function LibrosPage() {
  return <><BooksCollectionSchema locale="es" /><BooksHome locale="es" /></>;
}
