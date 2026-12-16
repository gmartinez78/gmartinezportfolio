"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/i18n/language-context";

export function PersonalCaseMedia({
  animated, still, alt, width, height, lazy = false,
}: { animated?: string; still: string; alt: string; width: number; height: number; lazy?: boolean }) {
  const [playing, setPlaying] = useState(true);
  const { language } = useLanguage();

  return (
    <figure className="mt-8 md:mt-10">
      <picture className="block">
        {animated && playing && <source media="(prefers-reduced-motion: no-preference)" srcSet={animated} />}
        <img
          src={still}
          alt={alt}
          width={width}
          height={height}
          loading={lazy ? "lazy" : undefined}
          decoding="async"
          className="block h-auto w-full rounded-3xl border border-[#141114]/10 bg-[#f7f2ef]"
        />
      </picture>
      {animated && (
        <button
          type="button"
          className="mt-2 inline-flex min-h-11 items-center rounded-md px-2 text-sm text-[#545058] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:hidden"
          onClick={() => setPlaying((current) => !current)}
        >
          {language === "es" ? (playing ? "Pausar animación" : "Reproducir animación") : (playing ? "Pause animation" : "Play animation")}
        </button>
      )}
    </figure>
  );
}
