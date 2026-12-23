"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { withBasePath } from "@/lib/site";
import { DREAM_TITLE, DREAM_GIF, DREAM_GIF_ALT, DREAM_STILL, DREAM_STILL_ALT } from "@/lib/dream-article";

export function DreamCover({ href }: { href?: string }) {
  // Render the still on the server and honor the visitor's motion preference.
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  const picture = <img
    src={withBasePath(playing ? DREAM_GIF : DREAM_STILL)}
    alt={playing ? DREAM_GIF_ALT : DREAM_STILL_ALT}
    width={704}
    height={396}
    className="h-full w-full object-cover"
  />;
  return (
    <div className={href ? "absolute inset-0 overflow-hidden" : "relative mt-12 aspect-video overflow-hidden rounded-[18px] bg-[#aeb8c4]"}>
      {href ? <Link href={href} aria-label={`Read ${DREAM_TITLE}`} className="absolute inset-0 block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white">{picture}</Link> : picture}
      <button
        type="button"
        onClick={() => setPlaying(value => !value)}
        aria-label={playing ? "Pause cover animation" : "Play cover animation"}
        className="absolute bottom-3 right-3 z-10 inline-flex min-h-11 items-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#141114] shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1183D0]"
      >{playing ? "Pause animation" : "Play animation"}</button>
    </div>
  );
}
