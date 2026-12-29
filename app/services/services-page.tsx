"use client";

import Link from "@/components/locale-link";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, ClipboardList, Compass, PenTool, Rocket, Search, Users } from "lucide-react";
import { ServiceVisual, Sparkle } from "./service-visuals";
import { getServicesCopy, type Service, type ServicesCopy } from "./services-copy";
import { ServicesSchema } from "./services-schema";
import { useLanguage } from "@/lib/i18n/language-context";
import { ServicesMotion } from "./services-motion";
import "./services-motion.css";
import { BookACallLink } from "../../components/book-a-call-link";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import { Button } from "../../components/ui/button";
import { Container } from "../../components/ui/container";
import { withBasePath } from "../../lib/site";

function ServiceCard({ service, index, copy }: { service: Service; index: number; copy: ServicesCopy }) {
  return (
    <article
      id={service.id}
      data-reveal=""
      style={{ "--reveal-delay": (index % 2) * 110 + "ms" } as React.CSSProperties}
      className="svc-card flex scroll-mt-32 flex-col rounded-[24px] border border-[#e5e1e8] bg-white p-6 sm:p-8"
    >
      <ServiceVisual id={service.id} alt={copy.visualAlts[service.id]} tasks={copy.toolTasks} />
      <div className="flex items-center gap-3">
        <span className="font-playfair text-3xl italic leading-none text-[#e9608a]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span aria-hidden="true" className="h-px flex-1 bg-[#ece7ee]" />
      </div>
      <h3 className="mt-4 text-[26px] font-semibold leading-[1.1] tracking-[-0.035em] text-[#0e2951] sm:text-[28px]">
        {service.title}
      </h3>
      <p className="mt-1.5 font-playfair text-lg italic text-[#1183D0]">{service.accent}</p>
      <p className="mt-4 text-[16px] leading-[1.7] text-[#5c5961]">{service.description}</p>

      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#0e2951]">{copy.includedLabel}</p>
      <ul className="mt-3 flex flex-col gap-2.5">
        {service.included.map((item) => (
          <li key={item} className="flex gap-3 text-[15px] leading-[1.55] text-[#3c3e3f]">
            <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#1183D0]" strokeWidth={2.4} />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {service.note ? <p className="mt-4 text-sm leading-[1.6] text-[#74666c]">{service.note}</p> : null}
      {service.proof ? (
        <p className="mt-5 rounded-2xl bg-[#fff8d6] px-4 py-3 text-sm leading-[1.55] text-[#141114]">{service.proof}</p>
      ) : null}

      {service.cases?.length ? (
        <div className="mt-auto pt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0e2951]">{copy.relatedLabel}</p>
          <ul className="mt-2 flex flex-col gap-1.5">
            {service.cases.map((item) => (
              <li key={item.href}>
                <Link
                  href={withBasePath(item.href)}
                  className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-[#1183D0] underline-offset-4 hover:underline"
                >
                  {item.label}
                  <ArrowUpRight aria-hidden="true" className="svc-arrow svc-arrow-up size-4" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </article>
  );
}

export default function ServicesPage() {
  const { language } = useLanguage();
  const locale = language === "es" ? "es" : "en";
  const copy = getServicesCopy(locale);
  const { groups, faqs, proof } = copy;
  const stepIcons = [Search, ClipboardList, PenTool, Rocket];
  const audienceIcons = [Rocket, Compass, Users];
  const steps = copy.steps.map((step, i) => ({ ...step, icon: stepIcons[i] }));
  const audiences = copy.audiences.map((a, i) => ({ ...a, icon: audienceIcons[i] }));
  let counter = 0;

  return (
    <main data-services-root="" lang={locale} className="min-h-screen overflow-x-hidden bg-white text-[#3c3e3f] lg:my-2 lg:mr-2 lg:overflow-clip lg:rounded-[28px] lg:border lg:border-[#e5eef7] lg:shadow-[0_10px_34px_rgba(14,41,81,0.06)]">
      <ServicesMotion />
      <ServicesSchema locale={locale} />
      <SiteHeader active="Services" />

      <div className="bg-[#fcfafc]">
        <Container size="wide" className="px-6 pt-6">
          <nav aria-label={copy.breadcrumbLabel} className="flex flex-wrap items-center gap-3 text-sm text-[#5c5960]">
            <Link href={withBasePath("/")} className="text-[#0e2951] transition-colors hover:text-[#1183D0]">{copy.breadcrumbHome}</Link>
            <span aria-hidden="true" className="text-[#aaa5aa]">/</span>
            <span className="font-semibold text-[#141114]">{copy.breadcrumbCurrent}</span>
          </nav>
        </Container>
      </div>

      {/* Hero */}
      <section className="bg-[#fcfafc]">
        <Container as="div" size="wide" className="px-6 pb-12 pt-10 sm:pb-16 sm:pt-14">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10">
          <div className="svc-hero-in max-w-[680px]">
            <p className="inline-flex items-center gap-2 rounded-full bg-[#f8df36] px-4 py-2 text-xs font-bold lowercase tracking-[0.12em] text-[#141114]">
              {copy.eyebrow}
            </p>
            <h1 className="mt-8 font-inter text-[clamp(2.5rem,4.6vw,4rem)] font-medium leading-[0.95] tracking-[-0.075em] text-[#141114]">
              {copy.heroTitle}
              <span className="mt-1 block font-playfair font-normal italic tracking-[-0.055em] text-[#0E6FB4]">
                <span className="svc-hero-highlight">
                  <span>{copy.heroAccent}</span>
                </span>
              </span>
            </h1>
            <p className="mt-8 max-w-[760px] text-lg leading-[1.65] text-[#5c5961] sm:text-[21px]">
              {copy.heroIntro}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="sm" className="bg-[#1183D0] text-white hover:bg-[#0e2951]">
                <BookACallLink>{copy.bookCall}</BookACallLink>
              </Button>
              <Button asChild variant="editorial-outline" size="sm">
                <Link href={withBasePath("/contact/")}>{copy.getInTouch}</Link>
              </Button>
            </div>
          </div>

          {/* Collage of real project images */}
          <div aria-hidden="false" className="relative mx-auto hidden aspect-[5/4] w-full max-w-[520px] sm:block lg:max-w-none">
            <div data-parallax="0.05" className="svc-parallax svc-hero-in absolute left-0 top-[8%] w-[74%]" style={{ "--reveal-delay": "200ms" } as React.CSSProperties}>
              <div className="svc-float -rotate-[3deg] overflow-hidden rounded-[20px] border border-white bg-white shadow-[0_24px_48px_rgba(14,41,81,0.16)]">
                <img src={withBasePath("/images/services/protecta.webp")} alt={copy.collageAlts.protecta} width={1200} height={900} fetchPriority="high" decoding="async" className="aspect-[4/3] w-full object-cover" />
              </div>
            </div>
            <div data-parallax="0.11" className="svc-parallax svc-hero-in absolute bottom-0 right-0 w-[50%]" style={{ "--reveal-delay": "420ms" } as React.CSSProperties}>
              <div className="svc-float rotate-[4deg] overflow-hidden rounded-[18px] border-[5px] border-white bg-[#fde3d8] shadow-[0_20px_40px_rgba(14,41,81,0.18)]" style={{ "--float-delay": "-2.4s" } as React.CSSProperties}>
                <img src={withBasePath("/images/services/nayya-mobile.webp")} alt={copy.collageAlts.nayya} width={1121} height={1403} decoding="async" className="aspect-[4/5] w-full object-cover" />
              </div>
            </div>
            <div data-parallax="-0.06" className="svc-parallax svc-hero-in absolute right-[2%] top-0 w-[44%]" style={{ "--reveal-delay": "320ms" } as React.CSSProperties}>
              <div className="svc-float rotate-[3deg] overflow-hidden rounded-[16px] border-[5px] border-white bg-white shadow-[0_16px_32px_rgba(14,41,81,0.14)]" style={{ "--float-delay": "-4.6s" } as React.CSSProperties}>
                <img src={withBasePath("/images/services/flock.webp")} alt={copy.collageAlts.flock} width={1200} height={670} decoding="async" className="aspect-[16/10] w-full object-cover" />
              </div>
            </div>
            <Sparkle className="svc-twinkle absolute -left-2 bottom-[14%] size-7 text-[#e9608a]" />
            <span className="svc-twinkle absolute left-[6%] bottom-[6%]" style={{ "--twinkle-delay": "-1.8s", "--twinkle-duration": "4.4s" } as React.CSSProperties}>
              <Sparkle className="size-4 text-[#e9608a]/70" />
            </span>
          </div>
          </div>

        </Container>
      </section>

      <nav aria-label={copy.groupNavLabel} className="svc-groupnav sticky top-[88px] z-30 border-y border-[#141114]/10 bg-[#fcfafc] lg:top-0">
        <Container size="wide" className="flex flex-wrap gap-2.5 px-6 py-3">
            {groups.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="inline-flex items-center rounded-full border border-[#bcd2ff] bg-white px-4 py-2 text-sm text-[#0e2951] transition-colors hover:border-[#1183D0] hover:bg-[#E0EEFB] hover:text-[#0E6FB4]"
              >
                {group.eyebrow}
              </a>
            ))}
            {[{ label: copy.howIWorkNav, href: "#process" }, { label: copy.faqNav, href: "#faq" }].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex items-center rounded-full border border-transparent px-4 py-2 text-sm text-[#5c7792] underline-offset-4 transition-colors hover:text-[#0E6FB4] hover:underline"
              >
                {item.label}
              </a>
            ))}
        </Container>
      </nav>

      {/* Service groups */}
      {groups.map((group, groupIndex) => (
        <section
          key={group.id}
          id={group.id}
          aria-labelledby={`${group.id}-title`}
          className={`scroll-mt-32 lg:scroll-mt-20 ${groupIndex % 2 === 0 ? "bg-white" : "bg-[#fcfafc]"}`}
        >
          <Container as="div" size="wide" className="px-6 py-14 sm:py-20">
            <div data-reveal="">
            <p className="flex items-center gap-2 text-sm font-semibold text-[#1183D0]">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-[#1183D0]" />
              {group.eyebrow}
            </p>
            <h2 id={`${group.id}-title`} className="mt-4 text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1] tracking-[-0.05em] text-[#141114]">
              {group.title}{" "}
              <span className="font-playfair font-normal italic tracking-[-0.03em] text-[#0E6FB4]">{group.accent}</span>
            </h2>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {group.services.map((service) => {
                counter += 1;
                return <ServiceCard key={service.id} service={service} index={counter - 1} copy={copy} />;
              })}
            </div>
          </Container>
        </section>
      ))}

      {/* How I work */}
      <section id="process" aria-labelledby="process-title" className="scroll-mt-32 bg-white lg:scroll-mt-20">
        <Container as="div" size="wide" className="px-6 py-14 sm:py-20">
          <p className="flex items-center gap-2 text-sm font-semibold text-[#1183D0]">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-[#1183D0]" />
            {copy.processEyebrow}
          </p>
          <h2 id="process-title" className="mt-4 text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1] tracking-[-0.05em] text-[#141114]">
            {copy.processTitle}{" "}
            <span className="relative inline-block">
              <span aria-hidden="true" className="absolute inset-x-[-4px] bottom-[0.08em] h-[0.32em] -rotate-[0.6deg] bg-[#f8df36]" />
              <span className="relative font-playfair font-normal italic tracking-[-0.03em] text-[#0e2951]">{copy.processAccent}</span>
            </span>
          </h2>
          <ol className="svc-steps relative mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
            <span aria-hidden="true" className="svc-steps-line-h" />
            <span aria-hidden="true" className="svc-steps-line-v" />
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <li key={step.title} data-reveal="" style={{ "--reveal-delay": i * 120 + "ms" } as React.CSSProperties} className="svc-step relative flex gap-5 md:flex-col md:gap-0">
                  <div className="svc-step-icon relative z-10 flex size-14 shrink-0 items-center justify-center rounded-2xl border border-[#d7e8f7] bg-[#f3f9ff] text-[#1183D0] shadow-[0_8px_20px_rgba(17,131,208,0.10)]">
                    <Icon aria-hidden="true" className="size-6" strokeWidth={1.7} />
                    <span className="svc-step-badge absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-[#0e2951] text-[11px] font-semibold text-white">
                      {i + 1}
                    </span>
                  </div>
                  <div className="md:mt-6">
                    <h3 className="text-xl font-semibold tracking-[-0.03em] text-[#0e2951]">{step.title}</h3>
                    <p className="mt-2 text-[15px] leading-[1.65] text-[#5c5961]">{step.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* Who it's for */}
      <section id="who" aria-labelledby="who-title" className="scroll-mt-20 bg-[#fcfafc]">
        <Container as="div" size="wide" className="px-6 py-14 sm:py-20">
          <p className="flex items-center gap-2 text-sm font-semibold text-[#1183D0]">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-[#1183D0]" />
            {copy.whoEyebrow}
          </p>
          <h2 id="who-title" className="mt-4 text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1] tracking-[-0.05em] text-[#141114]">
            {copy.whoTitle}{" "}
            <span className="font-playfair font-normal italic tracking-[-0.03em] text-[#0E6FB4]">{copy.whoAccent}</span>
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {audiences.map((a) => {
              const Icon = a.icon;
              return (
                <article key={a.title} data-reveal="" className="svc-card flex flex-col rounded-[24px] border border-[#e5e1e8] bg-white p-6 sm:p-7">
                  <span className="grid size-12 place-items-center rounded-2xl bg-[#fdeaf0] text-[#e9608a]">
                    <Icon aria-hidden="true" className="size-6" strokeWidth={1.7} />
                  </span>
                  <h3 className="mt-5 text-[22px] font-semibold tracking-[-0.03em] text-[#0e2951]">{a.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.65] text-[#5c5961]">{a.text}</p>
                  <ul className="mt-5 flex flex-col gap-2 border-t border-[#ece7ee] pt-4">
                    {a.services.map((s) => (
                      <li key={s.href}>
                        <a href={s.href} className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-[#1183D0] underline-offset-4 hover:underline">
                          {s.label}
                          <ArrowRight aria-hidden="true" className="svc-arrow svc-arrow-right size-4" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Proof */}
      <section aria-labelledby="services-proof-title" className="bg-[#0e2951] text-white">
        <Container as="div" size="wide" className="px-6 py-14 sm:py-20">
          <p className="flex items-center gap-2 text-sm font-semibold text-[#f8df36]">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-[#f8df36]" />
            {copy.proofEyebrow}
          </p>
          <h2 id="services-proof-title" className="mt-4 text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1] tracking-[-0.05em]">
            {copy.proofTitle}{" "}
            <span className="font-playfair font-normal italic tracking-[-0.03em] text-[#f8df36]">{copy.proofAccent}</span>
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {proof.map((item) => (
              <Link
                key={item.label}
                data-reveal=""
                href={withBasePath(item.href)}
                className="group flex min-h-[170px] flex-col justify-between rounded-[20px] border border-white/15 bg-white/[0.06] p-6 transition-colors hover:bg-white/[0.12]"
              >
                <strong data-count={item.value} className="text-[clamp(2.5rem,4vw,3.5rem)] font-semibold leading-none tracking-[-0.05em] text-white tabular-nums">
                  <span data-count-value="">{item.value}</span>
                </strong>
                <span className="mt-6 flex items-end justify-between gap-3 text-[15px] leading-[1.45] text-white/85">
                  {item.label}
                  <ArrowRight aria-hidden="true" className="svc-arrow svc-arrow-right size-4 shrink-0" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* About these services: short, quotable summary for visitors and AI answer engines */}
      <section id="about-services" aria-labelledby="about-services-title" className="scroll-mt-20 bg-white">
        <Container as="div" size="wide" className="px-6 py-14 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16">
            <div data-reveal="">
              <p className="flex items-center gap-2 text-sm font-semibold text-[#1183D0]">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-[#1183D0]" />
                {copy.aboutEyebrow}
              </p>
              <h2 id="about-services-title" className="mt-4 text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1] tracking-[-0.05em] text-[#141114]">
                {copy.aboutTitle}{" "}
                <span className="font-playfair font-normal italic tracking-[-0.03em] text-[#0E6FB4]">{copy.aboutAccent}</span>
              </h2>
              {copy.aboutParagraphs.map((paragraph) => (
                <p key={paragraph} className="mt-6 max-w-[720px] text-[17px] leading-[1.7] text-[#3c3e3f]">
                  {paragraph}
                </p>
              ))}
            </div>
            <dl data-reveal="" style={{ "--reveal-delay": "110ms" } as React.CSSProperties} className="grid content-start gap-4 rounded-[24px] border border-[#e5e1e8] bg-[#fcfafc] p-6 sm:p-7">
              {copy.aboutFacts.map((fact) => (
                <div key={fact.label} className="border-b border-[#ece7ee] pb-4 last:border-b-0 last:pb-0">
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0e2951]">{fact.label}</dt>
                  <dd className="mt-1.5 text-[15px] leading-[1.55] text-[#3c3e3f]">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section id="faq" aria-labelledby="faq-title" className="scroll-mt-32 bg-[#fcfafc] lg:scroll-mt-20">
        <Container as="div" size="wide" className="px-6 py-14 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div>
              <p className="flex items-center gap-2 text-sm font-semibold text-[#1183D0]">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-[#1183D0]" />
                {copy.faqEyebrow}
              </p>
              <h2 id="faq-title" className="mt-4 text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1] tracking-[-0.05em] text-[#141114]">
                {copy.faqTitle}{" "}
                <span className="font-playfair font-normal italic tracking-[-0.03em] text-[#0E6FB4]">{copy.faqAccent}</span>
              </h2>
              <p className="mt-6 max-w-md text-[16px] leading-[1.7] text-[#5c5961]">
                {copy.faqIntro}
              </p>
              <Link href={withBasePath("/contact/")} className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-medium text-[#1183D0] underline-offset-4 hover:underline">
                {copy.getInTouch}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <div className="flex flex-col gap-3">
              {faqs.map((item) => (
                <details key={item.q} className="svc-faq group rounded-[20px] border border-[#e5e1e8] bg-white px-5 py-4 open:shadow-[0_10px_24px_rgba(14,41,81,0.06)] sm:px-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold tracking-[-0.02em] text-[#0e2951] [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#E0EEFB] text-[#1183D0] transition-transform group-open:rotate-180">
                      <ChevronDown aria-hidden="true" className="size-4" />
                    </span>
                  </summary>
                  <div className="svc-faq-panel">
                    <div>
                      <p className="mt-3 pr-10 text-[15px] leading-[1.7] text-[#5c5961]">{item.a}</p>
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-white px-6 pb-12 pt-12 text-center md:px-10 md:pb-16 md:pt-16 lg:px-20">
        <div
          className="mx-auto flex max-w-[1280px] flex-col items-center rounded-[var(--ui-radius-panel)] px-6 py-12 text-white shadow-[var(--ui-shadow-elevated)] sm:px-12 md:py-14"
          style={{ background: "var(--ui-surface-contact-cta)" }}
        >
          <h2 className="max-w-3xl text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.02] tracking-[-0.05em]">
            {copy.ctaTitle}{" "}
            <span className="font-playfair font-normal italic">{copy.ctaAccent}</span>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-[1.65] text-white/85 sm:text-lg">
            {copy.ctaText}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="sm" className="border-transparent bg-[#f8df36] text-[#141114] hover:bg-[#f0d42e] focus-visible:ring-offset-2">
              <BookACallLink>{copy.bookCall}</BookACallLink>
            </Button>
            <Button asChild variant="editorial-outline" size="sm" className="border-white/50 bg-white text-[var(--ui-color-text-editorial)] hover:bg-white">
              <Link href={withBasePath("/contact/")}>{copy.getInTouch}</Link>
            </Button>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
