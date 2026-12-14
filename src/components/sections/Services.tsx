import { sections, services } from '@/content';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ServiceExplorer } from './ServiceExplorer';

export function Services() {
  const copy = sections.services;
  return (
    <SectionContainer id="services" tone="dark">
      <SectionHeading
        id="services"
        kicker="CAPABILITIES"
        title={copy.title}
        description={copy.description}
        layout="split"
      />
      <ServiceExplorer services={services} />
    </SectionContainer>
  );
}
