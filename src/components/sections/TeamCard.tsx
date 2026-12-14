import Image from 'next/image';
import { teamUi } from '@/content';
import type { TeamMember } from '@/types/content';
import { Icon, type IconName } from '@/components/ui/Icon';

const LINKS: Array<{ key: keyof TeamMember['socials']; icon: IconName }> = [
  { key: 'linkedin', icon: 'linkedin' },
  { key: 'github', icon: 'github' },
  { key: 'website', icon: 'globe' },
];

function Avatar({ member }: { member: TeamMember }) {
  if (member.portrait) {
    return (
      <div className="avatar">
        <Image src={member.portrait.src} alt={member.portrait.alt} width={320} height={320} className="avatar__img" />
      </div>
    );
  }
  return (
    <div className="avatar avatar--mono" aria-hidden="true">
      <svg viewBox="0 0 160 160" className="avatar__grid" focusable="false">
        <path d="M53 0V160M107 0V160M0 53H160M0 107H160M0 160L160 0" />
      </svg>
      <span className="avatar__letters" dir="ltr">
        {member.monogram}
      </span>
    </div>
  );
}

export function TeamCard({ member }: { member: TeamMember }) {
  const links = LINKS.filter((l) => Boolean(member.socials[l.key]));
  return (
    <div className="team-card">
      <Avatar member={member} />
      <div className="team-card__body">
        <h3 className="team-card__name">{member.nameFa}</h3>
        <p className="team-card__latin">
          <bdi dir="ltr" lang="en">
            {member.name}
          </bdi>
        </p>
        <p className="team-card__role" data-placeholder={member.role ? undefined : 'true'}>
          {member.role ?? teamUi.rolePlaceholder}
        </p>
        <p className="team-card__bio" data-placeholder={member.bio ? undefined : 'true'}>
          {member.bio ?? teamUi.bioPlaceholder}
        </p>
        <div className="team-card__lists">
          <div>
            <h4 className="team-card__list-title">{teamUi.skillsTitle}</h4>
            {member.skills.length > 0 ? (
              <ul className="chips">
                {member.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            ) : (
              <p className="team-card__empty">{teamUi.skillsPlaceholder}</p>
            )}
          </div>
          {member.expertise.length > 0 ? (
            <div>
              <h4 className="team-card__list-title">{teamUi.expertiseTitle}</h4>
              <ul className="chips">
                {member.expertise.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
        {links.length > 0 ? (
          <ul className="team-card__links" aria-label={teamUi.linksTitle}>
            {links.map((l) => (
              <li key={l.key}>
                <a className="team-card__social" href={member.socials[l.key]} target="_blank" rel="noopener noreferrer">
                  <Icon name={l.icon} size={18} />
                  <span className="sr-only">
                    {teamUi.socialLabels[l.key]} {member.nameFa}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
