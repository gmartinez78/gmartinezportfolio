"use client";

import { useEffect, useState } from "react";
import { withBasePath } from "@/lib/site";
import type { Book } from "@/lib/blog-promo";

/** True for visitors who are likely in Europe (or nearby), so Amazon España goes first. */
function prefersAmazonEs() {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
    if (zone) return /^(Europe|Africa)\//.test(zone) || /^Atlantic\/(Canary|Madeira|Azores|Faroe|Reykjavik)$/.test(zone);
    return /-(ES|PT|FR|DE|IT|NL|BE|AT|IE)$/i.test(navigator.language ?? "");
  } catch {
    return false;
  }
}

/**
 * Large link cards for books, each with Amazon España and Amazon US buttons.
 * Static render (and no-JS) shows Amazon US first; after mount, European
 * visitors get Amazon España first. Both buttons are always visible.
 */
export function BookPromoCards({ books }: { books: Book[] }) {
  const [esFirst, setEsFirst] = useState(false);
  useEffect(() => {
    if (prefersAmazonEs()) setEsFirst(true);
  }, []);

  return (
    <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:-mx-16">
      {books.map((book) => {
        const stores = [
          { label: "Amazon US", href: book.amazonUs },
          { label: "Amazon España", href: book.amazonEs },
        ];
        if (esFirst) stores.reverse();
        return (
          <li key={book.title} data-ga-book={book.title} className="flex flex-col overflow-hidden rounded-[18px] border border-[#d7e8f7] bg-white shadow-[0_10px_34px_rgba(14,41,81,0.06)]">
            <div className="aspect-[97/60] overflow-hidden bg-[#f3ece4]">
              <img src={withBasePath(book.image.src)} alt={book.image.alt} width={book.image.width} height={book.image.height} loading="lazy" decoding="async" className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <h3 lang="es" className="text-xl font-semibold leading-[1.15] tracking-[-0.03em] text-[#0e2951]"><cite className="not-italic">{book.title}</cite></h3>
              <p lang="es" className="mt-3 text-base leading-7 text-[var(--ui-color-text-body)]">{book.tagline}</p>
              {book.facts?.length ? <p className="mt-2 text-sm text-[#5c5960]">{book.facts.join(" · ")}</p> : null}
              <div className="mt-auto flex flex-wrap gap-3 pt-5">
                {stores.map((store, i) => (
                  <a
                    key={store.label}
                    href={store.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={(i === 0
                      ? "bg-[#0e2951] text-white hover:bg-[#0E6FB4] border-[#0e2951] hover:border-[#0E6FB4]"
                      : "bg-white text-[#0e2951] hover:text-[#0E6FB4] border-[#0e2951] hover:border-[#0E6FB4]")
                      + " inline-flex min-h-11 items-center rounded-[var(--ui-radius-pill)] border px-5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1183D0]"}
                  >
                    {store.label}
                    <span className="sr-only">: {book.title} (opens in a new tab)</span>
                  </a>
                ))}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
