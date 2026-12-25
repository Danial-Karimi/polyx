import { ArrowLeft, CircleCheck, Sparkles } from "lucide-react";
import { WindowFrame } from "@/components/visual-parts";

/* ------------------------------------------------------------------ */
/* Web: a browser window with a small landing page preview.           */
/* ------------------------------------------------------------------ */

export function BrowserVisual({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`relative ${className}`}>
      <WindowFrame title="yourbrand.ir">
        <div dir="ltr" className="p-3.5 sm:p-4">
          <div className="rounded-xl border border-white/[0.06] bg-[linear-gradient(135deg,rgba(167,139,250,0.24),rgba(167,139,250,0.05)_55%,transparent)] p-4">
            <div className="h-2 w-2/3 rounded-full bg-white/30" />
            <div className="mt-2 h-2 w-1/2 rounded-full bg-white/15" />
            <div className="mt-1.5 h-2 w-2/5 rounded-full bg-white/10" />
            <div className="mt-4 flex items-center gap-2">
              <span className="h-6 w-20 rounded-full bg-accent shadow-[0_6px_18px_-6px_rgba(167,139,250,0.9)]" />
              <span className="h-6 w-16 rounded-full border border-white/15" />
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-2.5">
                <span className="block size-5 rounded-md bg-accent/25" />
                <span className="mt-2 block h-1.5 w-4/5 rounded-full bg-white/15" />
                <span className="mt-1.5 block h-1.5 w-3/5 rounded-full bg-white/10" />
              </div>
            ))}
          </div>
        </div>
      </WindowFrame>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* AI: a small neural network plus a prompt bar.                      */
/* ------------------------------------------------------------------ */

const NODE_ROWS = [
  { y: 34, xs: [40, 110, 180] },
  { y: 88, xs: [24, 82, 138, 196] },
  { y: 142, xs: [60, 128, 194] },
] as const;

const NETWORK_LINES: { x1: number; y1: number; x2: number; y2: number; accent: boolean }[] =
  [];

NODE_ROWS.slice(0, -1).forEach((row, rowIndex) => {
  const next = NODE_ROWS[rowIndex + 1];
  row.xs.forEach((x, xi) => {
    next.xs.forEach((x2, x2i) => {
      NETWORK_LINES.push({
        x1: x,
        y1: row.y,
        x2,
        y2: next.y,
        accent: (xi + x2i + rowIndex) % 3 === 0,
      });
    });
  });
});

