import type { ReactNode } from "react";
import { Check, Play, Sparkles } from "lucide-react";
import { withBasePath } from "../../lib/site";

// Card visuals reuse real images from Greddys's published case studies and blog.
// Services without a matching real image get a small illustration drawn in code.

type Photo = { kind: "photo"; src: string; alt: string; position?: string; fit?: "cover" | "contain"; bg?: string };
type Visual = Photo | { kind: "tools" } | { kind: "slides" };

export const serviceVisuals: Record<string, Visual> = {
  "landing-page": {
    kind: "photo",
    src: "/images/services/protecta.webp",
    alt: "Protecta bilingual website shown on a laptop and phone",
  },
  "ux-audit": {
    kind: "photo",
    src: "/images/services/flock.webp",
    alt: "Flock design system components, colors and accessibility states",
  },
  "mobile-app": {
    kind: "photo",
    src: "/images/services/nayya-mobile.webp",
    alt: "Nayya benefits experience shown on a mobile phone",
    fit: "contain",
    bg: "#fde3d8",
  },
  "saas-product": {
    kind: "photo",
    src: "/images/services/nayya-laptop.webp",
    alt: "Nayya AI benefits recommendations shown on a laptop",
  },
  "process-audit": {
    kind: "photo",
    src: "/images/services/calendar-keeper.webp",
    alt: "Calendar Keeper scheduling workflow map",
  },
  "ai-adoption": { kind: "tools" },
  "ai-implementation": {
    kind: "photo",
    src: "/images/services/nayya-assistant.webp",
    alt: "Nayya AI assistant conversation helping an employee with benefits",
    fit: "contain",
    bg: "#f3efe9",
  },
  "ai-images": {
    kind: "photo",
    src: "/images/services/mug-shop.webp",
    alt: "Venezuelan-themed mug designs created with AI assistance",
  },
  "ai-video": {
    kind: "photo",
    src: "/images/services/ai-video.webp",
    alt: "Still from an AI-generated video: a dragon over a burning city",
  },
  "pitch-deck": { kind: "slides" },
  "brand-identity": {
    kind: "photo",
    src: "/images/services/classical-word.webp",
    alt: "Classical Word Arabic Institute trifold brochure",
  },
};

export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 0c.6 6.4 5 10.8 12 12-7 1.2-11.4 5.6-12 12-.6-6.4-5-10.8-12-12C7 10.8 11.4 6.4 12 0Z" />
    </svg>
  );
}

function Frame({ children, bg = "#f4f7fb" }: { children: ReactNode; bg?: string }) {
  return (
    <div
      aria-hidden="true"
      className="svc-card-media relative -mx-6 -mt-6 mb-7 aspect-[16/9] overflow-hidden border-b border-[#ece7ee] sm:-mx-8 sm:-mt-8"
      style={{ background: bg }}
    >
      {children}
    </div>
  );
}

function ToolsVisual({ tasks }: { tasks: string[] }) {
  const tools = [
    { src: "/images/tools/ai/openai.svg", bg: "#141414" },
    { src: "/images/tools/ai/claude-code.svg", bg: "#ffffff" },
    { src: "/images/tools/notion.svg", bg: "#ffffff" },
    { src: "/images/tools/miro.svg", bg: "#ffffff" },
    { src: "/images/tools/figma.svg", bg: "#ffffff" },
  ];
  
  return (
    <Frame bg="#eef5fc">
      <div className="svc-illustration absolute inset-0 flex flex-col items-center justify-center gap-5 px-6">
        <div className="flex items-center gap-3 sm:gap-4">
          {tools.map((tool, i) => (
            <span
              key={tool.src}
              className={`grid size-12 place-items-center rounded-[14px] border border-white shadow-[0_10px_18px_rgba(14,41,81,0.16)] sm:size-14 ${i % 2 ? "rotate-[6deg]" : "-rotate-[6deg]"}`}
              style={{ background: tool.bg }}
            >
              <img src={withBasePath(tool.src)} alt="" className="size-7 object-contain sm:size-8" />
            </span>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {tasks.map((task) => (
            <span key={task} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#0e2951] shadow-[0_4px_12px_rgba(14,41,81,0.08)]">
              <Sparkles className="size-3 text-[#e9608a]" />
              {task}
            </span>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function SlidesVisual() {
  return (
    <Frame bg="#fdf3f6">
      <div className="svc-illustration absolute inset-0 grid place-items-center">
        <div className="relative h-[72%] w-[68%]">
          <div className="absolute inset-0 -translate-x-6 translate-y-3 -rotate-[7deg] rounded-xl border border-[#e5e1e8] bg-white shadow-[0_10px_24px_rgba(14,41,81,0.10)]" />
          <div className="absolute inset-0 translate-x-6 translate-y-2 rotate-[6deg] rounded-xl border border-[#e5e1e8] bg-[#eaf3fb] shadow-[0_10px_24px_rgba(14,41,81,0.10)]" />
          <div className="absolute inset-0 flex flex-col justify-between rounded-xl border border-[#e5e1e8] bg-white p-4 shadow-[0_16px_32px_rgba(14,41,81,0.14)] sm:p-5">
            <div>
              <span className="block h-2.5 w-2/3 rounded-full bg-[#0e2951]" />
              <span className="relative mt-2 inline-block">
                <span className="absolute inset-x-[-3px] bottom-0 h-2 bg-[#f8df36]" />
                <span className="relative block h-2.5 w-24 rounded-full bg-[#1183D0]/80" />
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <span className="h-8 rounded-md bg-[#E0EEFB] sm:h-10" />
              <span className="h-8 rounded-md bg-[#fdeaf0] sm:h-10" />
              <span className="h-8 rounded-md bg-[#fff6c2] sm:h-10" />
            </div>
            <div className="space-y-1.5">
              <span className="block h-1.5 w-full rounded-full bg-[#e5e1e8]" />
              <span className="block h-1.5 w-4/5 rounded-full bg-[#e5e1e8]" />
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function ServiceVisual({ id, alt, tasks }: { id: string; alt?: string; tasks?: string[] }) {
  const visual = serviceVisuals[id];
  if (!visual) return null;
  if (visual.kind === "tools") return <ToolsVisual tasks={tasks ?? ["Presentations", "Documents", "Research", "Admin tasks"]} />;
  if (visual.kind === "slides") return <SlidesVisual />;

  const contain = visual.fit === "contain";
  return (
    <div
      className="svc-card-media relative -mx-6 -mt-6 mb-7 aspect-[16/9] overflow-hidden border-b border-[#ece7ee] sm:-mx-8 sm:-mt-8"
      style={{ background: visual.bg ?? "#f4f7fb" }}
    >
      <img
        src={withBasePath(visual.src)}
        alt={alt ?? visual.alt}
        loading="lazy"
        decoding="async"
        className={`h-full w-full ${contain ? "object-contain py-3" : "object-cover"} ${visual.position ?? "object-center"}`}
      />
      {id === "ai-video" ? (
        <span aria-hidden="true" className="absolute bottom-3 left-3 inline-flex size-10 items-center justify-center rounded-full bg-white/90 text-[#0e2951] shadow-[0_8px_18px_rgba(14,41,81,0.2)]">
          <Play className="ml-0.5 size-4 fill-current" />
        </span>
      ) : null}
      {id === "ux-audit" ? (
        <span aria-hidden="true" className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#0e2951] shadow-[0_8px_18px_rgba(14,41,81,0.16)]">
          <Check className="size-3.5 text-[#1183D0]" strokeWidth={2.6} />
          WCAG
        </span>
      ) : null}
    </div>
  );
}
