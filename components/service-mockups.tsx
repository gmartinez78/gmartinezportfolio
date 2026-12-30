"use client";

import { useEffect, useRef } from "react";
import { withBasePath } from "@/lib/site";
import "./service-mockups.css";

type Locale = "en" | "es";

const COPY = {
  en: {
    overview: "Overview", projects: "Projects", reports: "Reports", customers: "Customers",
    search: "Search…", revenue: "Revenue", users: "Active users", conv: "Conversion",
    weekly: "Weekly activity", thisWeek: "This week", lastWeek: "Last week",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    tipDay: "Thu",
    nav: ["Product", "Work", "Pricing", "Contact"],
    heroTitle: "Design that", heroAccent: "converts.",
    heroText: "Landing pages designed in Figma and built in React, ready to launch.",
    cta: "Book a call", cta2: "See work",
    trusted: "Trusted by growing teams",
    features: "Everything you need to launch",
    feats: ["Clear message", "Fast on mobile", "Ready to launch"],
    featText: ["A headline visitors understand in seconds.", "Loads fast and reads well on any phone.", "Built in React, easy to edit later."],
    plans: "Simple pricing", planNames: ["Starter", "Growth"], planPrices: ["€900", "€1,800"],
    quote: "“Clear, fast and easy to use.”", quoteBy: "— Marta, founder",
    auditTitle: "Accessibility audit", auditUrl: "shop.example.com/checkout",
    contrast: "Contrast", fail: "Fail", pass: "Pass",
    score: "A11y score", issues: ["Low contrast text", "Missing alt text", "Focus not visible"],
    fixed: "Fixed",
    pageNav: ["Shop", "About", "Contact"], pageTitle: "Summer collection",
    pageText: "New arrivals in linen and cotton, made to last.", pageLink: "See details",
    flowTitle: "Order approval workflow",
    flow: ["Request", "Review", "Approval", "Delivery"], flowMeta: ["Form", "2 days", "5 days", "1 day"],
    bottleneck: "Bottleneck", ai: "AI", aiStep: "AI draft", automated: "Automated",
    agentName: "Support agent", online: "Online",
    prompt: "Summarize this week's support tickets",
    thinking: "Thinking", tools: ["Read 128 tickets", "Group by topic", "Draft summary"],
    answerTitle: "3 themes found this week",
    answerRows: [["Billing", "42%"], ["Login", "31%"], ["Exports", "18%"]],
    tags: ["Logo", "Deck", "AI visuals"],
    slides: ["Brand direction", "Quarterly review", "Launch story"],
    slideSub: ["Logo, colour and type", "Results and next steps", "Campaign visuals"],
    brand: "Studio",
  },
  es: {
    overview: "Resumen", projects: "Proyectos", reports: "Informes", customers: "Clientes",
    search: "Buscar…", revenue: "Ingresos", users: "Usuarios activos", conv: "Conversión",
    weekly: "Actividad semanal", thisWeek: "Esta semana", lastWeek: "Semana pasada",
    days: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
    tipDay: "Jue",
    nav: ["Producto", "Trabajo", "Precios", "Contacto"],
    heroTitle: "Diseño que", heroAccent: "convierte.",
    heroText: "Landing pages diseñadas en Figma y desarrolladas en React, listas para lanzar.",
    cta: "Reserva una llamada", cta2: "Ver trabajos",
    trusted: "Equipos en crecimiento confían en nosotros",
    features: "Todo lo que necesitas para lanzar",
    feats: ["Mensaje claro", "Rápida en móvil", "Lista para lanzar"],
    featText: ["Un titular que se entiende en segundos.", "Carga rápido y se lee bien en cualquier móvil.", "Hecha en React, fácil de editar después."],
    plans: "Precios sencillos", planNames: ["Inicial", "Crecimiento"], planPrices: ["900 €", "1.800 €"],
    quote: "“Clara, rápida y fácil de usar.”", quoteBy: "— Marta, fundadora",
    auditTitle: "Auditoría de accesibilidad", auditUrl: "tienda.example.com/pago",
    contrast: "Contraste", fail: "Falla", pass: "Pasa",
    score: "Puntuación a11y", issues: ["Texto con poco contraste", "Falta texto alternativo", "Foco no visible"],
    fixed: "Corregido",
    pageNav: ["Tienda", "Nosotros", "Contacto"], pageTitle: "Colección de verano",
    pageText: "Novedades en lino y algodón, hechas para durar.", pageLink: "Ver detalles",
    flowTitle: "Flujo de aprobación de pedidos",
    flow: ["Solicitud", "Revisión", "Aprobación", "Entrega"], flowMeta: ["Formulario", "2 días", "5 días", "1 día"],
    bottleneck: "Cuello de botella", ai: "IA", aiStep: "Borrador IA", automated: "Automatizado",
    agentName: "Agente de soporte", online: "En línea",
    prompt: "Resume los tickets de soporte de esta semana",
    thinking: "Pensando", tools: ["Leer 128 tickets", "Agrupar por tema", "Redactar resumen"],
    answerTitle: "3 temas encontrados esta semana",
    answerRows: [["Facturación", "42%"], ["Acceso", "31%"], ["Exportaciones", "18%"]],
    tags: ["Logo", "Deck", "Imágenes IA"],
    slides: ["Dirección de marca", "Revisión trimestral", "Historia de lanzamiento"],
    slideSub: ["Logo, color y tipografía", "Resultados y próximos pasos", "Imágenes de campaña"],
    brand: "Estudio",
  },
} as const;

