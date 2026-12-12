import Image from 'next/image';
import type { Project } from '@/types/content';

interface ProjectVisualProps {
  thumbnail?: Project['thumbnail'];
  /** Placeholders are hatched so they can never be mistaken for real work. */
  placeholder?: boolean;
  label?: string;
}

export function ProjectVisual({ thumbnail, placeholder = false, label }: ProjectVisualProps) {
  if (thumbnail && !placeholder) {
    return (
      <div className="project-visual">
        <Image
          src={thumbnail.src}
          alt={thumbnail.alt}
          width={thumbnail.width}
          height={thumbnail.height}
          sizes="(min-width: 64rem) 40vw, 100vw"
          className="project-visual__img"
        />
      </div>
    );
  }
  return (
    <div className="project-visual project-visual--placeholder" aria-hidden="true">
      {label ? <span className="project-visual__label">{label}</span> : null}
    </div>
  );
}
