import { emptyCategoryLabel, sections, showEmptyTechnologyCategories, technologyCategories } from '@/content';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TechnologyCategory } from './TechnologyCategory';

export function Technologies() {
  const copy = sections.technologies;
  const categories = technologyCategories.filter(
    (c) => showEmptyTechnologyCategories || c.items.length > 0,
  );
  return (
    <SectionContainer id="technologies" tone="raised">
      <SectionHeading id="technologies" title={copy.title} description={copy.description} />
      <div className="tech-grid">
        {categories.map((category) => (
          <TechnologyCategory key={category.id} category={category} className={`tech-grid__cell tech-grid__cell--${category.id}`} />
        ))}
      </div>
      {categories.some((c) => c.items.length === 0) ? <p className="tech-note">{emptyCategoryLabel}</p> : null}
    </SectionContainer>
  );
}
