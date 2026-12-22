import type { TechnologyItem as Item } from '@/types/content';
import { TechLogo } from '@/components/ui/TechLogo';

const LOGO_IDS: Record<string, string> = {
  laravelgo: 'laravel',
  laravelphp: 'php',
};

export function TechnologyItem({ item }: { item: Item }) {
  const logoId = LOGO_IDS[item.id] ?? item.id;
  return (
    <li className="tech-item">
      <span className="tech-item__icon" aria-hidden="true">
        <TechLogo id={logoId} size={20} />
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
