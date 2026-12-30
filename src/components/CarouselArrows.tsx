import { ChevronLeft, ChevronRight } from 'lucide-react';

type CarouselArrowsProps = {
  canScrollPrev: boolean;
  canScrollNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  prevLabel: string;
  nextLabel: string;
};

export function CarouselArrows({ canScrollPrev, canScrollNext, onPrev, onNext, prevLabel, nextLabel }: CarouselArrowsProps) {
  return (
    <div className="flex gap-3">
      <button type="button" onClick={onPrev} disabled={!canScrollPrev} aria-label={prevLabel} className="btn btn-accent btn-icon">
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <button type="button" onClick={onNext} disabled={!canScrollNext} aria-label={nextLabel} className="btn btn-accent btn-icon">
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );
}
