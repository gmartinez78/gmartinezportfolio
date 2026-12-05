"use client";

import { useState } from "react";

const storefront = "https://greddys-martinez-shop.fourthwall.com";
const endpoint = "https://jpkmliflotczqcynkdqe.supabase.co/functions/v1/fourthwall-checkout";
const publicKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export default function CheckoutButton({ slug, name }: { slug: string; name: string }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  async function buy() {
    if (busy) return;
    if (!publicKey) {
      setMessage("El pago no está disponible en este momento.");
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      const r = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: publicKey, Authorization: "Bearer " + publicKey },
        body: JSON.stringify({ slug }),
        signal: AbortSignal.timeout(14000),
      });
      if (!r.ok) throw new Error();
      const data = await r.json();
      const url = new URL(data.checkoutUrl);
      if (url.origin !== storefront || url.pathname !== "/checkout/" || !url.searchParams.get("cartId")) throw new Error();
      window.location.assign(url.href);
    } catch {
      setMessage("No se pudo abrir el pago. Inténtalo de nuevo en un momento.");
      setBusy(false);
    }
  }
  return (
    <div className="mt-auto">
      <button type="button" onClick={buy} disabled={busy} aria-label={`Comprar ${name}`} className="inline-flex min-h-11 w-fit items-center gap-1.5 rounded-sm text-sm font-semibold text-[#0e6fb4] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e6fb4] disabled:opacity-70">
        {busy ? "Abriendo el pago…" : "Comprar →"}
      </button>
      {message && <p role="status" className="text-sm text-[#0e6fb4]">{message}</p>}
    </div>
  );
}
