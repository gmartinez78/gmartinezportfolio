"use client";

import { PersonalCaseMedia } from "@/components/personal-case-media";
import Link from "@/components/locale-link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getPersonalCase, getPersonalCases, type PersonalCase } from "@/lib/personal-cases";
import { useLanguage } from "@/lib/i18n/language-context";
import { withBasePath } from "@/lib/site";

const media = (asset: string, ext: string) => withBasePath(`/projects/personal/${asset}.${ext}`);
const href = (study: PersonalCase) => `/projects/${study.slug}/`;

export function PersonalCaseCards({ except }: { except?: string }) {
  const { language } = useLanguage();
  const es = language === "es";
  const cases = Object.values(getPersonalCases(language)).filter((study) => study.slug !== except);
  return (
    <section className="mx-auto w-full max-w-[1200px] px-6 py-12 md:px-10 lg:px-20" aria-labelledby="personal-projects">
      <h2 id="personal-projects" className="text-2xl font-semibold tracking-tight">{es ? "Proyectos personales" : "Personal projects"}</h2>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {cases.map((study) => (
          <Link key={study.slug} href={href(study)} className="group rounded-3xl border border-[#141114]/10 bg-white p-3 transition-colors hover:border-[#5369a3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
            <img className="aspect-[40/21] w-full rounded-2xl object-contain" src={media(study.asset + "-social", "jpg")} alt="" width="1200" height="630" loading="lazy" decoding="async" />
            <div className="px-3 py-4">
              <p className="text-sm text-[#545058]">{study.label} · {study.stat}</p>
              <h3 className="mt-1 text-xl font-semibold">{study.title}</h3>
              <span className="mt-3 block text-sm font-medium underline underline-offset-4">{es ? "Ver caso de estudio" : "View case study"} <span aria-hidden="true">→</span></span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function PersonalCaseStudy({ study: original }: { study: PersonalCase }) {
  const { language } = useLanguage();
  const es = language === "es";
  const study = getPersonalCase(original, language);
  return (
    <>
      <SiteHeader active="Projects" />
      <main className="text-[#141114]">
        <article>
          <header className="mx-auto max-w-[1200px] px-6 pb-10 pt-8 md:px-10 md:pb-16 md:pt-12 lg:px-20">
            <nav aria-label={es ? "Ruta de navegación" : "Breadcrumb"} className="mx-auto mb-9 max-w-[920px] text-sm text-[#545058]">
              <Link href="/projects/" className="underline underline-offset-4">{es ? "Proyectos" : "Work"}</Link><span aria-hidden="true"> / </span>{study.label}
            </nav>
            <div className="mx-auto max-w-[920px]">
              <div className="max-w-[750px]">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[.16em] text-[#545058]">{es ? "Proyecto independiente" : "Independent project"}</p>
                <h1 className="text-[clamp(2.35rem,5.5vw,4.2rem)] font-semibold leading-[1.05] tracking-tight">{study.title}</h1>
                <p className="mt-5 text-lg leading-relaxed text-[#545058]">{study.summary}</p>
                <p className="mt-6 font-semibold">{study.stat}<span className="ml-2 font-normal text-[#545058]">{study.statLabel}</span></p>
                {study.slug !== "personal-portfolio" && (
                  <a className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#141114] px-5 py-2 text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4" href={study.project}>{study.cta}<span aria-hidden="true">↗</span></a>
                )}
              </div>
              {study.slug !== "personal-portfolio" && (
                <PersonalCaseMedia
                  animated={"animated" in study && study.animated ? media(study.asset, "gif") : undefined}
                  still={media(study.asset, "jpg")}
                  alt={study.mediaLabel}
                  width={study.mediaWidth}
                  height={study.mediaHeight}
                />
              )}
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
              {study.slug === "venezuelan-coloring-books" && (
                <section className="mb-9 last:mb-0">
                  <h2 className="text-2xl font-semibold tracking-tight">{es ? "Por dentro: Viaja a Caracas" : "Inside Viaja a Caracas"}</h2>
                  <p className="mt-3 text-base leading-[1.75] text-[#47424a]">{es ? "Hojea algunas de las ilustraciones del libro de Caracas." : "Flip through a few of the line drawings from the Caracas book."}</p>
                  <PersonalCaseMedia
                    animated={withBasePath("/blog/for-anyone-who-lives-away.gif")}
                    still={withBasePath("/blog/for-anyone-who-lives-away.jpg")}
                    alt={es ? "Páginas para colorear de Viaja a Caracas con el teleférico, una plaza, iglesias y calles" : "Pages turn through the cable car, a plaza, churches and streets in the Viaja a Caracas coloring book"}
                    width={1280}
                    height={720}
                    lazy
                  />
                </section>
              )}
            </div>
          </div>
        </article>
        <PersonalCaseCards except={study.slug} />
      </main>
      <SiteFooter />
    </>
  );
}
