"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "@/components/locale-link";
import { OPEN_CONSENT_EVENT, readConsent, saveConsent, isBooksPath, type ConsentChoice } from "@/lib/analytics";
import { useLanguage, type Language } from "@/lib/i18n/language-context";
import { withBasePath } from "@/lib/site";

export const consentCopy: Record<Language, {
  title: string;
  body: string;
  privacyLink: string;
  accept: string;
  reject: string;
  saved: string;
  cookieSettings: string;
  privacy: string;
  currentGranted: string;
  currentDenied: string;
}> = {
  en: {
    title: "Cookies and analytics",
    body: "I'd like to use Google Analytics to see which articles and projects are useful. It only sets cookies if you accept. No ads, no selling data.",
    privacyLink: "Read the privacy note",
    accept: "Accept analytics",
    reject: "Reject",
    saved: "Cookie preferences saved.",
    cookieSettings: "Cookie settings",
    privacy: "Privacy",
    currentGranted: "Current choice: analytics accepted.",
    currentDenied: "Current choice: analytics rejected.",
  },
  es: {
    title: "Cookies y analítica",
    body: "Me gustaría usar Google Analytics para saber qué artículos y proyectos te resultan útiles. Solo se instalan cookies si aceptas. Sin anuncios y sin vender datos.",
    privacyLink: "Leer la nota de privacidad",
    accept: "Aceptar analítica",
    reject: "Rechazar",
    saved: "Preferencias de cookies guardadas.",
    cookieSettings: "Configuración de cookies",
    privacy: "Privacidad",
    currentGranted: "Elección actual: analítica aceptada.",
    currentDenied: "Elección actual: analítica rechazada.",
  },
  de: {
    title: "Cookies und Analyse",
    body: "Ich würde gern Google Analytics nutzen, um zu sehen, welche Artikel und Projekte hilfreich sind. Cookies werden nur gesetzt, wenn du zustimmst. Keine Werbung, kein Datenverkauf.",
    privacyLink: "Datenschutzhinweis lesen",
    accept: "Analyse akzeptieren",
    reject: "Ablehnen",
    saved: "Cookie-Einstellungen gespeichert.",
    cookieSettings: "Cookie-Einstellungen",
    privacy: "Datenschutz",
    currentGranted: "Aktuelle Auswahl: Analyse akzeptiert.",
    currentDenied: "Aktuelle Auswahl: Analyse abgelehnt.",
  },
};

const englishBooksConsentCopy = {...consentCopy.en, body: "I would like to use Google Analytics to understand which books are viewed and which Amazon links are clicked. Analytics only starts if you accept. No ads or selling data."};
const booksConsentCopy = {
  ...consentCopy.es,
  body: "Me gustaría usar Google Analytics para saber qué libros se visitan y qué enlaces a Amazon se pulsan. Solo se activa si aceptas. Sin anuncios y sin vender datos.",
};

/**
 * Non-modal consent banner. Shown on first visit until the visitor chooses;
 * reopened from the footer "Cookie settings" button (OPEN_CONSENT_EVENT).
 */
export function ConsentBanner() {
  const { language } = useLanguage();
  const path = usePathname() ?? "/";
  const booksScope = isBooksPath(path);
  const booksEnglish = /^\/libros\/en(?:\/|$)/.test(path);
  const copy = booksScope ? (booksEnglish ? englishBooksConsentCopy : booksConsentCopy) : (consentCopy[language] ?? consentCopy.en);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<ConsentChoice | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const reopenedRef = useRef(false);

  useEffect(() => {
    const stored = readConsent();
    setCurrent(stored);
    if (!stored) setOpen(true);

    function onOpen() {
      returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      reopenedRef.current = true;
      setCurrent(readConsent());
      setAnnouncement("");
      setOpen(true);
    }
    window.addEventListener(OPEN_CONSENT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (open && reopenedRef.current) {
      reopenedRef.current = false;
      headingRef.current?.focus();
    }
  }, [open]);

  const choose = useCallback((choice: ConsentChoice) => {
    const banner = headingRef.current?.closest("section");
    const focusWasInside = Boolean(banner && document.activeElement && banner.contains(document.activeElement));
    saveConsent(choice);
    setCurrent(choice);
    setOpen(false);
    setAnnouncement(copy.saved);
    if (focusWasInside) {
      const target = returnFocusRef.current ?? document.querySelector<HTMLElement>("main");
      if (target && !target.hasAttribute("tabindex") && target.tagName === "MAIN") target.setAttribute("tabindex", "-1");
      target?.focus({ preventScroll: true });
    }
    returnFocusRef.current = null;
  }, [copy.saved]);

  return (
    <>
      <p className="sr-only" role="status" aria-live="polite">{announcement}</p>
      {open ? (
        <section
          aria-labelledby="cookie-banner-title"
          aria-describedby="cookie-banner-body"
          className="fixed inset-x-3 bottom-3 z-[60] rounded-[18px] border border-[#d7e8f7] bg-white p-5 text-[#141114] shadow-[0_18px_48px_rgba(14,41,81,0.18)] sm:inset-x-auto sm:left-6 sm:max-w-[440px] sm:p-6 lg:left-28"
        >
          <h2
            id="cookie-banner-title"
            ref={headingRef}
            tabIndex={-1}
            className="text-base font-semibold text-[#0e2951] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1183D0]"
          >
            {copy.title}
          </h2>
          <p id="cookie-banner-body" className="mt-2 text-sm leading-6 text-[#4a6178]">
            {copy.body}{" "}
            {booksScope ? (
              <a href={withBasePath(booksEnglish ? "/privacy/" : "/es/privacy/")} className="font-semibold text-[#0e2951] underline decoration-[#1183D0]/40 underline-offset-4 transition-colors hover:text-[#0E6FB4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1183D0]">{copy.privacyLink}</a>
            ) : (
              <Link
                href={withBasePath("/privacy/")}
                className="font-semibold text-[#0e2951] underline decoration-[#1183D0]/40 underline-offset-4 transition-colors hover:text-[#0E6FB4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1183D0]"
              >
                {copy.privacyLink}
              </Link>
            )}
          </p>
          {current ? (
            <p className="mt-2 text-sm font-medium text-[#0e2951]">{current === "granted" ? copy.currentGranted : copy.currentDenied}</p>
          ) : null}
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => choose("granted")}
              className="inline-flex min-h-11 items-center rounded-full border border-[#0e2951] bg-[#0e2951] px-5 text-sm font-semibold text-white transition-colors hover:border-[#0E6FB4] hover:bg-[#0E6FB4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1183D0]"
            >
              {copy.accept}
            </button>
            <button
              type="button"
              onClick={() => choose("denied")}
              className="inline-flex min-h-11 items-center rounded-full border border-[#0e2951] bg-white px-5 text-sm font-semibold text-[#0e2951] transition-colors hover:border-[#0E6FB4] hover:text-[#0E6FB4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1183D0]"
            >
              {copy.reject}
            </button>
          </div>
        </section>
      ) : null}
    </>
  );
}

/** Footer button that reopens the consent banner. */
export function CookieSettingsButton({ className }: { className?: string }) {
  const { language } = useLanguage();
  const path = usePathname() ?? "/";
  const booksScope = isBooksPath(path);
  const booksEnglish = /^\/libros\/en(?:\/|$)/.test(path);
  const copy = booksScope ? (booksEnglish ? englishBooksConsentCopy : booksConsentCopy) : (consentCopy[language] ?? consentCopy.en);
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent(OPEN_CONSENT_EVENT))}
      className={className}
    >
      {copy.cookieSettings}
    </button>
  );
}
