"use client";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { isSpanishPath, localizedPath, spanishEnabled } from "@/lib/i18n/spanish-routes";

export default function LocaleLink({ href, ...props }: ComponentProps<typeof NextLink>) {
  const path = usePathname() ?? "/";
  const next = spanishEnabled && isSpanishPath(path) && typeof href === "string" && !props.hrefLang
    ? localizedPath(href, "es")
    : href;
  return <NextLink {...props} href={next} />;
}
