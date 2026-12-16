"use client";

import { spanishEnabled, spanishReview } from "@/lib/i18n/spanish-routes";
import { useEffect, useMemo, useState } from "react";
import { fallbackCaseStudies, getFallbackCaseStudies, getFallbackSiteContent } from "@/lib/cms/fallback";
import { buildLockedNayyaPlaceholder, LOCKED_NAYYA_PLACEHOLDER_SLUG } from "@/lib/cms/locked-placeholder";
import type { CaseStudyRecord, SiteContent } from "@/lib/cms/types";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser";
import { normalizeNavigableHref, withBasePath } from "@/lib/site";
import { useLanguage, type Language } from "@/lib/i18n/language-context";

const trustedLogoMap: Record<string, string> = {
  IBX: withBasePath("/images/SNUZw.png"),
  Skill: withBasePath("/images/IbuV3.png"),
  Hakuna: withBasePath("/images/hakuna.avif"),
  Elevation: withBasePath("/images/elevation-mark.png"),
  Nayya: withBasePath("/images/bBw3A.png"),
  Paychex: withBasePath("/images/c54fy.png"),
  "Paramount+": withBasePath("/images/paramount-plus.svg"),
  Zapiano: withBasePath("/images/zapiano-logo.svg"),
  "Habitat for Humanity": withBasePath("/images/habitat-for-humanity.svg"),
  Indeed: withBasePath("/images/indeed-logo.svg"),
  Flock: withBasePath("/images/flock-logo.png"),
};

const certificationLogoMap: Record<string, string> = {
  "Upwork Certification": withBasePath("/images/iNSrn.png"),
  "NN/g UX Certification": withBasePath("/images/OiSjn.png"),
  "NN/Group UX Certification, Interaction Design": withBasePath("/images/OiSjn.png"),
  "Upwork Skill Certification, User Interface Design": withBasePath("/images/iNSrn.png"),
};

const toolIconMap: Record<string, string> = {
  Figma: withBasePath("/images/tools/figma.svg"),
  Canva: withBasePath("/images/tools/canva.svg"),
  Jira: withBasePath("/images/tools/jira.svg"),
  Miro: withBasePath("/images/tools/miro.svg"),
  Copilot: withBasePath("/images/tools/githubcopilot.svg"),
  "GitHub Copilot": withBasePath("/images/tools/githubcopilot.svg"),
  "Microsoft Copilot": withBasePath("/images/tools/microsoft-copilot.svg"),
  Webex: withBasePath("/images/tools/webex.svg"),
  Outlook: withBasePath("/images/tools/outlook.svg"),
  ClickUp: withBasePath("/images/tools/clickup.svg"),
  Confluence: withBasePath("/images/tools/confluence.svg"),
  Maze: withBasePath("/images/tools/maze.svg"),
  Notion: withBasePath("/images/tools/notion.svg"),
  Slack: withBasePath("/images/tools/slack.svg"),
  "HTML/CSS": withBasePath("/images/tools/html5.svg"),
  HTML5: withBasePath("/images/tools/html5.svg"),
  HTML: withBasePath("/images/tools/html5.svg"),
  CSS: withBasePath("/images/tools/css.svg"),
  React: withBasePath("/images/tools/react.svg"),
  Claude: withBasePath("/images/tools/anthropic.svg"),
  "Claude Code": withBasePath("/images/tools/ai/claude-code.svg"),
  Codex: withBasePath("/images/tools/ai/codex.svg"),
  ChatGPT: withBasePath("/images/tools/openai.svg"),
  OpenAI: withBasePath("/images/tools/openai.svg"),
  "VS Code": withBasePath("/images/tools/visualstudiocode.svg"),
  "Visual Studio Code": withBasePath("/images/tools/visualstudiocode.svg"),
  Angular: withBasePath("/images/tools/Angular_gradient_logo.png"),
  Supabase: withBasePath("/images/tools/supabase.svg"),
  Hotjar: withBasePath("/images/tools/hotjar.svg"),
  "Google Analytics": withBasePath("/images/tools/google-analytics.svg"),
  "Meta Ads Manager": withBasePath("/images/tools/meta-ads-manager.svg"),
  WCAG: withBasePath("/images/tools/accessibility.svg"),
  Anthropic: withBasePath("/images/tools/anthropic.svg"),
  NotebookLM: withBasePath("/images/tools/notion.svg"),
  "Figma AI": withBasePath("/images/tools/figma.svg"),
  Storybook: withBasePath("/images/tools/react.svg"),
  Grammarly: withBasePath("/images/tools/openai.svg"),
  Vercel: withBasePath("/images/tools/visualstudiocode.svg"),
};

