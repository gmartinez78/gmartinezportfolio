"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useState } from "react";

type Kind = "home" | "work" | "blog" | "post" | "resume" | "case" | null;

function pageKind(pathname: string): Kind {
  let p = pathname.replace(/\/+$/, "") || "/";
  p = p.replace(/^\/es(?=\/|$)/, "") || "/";
  if (p === "/") return "home";
  if (p === "/projects") return "work";
  if (p === "/blog") return "blog";
  if (p.startsWith("/blog/")) return "post";
  if (p === "/resume") return "resume";
  if (
    p.startsWith("/projects/") ||
    ["/benefits", "/reversetech", "/protecta", "/calendar-keeper", "/classical-word"].includes(p)
  ) {
    return "case";
  }
  return null;
}

const NUMERIC = /^[+\-]?\d[\d.,]*\s*[%+xX]?$/;

function parseValue(text: string) {
  const match = text.trim().match(/^([^\d]*)([\d.,]+)(.*)$/);
  if (!match) return null;
  const [, prefix, digits, suffix] = match;
  const target = Number(digits.replace(/,/g, ""));
  if (!Number.isFinite(target)) return null;
  return { prefix, suffix, target, hasComma: digits.includes(",") };
}

function formatValue(n: number, hasComma: boolean) {
  const rounded = Math.round(n);
  return hasComma ? rounded.toLocaleString("en-US") : String(rounded);
}

function isVisible(el: HTMLElement) {
  return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
}

function hasStickyInside(el: HTMLElement) {
  if (/(^|\s|:)sticky(\s|$)/.test(el.className?.toString() ?? "")) return true;
  const nodes = el.querySelectorAll<HTMLElement>("[class*='sticky']");
  for (const node of nodes) {
    const pos = getComputedStyle(node).position;
    if (pos === "sticky") return true;
  }
  return false;
}

/** Mark an element for scroll reveal. Elements already on screen are shown at once. */
function mark(el: Element | null | undefined, delay = 0, fadeOnly = false) {
  if (!(el instanceof HTMLElement)) return;
  if (el.hasAttribute("data-reveal") || el.closest("[data-services-root]")) return;
  el.setAttribute("data-reveal", "");
  if (delay) el.style.setProperty("--reveal-delay", `${delay}ms`);
  if (fadeOnly || hasStickyInside(el)) el.setAttribute("data-reveal-fade", "");
}

function markStagger(items: ArrayLike<Element>, step = 90, max = 5) {
  Array.from(items).forEach((el, i) => mark(el, Math.min(i, max) * step));
}

function addClass(selector: string, root: ParentNode, ...classes: string[]) {
  root.querySelectorAll<HTMLElement>(selector).forEach((el) => el.classList.add(...classes));
}

