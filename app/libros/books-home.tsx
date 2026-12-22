import { StoreHeader } from "./store-header";
import type { BookLocale } from "./books";
import { CookieSettingsButton } from "@/components/consent-banner";
import { Catalog } from "./catalog";
import { BookImage, AmazonAvailability } from "./book-detail";
import { withBasePath } from "@/lib/site";
import styles from "./page.module.css";

export function BooksHome({locale}:{locale:BookLocale}) {
  const en = locale === "en";
  return (
    <main lang={locale} className={styles.storeHome}>
      <a href="#colecciones" className={styles.skipLink}>{en ? "Skip to books" : "Ir a los libros"}</a>
      <StoreHeader locale={locale} />
      <section className={styles.storeHero} aria-labelledby="book-hero-title">
        <BookImage className={styles.heroPhoto} src={withBasePath("/images/libros/christmas-home-hero.webp")} alt={en ? "Three children share Venezuelan Christmas books next to a nativity scene and a lit tree." : "Tres niños comparten los libros de Navidad venezolana junto a un pesebre y un árbol iluminado."} width={2022} height={778} fetchPriority="high" />
        <div className={styles.storeHeroCopy}>
          <h1 id="book-hero-title">{en ? <>Christmas<br />to color</> : <>Navidad<br />para colorear</>}</h1>
          <p>{en ? "Let our children grow up with the traditions of home, too." : "Que nuestros niños también crezcan con las tradiciones de casa."}</p>
          <a className={styles.storeCta} href="#navidad">{en ? "Explore the collection" : "Ver la colección"}</a>
          <div className={styles.heroAmazon}><span className={styles.heroBadgeDesktop}><AmazonAvailability light locale={locale} /></span><span className={styles.heroBadgeMobile}><AmazonAvailability locale={locale} /></span></div>
        </div>
      </section>
      <Catalog locale={locale} />
      <footer className={styles.storeFooter}>
        <span>© 2026 By Greddys Martinez</span>
        <a href="/">{en ? "Portfolio" : "Portafolio"}</a>
        <a href="https://shop.greddys.com/pages/privacy-policy">{en ? "Privacy policy" : "Política de privacidad"}</a>
          <CookieSettingsButton className={styles.cookieSettingsLink} />
        <p className={styles.amazonTrademark}>{en ? "As an Amazon Associate I earn from qualifying purchases." : "En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables."}</p>
        <p className={styles.amazonTrademark}>{en ? "Amazon and the Amazon logo are trademarks of Amazon.com, Inc. or its affiliates." : "Amazon y el logotipo de Amazon son marcas comerciales de Amazon.com, Inc. o de sus filiales."}</p>
      </footer>
    </main>
  );
}