const projectImageMap: Record<string, string> = {
  "classical-word": withBasePath("/images/projects/classical-word/cover-classical-word.png"),
  "benefits-enrollment": withBasePath("/images/projects/benefits-enrollment/thumbnails/thumbnail-benefits.png"),
  "nayya-ai-benefits": withBasePath("/images/projects/nayya-ai-benefits/thumbnails/thumbnail-nayya-cover.png"),
  "flock-accessibility-system": withBasePath("/images/projects/flock-accessibility-system/thumbnails/flock.png"),
  "i9-everify-integration": withBasePath("/images/projects/i9-everify-integration/thumbnails/i9-thumbnail.png"),
  protecta: withBasePath("/images/projects/protecta/thumbnails/protectabanner.png"),
  reversetech: withBasePath("/images/projects/Reversetech/thumbnails/project-list-card-reversetech.png"),
  "zapiano-marketing": withBasePath("/images/projects/zapiano/thumbnails/zapiano-thumbnail.png"),
};

const projectHeroImageMap: Record<string, string> = {
  "classical-word": withBasePath("/images/projects/classical-word/brochure-cover-panels.png"),
  "benefits-enrollment": withBasePath("/images/projects/benefits-enrollment/hero/benefits-hero.png"),
  "nayya-ai-benefits": withBasePath("/images/projects/nayya-ai-benefits/hero/nayya-hero.png"),
  "flock-accessibility-system": withBasePath("/images/projects/flock-accessibility-system/hero/flock-hero.png"),
  "i9-everify-integration": withBasePath("/images/projects/i9-everify-integration/hero/i9-banner.png"),
  protecta: withBasePath("/images/projects/protecta/thumbnails/protectabanner.png"),
  reversetech: withBasePath("/images/projects/Reversetech/figma-screen.png"),
};

const projectHrefMap: Record<string, string> = {
  "classical-word": withBasePath("/classical-word"),
  "benefits-enrollment": withBasePath("/benefits"),
  protecta: withBasePath("/protecta"),
  reversetech: withBasePath("/reversetech"),
};

const homeCardMediaMap: Record<string, { id: string; image: string }> = {
  "benefits-enrollment": {
    id: "home-card-benefits-enrollment",
    image: withBasePath("/images/projects/benefits-enrollment/thumbnails/thumbnail-benefits.png"),
  },
  "nayya-ai-benefits": {
    id: "home-card-nayya-ai-benefits",
    image: withBasePath("/images/projects/nayya-ai-benefits/thumbnails/thumbnail-nayya-cover.png"),
  },
  "flock-accessibility-system": {
    id: "home-card-flock-accessibility-system",
    image: withBasePath("/images/projects/flock-accessibility-system/thumbnails/flock.png"),
  },
  "i9-everify-integration": {
    id: "home-card-i9-everify-integration",
    image: withBasePath("/images/projects/i9-everify-integration/thumbnails/i9-thumbnail.png"),
  },
  protecta: {
    id: "home-card-protecta",
    image: withBasePath("/images/projects/protecta/thumbnails/protectabanner.png"),
  },
  reversetech: {
    id: "home-card-reversetech",
    image: withBasePath("/images/projects/Reversetech/thumbnails/project-list-card-reversetech.png"),
  },
};

const projectListCardMediaMap: Record<string, { id: string; image: string }> = {
  "classical-word": {
    id: "project-list-card-classical-word",
    image: withBasePath("/images/projects/classical-word/cover-classical-word.png"),
  },
  "calendar-keeper": {
    id: "project-list-card-calendar-keeper",
    image: withBasePath("/images/projects/calendar-keeper/thumbnails/calendar-keeper-cover-square.png"),
  },
  "benefits-enrollment": {
    id: "project-list-card-benefits-enrollment",
    image: withBasePath("/images/projects/benefits-enrollment/thumbnails/thumbnail-benefits.png"),
  },
  "nayya-ai-benefits": {
    id: "project-list-card-nayya-ai-benefits",
    image: withBasePath("/images/projects/nayya-ai-benefits/thumbnails/thumbnail-nayya-cover.png"),
  },
  "flock-accessibility-system": {
    id: "project-list-card-flock-accessibility-system",
    image: withBasePath("/images/projects/flock-accessibility-system/thumbnails/flock.png"),
  },
  "i9-everify-integration": {
    id: "project-list-card-i9-everify-integration",
    image: withBasePath("/images/projects/i9-everify-integration/thumbnails/i9-thumbnail.png"),
  },
  protecta: {
    id: "project-list-card-protecta",
    image: withBasePath("/images/projects/protecta/thumbnails/protectabanner.png"),
  },
  reversetech: {
    id: "project-list-card-reversetech",
    image: withBasePath("/images/projects/Reversetech/thumbnails/project-list-card-reversetech.png"),
  },
  "zapiano-marketing": {
    id: "project-list-card-zapiano-marketing",
    image: withBasePath("/images/projects/zapiano/thumbnails/zapiano-thumbnail.png"),
  },
};

