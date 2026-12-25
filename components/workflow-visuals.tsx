import { CircleCheck, MessageSquare, Rocket, ShieldCheck, Sparkles } from "lucide-react";
import { BrandSymbol } from "@/components/brand-mark";
import { WindowFrame } from "@/components/visual-parts";
import type { ProcessStep } from "@/lib/content";

function BrandAvatar() {
  return (
    <span className="inline-flex shrink-0 rounded-[17%] shadow-[0_6px_18px_-8px_rgba(167,139,250,0.7)] ring-1 ring-white/15">
      <BrandSymbol size={34} />
    </span>
  );
}

/* 1 — Discovery: a short conversation that needs no technical spec. */
function DiscoverVisual() {
  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-[400px]">
      <div className="grid gap-3">
        <div className="flex items-start gap-3">
          <BrandAvatar />
          <p className="rounded-2xl rounded-ss-md border border-white/[0.07] bg-white/[0.04] px-4 py-3 text-[0.86rem] leading-[1.9] text-fg">
            سلام! ایده یا مسئله‌تان را برایم تعریف کنید.
          </p>
        </div>
        <div className="flex justify-end">
          <p className="max-w-[85%] rounded-2xl rounded-se-md border border-accent/30 bg-accent px-4 py-3 text-[0.86rem] font-semibold leading-[1.9] text-accent-ink">
            می‌خواهم فروش آنلاین محصولاتم را راه بیندازم…
          </p>
        </div>
        <div className="flex items-start gap-3">
          <BrandAvatar />
          <p className="inline-flex items-center gap-1.5 rounded-2xl rounded-ss-md border border-white/[0.07] bg-white/[0.04] px-4 py-3.5">
            <span className="pulse-soft size-1.5 rounded-full bg-accent" />
            <span className="pulse-soft size-1.5 rounded-full bg-accent [animation-delay:-1.4s]" />
            <span className="pulse-soft size-1.5 rounded-full bg-accent [animation-delay:-2.8s]" />
          </p>
        </div>
      </div>
      <p className="mt-5 flex items-center justify-center gap-2 text-[0.78rem] text-subtle">
        <MessageSquare className="size-4 text-accent" />
        گفت‌وگوی اول، بدون نیاز به دانش فنی
      </p>
    </div>
  );
}

/* 2 — Planning: a small roadmap board with a schedule. */
const PHASES = [
  { label: "نیازها", cards: ["هدف", "محدوده"] },
  { label: "معماری", cards: ["داده", "سرویس‌ها"] },
  { label: "اجرا", cards: ["مراحل", "اولویت‌ها"] },
] as const;

const SCHEDULE = [
  { offset: 0, width: 58 },
  { offset: 24, width: 52 },
  { offset: 50, width: 44 },
] as const;

