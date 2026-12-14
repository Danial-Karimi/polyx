import { emptyLayerLabel } from '@/content';
import { toFa } from '@/lib/format';
import type { TechnologyCategory as Category } from '@/types/content';
import { TechnologyItem } from './TechnologyItem';

export function TechnologyCategory({ category, index }: { category: Category; index: number }) {
  const hasItems = category.items.length > 0;
  return (
    <article className="tech-cat" data-empty={!hasItems} data-index={index}>
      <div className="tech-cat__head">
        <span className="tech-cat__index" aria-hidden="true">
          {toFa(String(index).padStart(2, '0'))}
        </span>
        <div className="tech-cat__headtext">
          <h3 className="tech-cat__title">{category.title}</h3>
          <p className="tech-cat__summary">{category.summary}</p>
        </div>
      </div>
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
