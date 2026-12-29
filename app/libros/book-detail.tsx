"use client";

import { useState, useRef, useId, type FormEvent, type ImgHTMLAttributes, type MouseEvent, type DragEvent } from "react";
import { bookTitle, type Book, type BookLocale } from "./books";
import { withBasePath } from "@/lib/site";
import styles from "./detail.module.css";
import { GeoPurchase } from "./geo-purchase";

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

// One release-specific, consent-based signup. A successful response means
// the private record was acknowledged by the backend (not a general newsletter).
const releaseEndpoint = "https://jpkmliflotczqcynkdqe.supabase.co/functions/v1/book-release-interest";
const consentVersion = "2026-12-29-release-only-v1";
export function BookReleaseUpdates({ book, locale }: { book:Book; locale:BookLocale }) {
  const en = locale === "en";
  const title = bookTitle(book, locale);
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const [status,setStatus] = useState<"idle"|"sending"|"success"|"error">("idle");
  const [message,setMessage] = useState("");
  const open = () => { setStatus("idle"); setMessage(""); dialog.current?.showModal(); };
  const close = () => dialog.current?.close();
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if(status==="sending")return;
    const values=new FormData(event.currentTarget);
    const payload={name:String(values.get("name")??""),email:String(values.get("email")??""),website:String(values.get("website")??""),bookSlug:book.slug, locale, consent:values.get("consent")==="yes",consentVersion};
    setStatus("sending");setMessage("");
    try {
      const result=await fetch(releaseEndpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
      const answer=await result.json();
      if(!result.ok||answer.ok!==true)throw new Error(result.status===429?"rate":"submit");
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error&&error.message==="rate"?(en?"Too many attempts. Please try again later.":"Demasiados intentos. Inténtalo más tarde."):(en?"We couldn't save your request. Please try again.":"No pudimos guardar tu solicitud. Inténtalo de nuevo."));
    }
  }
  return <div className={styles.releaseUpdates}>
    <button type="button" className={styles.releaseTrigger} onClick={open} aria-haspopup="dialog">{en?"Notify me":"Avísame cuando esté disponible"}</button>
    <dialog ref={dialog} className={styles.releaseDialog} aria-labelledby={id+"-title"} onClick={event=>{if(event.target===event.currentTarget)close();}}>
      <div className={styles.releaseDialogBody}>
        <button type="button" onClick={close} className={styles.releaseClose} aria-label={en?"Close":"Cerrar"}>×</button>
        <div className={styles.releaseBookPreview}><BookImage src={withBasePath(`/images/libros/details/covers/${book.cover}.webp`)} alt="" /></div>
        <h2 id={id+"-title"}>{status==="success"?(en?"You're on the list!":"¡Ya estás en la lista!"):(en?"Don't miss a new story":"No te pierdas una nueva historia")}</h2>
        <p className={styles.releaseBookTitle}>{title}</p>
        {status==="success"?<><p role="status">{en?"Your release notification request has been saved.":"Tu solicitud de aviso de lanzamiento se ha guardado."}</p><button type="button" onClick={close} className={styles.releaseSubmit}>{en?"Done":"Listo"}</button></>:
        <form className={styles.releaseForm} onSubmit={submit}>
          <p>{en?"Leave your name and email and we’ll let you know when this book is available.":"Déjanos tu nombre y correo y te avisaremos cuando este libro esté disponible."}</p>
          <label htmlFor={id+"-name"}>{en?"Name":"Nombre"}</label>
          <input id={id+"-name"} name="name" required maxLength={120} autoComplete="name" />
          <label htmlFor={id+"-email"}>{en?"Email":"Correo electrónico"}</label>
          <input id={id+"-email"} name="email" type="email" required maxLength={254} autoComplete="email" />
          <div className={styles.releaseHoneypot} aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          <label className={styles.releaseConsent}><input name="consent" type="checkbox" value="yes" required /> <span>{en?"I consent to By Greddys Martinez recording my name and email to notify me about this book's availability, and keeping this information only as long as needed for that request. I can withdraw my request through ":"Doy mi consentimiento para que By Greddys Martinez registre mi nombre y correo para avisarme de la disponibilidad de este libro y conserve estos datos solo el tiempo necesario para gestionar mi solicitud. Puedo retirarla a través de "}<a href="https://shop.greddys.com/contact" target="_blank" rel="noopener noreferrer">{en?"contact":"contacto"}</a>. {en?"See also our ":"Consulta también nuestra "}<a href="https://shop.greddys.com/pages/privacy-policy" target="_blank" rel="noopener noreferrer">{en?"privacy policy":"política de privacidad"}</a>.</span></label>
          {message&&<p role="alert" className={styles.releaseError}>{message}</p>}
          <button type="submit" className={styles.releaseSubmit} disabled={status==="sending"}>{status==="sending"?(en?"Saving…":"Guardando…"):(en?"Notify me":"Avísame")}</button>
        </form>}
      </div>
    </dialog>
  </div>;
}

export function BookPurchase({ book, locale = "es" }: { book: Book; locale?: BookLocale }) {
  const en = locale === "en";
  if (!book.asin || book.markets.length === 0) return <><p className={styles.comingSoon}>{en ? "Coming soon" : "Próximamente"}</p><BookReleaseUpdates book={book} locale={locale} /></>;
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
