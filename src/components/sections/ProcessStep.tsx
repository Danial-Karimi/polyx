import type { ProcessStep as Step } from '@/types/content';
import { ScrollReveal } from '@/components/interaction/ScrollReveal';
import { toFa } from '@/lib/format';

export function ProcessStep({ step, position, delay }: { step: Step; position: number; delay: number }) {
  return (
    <ScrollReveal as="li" className="process-step" delay={delay}>
      <span className="process-step__node" aria-hidden="true" />
      <span className="process-step__rail" aria-hidden="true" />
      <p className="process-step__index">
        <span className="sr-only">گام </span>
        {toFa(String(position).padStart(2, '0'))}
      </p>
      <h3 className="process-step__title">{step.title}</h3>
      <p className="process-step__text">{step.summary}</p>
      <p className="process-step__outcome">
        <span className="process-step__outcome-label">خروجی</span>
        {step.outcome}
      </p>
    </ScrollReveal>
  );
}
