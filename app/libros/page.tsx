import type { Metadata } from "next";
import { BooksHome } from "./books-home";
const url = "https://greddys.com/libros/";
const title = "Libros para colorear | Greddys Martinez";
const description = "Viaja por Venezuela, redescubre sus tradiciones y celebra la Navidad con los libros para colorear de Greddys Martinez.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url, languages: { es: url, en: url+"en/" } },
  openGraph: { type: "website", url, title, description, locale: "es_ES", images: ["/images/libros/christmas-home-hero.webp"] },
};

export default function LibrosPage() {return <BooksHome locale="es"/>;}
