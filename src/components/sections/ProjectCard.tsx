import { projectsUi } from '@/content';
import type { Project } from '@/types/content';
import { Badge } from '@/components/ui/Badge';
import { Icon } from '@/components/ui/Icon';
import { ProjectVisual } from './ProjectVisual';

export function ProjectCard({ project }: { project: Project }) {
  const external = { target: '_blank', rel: 'noopener noreferrer' } as const;
  return (
    <article className="facet project-card" data-featured={project.featured ? 'true' : undefined}>
      <ProjectVisual thumbnail={project.thumbnail} placeholder={!project.thumbnail} label={project.thumbnail ? undefined : projectsUi.slotLabel} />
      <div className="project-card__body">
        <div className="project-card__meta">
          <Badge tone="accent">{projectsUi.statusLabels[project.status]}</Badge>
          <Badge>{project.category}</Badge>
        </div>
        <h3 className="project-card__title">{project.name}</h3>
        <p className="project-card__text">{project.description}</p>
        {project.technologies.length > 0 ? (
          <ul className="project-card__tech" aria-label="فناوری‌ها">
            {project.technologies.map((t) => (
              <li key={t} dir="ltr" lang="en">
                {t}
              </li>
            ))}
          </ul>
        ) : null}
        {project.url || project.caseStudyUrl ? (
          <div className="project-card__links">
            {project.url ? (
              <a className="text-link" href={project.url} {...external}>
                {projectsUi.visitLabel}
                <Icon name="external" size={16} />
              </a>
            ) : null}
            {project.caseStudyUrl ? (
              <a className="text-link" href={project.caseStudyUrl}>
                {projectsUi.caseStudyLabel}
                <Icon name="arrow-end" size={16} />
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