function enhanceHome(main: HTMLElement) {
  // About
  const about = main.querySelector<HTMLElement>("#about");
  if (about) {
    about.querySelectorAll<HTMLElement>(".font-playfair.italic").forEach((el, i) => {
      if (i === 0) el.classList.add("site-highlight");
    });
    const grid = about.querySelector<HTMLElement>(".grid");
    if (grid) markStagger(grid.children, 120);
  }
  // Work groups
  main.querySelectorAll<HTMLElement>("#projects section[aria-labelledby]").forEach((group) => {
    mark(group.querySelector(".flex.items-end"));
    const grid = group.querySelector<HTMLElement>(".grid");
    if (!grid) return;
    Array.from(grid.children).forEach((card, i) => {
      mark(card, (i % 2) * 120);
      card.classList.add("group");
      card.querySelector<HTMLElement>(":scope > div")?.classList.add("site-card-media");
    });
  });
  // Product strengths
  const strengths = main.querySelector<HTMLElement>("[aria-labelledby='product-strengths-title']");
  if (strengths) {
    strengths.querySelector(".font-playfair.italic")?.classList.add("site-highlight", "site-highlight-soft");
    mark(strengths.querySelector("h2")?.parentElement);
    markStagger(strengths.querySelectorAll("ol > li"), 110);
  }
  // Impact
  const impact = main.querySelector<HTMLElement>("[aria-labelledby='impact-evidence-title']");
  if (impact) {
    impact.querySelector("h2 .font-playfair.italic")?.classList.add("site-highlight");
    mark(impact.querySelector("h2")?.parentElement);
    const grid = impact.querySelector<HTMLElement>(".grid");
    if (grid) {
      Array.from(grid.children).forEach((card, i) => {
        mark(card, (i % 3) * 100);
        if (card.tagName === "A") card.classList.add("site-card");
        card.querySelectorAll<HTMLElement>("strong").forEach((strong) => {
          if (NUMERIC.test(strong.textContent ?? "")) strong.setAttribute("data-count", strong.textContent!.trim());
        });
      });
    }
  }
  mark(main.querySelector("#collaborators"));
  const homeServices = main.querySelector<HTMLElement>("#services");
  if (homeServices) {
    mark(homeServices.querySelector("h2")?.parentElement);
    homeServices.querySelector("h2 .font-playfair.italic")?.classList.add("site-highlight");
    const grid = homeServices.querySelector<HTMLElement>("ul.grid");
    if (grid) {
      Array.from(grid.children).forEach((card, i) => {
        mark(card, (i % 3) * 100);
        card.querySelector("a")?.classList.add("site-card");
      });
    }
  }
  const github = main.querySelector<HTMLElement>("#github");
  if (github) {
    mark(github.querySelector("h2")?.parentElement);
    mark(github.querySelector(".overflow-x-auto"), 100);
  }
  const blog = main.querySelector<HTMLElement>("section[class*='bg-[#f8fbff]']");
  if (blog) {
    blog.querySelector("h2 .font-playfair.italic")?.classList.add("site-highlight");
    mark(blog.querySelector(".flex.flex-col.justify-between"));
    const grid = blog.querySelector<HTMLElement>(".grid");
    if (grid) {
      Array.from(grid.children).forEach((card, i) => {
        mark(card, (i % 3) * 100);
        card.classList.add("site-card");
        card.querySelectorAll<SVGElement>("svg.lucide-arrow-right").forEach((svg) => svg.classList.add("site-arrow"));
      });
    }
  }
  main.querySelectorAll<HTMLElement>("section").forEach((section) => {
    if (section.querySelector("h2") && section.className.includes("text-center") && section.querySelector("[class*='rounded-[var(--ui-radius-panel)]']")) {
      mark(section.firstElementChild);
    }
  });
  main.querySelectorAll<HTMLElement>("#projects a[href$='/projects/'] svg, #projects a[href$='/projects'] svg").forEach((svg) => svg.classList.add("site-arrow"));
}

function enhanceWork(main: HTMLElement) {
  const h1 = main.querySelector("h1");
  h1?.querySelector(".font-playfair.italic")?.classList.add("site-highlight");
  const hero = h1?.parentElement;
  if (hero) {
    Array.from(hero.children).forEach((el, i) => {
      el.classList.add("site-hero-in");
      (el as HTMLElement).style.setProperty("--reveal-delay", `${i * 110}ms`);
    });
  }
  main.querySelectorAll<HTMLElement>("section .grid").forEach((grid) => {
    if (!grid.querySelector("img")) return;
    Array.from(grid.children).forEach((card, i) => {
      mark(card, (i % 2) * 120);
      const link = card.querySelector<HTMLElement>("a.group") ?? (card.matches("a.group") ? card : null);
      link?.querySelector<HTMLElement>(".aspect-\\[4\\/3\\]")?.classList.add("site-card-media");
    });
  });
  main.querySelectorAll<HTMLElement>("section[class*='flex-col'] h2, section > h2").forEach((h) => mark(h.parentElement));
}

