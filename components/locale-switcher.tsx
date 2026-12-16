"use client";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { isSpanishPath, localizedPath, spanishEnabled, spanishPaths, unlocalizedPath } from "@/lib/i18n/spanish-routes";

export function LocaleSwitcher() {
  const path = usePathname() ?? "/";
  const spanish = isSpanishPath(path);
  const localPath = unlocalizedPath(path);
  if (!spanishEnabled || (!spanishPaths.has(localPath) && localPath !== "/protecta")) return null;
  const locale = spanish ? "en" : "es";
  return (
    <NextLink href={localizedPath(path, locale)} hrefLang={locale} lang={locale}
      aria-label={spanish ? "Read this page in English" : "Leer esta página en español"}
      className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-[#d7e8f7] bg-white px-1.5 text-[11px] font-bold text-[#0e2951] hover:bg-[#e0eefb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1183d0]">
      {spanish ? "English" : "Español"}
    </NextLink>
  );
}