export function NodesVisual({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`relative ${className}`}>
      <div className="visual-window p-4 sm:p-5">
        <svg viewBox="0 0 220 176" className="h-auto w-full" fill="none">
          {NETWORK_LINES.map((line, index) => (
            <line
              key={index}
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              stroke={line.accent ? "#a78bfa" : "#ffffff"}
              strokeOpacity={line.accent ? 0.4 : 0.08}
              strokeWidth="1"
            />
          ))}
          {NODE_ROWS.map((row, rowIndex) =>
            row.xs.map((x, xi) => {
              const highlight = rowIndex === 1 && (xi === 1 || xi === 2);
              return (
                <g key={`${rowIndex}-${xi}`}>
                  {highlight ? (
                    <circle cx={x} cy={row.y} r="11" fill="#a78bfa" fillOpacity="0.12" />
                  ) : null}
                  <circle
                    cx={x}
                    cy={row.y}
                    r={highlight ? 4.5 : 3}
                    fill={highlight ? "#d8ccff" : "#a78bfa"}
                    fillOpacity={highlight ? 1 : 0.7}
                    className={highlight ? "pulse-soft" : undefined}
                    style={highlight ? { animationDelay: `${xi * -1.6}s` } : undefined}
                  />
                </g>
              );
            }),
          )}
        </svg>

        <div className="mt-3 flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5">
          <Sparkles className="size-4 shrink-0 text-accent" />
          <span className="truncate text-[0.8rem] text-muted">
            ایده‌ات را بگو؛ بقیه‌اش با ما…
          </span>
          <span className="ms-auto grid size-7 shrink-0 place-items-center rounded-full bg-accent text-accent-ink">
            <ArrowLeft className="size-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Software: a backend API terminal.                                  */
/* ------------------------------------------------------------------ */

export function TerminalVisual({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`relative pb-3 ${className}`}>
      <WindowFrame
        title="backend / api"
        badge={
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald/25 bg-emerald/10 px-2 py-0.5 text-[0.62rem] font-semibold leading-none text-emerald">
            <span className="size-1.5 rounded-full bg-emerald" />
            live
          </span>
        }
      >
        <div
          dir="ltr"
          className="space-y-1.5 p-4 font-mono text-[0.68rem] leading-[1.9] sm:text-[0.72rem]"
        >
          <p>
            <span className="text-subtle">01</span>
            {"  "}
            <span className="text-accent">POST</span>{" "}
            <span className="text-fg/90">/api/orders</span>{" "}
            <span className="text-emerald">201</span>
          </p>
          <p>
            <span className="text-subtle">02</span>
            {"  "}
            <span className="text-accent">GET</span>{" "}
            <span className="text-fg/90">/api/orders</span>{" "}
            <span className="text-emerald">200</span>
          </p>
          <p>
            <span className="text-subtle">03</span>
            {"  "}
            <span className="text-accent">GET</span>{" "}
            <span className="text-fg/90">/api/health</span>{" "}
            <span className="text-emerald">200</span>
          </p>
          <p className="pt-1 text-subtle">
            ${" "}
            <span className="text-fg/80">docker compose up -d</span>
          </p>
          <p className="text-emerald">✓ services healthy</p>
        </div>
      </WindowFrame>

      <div className="absolute -bottom-1 start-4 hidden items-center gap-2 rounded-xl border border-white/[0.08] bg-[#17122b] px-3 py-2 text-[0.72rem] font-semibold text-fg shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9)] sm:flex">
        <CircleCheck className="size-4 text-emerald" />
        استقرار موفق
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Digital product: a phone mockup with a floating design layer.      */
/* ------------------------------------------------------------------ */

export function ProductVisual({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`relative mx-auto w-full max-w-[330px] ${className}`}>
      <div className="relative h-[232px] sm:h-[250px]">
        <div className="absolute end-0 top-2 w-[58%] rounded-2xl border border-white/[0.07] bg-[#100c1e] p-3.5 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.9)]">
          <div className="flex items-center justify-between">
            <span className="h-1.5 w-14 rounded-full bg-white/20" />
            <span className="h-3.5 w-7 rounded-full bg-accent/80" />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            <span className="h-8 rounded-lg bg-accent/60" />
            <span className="h-8 rounded-lg bg-white/10" />
            <span className="h-8 rounded-lg bg-white/[0.06]" />
          </div>
          <div className="mt-3 space-y-1.5">
            <span className="block h-1.5 w-full rounded-full bg-white/15" />
            <span className="block h-1.5 w-3/4 rounded-full bg-white/10" />
            <span className="block h-1.5 w-1/2 rounded-full bg-white/[0.07]" />
          </div>
        </div>

        <div className="absolute bottom-0 start-0 w-[48%] rounded-[1.6rem] border border-white/[0.1] bg-[#0a0714] p-2 shadow-[0_26px_60px_-24px_rgba(40,100,255,0.55)]">
          <div className="rounded-[1.2rem] border border-white/[0.06] bg-[#0e0a1b] p-3">
            <div className="mx-auto h-1 w-10 rounded-full bg-white/15" />
            <div className="mt-3 h-1.5 w-3/4 rounded-full bg-white/25" />
            <div className="mt-2 h-1.5 w-1/2 rounded-full bg-white/15" />
            <div className="mt-3 rounded-xl border border-accent/20 bg-[linear-gradient(135deg,rgba(167,139,250,0.35),rgba(167,139,250,0.08))] p-3">
              <span className="block h-1.5 w-1/2 rounded-full bg-white/30" />
              <span className="mt-2 block h-2 w-2/3 rounded-full bg-white/60" />
            </div>
            <div className="mt-2.5 space-y-2">
              {[0, 1].map((i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.025] p-2"
                >
                  <span className="size-5 rounded-md bg-accent/25" />
                  <span className="h-1.5 flex-1 rounded-full bg-white/15" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-3 end-3 flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#17122b]/95 px-3 py-1.5 text-[0.68rem] font-semibold text-fg">
          <Sparkles className="size-3.5 text-accent" />
          از ایده تا MVP
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Infrastructure: a deploy pipeline over three healthy services.     */
/* ------------------------------------------------------------------ */

const SERVERS = ["app-01", "app-02", "db-01"] as const;
const PIPELINE = ["کد", "ساخت", "استقرار"] as const;

export function InfraVisual({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={className}>
      <div className="flex flex-wrap items-center gap-2">
        {PIPELINE.map((label, index) => (
          <div key={label} className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.72rem] font-semibold leading-[1.7] ${
                index === PIPELINE.length - 1
                  ? "border-accent/35 bg-accent/[0.12] text-accent-strong"
                  : "border-white/[0.08] bg-white/[0.03] text-muted"
              }`}
            >
              <span
                className={`size-1.5 rounded-full ${
                  index === PIPELINE.length - 1 ? "bg-accent" : "bg-emerald"
                }`}
              />
              {label}
            </span>
            {index < PIPELINE.length - 1 ? (
              <span className="h-px w-4 bg-white/15 sm:w-7" />
            ) : null}
          </div>
        ))}
      </div>

      <div className="mt-3 grid gap-2">
        {SERVERS.map((name, index) => (
          <div
            key={name}
            className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] px-3.5 py-2.5"
          >
            <span className="flex shrink-0 items-center gap-1">
              {[0, 1, 2].map((led) => (
                <span
                  key={led}
                  className={`size-1.5 rounded-full ${
                    led === 0
                      ? "bg-emerald"
                      : led === 1
                        ? "pulse-soft bg-accent/80"
                        : "bg-white/15"
                  }`}
                  style={led === 1 ? { animationDelay: `${index * -1.2}s` } : undefined}
                />
              ))}
            </span>
            <span
              lang="en"
              translate="no"
              dir="ltr"
              className="font-mono text-[0.7rem] text-fg/80"
            >
              {name}
            </span>
            <span className="ms-auto h-1.5 w-20 rounded-full bg-white/[0.07] sm:w-28">
              <span
                className="block h-full rounded-full bg-gradient-to-l from-accent to-accent/30"
                style={{ width: `${55 + index * 12}%` }}
              />
            </span>
          </div>
        ))}
      </div>

      <div
        dir="ltr"
        className="mt-2.5 rounded-xl border border-white/[0.06] bg-[#0a0714] px-3.5 py-2.5 font-mono text-[0.66rem] leading-[1.9] text-subtle"
      >
        <span className="text-emerald">$</span> docker compose up -d{" "}
        <span className="text-accent">--build</span>
      </div>
    </div>
  );
}