function enhanceBlog(main: HTMLElement) {
  const h1 = main.querySelector("h1");
  h1?.querySelector(".font-playfair.italic")?.classList.add("site-highlight");
  const hero = h1?.parentElement;
  if (hero) {
    Array.from(hero.children).forEach((el, i) => {
      el.classList.add("site-hero-in");
      (el as HTMLElement).style.setProperty("--reveal-delay", `${i * 110}ms`);
    });
  }
  const featured = main.querySelector<HTMLElement>("section");
  if (featured) {
    mark(featured);
    featured.classList.add("site-card");
    featured.querySelector<HTMLElement>("img")?.parentElement?.classList.add("site-card-media");
    featured.querySelectorAll<SVGElement>("svg.lucide-arrow-right").forEach((svg) => svg.classList.add("site-arrow"));
  }
  main.querySelectorAll<HTMLElement>("article").forEach((article, i) => {
    mark(article, (i % 3) * 100);
    if (article.querySelector("a")) {
      article.classList.add("site-card");
      article.querySelector<HTMLElement>("img")?.parentElement?.classList.add("site-card-media");
      article.querySelectorAll<SVGElement>("svg.lucide-arrow-right").forEach((svg) => svg.classList.add("site-arrow"));
    }
  });
  main.querySelectorAll<HTMLElement>("h2").forEach((h) => {
    if (h.parentElement?.classList.contains("grid")) mark(h);
  });
}

function enhancePost(main: HTMLElement) {
  const article = main.querySelector<HTMLElement>("article");
  if (!article) return;
  const header = article.firstElementChild;
  if (header) {
    Array.from(header.children).forEach((el, i) => {
      el.classList.add("site-hero-in");
      (el as HTMLElement).style.setProperty("--reveal-delay", `${i * 110}ms`);
    });
  }
  Array.from(article.children).forEach((child) => {
    if (child !== header) mark(child, 200);
  });
  article.querySelectorAll<HTMLElement>(":scope > div > div").forEach((block) => mark(block));
  // Reading progress bar
  const bar = document.createElement("div");
  bar.className = "site-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  return bar;
}

function enhanceResume(main: HTMLElement) {
  const h1 = main.querySelector("h1");
  const heroCol = h1?.parentElement;
  if (heroCol) {
    Array.from(heroCol.children).forEach((el, i) => {
      el.classList.add("site-hero-in");
      (el as HTMLElement).style.setProperty("--reveal-delay", `${i * 100}ms`);
    });
  }
  const cards = h1?.closest(".grid")?.children;
  if (cards) {
    const cardGrid = cards[cards.length - 1];
    if (cardGrid && cardGrid !== heroCol) {
      Array.from(cardGrid.children).forEach((card, i) => {
        mark(card, 150 + i * 90);
        card.classList.add("site-card");
        card.querySelectorAll<HTMLElement>("strong").forEach((strong) => {
          if (NUMERIC.test(strong.textContent ?? "")) strong.setAttribute("data-count", strong.textContent!.trim());
        });
      });
    }
  }
  main.querySelectorAll<HTMLElement>("section").forEach((section) => {
    if (section.querySelector("h1")) return;
    Array.from(section.children).forEach((child) => {
      const inner = child.children.length === 1 && child.firstElementChild?.children.length ? child.firstElementChild : child;
      Array.from(inner.children).forEach((block, i) => {
        if (block.classList.contains("grid") || block.querySelector(":scope > article, :scope > div, :scope > a")) {
          markStagger(block.children, 80);
        } else {
          mark(block, i * 60);
        }
      });
    });
  });
  main.querySelectorAll<HTMLElement>("article").forEach((a) => a.classList.add("site-card"));
}

