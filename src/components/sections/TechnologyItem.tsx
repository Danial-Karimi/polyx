import type { TechnologyItem as Item } from '@/types/content';
import { Icon } from '@/components/ui/Icon';

export function TechnologyItem({ item }: { item: Item }) {
  return (
    <li className="tech-item">
      <span className="tech-item__icon" aria-hidden="true">
        {item.icon ? <Icon name={item.icon} size={20} /> : <span className="tech-item__dot" />}
      </span>
      <span className="tech-item__text">
        <span className="tech-item__name">
          <bdi dir="ltr" lang="en">
            {item.name}
          </bdi>
        </span>
        {item.note ? <span className="tech-item__note">{item.note}</span> : null}
      </span>
    </li>
  );
}
