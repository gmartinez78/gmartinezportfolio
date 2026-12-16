"use client";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { isSpanishPath, localizedPath, spanishEnabled, spanishPaths, unlocalizedPath } from "@/lib/i18n/spanish-routes";

export function LocaleSwitcher({ rail = false }: { rail?: boolean }) {
  const path = usePathname() ?? "/";
  const spanish = isSpanishPath(path);
  const localPath = unlocalizedPath(path);
  if (!spanishEnabled || (!spanishPaths.has(localPath) && localPath !== "/protecta")) return null;
  const locale = spanish ? "en" : "es";
  const label = spanish ? "Read this page in English" : "Leer esta página en español";
  return (
    <div className={rail ? "flex flex-col items-center gap-2" : "flex shrink-0"}>
      <NextLink
        href={localizedPath(path, locale)}
        hrefLang={locale}
        lang={locale}
        aria-label={label}
        title={spanish ? "English" : "Español"}
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#0e6fb4] transition-colors hover:bg-[#E0EEFB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1183D0]"
      >
        <span aria-hidden="true" className="text-xs font-bold leading-none">{locale.toUpperCase()}</span>
      </NextLink>
      {rail ? <span aria-hidden="true" className="h-px w-8 bg-[#bcd2ff]" /> : null}
    </div>
  );
}
