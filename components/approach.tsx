import { SectionLabel } from "@/components/section-label";
import { PROCESS_STEPS } from "@/lib/content";

const numberFormat = new Intl.NumberFormat("fa-IR", {
  minimumIntegerDigits: 2,
  useGrouping: false,
});

export function Approach() {
  return (
    <section id="process" aria-labelledby="process-title" className="bg-bg py-20 sm:py-24 lg:py-32">
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <SectionLabel>فرایند کار</SectionLabel>
            <h2
              id="process-title"
              className="mt-5 text-[clamp(1.7rem,3.2vw,2.6rem)] font-bold leading-[1.5]"
            >
              مسیر کار، از مسئله تا تحویل.
            </h2>
          </div>
          <p className="text-[1rem] leading-[2] text-muted lg:col-span-5">
            این چارچوبی است که در پروژه‌ها دنبال می‌کنیم. جزئیات هر مرحله با توجه به مسئله،
            مقیاس و شرایط پروژه تنظیم می‌شود.
          </p>
        </div>

        <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5 lg:gap-6">
          {PROCESS_STEPS.map((step, index) => (
            <li key={step.title} className="border-t border-line pt-5">
              <span className="block text-[0.9375rem] font-bold tabular-nums text-accent">
                {numberFormat.format(index + 1)}
              </span>
              <h3 className="mt-2 text-[1.175rem] font-bold leading-[1.6]">{step.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-[1.95] text-muted">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
