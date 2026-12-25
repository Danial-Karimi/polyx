import { BrainCircuit, CodeXml, Globe, PenTool, Server } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { SpotlightCard } from "@/components/animations/spotlight-card";
import { SectionLabel } from "@/components/section-label";
import {
  BrowserVisual,
  InfraVisual,
  NodesVisual,
  ProductVisual,
  TerminalVisual,
} from "@/components/service-visuals";
import { SERVICES, type Service } from "@/lib/content";

const SERVICE_ICONS = {
  web: Globe,
  ai: BrainCircuit,
  software: CodeXml,
  product: PenTool,
  infrastructure: Server,
} as const;

const LATIN_TAG = /^[\x20-\x7E]+$/;

function ServiceCopy({ service }: { service: Service }) {
  const Icon = SERVICE_ICONS[service.id];
  return (
    <>
      <span className="icon-tile">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <h3
        id={`service-${service.id}`}
        className="mt-5 text-[1.3rem] font-extrabold leading-[1.55] sm:text-[1.45rem]"
      >
        {service.title}
      </h3>
      <p className="mt-3 text-[0.95rem] leading-[2] text-muted">{service.summary}</p>
      <ul className="mt-5 flex flex-wrap gap-1.5">
        {service.tags.map((tag) => (
          <li
            key={tag}
            className="chip"
            {...(LATIN_TAG.test(tag) ? { lang: "en", translate: "no" } : {})}
          >
            {tag}
          </li>
        ))}
      </ul>
    </>
  );
}

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="section-gradient relative overflow-hidden border-y border-line/70 py-20 sm:py-24 lg:py-32"
    >
      <div className="container-page relative">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <Reveal className="lg:col-span-7">
            <SectionLabel>خدمات</SectionLabel>
            <h2
              id="services-title"
              className="mt-5 text-[clamp(1.85rem,3.6vw,2.85rem)] font-extrabold leading-[1.45]"
            >
              از ایده تا محصول؛ بخش‌هایی که کنار هم کار می‌کنند.
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-5">
            <p className="text-[1rem] leading-[2] text-muted">
              هر پروژه ترکیبی از این خدمت‌هاست. بسته به مسئله، دانش فنی لازم را کنار هم می‌چینیم
              و یک مسیر واحد برای ساخت و تحویل طراحی می‌کنیم.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-12 lg:gap-5">
          {SERVICES.map((service) => {
            switch (service.id) {
              case "web":
                return (
                  <SpotlightCard
                    key={service.id}
                    className="card card-interactive group overflow-hidden p-6 sm:p-8 lg:col-span-7"
                  >
                    <article aria-labelledby={`service-${service.id}`}>
                      <div className="grid items-center gap-8 sm:grid-cols-12">
                        <div className="sm:col-span-5">
                          <ServiceCopy service={service} />
                        </div>
                        <div className="sm:col-span-7">
                          <BrowserVisual />
                        </div>
                      </div>
                    </article>
                  </SpotlightCard>
                );

              case "ai":
                return (
                  <SpotlightCard
                    key={service.id}
                    className="card card-interactive group flex flex-col overflow-hidden p-6 sm:p-8 lg:col-span-5"
                  >
                    <article aria-labelledby={`service-${service.id}`} className="flex flex-1 flex-col">
                      <ServiceCopy service={service} />
                      <div className="mt-auto pt-7">
                        <NodesVisual />
                      </div>
                    </article>
                  </SpotlightCard>
                );

              case "software":
                return (
                  <SpotlightCard
                    key={service.id}
                    className="card card-interactive group flex flex-col overflow-hidden p-6 sm:p-8 lg:col-span-5"
                  >
                    <article aria-labelledby={`service-${service.id}`} className="flex flex-1 flex-col">
                      <ServiceCopy service={service} />
                      <div className="mt-auto pt-7">
                        <TerminalVisual />
                      </div>
                    </article>
                  </SpotlightCard>
                );

              case "product":
                return (
                  <SpotlightCard
                    key={service.id}
                    className="card card-interactive group overflow-hidden p-6 sm:p-8 lg:col-span-7"
                  >
                    <article aria-labelledby={`service-${service.id}`}>
                      <div className="grid items-center gap-8 sm:grid-cols-12">
                        <div className="sm:col-span-5 sm:order-2">
                          <ServiceCopy service={service} />
                        </div>
                        <div className="sm:col-span-7 sm:order-1">
                          <ProductVisual />
                        </div>
                      </div>
                    </article>
                  </SpotlightCard>
                );

              case "infrastructure":
                return (
                  <SpotlightCard
                    key={service.id}
                    className="card card-interactive group overflow-hidden p-6 sm:p-8 lg:col-span-12"
                  >
                    <article aria-labelledby={`service-${service.id}`}>
                      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                        <div className="lg:col-span-5">
                          <ServiceCopy service={service} />
                        </div>
                        <div className="lg:col-span-7">
                          <InfraVisual />
                        </div>
                      </div>
                    </article>
                  </SpotlightCard>
                );
            }
          })}
        </div>
      </div>
    </section>
  );
}
