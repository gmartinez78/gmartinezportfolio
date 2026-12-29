import { bookTitle, type Book, type BookLocale } from "./books";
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
  valencia: {
    description: "Descubre Valencia, Carabobo, a través de 20 ilustraciones para colorear de sus lugares más icónicos.",
    details: ["20 ilustraciones para colorear", "Lugares icónicos de Valencia, Venezuela", "Formato horizontal"],
  },
  cumana: {
    description: "Descubre Cumaná y sus lugares más icónicos a través de un libro para colorear. Próximamente disponible.",
    details: ["Lugares icónicos de Cumaná", "Libro para colorear"],
  },
  "venezuela-in-color": {
    description: "Recorre Venezuela a través de 150 paisajes y lugares emblemáticos diferentes para colorear, con una breve ficha en español sobre el lugar al reverso de cada ilustración.",
    details: ["150 ilustraciones de paisajes y lugares emblemáticos reales de Venezuela", "Información breve sobre cada lugar en español al reverso", "302 páginas", "Formato horizontal de 8,25 × 6 pulgadas", "Portada en inglés"],
  },
  abc: {
    description: "23 estados y el Distrito Capital, con paisajes para colorear en formato horizontal.",
    details: ["23 estados y el Distrito Capital", "Paisajes para colorear", "Formato horizontal"],
  },
  "abc-animales": {
    description: "Descubre la fauna de Venezuela a través del abecedario, con animales ilustrados para leer y colorear.",
    details: ["Animales de Venezuela", "Abecedario ilustrado", "Lectura y coloreado"],
  },
  "abc-dulces": {
    description: "Recorre el abecedario a través de los dulces caseros de Venezuela en un libro para leer, aprender y colorear.",
    details: ["Dulces caseros venezolanos", "Abecedario ilustrado", "Lectura y coloreado"],
  },
  bolivar: {
    description: "Conoce la historia de Simón Bolívar, el Libertador, a través de textos y escenas ilustradas para leer y colorear.",
    details: ["Historia de Simón Bolívar", "Lectura y coloreado", "Ilustraciones de Venezuela"],
  },
  gregorio: {
    description: "Descubre la vida de José Gregorio Hernández y su dedicación a la medicina y al servicio a los demás en un libro para leer y colorear.",
    details: ["Historia de José Gregorio Hernández", "Lectura y coloreado", "Ilustraciones de Venezuela"],
  },
  chinita: {
    description: "Descubre la historia de La Chinita y la tablita encontrada en el Lago de Maracaibo, una tradición zuliana para leer y colorear en familia.",
    details: ["Historia y tradición zuliana", "Escenas para colorear", "Actividades infantiles"],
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

const englishContent: typeof bookContent = {
  maracaibo: {description:"15 scenes of Maracaibo to color, with a blank left-hand page and a landscape format.", details:["15 coloring scenes","Blank left-hand page","Landscape format"]},
  caracas: {description:"20 scenes of Caracas to color, with a blank left-hand page and a landscape format.", details:["20 coloring scenes","Blank left-hand page","Landscape format"]},
  barquisimeto: {description:"20 scenes of Barquisimeto to color, with a blank left-hand page and a landscape format.", details:["20 coloring scenes","Blank left-hand page","Landscape format"]},
  merida: {description:"20 scenes of Mérida to color, with a blank left-hand page and a landscape format.", details:["20 coloring scenes","Blank left-hand page","Landscape format"]},
  valencia: {description:"Discover Valencia, Carabobo, through 20 coloring illustrations of its most iconic places.",details:["20 coloring illustrations","Iconic places in Valencia, Venezuela","Landscape format"]},
  cumana: {description:"Discover Cumaná and its most iconic places through a coloring book. Coming soon.",details:["Iconic places in Cumaná","Coloring book"]},
  "venezuela-in-color": {description:"Travel through Venezuela with 150 distinct landscapes and landmarks to color, each with a brief Spanish-language note about the location on the reverse.",details:["150 illustrations of real Venezuelan landscapes and landmarks","Brief Spanish location information on the reverse","302 pages","8.25 × 6 inch landscape format","English-language cover"]},
  abc: {description:"23 states and the Capital District, with landscapes to color in a landscape format.",details:["23 states and the Capital District","Landscapes to color","Landscape format"]},
  "abc-animales": {description:"Discover Venezuela's wildlife through the alphabet, with illustrated animals to read about and color.",details:["Venezuelan wildlife","Illustrated alphabet","Reading and coloring"]},
  "abc-dulces": {description:"Explore the alphabet through Venezuelan homemade sweets in a book to read, learn from and color.",details:["Venezuelan homemade sweets","Illustrated alphabet","Reading and coloring"]},
  bolivar: {description:"Discover the story of Simón Bolívar, the Liberator, through texts and illustrated scenes to read about and color.",details:["The story of Simón Bolívar","Reading and coloring","Illustrations of Venezuela"]},
  gregorio: {description:"Discover the life of José Gregorio Hernández and his dedication to medicine and helping others in a book to read about and color.",details:["The story of José Gregorio Hernández","Reading and coloring","Illustrations of Venezuela"]},
  chinita: {description:"Discover the story of La Chinita and the little wooden tablet found in Lake Maracaibo, a Zulia tradition for families to read about and color together.",details:["Zulia's history and traditions","Coloring scenes","Children's activities"]},
  belen: {description:"11 short stories, 11 coloring scenes, and 2 activity pages.",details:["11 short stories","11 coloring scenes","2 activity pages"]},
  recetas: {description:"9 illustrated Venezuelan Christmas recipes, with steps to color and blank pages.",details:["9 illustrated recipes","Steps to color","Blank pages"]},
  cozy: {description:"Venezuelan Christmas scenes to color, in a square format.",details:["Venezuelan Christmas","Coloring scenes","Square format"]}
};
export function getBookContent(book: Book, locale: BookLocale = "es") {
  return (locale === "en" ? englishContent : bookContent)[book.cover];
}

// Full-resolution, approved front-cover artwork for the storefront and product pages.
export function getDetailCover(book: Book) {
  return `/images/libros/details/covers/${book.cover}.webp`;
}

export function getBookGallery(book: Book, locale: BookLocale = "es"): Slide[] {
  if (book.cover === "valencia" || book.cover === "cumana" || book.cover === "venezuela-in-color" || book.cover === "abc-animales" || book.cover === "chinita" || book.cover === "abc-dulces" || book.cover === "bolivar" || book.cover === "gregorio") return [{src:getDetailCover(book),label:`${locale === "en" ? "Cover of" : "Portada de"} ${bookTitle(book, locale)}`}];
  const labels = book.cover === "recetas"
    ? [["inside", "Recetas y páginas para colorear"], ["table", "Libro abierto y detalles interiores"], ["coffee", "Portada y una página abierta"], ["stand", "El libro en la cocina"], ["studio", "El libro sobre una mesa navideña"]]
    : book.cover === "belen"
      ? [["inside", "Una historia para leer y una escena para colorear"], ["scenes", "Tres escenas para colorear"], ["coffee", "Portada y contraportada"], ["table", "El libro con sus páginas interiores"]]
      : [["inside", "Así se ve por dentro"], ["scenes", "Tres escenas coloreadas"], ["coffee", "Portada y páginas interiores"], ["table", "Libro abierto y detalles interiores"]];
  const englishLabels = book.cover === "recetas"
    ? ["Recipes and coloring pages","Open book and inside details","Cover and an open page","The book in the kitchen","The book on a Christmas table"]
    : book.cover === "belen"
      ? ["A story to read and a scene to color","Three coloring scenes","Front and back cover","The book and its inside pages"]
      : ["A look inside","Three colored scenes","Cover and inside pages","Open book and inside details"];
  return [{src:getDetailCover(book),label:`${locale === "en" ? "Cover of" : "Portada de"} ${bookTitle(book, locale)}`}, ...labels.map(([key,label],i) => ({src:`/images/libros/details/${book.cover}-${key}.webp`,label:locale === "en" ? englishLabels[i] : label}))];
}
