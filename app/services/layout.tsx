import type { ReactNode } from "react";
import { buildMetadata } from "@/lib/seo";

const base = buildMetadata({
  title: "UX/UI Design Services, Websites & AI Consulting | Greddys Martinez",
  description:
    "Product & SaaS UX/UI design, websites and landing pages, UX and accessibility audits, process audits and AI adoption, AI agents, and brand design by Greddys Martinez.",
  path: "/services",
  image: "/images/og-services.png",
  imageAlt: "Services by Greddys Martinez: design, build and AI, from idea to launch",
  keywords: [
    "UX/UI design services",
    "UX UI designer for hire",
    "landing page design",
    "landing page design and development",
    "UX audit",
    "accessibility audit WCAG",
    "process audit",
    "workflow audit",
    "AI consulting",
    "AI adoption consulting",
    "AI implementation",
    "AI agents",
    "SaaS product design",
    "mobile app UI UX design",
    "pitch deck design",
    "brand identity design",
  ],
});

// hreflang en/es/x-default for /services/ is added at build time by scripts/finalize-spanish-export.mjs
export const metadata = {
  ...base,
  openGraph: { ...base.openGraph, locale: "en_US", alternateLocale: ["es_ES"] },
};

export default function ServicesLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
