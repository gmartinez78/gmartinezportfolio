import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import products from "./navidad.json";

export const metadata: Metadata = {
  title: "Navidad venezolana | Tienda de Greddys Martinez",
  description: "Una colección de tazas ilustradas inspiradas en la Navidad venezolana, por Greddys Martinez.",
};

export default function ShopPage() {
  return (
    <main lang="es" className="min-h-dvh bg-[#fdf7ee] px-5 py-8 text-[#242029] sm:px-10 lg:px-20">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium hover:underline">‹ Volver a greddys.com</Link>
        <header className="mt-5 rounded-[2rem] bg-[#f5e1e2] px-6 py-10 sm:px-12 sm:py-14">
          <p className="text-sm font-bold uppercase tracking-[.17em] text-[#67243c]">La tienda de Greddys</p>
          <h1 className="mt-3 max-w-2xl text-balance font-serif text-5xl leading-tight sm:text-7xl">Navidad a la venezolana</h1>
          <p className="mt-4 max-w-lg text-lg leading-relaxed">De la mesa navideña al café de la mañana. Tazas ilustradas con los sabores, la música y las tradiciones que nos recuerdan a casa.</p>
        </header>
        <section className="my-8 grid gap-6 sm:grid-cols-2" aria-label="Colección de tazas navideñas">
          {products.map((p) => (
            <article key={p.slug} className="overflow-hidden rounded-[1.65rem] border border-[#eadbd3] bg-white">
              <div className="relative aspect-[4/3] bg-[#fff]">
                <Image src={p.image} alt={p.alt} fill sizes="(max-width: 639px) 100vw, 48vw" className="object-contain" unoptimized />
              </div>
              <div className="px-6 pb-7 pt-3 sm:px-7">
                <p className="text-sm font-semibold text-[#674052]">Cerámica blanca · 11 oz</p>
                <h2 className="mt-2 text-balance font-serif text-3xl leading-tight">{p.name}</h2>
                <p className="mt-3 text-base leading-relaxed">{p.description}</p>
                {p.url ? (
                  <a href={p.url} className="mt-5 inline-flex min-h-11 items-center rounded-full bg-[#651f38] px-5 py-2 text-sm font-semibold text-white hover:bg-[#48152a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#651f38]">Ver taza en Fourthwall <span className="ml-2" aria-hidden="true">↗</span></a>
                ) : (
                  <p className="mt-5 inline-block rounded-full bg-[#f5e1e2] px-4 py-2 text-sm font-semibold text-[#5b2137]">Próximamente</p>
                )}
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
