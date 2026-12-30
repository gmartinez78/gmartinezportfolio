import type { Metadata } from "next";
import { HumanArticle, humanArticleMetadata } from "@/components/blog/human-article";
import { HUMAN_ARTICLE_PATH } from "@/lib/human-article";
import { CustomSoftwareArticle, softwareArticleMetadata } from "@/components/blog/custom-software-article";
import { SOFTWARE_ARTICLE_PATHS } from "@/lib/custom-software-article-route";
import { notFound } from "next/navigation";
import PortfolioPage from "@/portfolio-page";
import ProjectsPage from "@/app/projects/page";
import ServicesPage from "@/app/services/services-page";
import ResumePage from "@/app/resume/page";
import ContactPage from "@/app/contact/page";
import PrivacyPage from "@/app/privacy/page";
import ClassicalWordPage from "@/app/classical-word/page";
import BenefitsPage from "@/app/benefits/page";
import ReverseTechPage from "@/app/reversetech/page";
import SocialMediaDiagnosticPage from "@/app/social-media-diagnostic/page";
import SocialGrowthAgentPage from "@/app/social-growth-agent/page";
import PersonalPortfolio from "@/app/projects/personal-portfolio/page";
import ColoringBooks from "@/app/projects/venezuelan-coloring-books/page";
import MugShop from "@/app/projects/venezuelan-mug-shop/page";
import { ProjectCaseStudyPageClient } from "@/app/projects/[slug]/page-client";
import { spanishEnabled, spanishPaths, spanishLaunch, localizedPath, unlocalizedPath } from "@/lib/i18n/spanish-routes";
import { buildMetadata, getAbsoluteUrl } from "@/lib/seo";
import studies from "@/content/case-studies.es.json";

const pages = {
  "/": PortfolioPage,
  "/projects": ProjectsPage,
  "/services": ServicesPage,
  "/resume": ResumePage,
  "/contact": ContactPage,
  "/privacy": PrivacyPage,
  "/classical-word": ClassicalWordPage,
  "/benefits": BenefitsPage,
  "/reversetech": ReverseTechPage,
  "/social-media-diagnostic": SocialMediaDiagnosticPage,
  "/social-growth-agent": SocialGrowthAgentPage,
  "/projects/personal-portfolio": PersonalPortfolio,
  "/projects/venezuelan-coloring-books": ColoringBooks,
  "/projects/venezuelan-mug-shop": MugShop,
} as const;

const titles: Record<string, string> = {
  "/": "Diseño de producto, UX e IA",
  "/projects": "Proyectos de diseño de producto",
  "/services": "Servicios de diseño UX/UI, webs e IA",
  "/resume": "Currículum",
  "/contact": "Contacto",
  "/privacy": "Privacidad y cookies",
  "/blog": "Blog de diseño de producto",
  "/benefits": "Gestión de accesos y permisos en Paychex",
  "/reversetech": "Optimización del embudo de Reverse Health",
  "/classical-word": "Classical Word",
  "/social-media-diagnostic": "Diagnóstico de contenido para redes sociales",
  "/social-growth-agent": "Agente de crecimiento para redes sociales",
  "/projects/personal-portfolio": "Mi portafolio: del diseño al código",
  "/projects/venezuelan-coloring-books": "Libros para colorear de Venezuela",
  "/projects/venezuelan-mug-shop": "Una tienda de tazas inspiradas en Venezuela",
};

type Props = { params: Promise<{ segments?: string[] }> };

export function generateStaticParams() {
  if (!spanishEnabled) return [{ segments: [] }];
  return [...spanishPaths].map((path) => ({ segments: localizedPath(path, "es").replace(/^\/es\/?/, "").split("/").filter(Boolean) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { segments = [] } = await params;
  const path = unlocalizedPath(`/es/${segments.join("/")}`);
  if (!spanishEnabled || !spanishPaths.has(path)) return { robots: { index: false, follow: false } };
  if (path === HUMAN_ARTICLE_PATH) return humanArticleMetadata("es", !spanishLaunch);
  if (SOFTWARE_ARTICLE_PATHS.includes(path)) return softwareArticleMetadata("es", !spanishLaunch, path.slice(6));
  const study = studies.find((item) => item.slug === segments.at(-1));
  const esPath = localizedPath(path, "es");
  const meta = buildMetadata({
    title: `${titles[path] ?? study?.title ?? "Portafolio"} | Greddys Martínez`,
    description: study?.tagline ?? "Portafolio de Greddys Martínez, diseñadora sénior de producto especializada en UX, accesibilidad e inteligencia artificial.",
    path: esPath,
    type: study ? "article" : "website",
    noIndex: !spanishLaunch,
  });
  if (path === "/services") {
    const servicesMeta = buildMetadata({
      title: "Servicios de diseño UX/UI, landing pages y consultoría de IA | Greddys Martínez",
      description:
        "Diseño UX/UI de producto y SaaS, webs y landing pages, auditorías UX y de accesibilidad, auditoría de procesos y adopción de IA, agentes de IA y diseño de marca con Greddys Martinez.",
      path: esPath,
      image: "/images/og-services-es.png",
      imageAlt: "Servicios de Greddys Martinez: diseño, desarrollo e IA, de la idea al lanzamiento",
      keywords: [
        "servicios de diseño UX/UI",
        "diseñadora UX/UI freelance",
        "diseño de landing pages",
        "diseño y desarrollo de landing pages",
        "auditoría UX",
        "auditoría de accesibilidad web",
        "auditoría de procesos",
        "consultoría de inteligencia artificial",
        "consultoría de adopción de IA",
        "implementación de IA",
        "agentes de IA",
        "diseño de producto SaaS",
        "diseño de pitch deck",
        "diseño de identidad de marca",
      ],
      noIndex: !spanishLaunch,
    });
    return { ...servicesMeta, alternates: { ...servicesMeta.alternates, languages: spanishLaunch ? {
      es: getAbsoluteUrl(esPath), en: getAbsoluteUrl("/services/"), "x-default": getAbsoluteUrl("/services/"),
    } : undefined }, openGraph: { ...servicesMeta.openGraph, locale: "es_ES", alternateLocale: ["en_US"] } };
  }
  return { ...meta, alternates: { ...meta.alternates, languages: spanishLaunch ? {
    es: getAbsoluteUrl(esPath), en: getAbsoluteUrl(localizedPath(path, "en")),
    "x-default": getAbsoluteUrl(localizedPath(path, "en")),
  } : undefined }, openGraph: { ...meta.openGraph, locale: "es_ES" } };
}

export default async function SpanishPage({ params }: Props) {
  const { segments = [] } = await params;
  const path = unlocalizedPath(`/es/${segments.join("/")}`);
  if (!spanishEnabled || !spanishPaths.has(path)) notFound();
  if (path === HUMAN_ARTICLE_PATH) return <HumanArticle locale="es" />;
  if (SOFTWARE_ARTICLE_PATHS.includes(path)) return <CustomSoftwareArticle locale="es" slug={path.slice(6)} />;
  const View = pages[path as keyof typeof pages];
  if (View) return <View />;
  if (segments[0] === "projects" && segments[1]) return <ProjectCaseStudyPageClient slug={segments[1]} />;
  notFound();
}
