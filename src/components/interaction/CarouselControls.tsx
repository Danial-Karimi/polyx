import { IconButton } from '@/components/ui/IconButton';

interface CarouselControlsProps {
  onPrevious: () => void;
  onNext: () => void;
  previousLabel: string;
  nextLabel: string;
  controlsId?: string;
}

/** Previous sits at the inline start and next at the inline end; icons mirror automatically in RTL. */
export function CarouselControls({ onPrevious, onNext, previousLabel, nextLabel, controlsId }: CarouselControlsProps) {
  return (
    <div className="carousel-controls">
      <IconButton label={previousLabel} icon="arrow-start" onClick={onPrevious} aria-controls={controlsId} className="icon-btn--outline" />
      <IconButton label={nextLabel} icon="arrow-end" onClick={onNext} aria-controls={controlsId} className="icon-btn--outline" />
    </div>
  );
}
