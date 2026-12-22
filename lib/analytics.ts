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

export const BOOKS_GA_MEASUREMENT_ID = "G-FTE69QJM38";
export const BOOKS_CONSENT_STORAGE_KEY = "gm-books-analytics-consent";
export const CONSENT_CHANGED_EVENT = "gm:analytics-consent-changed";
const BOOKS_COOKIE_PREFIX = "gm_books";

export function isBooksPath(pathname: string) {
  return /^\/libros(?:\/|$)/.test(pathname);
}

/**
 * Select exactly one Google tag for this document. The portfolio keeps its
 * existing Consent Mode behavior; the books shop uses basic, opt-in mode and
 * never loads either Google tag before the visitor consents to book analytics.
 * Cross-scope anchor navigation performs a full document load so the old tag
 * cannot keep measuring an unrelated scope.
 */
export const ANALYTICS_HEAD_SCRIPT = [
  "(function(){",
  "var books=function(p){return /^\\/libros(?:\\/|$)/.test(p);};",
  "var bookScope=books(location.pathname);",
  "window.__gmAnalyticsScope=bookScope?'books':'portfolio';",
  "window['ga-disable-" + GA_MEASUREMENT_ID + "']=bookScope;",
  "window['ga-disable-" + BOOKS_GA_MEASUREMENT_ID + "']=true;",
  "window.dataLayer=window.dataLayer||[];",
  "window.gtag=function(){window.dataLayer.push(arguments);};",
  "window.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});",
  "window.gtag('set','ads_data_redaction',true);",
  "if(!bookScope){",
  "try{if(localStorage.getItem('" + CONSENT_STORAGE_KEY + "')==='granted'){window.gtag('consent','update',{analytics_storage:'granted'});}}catch(e){}",
  "window.gtag('js',new Date());",
  "window.gtag('config','" + GA_MEASUREMENT_ID + "');",
  "var script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id=" + GA_MEASUREMENT_ID + "';document.head.appendChild(script);",
  "}",
  "document.addEventListener('click',function(event){",
  "if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;",
  "var target=event.target&&event.target.closest?event.target.closest('a[href]'):null;",
  "if(!target||target.hasAttribute('download')||(target.target&&target.target!=='_self'))return;",
  "try{var url=new URL(target.href,location.href);",
  "if(url.origin!==location.origin||(!bookScope&&!books(url.pathname))||url.pathname===location.pathname)return;",
  "event.preventDefault();event.stopImmediatePropagation();location.assign(url.href);",
  "}catch(e){}",
  "},true);",
  "})();",
].join("\n");

type Gtag = (...args: unknown[]) => void;
type AnalyticsWindow = Window & {
  gtag?: Gtag;
  __gmAnalyticsScope?: "books" | "portfolio";
  __gmBooksConfigured?: boolean;
  __gmBooksConsentChoice?: ConsentChoice;
  __gmBooksPage?: string;
  __gmBooksLocation?: string;
  __gmBooksReferrer?: string;
} & Record<string, unknown>;

function analyticsWindow(): AnalyticsWindow {
  return window as unknown as AnalyticsWindow;
}

function getGtag(): Gtag | null {
  if (typeof window === "undefined") return null;
  const candidate = analyticsWindow().gtag;
  return typeof candidate === "function" ? candidate : null;
}

function currentBooksScope() {
  return typeof window !== "undefined" && isBooksPath(window.location.pathname);
}

/** Guard any unexpected programmatic cross-scope route change as well. */
export function ensureAnalyticsDocumentScope() {
  const state = analyticsWindow();
  const expected = currentBooksScope() ? "books" : "portfolio";
  if (!state.__gmAnalyticsScope || state.__gmAnalyticsScope === expected) return true;
  state["ga-disable-" + GA_MEASUREMENT_ID] = true;
  state["ga-disable-" + BOOKS_GA_MEASUREMENT_ID] = true;
  window.location.reload();
  return false;
}

export function trackEvent(name: string, params: Record<string, string | number | undefined> = {}) {
  if (currentBooksScope()) return;
  const gtag = getGtag();
  if (!gtag) return;
  const clean = Object.fromEntries(Object.entries(params).filter(([, value]) => value !== undefined && value !== ""));
  gtag("event", name, clean);
}

export function readConsent(): ConsentChoice | null {
  try {
    if (currentBooksScope() && analyticsWindow().__gmBooksConsentChoice) return analyticsWindow().__gmBooksConsentChoice!;
    const stored = window.localStorage.getItem(currentBooksScope() ? BOOKS_CONSENT_STORAGE_KEY : CONSENT_STORAGE_KEY);
    return stored === "granted" || stored === "denied" ? stored : null;
  } catch {
    return null;
  }
}

function clearAnalyticsCookies(books = false) {
  const host = window.location.hostname;
  const domains = ["", host, "." + host, "." + host.replace(/^www\./, "")];
  document.cookie.split(";").forEach((cookie) => {
    const cookieName = cookie.split("=")[0]?.trim();
    if (!cookieName || !(books ? /^gm_books_ga(?:_|$)/.test(cookieName) : /^_ga(_|$)/.test(cookieName))) return;
    const paths = books ? ["/libros", "/libros/", "/"] : ["/"];
    domains.forEach((domain) => paths.forEach((path) => {
      document.cookie = cookieName + "=; Max-Age=0; path=" + path + (domain ? "; domain=" + domain : "");
    }));
  });
}

