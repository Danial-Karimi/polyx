import { Reveal } from "@/components/animations/reveal";
import { SectionLabel } from "@/components/section-label";
import { TECHNOLOGIES } from "@/lib/content";
import { TECH_ICON_PATHS } from "@/lib/tech-icons";

export function TechStack() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="relative overflow-hidden bg-bg py-20 sm:py-24 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="ambient ambient-purple inset-x-0 top-8 mx-auto h-[26rem] w-[42rem] opacity-40" />
      </div>

      <div className="container-page relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <SectionLabel>فناوری‌ها</SectionLabel>
          <h2
            id="stack-title"
            className="mt-6 text-[clamp(1.8rem,3.8vw,2.95rem)] font-extrabold leading-[1.55]"
          >
            ابزار هر بخش را از روی مسئله انتخاب می‌کنیم.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[1rem] leading-[2.05] text-muted">
            POLYX با این فناوری‌ها محصول می‌سازد. هر پروژه فقط بخشی از این مجموعه را لازم دارد و
            ابزار را بر اساس نیاز همان پروژه برمی‌گزینیم.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <ul className="mx-auto mt-12 grid max-w-5xl grid-cols-3 gap-2.5 xs:gap-3 sm:grid-cols-4 lg:mt-16 lg:grid-cols-6 lg:gap-4">
            {TECHNOLOGIES.map((tech) => (
              <li key={tech.name}>
                <div className="group relative flex aspect-square flex-col items-center justify-center gap-2.5 rounded-2xl border border-line bg-white/[0.03] px-2 transition duration-300 ease-out hover:-translate-y-1 hover:border-accent/40 hover:bg-accent/[0.08]">
                  <svg
                    viewBox="0 0 24 24"
                    role="img"
                    aria-label={tech.name}
                    className="size-8 shrink-0 fill-current text-muted/80 transition-colors duration-300 group-hover:text-fg sm:size-10"
                  >
                    <path d={TECH_ICON_PATHS[tech.icon]} />
                  </svg>
                  <span
                    lang="en"
                    translate="no"
                    className="text-center text-[0.66rem] font-medium leading-[1.5] text-subtle transition-colors duration-300 group-hover:text-fg sm:text-[0.78rem]"
                  >
                    {tech.name}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <p className="mx-auto mt-8 max-w-2xl text-center text-[0.82rem] leading-[1.95] text-subtle">
          فهرست کوتاه و مشخص است؛ فناوری‌ای که در تیم استفاده نمی‌شود اینجا نیست.
        </p>
      </div>
    </section>
  );
}
