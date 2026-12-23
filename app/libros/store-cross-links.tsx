import { withBasePath } from "@/lib/site";
import type { BookLocale } from "./books";
import { BookImage } from "./book-detail";
import { storeDestinations } from "./store-destinations";
import styles from "./page.module.css";

export function StoreCrossLinks({ locale }: { locale: BookLocale }) {
  const en = locale === "en";
  const links = storeDestinations(locale);
  return (
    <section className={styles.crossStoreRow} aria-label={en ? "Explore our other stores and shop updates" : "Descubre nuestras otras tiendas y novedades"}>
      <a className={`${styles.crossStorePromo} ${styles.crossStoreMugs}`} href={links.mugs} aria-label={en ? "Explore illustrated mugs" : "Explora las tazas ilustradas"}>
        <BookImage src={withBasePath("/images/libros/cross-store-mugs.webp")} alt={en ? "Illustrated Venezuela mug held against a Venezuelan mountain landscape" : "Taza ilustrada de Venezuela frente a un paisaje de montañas venezolanas"} width={1920} height={640} loading="lazy" decoding="async" />
        <span className={styles.crossStoreBadge}>{en ? "Mugs" : "Tazas"}</span>
        <div className={styles.crossStoreCaption}>
          <h2>{en ? "Some days, a cup of coffee tastes like home." : "Hay días en que un café sabe a casa."}</h2>
          <p>{en ? "Venezuelan flowers, flavors, and traditions to keep you company wherever you are." : "Flores, sabores y tradiciones venezolanas para acompañarte donde estés."}</p>
          <span className={styles.crossStoreButton}>{en ? "Explore mugs" : "Explora las tazas"}</span>
        </div>
      </a>
      <a className={`${styles.crossStorePromo} ${styles.crossStoreShirts}`} href={links.shirts} aria-label={en ? "Explore Pinta T-shirts" : "Explora las franelas Pinta"}>
        <BookImage src={withBasePath("/images/libros/cross-store-pinta.png")} alt={en ? "Two people wearing illustrated Venezuelan Christmas T-shirts beside a festive table" : "Dos personas con franelas venezolanas ilustradas en una mesa navideña"} width={1114} height={1411} loading="lazy" decoding="async" />
        <span className={styles.crossStoreBadge}>{en ? "T-shirts" : "Franelas"}</span>
        <div className={styles.crossStoreCaption}>
          <h2>{en ? "Wear Venezuelan tradition" : "Viste la tradición venezolana"}</h2>
          <p>{en ? "Hallacas, pan de jamón, and the little Christmas donkey. What are you wearing this Christmas?" : "Hallacas, pan de jamón y burrito sabanero. ¿Cuál es tu pinta para Navidad?"}</p>
          <span className={styles.crossStoreButton}>{en ? "Explore Pinta" : "Explora Pinta"}</span>
        </div>
      </a>
      <article className={styles.crossStoreNewsletter}>
        <div className={styles.crossStoreNewsletterMedia}>
          <BookImage src={withBasePath("/images/libros/cross-store-books.jpg")} alt={en ? "Venezuelan Christmas coloring books on linen, with Camino a Belén open at the Nativity scene" : "Libros navideños venezolanos sobre lino, con Camino a Belén abierto en una escena del pesebre"} width={1254} height={1640} loading="lazy" decoding="async" />
        </div>
        <div className={styles.crossStoreNewsletterBody}>
          <h2>{en ? "A little closer to home" : "Más cerquita de casa"}</h2>
          <p>{en ? "New illustrated books, mugs and tees." : "Nuevos libros, tazas ilustradas y franelas."}</p>
          <a className={styles.crossStoreNewsletterButton} href={links.newsletter}>{en ? "Subscribe" : "Suscribirme"}</a>
        </div>
      </article>
    </section>
  );
}
