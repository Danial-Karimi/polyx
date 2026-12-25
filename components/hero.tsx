import { CircleCheck, Sparkles } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { AuroraBackground } from "@/components/backgrounds/aurora";
import { GridBackground } from "@/components/backgrounds/grid";
import { HeroBlock } from "@/components/blocks/hero";
import { HeroDiagram } from "@/components/hero-diagram";
import { CONTACT_CTA } from "@/lib/site";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <AuroraBackground className="opacity-80" />
        <GridBackground size={56} className="opacity-70" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <div className="container-page relative pb-16 pt-14 sm:pt-20 lg:pb-24 lg:pt-24">
        <Reveal>
          <HeroBlock
            badge="استودیوی محصولات نرم‌افزاری و هوش مصنوعی"
            title={
              <>
                <span className="block text-[0.6em] font-semibold leading-[1.8] text-muted">
                  مسئله را می‌فهمیم.
                </span>
                <span className="block bg-gradient-to-b from-fg via-fg to-accent-strong bg-clip-text pb-1 text-transparent">
                  سیستم را مهندسی می‌کنیم.
                </span>
              </>
            }
            description="POLYX یک استودیوی مهندسی نرم‌افزار و هوش مصنوعی است. وب‌اپلیکیشن‌ها، سامانه‌های یکپارچه و محصولات هوشمند را از تحلیل مسئله و طراحی معماری تا توسعه، تحویل و بهبود مداوم می‌سازیم."
            primary={{ label: CONTACT_CTA, href: "#contact" }}
            secondary={{ label: "دیدن خدمات", href: "#services" }}
            note="برای شروع لازم نیست سند فنی آماده داشته باشید؛ توضیح ساده‌ی مسئله کافی است."
          >
            <div className="relative">
              <div
                aria-hidden="true"
                className="float-soft card absolute -top-6 end-6 z-10 hidden items-center gap-2 rounded-2xl px-4 py-2.5 text-[0.8rem] font-semibold text-fg lg:flex"
              >
                <Sparkles className="size-4 text-accent" />
                محصول هوشمند
              </div>
              <div
                aria-hidden="true"
                className="float-soft card absolute -bottom-6 start-4 z-10 hidden items-center gap-2 rounded-2xl px-4 py-2.5 text-[0.8rem] font-semibold text-fg [animation-delay:-3.5s] lg:flex"
              >
                <CircleCheck className="size-4 text-emerald" />
                پشتیبانی پس از تحویل
              </div>
              <HeroDiagram />
            </div>
          </HeroBlock>
        </Reveal>
      </div>
    </section>
  );
}
