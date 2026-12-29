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

// Single source of truth for the catalog sections and both navigation menus.
// Keep existing section anchors stable for bookmarked and shared links.
export const bookCollections = [
  { id: "navidad", es: "Navidad venezolana", en: "Venezuelan Christmas" },
  { id: "viaja", es: "Viaja por Venezuela", en: "Travel through Venezuela" },
  { id: "abc", es: "ABC de Venezuela", en: "ABC of Venezuela" },
  { id: "historias", es: "Historias de Venezuela", en: "Stories of Venezuela" },
  { id: "relajate", es: "Colorea y relájate", en: "Color & unwind" },
] as const;
export type BookCollection = typeof bookCollections[number]["id"];

export type Book = {
  slug: string;
  cover: string;
  title: string;
  titleEN?: string;
  asin: string;
  markets: readonly MarketCode[];
  collection: BookCollection;
  christmas?: boolean;
  language?: string;
  interiorLanguage?: string;
  subtitle?: string;
  pages?: number;
};

export const books: readonly Book[] = [
  { slug: "viaja-a-maracaibo", collection: "viaja", cover: "maracaibo", title: "Viaja a Maracaibo", asin: "B0HTTW17H2", markets: originalMarkets },
  { slug: "viaja-a-caracas", collection: "viaja", cover: "caracas", title: "Viaja a Caracas", asin: "B0HTCP5FG5", markets: originalMarkets },
  { slug: "viaja-a-barquisimeto", collection: "viaja", cover: "barquisimeto", title: "Viaja a Barquisimeto", asin: "B0HTGT4FFP", markets: originalMarkets },
  { slug: "viaja-a-merida", collection: "viaja", cover: "merida", title: "Viaja a Mérida", asin: "B0HVXYCF7H", markets: originalMarkets },
  { slug: "viaja-a-valencia", collection: "viaja", cover: "valencia", title: "Viaja a Valencia", subtitle: "Colorea sus lugares más icónicos", asin: "B0HXDXNMH8", markets: [] },
  { slug: "viaja-a-cumana", collection: "viaja", cover: "cumana", title: "Viaja a Cumaná", asin: "B0HXZFJ5FW", markets: ["US", "ES"] },
  { slug: "abc-de-los-estados-de-venezuela", collection: "abc", cover: "abc", title: "ABC de los estados de Venezuela", asin: "B0HV2G4XBR", markets: originalMarkets },
  { slug: "abc-de-animales-de-venezuela", collection: "abc", cover: "abc-animales", title: "ABC de animales de Venezuela", asin: "", markets: [] },
  { slug: "abc-dulces-caseros", collection: "abc", cover: "abc-dulces", title: "ABC Dulces Venezolanos", titleEN: "ABC Venezuelan Sweets", asin: "", markets: [] },
  { slug: "simon-bolivar", collection: "historias", cover: "bolivar", title: "Simón Bolívar", asin: "", markets: [] },
  { slug: "jose-gregorio-hernandez", collection: "historias", cover: "gregorio", title: "José Gregorio Hernández", asin: "", markets: [] },
  { slug: "la-chinita-tesoro-del-lago-de-maracaibo", collection: "historias", cover: "chinita", title: "La Chinita: Tesoro del Lago de Maracaibo", asin: "", markets: [], pages: 36 },
  { slug: "venezuela-in-color", collection: "relajate", cover: "venezuela-in-color", title: "Venezuela in Color", subtitle: "A Relaxing Coloring Book with 150 Landscapes & Landmarks", asin: "B0HXZBGC8L", markets: ["US", "ES"], language: "en", interiorLanguage: "es", pages: 302 },
  { slug: "camino-a-belen", collection: "navidad", cover: "belen", title: "Camino a Belén", asin: "B0HTQGBRM6", markets: originalMarkets, christmas: true },
  { slug: "navidad-venezolana-recetas-para-colorear", collection: "navidad", cover: "recetas", title: "Navidad venezolana: Recetas para colorear", asin: "B0HV2KG4CT", markets: originalMarkets, christmas: true },
  { slug: "cozy-venezuelan-christmas", collection: "navidad", cover: "cozy", title: "Cozy Venezuelan Christmas", asin: "B0HVY1GDF1", markets: originalMarkets, christmas: true, language: "en" },
];

