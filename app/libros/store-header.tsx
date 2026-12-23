"use client";

import { withBasePath } from "@/lib/site";
import type { BookLocale } from "./books";
import { storeDestinations } from "./store-destinations";
import styles from "./page.module.css";

export function StoreHeader({ locale, slug }: { locale: BookLocale; slug?: string }) {
  const en = locale === "en";
  const home = en ? "/libros/en/" : "/libros/";
  const alternate = (en ? "/libros/" : "/libros/en/") + (slug ? slug + "/" : "");
  const destinations = storeDestinations(locale);
  const collections = <><a href={`${home}#navidad`}>{en ? "Venezuelan Christmas" : "Navidad venezolana"}</a><a href={`${home}#viaja`}>{en ? "Travel through Venezuela" : "Viaja por Venezuela"}</a></>;
  const otherStores = <><a href={destinations.mugs}>{en ? "Mugs" : "Tazas"}</a><a href={destinations.shirts}>{en ? "T-shirts" : "Franelas"}</a></>;
  const about = <a href={`${home}#author-heading`}>{en ? "About me" : "Sobre mí"}</a>;
  const language = <a href={alternate} lang={en ? "es" : "en"} aria-label={en ? "Ver en español" : "View in English"} className={styles.languageSwitch}>{en ? "ES" : "EN"}</a>;
  return <header className={styles.storeHeader}>
    <nav className={styles.storeNav} aria-label={en ? "Book shop navigation" : "Navegación de la tienda de libros"}>
      <a href={home}>Home</a>
      <details className={styles.collectionMenu}><summary>{en ? "Collections" : "Colecciones"}</summary><div className={styles.collectionMenuItems}>{collections}</div></details>
      {about}
    </nav>
    <a href={home} className={styles.storeLogo} aria-label={en ? "By Greddys Martinez, books" : "By Greddys Martinez, libros"}><img src={withBasePath("/images/libros/shop-logo.webp")} alt="Greddys Martinez" width={320} height={107} /></a>
    <nav className={styles.storeLinks} aria-label={en ? "Other shops and language" : "Otras tiendas e idioma"}>{otherStores}{language}</nav>
    <details className={styles.mobileMenu} onKeyDown={event=>{if(event.key==="Escape" && event.currentTarget.open){event.currentTarget.open=false;event.currentTarget.querySelector("summary")?.focus();}}}>
      <summary><span className={styles.mobileOpenLabel}>{en ? "Menu" : "Menú"}</span><span className={styles.mobileCloseLabel}>{en ? "Close" : "Cerrar"}</span></summary>
      <nav aria-label={en ? "Book shop navigation" : "Navegación de libros"} onClick={event=>{if((event.target as Element).closest("a")){const menu=event.currentTarget.closest("details");if(menu) menu.open=false;}}}>
        <a href={home}>Home</a>
        <p>{en ? "Collections" : "Colecciones"}</p>{collections}
        {about}
        <p className={styles.mobileOtherStores}>{en ? "Other stores" : "Otras tiendas"}</p>{otherStores}
        {language}
      </nav>
    </details>
  </header>;
}
