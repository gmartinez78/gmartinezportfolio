import type { Metadata } from "next";
import { BooksHome } from "../books-home";
import { BooksCollectionSchema, booksMetadata } from "../book-seo";

export const metadata: Metadata = booksMetadata("en");

export default function EnglishBooksPage() {
  return <><BooksCollectionSchema locale="en" /><BooksHome locale="en" /></>;
}