const legacyAssetMap: Record<string, string> = {
  "/images/hero-photo.jpg": "/images/projects/benefits-enrollment/hero/benefits-hero.png",
  "/images/logos/ibx.png": "/images/SNUZw.png",
  "/images/logos/skill.png": "/images/IbuV3.png",
  "/images/logos/nayya.png": "/images/bBw3A.png",
  "/images/logos/paychex.png": "/images/c54fy.png",
  "/images/certs/upwork-cert.png": "/images/iNSrn.png",
  "/images/certs/nng-cert.png": "/images/OiSjn.png",
};

const HIDDEN_CASE_STUDY_SLUGS = new Set<string>();

const REVERSETECH_PROJECT_TITLE = "Reverse Health Funnel Optimization & A/B Testing";

function resolveLegacyAssetPath(path?: string | null) {
  if (!path) {
    return path ?? null;
  }

  return legacyAssetMap[path] ?? path;
}

function normalizeSiteContent(content: SiteContent): SiteContent {
  return {
    ...content,
    home: {
      ...content.home,
      hero: {
        ...content.home.hero,
        photo:
          resolveLegacyAssetPath(content.home.hero.photo) ??
          "/images/projects/benefits-enrollment/hero/benefits-hero.png",
      },
      trusted_by: {
        ...content.home.trusted_by,
        clients: content.home.trusted_by.clients.map((client) => ({
          ...client,
          logo: resolveLegacyAssetPath(client.logo) ?? client.logo,
        })),
      },
    },
    resume: {
      ...content.resume,
      certifications: content.resume.certifications.map((certification) => ({
        ...certification,
        logo: resolveLegacyAssetPath(certification.logo) ?? certification.logo,
      })),
    },
  };
}

function normalizeCaseStudy(study: CaseStudyRecord, language: Language = "en"): CaseStudyRecord {
  if (study.slug === "nayya-ai-benefits") {
    return {
      ...study,
      external_link: null,
    };
  }

  if (language === "en" && study.slug === "reversetech") {
    return {
      ...study,
      title: REVERSETECH_PROJECT_TITLE,
    };
  }

  return study;
}

export function resolveTrustedLogo(name: string, explicit?: string | null) {
  return trustedLogoMap[name] ?? (explicit ? withBasePath(explicit) : withBasePath("/images/SNUZw.png"));
}

export function resolveCertificationLogo(name: string, explicit?: string | null) {
  return certificationLogoMap[name] ?? (explicit ? withBasePath(explicit) : withBasePath("/images/OiSjn.png"));
}

export function resolveToolIcon(label: string) {
  return toolIconMap[label] ?? withBasePath("/images/tools/figma.svg");
}

export function resolveToolIconOptional(label: string) {
  return toolIconMap[label] ?? null;
}

export function resolveProjectImage(slug: string, explicit?: string | null) {
  return projectImageMap[slug] ?? (explicit ? withBasePath(explicit) : withBasePath("/images/projects/EB.png"));
}

export function resolveProjectHeroImage(slug: string, explicit?: string | null) {
  return projectHeroImageMap[slug] ?? (explicit ? withBasePath(explicit) : resolveProjectImage(slug, explicit));
}

export function resolveProjectHref(study: CaseStudyRecord) {
  if (study.external_link) {
    return normalizeNavigableHref(study.external_link);
  }

  return projectHrefMap[study.slug] ?? withBasePath(`/projects/${study.slug}`);
}

export function resolveHomeCardId(slug: string) {
  return homeCardMediaMap[slug]?.id ?? `home-card-${slug}`;
}

export function resolveHomeCardImage(slug: string, explicit?: string | null) {
  return homeCardMediaMap[slug]?.image ?? resolveProjectImage(slug, explicit);
}

export function resolveProjectListCardId(slug: string) {
  return projectListCardMediaMap[slug]?.id ?? `project-list-card-${slug}`;
}

