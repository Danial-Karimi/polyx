import type { SocialLink as SocialLinkData } from '@/types/content';
import { Icon, type IconName } from './Icon';

const ICONS: Record<SocialLinkData['id'], IconName> = {
  linkedin: 'linkedin',
  github: 'github',
  website: 'globe',
  x: 'x',
  instagram: 'instagram',
  telegram: 'telegram',
};

/** Renders nothing when the link is not configured. */
export function SocialLink({ link }: { link: SocialLinkData }) {
  if (!link.href) return null;
  return (
    <a className="social-link" href={link.href} target="_blank" rel="noopener noreferrer">
      <Icon name={ICONS[link.id]} size={18} />
      <span className="sr-only">{link.label}</span>
    </a>
  );
}

export function visibleSocialLinks(links: SocialLinkData[]): SocialLinkData[] {
  return links.filter((l) => typeof l.href === 'string' && l.href.length > 0);
}
