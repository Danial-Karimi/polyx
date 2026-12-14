import { faqs, sections } from '@/content';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { Accordion } from '@/components/ui/Accordion';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function Faq() {
  const copy = sections.faq;
  return (
    <SectionContainer id="faq" tone="light" className="section--paper">
      <div className="faq">
        <div className="faq__intro">
          <SectionHeading id="faq" kicker="QUESTIONS" title={copy.title} description={copy.description} />
        </div>
        <Accordion
          items={faqs.map((f) => ({ id: f.id, title: f.question, content: <p>{f.answer}</p> }))}
          defaultOpen={faqs[0] ? [faqs[0].id] : []}
        />
      </div>
    </SectionContainer>
  );
}
