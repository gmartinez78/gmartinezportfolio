import { getAbsoluteUrl } from "@/lib/seo";
import { getServicesCopy, type ServicesLocale } from "./services-copy";

const personId = getAbsoluteUrl("/#person");

const serviceTypes: Record<ServicesLocale, Record<string, string>> = {
  en: {
    "landing-page": "Landing page design and development",
    "ux-audit": "UX and accessibility audit",
    "mobile-app": "Mobile app UI/UX design",
    "saas-product": "Product and SaaS UX/UI design",
    "process-audit": "Business process and workflow audit",
    "ai-adoption": "AI adoption consulting",
    "ai-implementation": "AI implementation and AI agents",
    "ai-images": "AI image generation",
    "ai-video": "AI video generation",
    "pitch-deck": "Pitch deck and presentation design",
    "brand-identity": "Brand identity and logo design",
  },
  es: {
    "landing-page": "Diseño y desarrollo de landing pages",
    "ux-audit": "Auditoría UX y de accesibilidad",
    "mobile-app": "Diseño UI/UX de apps móviles",
    "saas-product": "Diseño UX/UI de producto y SaaS",
    "process-audit": "Auditoría de procesos y flujos de trabajo",
    "ai-adoption": "Consultoría de adopción de IA",
    "ai-implementation": "Implementación de IA y agentes de IA",
    "ai-images": "Generación de imágenes con IA",
    "ai-video": "Generación de vídeo con IA",
    "pitch-deck": "Diseño de pitch decks y presentaciones",
    "brand-identity": "Identidad de marca y diseño de logotipo",
  },
};

export function getServicesGraph(locale: ServicesLocale) {
  const copy = getServicesCopy(locale);
  const path = locale === "es" ? "/es/services/" : "/services/";
  const url = getAbsoluteUrl(path);
  const home = getAbsoluteUrl(locale === "es" ? "/es/" : "/");
  const businessId = getAbsoluteUrl("/#business");
  const services = copy.groups.flatMap((group) => group.services);

  const person = {
    "@type": "Person",
    "@id": personId,
    name: "Greddys Martinez",
    url: getAbsoluteUrl("/"),
    jobTitle: locale === "es" ? "Diseñadora de producto sénior y diseñadora UX/UI" : "Senior Product Designer and UX/UI Designer",
    image: getAbsoluteUrl("/images/profile-photo.png"),
    address: { "@type": "PostalAddress", addressLocality: locale === "es" ? "Málaga" : "Malaga", addressCountry: "ES" },
    knowsLanguage: ["en", "es"],
    sameAs: [
      "https://linkedin.com/in/greddysmartinez",
      "https://www.behance.net/greddysmartinez",
      "https://www.upwork.com/freelancers/greddysmartinez",
    ],
  };

  const business = {
    "@type": "ProfessionalService",
    "@id": businessId,
    name: locale === "es" ? "Greddys Martinez · Diseño UX/UI, desarrollo e IA" : "Greddys Martinez · UX/UI Design, Development & AI",
    url,
    image: getAbsoluteUrl(locale === "es" ? "/images/og-services-es.png" : "/images/og-services.png"),
    description: copy.aboutParagraphs.join(" "),
    founder: { "@id": personId },
    employee: { "@id": personId },
    address: { "@type": "PostalAddress", addressLocality: locale === "es" ? "Málaga" : "Malaga", addressCountry: "ES" },
    areaServed: { "@type": "Place", name: locale === "es" ? "Todo el mundo (en remoto)" : "Worldwide (remote)" },
    availableLanguage: ["English", "Spanish"],
    knowsLanguage: ["en", "es"],
    makesOffer: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        "@id": url + "#" + service.id,
        name: service.title,
        description: service.description,
        serviceType: serviceTypes[locale][service.id],
        url: url + "#" + service.id,
        provider: { "@id": personId },
        areaServed: { "@type": "Place", name: locale === "es" ? "Todo el mundo (en remoto)" : "Worldwide (remote)" },
        availableLanguage: ["English", "Spanish"],
      },
    })),
  };

  const webPage = {
    "@type": "WebPage",
    "@id": url + "#webpage",
    url,
    name: locale === "es" ? "Servicios de diseño UX/UI, landing pages y consultoría de IA" : "UX/UI Design Services, Landing Pages & AI Consulting",
    description: copy.aboutParagraphs[0],
    inLanguage: locale,
    about: { "@id": businessId },
    breadcrumb: { "@id": url + "#breadcrumb" },
  };

  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": url + "#breadcrumb",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: copy.breadcrumbHome, item: home },
      { "@type": "ListItem", position: 2, name: copy.breadcrumbCurrent, item: url },
    ],
  };

  const faq = {
    "@type": "FAQPage",
    "@id": url + "#faq",
    inLanguage: locale,
    mainEntity: copy.faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return { "@context": "https://schema.org", "@graph": [webPage, breadcrumb, person, business, faq] };
}

export function ServicesSchema({ locale }: { locale: ServicesLocale }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(getServicesGraph(locale)).replace(/</g, "\\u003c") }}
    />
  );
}
