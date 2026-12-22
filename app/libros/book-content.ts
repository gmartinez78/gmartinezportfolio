import { type Book } from "./books";
import { type Slide } from "./book-detail";

// Facts from the published Spanish A+ "Así se ve por dentro" assets, or the
// approved Cozy English A+ panel. No price, ISBN, dimensions, or counts inferred.
const bookContent: Record<string, { description: string; details: string[] }> = {
  maracaibo: {
    description: "15 escenas para colorear de Maracaibo, con hoja izquierda en blanco y formato horizontal.",
    details: ["15 escenas para colorear", "Hoja izquierda en blanco", "Formato horizontal"],
  },
  caracas: {
    description: "20 escenas para colorear de Caracas, con hoja izquierda en blanco y formato horizontal.",
    details: ["20 escenas para colorear", "Hoja izquierda en blanco", "Formato horizontal"],
  },
  barquisimeto: {
    description: "20 escenas para colorear de Barquisimeto, con hoja izquierda en blanco y formato horizontal.",
    details: ["20 escenas para colorear", "Hoja izquierda en blanco", "Formato horizontal"],
  },
  merida: {
    description: "20 escenas para colorear de Mérida, con hoja izquierda en blanco y formato horizontal.",
    details: ["20 escenas para colorear", "Hoja izquierda en blanco", "Formato horizontal"],
  },
  abc: {
    description: "23 estados y el Distrito Capital, con paisajes para colorear en formato horizontal.",
    details: ["23 estados y el Distrito Capital", "Paisajes para colorear", "Formato horizontal"],
  },
  belen: {
    description: "11 relatos breves, 11 escenas para colorear y 2 páginas de actividades.",
    details: ["11 relatos breves", "11 escenas para colorear", "2 páginas de actividades"],
  },
  recetas: {
    description: "9 recetas ilustradas de Navidad venezolana, con pasos para colorear y páginas en blanco.",
    details: ["9 recetas ilustradas", "Pasos para colorear", "Páginas en blanco"],
  },
  cozy: {
    description: "Escenas de Navidad venezolana para colorear, en formato cuadrado.",
    details: ["Navidad venezolana", "Escenas para colorear", "Formato cuadrado"],
  },
};

export function getBookContent(book: Book) {
  return bookContent[book.cover];
}

// Full-resolution, approved front-cover artwork for the storefront and product pages.
export function getDetailCover(book: Book) {
  return `/images/libros/details/covers/${book.cover}.webp`;
}

export function getBookGallery(book: Book): Slide[] {
  const labels = book.cover === "recetas"
    ? [["inside", "Recetas y páginas para colorear"], ["table", "Libro abierto y detalles interiores"], ["coffee", "Portada y una página abierta"], ["stand", "El libro en la cocina"], ["studio", "El libro sobre una mesa navideña"]]
    : book.cover === "belen"
      ? [["inside", "Una historia para leer y una escena para colorear"], ["scenes", "Tres escenas para colorear"], ["coffee", "Portada y contraportada"], ["table", "El libro con sus páginas interiores"]]
      : [["inside", "Así se ve por dentro"], ["scenes", "Tres escenas coloreadas"], ["coffee", "Portada y páginas interiores"], ["table", "Libro abierto y detalles interiores"]];
  return [{src:getDetailCover(book),label:`Portada de ${book.title}`}, ...labels.map(([key,label]) => ({src:`/images/libros/details/${book.cover}-${key}.webp`,label}))];
}
