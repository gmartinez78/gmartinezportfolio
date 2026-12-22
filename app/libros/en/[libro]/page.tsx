import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { books, bookPath } from "../../books";
import { getBookContent } from "../../book-content";
import { BookProduct } from "../../book-product";
type PageProps={params:Promise<{libro:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return books.map(book=>({libro:book.slug}));}
export async function generateMetadata({params}:PageProps):Promise<Metadata>{const {libro}=await params; const book=books.find(book=>book.slug===libro); if(!book)return {};const title=`${book.title} | Greddys Martinez`;const description=getBookContent(book,"en").description;const url=`https://greddys.com${bookPath(book,"en")}`;return {title,description,alternates:{canonical:url,languages:{en:url,es:`https://greddys.com${bookPath(book)}`}},openGraph:{type:"website",url,title,description,locale:"en_US",images:[`/images/libros/${book.cover}.webp`]}};}
export default async function EnglishBookPage({params}:PageProps){const {libro}=await params;const book=books.find(book=>book.slug===libro);if(!book)notFound();return <BookProduct book={book} locale="en"/>;}
