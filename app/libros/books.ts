export const markets = {
  US: { label: "Amazon USA", domain: "amazon.com" },
  ES: { label: "Amazon España", domain: "amazon.es" },
  IT: { label: "Amazon Italia", domain: "amazon.it" },
  DE: { label: "Amazon Alemania", domain: "amazon.de" },
  GB: { label: "Amazon Reino Unido", domain: "amazon.co.uk" },
  FR: { label: "Amazon Francia", domain: "amazon.fr" },
  CA: { label: "Amazon Canadá", domain: "amazon.ca" },
  AU: { label: "Amazon Australia", domain: "amazon.com.au" },
  BE: { label: "Amazon Bélgica", domain: "amazon.com.be" },
  IE: { label: "Amazon Irlanda", domain: "amazon.ie" },
  JP: { label: "Amazon Japón", domain: "amazon.co.jp" },
  NL: { label: "Amazon Países Bajos", domain: "amazon.nl" },
  PL: { label: "Amazon Polonia", domain: "amazon.pl" },
  SE: { label: "Amazon Suecia", domain: "amazon.se" },
} as const;

export type MarketCode = keyof typeof markets;
const originalMarkets = ["US", "ES", "IT", "DE", "GB", "FR", "CA", "AU", "BE", "IE", "JP", "NL", "PL", "SE"] as const satisfies readonly MarketCode[];

export type Book = {
  slug: string;
  cover: string;
  title: string;
  asin: string;
  markets: readonly MarketCode[];
  christmas?: boolean;
  language?: string;
};

export const books: readonly Book[] = [
  { slug: "viaja-a-maracaibo", cover: "maracaibo", title: "Viaja a Maracaibo", asin: "B0HTTW17H2", markets: originalMarkets },
  { slug: "viaja-a-caracas", cover: "caracas", title: "Viaja a Caracas", asin: "B0HTCP5FG5", markets: originalMarkets },
  { slug: "viaja-a-barquisimeto", cover: "barquisimeto", title: "Viaja a Barquisimeto", asin: "B0HTGT4FFP", markets: originalMarkets },
  { slug: "viaja-a-merida", cover: "merida", title: "Viaja a Mérida", asin: "B0HVXYCF7H", markets: originalMarkets },
  { slug: "abc-de-los-estados-de-venezuela", cover: "abc", title: "ABC de los estados de Venezuela", asin: "B0HV2G4XBR", markets: originalMarkets },
  { slug: "camino-a-belen", cover: "belen", title: "Camino a Belén", asin: "B0HTQGBRM6", markets: originalMarkets, christmas: true },
  { slug: "navidad-venezolana-recetas-para-colorear", cover: "recetas", title: "Navidad venezolana: Recetas para colorear", asin: "B0HV2KG4CT", markets: originalMarkets, christmas: true },
  { slug: "cozy-venezuelan-christmas", cover: "cozy", title: "Cozy Venezuelan Christmas", asin: "B0HVY1GDF1", markets: originalMarkets, christmas: true, language: "en" },
];

export const primaryMarkets = ["US", "ES"] as const satisfies readonly MarketCode[];

export type BookLocale = "es" | "en";
export const marketNamesEN: Record<MarketCode,string> = {US:"USA",ES:"Spain",IT:"Italy",DE:"Germany",GB:"United Kingdom",FR:"France",CA:"Canada",AU:"Australia",BE:"Belgium",IE:"Ireland",JP:"Japan",NL:"Netherlands",PL:"Poland",SE:"Sweden"};
export function marketName(code: MarketCode, locale: BookLocale) {
  return locale === "en" ? marketNamesEN[code] : markets[code].label.replace(/^Amazon /, "");
}
export function bookPath(book: Book, locale: BookLocale = "es") {
  return `/libros/${locale === "en" ? "en/" : ""}${book.slug}/`;
}

const verifiedShareLinks: Partial<Record<string, Partial<Record<MarketCode, string>>>> = {
  "viaja-a-caracas": {
    GB: "https://www.amazon.co.uk/dp/B0HTCP5FG5/ref=cm_sw_em_r_mt_dp_7Q2EJJV6NY04A0RYTSWN",
  },
  "camino-a-belen": {
    ES: "https://www.amazon.es/dp/B0HTQGBRM6/ref=cm_sw_em_r_mt_dp_A58NPKAAJD7DCGR2JC7M",
    CA: "https://www.amazon.ca/dp/B0HTQGBRM6/ref=cm_sw_em_r_mt_dp_S8DSGMT6P6MGZC8HQRN2",
    IE: "https://www.amazon.ie/dp/B0HTQGBRM6/ref=cm_sw_em_r_mt_dp_P7VCX0JVP8D0G289YED0",
    SE: "https://www.amazon.se/dp/B0HTQGBRM6/ref=cm_sw_em_r_mt_dp_KRSVA1P13GJF3FAS9X81",
  },
};

// Tracking IDs confirmed through Amazon's own marketplace tools. Keep unverified
// marketplaces untagged rather than guessing a local Associates ID.
const affiliateTags: Partial<Record<MarketCode, string>> = {
  US: "bygreddysmart-20",
  ES: "bygreddysmart-20",
  GB: "bygreddysmart-20",
  DE: "bygreddysmart-20",
  FR: "bygreddysmart-20",
  IT: "bygreddysmart-20",
  CA: "bygreddysmart-20",
  NL: "bygreddysmart-20",
};

export function getBookLink(book: Book, country: MarketCode) {
  const market = markets[country];
  const direct = book.markets.includes(country);
  const base = `https://www.${market.domain}`;
  if (direct) {
    const original = verifiedShareLinks[book.slug]?.[country] ?? `${base}/dp/${book.asin}`;
    const tag = affiliateTags[country];
    if (!tag) return { direct, label: market.label, url: original, affiliate: false };
    const url = new URL(original);
    url.searchParams.set("tag", tag);
    return { direct, label: market.label, url: url.toString(), affiliate: true };
  }
  return { direct, label: `Buscar en ${market.label}`, url: `${base}/s?k=${encodeURIComponent(book.asin)}`, affiliate: false };
}

export function getBrowserMarket(locale: string): MarketCode | null {
  try {
    const region = new Intl.Locale(locale).region;
    return region && Object.hasOwn(markets, region) ? region as MarketCode : null;
  } catch {
    return null;
  }
}