export function saveConsent(choice: ConsentChoice) {
  const books = currentBooksScope();
  if (books) analyticsWindow().__gmBooksConsentChoice = choice;
  let persisted = false;
  try {
    const key = books ? BOOKS_CONSENT_STORAGE_KEY : CONSENT_STORAGE_KEY;
    window.localStorage.setItem(key, choice);
    persisted = window.localStorage.getItem(key) === choice;
  } catch {
    /* storage blocked: the explicit books choice still applies in this document */
  }
  if (books) {
    if (choice === "denied") {
      const wasConfigured = analyticsWindow().__gmBooksConfigured;
      disableBooksAnalytics();
      // A loaded Google runtime can retain timers and pre-consent-change
      // batches. Retire that runtime entirely after a persisted withdrawal.
      if (wasConfigured && persisted) {
        window.location.reload();
        return;
      }
    }
    window.dispatchEvent(new CustomEvent(CONSENT_CHANGED_EVENT));
    return;
  }
  getGtag()?.("consent", "update", { analytics_storage: choice });
  if (choice === "denied") clearAnalyticsCookies();
}

function disableBooksAnalytics() {
  const state = analyticsWindow();
  // Disable this destination before any subsequent events, including automatic
  // engagement and scroll events from the already-loaded runtime.
  state["ga-disable-" + BOOKS_GA_MEASUREMENT_ID] = true;
  if (state.__gmBooksConfigured) getGtag()?.("consent", "update", {
    analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
  });
  clearAnalyticsCookies(true);
}

export function syncBooksConsentFromStorage(event: StorageEvent) {
  if (!currentBooksScope() || (event.key !== BOOKS_CONSENT_STORAGE_KEY && event.key !== null)) return;
  const state = analyticsWindow();
  state.__gmBooksConsentChoice = undefined;
  if (readConsent() !== "granted") {
    const wasConfigured = state.__gmBooksConfigured;
    disableBooksAnalytics();
    if (wasConfigured) {
      window.location.reload();
      return;
    }
  }
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGED_EVENT));
}

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_id", "utm_term", "utm_content"] as const;

/** Keep only short conventional campaign identifiers; never send arbitrary URL parameters. */
function bookPageLocation() {
  const source = new URL(window.location.href);
  const clean = new URL(source.pathname, source.origin);
  for (const key of UTM_KEYS) {
    const value = source.searchParams.get(key);
    if (!value || value.length > 80 || !/^[A-Za-z0-9][A-Za-z0-9 _.-]*$/.test(value) || /\d{8,}/.test(value)) continue;
    clean.searchParams.set(key, value);
  }
  return clean.href;
}

function safeInitialReferrer() {
  try {
    if (!document.referrer) return "";
    const referrer = new URL(document.referrer);
    return /^(https?:)$/.test(referrer.protocol) ? referrer.origin : "";
  } catch {
    return "";
  }
}

/**
 * The new stream has browser-history pageviews disabled. One consented
 * config-generated page_view per document; book route changes load a new document.
 */
export function syncBooksAnalytics(pageTitle: string) {
  if (!currentBooksScope() || readConsent() !== "granted" || !ensureAnalyticsDocumentScope()) return;
  const gtag = getGtag();
  if (!gtag) return; // private review/disabled build
  const state = analyticsWindow();
  if (state.__gmAnalyticsScope !== "books") return;

  const path = window.location.pathname.replace(/\/$/, "") || "/";
  const location = bookPageLocation();
  const referrer = state.__gmBooksPage === path
    ? (state.__gmBooksReferrer ?? "")
    : (state.__gmBooksLocation ?? safeInitialReferrer());

  state["ga-disable-" + GA_MEASUREMENT_ID] = true;
  const wasDisabled = state["ga-disable-" + BOOKS_GA_MEASUREMENT_ID] === true;
  state["ga-disable-" + BOOKS_GA_MEASUREMENT_ID] = false;
  if (!state.__gmBooksConfigured) {
    gtag("consent", "update", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    gtag("set", "page_location", location);
    gtag("set", "page_referrer", referrer);
    gtag("js", new Date());
    gtag("config", BOOKS_GA_MEASUREMENT_ID, {
      send_page_view: true, allow_google_signals: false, allow_ad_personalization_signals: false,
      cookie_prefix: BOOKS_COOKIE_PREFIX, cookie_path: "/libros", page_location: location, page_referrer: referrer, page_title: pageTitle,
    });
    state.__gmBooksConfigured = true;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + BOOKS_GA_MEASUREMENT_ID;
    document.head.appendChild(script);
  } else if (wasDisabled) {
    gtag("consent", "update", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  }
  if (state.__gmBooksPage && state.__gmBooksPage !== path) { window.location.reload(); return; }
  if (state.__gmBooksPage === path) return;
  // Override auto-event URL context as well as manual page views.
  gtag("set", "page_location", location);
  gtag("set", "page_referrer", referrer);
  gtag("set", "page_title", pageTitle);
  state.__gmBooksPage = path;
  state.__gmBooksLocation = location;
  state.__gmBooksReferrer = referrer;

}

export function trackBookAmazonClick(bookSlug: string, marketplace: string) {
  if (!currentBooksScope() || readConsent() !== "granted") return;
  const state = analyticsWindow();
  if (state.__gmAnalyticsScope !== "books" || !state.__gmBooksConfigured || state["ga-disable-" + BOOKS_GA_MEASUREMENT_ID] !== false) return;
  getGtag()?.("event", "amazon_click", { send_to: BOOKS_GA_MEASUREMENT_ID, book_slug: bookSlug, marketplace });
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
