import Link from "next/link";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { HumanArticleCover } from "@/components/blog/human-article-cover";
import { withBasePath } from "@/lib/site";
import { buildMetadata, getAbsoluteUrl, getArticleSchema, getBreadcrumbSchema } from "@/lib/seo";
import { HUMAN_ARTICLE_DATE, HUMAN_ARTICLE_IMAGE, HUMAN_SOURCES, humanArticleCopy, humanArticlePath, type HumanArticleLocale } from "@/lib/human-article";

export function humanArticleMetadata(locale: HumanArticleLocale, noIndex = false): Metadata {
  const copy = humanArticleCopy[locale];
  const metadata = buildMetadata({
    title: copy.metaTitle + " | Greddys Martinez", description: copy.description,
    path: humanArticlePath(locale), image: HUMAN_ARTICLE_IMAGE, imageAlt: copy.alt,
    keywords: [...copy.keywords], type: "article", noIndex,
    publishedTime: HUMAN_ARTICLE_DATE + "T12:00:00.000Z",
  });
  return {
    ...metadata,
    alternates: { canonical: getAbsoluteUrl(humanArticlePath(locale)), languages: noIndex ? undefined : {
      en: getAbsoluteUrl(humanArticlePath("en")), es: getAbsoluteUrl(humanArticlePath("es")), "x-default": getAbsoluteUrl(humanArticlePath("en")),
    } },
    openGraph: { ...metadata.openGraph, locale: locale === "es" ? "es_ES" : "en_US", alternateLocale: [locale === "es" ? "en_US" : "es_ES"], },
  };
}

export function HumanArticle({ locale }: { locale: HumanArticleLocale }) {
  const copy = humanArticleCopy[locale];
  const home = locale === "es" ? "/es/" : "/";
  const resume = locale === "es" ? "/es/resume/" : "/resume/";
  const contact = locale === "es" ? "/es/contact/" : "/contact/";
  const project = locale === "es" ? "/es/projects/nayya-ai-benefits/" : "/projects/nayya-ai-benefits/";
  const path = humanArticlePath(locale);
  const schema = {
    ...getArticleSchema({ title: copy.title, description: copy.description, path, image: HUMAN_ARTICLE_IMAGE, datePublished: HUMAN_ARTICLE_DATE + "T12:00:00.000Z", keywords: [...copy.keywords] }),
    inLanguage: locale, articleSection: locale === "es" ? "Diseño de producto y futuro del trabajo" : "Product design and the future of work",
    citation: [HUMAN_SOURCES.wef, HUMAN_SOURCES.ilo],
  };
  const crumb = getBreadcrumbSchema([{ name: copy.home, path: home }, { name: copy.blog, path: "/blog/" }, {name: copy.title, path}]);
  const linkStyle = "font-medium underline decoration-[#1183D0]/50 underline-offset-4 hover:text-[#0E6FB4]";
  return (
    <main lang={locale} className="min-h-screen bg-white text-[var(--ui-color-text-body)] lg:my-2 lg:mr-2 lg:overflow-clip lg:rounded-[28px] lg:border lg:border-[#e5eef7] lg:shadow-[0_10px_34px_rgba(14,41,81,0.06)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(crumb)}} />
      <div className="mx-auto max-w-[1280px] px-6 pt-6 pb-12">
        <div className="flex items-start justify-between gap-3">
          <nav aria-label={locale === "es" ? "Ruta de navegación" : "Breadcrumb"} className="flex min-w-0 flex-wrap items-center gap-3 text-sm text-[#5c5960]">
            <Link href={withBasePath(home)}>{copy.home}</Link><span aria-hidden="true">/</span>
            <Link href={withBasePath("/blog/")}>{copy.blog}</Link><span aria-hidden="true">/</span>
            <span aria-current="page" className="min-w-0 break-words text-[#141114]">{copy.title}</span>
          </nav>
          <div className="shrink-0 lg:hidden"><LocaleSwitcher/></div>
        </div>
        <article className="mx-auto mt-12 max-w-[720px]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[var(--ui-color-brand-primary)] px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-white">{copy.type}</span>
            <span className="text-sm text-[#5c5960]"><time dateTime={HUMAN_ARTICLE_DATE}>{copy.date}</time> · {copy.read}</span>
          </div>
          <h1 className="mt-7 text-[clamp(2rem,3.4vw,3.1rem)] font-semibold leading-[1.02] tracking-[-0.065em] text-[#141114]">{copy.title}</h1>
          <p className="mt-4 text-sm font-semibold text-[#5c5960]">{copy.byline}</p>
          <p className="mt-8 text-xl leading-8 text-[#5c5960]">{copy.intro}</p>
          <HumanArticleCover locale={locale}/>
          <div className="mt-10 space-y-5 text-lg leading-8">
            <p>{copy.factsA} (<a href={HUMAN_SOURCES.wef} className={linkStyle}>WEF</a>)</p>
            <p>{copy.factsB} (<a href={HUMAN_SOURCES.ilo} className={linkStyle}>{locale === "es" ? "OIT" : "ILO"}</a>)</p>
            <h2 className="!mt-10 text-2xl font-semibold leading-tight tracking-[-0.035em] text-[#141114]">{copy.question}</h2>
            {copy.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            <p className="!mt-8 text-2xl font-semibold leading-tight tracking-[-0.035em] text-[#141114]">{copy.closing}</p>
          </div>
          <section aria-labelledby="human-article-sources" className="mt-14 border-t border-[#e5eef7] pt-6">
            <h2 id="human-article-sources" className="text-base font-semibold text-[#141114]">{copy.sources}</h2>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-[#5c5960]">
              <li><a href={HUMAN_SOURCES.wef} className={linkStyle}>World Economic Forum — The Future of Jobs Report 2025</a></li>
              <li><a href={HUMAN_SOURCES.ilo} className={linkStyle}>International Labour Organization — Generative AI and Jobs: A Refined Global Index of Occupational Exposure</a></li>
            </ul>
          </section>
          <aside aria-labelledby="human-article-author" className="mt-12 rounded-[18px] border border-[#d7e8f7] bg-[#f5f9fd] p-6 sm:p-8">
            <h2 id="human-article-author" className="text-xl font-semibold text-[#141114]">{copy.more}</h2>
            <p className="mt-3 text-base leading-7">{copy.bio}</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm">
              <Link href={withBasePath(project)} className={linkStyle}>{copy.project}</Link>
              <Link href={withBasePath(resume)} className={linkStyle}>{copy.resume}</Link>
              <Link href={withBasePath(contact)} className={linkStyle}>{copy.contact}</Link>
              <Link href={withBasePath(humanArticlePath(locale === "en" ? "es" : "en"))} hrefLang={locale === "en" ? "es" : "en"} className={linkStyle}>{copy.back}</Link>
            </div>
          </aside>
        </article>
      </div>
      <SiteFooter/>
    </main>
  );
}
