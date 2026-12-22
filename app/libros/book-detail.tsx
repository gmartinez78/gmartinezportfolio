"use client";

import { useState, type ImgHTMLAttributes, type MouseEvent, type DragEvent } from "react";
import { type Book, markets, primaryMarkets, getBookLink, type MarketCode } from "./books";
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
export function AmazonAvailability({ light = false, decorative = false }: { light?: boolean; decorative?: boolean }) {
  return <img src={withBasePath(`/images/libros/amazon-available-${light ? "white" : "squid"}.png`)} width={90} height={43} className={styles.amazonBadge} alt={decorative ? "" : "Disponible en Amazon"} />;
}

export type Slide = { src: string; label: string };
export function BookGallery({ title, slides }: { title: string; slides: Slide[] }) {
  const [selected, setSelected] = useState(0);
  return (
    <div className={styles.gallery} aria-label={`Vista previa de ${title}`}>
      <div className={styles.thumbs}>
        {slides.map(({src, label}, index) => (
          <button className={styles.thumb} key={src} type="button" aria-label={`Ver ${label}`} aria-pressed={selected === index} onClick={() => setSelected(index)}>
            <BookImage src={withBasePath(src)} alt="" />
          </button>
        ))}
      </div>
      <div className={styles.stage}>
        <BookImage className={selected === 0 ? styles.front : undefined} src={withBasePath(slides[selected].src)} alt={slides[selected].label} fetchPriority="high" />
        <span className={styles.srOnly} aria-live="polite">Imagen {selected + 1} de {slides.length}</span>
      </div>
    </div>
  );
}

export function BookPurchase({ book }: { book: Book }) {
  const [country, setCountry] = useState<MarketCode | "">("");
  const otherMarkets = (Object.keys(markets) as MarketCode[]).filter(code => code !== "US" && code !== "ES" && getBookLink(book, code).direct);
  const selected = country ? getBookLink(book, country) : null;
  return (
    <>
      <div className={styles.buy}>
        {primaryMarkets.map(code => {
          const link = getBookLink(book, code);
          return link.direct && <a key={code} className={`${styles.button} ${code === "US" ? styles.usa : styles.spain}`} href={link.url} target="_blank" rel={link.affiliate ? "sponsored noopener noreferrer" : "noopener noreferrer"}><AmazonAvailability light={code === "US"} decorative /><span>Comprar en {link.label}</span></a>;
        })}
      </div>
      <label className={styles.countryLabel} htmlFor="book-country">¿Estás en otro país?</label>
      <div className={styles.countryRow}>
        <select id="book-country" value={country} onChange={event => setCountry(event.target.value as MarketCode | "")}>
          <option value="">Selecciona tu país</option>
          {otherMarkets.map(code => <option key={code} value={code}>{markets[code].label.replace(/^Amazon /, "")}</option>)}
        </select>
        {selected?.direct
          ? <a className={styles.countryGo} href={selected.url} target="_blank" rel={selected.affiliate ? "sponsored noopener noreferrer" : "noopener noreferrer"}>Ir a Amazon →</a>
          : <button type="button" className={styles.countryGo} disabled>Ir a Amazon →</button>}
      </div>
      <p className={styles.buyNote}>El precio y la disponibilidad se consultan en Amazon.</p>
      <p className={styles.affiliateNote}>Los enlaces de afiliado de Amazon pueden generar una comisión para mí si realizas una compra.</p>
    </>
  );
}
