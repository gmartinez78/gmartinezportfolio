"use client";

import { useEffect } from "react";

const GROUP_IDS = ["saas-product", "landing-page", "ux-audit", "process-audit", "ai-implementation", "brand-identity", "process", "faq"];

function parseValue(text: string) {
  const match = text.match(/^([^\d]*)([\d.,]+)(.*)$/);
  if (!match) return null;
  const [, prefix, digits, suffix] = match;
  const hasComma = digits.includes(",");
  const target = Number(digits.replace(/,/g, ""));
  if (!Number.isFinite(target)) return null;
  return { prefix, suffix, target, hasComma };
}

function formatValue(n: number, hasComma: boolean) {
  const rounded = Math.round(n);
  return hasComma ? rounded.toLocaleString("en-US") : String(rounded);
}

export function ServicesMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-services-root]");
    if (!root) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cleanups: (() => void)[] = [];

    // FAQ accordion: animate both opening and closing.
    const faqItems = Array.from(root.querySelectorAll<HTMLDetailsElement>("details.svc-faq"));
    faqItems.forEach((details) => {
      const summary = details.querySelector("summary");
      const panel = details.querySelector<HTMLElement>(".svc-faq-panel");
      if (!summary || !panel) return;
      let animation: Animation | null = null;

      const onClick = (event: MouseEvent) => {
        if (reduceQuery.matches || typeof panel.animate !== "function") return;
        event.preventDefault();
        animation?.cancel();
        const isOpen = details.open && !details.dataset.closing;
        const startHeight = panel.getBoundingClientRect().height;

        if (isOpen) {
          details.dataset.closing = "true";
          animation = panel.animate(
            [{ height: `${startHeight}px` }, { height: "0px" }],
            { duration: 320, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
          );
          animation.onfinish = () => {
            details.open = false;
            delete details.dataset.closing;
            panel.style.height = "";
          };
        } else {
          delete details.dataset.closing;
          details.open = true;
          const endHeight = panel.getBoundingClientRect().height;
          animation = panel.animate(
            [{ height: `${startHeight}px` }, { height: `${endHeight}px` }],
            { duration: 360, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
          );
          animation.onfinish = () => {
            panel.style.height = "";
          };
        }
      };
      summary.addEventListener("click", onClick);
      cleanups.push(() => summary.removeEventListener("click", onClick));
    });

    if (reduceQuery.matches || !("IntersectionObserver" in window)) {
      return () => cleanups.forEach((fn) => fn());
    }

    root.classList.add("svc-motion");

    // Scroll reveal.
    const revealItems = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    revealItems.forEach((el) => {
      // Anything already on screen at load reveals right away.
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) el.classList.add("is-visible");
      revealObserver.observe(el);
    });
    cleanups.push(() => revealObserver.disconnect());

    // Proof numbers count up once.
    const counters = Array.from(root.querySelectorAll<HTMLElement>("[data-count]"));
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          counterObserver.unobserve(el);
          const parsed = parseValue(el.dataset.count ?? "");
          const output = el.querySelector<HTMLElement>("[data-count-value]");
          if (!parsed || !output) return;
          const duration = 1400;
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            output.textContent = parsed.prefix + formatValue(parsed.target * eased, parsed.hasComma) + parsed.suffix;
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.5 },
    );
    counters.forEach((el) => counterObserver.observe(el));
    cleanups.push(() => counterObserver.disconnect());

    // Scroll-linked: process progress, collage parallax, sticky nav state.
    const steps = root.querySelector<HTMLElement>(".svc-steps");
    const stepItems = steps ? Array.from(steps.querySelectorAll<HTMLElement>(".svc-step")) : [];
    const parallaxItems = Array.from(root.querySelectorAll<HTMLElement>("[data-parallax]"));
    const groupNav = root.querySelector<HTMLElement>(".svc-groupnav");
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;

      if (steps) {
        const rect = steps.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (vh * 0.8 - rect.top) / (rect.height + vh * 0.25)));
        steps.style.setProperty("--progress", progress.toFixed(3));
        stepItems.forEach((item, i) => {
          item.classList.toggle("is-active", progress >= (i + 0.35) / stepItems.length);
        });
      }

      parallaxItems.forEach((el) => {
        const speed = Number(el.dataset.parallax ?? 0);
        const rect = el.parentElement?.getBoundingClientRect() ?? el.getBoundingClientRect();
        const offset = (rect.top + rect.height / 2 - vh / 2) * speed;
        el.style.setProperty("--parallax-y", `${(-offset).toFixed(1)}px`);
      });

      if (groupNav) {
        const stuckTop = parseFloat(getComputedStyle(groupNav).top) || 0;
        groupNav.classList.toggle("is-stuck", groupNav.getBoundingClientRect().top <= stuckTop + 0.5 && window.scrollY > 0);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    });

    // Active section in the sticky group nav.
    const navLinks = groupNav ? Array.from(groupNav.querySelectorAll<HTMLAnchorElement>("a[href^='#']")) : [];
    const setActive = (id: string | null) => {
      navLinks.forEach((link) => {
        if (id && link.getAttribute("href") === `#${id}`) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    };
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive((visible.target as HTMLElement).id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );
    GROUP_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });
    cleanups.push(() => sectionObserver.disconnect());

    return () => {
      cleanups.forEach((fn) => fn());
      root.classList.remove("svc-motion");
    };
  }, []);

  return null;
}
