import { projects, sections } from '@/content';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProjectCard } from './ProjectCard';
import { ProjectsEmptyState } from './ProjectsEmptyState';
import type { Project } from '@/types/content';

export function Projects({ items = projects }: { items?: Project[] }) {
  const copy = sections.projects;
  return (
    <SectionContainer id="projects" tone="raised">
      <SectionHeading id="projects" title={copy.title} description={copy.description} />
      {items.length === 0 ? (
        <ProjectsEmptyState />
      ) : (
        <div className="projects-grid">
          {items.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </SectionContainer>
  );
}
