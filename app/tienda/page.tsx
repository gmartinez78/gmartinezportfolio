import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import products from "./navidad.json";

export const metadata: Metadata = {
  title: "Tienda | Greddys Martinez",
  description: "Tazas ilustradas por Greddys Martinez, inspiradas en los sabores y las tradiciones de Venezuela.",
};

function fourthwallProduct(href: string) {
  try {
    const url = new URL(href);
    if (
      url.origin === "https://greddys-martinez-shop.fourthwall.com" &&
      /^\/(?:[a-z]{2}(?:-[a-z]{2,3})?\/)?products\/[a-z0-9-]+\/?$/.test(url.pathname)
    ) return url.href;
  } catch {
    // Products without an active listing are shown without a buy link.
  }
  return null;
}

export default function ShopPage() {
  const hasCheckout = products.some((product) => fourthwallProduct(product.url));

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
            const href = fourthwallProduct(product.url);
            return (
              <article key={product.slug} id={product.slug} className="flex flex-col border-b border-[#e7e2e5] pb-5">
                <div className="relative aspect-[5/4] overflow-hidden rounded-lg border border-[#eee9eb] bg-white">
                  <Image src={product.image} alt={product.alt} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" className="object-contain" unoptimized />
                </div>
                <p className="mt-4 text-xs font-medium text-[#62545f]">Cerámica blanca · 11 oz</p>
                <h2 className="mt-1 text-xl font-semibold leading-snug">{product.name}</h2>
                <p className="mb-2 mt-2 text-sm leading-relaxed text-[#5a505a]">{product.description}</p>
                {href ? (
                  <a
                    className="mt-auto inline-flex min-h-11 w-fit items-center gap-1.5 rounded-sm text-sm font-semibold text-[#6b213d] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b213d]"
                    href={href}
                    aria-label={`Comprar en Fourthwall: ${product.name}`}
                  >Comprar en Fourthwall <span aria-hidden="true">↗</span></a>
                ) : (
                  <p className="mt-auto flex min-h-11 items-center text-sm text-[#62545f]">Próximamente</p>
                )}
              </article>
            );
          })}
        </section>

        <footer className="pb-9 text-sm text-[#5a505a]">
          {hasCheckout && <p>Fourthwall gestiona el pago, la impresión y el envío.</p>}
        </footer>
      </div>
    </main>
  );
}
