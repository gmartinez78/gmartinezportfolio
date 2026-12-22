"use client";

import { useState, type ImgHTMLAttributes, type MouseEvent, type DragEvent } from "react";
import { type Book, markets, primaryMarkets, getBookLink, type MarketCode, type BookLocale, marketName } from "./books";
import { withBasePath } from "@/lib/site";
import styles from "./detail.module.css";

// A narrowly scoped deterrent against casual image saving. This is not DRM;
// public images can still be downloaded or captured by a browser or OS.
export const bookImageProtection = {
  draggable: false as const,
  onContextMenu: (event: MouseEvent<HTMLImageElement>) => event.preventDefault(),
  onDragStart: (event: DragEvent<HTMLImageElement>) => event.preventDefault(),
};

export function BookImage(props: ImgHTMLAttributes<HTMLImageElement>) {
  return <img {...props} {...bookImageProtection} />;
}

// Original Spanish publisher lockup supplied by Amazon Associates:
// https://affiliate-program.amazon.com/help/operating/amazonmarks/
export function AmazonAvailability({ light = false, decorative = false, locale = "es" }: { light?: boolean; decorative?: boolean; locale?: BookLocale }) {
  return <img src={withBasePath(`/images/libros/amazon-available-${locale === "en" ? "en-" : ""}${light ? "white" : "squid"}.png`)} width={90} height={43} className={styles.amazonBadge} alt={decorative ? "" : (locale === "en" ? "Available at Amazon" : "Disponible en Amazon")} />;
}

export type Slide = { src: string; label: string };
export function BookGallery({ title, slides, locale = "es" }: { title: string; slides: Slide[]; locale?: BookLocale }) {
  const en = locale === "en";
  const [selected, setSelected] = useState(0);
  return (
    <div className={styles.gallery} aria-label={`${en ? "Preview of" : "Vista previa de"} ${title}`}>
      <div className={styles.thumbs}>
        {slides.map(({src, label}, index) => (
          <button className={styles.thumb} key={src} type="button" aria-label={`${en ? "View" : "Ver"} ${label}`} aria-pressed={selected === index} onClick={() => setSelected(index)}>
            <BookImage src={withBasePath(src)} alt="" />
          </button>
        ))}
      </div>
      <div className={styles.stage}>
        <BookImage className={selected === 0 ? styles.front : undefined} src={withBasePath(slides[selected].src)} alt={slides[selected].label} fetchPriority="high" />
        <span className={styles.srOnly} aria-live="polite">{en ? "Image" : "Imagen"} {selected + 1} {en ? "of" : "de"} {slides.length}</span>
      </div>
    </div>
  );
}

export function BookPurchase({ book, locale = "es" }: { book: Book; locale?: BookLocale }) {
  const en = locale === "en";
  const [country, setCountry] = useState<MarketCode | "">("");
  const otherMarkets = (Object.keys(markets) as MarketCode[]).filter(code => code !== "US" && code !== "ES" && getBookLink(book, code).direct);
  const selected = country ? getBookLink(book, country) : null;
  return (
    <>
      {primaryMarkets.some(code => getBookLink(book,code).affiliate) && <p id="primary-affiliate-disclosure" className={styles.paidLinkNote}>{en ? "Paid links" : "Enlaces remunerados"}</p>}
      <div className={styles.buy}>
        {primaryMarkets.map(code => {
          const link = getBookLink(book, code);
          return link.direct && <a key={code} className={`${styles.button} ${code === "US" ? styles.usa : styles.spain}`} href={link.url} target="_blank" rel={link.affiliate ? "sponsored noopener noreferrer" : "noopener noreferrer"} aria-describedby={link.affiliate ? "primary-affiliate-disclosure" : undefined}><span>{en ? "Buy on Amazon " + marketName(code,locale) : "Comprar en " + link.label}</span><AmazonAvailability light={code === "US"} decorative locale={locale} /></a>;
        })}
      </div>
      <label className={styles.countryLabel} htmlFor="book-country">{en ? "Are you in another country?" : "¿Estás en otro país?"}</label>
      <div className={styles.countryRow}>
        <select id="book-country" value={country} onChange={event => setCountry(event.target.value as MarketCode | "")}>
          <option value="">{en ? "Select your country" : "Selecciona tu país"}</option>
          {otherMarkets.map(code => <option key={code} value={code}>{marketName(code,locale)}</option>)}
        </select>
        {selected?.direct
          ? <a className={styles.countryGo} href={selected.url} target="_blank" rel={selected.affiliate ? "sponsored noopener noreferrer" : "noopener noreferrer"} aria-describedby={selected.affiliate ? "selected-affiliate-disclosure" : undefined}>{en ? "Go to Amazon →" : "Ir a Amazon →"}</a>
          : <button type="button" className={styles.countryGo} disabled>{en ? "Go to Amazon →" : "Ir a Amazon →"}</button>}
      </div>
      {selected?.affiliate && <p id="selected-affiliate-disclosure" className={styles.paidLinkNote}>{en ? "Paid link" : "Enlace remunerado"}</p>}
      <p className={styles.buyNote}>{en ? "Check price and availability on Amazon." : "El precio y la disponibilidad se consultan en Amazon."}</p>
    </>
  );
}
