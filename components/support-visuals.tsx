import { CircleCheck, MessageSquare, RefreshCw } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Card 1: a small support inbox.                                     */
/* ------------------------------------------------------------------ */

const REQUESTS = [
  { icon: MessageSquare, title: "بررسی و رفع خطا", status: "در حال بررسی", done: false },
  { icon: RefreshCw, title: "بهبود بخش سفارش‌گیری", status: "در حال انجام", done: false },
  { icon: CircleCheck, title: "گزارش سلامت سیستم", status: "انجام شد", done: true },
] as const;

export function SupportInboxVisual() {
  return (
    <div aria-hidden="true" className="visual-window p-3.5 sm:p-4">
      <div className="flex items-center justify-between gap-2 px-1 pb-3">
        <p className="text-[0.8rem] font-bold">درخواست‌های پشتیبانی</p>
        <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[0.64rem] font-medium leading-none text-subtle">
          در جریان
        </span>
      </div>
      <ul className="grid gap-2">
        {REQUESTS.map((request) => {
          const Icon = request.icon;
          return (
            <li
              key={request.title}
              className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-3"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                <Icon className="size-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[0.86rem] font-semibold leading-[1.7] text-fg">
                  {request.title}
                </span>
                <span
                  className={`mt-0.5 inline-flex items-center gap-1.5 text-[0.72rem] font-medium leading-[1.7] ${
                    request.done ? "text-emerald" : "text-accent"
                  }`}
                >
                  <span
                    className={`size-1.5 rounded-full ${request.done ? "bg-emerald" : "pulse-soft bg-accent"}`}
                  />
                  {request.status}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Card 2: service availability rows plus a small trend line.         */
/* ------------------------------------------------------------------ */

const SERVICES = ["وب‌سایت", "API", "پایگاه داده", "صف پردازش"] as const;
const BAR_COUNT = 16;
const SPARK_LINE =
  "M0 32 L24 28 L48 34 L72 24 L96 27 L120 18 L144 22 L168 14 L192 17 L216 10 L240 12";

export function UptimeVisual() {
  return (
    <div aria-hidden="true" className="visual-window p-3.5 sm:p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="inline-flex items-center gap-2 text-[0.82rem] font-bold leading-[1.7]">
          <span className="pulse-soft size-2 rounded-full bg-emerald shadow-[0_0_10px_1px_rgba(95,211,165,0.6)]" />
          همه‌ی سرویس‌ها فعال
        </p>
        <span
          lang="en"
          translate="no"
          className="font-mono text-[0.64rem] tracking-[0.08em] text-subtle"
        >
          24 / 7
        </span>
      </div>

      <ul className="mt-4 grid gap-2.5">
        {SERVICES.map((name, row) => (
          <li key={name} className="flex items-center gap-3">
            <span className="w-20 shrink-0 text-[0.72rem] leading-[1.7] text-subtle sm:w-24">
              {name}
            </span>
            <span className="flex h-5 flex-1 items-stretch gap-1">
              {Array.from({ length: BAR_COUNT }, (_, index) => (
                <span
                  key={index}
                  className="flex-1 rounded-full bg-accent"
                  style={{ opacity: 0.35 + ((index * 5 + row * 3) % 6) * 0.11 }}
                />
              ))}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-end justify-between gap-3 border-t border-white/[0.06] pt-3">
        <svg
          viewBox="0 0 240 40"
          preserveAspectRatio="none"
          className="h-10 flex-1"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="support-spark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${SPARK_LINE} V40 H0 Z`} fill="url(#support-spark)" />
          <path
            d={SPARK_LINE}
            fill="none"
            stroke="#a78bfa"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="rounded-full border border-emerald/25 bg-emerald/10 px-2.5 py-1 text-[0.68rem] font-semibold leading-none text-emerald">
          در دسترس
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Card 3: a stacked monitoring panel with a security checklist.      */
/* ------------------------------------------------------------------ */

const CHART_LINE =
  "M0 132 L26 124 L52 128 L78 104 L104 112 L130 88 L156 96 L182 66 L208 74 L234 54 L260 62 L286 40 L312 48 L338 34 L364 44 L390 26 L416 38 L442 22 L468 30 L494 18 L520 24";
const CHECKLIST = [
  "به‌روزرسانی‌های امنیتی",
  "پشتیبان‌گیری دوره‌ای",
  "پایش خطاها و رویدادها",
] as const;

export function SecurityVisual() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[560px]">
      <div className="absolute inset-x-8 -top-3 h-16 rounded-2xl border border-white/[0.05] bg-white/[0.02]" />
      <div className="absolute inset-x-4 -top-1.5 h-16 rounded-2xl border border-white/[0.06] bg-[#0c0918]" />

      <div className="visual-window relative p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[0.85rem] font-bold leading-[1.7]">
            پایش منابع و سلامت سیستم
          </p>
          <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[0.66rem] font-medium leading-none text-subtle">
            ۲۴ ساعت گذشته
          </span>
        </div>

        <svg
          viewBox="0 0 520 170"
          preserveAspectRatio="none"
          className="mt-4 h-40 w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="support-chart" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[34, 68, 102, 136].map((y) => (
            <line
              key={y}
              x1="0"
              x2="520"
              y1={y}
              y2={y}
              stroke="#ffffff"
              strokeOpacity="0.06"
            />
          ))}
          <path d={`${CHART_LINE} V170 H0 Z`} fill="url(#support-chart)" />
          <path
            d={CHART_LINE}
            fill="none"
            stroke="#a78bfa"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <ul className="mt-4 grid gap-2 border-t border-white/[0.06] pt-3.5 sm:grid-cols-3">
          {CHECKLIST.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 text-[0.76rem] leading-[1.7] text-muted"
            >
              <CircleCheck className="size-4 shrink-0 text-emerald" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
