import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { withBasePath } from "@/lib/site";
import type { BlogPostSummary } from "@/lib/blog-posts";

/** Related posts as cards, matching the blog index card style. */
export function RelatedArticleCards({ posts }: { posts: BlogPostSummary[] }) {
  if (posts.length === 0) return null;
  return (
    <section className="mx-auto mt-20 max-w-[1100px] border-t border-[#e5eef7] pt-12" aria-labelledby="related-articles-heading">
      <h2 id="related-articles-heading" className="text-3xl font-semibold tracking-[var(--ui-tracking-heading)] text-[#141114]">Related articles</h2>
      <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <li key={post.slug} className="group relative flex flex-col overflow-hidden rounded-[18px] border border-[#d7e8f7] bg-white transition-shadow hover:shadow-[0_10px_34px_rgba(14,41,81,0.08)] focus-within:ring-2 focus-within:ring-[#1183D0] focus-within:ring-offset-2">
            <div className="relative aspect-[16/9] overflow-hidden bg-[#e8eef5]">
              {post.cover ? (
                <img src={withBasePath(post.cover.src)} alt="" width={640} height={360} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              ) : null}
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="text-xs text-[#5c5960]">{post.date} · {post.type} · {post.time} read</p>
              <h3 className="mt-4 text-xl font-semibold leading-[1.05] tracking-[-0.03em] text-[#0e2951]">
                <Link href={withBasePath(`/blog/${post.slug}`)} className="after:absolute after:inset-0 after:content-[''] hover:text-[#0E6FB4] focus:outline-none">{post.title}</Link>
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#4a6178]">{post.description}</p>
              <span aria-hidden="true" className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-[#0e2951] group-hover:text-[#0E6FB4]">Read article <ArrowRight className="size-4" /></span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
