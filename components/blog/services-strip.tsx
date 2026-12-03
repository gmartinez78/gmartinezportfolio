import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { withBasePath } from "@/lib/site";

/** Slim "work with me" strip for the blog index. Services match the contact form interests. */
export function ServicesStrip() {
  return (
    <aside data-ga-location="work_with_me_strip" aria-labelledby="services-strip-heading" className="mt-8 flex flex-col gap-5 rounded-[18px] border border-[#d7e8f7] bg-white px-6 py-5 md:flex-row md:items-center md:justify-between md:px-8">
      <div className="max-w-[760px]">
        <h2 id="services-strip-heading" className="text-base font-semibold text-[#0e2951]">Work with me</h2>
        <p className="mt-1 text-sm leading-6 text-[#4a6178]">
          I&apos;m a Senior AI Product Designer focused on enterprise UX and accessibility, available for freelance projects: AI product design, websites and redesigns, brand and identity, and accessibility support.
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-4">
        <Link href={withBasePath("/projects/")} className="text-sm font-semibold text-[#0e2951] underline decoration-[#1183D0]/40 underline-offset-4 hover:text-[#0E6FB4]">See case studies</Link>
        <Link href={withBasePath("/contact/")} className="inline-flex items-center gap-2 rounded-full bg-[#0e2951] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0E6FB4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1183D0]">Get in touch <ArrowRight className="size-4" aria-hidden="true" /></Link>
      </div>
    </aside>
  );
}
