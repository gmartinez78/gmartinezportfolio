import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import products from "./navidad.json";
import CheckoutButton from "./checkout-button";

export const metadata: Metadata = {
  title: "Tienda | Greddys Martinez",
  description: "Tazas ilustradas por Greddys Martinez, inspiradas en los sabores y las tradiciones de Venezuela.",
};

export default function ShopPage() {
  return (
    <main lang="es" className="min-h-dvh bg-white text-[#211d21]">
      <div className="mx-auto max-w-[78rem] px-5 sm:px-8 lg:px-12">
        <nav className="flex items-center justify-between border-b border-[#e7e2e5] py-3" aria-label="Navegación de la tienda">
          <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium underline-offset-4 hover:underline">
            <span aria-hidden="true">←</span> Greddys Martinez
          </Link>
          <span className="text-sm text-[#615761]">Tienda</span>
        </nav>

        <header className="pb-8 pt-10 sm:pb-10 sm:pt-14">
          <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Navidad a la venezolana</h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[#5a505a]">Hallacas, gaitas y un poquito de ponche. Tazas ilustradas para acordarnos de casa.</p>
        </header>

        <section aria-label="Tazas de Navidad venezolana" className="grid gap-x-7 gap-y-9 pb-10 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
            return (
              <article key={product.slug} id={product.slug} className="flex flex-col border-b border-[#e7e2e5] pb-5">
                <div className="relative aspect-[5/4] overflow-hidden rounded-lg border border-[#eee9eb] bg-white">
                  <Image src={product.image} alt={product.alt} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" className="object-contain" unoptimized />
                </div>
                <p className="mt-4 text-xs font-medium text-[#62545f]">Cerámica blanca · 11 oz</p>
                <h2 className="mt-1 text-xl font-semibold leading-snug">{product.name}</h2>
                <p className="mb-2 mt-2 text-sm leading-relaxed text-[#5a505a]">{product.description}</p>
                <p className="mt-1 text-sm font-semibold">US$12,95</p>
                <CheckoutButton slug={product.slug} name={product.name} />
              </article>
            );
          })}
        </section>

        <footer className="pb-9 text-sm text-[#5a505a]">
          <p>Al comprar, irás directamente al pago de Fourthwall. El envío y los impuestos se calculan allí.</p>
        </footer>
      </div>
    </main>
  );
}
