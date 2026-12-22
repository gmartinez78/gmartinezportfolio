import { StoreHeader } from "./store-header";
import { type BookLocale, markets, primaryMarkets, marketName } from "./books";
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
      <section className={styles.bioShell} aria-labelledby="author-heading">
        <article className={styles.bio}>
          <div className={styles.bioMedia}>
            <BookImage className={styles.bioPortrait} src={withBasePath("/images/libros/greddys-author.webp")} alt={en ? "Greddys Martinez, Venezuelan designer, with her Maracaibo mug and capybara" : "Greddys Martinez, diseñadora venezolana, con su taza de Maracaibo y el chigüire"} width={1122} height={1402} loading="lazy" />
            <section className={styles.bioMarketSelector} aria-labelledby="catalog-market-heading">
              <h2 id="catalog-market-heading">{en ? "All Amazon stores" : "Todas las tiendas de Amazon"}</h2>
              <nav className={styles.storeAuthorLinks} aria-label={en ? "Complete catalog by country" : "Catálogo completo por país"}>
                {primaryMarkets.map(country => <a key={country} href={`https://www.${markets[country].domain}/stores/author/B0HTSQHSCT/allbooks`}>{en ? "Books in" : "Libros en"} {marketName(country,locale)}</a>)}
              </nav>
            </section>
          </div>
          <div className={styles.bioCopy}>
            <h2 id="author-heading">{en ? <>Venezuela always<br />travels with you</> : <>Venezuela siempre<br />viaja contigo</>}</h2>
            <p>{en ? "I'm Greddys Martinez. I was born in Maracaibo: Venezuelan by birth, a designer by profession, and a traveler at heart." : "Soy Greddys Martinez. Nací en Maracaibo: venezolana de nacimiento, diseñadora de profesión y viajera por vocación."}</p>
            <p>{en ? "Living far from Venezuela made me appreciate our stories, flavors, and traditions." : "Vivir lejos de Venezuela me hizo valorar nuestras historias, sabores y tradiciones."}</p>
            <p>{en ? "That’s why I create illustrated mugs, coloring books, and T-shirts inspired by our roots, so wherever you are, you can share a little piece of Venezuela with the people you love." : "Por eso creo tazas ilustradas, libros para colorear y franelas inspiradas en nuestras raíces, para que, estés donde estés, puedas compartir un pedacito de Venezuela con quienes amas."}</p>
            <p>{en ? "Because carrying Venezuela with you is being a little closer to home." : "Porque llevar a Venezuela contigo es estar más cerquita de casa."}</p>
            <p className={styles.bioContact}><strong>{en ? "Would you like to get in touch?" : "¿Te gustaría contactar conmigo?"}</strong><br />{en ? "Write to me at" : "Escríbeme a"} <a href="mailto:greddysmartinez5@gmail.com">greddysmartinez5@gmail.com</a>.</p>
          </div>
        </article>
      </section>
      <footer className={styles.storeFooter}>
        <span>© 2026 By Greddys Martinez</span>
        <a href="/">{en ? "Portfolio" : "Portafolio"}</a>
        <a href="https://shop.greddys.com/pages/privacy-policy">{en ? "Privacy policy" : "Política de privacidad"}</a>
          <CookieSettingsButton className={styles.cookieSettingsLink} />
        <p className={styles.amazonTrademark}>{en ? "Amazon and the Amazon logo are trademarks of Amazon.com, Inc. or its affiliates." : "Amazon y el logotipo de Amazon son marcas comerciales de Amazon.com, Inc. o de sus filiales."}</p>
      </footer>
    </main>
  );
}
