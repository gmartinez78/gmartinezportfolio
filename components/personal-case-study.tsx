import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { personalCases, type PersonalCase } from "@/lib/personal-cases";
import { withBasePath } from "@/lib/site";

const media = (asset: string, ext: string) => withBasePath(`/projects/personal/${asset}.${ext}`);
const href = (study: PersonalCase) => `/projects/${study.slug}/`;

export function PersonalCaseCards({ except }: { except?: string }) {
  const cases = Object.values(personalCases).filter((study) => study.slug !== except);
  return (
    <section className="mx-auto w-full max-w-[1200px] px-6 py-12 md:px-10 lg:px-20" aria-labelledby="personal-projects">
      <h2 id="personal-projects" className="text-2xl font-semibold tracking-tight">Personal projects</h2>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {cases.map((study) => (
          <Link key={study.slug} href={href(study)} className="group rounded-3xl border border-[#141114]/10 bg-white p-3 transition-colors hover:border-[#5369a3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
            <img className="aspect-video w-full rounded-2xl object-cover" src={media(study.asset + "-social", "jpg")} alt="" width="1200" height="630" loading="lazy" decoding="async" />
            <div className="px-3 py-4">
              <p className="text-sm text-[#545058]">{study.label} · {study.stat}</p>
              <h3 className="mt-1 text-xl font-semibold">{study.title}</h3>
              <span className="mt-3 block text-sm font-medium underline underline-offset-4">View case study <span aria-hidden="true">→</span></span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function PersonalCaseStudy({ study }: { study: PersonalCase }) {
  return (
    <>
      <SiteHeader active="Projects" />
      <main className="text-[#141114]">
        <article>
          <header className="mx-auto max-w-[1200px] px-6 pb-10 pt-8 md:px-10 md:pb-16 md:pt-12 lg:px-20">
            <nav aria-label="Breadcrumb" className="mb-9 text-sm text-[#545058]">
              <Link href="/projects/" className="underline underline-offset-4">Work</Link><span aria-hidden="true"> / </span>{study.label}
            </nav>
            <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[.16em] text-[#545058]">Independent project</p>
                <h1 className="text-[clamp(2.35rem,5.5vw,4.2rem)] font-semibold leading-[1.05] tracking-tight">{study.title}</h1>
                <p className="mt-5 text-lg leading-relaxed text-[#545058]">{study.summary}</p>
                <p className="mt-6 font-semibold">{study.stat}<span className="ml-2 font-normal text-[#545058]">{study.statLabel}</span></p>
                <a className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#141114] px-5 py-2 text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4" href={study.project}>{study.cta}<span aria-hidden="true">↗</span></a>
              </div>
              <video className="aspect-[5/4] w-full overflow-hidden rounded-3xl border border-[#141114]/10 bg-[#f7f2ef]" controls muted playsInline loop preload="none" width="800" height="640" poster={media(study.asset, "jpg")} aria-label={study.mediaLabel}>
                <source src={media(study.asset, "mp4")} type="video/mp4" />
                <img src={media(study.asset, "jpg")} alt={study.mediaLabel} width="800" height="640" />
              </video>
            </div>
          </header>
          <div className="border-y border-[#141114]/10 bg-[#fbf8f6]">
            <div className="mx-auto max-w-[750px] px-6 py-10 md:px-10 md:py-14">
              <p className="mb-9 text-sm font-medium text-[#545058]">{study.role}</p>
              {study.sections.map((section) => (
                <section key={section.title} className="mb-9 last:mb-0">
                  <h2 className="text-2xl font-semibold tracking-tight">{section.title}</h2>
                  <p className="mt-3 text-base leading-[1.75] text-[#47424a]">{section.body}</p>
                </section>
              ))}
            </div>
          </div>
        </article>
        <PersonalCaseCards except={study.slug} />
      </main>
      <SiteFooter />
    </>
  );
}
