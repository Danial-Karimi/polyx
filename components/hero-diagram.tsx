import { Blocks, BrainCircuit, CircleCheck, Globe, Server } from "lucide-react";

const LAYERS = [
  { title: "تجربه و رابط", tech: "React · Next.js", icon: Globe },
  { title: "سرویس و منطق", tech: "NestJS · Laravel · Go", icon: Blocks },
  { title: "هوش و داده", tech: "Python · LLM · RAG", icon: BrainCircuit },
  { title: "زیرساخت و استقرار", tech: "Docker · Linux", icon: Server },
] as const;

const CHECKS = ["استقرار خودکار", "پایش خطاها", "به‌روزرسانی امن"] as const;
const TAGS = ["Next.js", "NestJS", "Go", "Python", "Docker"] as const;

const SPARK_LINE =
  "M0 48 L20 44 L40 50 L60 36 L80 40 L100 28 L120 32 L140 22 L160 26 L180 15 L200 19 L220 11";
const SPARK_AREA = `${SPARK_LINE} V64 H0 Z`;

export function HeroDiagram() {
  return (
    <div className="card overflow-hidden rounded-[1.75rem] p-2 shadow-[0_50px_130px_-50px_rgba(124,92,250,0.55)] sm:p-2.5">
      <div className="overflow-hidden rounded-[1.35rem] border border-white/[0.06] bg-[#0a0714]">
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] px-4 py-3 sm:px-5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/10" />
            <span className="size-2.5 rounded-full bg-accent/70" />
          </div>
          <span
            lang="en"
            translate="no"
            className="truncate font-mono text-[0.68rem] tracking-[0.12em] text-subtle"
          >
            polyx / system-map
          </span>
          <span className="hidden items-center gap-1.5 rounded-full border border-emerald/25 bg-emerald/10 px-2.5 py-1 text-[0.68rem] font-semibold leading-none text-emerald sm:inline-flex">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald" />
            فعال
          </span>
        </div>

        <div className="grid lg:grid-cols-12">
          <div className="p-4 sm:p-6 lg:col-span-8">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-[1.05rem] font-bold leading-[1.6]">معماری لایه‌ای</p>
                <p className="mt-1 text-[0.82rem] text-subtle">
                  از تجربه‌ی کاربر تا زیرساخت
                </p>
              </div>
              <span
                lang="en"
                translate="no"
                className="font-mono text-[0.62rem] tracking-[0.14em] text-subtle"
              >
                STACK / 04 LAYERS
              </span>
            </div>

            <ul className="mt-5 grid gap-2.5">
              {LAYERS.map((layer) => {
                const Icon = layer.icon;
                return (
                  <li
                    key={layer.title}
                    className="flex items-center gap-3.5 rounded-2xl border border-white/[0.06] bg-white/[0.025] px-3.5 py-3 transition-colors duration-300 hover:border-accent/25 hover:bg-accent/[0.05]"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                      <Icon className="size-[1.15rem]" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.95rem] font-bold leading-[1.6]">
                        {layer.title}
                      </span>
                      <span
                        lang="en"
                        translate="no"
                        dir="ltr"
                        className="mt-0.5 block text-start font-mono text-[0.68rem] leading-[1.7] text-subtle"
                      >
                        {layer.tech}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="pulse-soft size-2 shrink-0 rounded-full bg-emerald shadow-[0_0_12px_1px_rgba(95,211,165,0.6)]"
                    />
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="border-t border-white/[0.06] p-4 sm:p-6 lg:col-span-4 lg:border-s lg:border-t-0">
            <p className="text-[0.82rem] font-semibold text-subtle">پایش سرویس</p>

            <div className="mt-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[0.82rem] font-bold">وضعیت سرویس‌ها</span>
                <span className="inline-flex items-center gap-1.5 text-[0.7rem] font-semibold text-emerald">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald" />
                  پایدار
                </span>
              </div>
              <svg
                viewBox="0 0 220 64"
                preserveAspectRatio="none"
                className="mt-2 h-14 w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="hero-spark" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d={SPARK_AREA} fill="url(#hero-spark)" />
                <path
                  d={SPARK_LINE}
                  fill="none"
                  stroke="#a78bfa"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <ul className="mt-3.5 grid gap-2">
              {CHECKS.map((check) => (
                <li key={check} className="flex items-center gap-2 text-[0.82rem] text-muted">
                  <CircleCheck className="size-4 shrink-0 text-accent" aria-hidden="true" />
                  {check}
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {TAGS.map((tag) => (
                <span
                  key={tag}
                  lang="en"
                  translate="no"
                  className="rounded-full border border-white/[0.07] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[0.65rem] leading-[1.9] text-subtle"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
