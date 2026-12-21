/**
 * Blog promotion data: related projects, service calls to action and book promos.
 *
 * Kept separate from lib/blog-posts.ts and the post bodies so new articles can be
 * added on independent branches without touching these lines.
 *
 * - New posts get a related project automatically from their keywords/title
 *   (see TOPIC_RULES). Add an entry to POST_PROMO_OVERRIDES only to change that.
 * - To promote books in a post, add a BOOK_PROMOS entry keyed by the post slug.
 */

export type PromoImage = { src: string; alt: string; width: number; height: number };

export type RelatedProject = {
  /** Internal path or absolute URL on greddys.com. */
  href: string;
  title: string;
  summary: string;
  /** Short topic label shown above the title. */
  topic: string;
  image?: PromoImage;
};

/** Case studies that exist in content/case-studies.json (checked live on greddys.com). */
export const PROJECTS = {
  flock: {
    href: "/projects/flock-accessibility-system/",
    title: "Flock Accessibility & Design System Audit",
    summary: "Led an accessibility audit and helped unify the design system, reducing pattern debt and improving collaboration between design and development.",
    topic: "Accessibility",
    image: { src: "/blog/projects/flock-accessibility-system.webp", alt: "Flock design system audit board with an accessibility score of 92 out of 100, color palette, form states and icon set.", width: 640, height: 400 },
  },
  calendarKeeper: {
    href: "/projects/calendar-keeper/",
    title: "Calendar Keeper",
    summary: "AI-assisted product discovery for clinical scheduling, turning resource dependencies, outages and compliance constraints into a phased product strategy.",
    topic: "AI product discovery",
    image: { src: "/blog/projects/calendar-keeper.webp", alt: "Calendar Keeper scheduling interface connecting a booking to rooms, equipment and staff dependencies.", width: 640, height: 400 },
  },
  i9: {
    href: "/projects/i9-everify-integration/",
    title: "I-9 & E-Verify Integration",
    summary: "Redesigned the I-9 and E-Verify integration, increasing task completion from 35% to 69% and reducing average completion time by 26%.",
    topic: "Enterprise UX & compliance",
    image: { src: "/blog/projects/i9-everify-integration.webp", alt: "Hands holding up a laptop showing the redesigned I-9 completion screen in an HR platform.", width: 640, height: 400 },
  },
  benefits: {
    href: "/benefits/",
    title: "Self-Service Access and Role Management",
    summary: "Replaced a manual workflow with a centralized, self-managed platform, cutting processing time by 72%.",
    topic: "Enterprise UX & HR",
    image: { src: "/blog/projects/benefits-enrollment.webp", alt: "A laptop on a leather chair showing the User Accounts table of a benefits administration platform.", width: 640, height: 400 },
  },
  protecta: {
    href: "/projects/protecta/",
    title: "Protecta: Brand & Bilingual Website",
    summary: "Researched, designed and built Protecta's brand and bilingual website, from content structure and components to the first live release in five days.",
    topic: "Brand & web",
    image: { src: "/blog/projects/protecta.webp", alt: "Protecta's bilingual insurance website on a laptop and a phone, with the headline Coverage shows up in your language.", width: 640, height: 400 },
  },
  saas: {
    href: "/projects/?topic=SaaS",
    title: "SaaS product design projects",
    summary: "Case studies from SaaS products: workflows, design systems, research and accessibility in enterprise software.",
    topic: "SaaS",
  },
} satisfies Record<string, RelatedProject>;

export type ProjectKey = keyof typeof PROJECTS;

/** Contact form interests (app/contact/page.tsx CONTACT_INTERESTS). */
export type ContactInterest = "website" | "marketing" | "brand" | "support";

type TopicRule = { project: ProjectKey; interest?: ContactInterest; pattern: RegExp };

/** First match wins. Matched against the post keywords, title and description. */
export const TOPIC_RULES: TopicRule[] = [
  { project: "flock", interest: "support", pattern: /accessib|a11y|wcag|screen reader|inclusive|disabilit|crpd|contrast/i },
  { project: "i9", pattern: /compliance|enterprise ux|\bhr\b|onboarding|e-verify|workflow/i },
  { project: "benefits", pattern: /benefit|enrol?lment|insurance|role management/i },
  { project: "protecta", interest: "website", pattern: /\bbrand|website|portfolio|\bseo\b|landing page|bilingual|locali[sz]/i },
  { project: "saas", pattern: /\bsaas\b|b2b|dashboard/i },
  { project: "calendarKeeper", pattern: /\bai\b|agent|llm|discovery|research|product design|automation|generative/i },
];

export const DEFAULT_PROJECT: ProjectKey = "calendarKeeper";

type PostPromoOverride = {
  /** Project to show, or null for no related-project card. */
  project?: ProjectKey | null;
  interest?: ContactInterest;
  /** Hide the soft inline "working on something similar?" line. */
  hideInlineCta?: boolean;
  /** Hide the closing "Want to talk about this?" box. */
  hideClosingCta?: boolean;
};

