"use client";

import { useEffect } from "react";
import { captureVisitSource, trackEvent } from "@/lib/analytics";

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
export function AnalyticsTracker() {
  useEffect(() => {
    captureVisitSource();

    function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;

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

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
