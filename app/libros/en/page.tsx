import type { Metadata } from "next";
import { BooksHome } from "../books-home";
const url = "https://greddys.com/libros/en/";
const title = "Coloring books | Greddys Martinez";
const description = "Travel through Venezuela, rediscover its traditions and celebrate Christmas with coloring books by Greddys Martinez.";
export const metadata: Metadata = { title, description, alternates:{canonical:url,languages:{en:url,es:"https://greddys.com/libros/"}},openGraph:{type:"website",url,title,description,locale:"en_US",images:["/images/libros/christmas-home-hero.webp"]}};
export default function EnglishBooksPage(){return <BooksHome locale="en"/>;}
