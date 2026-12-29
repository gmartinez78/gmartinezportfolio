"use client";

import Link from "@/components/locale-link";
import { isExternalHref, normalizeNavigableHref, withBasePath } from "../lib/site";
import { usePublicSiteContent } from "../lib/cms/public";
import { useTranslate } from "../lib/i18n/use-translate";
import { BookACallLink } from "./book-a-call-link";
import { LogoMark } from "./site-header";
import { CookieSettingsButton, consentCopy } from "./consent-banner";
import { useLanguage } from "../lib/i18n/language-context";
import { withServicesLink } from "../lib/nav-services";

export function SiteFooter() {
  const { siteContent } = usePublicSiteContent();
  const translate = useTranslate();
  const { language } = useLanguage();
  const footerLinks = [{ label: translate("footer.home"), href: "/" }, ...withServicesLink(siteContent.nav.links, language)];
  const footerSocial = siteContent.footer.social_links;

  return (
    <footer className="bg-[#efefef] text-[#141114]">
      <div className="border-t border-[#141114]/10" />
      <div className="max-w-[1200px] mx-auto px-6 py-12 md:px-10 lg:px-20 grid gap-10 md:grid-cols-2 xl:grid-cols-4">
        <div className="flex flex-col gap-3">
          <Link href={withBasePath("/")} className="flex items-center gap-3">
            <LogoMark className="h-12 w-auto" />
            <span className="text-[18px] font-semibold leading-tight text-[#141114]">
              {siteContent.nav.logo_text}
            </span>
          </Link>
          <p className="max-w-[280px] text-[14px] leading-[1.6] text-[#5e5156]">
            {siteContent.footer.tagline}
          </p>
        </div>

        <div className="flex flex-col gap-3.5">
          <span className="text-[14px] font-semibold text-[#141114]">
            {translate("footer.siteMap")}
          </span>
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              href={withBasePath(link.href)}
              className="text-[14px] text-[#5e5156] transition-colors hover:text-[#e9608a]"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-3.5">
          <span className="text-[14px] font-semibold text-[#141114]">
            {translate("footer.connect")}
          </span>
          {footerSocial.map((link) => (
            <a
              key={link.label}
              href={normalizeNavigableHref(link.href)}
              target={isExternalHref(link.href) ? "_blank" : undefined}
              rel={isExternalHref(link.href) ? "noreferrer" : undefined}
              className="text-[14px] text-[#5e5156] transition-colors hover:text-[#e9608a]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-3.5">
          <span className="text-[14px] font-semibold text-[#141114]">
            {siteContent.footer.cta_headline}
          </span>
          <p className="text-[14px] leading-[1.6] text-[#5e5156]">
            {siteContent.footer.cta_body}
          </p>
          <Link
            href={withBasePath(siteContent.footer.cta_href)}
            className="text-[14px] font-medium text-[#e9608a] transition-colors hover:text-[#c94c75]"
          >
            {siteContent.footer.cta_label}
          </Link>
          <BookACallLink className="text-[14px] font-medium text-[#e9608a] transition-colors hover:text-[#c94c75] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e9608a] focus-visible:ring-offset-2">
            {translate("booking.cta")} →
          </BookACallLink>
        </div>
      </div>

      <div className="border-t border-[#141114]/10" />

      <div className="max-w-[1200px] mx-auto px-6 py-5 md:px-10 lg:px-20 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#74666c]">
          <span>{siteContent.footer.copyright}</span>
          <Link href={withBasePath("/privacy/")} className="underline-offset-4 transition-colors hover:text-[#e9608a] hover:underline">
            {consentCopy[language]?.privacy ?? consentCopy.en.privacy}
          </Link>
          <CookieSettingsButton className="underline-offset-4 transition-colors hover:text-[#e9608a] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e9608a] focus-visible:ring-offset-2" />
        </div>
        <div className="flex items-center gap-4 text-[#141114]">
          <a
            href={normalizeNavigableHref(footerSocial[0]?.href ?? "#")}
            target={isExternalHref(footerSocial[0]?.href ?? "#") ? "_blank" : undefined}
            rel={isExternalHref(footerSocial[0]?.href ?? "#") ? "noreferrer" : undefined}
            aria-label="LinkedIn"
            className="transition-opacity hover:opacity-70"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a
            href={normalizeNavigableHref(footerSocial[1]?.href ?? "#")}
            target={isExternalHref(footerSocial[1]?.href ?? "#") ? "_blank" : undefined}
            rel={isExternalHref(footerSocial[1]?.href ?? "#") ? "noreferrer" : undefined}
            aria-label="Behance"
            className="transition-opacity hover:opacity-70"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029H23.7zM15.971 13c-.17-1.883 1.269-2.354 2.758-2.354 1.486 0 2.93.771 2.789 2.354h-5.547zM8 11.979c.774.06 1.907-.044 2.86-.854.874-.739.938-1.804.938-1.867 0-2.63-2.154-3.258-3.76-3.258H1v14h7.648c2.041 0 4.126-1.169 4.126-4.035 0-2.521-2.246-3.871-4.774-3.986zM3.596 8.549h3.481c.743 0 2.08.186 2.08 1.508 0 1.326-1.053 1.508-2.082 1.508H3.596V8.549zm3.481 6.902H3.596v-3.014h3.481c.785 0 2.352.1 2.352 1.492 0 1.391-1.567 1.522-2.352 1.522z"/>
            </svg>
          </a>
          <a
            href={normalizeNavigableHref(footerSocial[2]?.href ?? "#")}
            target={isExternalHref(footerSocial[2]?.href ?? "#") ? "_blank" : undefined}
            rel={isExternalHref(footerSocial[2]?.href ?? "#") ? "noreferrer" : undefined}
            aria-label="Upwork"
            className="transition-opacity hover:opacity-70"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