type T = (typeof COPY)[Locale];

/* ---------- shared chrome ---------- */
function Cursor({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 28" className={`mk-cursor ${className}`}>
      <path d="M2.2 1.6v21.2l5.3-5.1 3.6 8.1 3.6-1.6-3.6-7.9h7.3z" fill="#000" stroke="#fff" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

function Check({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className={`mk-check ${className}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 8.5l3 3 6-6.5" />
    </svg>
  );
}

function Icon({ d, className = "" }: { d: string; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`mk-icon ${className}`} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}
const I = {
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  folder: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
  bell: "M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0",
  lock: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
  msg: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  zap: "M13 2L3 14h9l-1 8 10-12h-9z",
  phone: "M12 18h.01M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z",
  send: "M22 2L11 13M22 2l-7 20-4-9-9-4z",
  file: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h6",
  layers: "M12 2L2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  spark: "M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z",
  eye: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
  warn: "M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01",
};

function BrowserBar({ url }: { url: string }) {
  return (
    <div className="mk-browser-bar">
      <span className="mk-tl mk-tl-r" /><span className="mk-tl mk-tl-y" /><span className="mk-tl mk-tl-g" />
      <span className="mk-nav-arrows"><i>‹</i><i>›</i></span>
      <span className="mk-url"><Icon d={I.lock} className="mk-lock" />{url}</span>
      <span className="mk-bar-spacer" />
    </div>
  );
}

function StatusBar() {
  return (
    <div className="mk-status-bar">
      <span className="mk-sb-time">9:41</span>
      <span className="mk-island" />
      <span className="mk-sb-icons">
        <svg viewBox="0 0 18 12" className="mk-sb-sig"><rect x="0" y="8" width="3" height="4" rx="0.8" /><rect x="5" y="5.5" width="3" height="6.5" rx="0.8" /><rect x="10" y="3" width="3" height="9" rx="0.8" /><rect x="15" y="0" width="3" height="12" rx="0.8" /></svg>
        <svg viewBox="0 0 16 12" className="mk-sb-wifi"><path d="M8 11.2l-2-2.3a3 3 0 0 1 4 0zM3.6 6.6a6.5 6.5 0 0 1 8.8 0M1 3.8a10.3 10.3 0 0 1 14 0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        <span className="mk-sb-batt"><i /></span>
      </span>
    </div>
  );
}

/* 1. Product & SaaS: dashboard in a browser frame */
function SaasMockup({ t }: { t: T }) {
  const nav = [
    [t.overview, I.grid], [t.projects, I.folder], [t.reports, I.chart], [t.customers, I.users],
  ] as const;
  return (
    <div className="mk mk-saas">
      <div className="mk-browser mk-saas-browser">
        <BrowserBar url="app.northstar.example/overview" />
        <div className="mk-saas-body">
          <div className="mk-saas-side">
            <span className="mk-saas-brand"><span className="mk-saas-logo"><Icon d={I.layers} /></span>Northstar</span>
            {nav.map(([l, d], i) => (
              <span key={l} className={`mk-saas-nav ${i === 0 ? "is-active" : ""}`}><Icon d={d} />{l}</span>
            ))}
            <span className="mk-saas-user"><span className="mk-avatar mk-avatar-a">LM</span><span className="mk-saas-user-name">Laura M.<small>Admin</small></span></span>
          </div>
          <div className="mk-saas-main">
            <div className="mk-saas-top">
              <span className="mk-saas-h">{t.overview}</span>
              <span className="mk-saas-search"><Icon d={I.search} />{t.search}</span>
              <span className="mk-saas-bell"><Icon d={I.bell} /></span>
              <span className="mk-avatar mk-avatar-b">JR</span>
            </div>
            <div className="mk-saas-kpis">
              <div className="mk-kpi">
                <span className="mk-kpi-label">{t.revenue}</span>
                <span className="mk-kpi-value mk-kpi-rev"><span className="mk-rev-a">$38,240</span><span className="mk-rev-b">$48,620</span></span>
                <span className="mk-kpi-delta">▲ 12.4%</span>
              </div>
              <div className="mk-kpi">
                <span className="mk-kpi-label">{t.users}</span>
                <span className="mk-kpi-value">2,418</span>
                <span className="mk-kpi-delta">▲ 3.1%</span>
              </div>
              <div className="mk-kpi">
                <span className="mk-kpi-label">{t.conv}</span>
                <span className="mk-kpi-value">6.4%</span>
                <span className="mk-kpi-delta mk-kpi-delta-down">▼ 0.3%</span>
              </div>
            </div>
            <div className="mk-saas-chart">
              <div className="mk-chart-head">
                <span>{t.weekly}</span>
                <span className="mk-tabs">
                  <span className="mk-tab mk-tab-a">{t.thisWeek}</span>
                  <span className="mk-tab mk-tab-b">{t.lastWeek}</span>
                </span>
              </div>
              <div className="mk-chart-plot">
                <svg viewBox="0 0 300 90" className="mk-chart-svg" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="mkArea8" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0" stopColor="#1183D0" stopOpacity="0.26" />
                      <stop offset="1" stopColor="#1183D0" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {[12, 36, 60, 84].map((y) => <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#e6edf5" strokeWidth="1" />)}
                  <path className="mk-area" d="M0 70 C25 64 38 42 64 46 S110 70 128 54 S172 20 192 28 S236 42 256 30 S286 18 300 20 L300 90 L0 90 Z" fill="url(#mkArea8)" />
                  <path className="mk-line" d="M0 70 C25 64 38 42 64 46 S110 70 128 54 S172 20 192 28 S236 42 256 30 S286 18 300 20" fill="none" stroke="#1183D0" strokeWidth="2.5" strokeLinecap="round" pathLength={1} vectorEffect="non-scaling-stroke" />
                  <path className="mk-line mk-line-b" d="M0 78 C25 74 42 62 68 64 S112 76 132 68 S176 46 196 50 S238 58 258 52 S288 42 300 42" fill="none" stroke="#e9608a" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round" pathLength={1} vectorEffect="non-scaling-stroke" />
                </svg>
                <span className="mk-chart-tip"><b>{t.tipDay}</b> 6,240</span>
              </div>
              <div className="mk-chart-days">{t.days.map((d) => <span key={d}>{d}</span>)}</div>
            </div>
          </div>
        </div>
        <Cursor className="mk-saas-cursor" />
        <span className="mk-click mk-saas-click" />
      </div>
    </div>
  );
}

/* 2. Landing page in a phone, auto-scrolling */
function LandingPage({ t, dup }: { t: T; dup?: boolean }) {
  return (
    <div className="mk-lp" aria-hidden={dup || undefined}>
      <div className="mk-lp-nav">
        <span className="mk-lp-logo"><i />{t.brand}</span>
        <span className="mk-lp-burger"><i /><i /></span>
      </div>
      <div className="mk-lp-hero">
        <span className="mk-lp-title">{t.heroTitle}<br /><em>{t.heroAccent}</em></span>
        <span className="mk-lp-text">{t.heroText}</span>
        <span className="mk-lp-btns"><span className="mk-lp-cta">{t.cta}</span><span className="mk-lp-cta2">{t.cta2}</span></span>
      </div>
      <div className="mk-lp-shot">
        <img src={withBasePath("/images/services/mug-shop.webp")} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="mk-lp-trust">
        <span className="mk-lp-avs"><i className="mk-avatar mk-avatar-a">AM</i><i className="mk-avatar mk-avatar-b">JR</i><i className="mk-avatar mk-avatar-c">SK</i></span>
        {t.trusted}
      </div>
      <div className="mk-lp-feats">
        <span className="mk-lp-h">{t.features}</span>
        {t.feats.map((f, i) => (
          <span key={f} className="mk-lp-feat"><i className={`mk-lp-ico mk-lp-ico-${i}`}><Icon d={[I.msg, I.phone, I.zap][i]} /></i><span><b>{f}</b><small>{t.featText[i]}</small></span></span>
        ))}
      </div>
      <div className="mk-lp-plans">
        <span className="mk-lp-h">{t.plans}</span>
        <span className="mk-lp-plan-row">{t.planNames.map((p, i) => <span key={p} className={`mk-lp-plan ${i === 1 ? "is-hot" : ""}`}><small>{p}</small><b>{t.planPrices[i]}</b></span>)}</span>
      </div>
      <div className="mk-lp-quote"><span className="mk-stars">★★★★★</span>{t.quote}<small>{t.quoteBy}</small></div>
    </div>
  );
}

function LandingMockup({ t }: { t: T }) {
  return (
    <div className="mk mk-landing">
      <div className="mk-browser mk-lp-browser">
        <BrowserBar url="studio.example.com" />
        <div className="mk-lp-browser-view">
          <div className="mk-lp-desk">
            <div className="mk-lp-nav"><span className="mk-lp-logo"><i />{t.brand}</span><span className="mk-lp-links">{t.nav.map((n) => <i key={n}>{n}</i>)}</span><span className="mk-lp-navcta">{t.cta}</span></div>
            <div className="mk-lp-desk-hero">
              <span className="mk-lp-desk-copy">
                <span className="mk-lp-title">{t.heroTitle} <em>{t.heroAccent}</em></span>
                <span className="mk-lp-text">{t.heroText}</span>
                <span className="mk-lp-btns"><span className="mk-lp-cta">{t.cta}</span><span className="mk-lp-cta2">{t.cta2}</span></span>
              </span>
              <span className="mk-lp-desk-img"><img src={withBasePath("/images/services/mug-shop.webp")} alt="" loading="lazy" decoding="async" /></span>
            </div>
            <div className="mk-lp-desk-cards">{t.feats.map((f, i) => <span key={f}><i className={`mk-lp-ico mk-lp-ico-${i}`}><Icon d={[I.msg, I.phone, I.zap][i]} /></i>{f}</span>)}</div>
          </div>
        </div>
      </div>
      <div className="mk-phone mk-lp-phone">
        <div className="mk-phone-screen">
          <StatusBar />
          <div className="mk-lp-view">
            <div className="mk-lp-scroll">
              <LandingPage t={t} />
              <LandingPage t={t} dup />
            </div>
          </div>
          <span className="mk-home-ind" />
        </div>
      </div>
    </div>
  );
}

/* 3. UX & accessibility audit panel */
function AuditMockup({ t }: { t: T }) {
  return (
    <div className="mk mk-audit">
      <div className="mk-browser mk-audit-panel">
        <BrowserBar url={t.auditUrl} />
        <div className="mk-audit-body">
          <div className="mk-panel-head">
            <span className="mk-panel-title"><Icon d={I.eye} />{t.auditTitle}</span>
            <span className="mk-wcag">WCAG 2.2 AA</span>
          </div>
          <div className="mk-audit-grid">
            <div className="mk-audit-page">
              <span className="mk-ap-nav"><b>{t.brand}</b><span>{t.pageNav.map((n) => <i key={n}>{n}</i>)}</span></span>
              <span className="mk-ap-title">{t.pageTitle}</span>
              <span className="mk-ap-text">{t.pageText}</span>
              <span className="mk-ap-link">{t.pageLink}</span>
              <span className="mk-audit-btn">{t.cta}</span>
              <span className="mk-audit-img"><img src={withBasePath("/images/services/mug-shop.webp")} alt="" loading="lazy" decoding="async" /></span>
              <span className="mk-marker mk-marker-1">1</span>
              <span className="mk-marker mk-marker-2">2</span>
              <span className="mk-marker mk-marker-3">3</span>
              <span className="mk-focus-ring" />
            </div>
            <div className="mk-audit-side">
              <div className="mk-contrast">
                <span className="mk-mini-label">{t.contrast}</span>
                <span className="mk-contrast-sample">Aa</span>
                <span className="mk-contrast-state">
                  <span className="mk-state-fail">{t.fail} · 2.8:1</span>
                  <span className="mk-state-pass"><Check />{t.pass} · 7.4:1</span>
                </span>
              </div>
              <ul className="mk-issues">
                {t.issues.map((s, i) => (
                  <li key={s} className={`mk-issue mk-issue-${i + 1}`}><span className="mk-issue-n">{i + 1}</span><span>{s}</span><Check className="mk-issue-check" /></li>
                ))}
              </ul>
              <div className="mk-score">
                <span className="mk-mini-label">{t.score}</span>
                <span className="mk-score-num">
                  {["62", "71", "83", "96"].map((n, i) => <span key={n} className={`mk-score-v mk-score-${i}`}>{n}</span>)}
                </span>
                <span className="mk-score-bar"><i /></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 4. Process flow */
function ProcessMockup({ t }: { t: T }) {
  const icons = [I.file, I.search, I.clock, I.send];
  const owners = [["mk-avatar-a", "AM"], ["mk-avatar-b", "JR"], ["mk-avatar-c", "SK"], ["mk-avatar-d", "LM"]];
  return (
    <div className="mk mk-process">
      <div className="mk-panel mk-flow-panel">
        <div className="mk-panel-head mk-flow-head">
          <span className="mk-panel-title"><Icon d={I.layers} />{t.flowTitle}</span>
          <span className="mk-flow-status">
            <span className="mk-status-a"><Icon d={I.warn} />{t.bottleneck}</span>
            <span className="mk-status-b"><Check />{t.automated}</span>
          </span>
        </div>
        <div className="mk-flow">
          {t.flow.map((label, i) => (
            <div key={label} className={`mk-node mk-node-${i}`}>
              <span className="mk-node-top"><span className="mk-node-ico"><Icon d={icons[i]} /><Check className="mk-node-check" /></span><span className={`mk-avatar ${owners[i][0]}`}>{owners[i][1]}</span></span>
              <span className="mk-node-label">{label}</span>
              <span className="mk-node-meta">{t.flowMeta[i]}</span>
              {i === 2 ? <span className="mk-flag">{t.bottleneck}</span> : null}
            </div>
          ))}
          <div className="mk-node mk-node-ai">
            <span className="mk-node-ico mk-ai-ico"><Icon d={I.spark} /></span>
            <span className="mk-node-label">{t.aiStep}<small>{t.ai}</small></span>
          </div>
          <span className="mk-edge mk-edge-0" /><span className="mk-edge mk-edge-1" /><span className="mk-edge mk-edge-2" />
          <span className="mk-edge mk-edge-ai-a" /><span className="mk-edge mk-edge-ai-b" />
        </div>
      </div>
    </div>
  );
}

/* 5. AI agent chat */
function AgentMockup({ t }: { t: T }) {
  return (
    <div className="mk mk-agent">
      <div className="mk-panel mk-chat">
        <div className="mk-panel-head">
          <span className="mk-agent-avatar"><Icon d={I.spark} /></span>
          <span className="mk-agent-id"><span className="mk-panel-title">{t.agentName}</span><small><i className="mk-online" />{t.online}</small></span>
          <span className="mk-avatar mk-avatar-b mk-chat-user">JR</span>
        </div>
        <div className="mk-chat-body">
          <div className="mk-msg mk-msg-user">
            <span className="mk-typebox">
              <span className="mk-typed">{t.prompt}</span>
              <span className="mk-caret" />
            </span>
          </div>
          <div className="mk-msg mk-msg-think">
            <span className="mk-agent-avatar mk-agent-avatar-sm"><Icon d={I.spark} /></span>
            <span>{t.thinking}</span><i /><i /><i />
          </div>
          <ul className="mk-tools">
            {t.tools.map((s, i) => (
              <li key={s} className={`mk-tool mk-tool-${i}`}><span className="mk-tool-ico"><span className="mk-spin" /><Check /></span>{s}</li>
            ))}
          </ul>
          <div className="mk-msg mk-msg-answer">
            <b>{t.answerTitle}</b>
            {t.answerRows.map(([k, v], i) => (
              <span key={k} className="mk-ans-row"><span>{k}</span><span className="mk-ans-bar"><i style={{ width: v }} className={`mk-ans-fill mk-ans-fill-${i}`} /></span><b>{v}</b></span>
            ))}
          </div>
        </div>
        <div className="mk-chat-input"><span>{locale_placeholder(t)}</span><span className="mk-send"><Icon d={I.send} /></span></div>
      </div>
    </div>
  );
}
function locale_placeholder(t: T) {
  return t.search === "Search…" ? "Ask the agent…" : "Pregunta al agente…";
}

/* 6. Brand, presentations & AI visuals */
function BrandMockup({ t }: { t: T }) {
  return (
    <div className="mk mk-brand">
      <div className="mk-slides">
        {t.slides.map((s, i) => (
          <div key={s} className={`mk-slide mk-slide-${i}`}>
            <span className="mk-slide-copy">
              <span className="mk-slide-kicker">{t.brand}</span>
              <span className="mk-slide-title">{s}</span>
              <span className="mk-slide-sub">{t.slideSub[i]}</span>
            </span>
            {i === 0 ? (
              <span className="mk-slide-brand">
                <span className="mk-slide-logo">S</span>
                <span className="mk-swatches"><i style={{ background: "#0e2951" }} /><i style={{ background: "#1183D0" }} /><i style={{ background: "#e9608a" }} /><i style={{ background: "#f8df36" }} /></span>
                <span className="mk-brand-type">Aa <em>Aa</em></span>
              </span>
            ) : i === 1 ? (
              <span className="mk-slide-bars">{[42, 60, 52, 78, 92].map((h, j) => <i key={j} style={{ height: h + "%" }} />)}</span>
            ) : (
              <span className="mk-slide-img"><img src={withBasePath("/images/services/mug-shop.webp")} alt="" loading="lazy" decoding="async" /></span>
            )}
            <span className="mk-slide-num">0{i + 1} / 03</span>
          </div>
        ))}
      </div>
      <div className="mk-phone mk-brand-phone">
        <div className="mk-phone-screen mk-brand-screen">
          <StatusBar />
          <span className="mk-brand-mark">S</span>
          <span className="mk-brand-word">{t.brand}</span>
          <span className="mk-brand-tag">Brand kit</span>
          <span className="mk-swatches"><i style={{ background: "#0e2951" }} /><i style={{ background: "#1183D0" }} /><i style={{ background: "#e9608a" }} /><i style={{ background: "#f8df36" }} /></span>
          <span className="mk-brand-type">Aa <em>Aa</em></span>
          <span className="mk-home-ind" />
        </div>
      </div>
      {t.tags.map((tag, i) => (
        <span key={tag} className={`mk-pill mk-pill-${i}`}><Icon d={[I.spark, I.layers, I.zap][i]} />{tag}</span>
      ))}
    </div>
  );
}

/** Moment (ms) of each loop used as the resting still frame. */
const STILL_TIME: Record<string, number> = {
  "saas-product": 5200,
  "landing-page": 5000,
  "ux-audit": 5600,
  "process-audit": 5200,
  "ai-implementation": 7600,
  "brand-identity": 4200,
};

export function ServiceMockup({ id, locale }: { id: string; locale: Locale }) {
  const ref = useRef<HTMLDivElement>(null);
  const t = COPY[locale];

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const card = el.closest<HTMLElement>("[data-mk-card]") ?? el;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hoverable = window.matchMedia("(hover: hover) and (pointer: fine)");
    const still = STILL_TIME[id] ?? 4500;
    let inView = false;
    let mostly = false;
    let hovered = false;
    let focused = false;
    let started = false;

    const anims = () => (typeof el.getAnimations === "function" ? el.getAnimations({ subtree: true }) : []);
    const apply = () => {
      const play = inView && (hoverable.matches ? hovered || focused : mostly);
      if (play) started = true;
      el.classList.toggle("is-held", !play);
      el.classList.toggle("is-offscreen", !inView);
    };
    // Resting frame: park the loop on a representative moment until the first play.
    const park = () => { if (!started && el.classList.contains("is-held")) anims().forEach((a) => { a.currentTime = still; }); };
    park();
    const raf = requestAnimationFrame(park);

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        mostly = entry.isIntersecting && entry.intersectionRatio >= 0.55;
        apply();
      },
      { threshold: [0, 0.55], rootMargin: "0px" },
    );
    io.observe(el);

    const onEnter = () => { hovered = true; apply(); };
    const onLeave = () => { hovered = false; apply(); };
    const onFocus = () => { focused = card.matches(":focus-within"); apply(); };
    const onMode = () => apply();
    card.addEventListener("pointerenter", onEnter);
    card.addEventListener("pointerleave", onLeave);
    card.addEventListener("focusin", onFocus);
    card.addEventListener("focusout", () => requestAnimationFrame(onFocus));
    hoverable.addEventListener("change", onMode);
    reduce.addEventListener("change", onMode);
    apply();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      card.removeEventListener("pointerenter", onEnter);
      card.removeEventListener("pointerleave", onLeave);
      card.removeEventListener("focusin", onFocus);
      hoverable.removeEventListener("change", onMode);
      reduce.removeEventListener("change", onMode);
    };
  }, [id]);

  let inner = null;
  if (id === "saas-product") inner = <SaasMockup t={t} />;
  else if (id === "landing-page") inner = <LandingMockup t={t} />;
  else if (id === "ux-audit") inner = <AuditMockup t={t} />;
  else if (id === "process-audit") inner = <ProcessMockup t={t} />;
  else if (id === "ai-implementation") inner = <AgentMockup t={t} />;
  else if (id === "brand-identity") inner = <BrandMockup t={t} />;
  if (!inner) return null;

  return (
    <div ref={ref} className={`mk-root mk-root-${id} is-held`} aria-hidden="true">
      {inner}
    </div>
  );
}
