"use client";
import { useId, useState } from "react";
import { useLanguage } from "@/lib/i18n/language-context";
import { withBasePath } from "@/lib/site";

export type ColoringBookCard = {
  title: string;
  description: string;
  asin: string;
  image: string;
  alt: string;
  us?: string;
};
const stores = {
  es: { country: "Spain", name: "Amazon Spain", domain: "www.amazon.es" },
  it: { country: "Italy", name: "Amazon Italy", domain: "www.amazon.it" },
  fr: { country: "France", name: "Amazon France", domain: "www.amazon.fr" },
  de: { country: "Germany", name: "Amazon Germany", domain: "www.amazon.de" },
  gb: { country: "United Kingdom", name: "Amazon UK", domain: "www.amazon.co.uk" },
  us: { country: "United States", name: "Amazon US", domain: "www.amazon.com" },
} as const;
type Market = keyof typeof stores;
const spanishMarkets: Record<Market, { country: string; name: string }> = {
  es: { country: "España", name: "Amazon España" },
  it: { country: "Italia", name: "Amazon Italia" },
  fr: { country: "Francia", name: "Amazon Francia" },
  de: { country: "Alemania", name: "Amazon Alemania" },
  gb: { country: "Reino Unido", name: "Amazon Reino Unido" },
  us: { country: "Estados Unidos", name: "Amazon Estados Unidos" },
};
// Curated by the last confirmed KDP launch work. A regional detail page alone
// does not add a title to the featured lineup for that market.
const confirmed: Record<Exclude<Market, "es">, readonly string[]> = {
  it: ["B0HTCP5FG5", "B0HTGT4FFP", "B0HTQGBRM6"],
  fr: ["B0HTCP5FG5", "B0HTGT4FFP", "B0HTTW17H2", "B0HTQGBRM6"],
  de: ["B0HTCP5FG5", "B0HTGT4FFP", "B0HTTW17H2", "B0HTQGBRM6"],
  gb: ["B0HTCP5FG5", "B0HTGT4FFP", "B0HTQGBRM6"],
  us: ["B0HTGT4FFP", "B0HTTW17H2", "B0HTQGBRM6"],
};
export function ColoringBookMarketCards({ books }: { books: ColoringBookCard[] }) {
  const selectorId = useId();
  const { language } = useLanguage();
  const es = language === "es";
  const [market, setMarket] = useState<Market>("es");
  const current = stores[market];
  const currentName = es ? spanishMarkets[market].name : current.name;
  const localCount = market === "es" ? books.length : books.filter(book => confirmed[market]?.includes(book.asin)).length;
  return <>
    <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
      <label htmlFor={selectorId} className="text-sm font-semibold text-[#0e2951]">{es ? "Elige una tienda de Amazon" : "Choose an Amazon store"}</label>
      <div className="relative w-full max-w-[19rem] sm:w-64">
        <select id={selectorId} value={market} onChange={(event) => setMarket(event.target.value as Market)} className="block min-h-12 w-full appearance-none rounded-xl border border-[#b8cce0] bg-white py-2 pl-4 pr-12 text-base font-medium text-[#0e2951] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1183D0] forced-colors:appearance-auto">
          {Object.entries(stores).map(([key, store]) => <option key={key} value={key}>{es ? spanishMarkets[key as Market].country : store.country}</option>)}
        </select>
        <svg aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-[#0e2951] forced-colors:hidden" viewBox="0 0 16 16" fill="none">
          <path d="m3.5 6 4.5 4.5L12.5 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
    <p role="status" className="mt-2 text-sm text-[#5c5960]">{es
      ? (localCount === books.length ? `Los ${books.length} títulos enlazan a ${currentName}.` : `${localCount} títulos enlazan a ${currentName}; los demás, a Amazon España.`) + " Los libros están en español."
      : (localCount === books.length ? `All ${books.length} titles link to ${currentName}.` : `${localCount} titles link to ${currentName}; the others link to Amazon Spain.`) + " The books are in Spanish."}</p>
    <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {books.map((book, i) => {
        const local = market === "es" || confirmed[market].includes(book.asin);
        const destination = local ? current : stores.es;
        const name = local ? currentName : es ? spanishMarkets.es.name : destination.name;
        const href = local && market === "us" && book.us ? book.us : `https://${destination.domain}/dp/${book.asin}`;
        return <li key={book.asin} className={`flex flex-col overflow-hidden rounded-[18px] border border-[#d7e8f7] bg-white shadow-[0_10px_34px_rgba(14,41,81,0.06)] lg:col-span-2 ${i === books.length - 1 ? "lg:col-start-2" : ""}`}>
          <div className="aspect-[97/60] overflow-hidden bg-[#f3ece4]">
            <img src={withBasePath(book.image)} alt={book.alt} width={970} height={600} loading="lazy" decoding="async" className="h-full w-full object-contain" />
          </div>
          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <h3 lang="es" className="text-xl font-semibold leading-[1.15] tracking-[-0.03em] text-[#0e2951]">{book.title}</h3>
            <p className="mt-3 text-base leading-7 text-[var(--ui-color-text-body)]">{book.description}</p>
            <div className="mt-auto pt-5">
              <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-[var(--ui-radius-pill)] bg-[#0e2951] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0E6FB4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1183D0]">
                {es ? `Ver en ${name}` : `View on ${name}`}<span className="sr-only">: {book.title} {es ? "(se abre en otra pestaña)" : "(opens in a new tab)"}</span>
              </a>
            </div>
          </div>
        </li>;
      })}
    </ul>
  </>;
}
