import type { Metadata } from "next";
import { Catalog } from "./catalog";
import styles from "./page.module.css";

const url = "https://greddys.com/libros/";
const title = "Libros para colorear | Greddys Martinez";
const description = "Viaja por Venezuela, redescubre sus tradiciones y celebra la Navidad con los libros para colorear de Greddys Martinez.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", url, title, description, locale: "es_ES", images: ["/images/libros/belen.webp"] },
};

export default function LibrosPage() {
  return (
    <main lang="es" className={styles.main}>
      <header className={styles.hero}>
        <p className={styles.byline}>By Greddys Martinez</p>
        <h1>Libros para colorear</h1>
        <p>Un pedacito de Venezuela para colorear. Recorre sus ciudades, vuelve a los sabores de casa y celebra sus tradiciones, página a página.</p>
      </header>
      <Catalog />
    </main>
  );
}
