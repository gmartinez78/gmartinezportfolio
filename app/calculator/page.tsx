import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { buildMetadata } from "@/lib/seo";
import { CalculatorFrame } from "./calculator-frame";

export const metadata = buildMetadata({
  title: "Calculadora de servicios con IA | Greddys Martinez",
  description: "Presupuesta diseño y auditorías con IA: horas, suscripciones, consumo, revisiones y conversión de monedas.",
  path: "/calculator/",
  noIndex: true,
});

export default function CalculatorPage() {
  return <>
    <SiteHeader />
    <main lang="es" aria-label="Calculadora de servicios con IA">
      <CalculatorFrame />
    </main>
    <SiteFooter />
  </>;
}
