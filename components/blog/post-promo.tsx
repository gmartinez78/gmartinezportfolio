import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { withBasePath } from "@/lib/site";
import type { RelatedProject } from "@/lib/blog-promo";

/** End-of-article card linking to a case study on the same topic. */
export function RelatedProjectCard({ project }: { project: RelatedProject }) {
  return (
    <section data-ga-location="related_project_card" aria-labelledby="related-project-heading" className="border-t border-[#e5eef7] pt-12">
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#0E6FB4]">Related project</p>
      <h2 id="related-project-heading" className="mt-3 text-3xl font-semibold tracking-[var(--ui-tracking-heading)] text-[#141114]">If this topic interests you, see how I worked on it</h2>
      <div className="group relative mt-6 overflow-hidden rounded-[18px] border border-[#d7e8f7] bg-white transition-shadow hover:shadow-[0_10px_34px_rgba(14,41,81,0.08)] focus-within:ring-2 focus-within:ring-[#1183D0] focus-within:ring-offset-2 sm:grid sm:grid-cols-[minmax(0,240px)_1fr]">
        {project.image ? (
          <div className="aspect-[16/10] overflow-hidden bg-[#e8eef5] sm:aspect-auto sm:h-full">
            <img src={withBasePath(project.image.src)} alt={project.image.alt} width={project.image.width} height={project.image.height} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
          </div>
        ) : null}
        <div className="flex flex-col p-5 sm:p-6">
          <p className="text-xs text-[#5c5960]">Case study · {project.topic}</p>
          <h3 className="mt-2 text-xl font-semibold leading-[1.1] tracking-[-0.03em] text-[#0e2951]">
            <Link href={withBasePath(project.href)} className="after:absolute after:inset-0 after:content-[''] hover:text-[#0E6FB4] focus:outline-none">{project.title}</Link>
          </h3>
          <p className="mt-3 text-sm leading-6 text-[#4a6178]">{project.summary}</p>
          <span aria-hidden="true" className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-[#0e2951] group-hover:text-[#0E6FB4]">View the case study <ArrowRight className="size-4" /></span>
        </div>
      </div>
    </section>
  );
}

/** Soft one-line invitation placed mid-article. */
export function InlineContactLine({ href }: { href: string }) {
  return (
    <aside data-ga-location="inline_contact_line" aria-label="Work with me" className="border-l-2 border-[#d7e8f7] pl-5 text-base leading-7 text-[#5c5960]">
      Working on something similar?{" "}
      <Link href={withBasePath(href)} className="font-semibold text-[#0e2951] underline decoration-[#1183D0]/40 underline-offset-4 transition-colors hover:text-[#0E6FB4]">Tell me what you&apos;re building</Link>.
    </aside>
  );
}

/** Closing box inviting the reader to talk about the article's topic. */
export function TalkAboutThisBox({ href }: { href: string }) {
  return (
    <section data-ga-location="talk_about_this_box" aria-labelledby="talk-about-this-heading" className="rounded-[18px] border border-[#d7e8f7] bg-[#f5f9fd] p-6 sm:p-8">
      <h2 id="talk-about-this-heading" className="text-2xl font-semibold tracking-[var(--ui-tracking-heading)] text-[#141114]">Want to talk about this?</h2>
      <p className="mt-3 text-base leading-7 text-[var(--ui-color-text-body)]">If you like what I write about this, let&apos;s talk. I&apos;m a Senior AI Product Designer working on enterprise UX and accessibility, and I&apos;m available for freelance projects.</p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Link href={withBasePath(href)} className="inline-flex items-center gap-2 rounded-[var(--ui-radius-pill)] bg-[#0e2951] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0E6FB4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1183D0]">Get in touch <ArrowRight className="size-4" aria-hidden="true" /></Link>
        <Link href={withBasePath("/projects/")} className="text-sm font-semibold text-[#0e2951] underline decoration-[#1183D0]/40 underline-offset-4 hover:text-[#0E6FB4]">See my product design projects</Link>
      </div>
    </section>
  );
}
