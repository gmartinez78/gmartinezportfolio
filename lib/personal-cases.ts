import type { Metadata } from "next";
import { getAbsoluteUrl } from "@/lib/seo";

export const personalCases = {
  portfolio: {
    slug: "personal-portfolio",
    asset: "portfolio",
    animated: true,
    mediaWidth: 800,
    mediaHeight: 640,
    label: "Personal Portfolio",
    title: "Designing my portfolio directly in code",
    summary: "I used an existing component library and AI agents to design, build, and launch a portfolio that makes my product decisions easy to explore.",
    role: "Product design & front-end development",
    stat: "4 days",
    statLabel: "from concept to launch",
    project: "https://greddys.com/",
    cta: "Explore the live portfolio",
    mediaLabel: "Animated walkthrough of the portfolio homepage and project cards",
    sections: [
      { title: "The challenge", body: "A gallery can show what a designer made. I wanted my portfolio to show how I think: what problem I started with, what trade-offs I made, and what changed after launch. A recruiter should be able to scan the work quickly, while a hiring manager should be able to follow the decisions behind it." },
      { title: "My role", body: "I owned the project from content structure and visual design through implementation and launch. I used AI agents to help organize the material, explore layouts, and speed up implementation. I decided what each project needed to show." },
      { title: "Design & build", body: "I started with an existing component library so I could spend my time on how people would find and read the work. I adapted the components to give each project a clear entry point, then used the full case study to explain the decisions and outcomes. Because I can read and edit code, I iterated directly in the browser. I could see how the cards worked together without maintaining a separate Figma mockup." },
      { title: "Results & learnings", body: "I designed, built, and launched the portfolio in four days. Working directly in code let me make layout decisions against a real page instead of recreating those decisions after a separate design pass." },
    ],
  },
  shop: {
    slug: "venezuelan-mug-shop",
    asset: "mug-shop",
    animated: true,
    mediaWidth: 800,
    mediaHeight: 640,
    label: "Venezuelan Mug Shop",
    title: "From paper sketches to 25 mug designs",
    summary: "I turned sketches of the things I missed about Venezuela into a print-on-demand shop, from researching fulfillment to publishing the storefront.",
    role: "Illustration, market research & e-commerce",
    stat: "8 hours",
    statLabel: "to launch with 25 mug designs",
    project: "https://shop.greddys.com/",
    cta: "Visit the live shop",
    mediaLabel: "Animated walkthrough of the Venezuelan mug shop and its collections",
    sections: [
      { title: "The idea", body: "I started with the things I missed about Venezuela: the bridge in Maracaibo, the string around a hallaca, the little figures in a Christmas pesebre. I wanted to put those details on a mug someone could reach for every morning." },
      { title: "Research & decisions", body: "I’d sold mugs and T-shirts in Venezuela before, so I knew the work didn’t end with the illustration. I used AI agents to help compare similar products, printing costs, how orders would be fulfilled, and where I could ship. I chose Fourthwall and connected it to my existing domain through GoDaddy, keeping the shop separate from my portfolio." },
      { title: "Design & build", body: "I photographed my paper sketches and used AI to help turn them into designs I could refine. I checked how the artwork wrapped near the handle and how the illustrations read at different mug sizes. Some decisions came down to one detail: if the hallaca looked like a tamal, it went back to the sketch. I organized the shop into collections so people could find the cities, foods, and traditions they recognized." },
      { title: "Results & next steps", body: "I launched the shop in eight hours with 25 mug designs. That measures what I shipped, not what sold. The next question is whether the stories behind the designs can bring people to the shop without paid ads." },
    ],
  },
  books: {
    slug: "venezuelan-coloring-books",
    asset: "venezuelan-books",
    label: "Venezuelan Coloring Books",
    title: "Illustrating Venezuela, one page at a time",
    summary: "I designed and published a series of coloring books that make Venezuelan places and traditions something you can explore with a pencil.",
    role: "Research, illustration, editorial design & self-publishing",
    stat: "Print series",
    statLabel: "from research to paperback",
    project: "https://www.amazon.es/dp/B0HTCP5FG5",
    cta: "See Viaja a Caracas on Amazon",
    mediaLabel: "The illustrated Viaja a Maracaibo cover beside a black-and-white coloring page featuring the Rafael Urdaneta Bridge",
    mediaWidth: 1200,
    mediaHeight: 675,
    sections: [
      { title: "The idea", body: "When I think of Caracas, I think of the Ávila rising behind the city. I wanted people who grew up with that view, and children seeing it for the first time, to be able to spend a little time there on the page. I started with recognizable places and traditions, not a generic picture of Venezuela." },
      { title: "Research & illustration", body: "For each book I choose what belongs in the story, look at references, and work out what a reader should recognize at a glance. I use AI to help explore and refine selected illustrations, but I make the editorial decisions and review details against references. The line art needs to stay simple enough to color without losing what makes the place recognizable." },
      { title: "Design & production", body: "I built a repeatable layout for the interiors and covers so the books can feel like a series without looking interchangeable. I check line weight, margins, and how the pages sit opposite each other, then prepare the cover and interior separately for print and review the proofs in Amazon KDP." },
      { title: "What shipped & what’s next", body: "The series includes published paperbacks such as Viaja a Caracas and Viaja a Barquisimeto. I’m continuing the series and testing how clearly cover images and real interior samples explain what readers will get." },
    ],
  },
} as const;

export type PersonalCase = (typeof personalCases)[keyof typeof personalCases];

export function personalCaseMetadata(study: PersonalCase): Metadata {
  const url = getAbsoluteUrl(`/projects/${study.slug}/`);
  const images = [{ url: getAbsoluteUrl(`/projects/personal/${study.asset}-social.jpg`), width: 1200, height: 630, alt: study.mediaLabel }];
  return {
    title: `${study.label} | Case Study`,
    description: study.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", title: study.title, description: study.summary, url, images },
    twitter: { card: "summary_large_image", title: study.title, description: study.summary, images: images.map((image) => image.url) },
  };
}