export const primaryMarkets = ["US", "ES"] as const satisfies readonly MarketCode[];

export type BookLocale = "es" | "en";
export function bookTitle(book: Book, locale: BookLocale = "es") {
  return locale === "en" && book.titleEN ? book.titleEN : book.title;
}
export function bookTitleLanguage(book: Book, locale: BookLocale = "es") {
  return locale === "en" && book.titleEN ? "en" : book.language ?? "es";
}
export const marketNamesEN: Record<MarketCode,string> = {US:"USA",ES:"Spain",IT:"Italy",DE:"Germany",GB:"United Kingdom",FR:"France",CA:"Canada",AU:"Australia",BE:"Belgium",IE:"Ireland",JP:"Japan",NL:"Netherlands",PL:"Poland",SE:"Sweden"};
export function marketName(code: MarketCode, locale: BookLocale) {
  return locale === "en" ? marketNamesEN[code] : markets[code].label.replace(/^Amazon /, "");
}
export function bookPath(book: Book, locale: BookLocale = "es") {
  return `/libros/${locale === "en" ? "en/" : ""}${book.slug}/`;
}

// Exact original Excel workbook destinations (112 rows), without any affiliate tag.
// The manual marketplace selection is the sole authority for an outbound link.
const workbookLinks: Readonly<Record<string, Readonly<Partial<Record<MarketCode, string>>>>> = {
  "viaja-a-cumana": {
    "US": "https://www.amazon.com/dp/B0HXZFJ5FW",
    "ES": "https://www.amazon.es/dp/B0HXZFJ5FW"
  },
  "venezuela-in-color": {
    "US": "https://www.amazon.com/dp/B0HXZBGC8L",
    "ES": "https://www.amazon.es/dp/B0HXZBGC8L"
  },
  "viaja-a-maracaibo": {
    "US": "https://www.amazon.com/dp/B0HTTW17H2",
    "ES": "https://www.amazon.es/dp/B0HTTW17H2",
    "IT": "https://www.amazon.it/dp/B0HTTW17H2",
    "DE": "https://www.amazon.de/dp/B0HTTW17H2",
    "GB": "https://www.amazon.co.uk/dp/B0HTTW17H2",
    "FR": "https://www.amazon.fr/dp/B0HTTW17H2",
    "CA": "https://www.amazon.ca/dp/B0HTTW17H2",
    "AU": "https://www.amazon.com.au/dp/B0HTTW17H2",
    "BE": "https://www.amazon.com.be/dp/B0HTTW17H2",
    "IE": "https://www.amazon.ie/dp/B0HTTW17H2",
    "JP": "https://www.amazon.co.jp/dp/B0HTTW17H2",
    "NL": "https://www.amazon.nl/dp/B0HTTW17H2",
    "PL": "https://www.amazon.pl/dp/B0HTTW17H2",
    "SE": "https://www.amazon.se/dp/B0HTTW17H2"
  },
  "viaja-a-caracas": {
    "US": "https://www.amazon.com/dp/B0HTCP5FG5",
    "ES": "https://www.amazon.es/dp/B0HTCP5FG5",
    "IT": "https://www.amazon.it/dp/B0HTCP5FG5",
    "DE": "https://www.amazon.de/dp/B0HTCP5FG5",
    "GB": "https://www.amazon.co.uk/dp/B0HTCP5FG5/ref=cm_sw_em_r_mt_dp_7Q2EJJV6NY04A0RYTSWN",
    "FR": "https://www.amazon.fr/dp/B0HTCP5FG5",
    "CA": "https://www.amazon.ca/dp/B0HTCP5FG5",
    "AU": "https://www.amazon.com.au/dp/B0HTCP5FG5",
    "BE": "https://www.amazon.com.be/dp/B0HTCP5FG5",
    "IE": "https://www.amazon.ie/dp/B0HTCP5FG5",
    "JP": "https://www.amazon.co.jp/dp/B0HTCP5FG5",
    "NL": "https://www.amazon.nl/dp/B0HTCP5FG5",
    "PL": "https://www.amazon.pl/dp/B0HTCP5FG5",
    "SE": "https://www.amazon.se/dp/B0HTCP5FG5"
  },
  "viaja-a-barquisimeto": {
    "US": "https://www.amazon.com/dp/B0HTGT4FFP",
    "ES": "https://www.amazon.es/dp/B0HTGT4FFP",
    "IT": "https://www.amazon.it/dp/B0HTGT4FFP",
    "DE": "https://www.amazon.de/dp/B0HTGT4FFP",
    "GB": "https://www.amazon.co.uk/dp/B0HTGT4FFP",
    "FR": "https://www.amazon.fr/dp/B0HTGT4FFP",
    "CA": "https://www.amazon.ca/dp/B0HTGT4FFP",
    "AU": "https://www.amazon.com.au/dp/B0HTGT4FFP",
    "BE": "https://www.amazon.com.be/dp/B0HTGT4FFP",
    "IE": "https://www.amazon.ie/dp/B0HTGT4FFP",
    "JP": "https://www.amazon.co.jp/dp/B0HTGT4FFP",
    "NL": "https://www.amazon.nl/dp/B0HTGT4FFP",
    "PL": "https://www.amazon.pl/dp/B0HTGT4FFP",
    "SE": "https://www.amazon.se/dp/B0HTGT4FFP"
  },
  "viaja-a-merida": {
    "US": "https://www.amazon.com/dp/B0HVXYCF7H",
    "ES": "https://www.amazon.es/dp/B0HVXYCF7H",
    "IT": "https://www.amazon.it/dp/B0HVXYCF7H",
    "DE": "https://www.amazon.de/dp/B0HVXYCF7H",
    "GB": "https://www.amazon.co.uk/dp/B0HVXYCF7H",
    "FR": "https://www.amazon.fr/dp/B0HVXYCF7H",
    "CA": "https://www.amazon.ca/dp/B0HVXYCF7H",
    "AU": "https://www.amazon.com.au/dp/B0HVXYCF7H",
    "BE": "https://www.amazon.com.be/dp/B0HVXYCF7H",
    "IE": "https://www.amazon.ie/dp/B0HVXYCF7H",
    "JP": "https://www.amazon.co.jp/dp/B0HVXYCF7H",
    "NL": "https://www.amazon.nl/dp/B0HVXYCF7H",
    "PL": "https://www.amazon.pl/dp/B0HVXYCF7H",
    "SE": "https://www.amazon.se/dp/B0HVXYCF7H"
  },
  "abc-de-los-estados-de-venezuela": {
    "US": "https://www.amazon.com/dp/B0HV2G4XBR",
    "ES": "https://www.amazon.es/dp/B0HV2G4XBR",
    "IT": "https://www.amazon.it/dp/B0HV2G4XBR",
    "DE": "https://www.amazon.de/dp/B0HV2G4XBR",
    "GB": "https://www.amazon.co.uk/dp/B0HV2G4XBR",
    "FR": "https://www.amazon.fr/dp/B0HV2G4XBR",
    "CA": "https://www.amazon.ca/dp/B0HV2G4XBR",
    "AU": "https://www.amazon.com.au/dp/B0HV2G4XBR",
    "BE": "https://www.amazon.com.be/dp/B0HV2G4XBR",
    "IE": "https://www.amazon.ie/dp/B0HV2G4XBR",
    "JP": "https://www.amazon.co.jp/dp/B0HV2G4XBR",
    "NL": "https://www.amazon.nl/dp/B0HV2G4XBR",
    "PL": "https://www.amazon.pl/dp/B0HV2G4XBR",
    "SE": "https://www.amazon.se/dp/B0HV2G4XBR"
  },
  "camino-a-belen": {
    "US": "https://www.amazon.com/dp/B0HTQGBRM6",
    "ES": "https://www.amazon.es/dp/B0HTQGBRM6/ref=cm_sw_em_r_mt_dp_A58NPKAAJD7DCGR2JC7M",
    "IT": "https://www.amazon.it/dp/B0HTQGBRM6",
    "DE": "https://www.amazon.de/dp/B0HTQGBRM6",
    "GB": "https://www.amazon.co.uk/dp/B0HTQGBRM6",
    "FR": "https://www.amazon.fr/dp/B0HTQGBRM6",
    "CA": "https://www.amazon.ca/dp/B0HTQGBRM6/ref=cm_sw_em_r_mt_dp_S8DSGMT6P6MGZC8HQRN2",
    "AU": "https://www.amazon.com.au/dp/B0HTQGBRM6",
    "BE": "https://www.amazon.com.be/dp/B0HTQGBRM6",
    "IE": "https://www.amazon.ie/dp/B0HTQGBRM6/ref=cm_sw_em_r_mt_dp_P7VCX0JVP8D0G289YED0",
    "JP": "https://www.amazon.co.jp/dp/B0HTQGBRM6",
    "NL": "https://www.amazon.nl/dp/B0HTQGBRM6",
    "PL": "https://www.amazon.pl/dp/B0HTQGBRM6",
    "SE": "https://www.amazon.se/dp/B0HTQGBRM6/ref=cm_sw_em_r_mt_dp_KRSVA1P13GJF3FAS9X81"
  },
  "navidad-venezolana-recetas-para-colorear": {
    "US": "https://www.amazon.com/dp/B0HV2KG4CT",
    "ES": "https://www.amazon.es/dp/B0HV2KG4CT",
    "IT": "https://www.amazon.it/dp/B0HV2KG4CT",
    "DE": "https://www.amazon.de/dp/B0HV2KG4CT",
    "GB": "https://www.amazon.co.uk/dp/B0HV2KG4CT",
    "FR": "https://www.amazon.fr/dp/B0HV2KG4CT",
    "CA": "https://www.amazon.ca/dp/B0HV2KG4CT",
    "AU": "https://www.amazon.com.au/dp/B0HV2KG4CT",
    "BE": "https://www.amazon.com.be/dp/B0HV2KG4CT",
    "IE": "https://www.amazon.ie/dp/B0HV2KG4CT",
    "JP": "https://www.amazon.co.jp/dp/B0HV2KG4CT",
    "NL": "https://www.amazon.nl/dp/B0HV2KG4CT",
    "PL": "https://www.amazon.pl/dp/B0HV2KG4CT",
    "SE": "https://www.amazon.se/dp/B0HV2KG4CT"
  },
  "cozy-venezuelan-christmas": {
    "US": "https://www.amazon.com/dp/B0HVY1GDF1",
    "ES": "https://www.amazon.es/dp/B0HVY1GDF1",
    "IT": "https://www.amazon.it/dp/B0HVY1GDF1",
    "DE": "https://www.amazon.de/dp/B0HVY1GDF1",
    "GB": "https://www.amazon.co.uk/dp/B0HVY1GDF1",
    "FR": "https://www.amazon.fr/dp/B0HVY1GDF1",
    "CA": "https://www.amazon.ca/dp/B0HVY1GDF1",
    "AU": "https://www.amazon.com.au/dp/B0HVY1GDF1",
    "BE": "https://www.amazon.com.be/dp/B0HVY1GDF1",
    "IE": "https://www.amazon.ie/dp/B0HVY1GDF1",
    "JP": "https://www.amazon.co.jp/dp/B0HVY1GDF1",
    "NL": "https://www.amazon.nl/dp/B0HVY1GDF1",
    "PL": "https://www.amazon.pl/dp/B0HVY1GDF1",
    "SE": "https://www.amazon.se/dp/B0HVY1GDF1"
  }
};

export function getBookLink(book: Book, country: MarketCode) {
  const market = markets[country];
  const url = workbookLinks[book.slug]?.[country] ?? "";
  const direct = book.markets.includes(country) && Boolean(url);
  return { direct, label: market.label, url: direct ? url : "", affiliate: false };
}

export function getBrowserMarket(locale: string): MarketCode | null {
  try {
    const region = new Intl.Locale(locale).region;
    return region && Object.hasOwn(markets, region) ? region as MarketCode : null;
  } catch {
    return null;
  }
}
