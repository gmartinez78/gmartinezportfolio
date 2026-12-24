export const additionalArticleSlugs: string[] = [
  "independent-design-engineer-vs-software-agency",
  "how-to-choose-a-software-developer-costa-del-sol",
  "choosing-an-ai-software-development-partner-spain",
  "how-to-evaluate-software-development-client-feedback",
  "ai-opportunity-audit-business"
];

// Localized URL slugs for guides which have a distinct Spanish permalink.
export const spanishSoftwareArticleSlugs: Record<string,string> = {
  "ai-opportunity-audit-business": "auditoria-oportunidades-ia-empresas",
};
export function spanishSoftwareArticleSlug(slug: string): string {
  return spanishSoftwareArticleSlugs[slug] ?? slug;
}
export function englishSoftwareArticleSlug(slug: string): string {
  return Object.entries(spanishSoftwareArticleSlugs).find(([, spanish]) => spanish === slug)?.[0] ?? slug;
}
