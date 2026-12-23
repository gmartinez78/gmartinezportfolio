"use client";

import { useEffect, useRef } from "react";
import { withBasePath } from "@/lib/site";
import type { BookLocale } from "./books";
import { storeDestinations } from "./store-destinations";
import { storeSocials } from "./store-socials";
import styles from "./page.module.css";

export function StoreHeader({ locale, slug }: { locale: BookLocale; slug?: string }) {
  const en = locale === "en";
  const home = en ? "/libros/en/" : "/libros/";
  const alternate = (en ? "/libros/" : "/libros/en/") + (slug ? slug + "/" : "");
  const destinations = storeDestinations(locale);
  const collectionMenu = useRef<HTMLDetailsElement>(null);
  const mobileDialog = useRef<HTMLDialogElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const mobileCollections = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const onOutside = (event: PointerEvent) => {
      if (collectionMenu.current?.open && !collectionMenu.current.contains(event.target as Node)) {
        collectionMenu.current.open = false;
      }
    };
    const desktop = window.matchMedia("(min-width: 1001px)");
    const onResize = () => {
      if (desktop.matches && mobileDialog.current?.open) mobileDialog.current.close();
      if (!desktop.matches && collectionMenu.current) collectionMenu.current.open = false;
    };
    document.addEventListener("pointerdown", onOutside);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("pointerdown", onOutside);
      desktop.removeEventListener("change", onResize);
    };
  }, []);

  const localeName = en ? "Ver en español" : "View in English";
  const navigationName = en ? "Book shop navigation" : "Navegación de la tienda de libros";
  const collections = [
    { href: `${home}#navidad`, name: en ? "Venezuelan Christmas" : "Navidad venezolana" },
    { href: `${home}#viaja`, name: en ? "Travel through Venezuela" : "Viaja por Venezuela" },
    { href: `${home}#colecciones`, name: en ? "All books" : "Todos los libros" },
  ];
  const otherStores = [
    { href: destinations.mugs, name: en ? "Mugs" : "Tazas" },
    { href: destinations.shirts, name: en ? "T-shirts" : "Franelas" },
  ];
  const renderLinks = (links: { href: string; name: string }[]) =>
    links.map(({ href, name }) => <a key={href} href={href}>{name}</a>);
  const renderLogo = () => (
    <a href={home} className={styles.storeLogo} aria-label={en ? "By Greddys Martinez, books" : "By Greddys Martinez, libros"}>
      <img src={withBasePath("/images/libros/shop-logo.webp")} alt="Greddys Martinez" width={320} height={107} />
    </a>
  );
  const renderSocials = () => (
    <nav className={styles.headerSocials} aria-label={en ? "Social media" : "Redes sociales"}>
      {storeSocials.map(({ name, href, icon }) =>
        <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>{icon}</a>
      )}
    </nav>
  );
  const renderLanguage = () => (
    <a href={alternate} lang={en ? "es" : "en"} aria-label={localeName}>{en ? "ES" : "EN"}</a>
  );
  const renderHome = () => <a href={home}>{en ? "Home" : "Inicio"}</a>;
  const renderAbout = () => <a href={`${home}#author-heading`}>{en ? "About me" : "Sobre mí"}</a>;

  return (
    <header className={styles.storeHeader}>
      <nav className={styles.storeNav} aria-label={navigationName}>
        {renderHome()}
        {renderLanguage()}
        <details ref={collectionMenu} className={styles.collectionMenu} onKeyDown={event => {
          if (event.key === "Escape" && event.currentTarget.open) {
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary")?.focus();
          }
        }}>
          <summary>{en ? "Collections" : "Colecciones"}</summary>
          <div className={styles.collectionMenuItems} onClick={event => {
            if ((event.target as Element).closest("a") && collectionMenu.current) collectionMenu.current.open = false;
          }}>{renderLinks(collections)}</div>
        </details>
        {renderAbout()}
        <span className={styles.storeNavDivider} aria-hidden="true" />
        {renderLinks(otherStores)}
      </nav>
      <button ref={mobileToggle} className={styles.mobileMenuToggle} type="button" aria-label={en ? "Open menu" : "Abrir menú"} aria-haspopup="dialog" aria-controls="books-store-menu" onClick={() => mobileDialog.current?.showModal()}>
        <svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
      </button>
      {renderLogo()}
      {renderSocials()}
      <dialog ref={mobileDialog} id="books-store-menu" aria-label={navigationName} className={styles.mobileStoreDialog} onClose={() => {
        if (mobileCollections.current) mobileCollections.current.open = false;
        if (mobileToggle.current?.getClientRects().length) mobileToggle.current.focus();
      }}>
        <div className={styles.mobileDialogHeader}>
          <button type="button" className={styles.mobileCloseButton} aria-label={en ? "Close menu" : "Cerrar menú"} onClick={() => mobileDialog.current?.close()} autoFocus>
            <svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="m5 5 14 14M19 5 5 19" /></svg>
          </button>
          {renderLogo()}
          {renderSocials()}
        </div>
        <nav className={styles.mobileStoreNav} aria-label={navigationName} onClick={event => {
          if ((event.target as Element).closest("a")) mobileDialog.current?.close();
        }}>
          {renderHome()}
          {renderLanguage()}
          <details ref={mobileCollections} className={styles.mobileCollectionMenu}>
            <summary>{en ? "Collections" : "Colecciones"}</summary>
            <div className={styles.mobileCollectionItems}>{renderLinks(collections)}</div>
          </details>
          {renderAbout()}
          <hr className={styles.mobileStoreDivider} />
          {renderLinks(otherStores)}
        </nav>
      </dialog>
    </header>
  );
}
