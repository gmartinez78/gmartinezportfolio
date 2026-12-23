import type { BookLocale } from "./books";

// Keep cross-store navigation and homepage cards pointed at the same localized destinations.
export function storeDestinations(locale: BookLocale) {
  const en = locale === "en";
  const mugs = en ? "https://shop.greddys.com/pages/shop-in-english" : "https://shop.greddys.com/";
  const shirts = en ? "https://pinta.greddys.com/pages/shop-in-english" : "https://pinta.greddys.com/";
  // The actual Fourthwall signup, not a local imitation of its email form.
  const newsletter = `${mugs}#fw-section-newsletter-${en ? "0391fc53-61e5-4c63-b9b9-f13ef52e4108" : "f79870ba-beb5-4508-b209-86adfd29ca22"}`;
  return { mugs, shirts, newsletter };
}
