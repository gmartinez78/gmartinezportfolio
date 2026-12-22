import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { withBasePath } from "@/lib/site";
import { buildMetadata, getAbsoluteUrl, getArticleSchema, getBreadcrumbSchema } from "@/lib/seo";
import { softwareArticle, SOFTWARE_ARTICLE_DATE, SOFTWARE_ARTICLE_IMAGE, SOFTWARE_ARTICLE_PATH, type ArticleLocale } from "@/lib/custom-software-article";

export function softwareArticlePath(locale: ArticleLocale) {
  return (locale === "es" ? "/es" : "") + SOFTWARE_ARTICLE_PATH + "/";
}

export function softwareArticleMetadata(locale: ArticleLocale, noIndex = false): Metadata {
  const copy = softwareArticle[locale];
  const path = softwareArticlePath(locale);
  const metadata = buildMetadata({
    title: copy.title + " | Greddys Martinez",
    description: copy.description,
    path,
    image: SOFTWARE_ARTICLE_IMAGE,
    imageAlt: copy.coverAlt,
    type: "article",
    publishedTime: SOFTWARE_ARTICLE_DATE + "T12:00:00.000Z",
    keywords: locale === "es" ? ["desarrollo de software a medida en Fuengirola","diseño de producto","desarrollo web en Málaga"] : ["custom software development in Fuengirola","product design","web development in Málaga"],
    noIndex,
  });
  return {
    ...metadata,
    alternates: {
      canonical: getAbsoluteUrl(path),
      languages: noIndex ? undefined : {
        en: getAbsoluteUrl(softwareArticlePath("en")),
        es: getAbsoluteUrl(softwareArticlePath("es")),
        "x-default": getAbsoluteUrl(softwareArticlePath("en")),
      },
    },
    openGraph: { ...metadata.openGraph, locale: locale === "es" ? "es_ES" : "en_US" },
  };
}

