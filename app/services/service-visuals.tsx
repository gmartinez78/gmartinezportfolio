import { Check } from "lucide-react";
import { withBasePath } from "../../lib/site";
import { ServiceMockup } from "@/components/service-mockups";

// Card visuals: new images created for each consolidated service (realistic desk scenes).

export const serviceImages: Record<string, string> = {
  "saas-product": "/images/services/product-saas.webp",
  "landing-page": "/images/services/websites-landing.webp",
  "ux-audit": "/images/services/ux-accessibility-audit.webp",
  "process-audit": "/images/services/process-ai-adoption.webp",
  "ai-implementation": "/images/services/ai-implementation-agents.webp",
  "brand-identity": "/images/services/brand-presentations-visuals.webp",
};

export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 0c.6 6.4 5 10.8 12 12-7 1.2-11.4 5.6-12 12-.6-6.4-5-10.8-12-12C7 10.8 11.4 6.4 12 0Z" />
    </svg>
  );
}

export function ServiceVisual({ id, alt, className = "", locale = "en" }: { id: string; alt?: string; className?: string; locale?: "en" | "es" }) {
  const src = serviceImages[id];
  if (!src) return null;
  return (
    <div className={`svc-card-media relative aspect-[16/10] overflow-hidden rounded-[20px] bg-[#f4f7fb] ${className}`}>
      <ServiceMockup id={id} locale={locale} />
    </div>
  );
}
