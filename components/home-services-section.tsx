import Link from "@/components/locale-link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Heading } from "@/components/ui/heading";
import { withBasePath } from "@/lib/site";
import { getServicesCopy } from "@/app/services/services-copy";
import { ServiceMockup } from "@/components/service-mockups";

/** Homepage "Services" section, placed above the GitHub activity section. */
export function HomeServicesSection({ language }: { language: string }) {
  const es = language === "es";
  const copy = getServicesCopy(es ? "es" : "en");
  const services = copy.groups.flatMap((group) => group.services);
  const base = "/services/";

  return (
    <section
      id="services"
      aria-labelledby="home-services-title"
      className="bg-[#fcfafc] px-6 py-16 md:px-16 md:py-20 xl:px-30"
    >
      <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-[680px]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#1183D0]">
              {es ? "Servicios" : "Services"}
            </p>
            <Heading id="home-services-title" as="h2" variant="section" className="mt-3 text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.02] text-[#141114]">
              {es ? "Cómo puedo ayudar a" : "How I can help"}<br />
              <span className="font-playfair font-normal italic text-[#1183D0]">{es ? "tu equipo." : "your team."}</span>
            </Heading>
            <p className="mt-4 max-w-[600px] text-base leading-[1.65] text-[#5c5961]">
              {es
                ? "Diseño de producto, webs, auditorías e IA, de la idea al lanzamiento."
                : "Product design, websites, audits and AI, from idea to launch."}
            </p>
          </div>
          <Link
            href={withBasePath("/services/")}
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0e2951] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0E6FB4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1183D0]"
          >
            {es ? "Ver todos los servicios" : "See all services"}
            <ArrowRight aria-hidden="true" className="site-arrow size-4" />
          </Link>
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <li key={service.id}>
              <Link
                href={withBasePath(base + "#" + service.id)}
                data-mk-card=""
                className="group site-card flex h-full flex-col overflow-hidden rounded-[22px] border border-[#e5e1e8] bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1183D0]"
              >
                <span className="site-card-media relative block aspect-[16/9] overflow-hidden bg-[#f4f7fb]">
                  <ServiceMockup id={service.id} locale={es ? "es" : "en"} />
                </span>
                <span className="flex flex-1 flex-col p-5 sm:p-6">
                  <span className="flex items-center gap-2.5">
                    <span aria-hidden="true" className="font-playfair text-xl italic leading-none text-[#e9608a]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span aria-hidden="true" className="h-[3px] w-8 rounded-full bg-[#f8df36]" />
                  </span>
                  <span className="mt-3 block text-[20px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#0e2951]">
                    {service.title}
                  </span>
                  <span className="mt-2 block text-[15px] leading-[1.6] text-[#5c5961]">{service.summary}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-[#1183D0]">
                    {es ? "Ver servicio" : "View service"}
                    <ArrowUpRight aria-hidden="true" className="site-arrow site-arrow-up size-4 transition-transform" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
