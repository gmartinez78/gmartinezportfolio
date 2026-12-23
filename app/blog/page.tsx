import { Fragment } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { withBasePath } from "@/lib/site";
import { BLOG_POSTS_BY_RECENCY } from "@/lib/blog-posts";
import { DREAM_ARTICLE_SLUG } from "@/lib/dream-article";
import { DreamCover } from "@/components/blog/dream-cover";
import { allSoftwareArticleSummaries } from "@/lib/software-articles";
import { ServicesStrip } from "@/components/blog/services-strip";

// Editorial placement: preserve the latest editorial post and group evergreen service articles after it.
// Their date and Article/RSS publication metadata remain the actual release date.
const featured = BLOG_POSTS_BY_RECENCY.find((post) => post.published)!;
const posts = [...BLOG_POSTS_BY_RECENCY.filter((post) => post.slug !== featured.slug), ...allSoftwareArticleSummaries];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-[#fbf9fa] text-[#141114] lg:my-2 lg:mr-2 lg:overflow-clip lg:rounded-[28px] lg:border lg:border-[#e5eef7] lg:shadow-[0_10px_34px_rgba(14,41,81,0.06)]">
      <SiteHeader variant="transparent" />
      <div className="mx-auto max-w-[1280px] px-6 pt-6 pb-10">
        <div className="flex items-center gap-3 text-sm text-[#6b7280]"><Link href={withBasePath("/")} className="hover:text-[#1183D0]">Home</Link><span>/</span><span className="text-[#141114]">Blog</span></div>
        <div className="mt-12 max-w-[720px]"><span className="inline-flex rounded-full bg-[#f8df36] px-4 py-2 text-xs font-bold lowercase tracking-[0.12em] text-[#141114]">blog</span><h1 className="mt-6 text-[clamp(2rem,4vw,3.9rem)] font-semibold leading-[0.95] tracking-[-0.055em]">Practical guidance for<br /><span className="font-playfair font-normal italic text-[#1183D0]">the AI era.</span></h1><p className="mt-7 max-w-[700px] text-lg leading-8 text-[#5c5960]">Strategies, guides, and checklists for product teams navigating AI, accessibility, research, and design systems.</p></div>
        <section className="mt-16 overflow-hidden rounded-[18px] border border-[#d7e8f7] bg-white md:grid md:grid-cols-2">
          <div className="relative min-h-[280px] bg-[#0e2951] md:min-h-[390px]">{featured.slug === DREAM_ARTICLE_SLUG ? <DreamCover href={withBasePath(`/blog/${featured.slug}`)} /> : featured.cover ? <Link href={withBasePath(`/blog/${featured.slug}`)} aria-label={`Read ${featured.title}`} className="absolute inset-0 block"><img src={withBasePath(featured.cover.src)} alt={featured.cover.alt} className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]" /></Link> : null}</div>
          <div className="flex flex-col justify-between p-7 md:p-10"><div><span className="inline-flex rounded-full bg-[#1183D0] px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-white">Featured · {featured.type}</span><p className="mt-6 text-xs text-[#6b7280]">{featured.date} · {featured.time} read</p><h2 className="mt-3 text-3xl font-semibold leading-[0.98] tracking-[-0.045em] text-[#0e2951] md:text-4xl"><Link href={withBasePath(`/blog/${featured.slug}`)} className="hover:text-[#1183D0]">{featured.title}</Link></h2><p className="mt-5 text-sm leading-6 text-[#5c7792]">{featured.description}</p></div><Link href={withBasePath(`/blog/${featured.slug}`)} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#0e2951] hover:text-[#1183D0]">Read article <ArrowRight className="size-4" /></Link></div>
        </section>
        <ServicesStrip />
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{posts.filter((post) => post.published).map((post) => <Fragment key={post.slug}>{post.slug === allSoftwareArticleSummaries[0].slug && <h2 className="mt-8 text-2xl font-semibold tracking-[-0.03em] text-[#0e2951] md:col-span-2 lg:col-span-3">Software development guides</h2>}{post.published ? <article key={post.slug} className="group overflow-hidden rounded-[18px] border border-[#d7e8f7] bg-white transition-shadow hover:shadow-[0_10px_34px_rgba(14,41,81,0.08)]"><Link href={withBasePath(`/blog/${post.slug}`)} className="block"><div className="relative h-44 overflow-hidden bg-[#0e2951]">{post.cover ? <img src={withBasePath(post.cover.src)} alt={post.cover.alt} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" /> : null}</div></Link><div className="flex min-h-[245px] flex-col p-5"><p className="text-xs text-[#6b7280]">{post.date} · {post.type} · {post.time} read</p><h2 className="mt-4 text-xl font-semibold leading-[1.05] tracking-[-0.03em] text-[#0e2951]"><Link href={withBasePath(`/blog/${post.slug}`)} className="hover:text-[#1183D0]">{post.title}</Link></h2><p className="mt-3 text-sm leading-6 text-[#5c7792]">{post.description}</p><Link href={withBasePath(`/blog/${post.slug}`)} className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-[#0e2951] hover:text-[#1183D0]">Read article <ArrowRight className="size-4" /></Link></div></article> : <article key={post.slug} className="overflow-hidden rounded-[18px] border border-[#d7d2d3] bg-[#f1f2f3]"><div className="relative flex h-44 items-center justify-center bg-[#aeb8c4]"><span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#dbe2ea]">Image coming soon</span><span className="absolute left-4 top-4 rounded-full bg-[#cbd5e1] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#64748b]">Coming soon</span></div><div className="flex min-h-[245px] flex-col p-5"><p className="text-xs text-[#6b7280]">October 28, 2026 · {post.type}</p><h2 className="mt-4 text-xl font-semibold leading-[1.05] tracking-[-0.03em] text-[#4b5563]">{post.title}</h2><p className="mt-3 text-sm leading-6 text-[#6b7280]">{post.description}</p><span className="mt-auto pt-5 text-sm font-semibold text-[#6b7280]">Publishing soon <ArrowRight className="ml-1 inline size-4" /></span></div></article>}</Fragment>)}</div>
      </div>
      <SiteFooter />
    </main>
  );
}
