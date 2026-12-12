import { sections, services } from '@/content';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ServiceExplorer } from './ServiceExplorer';

export function Services() {
  const copy = sections.services;
  return (
    <SectionContainer id="services">
      <SectionHeading id="services" title={copy.title} description={copy.description} />
      <ServiceExplorer services={services} />
    </SectionContainer>
  );
}
