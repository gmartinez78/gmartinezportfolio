"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { books, markets, type MarketCode } from "@/app/libros/books";
import { captureVisitSource, trackEvent, isBooksPath, ensureAnalyticsDocumentScope, syncBooksAnalytics, trackBookAmazonClick, CONSENT_CHANGED_EVENT, syncBooksConsentFromStorage } from "@/lib/analytics";

function labelOf(link: HTMLAnchorElement) {
  const explicit = link.closest<HTMLElement>("[data-ga-label]")?.dataset.gaLabel;
  const text = explicit || link.getAttribute("aria-label") || link.textContent || "";
  return text.replace(/\s+/g, " ").trim().slice(0, 100);
}

function destinationOf(url: URL) {
  return url.origin === window.location.origin ? `${url.pathname}${url.search}` : url.href.slice(0, 200);
}

/**
 * One delegated click listener for the whole site. It reads data-ga-* attributes
 * (data-ga-location on CTA containers, data-ga-book on book cards) and link hrefs,
 * so individual pages and article files don't need tracking code.
 */
function trackProductClick(link: HTMLAnchorElement, event: MouseEvent) {
  if (!event.isTrusted || event.defaultPrevented || (event.type === "click" ? event.button !== 0 : event.button !== 1)) return;
  let url: URL;
  try { url = new URL(link.href, window.location.href); } catch { return; }
  if (url.protocol !== "https:") return;
  const asin = url.pathname.match(/^\/dp\/([A-Z0-9]{10})(?:\/|$)/)?.[1];
  if (!asin) return; // No author-store/search links or other external links.
  const book = books.find(candidate => candidate.asin === asin);
  const marketplace = (Object.keys(markets) as MarketCode[]).find(code =>
    markets[code].domain === url.hostname.toLowerCase().replace(/^www\./, ""));
  if (!book || !marketplace || !book.markets.includes(marketplace)) return;
  trackBookAmazonClick(book.slug, marketplace);
}

function syncBookRoute() {
  const path = window.location.pathname.replace(/\/$/, "");
  const en = path === "/libros/en" || path.startsWith("/libros/en/");
  const book = books.find(candidate => path === (en ? "/libros/en/" : "/libros/") + candidate.slug);
  if (path === "/libros" || path === "/libros/en") syncBooksAnalytics(en ? "Coloring books | Greddys Martinez" : "Libros para colorear | Greddys Martinez");
  else if (book) syncBooksAnalytics(book.title + " | Greddys Martinez");
}

export function AnalyticsTracker() {
  const pathname = usePathname();
  useEffect(() => {
    if (!ensureAnalyticsDocumentScope()) return;
    if (isBooksPath(window.location.pathname)) syncBookRoute();
    else captureVisitSource();
  }, [pathname]);

  useEffect(() => {
    function onConsentChanged() { if (isBooksPath(window.location.pathname)) syncBookRoute(); }
    window.addEventListener(CONSENT_CHANGED_EVENT, onConsentChanged);
    window.addEventListener("storage", syncBooksConsentFromStorage);

    function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      if (isBooksPath(window.location.pathname)) return; // Dedicated books listener below.

      let url: URL;
      try {
        url = new URL(link.href, window.location.href);
      } catch {
        return;
      }

      if (/(^|\.)amazon\.[a-z.]+$/i.test(url.hostname)) {
        const book = link.closest<HTMLElement>("[data-ga-book]")?.dataset.gaBook || labelOf(link);
        trackEvent("book_click", {
          book,
          store: /amazon\.es$/i.test(url.hostname) ? "amazon_es" : /amazon\.com$/i.test(url.hostname) ? "amazon_us" : url.hostname,
        });
        return;
      }

      if (/\.pdf$/i.test(url.pathname) && (/resume|cv/i.test(url.pathname) || link.hasAttribute("download"))) {
        trackEvent("resume_download", { file_name: url.pathname.split("/").pop(), page_path: window.location.pathname });
        return;
      }

      const location = link.closest<HTMLElement>("[data-ga-location]")?.dataset.gaLocation;
      const isContactLink = url.origin === window.location.origin && /^\/contact\/?$/.test(url.pathname);
      if (location || isContactLink) {
        trackEvent("cta_click", {
          location: location || "contact_link",
          label: labelOf(link),
          destination: destinationOf(url),
          page_path: window.location.pathname,
        });
      }
    }

    function onBookClick(event: MouseEvent) {
      if (!isBooksPath(window.location.pathname)) return;
      const link = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (link) trackProductClick(link, event);
    }
    document.addEventListener("click", onClick, { capture: true });
    document.addEventListener("click", onBookClick);
    document.addEventListener("auxclick", onBookClick);
    return () => {
      window.removeEventListener(CONSENT_CHANGED_EVENT, onConsentChanged);
      window.removeEventListener("storage", syncBooksConsentFromStorage);
      document.removeEventListener("click", onClick, { capture: true });
      document.removeEventListener("click", onBookClick);
      document.removeEventListener("auxclick", onBookClick);
    };
  }, []);

  return null;
}