export function resolveProjectListCardImage(slug: string, explicit?: string | null) {
  return projectListCardMediaMap[slug]?.image ?? resolveProjectImage(slug, explicit);
}

export function isHiddenCaseStudySlug(slug: string) {
  return HIDDEN_CASE_STUDY_SLUGS.has(slug);
}

export function usePublicSiteContent() {
  const { language } = useLanguage();
  const [siteContent, setSiteContent] = useState<SiteContent>(() => getFallbackSiteContent(language));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = spanishReview || (spanishEnabled && language === "es") ? null : getSupabaseBrowserClient();

    if (!supabase) {
      setSiteContent(getFallbackSiteContent(language));
      setLoading(false);
      return;
    }

    void (async () => {
      const { data } = await supabase
        .from("site_content_locales")
        .select("payload")
        .eq("content_key", "site")
        .eq("locale", language)
        .maybeSingle();

      setSiteContent(
        data?.payload
          ? normalizeSiteContent(data.payload as SiteContent)
          : getFallbackSiteContent(language),
      );
      setLoading(false);
    })();
  }, [language]);

  return { siteContent, loading };
}

export function usePublicCaseStudies() {
  const { language } = useLanguage();
  const [caseStudies, setCaseStudies] = useState<CaseStudyRecord[]>(() => getFallbackCaseStudies(language));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = spanishReview || (spanishEnabled && language === "es") ? null : getSupabaseBrowserClient();

    if (!supabase) {
      setCaseStudies(getFallbackCaseStudies(language));
      setLoading(false);
      return;
    }

    void (async () => {
      if (language === "en") {
        const { data } = await supabase
          .from("case_studies")
          .select("*")
          .eq("status", "published")
          .order("order", { ascending: true });

        setCaseStudies(
          data
            ? (data as CaseStudyRecord[]).map((study) => normalizeCaseStudy(study, language))
            : getFallbackCaseStudies(language),
        );
      } else {
        const { data } = await supabase
          .from("case_study_locales")
          .select("payload")
          .eq("locale", language);

        const localizedStudies = (data ?? [])
          .map((row) => normalizeCaseStudy((row as { payload: CaseStudyRecord }).payload, language))
          .sort((left, right) => left.order - right.order);

        setCaseStudies(localizedStudies.length ? localizedStudies : getFallbackCaseStudies(language));
      }
      setLoading(false);
    })();
  }, [language]);

  return { caseStudies, loading };
}

export function usePublicCaseStudy(slug: string) {
  const { language } = useLanguage();
  const supabase = spanishReview || (spanishEnabled && language === "es") ? null : getSupabaseBrowserClient();
  const fallbackStudy = useMemo(() => {
    const localCaseStudies = getFallbackCaseStudies(language);
    const matchingStudy = localCaseStudies.find((study) => study.slug === slug) ?? null;

    if (matchingStudy) {
      return matchingStudy;
    }

    if (slug === LOCKED_NAYYA_PLACEHOLDER_SLUG) {
      const nayyaStudy = localCaseStudies.find((study) => study.slug === "nayya-ai-benefits") ?? null;
      const nextOrder = localCaseStudies.reduce((maxOrder, study) => Math.max(maxOrder, study.order), 0) + 1;

      return buildLockedNayyaPlaceholder(nayyaStudy, nextOrder, language);
    }

    return null;
  }, [language, slug]);
  const [caseStudy, setCaseStudy] = useState<CaseStudyRecord | null>(fallbackStudy);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!supabase) {
      setCaseStudy(fallbackStudy);
      setLoading(false);
      return;
    }

    void (async () => {
      const { data } = await supabase
        .from("case_studies")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();

      if (!data) {
        setCaseStudy(fallbackStudy);
        setLoading(false);
        return;
      }

      if (language === "en") {
        setCaseStudy(normalizeCaseStudy(data as CaseStudyRecord, language));
        setLoading(false);
        return;
      }

      const { data: localizedData } = await supabase
        .from("case_study_locales")
        .select("payload")
        .eq("case_study_id", (data as CaseStudyRecord).id ?? "")
        .eq("locale", language)
        .maybeSingle();

      setCaseStudy(
        localizedData?.payload
          ? normalizeCaseStudy((localizedData as { payload: CaseStudyRecord }).payload, language)
          : fallbackStudy,
      );
      setLoading(false);
    })();
  }, [fallbackStudy, language, slug, supabase]);

  return { caseStudy, loading };
}