export function CustomSoftwareArticle({locale}: {locale: ArticleLocale}) {
  const copy = softwareArticle[locale];
  const en = locale === "en";
  const home = en ? "/" : "/es/";
  const contact = en ? "/contact/" : "/es/contact/";
  const projects = en ? "/projects/" : "/es/projects/";
  const path = softwareArticlePath(locale);
  const articleSchema = {
    ...getArticleSchema({ title: copy.title, description: copy.description, path, image: SOFTWARE_ARTICLE_IMAGE, datePublished: SOFTWARE_ARTICLE_DATE + "T12:00:00.000Z" }),
    inLanguage: locale,
  };
  const breadcrumbs = getBreadcrumbSchema([{name: copy.home, path:home},{name:copy.blog,path:"/blog/"},{name:copy.title,path}]);
  return (
    <main lang={locale} className="min-h-screen bg-white text-[var(--ui-color-text-body)] lg:my-2 lg:mr-2 lg:overflow-clip lg:rounded-[28px] lg:border lg:border-[#e5eef7] lg:shadow-[0_10px_34px_rgba(14,41,81,0.06)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(articleSchema)}}/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(breadcrumbs)}}/>
      <div className="mx-auto max-w-[1280px] px-6 pt-6 pb-10">
        <div className="flex items-start justify-between gap-3">
          <nav aria-label={copy.breadcrumb} className="flex flex-wrap items-center gap-3 min-w-0 text-sm text-[#5c5960]">
            <Link href={withBasePath(home)} className="hover:text-[var(--ui-color-brand-primary)]">{copy.home}</Link>
            <span aria-hidden="true">/</span>
            <Link href={withBasePath("/blog/")} className="hover:text-[var(--ui-color-brand-primary)]">{copy.blog}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="min-w-0 break-words text-[#141114]">{copy.title}</span>
          </nav>
          {/* Rail supplies the standard switch on desktop; the same control is available in the article on mobile. */}
          <div className="lg:hidden shrink-0"><LocaleSwitcher/></div>
        </div>
        <article className="mt-12">
          <div className="mx-auto max-w-[720px]">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-[var(--ui-radius-pill)] bg-[var(--ui-color-brand-primary)] px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-white">{copy.type}</span>
              <span className="text-sm text-[#5c5960]"><time dateTime={SOFTWARE_ARTICLE_DATE}>{copy.date}</time> · {copy.time}</span>
            </div>
            <h1 className="mt-7 max-w-[880px] text-[clamp(2rem,3.4vw,3.1rem)] font-semibold leading-[1.02] tracking-[-0.065em] text-[#141114]">{copy.title}</h1>
            <p className="mt-4 text-sm font-semibold text-[#5c5960]">{copy.byline}</p>
            <p className="mt-8 max-w-[760px] text-xl leading-8 text-[#5c5960]">{copy.intro}</p>
          </div>
          <figure className="mx-auto mt-12 max-w-[848px]">
            <img src={withBasePath(SOFTWARE_ARTICLE_IMAGE)} alt={copy.coverAlt} width={1752} height={898} fetchPriority="high" className="h-auto w-full rounded-[18px]" />
            <figcaption className="mt-2 text-sm leading-6 text-[#5c5960]">{en ? "Protecta: a bilingual brand and website I researched, designed and developed." : "Protecta: una marca y una web bilingüe que investigué, diseñé y desarrollé."}</figcaption>
          </figure>
          <div className="mx-auto mt-14 max-w-[720px] space-y-12">
            {copy.sections.map(section=>(
              <section key={section.heading}>
                <h2 className="text-3xl font-semibold tracking-[var(--ui-tracking-heading)] text-[#141114]">{section.heading}</h2>
                {section.paragraphs.map(paragraph=><p key={paragraph} className="mt-4 text-lg leading-8 text-[var(--ui-color-text-body)]">{paragraph}</p>)}
                {section.evidence && <p className="mt-4 text-lg leading-8 text-[var(--ui-color-text-body)]">{section.evidence.prefix} <a href={section.evidence.url} target="_blank" rel="noopener noreferrer" className="underline decoration-[#1183D0]/40 underline-offset-4 transition-colors hover:text-[#0E6FB4]">{section.evidence.label}</a>.</p>}
                {section.list && <ul className="mt-4 list-disc space-y-2 marker:text-[var(--ui-color-brand-primary)] pl-6 text-lg leading-8 text-[var(--ui-color-text-body)]">{section.list.map(item=><li key={item}>{item}</li>)}</ul>}
                {section.examples && <ul className="mt-4 list-disc space-y-3 marker:text-[var(--ui-color-brand-primary)] pl-6 text-lg leading-8 text-[var(--ui-color-text-body)]">{section.examples.map(example=><li key={example.title}><Link href={withBasePath(example.url)} className="font-semibold underline decoration-[#1183D0]/40 underline-offset-4 transition-colors hover:text-[#0E6FB4]">{example.title}</Link>: {example.body}</li>)}</ul>}
              </section>
            ))}
            <section data-ga-location="talk_about_this_box" aria-labelledby="talk-about-this-heading" className="rounded-[18px] border border-[#d7e8f7] bg-[#f5f9fd] p-6 sm:p-8">
              <h2 id="talk-about-this-heading" className="text-2xl font-semibold tracking-[var(--ui-tracking-heading)] text-[#141114]">{copy.ctaTitle}</h2>
              <p className="mt-3 text-base leading-7 text-[var(--ui-color-text-body)]">{copy.ctaBody}</p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link href={withBasePath(contact)} className="inline-flex items-center gap-2 rounded-[var(--ui-radius-pill)] bg-[#0e2951] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0E6FB4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1183D0]">{copy.ctaButton} <ArrowRight className="size-4" aria-hidden="true" /></Link>
                <Link href={withBasePath(projects)} className="text-sm font-semibold text-[#0e2951] underline decoration-[#1183D0]/40 underline-offset-4 hover:text-[#1183D0]">{copy.portfolioButton}</Link>
              </div>
            </section>
          </div>
        </article>
      </div>
      <SiteFooter/>
    </main>
  );
}
