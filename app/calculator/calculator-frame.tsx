"use client";

import { useEffect, useRef, useState } from "react";
import { withBasePath } from "@/lib/site";

export function CalculatorFrame() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(1600);
  useEffect(() => {
    const receive = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return;
      if (event.data?.type === "greddys-calculator-height" && Number.isFinite(event.data.height)) {
        setHeight(Math.max(400, Math.min(50000, event.data.height)));
      }
      if (event.data?.type === "greddys-calculator-top") {
        frame.current?.scrollIntoView({block: "start"});
      }
    };
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, []);
  return <>
    <iframe ref={frame} src={withBasePath("/calculator-app/index.html?v=3")}
      title="Calculadora de presupuestos: diseño, auditorías y producción con IA"
      className="block w-full border-0 scroll-mt-24" style={{height}} />
    <noscript><p className="p-6">Activa JavaScript para calcular tu presupuesto.</p></noscript>
  </>;
}
