import type { Metadata } from "next";
import { Catalog } from "./catalog";
import { BookImage, AmazonAvailability } from "./book-detail";
import { withBasePath } from "@/lib/site";
import styles from "./page.module.css";

const url = "https://greddys.com/libros/";
const title = "Libros para colorear | Greddys Martinez";
const description = "Viaja por Venezuela, redescubre sus tradiciones y celebra la Navidad con los libros para colorear de Greddys Martinez.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", url, title, description, locale: "es_ES", images: ["/images/libros/christmas-home-hero.webp"] },
};

export default function LibrosPage() {
  return (
    <main lang="es" className={styles.storeHome}>
      <a href="#colecciones" className={styles.skipLink}>Ir a los libros</a>
      <header className={styles.storeHeader}>
        <nav className={styles.storeNav} aria-label="Navegación de la tienda de libros">
          <a href="/libros/">Home</a>
          <a href="#colecciones">Colecciones <span aria-hidden="true">⌄</span></a>
        </nav>
        <a href="/libros/" className={styles.storeLogo} aria-label="By Greddys Martinez, libros">
          <img src={withBasePath("/images/libros/shop-logo.webp")} alt="Greddys Martinez" width={320} height={107} />
        </a>
        <nav className={styles.storeLinks} aria-label="Otras tiendas">
          <a href="https://shop.greddys.com/">Tazas</a>
          <a href="https://pinta.greddys.com/">Pinta</a>
        </nav>
      </header>
      <section className={styles.storeHero} aria-labelledby="book-hero-title">
        <BookImage className={styles.heroPhoto} src={withBasePath("/images/libros/christmas-home-hero.webp")} alt="Tres niños comparten los libros de Navidad venezolana junto a un pesebre y un árbol iluminado." width={2022} height={778} fetchPriority="high" />
        <div className={styles.storeHeroCopy}>
          <h1 id="book-hero-title">Navidad<br />para colorear</h1>
          <p>Que nuestros niños también crezcan con las tradiciones de casa.</p>
          <a className={styles.storeCta} href="#navidad">Ver la colección</a>
          <div className={styles.heroAmazon}><AmazonAvailability light /></div>
        </div>
      </section>
      <Catalog />
      <footer className={styles.storeFooter}>
        <span>© 2026 By Greddys Martinez</span>
        <a href="/">Portafolio</a>
        <a href="https://shop.greddys.com/pages/privacy-policy">Política de privacidad</a>
        <p className={styles.amazonTrademark}>En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.</p>
        <p className={styles.amazonTrademark}>Amazon y el logotipo de Amazon son marcas comerciales de Amazon.com, Inc. o de sus filiales.</p>
      </footer>
    </main>
  );
}
