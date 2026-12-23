"use client";

import { withBasePath } from "@/lib/site";
import type { BookLocale } from "./books";
import styles from "./page.module.css";

export function StoreHeader({ locale, slug }: { locale: BookLocale; slug?: string }) {
  const en = locale === "en";
  const home = en ? "/libros/en/" : "/libros/";
  const alternate = (en ? "/libros/" : "/libros/en/") + (slug ? slug + "/" : "");
  const collections = <><a href={`${home}#navidad`}>{en ? "Venezuelan Christmas" : "Navidad venezolana"}</a><a href={`${home}#viaja`}>{en ? "Travel through Venezuela" : "Viaja por Venezuela"}</a></>;
  const otherStores = <><a href={en ? "https://shop.greddys.com/pages/shop-in-english" : "https://shop.greddys.com/"}>{en ? "Explore mug collections" : "Ver colección de tazas"}</a><a href="https://pinta.greddys.com/">{en ? "Explore Pinta shirts" : "Ver franelas Pinta"}</a><a href={alternate} lang={en ? "es" : "en"} aria-label={en ? "Ver en español" : "View in English"} className={styles.languageSwitch}>{en ? "ES" : "EN"}</a></>;
  return <header className={styles.storeHeader}>
    <nav className={styles.storeNav} aria-label={en ? "Book shop navigation" : "Navegación de la tienda de libros"}>
      <a href={home}>Home</a>
      <details className={styles.collectionMenu}><summary>{en ? "Collections" : "Colecciones"}</summary><div className={styles.collectionMenuItems}>{collections}</div></details>
    </nav>
    <a href={home} className={styles.storeLogo} aria-label={en ? "By Greddys Martinez, books" : "By Greddys Martinez, libros"}><img src={withBasePath("/images/libros/shop-logo.webp")} alt="Greddys Martinez" width={320} height={107} /></a>
    <nav className={styles.storeLinks} aria-label={en ? "Other shops and language" : "Otras tiendas e idioma"}>{otherStores}</nav>
    <details className={styles.mobileMenu} onKeyDown={event=>{if(event.key==="Escape" && event.currentTarget.open){event.currentTarget.open=false;event.currentTarget.querySelector("summary")?.focus();}}}><summary>{en ? "Menu" : "Menú"}</summary><nav aria-label={en ? "Book shop navigation" : "Navegación de libros"} onClick={event=>{if((event.target as Element).closest("a")){const menu=event.currentTarget.closest("details");if(menu) menu.open=false;}}}><a href={home}>Home</a><p>{en ? "Collections" : "Colecciones"}</p>{collections}{otherStores}</nav></details>
  </header>;
}
