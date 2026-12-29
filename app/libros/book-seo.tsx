import type { Metadata } from "next";
import { books, bookPath, bookTitle, type Book, type BookLocale } from "./books";
import { getBookContent, getDetailCover } from "./book-content";

const base = "https://greddys.com";
const homePath = (locale: BookLocale) => locale === "en" ? "/libros/en/" : "/libros/";
const coverUrl = (book: Book) => base + getDetailCover(book);
const author = { "@type": "Person", name: "Greddys Martinez", url: base + "/" } as const;

const homeContent = {
  es: {
    title: "Libros para colorear de Venezuela | Greddys Martinez",
    description: "Descubre Venezuela a través de libros para colorear sobre sus ciudades, historias del pesebre y recetas y tradiciones navideñas, creados por Greddys Martinez.",
    label: "Libros para colorear de Venezuela",
    imageAlt: "Niños con los libros para colorear de Navidad venezolana de Greddys Martinez",
  },
  en: {
    title: "Venezuelan Coloring Books | Greddys Martinez",
    description: "Discover Venezuela through coloring books about its cities, nativity stories, and Christmas recipes and traditions, created by Greddys Martinez.",
    label: "Venezuelan Coloring Books",
    imageAlt: "Children with Greddys Martinez's Venezuelan Christmas coloring books",
  },
} as const;

function pageMetadata(locale: BookLocale, path: string, paths: {es:string;en:string}, title: string, description: string, image: string, imageAlt: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: base + path, languages: { es: base + paths.es, en: base + paths.en } },
    openGraph: {
      type: "website", url: base + path, title, description,
      siteName: "Greddys Martinez",
      locale: locale === "en" ? "en_US" : "es_ES",
      alternateLocale: [locale === "en" ? "es_ES" : "en_US"],
      images: [{ url: image, alt: imageAlt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

function bookDescription(book: Book, locale: BookLocale) {
  const content = getBookContent(book, locale);
  const context = locale === "en"
    ? (book.christmas ? "A Christmas coloring book by Greddys Martinez." : "A Venezuelan coloring book by Greddys Martinez.")
    : (book.christmas ? "Libro navideño para colorear de Greddys Martinez." : "Libro para colorear de Venezuela de Greddys Martinez.");
  return content.description + " " + context;
}

export function booksMetadata(locale: BookLocale): Metadata {
  const text = homeContent[locale];
  return pageMetadata(locale, homePath(locale), { es: homePath("es"), en: homePath("en") },
    text.title, text.description, base + "/images/libros/christmas-home-hero.webp", text.imageAlt);
}

export function singleBookMetadata(book: Book, locale: BookLocale): Metadata {
  const title = bookTitle(book, locale) + (locale === "en" ? " | Venezuelan Coloring Book" : " | Libro para colorear");
  const description = bookDescription(book, locale);
  const imageAlt = (locale === "en" ? "Cover of " : "Portada de ") + bookTitle(book, locale);
  return pageMetadata(locale, bookPath(book, locale), { es: bookPath(book), en: bookPath(book, "en") },
    title, description, coverUrl(book), imageAlt);
}

function JsonLd({ value }: { value: object }) {
  // Encode the only character able to open an HTML tag inside script data.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(value).replace(/</g, "\\u003c") }} />;
}

export function BooksCollectionSchema({ locale }: {locale: BookLocale}) {
  const url = base + homePath(locale);
  const text = homeContent[locale];
  return <JsonLd value={{
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": url + "#collection",
    url,
    name: text.label,
    description: text.description,
    inLanguage: locale,
    image: base + "/images/libros/christmas-home-hero.webp",
    author,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: books.length,
      itemListElement: [...books.filter((book) => book.christmas), ...books.filter((book) => !book.christmas)].map((book, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: bookTitle(book, locale),
        url: base + bookPath(book, locale),
      })),
    },
  }} />;
}

export function BookPageSchema({book, locale}: {book: Book; locale: BookLocale}) {
  const url = base + bookPath(book, locale);
  return <>
    <JsonLd value={{
      "@context": "https://schema.org",
      "@type": "Book",
      "@id": base + bookPath(book) + "#book",
      name: bookTitle(book, locale),
      description: bookDescription(book, locale),
      url,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      author,
      image: coverUrl(book),
      inLanguage: book.interiorLanguage ?? book.language ?? "es",
      ...(book.subtitle ? { alternateName: book.subtitle } : {}),
      ...(book.pages ? { numberOfPages: book.pages } : {}),
      bookFormat: "https://schema.org/Paperback",
      ...(book.asin ? { identifier: { "@type": "PropertyValue", propertyID: "ASIN", value: book.asin } } : {}),
    }} />
    <JsonLd value={{
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: homeContent[locale].label, item: base + homePath(locale) },
        { "@type": "ListItem", position: 2, name: bookTitle(book, locale), item: url },
      ],
    }} />
  </>;
}
