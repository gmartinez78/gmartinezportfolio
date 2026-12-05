import type { Metadata } from "next";
import Image from "next/image";
import { SiteHeader } from "@/components/site-header";
import products from "./navidad.json";
import CheckoutButton from "./checkout-button";

export const metadata: Metadata = {
  title: "Tienda | Greddys Martinez",
  description: "Tazas ilustradas por Greddys Martinez, inspiradas en los sabores y las tradiciones de Venezuela.",
};

export default function ShopPage() {
  return (
    <main className="min-h-dvh bg-[#fbf9fa] text-[#141114] lg:my-2 lg:mr-2 lg:overflow-clip lg:rounded-[28px] lg:border lg:border-[#e5eef7] lg:shadow-[0_10px_34px_rgba(14,41,81,0.06)]">
      <SiteHeader variant="transparent" />
      <div lang="es" className="mx-auto max-w-[75rem] px-5 sm:px-8 lg:px-12">

        <header className="pb-8 pt-5 sm:pb-10 sm:pt-10">
          <span className="inline-flex rounded-full bg-[#f8df36] px-4 py-2 text-xs font-bold tracking-[0.12em]">tienda</span>
          <h1 className="mt-4 text-balance text-4xl font-semibold leading-tight tracking-[-0.045em] text-[#0e2951] sm:text-5xl">Navidad <span className="font-playfair font-normal italic text-[#0e6fb4]">a la venezolana</span></h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[#5c5960]">Hallacas, gaitas y un poquito de ponche. Tazas ilustradas para acordarnos de casa.</p>
        </header>

        <section aria-label="Tazas de Navidad venezolana" className="grid gap-x-7 gap-y-9 pb-10 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
            return (
              <article key={product.slug} id={product.slug} className="flex flex-col overflow-hidden rounded-[18px] border border-[#d7e8f7] bg-white p-4 shadow-[0_4px_18px_rgba(14,41,81,0.04)] sm:p-5">
                <div className="relative aspect-[5/4] overflow-hidden rounded-xl bg-[#f5f8fc]">
                  <Image src={product.image} alt={product.alt} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" className="object-contain" unoptimized />
                </div>
                <p className="mt-4 text-xs font-medium text-[#526780]">Cerámica blanca · 11 oz</p>
                <h2 className="mt-1 text-xl font-semibold leading-snug text-[#0e2951]">{product.name}</h2>
                <p className="mb-2 mt-2 text-sm leading-relaxed text-[#5c5960]">{product.description}</p>
                <p className="mt-1 text-sm font-semibold">US$12,95</p>
                <CheckoutButton slug={product.slug} name={product.name} />
              </article>
            );
          })}
        </section>

        <footer className="pb-9 text-sm text-[#5c5960]">
          <p>Al comprar, irás directamente al pago de Fourthwall. El envío y los impuestos se calculan allí.</p>
        </footer>
      </div>
    </main>
  );
}
