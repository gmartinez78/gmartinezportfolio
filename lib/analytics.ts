/**
 * Google Analytics 4 (gtag.js) helpers with Consent Mode v2.
 * Consent defaults to "denied" in the inline head script (see ANALYTICS_HEAD_SCRIPT);
 * analytics_storage is only granted after the visitor clicks Accept in the cookie banner.
 */

export const GA_MEASUREMENT_ID = "G-5B4QGNZ2DR";
export const CONSENT_STORAGE_KEY = "gm-analytics-consent";
export const OPEN_CONSENT_EVENT = "gm:open-cookie-settings";
const VISIT_SOURCE_KEY = "gm-visit-source";

export type ConsentChoice = "granted" | "denied";

/** Runs in <head> before gtag.js loads: sets every consent signal to denied, then restores a stored Accept. */
export const ANALYTICS_HEAD_SCRIPT = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});
gtag('set','ads_data_redaction',true);
try{if(localStorage.getItem('${CONSENT_STORAGE_KEY}')==='granted'){gtag('consent','update',{analytics_storage:'granted'});}}catch(e){}
gtag('js',new Date());
gtag('config','${GA_MEASUREMENT_ID}');`;

type Gtag = (...args: unknown[]) => void;

function getGtag(): Gtag | null {
  if (typeof window === "undefined") return null;
  const candidate = (window as unknown as { gtag?: Gtag }).gtag;
  return typeof candidate === "function" ? candidate : null;
}

export function trackEvent(name: string, params: Record<string, string | number | undefined> = {}) {
  const gtag = getGtag();
  if (!gtag) return;
  const clean = Object.fromEntries(Object.entries(params).filter(([, value]) => value !== undefined && value !== ""));
  gtag("event", name, clean);
}

export function readConsent(): ConsentChoice | null {
  try {
    const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return stored === "granted" || stored === "denied" ? stored : null;
  } catch {
    return null;
  }
}

function clearAnalyticsCookies() {
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.replace(/^www\./, "")}`];
  document.cookie.split(";").forEach((cookie) => {
    const cookieName = cookie.split("=")[0]?.trim();
    if (!cookieName || !/^_ga(_|$)/.test(cookieName)) return;
    domains.forEach((domain) => {
      document.cookie = `${cookieName}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    });
  });
}

export function saveConsent(choice: ConsentChoice) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    /* storage blocked: the choice still applies for this page view */
  }
  getGtag()?.("consent", "update", { analytics_storage: choice });
  if (choice === "denied") clearAnalyticsCookies();
}

export function openCookieSettings() {
  window.dispatchEvent(new CustomEvent(OPEN_CONSENT_EVENT));
}

type VisitSource = { utm_source?: string; utm_medium?: string; utm_campaign?: string; referrer?: string; landing?: string };

/** Stores where this visit came from (UTM params or external referrer) once per browser session. */
export function captureVisitSource() {
  try {
    if (window.sessionStorage.getItem(VISIT_SOURCE_KEY)) return;
    const params = new URLSearchParams(window.location.search);
    const source: VisitSource = { landing: window.location.pathname };
    (["utm_source", "utm_medium", "utm_campaign"] as const).forEach((key) => {
      const value = params.get(key)?.slice(0, 80);
      if (value) source[key] = value;
    });
    if (document.referrer) {
      const referrer = new URL(document.referrer);
      if (referrer.hostname !== window.location.hostname) source.referrer = referrer.hostname;
    }
    window.sessionStorage.setItem(VISIT_SOURCE_KEY, JSON.stringify(source));
  } catch {
    /* ignore */
  }
}

/** One-line description of the visit source for the contact email, or "" for direct visits. */
export function describeVisitSource(): string {
  try {
    const raw = window.sessionStorage.getItem(VISIT_SOURCE_KEY);
    if (!raw) return "";
    const source = JSON.parse(raw) as VisitSource;
    const parts: string[] = [];
    if (source.utm_source) parts.push([source.utm_source, source.utm_medium, source.utm_campaign].filter(Boolean).join(" / "));
    else if (source.referrer) parts.push(source.referrer);
    else return "";
    if (source.landing && source.landing !== "/") parts.push(`landing ${source.landing}`);
    return parts.join(", ");
  } catch {
    return "";
  }
}