export const POST_PROMO_OVERRIDES: Record<string, PostPromoOverride> = {
  // Personal Christmas + design reflection: keep warm and non-salesy; soft closing line is in the article text.
  "grateful-to-spend-christmas-with-myself": { project: null, hideInlineCta: true, hideClosingCta: true },
  // Personal book post: promote the books, not client work.
  "for-anyone-who-lives-away": { project: null, hideInlineCta: true },
  "building-a-venezuelan-mug-shop-with-ai": { project: null, hideInlineCta: true, hideClosingCta: true },
  "agent-optimizes-goal-is-the-design": { project: "calendarKeeper" },
  "ai-reads-feedback-designers-decide": { project: "calendarKeeper" },
  "tell-clients-how-you-use-ai": { project: "protecta", interest: "website" },
  "taste-won-the-vote": { project: "flock", interest: "support" },
  "where-senior-designers-come-from": { project: "calendarKeeper" },
  // Hunger Games job-search piece: pair with the shipped self-service/roles case study; soft closing line is in the article text.
  "every-job-application-is-a-small-hunger-games": { project: "benefits", hideClosingCta: true },
};

export type PostPromo = {
  project: RelatedProject | null;
  interest?: ContactInterest;
  showInlineCta: boolean;
  showClosingCta: boolean;
};

export function getPostPromo(slug: string, text: { title: string; description?: string; keywords?: string[] }): PostPromo {
  const override = POST_PROMO_OVERRIDES[slug] ?? {};
  const haystack = [...(text.keywords ?? []), text.title, text.description ?? ""].join(" | ");
  const rule = TOPIC_RULES.find((item) => item.pattern.test(haystack));
  const projectKey = override.project === undefined ? (rule?.project ?? DEFAULT_PROJECT) : override.project;
  return {
    project: projectKey ? PROJECTS[projectKey] : null,
    interest: override.interest ?? rule?.interest,
    showInlineCta: !override.hideInlineCta && !BOOK_PROMOS[slug],
    showClosingCta: !override.hideClosingCta,
  };
}

/** Builds the /contact link, prefilled with the article title and an interest. */
export function contactHref(promo: Pick<PostPromo, "interest">, articleTitle?: string) {
  const params = new URLSearchParams();
  if (promo.interest) params.set("interest", promo.interest);
  if (articleTitle) params.set("about", articleTitle);
  const query = params.toString();
  return `/contact/${query ? `?${query}` : ""}`;
}

/* ------------------------------------------------------------------ */
/* Book promos                                                        */
/* ------------------------------------------------------------------ */

export type Book = {
  title: string;
  /** Short line in Spanish, from Greddys. */
  tagline: string;
  /** Optional facts line. Only add facts that are confirmed. */
  facts?: string[];
  /** Swap the banner by changing this one object. Aspect ~1.6:1 (970x600). */
  image: PromoImage;
  amazonEs: string;
  amazonUs: string;
};

export type BookPromo = {
  /** Section heading the promo GIF/cards attach to. */
  section: string;
  /** Optional GIF/image shown above that section's heading. */
  media?: PromoImage;
  /** Replace the first bullet list in that section (the plain store links) with the cards. */
  replaceList: boolean;
  books: Book[];
};

export const BOOKS = {
  caracas: {
    title: "Viaja a Caracas: Colorea sus lugares más icónicos",
    tagline: "De El Ávila a Petare, redescubre la ciudad a tu ritmo, lápiz en mano.",
    facts: ["20 illustrations", "46 pages", "Landscape 8.25 × 6 in"],
    image: { src: "/blog/books/viaja-a-caracas-banner.webp", alt: "Un paseo por Caracas: the open Viaja a Caracas coloring book on a wooden table showing a colored El Ávila page, with line drawings of the teleférico, a hillside barrio and a plaza, beside a coffee cup, colored pencils and an arepa.", width: 970, height: 600 },
    amazonEs: "https://amzn.eu/d/09Q8odEq",
    amazonUs: "https://a.co/d/0dcuOOBa",
  },
  barquisimeto: {
    title: "Viaja a Barquisimeto: Colorea sus lugares más icónicos",
    tagline: "Del Obelisco a la Flor de Venezuela, redescubre la ciudad lápiz en mano.",
    image: { src: "/blog/books/viaja-a-barquisimeto-banner.webp", alt: "Barquisimeto a todo color: the open Viaja a Barquisimeto coloring book on a wooden table showing a colored Flor de Venezuela page, with line drawings of a clock tower, a modern cathedral and a theater facade, beside a coffee cup, colored pencils, bougainvillea and a small guitar.", width: 970, height: 600 },
    amazonEs: "https://www.amazon.es/dp/B0HTGT4FFP",
    amazonUs: "https://a.co/d/02O1WDfs",
  },
} satisfies Record<string, Book>;

export const BOOK_PROMOS: Record<string, BookPromo> = {
  "for-anyone-who-lives-away": {
    section: "Caracas first",
    media: { src: "/blog/for-anyone-who-lives-away.gif", alt: "A flat lay on a light wood table: the closed Viaja a Caracas coloring book tilted behind an open book showing a black-line teleférico illustration, with colored pencils, a watercolor palette and small gold stars around it. In the animation the pages turn through more Caracas illustrations: a plaza, a church, a cathedral and a street.", width: 1280, height: 720 },
    replaceList: true,
    books: [BOOKS.caracas, BOOKS.barquisimeto],
  },
};
