import type { ReactNode } from "react";
import { spanishReview } from "@/lib/i18n/spanish-routes";

export default function SpanishLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {spanishReview ? (
        <p className="mx-3 mt-2 rounded-xl border border-[#d7e8f7] bg-[#f3f9ff] px-4 py-2 text-sm text-[#0e2951]">
          Vista previa privada. La versión en español aún no está publicada.
        </p>
      ) : null}
      {children}
    </>
  );
}
