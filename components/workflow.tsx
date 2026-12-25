"use client";

import { useState } from "react";
import type { KeyboardEvent } from "react";
import { CircleCheck } from "lucide-react";
import { BorderBeam } from "@/components/animations/border-beam";
import { SectionLabel } from "@/components/section-label";
import { WorkflowVisual } from "@/components/workflow-visuals";
import { PROCESS_STEPS } from "@/lib/content";
import { fa } from "@/lib/utils";

export function Workflow() {
  const [active, setActive] = useState(0);
  const step = PROCESS_STEPS[active];

  const selectStep = (index: number, focus = false) => {
    const next = Math.min(Math.max(index, 0), PROCESS_STEPS.length - 1);
    setActive(next);
    if (focus) {
      document.getElementById(`workflow-step-${PROCESS_STEPS[next].id}`)?.focus();
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    switch (event.key) {
      case "ArrowLeft": // inline-end direction in RTL
        event.preventDefault();
        selectStep(index + 1, true);
        break;
      case "ArrowRight":
        event.preventDefault();
        selectStep(index - 1, true);
        break;
      case "Home":
        event.preventDefault();
        selectStep(0, true);
        break;
      case "End":
        event.preventDefault();
        selectStep(PROCESS_STEPS.length - 1, true);
        break;
    }
  };

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="relative overflow-hidden border-y border-line/70 bg-bg py-20 sm:py-24 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="ambient ambient-purple -start-40 top-1/3 h-[28rem] w-[36rem] opacity-35" />
      </div>

      <div className="container-page relative">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <SectionLabel>فرایند کار</SectionLabel>
            <h2
              id="process-title"
              className="mt-5 text-[clamp(1.85rem,3.6vw,2.85rem)] font-extrabold leading-[1.45]"
            >
              مسیر پروژه، مرحله‌به‌مرحله و روشن.
            </h2>
          </div>
          <p className="text-[1rem] leading-[2] text-muted lg:col-span-5">
            در هر مرحله می‌دانید کجا هستیم و قدم بعدی چیست. برای دیدن جزئیات، مرحله‌ها را انتخاب
            کنید.
          </p>
        </div>

        <div className="mt-12 lg:mt-16">
          <div className="hidden h-1 overflow-hidden rounded-full bg-white/[0.06] md:block">
            <div
              className="h-full rounded-full bg-gradient-to-l from-accent to-accent/40 transition-[width] duration-500 ease-out"
              style={{ width: `${((active + 1) / PROCESS_STEPS.length) * 100}%` }}
            />
          </div>

          <ol className="mt-3 grid gap-2 md:grid-cols-5 md:gap-2.5">
            {PROCESS_STEPS.map((item, index) => {
              const isActive = index === active;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    id={`workflow-step-${item.id}`}
                    aria-controls="workflow-panel"
                    aria-current={isActive ? "step" : undefined}
                    onClick={() => selectStep(index)}
                    onKeyDown={(event) => handleKeyDown(event, index)}
                    className={`group flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-start transition duration-300 ease-out ${
                      isActive
                        ? "border-accent/40 bg-accent/[0.09] shadow-[0_16px_50px_-24px_rgb(167_139_250/0.7)]"
                        : "border-line bg-white/[0.02] hover:border-accent/20 hover:bg-white/[0.04]"
                    }`}
                  >
                    <span
                      className={`grid size-9 shrink-0 place-items-center rounded-xl text-[0.8rem] font-bold tabular-nums transition-colors duration-300 ${
                        isActive
                          ? "bg-accent text-accent-ink"
                          : "border border-line bg-white/[0.03] text-muted group-hover:text-fg"
                      }`}
                    >
                      {fa(index + 1)}
                    </span>
                    <span
                      className={`min-w-0 text-[0.92rem] font-bold leading-[1.6] transition-colors duration-300 ${
                        isActive ? "text-fg" : "text-muted group-hover:text-fg"
                      }`}
                    >
                      {item.shortTitle}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <BorderBeam className="mt-4" duration={7}>
            <div id="workflow-panel" aria-live="polite" className="overflow-hidden">
              <div className="grid lg:grid-cols-12">
                <div
                  key={`copy-${step.id}`}
                  className="stage-in flex flex-col p-6 sm:p-8 lg:col-span-5"
                >
                  <span className="text-[0.8rem] font-semibold text-accent">
                    مرحله {fa(active + 1)} از {fa(PROCESS_STEPS.length)}
                  </span>
                  <h3 className="mt-3 text-[clamp(1.3rem,2.4vw,1.9rem)] font-extrabold leading-[1.5]">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-[0.97rem] leading-[2.05] text-muted">{step.description}</p>
                  <div className="mt-auto pt-7">
                    <div className="rounded-2xl border border-line bg-white/[0.025] p-4">
                      <p className="text-[0.78rem] font-semibold text-subtle">خروجی این مرحله</p>
                      <p className="mt-1.5 flex items-start gap-2 text-[0.92rem] font-semibold leading-[1.8] text-fg">
                        <CircleCheck
                          className="mt-1 size-4 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        {step.output}
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  key={`visual-${step.id}`}
                  className="stage-in relative grid min-h-[320px] place-items-center overflow-hidden border-t border-line bg-bg-soft p-6 sm:p-8 lg:col-span-7 lg:border-t-0 lg:border-s"
                >
                  <div
                    aria-hidden="true"
                    className="bg-dots absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000,transparent)]"
                  />
                  <div className="relative w-full">
                    <WorkflowVisual step={step.id} />
                  </div>
                </div>
              </div>
            </div>
          </BorderBeam>
        </div>
      </div>
    </section>
  );
}
