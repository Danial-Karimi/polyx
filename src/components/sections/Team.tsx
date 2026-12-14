import { sections, teamMembers } from '@/content';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TeamCarousel } from './TeamCarousel';

export function Team() {
  const copy = sections.team;
  return (
    <SectionContainer id="team" tone="light">
      <SectionHeading
        id="team"
        kicker="THE TEAM"
        title={copy.title}
        description={copy.description}
        layout="split"
      />
      <TeamCarousel members={teamMembers} />
    </SectionContainer>
  );
}
