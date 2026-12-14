import { projectsUi } from '@/content';
import { Button } from '@/components/ui/Button';
import { ProjectVisual } from './ProjectVisual';

/** Intentional empty state: three hatched slots in a bento layout, clearly labelled as placeholders. */
export function ProjectsEmptyState() {
  return (
    <div className="projects-empty">
      <div className="projects-empty__bento" role="group" aria-label={projectsUi.slotLabel}>
        <div className="facet projects-empty__slot projects-empty__slot--wide">
          <ProjectVisual placeholder label={projectsUi.slotLabel} />
        </div>
        <div className="facet projects-empty__slot">
          <ProjectVisual placeholder label={projectsUi.slotLabel} />
        </div>
        <div className="facet projects-empty__slot">
          <ProjectVisual placeholder label={projectsUi.slotLabel} />
        </div>
      </div>
      <div className="projects-empty__message">
        <p className="projects-empty__kicker" aria-hidden="true">
          {'// next case study'}
        </p>
        <h3 className="projects-empty__title">{projectsUi.emptyTitle}</h3>
        <p className="projects-empty__text">{projectsUi.emptyBody}</p>
        <p className="projects-empty__hint">{projectsUi.slotHint}</p>
        <Button href={projectsUi.cta.href} icon="arrow-end" size="lg">
          {projectsUi.cta.label}
        </Button>
      </div>
    </div>
  );
}
