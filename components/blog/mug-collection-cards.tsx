"use client";

import { useEffect, useState } from "react";
import { withBasePath } from "@/lib/site";

const media = "/blog/venezuelan-mugs/";
const shop = "https://shop.greddys.com/en-eur/collections/";
const cards = [
  { title: "Venezuelan Christmas", slug: "navidad-venezolana", image: "navidad.webp", alt: "Ten white mugs with Venezuelan Christmas designs stacked against a red backdrop.", description: "Hallacas, pan de jamón, and a little pesebre. For anyone who’s spent December wishing they could pull up a chair at home." },
  { title: "Travel Through Venezuela", slug: "viaja-por-venezuela", image: "viajes.webp", alt: "A hand holds the white Caracas mug with El Ávila in the background.", description: "From the bridge in Maracaibo to the Ávila in Caracas, one city at a time." },
  { title: "Antojitos", slug: "antojitos", image: "antojitos.webp", alt: "Two white mugs printed with tequeños, surrounded by arepas, empanadas, and tequeños.", description: "Tequeños, pastelitos, and tumbarranchos. A collection for the snacks you miss." },
];
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1183D0]";

export function MugCollectionHero() {
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!reduced.matches);
    sync();
    reduced.addEventListener("change", sync);
    return () => reduced.removeEventListener("change", sync);
  }, []);

  return <figure className="overflow-hidden rounded-[18px] border border-[#d7e8f7] bg-white shadow-[0_10px_34px_rgba(14,41,81,0.06)]">
        <a href={shop + cards[0].slug} aria-label="Shop the Venezuelan Christmas collection" className={`block rounded-[18px] ${focus}`}>
          <img src={withBasePath(media + (playing ? "christmas-back-home.gif" : "christmas-back-home.jpg"))} alt="Two white mugs cycle through six Venezuelan Christmas designs as steam rises from one cup." height={800} width={1200} fetchPriority="high" decoding="async" className="aspect-[3/2] h-auto w-full object-contain" />
        </a>
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-6">
          <a href={shop + cards[0].slug} className={`inline-flex min-h-11 items-center font-semibold text-[#0e2951] underline underline-offset-4 ${focus}`}>Shop the Venezuelan Christmas collection</a>
          <button type="button" onClick={() => setPlaying(!playing)} className={`inline-flex min-h-11 items-center rounded-full border border-[#d7e8f7] px-4 text-sm font-semibold text-[#0e2951] ${focus}`}>{playing ? "Pause animation" : "Play animation"}</button>
        </div>
      </figure>;
}

export function MugCollectionCards() {
  return <section aria-labelledby="mug-collections">
    <h2 id="mug-collections" className="text-3xl font-semibold tracking-[var(--ui-tracking-heading)] text-[#141114]">Explore the collections</h2>
    <ul className="mt-6 grid gap-6 md:grid-cols-3 lg:-mx-16">
      {cards.map(({ title, slug, image, alt, description }) => <li key={slug} className="rounded-[18px] border border-[#d7e8f7] bg-white shadow-[0_10px_34px_rgba(14,41,81,0.06)]">
        <a href={shop + slug} className={`group flex h-full flex-col overflow-hidden rounded-[18px] ${focus}`}>
          <img src={withBasePath(media + image)} alt={alt} width={960} height={960} loading="lazy" decoding="async" className="aspect-square h-auto w-full object-cover" />
          <div className="flex flex-1 flex-col p-5">
            <h3 className="text-xl font-semibold leading-tight tracking-[-0.03em] text-[#0e2951]">{title}</h3>
            <p className="mt-3 text-base leading-7 text-[var(--ui-color-text-body)]">{description}</p>
            <span className="mt-auto inline-flex min-h-11 items-center pt-3 font-semibold text-[#0e2951] group-hover:underline">Shop collection <span aria-hidden="true">&nbsp;→</span></span>
          </div>
        </a>
      </li>)}
    </ul>
  </section>;
}