function PlanVisual() {
  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-[440px]">
      <WindowFrame
        title="plan / roadmap"
        badge={
          <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-[0.62rem] font-semibold leading-none text-muted">
            نقشه‌ی راه
          </span>
        }
      >
        <div className="p-4 sm:p-5">
          <div className="grid grid-cols-3 gap-2.5">
            {PHASES.map((phase) => (
              <div
                key={phase.label}
                className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-2.5"
              >
                <p className="flex items-center gap-1.5 text-[0.74rem] font-bold text-fg">
                  <span className="size-1.5 rounded-full bg-accent" />
                  {phase.label}
                </p>
                <div className="mt-2 grid gap-1.5">
                  {phase.cards.map((card) => (
                    <p
                      key={card}
                      className="rounded-lg border border-white/[0.06] bg-[#100c1e] px-2.5 py-2 text-[0.68rem] leading-[1.7] text-muted"
                    >
                      {card}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
            {SCHEDULE.map((bar) => (
              <div key={bar.offset} className="relative h-2 rounded-full bg-white/[0.04]">
                <span
                  className="absolute inset-y-0 rounded-full bg-gradient-to-l from-accent to-accent/35"
                  style={{ insetInlineStart: `${bar.offset}%`, width: `${bar.width}%` }}
                />
              </div>
            ))}
          </div>
        </div>
      </WindowFrame>
    </div>
  );
}

/* 3 — Build: a code editor window. */
function BuildVisual() {
  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-[440px]">
      <WindowFrame
        title="app / page.tsx"
        badge={
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 px-2 py-0.5 text-[0.62rem] font-semibold leading-none text-accent-strong">
            <span className="pulse-soft size-1.5 rounded-full bg-accent" />
            در حال ساخت
          </span>
        }
      >
        <div
          dir="ltr"
          className="space-y-0.5 p-4 font-mono text-[0.68rem] leading-[2] sm:text-[0.72rem]"
        >
          <p>
            <span className="text-subtle">01</span>
            {"  "}
            <span className="text-accent">export function</span>{" "}
            <span className="text-fg/90">Product</span>() {"{"}
          </p>
          <p>
            <span className="text-subtle">02</span>
            {"    "}
            <span className="text-accent">return</span> (
          </p>
          <p>
            <span className="text-subtle">03</span>
            {"      "}&lt;Layout theme=<span className="text-emerald">&quot;dark&quot;</span>&gt;
          </p>
          <p>
            <span className="text-subtle">04</span>
            {"        "}&lt;Dashboard data=<span className="text-emerald">{"{data}"}</span> /&gt;
          </p>
          <p>
            <span className="text-subtle">05</span>
            {"      "}&lt;/Layout&gt;
          </p>
          <p>
            <span className="text-subtle">06</span>
            {"    "})
          </p>
          <p>
            <span className="text-subtle">07</span>
            {"  "}
            {"}"}
          </p>
        </div>
        <div className="border-t border-white/[0.06] px-4 py-3.5">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[0.72rem] text-subtle">پیش‌نمایش زنده</span>
            <span className="inline-flex items-center gap-1.5 text-[0.72rem] font-semibold text-emerald">
              <CircleCheck className="size-3.5" />
              قابل مشاهده
            </span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
            <span className="pulse-soft block h-full w-[68%] rounded-full bg-gradient-to-l from-accent to-accent/40" />
          </div>
        </div>
      </WindowFrame>
    </div>
  );
}

/* 4 — Test: a QA checklist with a small performance chart. */
const QA_ROWS = [
  { label: "عملکرد و سرعت", note: "بهینه شد" },
  { label: "امنیت و دسترسی‌ها", note: "بررسی شد" },
  { label: "تجربه‌ی کاربری", note: "آزمایش شد" },
] as const;

const QA_BARS = [38, 55, 44, 70, 52, 86, 64, 92, 74, 60, 80, 68] as const;

function TestVisual() {
  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-[430px]">
      <WindowFrame
        title="qa / checks"
        badge={
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald/25 bg-emerald/10 px-2 py-0.5 text-[0.62rem] font-semibold leading-none text-emerald">
            <CircleCheck className="size-3" />
            آماده‌ی تحویل
          </span>
        }
      >
        <div className="p-4 sm:p-5">
          <ul className="grid gap-2">
            {QA_ROWS.map((row) => (
              <li
                key={row.label}
                className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] px-3.5 py-2.5"
              >
                <CircleCheck className="size-4 shrink-0 text-emerald" />
                <span className="text-[0.84rem] text-fg">{row.label}</span>
                <span className="ms-auto rounded-full border border-accent/25 bg-accent/10 px-2.5 py-0.5 text-[0.66rem] font-semibold leading-[1.8] text-accent-strong">
                  {row.note}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-3 grid grid-cols-12 items-end gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
            <div className="col-span-8 flex h-16 items-end gap-1.5">
              {QA_BARS.map((height, index) => (
                <span
                  key={index}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-accent/20 to-accent/80"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <div className="col-span-4 flex flex-col items-center">
              <svg viewBox="0 0 64 64" className="size-16" fill="none">
                <circle cx="32" cy="32" r="26" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="6" />
                <circle
                  cx="32"
                  cy="32"
                  r="26"
                  stroke="#a78bfa"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray="126 164"
                  transform="rotate(-90 32 32)"
                />
                <path
                  d="M23 32l6 6 12-12"
                  stroke="#d8ccff"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p className="mt-1.5 text-[0.68rem] text-subtle">بهینه‌سازی</p>
            </div>
          </div>
        </div>
      </WindowFrame>
    </div>
  );
}

/* 5 — Launch: the live product plus ongoing support. */
const UPTIME_BARS = Array.from({ length: 18 }, (_, index) => index);

function LaunchVisual() {
  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-[410px]">
      <div className="visual-window p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-emerald/25 bg-emerald/10 text-emerald">
            <Rocket className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="text-[0.95rem] font-bold leading-[1.6]">محصول شما فعال است</p>
            <p className="mt-1 inline-flex items-center gap-1.5 text-[0.76rem] leading-none text-subtle">
              <span className="pulse-soft size-1.5 rounded-full bg-emerald" />
              در دسترس و تحت پایش
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3">
            <ShieldCheck className="size-4 text-accent" />
            <p className="mt-2 text-[0.76rem] font-semibold leading-[1.7] text-fg">
              پشتیبانی ادامه‌دار
            </p>
          </div>
          <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3">
            <Sparkles className="size-4 text-accent" />
            <p className="mt-2 text-[0.76rem] font-semibold leading-[1.7] text-fg">
              بهبود مستمر محصول
            </p>
          </div>
        </div>

        <div className="mt-2 rounded-xl border border-white/[0.06] bg-[#0a0714] p-3">
          <div className="grid grid-cols-[repeat(18,minmax(0,1fr))] gap-1">
            {UPTIME_BARS.map((index) => (
              <span
                key={index}
                className="h-6 rounded-sm bg-accent"
                style={{ opacity: 0.35 + ((index * 7) % 6) * 0.1 }}
              />
            ))}
          </div>
          <p className="mt-2.5 text-[0.68rem] text-subtle">پایش مستمر سرویس‌ها</p>
        </div>
      </div>

      <div className="mt-3 flex items-start gap-2.5">
        <BrandAvatar />
        <p className="rounded-2xl rounded-ss-md border border-white/[0.07] bg-white/[0.04] px-4 py-3 text-[0.84rem] leading-[1.9] text-fg">
          تحویل تمام شد، اما ما همین‌جا هستیم.
        </p>
      </div>
    </div>
  );
}

export function WorkflowVisual({ step }: { step: ProcessStep["id"] }) {
  switch (step) {
    case "discover":
      return <DiscoverVisual />;
    case "plan":
      return <PlanVisual />;
    case "build":
      return <BuildVisual />;
    case "test":
      return <TestVisual />;
    case "launch":
      return <LaunchVisual />;
  }
}
