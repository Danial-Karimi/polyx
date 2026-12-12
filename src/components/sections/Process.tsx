import { processSteps, sections } from '@/content';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProcessStep } from './ProcessStep';

export function Process() {
  const copy = sections.process;
  return (
    <SectionContainer id="process">
      <SectionHeading id="process" title={copy.title} description={copy.description} />
      <ol className="process" aria-label={copy.title}>
        {processSteps.map((step, i) => (
          <ProcessStep key={step.id} step={step} position={i + 1} delay={i * 110} />
        ))}
      </ol>
    </SectionContainer>
  );
}
