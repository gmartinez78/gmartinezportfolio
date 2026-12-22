"use client";

import Link from "@/components/locale-link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CookieSettingsButton, consentCopy } from "@/components/consent-banner";
import { useLanguage, type Language } from "@/lib/i18n/language-context";
import { withBasePath } from "@/lib/site";

type Section = { title: string; body: string[] };

const EMAIL = "greddysmartinez5@gmail.com";

const content: Record<Language, { eyebrow: string; title: string; updated: string; intro: string; sections: Section[]; changeTitle: string; changeBody: string; home: string }> = {
  en: {
    eyebrow: "privacy",
    title: "Privacy and cookies",
    updated: "Last updated: 4 December 2026",
    intro: "This is the personal site of Greddys Martinez, a product designer based in Málaga, Spain. I keep data collection small and only measure visits if you agree.",
    sections: [
      { title: "What I measure", body: [
        "I use Google Analytics 4 (Google Ireland Ltd.) to see which pages, articles and projects are visited and which links are clicked, for example the contact page, the resume download or the book links.",
        "Google Analytics only sets cookies (_ga and _ga_<id>) after you click Accept. If you reject, or haven't chosen yet, Google Consent Mode sends basic, cookieless signals without identifiers. Advertising features are turned off.",
        "The book shop has a separate analytics choice. No Google Analytics requests are made there until you accept. If you accept, I measure book page visits, campaign attribution and clicks on Amazon product links using the book and selected country, not the purchase itself. You can change this choice from the book shop footer.",
      ] },
      { title: "What is stored in your browser", body: [
        "Your cookie choice and your language preference are saved in your browser's local storage. During a visit, the site also remembers which link or campaign brought you here (session storage), so it can be added as a Source line if you write to me through the contact form.",
      ] },
      { title: "Contact form", body: [
        "The contact form doesn't send anything to a server. It opens your own email app with a prepared message, and you decide whether to send it.",
      ] },
      { title: "Hosting and third parties", body: [
        "The site is hosted on GitHub Pages, which may keep technical logs such as IP addresses for security. Google may process analytics data outside the EU under the EU-US Data Privacy Framework. Links to Amazon, LinkedIn and other sites follow those sites' own privacy policies.",
      ] },
      { title: "Your rights", body: [
        `You can ask me about, or ask me to delete, data related to you by writing to ${EMAIL}. You can also complain to the Spanish data protection authority (AEPD).`,
      ] },
    ],
    changeTitle: "Change your choice",
    changeBody: "You can accept or reject analytics at any time.",
    home: "Home",
  },
  es: {
    eyebrow: "privacidad",
    title: "Privacidad y cookies",
    updated: "Última actualización: 4 de diciembre de 2026",
    intro: "Esta es la web personal de Greddys Martinez, diseñadora de producto en Málaga, España. Recojo los mínimos datos posibles y solo mido las visitas si das tu consentimiento.",
    sections: [
      { title: "Qué mido", body: [
        "Uso Google Analytics 4 (Google Ireland Ltd.) para saber qué páginas, artículos y proyectos se visitan y qué enlaces se pulsan, por ejemplo la página de contacto, la descarga del CV o los enlaces a los libros.",
        "Google Analytics solo instala cookies (_ga y _ga_<id>) cuando pulsas Aceptar. Si rechazas, o aún no has elegido, el modo de consentimiento de Google envía señales básicas sin cookies ni identificadores. Las funciones publicitarias están desactivadas.",
        "La tienda de libros tiene una elección de analítica independiente. Allí no se envían solicitudes a Google Analytics hasta que aceptas. Si aceptas, mido las visitas a los libros, el origen de las campañas y los clics en productos de Amazon mediante el libro y el país seleccionado, no la compra. Puedes cambiar esta elección desde el pie de la tienda de libros.",
      ] },
      { title: "Qué se guarda en tu navegador", body: [
        "Tu elección sobre cookies y tu idioma se guardan en el almacenamiento local del navegador. Durante la visita, la web también recuerda qué enlace o campaña te trajo (almacenamiento de sesión), para añadirlo como línea \"Origen\" si me escribes desde el formulario de contacto.",
      ] },
      { title: "Formulario de contacto", body: [
        "El formulario no envía nada a ningún servidor. Abre tu propia aplicación de correo con un mensaje preparado y tú decides si enviarlo.",
      ] },
      { title: "Alojamiento y terceros", body: [
        "La web está alojada en GitHub Pages, que puede guardar registros técnicos como direcciones IP por seguridad. Google puede tratar datos de analítica fuera de la UE bajo el Marco de Privacidad de Datos UE-EE. UU. Los enlaces a Amazon, LinkedIn y otras webs siguen sus propias políticas de privacidad.",
      ] },
      { title: "Tus derechos", body: [
        `Puedes pedirme información sobre tus datos o su eliminación escribiendo a ${EMAIL}. También puedes reclamar ante la Agencia Española de Protección de Datos (AEPD).`,
      ] },
    ],
    changeTitle: "Cambiar tu elección",
    changeBody: "Puedes aceptar o rechazar la analítica en cualquier momento.",
    home: "Inicio",
  },
  de: {
    eyebrow: "datenschutz",
    title: "Datenschutz und Cookies",
    updated: "Zuletzt aktualisiert: 4. Dezember 2026",
    intro: "Dies ist die persönliche Website von Greddys Martinez, Produktdesignerin in Málaga, Spanien. Ich erhebe so wenige Daten wie möglich und messe Besuche nur mit deiner Zustimmung.",
    sections: [
      { title: "Was ich messe", body: [
        "Ich nutze Google Analytics 4 (Google Ireland Ltd.), um zu sehen, welche Seiten, Artikel und Projekte besucht und welche Links angeklickt werden, zum Beispiel die Kontaktseite, der Lebenslauf-Download oder die Buchlinks.",
        "Google Analytics setzt Cookies (_ga und _ga_<id>) erst, wenn du auf Akzeptieren klickst. Wenn du ablehnst oder noch nicht gewählt hast, sendet der Google-Einwilligungsmodus nur einfache Signale ohne Cookies und ohne Kennungen. Werbefunktionen sind deaktiviert.",
        "Der Buchshop hat eine eigene Analyse-Einwilligung. Dort werden vor deiner Zustimmung keine Google-Analytics-Anfragen gesendet. Bei Zustimmung erfasse ich Buchseitenbesuche, Kampagnenherkunft und Klicks auf Amazon-Produktlinks anhand des Buchs und des gewählten Landes, nicht den Kauf selbst. Du kannst diese Auswahl in der Fußzeile des Buchshops ändern.",
      ] },
      { title: "Was in deinem Browser gespeichert wird", body: [
        "Deine Cookie-Auswahl und deine Sprache werden im lokalen Speicher deines Browsers gespeichert. Während eines Besuchs merkt sich die Website außerdem, welcher Link oder welche Kampagne dich hergeführt hat (Sitzungsspeicher), damit dies als \"Source\"-Zeile ergänzt werden kann, wenn du mir über das Kontaktformular schreibst.",
      ] },
      { title: "Kontaktformular", body: [
        "Das Kontaktformular sendet nichts an einen Server. Es öffnet dein eigenes E-Mail-Programm mit einer vorbereiteten Nachricht, und du entscheidest, ob du sie sendest.",
      ] },
      { title: "Hosting und Dritte", body: [
        "Die Website wird auf GitHub Pages gehostet, das aus Sicherheitsgründen technische Protokolle wie IP-Adressen speichern kann. Google kann Analysedaten auf Grundlage des EU-US Data Privacy Framework außerhalb der EU verarbeiten. Für Links zu Amazon, LinkedIn und anderen Websites gelten deren eigene Datenschutzerklärungen.",
      ] },
      { title: "Deine Rechte", body: [
        `Du kannst Auskunft über deine Daten oder deren Löschung verlangen, indem du an ${EMAIL} schreibst. Außerdem kannst du dich bei der spanischen Datenschutzbehörde (AEPD) beschweren.`,
      ] },
    ],
    changeTitle: "Auswahl ändern",
    changeBody: "Du kannst die Analyse jederzeit akzeptieren oder ablehnen.",
    home: "Startseite",
  },
};

