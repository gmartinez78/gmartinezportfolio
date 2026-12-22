import { SOFTWARE_ARTICLE_SLUGS, SOFTWARE_ARTICLE_PATHS } from "@/lib/custom-software-article-route";

export const spanishReview = process.env.NEXT_PUBLIC_SPANISH_REVIEW === "1";
export const spanishLaunch = process.env.NEXT_PUBLIC_SPANISH_LAUNCH === "1";
export const spanishEnabled = spanishReview || spanishLaunch;
export const spanishBlogEnabled = false;

export const spanishPortfolioPaths = [
  "/", "/projects", "/resume", "/contact", "/privacy",
  "/projects/personal-portfolio", "/projects/venezuelan-coloring-books", "/projects/venezuelan-mug-shop",
  "/classical-word", "/benefits", "/reversetech",
  "/projects/nayya-ai-benefits", "/projects/flock-accessibility-system", "/projects/i9-everify-integration",
  "/projects/protecta", "/projects/calendar-keeper",
  "/social-media-diagnostic", "/social-growth-agent",
] as const;

export const translatedArticleSlugs = new Set<string>(SOFTWARE_ARTICLE_SLUGS);
export const spanishPaths = new Set<string>([...spanishPortfolioPaths, ...SOFTWARE_ARTICLE_PATHS]);

export function unlocalizedPath(path: string) {
  const clean = path.replace(/\/$/, "") || "/";
  return (clean === "/es" ? "/" : clean.startsWith("/es/") ? clean.slice(3) : clean);
}

export function isSpanishPath(path: string) {
  return path === "/es" || path.startsWith("/es/");
}

export function localizedPath(path: string, locale: "en" | "es") {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const pathname = path.split(/[?#]/, 1)[0];
  const rest = path.slice(pathname.length);
  const source = unlocalizedPath(pathname);
  const clean = locale === "es" && source === "/protecta" ? "/projects/protecta" : source;
  if (!spanishPaths.has(clean)) return path;
  const suffixText = rest;
  return (locale === "es" ? (clean === "/" ? "/es/" : `/es${clean}/`) : (clean === "/" ? "/" : `${clean}/`)) + suffixText;
}
