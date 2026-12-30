"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, ArrowUpRight, Check, X } from "lucide-react";
import Link from "@/components/locale-link";
import { BookACallLink } from "@/components/book-a-call-link";
import { withBasePath } from "@/lib/site";
import type { Service, ServicesCopy } from "./services-copy";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ServiceDetailDialog({
  service,
  index,
  copy,
  onClose,
}: {
  service: Service;
  index: number;
  copy: ServicesCopy;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [shown, setShown] = useState(false);
  const [closing, setClosing] = useState(false);
  const closingRef = useRef(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const requestClose = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => onCloseRef.current(), reduce ? 0 : 220);
  };

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const raf = requestAnimationFrame(() => setShown(true));
    closeRef.current?.focus({ preventScroll: true });
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        requestClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement,
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !panelRef.current.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !panelRef.current.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const titleId = "svc-dialog-title-" + service.id;
  const state = closing ? "is-closing" : shown ? "is-open" : "";

  return createPortal(
    <div className={"svc-dialog-root " + state}>
      <div className="svc-dialog-backdrop" aria-hidden="true" onMouseDown={requestClose} />
      <div ref={panelRef} role="dialog" aria-modal="true" aria-labelledby={titleId} className="svc-dialog">
        <button ref={closeRef} type="button" onClick={requestClose} className="svc-dialog-close" aria-label={copy.dialogClose}>
          <X aria-hidden="true" className="size-5" />
        </button>
        <div className="svc-dialog-scroll">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="inline-flex size-9 items-center justify-center rounded-full bg-[#fdeaf0] font-playfair text-lg italic leading-none text-[#e9608a]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span aria-hidden="true" className="h-[3px] w-8 rounded-full bg-[#f8df36]" />
          </div>
          <h2 id={titleId} className="mt-4 text-[26px] font-semibold leading-[1.1] tracking-[-0.035em] text-[#0e2951] sm:text-[30px]">
            {service.title}
          </h2>
          <p className="mt-1.5 font-playfair text-lg italic text-[#1183D0]">{service.accent}</p>
          <p className="mt-4 text-[16px] leading-[1.7] text-[#4a4850]">{service.description}</p>

          <h3 className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#0e2951]">{copy.includedLabel}</h3>
          <ul className="mt-3 grid gap-2.5 sm:grid-cols-2 sm:gap-x-6">
            {service.included.map((item) => (
              <li key={item} className="flex gap-2.5 text-[15px] leading-[1.5] text-[#3c3e3f]">
                <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#1183D0]" strokeWidth={2.4} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          {service.note ? <p className="mt-4 text-sm leading-[1.6] text-[#74666c]">{service.note}</p> : null}

          <h3 className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#0e2951]">{copy.dialogProcessLabel}</h3>
          <ol className="mt-3 grid gap-3 sm:grid-cols-2 sm:gap-x-6">
            {copy.steps.map((step, i) => (
              <li key={step.title} className="flex gap-3">
                <span aria-hidden="true" className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-[#0e2951] text-xs font-semibold text-white">{i + 1}</span>
                <span>
                  <span className="block text-[15px] font-semibold text-[#0e2951]">{step.title}</span>
                  <span className="mt-0.5 block text-sm leading-[1.55] text-[#5c5961]">{step.text}</span>
                </span>
              </li>
            ))}
          </ol>

          {service.proof ? (
            <p className="mt-6 rounded-2xl bg-[#fff8d6] px-4 py-3 text-sm leading-[1.55] text-[#141114]">
              <span className="font-semibold">{copy.dialogResultLabel}: </span>
              {service.proof}
            </p>
          ) : null}

          {service.cases?.length ? (
            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0e2951]">{copy.relatedLabel}</h3>
              <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5">
                {service.cases.map((item) => (
                  <li key={item.href}>
                    <Link href={withBasePath(item.href)} className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-[#1183D0] underline-offset-4 hover:underline">
                      {item.label}
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
        <div className="svc-dialog-foot flex flex-wrap items-center gap-3 border-t border-[#ece7ee] bg-white px-5 py-4 sm:px-8">
          <BookACallLink className="group inline-flex items-center gap-2 rounded-full bg-[#1183D0] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0e2951] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1183D0]">
            {copy.bookCall}
            <ArrowRight aria-hidden="true" className="size-4" />
          </BookACallLink>
          <Link
            href={withBasePath("/contact/")}
            className="inline-flex items-center gap-2 rounded-full border border-[#0e2951]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#0e2951] transition-colors hover:border-[#1183D0] hover:text-[#0E6FB4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1183D0]"
          >
            {copy.dialogContact}
          </Link>
        </div>
      </div>
    </div>,
    document.body,
  );
}
