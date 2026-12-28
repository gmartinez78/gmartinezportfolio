"use client";

import { useState, type ImgHTMLAttributes, type MouseEvent, type DragEvent } from "react";
import { type Book, type BookLocale } from "./books";
import { withBasePath } from "@/lib/site";
import styles from "./detail.module.css";
import { GeoPurchase } from "./geo-purchase";
import { storeDestinations } from "./store-destinations";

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

// Use the existing, working Fourthwall opt-in rather than collect email on
// the static website. This signs up for general updates, not a title-specific alert.
export function BookReleaseUpdates({ locale }: { locale: BookLocale }) {
  const en = locale === "en";
  return (
    <div className={styles.releaseUpdates}>
      <a href={storeDestinations(locale).newsletter}>
        {en ? "Notify me about new books" : "Avísame de nuevos libros"}
      </a>
      <p>{en ? "General email updates from the shop, including new books." : "Novedades generales de la tienda por correo, incluidos nuevos libros."}</p>
    </div>
  );
}

export function BookPurchase({ book, locale = "es" }: { book: Book; locale?: BookLocale }) {
  const en = locale === "en";
  if (!book.asin || book.markets.length === 0) return <><p className={styles.comingSoon}>{en ? "Coming soon" : "Próximamente"}</p><BookReleaseUpdates locale={locale} /></>;
  return (
    <>
      <div className={styles.buy}>
        <GeoPurchase book={book} locale={locale} className={`${styles.button} ${styles.usa}`} helperClassName={styles.geoHelper}>
          <span>{en ? "Buy on Amazon" : "Comprar en Amazon"}</span><AmazonAvailability light decorative locale={locale} />
        </GeoPurchase>
      </div>
      <p className={styles.buyNote}>{en ? "Check price and availability on Amazon." : "El precio y la disponibilidad se consultan en Amazon."}</p>
    </>
  );
}