function enhanceCase(main: HTMLElement) {
  const h1 = main.querySelector("h1");
  if (h1) {
    h1.classList.add("site-hero-in");
    h1.querySelectorAll(".font-playfair.italic").forEach((el) => el.classList.add("site-highlight"));
    const hero = h1.parentElement;
    if (hero) {
      Array.from(hero.children).forEach((el, i) => {
        if (el === h1) return;
        el.classList.add("site-hero-in");
        (el as HTMLElement).style.setProperty("--reveal-delay", `${Math.min(i, 5) * 90}ms`);
      });
    }
  }
  main.querySelectorAll<HTMLElement>("section").forEach((section) => {
    if (section.contains(h1) || section.hidden) return;
    const blocks: HTMLElement[] = [];
    Array.from(section.children).forEach((child) => {
      if (!(child instanceof HTMLElement)) return;
      // Unwrap a single layout container so inner blocks reveal one by one.
      if (child.children.length > 1 && !child.matches("figure, article, ul, ol, dl") && child.querySelector("h2, h3, img, figure")) {
        Array.from(child.children).forEach((inner) => inner instanceof HTMLElement && blocks.push(inner));
      } else {
        blocks.push(child);
      }
    });
    blocks.forEach((block, i) => {
      if (block.matches("script, style")) return;
      mark(block, Math.min(i, 4) * 90);
    });
  });
  // Metric figures already on the page count up.
  main.querySelectorAll<HTMLElement>("section p, section strong, section span").forEach((el) => {
    if (el.children.length) return;
    const text = (el.textContent ?? "").trim();
    if (!NUMERIC.test(text) || !/\d/.test(text)) return;
    const size = parseFloat(getComputedStyle(el).fontSize);
    if (size < 30) return;
    el.setAttribute("data-count", text);
  });
}