export default function PrivacyPage() {
  const { language } = useLanguage();
  const copy = content[language] ?? content.en;

  return (
    <main className="min-h-screen bg-[#fbf9fa] text-[#141114] lg:my-2 lg:mr-2 lg:overflow-clip lg:rounded-[28px] lg:border lg:border-[#e5eef7] lg:shadow-[0_10px_34px_rgba(14,41,81,0.06)]">
      <SiteHeader variant="transparent" />
      <div className="mx-auto max-w-[1280px] px-6 pb-20 pt-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-3 text-sm text-[#6b7280]">
          <Link href={withBasePath("/")} className="hover:text-[#1183D0]">{copy.home}</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#141114]" aria-current="page">{consentCopy[language]?.privacy ?? "Privacy"}</span>
        </nav>
        <div className="mt-12 max-w-[760px]">
          <span className="inline-flex rounded-full bg-[#f8df36] px-4 py-2 text-xs font-bold lowercase tracking-[0.12em] text-[#141114]">{copy.eyebrow}</span>
          <h1 className="mt-6 text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[0.95] tracking-[-0.055em]">{copy.title}</h1>
          <p className="mt-4 text-sm text-[#6b7280]">{copy.updated}</p>
          <p className="mt-7 text-lg leading-8 text-[#5c5960]">{copy.intro}</p>

          {copy.sections.map((section) => (
            <section key={section.title} className="mt-10">
              <h2 className="text-2xl font-semibold tracking-[var(--ui-tracking-heading)] text-[#0e2951]">{section.title}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-base leading-7 text-[var(--ui-color-text-body)]">{paragraph}</p>
              ))}
            </section>
          ))}

          <section aria-labelledby="privacy-change-heading" className="mt-12 rounded-[18px] border border-[#d7e8f7] bg-[#f5f9fd] p-6 sm:p-8">
            <h2 id="privacy-change-heading" className="text-2xl font-semibold tracking-[var(--ui-tracking-heading)] text-[#141114]">{copy.changeTitle}</h2>
            <p className="mt-3 text-base leading-7 text-[var(--ui-color-text-body)]">{copy.changeBody}</p>
            <CookieSettingsButton className="mt-5 inline-flex min-h-11 items-center rounded-full bg-[#0e2951] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0E6FB4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1183D0]" />
          </section>
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}

