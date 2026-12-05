import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import LiveCatalog from "./live-catalog";

export const metadata: Metadata = {
  title: "Tienda | Greddys Martinez",
  description: "Productos ilustrados por Greddys Martinez, inspirados en la cultura venezolana.",
  alternates: { canonical: "/products/" },
};

export default function ProductsPage() {
  return (
    <main className="min-h-dvh bg-[#fbf9fa] text-[#141114] lg:my-2 lg:mr-2 lg:overflow-clip lg:rounded-[28px] lg:border lg:border-[#e5eef7] lg:shadow-[0_10px_34px_rgba(14,41,81,0.06)]">
      <SiteHeader variant="transparent" />
      <div lang="es" className="mx-auto max-w-[75rem] px-5 sm:px-8 lg:px-12">
        <header className="pb-8 pt-5 sm:pb-10 sm:pt-10">
          <span className="inline-flex rounded-full bg-[#f8df36] px-4 py-2 text-xs font-bold tracking-[0.12em]">tienda</span>
          <h1 className="mt-4 text-balance text-4xl font-semibold leading-tight tracking-[-0.045em] text-[#0e2951] sm:text-5xl">Un pedacito <span className="font-playfair font-normal italic text-[#0e6fb4]">de Venezuela</span></h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[#5c5960]">Regalos ilustrados para llevarte un poquito de casa.</p>
        </header>
        <LiveCatalog />
      </div>
    </main>
  );
}
