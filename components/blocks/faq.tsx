import { SectionLabel } from "@/components/section-label";
import { Accordion } from "@/components/ui/accordion";

/**
 * Adapted from VibeFarsi `blocks/faq` (https://vibefarsi.ir/blocks/faq).
 * Two-column on desktop; uses POLYX section label and violet accordion.
 */
export function FaqBlock({
  eyebrow = "پرسش‌ها",
  title,
  description,
  items,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  items: { id: string; title: string; content: string }[];
}) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-line bg-bg py-20 sm:py-24 lg:py-32">
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <SectionLabel>{eyebrow}</SectionLabel>
          <h2
            id="faq-title"
            className="mt-5 text-[clamp(1.7rem,3.2vw,2.6rem)] font-extrabold leading-[1.5]"
          >
            {title}
          </h2>
          {description ? (
            <p className="mt-5 max-w-[26rem] text-[0.9875rem] leading-[2] text-muted">{description}</p>
          ) : null}
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <Accordion items={items} defaultOpen={[items[0]?.id]} idPrefix="faq-panel" />
        </div>
      </div>
    </section>
  );
}
