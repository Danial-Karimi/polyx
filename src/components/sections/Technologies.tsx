import { emptyCategoryLabel, sections, showEmptyTechnologyCategories, technologyCategories } from '@/content';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TechSlider } from './TechSlider';

export function Technologies() {
  const copy = sections.technologies;
  const categories = technologyCategories.filter(
    (c) => showEmptyTechnologyCategories || c.items.length > 0,
  );
  return (
    <SectionContainer id="technologies" tone="light">
      <SectionHeading
        id="technologies"
        kicker="ECOSYSTEM"
        title={copy.title}
        description={copy.description}
        layout="split"
      />
      <TechSlider categories={categories} />
      {categories.some((c) => c.items.length === 0) ? <p className="tech-note">{emptyCategoryLabel}</p> : null}
    </SectionContainer>
  );
}
