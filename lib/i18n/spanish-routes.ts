import { HUMAN_ARTICLE_SLUG, HUMAN_ARTICLE_ES_SLUG, HUMAN_ARTICLE_PATH } from "@/lib/human-article";
import { SOFTWARE_ARTICLE_SLUGS, SOFTWARE_ARTICLE_PATHS } from "@/lib/custom-software-article-route";
import { englishSoftwareArticleSlug, spanishSoftwareArticleSlug } from "@/lib/additional-software-article-routes";

export const spanishReview = process.env.NEXT_PUBLIC_SPANISH_REVIEW === "1";
export const spanishLaunch = process.env.NEXT_PUBLIC_SPANISH_LAUNCH === "1";
export const spanishEnabled = spanishReview || spanishLaunch;
export const spanishBlogEnabled = false;

export const spanishPortfolioPaths = [
  "/", "/projects", "/services", "/resume", "/contact", "/privacy",
  "/projects/personal-portfolio", "/projects/venezuelan-coloring-books", "/projects/venezuelan-mug-shop",
  "/classical-word", "/benefits", "/reversetech",
  "/projects/nayya-ai-benefits", "/projects/flock-accessibility-system", "/projects/i9-everify-integration",
  "/projects/protecta", "/projects/calendar-keeper",
  "/social-media-diagnostic", "/social-growth-agent",
] as const;

export const translatedArticleSlugs = new Set<string>([...SOFTWARE_ARTICLE_SLUGS, HUMAN_ARTICLE_SLUG]);
export const spanishPaths = new Set<string>([...spanishPortfolioPaths, ...SOFTWARE_ARTICLE_PATHS, HUMAN_ARTICLE_PATH]);

export function unlocalizedPath(path: string) {
  const clean = path.replace(/\/$/, "") || "/";
  const source = clean === "/es" ? "/" : clean.startsWith("/es/") ? clean.slice(3) : clean;
  if (source === "/blog/" + HUMAN_ARTICLE_ES_SLUG) return HUMAN_ARTICLE_PATH;
  return source.startsWith("/blog/") ? "/blog/" + englishSoftwareArticleSlug(source.slice(6)) : source;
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
  const translated = locale === "es" && clean === HUMAN_ARTICLE_PATH ? "/blog/" + HUMAN_ARTICLE_ES_SLUG : locale === "es" && clean.startsWith("/blog/") ? "/blog/" + spanishSoftwareArticleSlug(clean.slice(6)) : clean;
  return (locale === "es" ? (translated === "/" ? "/es/" : `/es${translated}/`) : (clean === "/" ? "/" : `${clean}/`)) + suffixText;
}
