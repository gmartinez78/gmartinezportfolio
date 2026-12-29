type NavLink = { label: string; href: string };

const SERVICES_LABEL: Record<string, string> = {
  en: "Services",
  es: "Servicios",
  de: "Leistungen",
};

const normalize = (href: string) => href.replace(/\/$/, "");

// The public navigation can come from the CMS, so the Services entry is added
// here when the stored menu does not include it yet. It sits right after Work.
export function withServicesLink<T extends NavLink>(links: T[], language: string): (T | NavLink)[] {
  if (links.some((link) => normalize(link.href) === "/services")) return links;
  const entry: NavLink = { label: SERVICES_LABEL[language] ?? SERVICES_LABEL.en, href: "/services" };
  const workIndex = links.findIndex((link) => normalize(link.href) === "/projects");
  const next: (T | NavLink)[] = [...links];
  next.splice(workIndex >= 0 ? workIndex + 1 : 0, 0, entry);
  return next;
}
