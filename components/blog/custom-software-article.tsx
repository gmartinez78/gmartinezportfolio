import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { withBasePath } from "@/lib/site";
import { buildMetadata, getAbsoluteUrl, getArticleSchema, getBreadcrumbSchema } from "@/lib/seo";
import { SOFTWARE_ARTICLE_SLUG, type ArticleLocale } from "@/lib/custom-software-article";
import { getSoftwareArticle, type ArticleBodyBlock } from "@/lib/software-articles";
import { spanishSoftwareArticleSlug } from "@/lib/additional-software-article-routes";

export function softwareArticlePath(locale: ArticleLocale, slug = SOFTWARE_ARTICLE_SLUG) {
  return (locale === "es" ? "/es" : "") + "/blog/" + (locale === "es" ? spanishSoftwareArticleSlug(slug) : slug) + "/";
}

export function softwareArticleMetadata(locale: ArticleLocale, noIndex = false, slug = SOFTWARE_ARTICLE_SLUG): Metadata {
  const article = getSoftwareArticle(slug);
  const copy = article.copy[locale];
  const path = softwareArticlePath(locale, slug);
  const metadata = buildMetadata({
    title: article.metaTitle?.[locale] ?? copy.title + " | Greddys Martinez",
    description: article.metaDescription?.[locale] ?? copy.description,
    path,
    image: article.image,
    imageAlt: copy.coverAlt,
    type: "article",
    publishedTime: article.publishedAt + "T12:00:00.000Z",
    keywords: article.keywords[locale],
    noIndex,
  });
  return {
    ...metadata,
    alternates: {
      canonical: getAbsoluteUrl(path),
      languages: noIndex ? undefined : {
        en: getAbsoluteUrl(softwareArticlePath("en", slug)),
        es: getAbsoluteUrl(softwareArticlePath("es", slug)),
        "x-default": getAbsoluteUrl(softwareArticlePath("en", slug)),
      },
    },
    openGraph: { ...metadata.openGraph, locale: locale === "es" ? "es_ES" : "en_US", ...(article.bodyBlocks ? {images: [{url:getAbsoluteUrl(article.image),alt:copy.coverAlt,width:article.width,height:article.height}]} : {}) },
  };
}

// Render the approved audit article's limited Markdown inline formatting as React nodes.
function articleInline(text:string) {
  return text.split(/(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*)/g).filter(Boolean).map((part,i)=>{
    const link=part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if(link) return <a key={i} href={link[2]} className="font-semibold underline decoration-[#1183D0]/40 underline-offset-4 transition-colors hover:text-[#0E6FB4]">{link[1]}</a>;
    if(part.startsWith("**") && part.endsWith("**")) return <strong key={i} className="font-semibold text-[#141114]">{part.slice(2,-2)}</strong>;
    return part;
  });
}
function ApprovedArticleBody({blocks,locale}:{blocks:ArticleBodyBlock[];locale:ArticleLocale}) {
  const sectionLabel=locale==="es"?"Ejemplos de procesos y controles humanos":"Workflow examples and human controls";
  return <div className="space-y-5">
    {blocks.map((block,i)=>{
      switch(block.kind) {
        case "heading": return <h2 key={i} className="!mt-12 text-3xl font-semibold tracking-[var(--ui-tracking-heading)] text-[#141114]">{block.text}</h2>;
        case "paragraph": return <p key={i} className="text-lg leading-8 text-[var(--ui-color-text-body)]">{articleInline(block.text)}</p>;
        case "list": return <ul key={i} className="list-disc space-y-2 pl-6 text-lg leading-8 marker:text-[var(--ui-color-brand-primary)] text-[var(--ui-color-text-body)]">{block.items.map((item,j)=><li key={j}>{articleInline(item)}</li>)}</ul>;
        case "table": return <div key={i} role="region" aria-label={sectionLabel} tabIndex={0} className="max-w-full overflow-x-auto rounded-[18px] border border-[#d7e8f7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1183D0]"><table className="w-full min-w-[35rem] border-collapse text-left text-sm leading-6"><caption className="sr-only">{sectionLabel}</caption><thead className="bg-[#f5f9fd] text-[#141114]"><tr>{block.headers.map((header,j)=><th key={j} scope="col" className="p-3 font-semibold">{articleInline(header)}</th>)}</tr></thead><tbody>{block.rows.map((row,j)=><tr key={j} className="border-t border-[#d7e8f7]">{row.map((cell,k)=><td key={k} className="align-top p-3">{articleInline(cell)}</td>)}</tr>)}</tbody></table></div>;
        case "image": return <figure key={i} className="my-8"><img src={withBasePath(block.src)} alt={block.alt} width={block.width} height={block.height} loading="lazy" decoding="async" className="h-auto w-full rounded-[18px]" /><figcaption className="mt-2 text-sm leading-6 text-[#5c5960]">{block.alt}</figcaption></figure>;
      }
    })}
  </div>;
}

export function CustomSoftwareArticle({locale, slug = SOFTWARE_ARTICLE_SLUG}: {locale: ArticleLocale; slug?: string}) {
  const article = getSoftwareArticle(slug);
  const copy = article.copy[locale];
  const en = locale === "en";
  const home = en ? "/" : "/es/";
  const contact = en ? "/contact/" : "/es/contact/";
  const projects = en ? "/projects/" : "/es/projects/";
  const path = softwareArticlePath(locale, slug);
  const articleSchema = {
    ...getArticleSchema({ title: copy.title, description: copy.description, path, image: article.image, datePublished: article.publishedAt + "T12:00:00.000Z" }),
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
              <span className="text-sm text-[#5c5960]"><time dateTime={article.publishedAt}>{copy.date}</time> · {copy.time}</span>
            </div>
            <h1 className="mt-7 max-w-[880px] text-[clamp(2rem,3.4vw,3.1rem)] font-semibold leading-[1.02] tracking-[-0.065em] text-[#141114]">{copy.title}</h1>
            <p className="mt-4 text-sm font-semibold text-[#5c5960]">{copy.byline}</p>
            <p className="mt-8 max-w-[760px] text-xl leading-8 text-[#5c5960]">{copy.intro}</p>
          </div>
          <figure className="mx-auto mt-12 max-w-[848px]">
            <img src={withBasePath(article.image)} alt={copy.coverAlt} width={article.width} height={article.height} fetchPriority="high" className="h-auto w-full rounded-[18px]" />
            <figcaption className="mt-2 text-sm leading-6 text-[#5c5960]">{article.caption[locale]}</figcaption>
          </figure>
          <div className="mx-auto mt-14 max-w-[720px] space-y-12">
            {article.bodyBlocks ? <ApprovedArticleBody blocks={article.bodyBlocks[locale]} locale={locale}/> : <>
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
            </>}
          </div>
        </article>
      </div>
      <SiteFooter/>
    </main>
  );
}
