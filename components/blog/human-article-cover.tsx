"use client";
import { useEffect, useState } from "react";
import { withBasePath } from "@/lib/site";
import { HUMAN_ARTICLE_GIF, HUMAN_ARTICLE_STILL, humanArticleCopy, type HumanArticleLocale } from "@/lib/human-article";

export function HumanArticleCover({ locale }: { locale: HumanArticleLocale }) {
  const copy = humanArticleCopy[locale];
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlaying(!query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return (
    <figure className="mx-auto mt-10 max-w-[610px]">
      <img src={withBasePath(playing ? HUMAN_ARTICLE_GIF : HUMAN_ARTICLE_STILL)}
        alt={copy.alt} width={1080} height={1080}
        className="h-auto w-full rounded-[18px] border border-[#e5eef7]" />
      <div className="mt-2 flex justify-end">
        <button type="button" onClick={() => setPlaying(value => !value)}
          aria-pressed={playing} className="rounded-lg px-3 py-2 text-sm font-medium text-[#0e2951] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1183D0]">
          {playing ? copy.pause : copy.play}
        </button>
      </div>
    </figure>
  );
}
