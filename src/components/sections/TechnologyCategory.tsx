import { emptyLayerLabel } from '@/content';
import type { TechnologyCategory as Category } from '@/types/content';
import { TechnologyItem } from './TechnologyItem';

export function TechnologyCategory({ category, className }: { category: Category; className?: string }) {
  const hasItems = category.items.length > 0;
  return (
    <article className={['facet tech-cat', className].filter(Boolean).join(' ')} data-empty={!hasItems}>
      <h3 className="tech-cat__title">{category.title}</h3>
      <p className="tech-cat__summary">{category.summary}</p>
      {hasItems ? (
        <ul className="tech-cat__items">
          {category.items.map((item) => (
            <TechnologyItem key={item.id} item={item} />
          ))}
        </ul>
      ) : (
        <>
          <div className="tech-cat__slots" aria-hidden="true">
            <span />
            <span />
          </div>
          <p className="sr-only">{emptyLayerLabel}</p>
        </>
      )}
    </article>
  );
}