export function SiteMotion() {
  const pathname = usePathname();
  const [ready, setReady] = useState(0);

  useLayoutEffect(() => {
    const kind = pageKind(pathname ?? window.location.pathname);
    if (!kind) return;
    const main = document.querySelector<HTMLElement>("main");
    if (!main) {
      // Pages behind a Suspense boundary (Work) render their <main> after hydration.
      const waiter = new MutationObserver(() => {
        if (document.querySelector("main")) {
          waiter.disconnect();
          setReady((n) => n + 1);
        }
      });
      waiter.observe(document.body, { childList: true, subtree: true });
      return () => waiter.disconnect();
    }
    if (main.hasAttribute("data-services-root")) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cleanups: (() => void)[] = [];
    const root = document.documentElement;

    let progressBar: HTMLDivElement | undefined;
    if (kind === "home") enhanceHome(main);
    else if (kind === "work") enhanceWork(main);
    else if (kind === "blog") enhanceBlog(main);
    else if (kind === "post") progressBar = enhancePost(main);
    else if (kind === "resume") enhanceResume(main);
    else if (kind === "case") enhanceCase(main);
    if (progressBar) cleanups.push(() => progressBar?.remove());

    // Smooth accordions (case study sources on Reverse Tech).
    main.querySelectorAll<HTMLDetailsElement>("details").forEach((details) => {
      const summary = details.querySelector("summary");
      const panel = summary?.nextElementSibling as HTMLElement | null;
      if (!summary || !panel) return;
      let animation: Animation | null = null;
      const onClick = (event: MouseEvent) => {
        if (reduceQuery.matches || typeof panel.animate !== "function") return;
        event.preventDefault();
        animation?.cancel();
        panel.style.overflow = "hidden";
        const isOpen = details.open && !details.dataset.closing;
        const startHeight = details.open ? panel.getBoundingClientRect().height : 0;
        if (isOpen) {
          details.dataset.closing = "true";
          animation = panel.animate([{ height: `${startHeight}px`, opacity: 1 }, { height: "0px", opacity: 0 }], {
            duration: 300,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          });
          animation.onfinish = () => {
            details.open = false;
            delete details.dataset.closing;
            panel.style.overflow = "";
          };
        } else {
          delete details.dataset.closing;
          details.open = true;
          const endHeight = panel.getBoundingClientRect().height;
          animation = panel.animate([{ height: `${startHeight}px`, opacity: 0 }, { height: `${endHeight}px`, opacity: 1 }], {
            duration: 340,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          });
          animation.onfinish = () => {
            panel.style.overflow = "";
          };
        }
      };
      summary.addEventListener("click", onClick);
      cleanups.push(() => summary.removeEventListener("click", onClick));
    });

    const added = () => {
      main.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        el.removeAttribute("data-reveal");
        el.removeAttribute("data-reveal-fade");
        el.style.removeProperty("--reveal-delay");
      });
      main.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => el.removeAttribute("data-count"));
    };

    if (reduceQuery.matches || !("IntersectionObserver" in window)) {
      return () => {
        cleanups.forEach((fn) => fn());
        added();
      };
    }

    root.classList.add("site-motion");

    const revealItems = Array.from(main.querySelectorAll<HTMLElement>("[data-reveal]"));
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 },
    );
    revealItems.forEach((el) => {
      if (!isVisible(el) || el.getBoundingClientRect().top < window.innerHeight * 0.92) el.classList.add("is-visible");
      revealObserver.observe(el);
    });
    cleanups.push(() => revealObserver.disconnect());

    // Elements that become visible later (tabs, filters, expanded lists) should not stay hidden.
    const mutation = new MutationObserver(() => {
      revealItems.forEach((el) => {
        if (!el.classList.contains("is-visible") && isVisible(el) && el.getBoundingClientRect().top < window.innerHeight) {
          el.classList.add("is-visible");
        }
      });
    });
    mutation.observe(main, { attributes: true, attributeFilter: ["class", "hidden", "style"], subtree: true });
    cleanups.push(() => mutation.disconnect());

    // Count-up for figures already on the page.
    const counters = Array.from(main.querySelectorAll<HTMLElement>("[data-count]"));
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          counterObserver.unobserve(el);
          const original = el.dataset.count ?? "";
          const parsed = parseValue(original);
          if (!parsed) return;
          const width = el.getBoundingClientRect().width;
          const prevMin = el.style.minWidth;
          const prevDisplay = el.style.display;
          if (getComputedStyle(el).display === "inline") {
            el.style.display = "inline-block";
          }
          el.style.minWidth = `${width}px`;
          const duration = 1300;
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = t < 1 ? parsed.prefix + formatValue(parsed.target * eased, parsed.hasComma) + parsed.suffix : original;
            if (t < 1) requestAnimationFrame(tick);
            else {
              el.style.minWidth = prevMin;
              el.style.display = prevDisplay;
            }
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.5 },
    );
    counters.forEach((el) => counterObserver.observe(el));
    cleanups.push(() => counterObserver.disconnect());

    // Scroll-linked parallax and reading progress.
    const parallaxItems = Array.from(main.querySelectorAll<HTMLElement>("[data-parallax]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      parallaxItems.forEach((el) => {
        const speed = Number(el.dataset.parallax ?? 0);
        const rect = el.parentElement?.getBoundingClientRect() ?? el.getBoundingClientRect();
        const offset = (rect.top + rect.height / 2 - vh / 2) * speed;
        el.style.setProperty("--parallax-y", `${(-offset).toFixed(1)}px`);
      });
      if (progressBar) {
        const max = document.documentElement.scrollHeight - vh;
        const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        progressBar.style.setProperty("--site-progress", progress.toFixed(4));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    if (parallaxItems.length || progressBar) {
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      cleanups.push(() => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        if (frame) cancelAnimationFrame(frame);
      });
    }

    return () => {
      cleanups.forEach((fn) => fn());
      root.classList.remove("site-motion");
      revealItems.forEach((el) => el.classList.remove("is-visible"));
      added();
    };
  }, [pathname, ready]);

  return null;
}
