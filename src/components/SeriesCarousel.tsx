import { useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SeriesCard } from '@/components/SeriesCard';
import { usePodcastSeries } from '@/hooks/usePodcastSeries';

const arrowClass =
  'hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/30 text-white backdrop-blur-md transition-all duration-500 ease-fluid hover:scale-110 hover:bg-black/50 sm:flex';

export function SeriesCarousel() {
  const state = usePodcastSeries();

  // Hook musi być wywołany przed wszystkimi "return" poniżej
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' }, [
    Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true }),
  ]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  if (state.status === 'loading') {
    return (
      <div className="flex gap-6 overflow-hidden">
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="h-[26rem] w-64 shrink-0 animate-pulse rounded-leaf bg-white/10" />
        ))}
      </div>
    );
  }

  if (state.status === 'error') {
    return (
      <p className="glass rounded-leaf-md px-6 py-8 text-center text-sm text-white/80">
        Nie udało się wczytać listy serii. Odśwież stronę, aby spróbować ponownie.
      </p>
    );
  }

  if (state.series.length === 0) {
    return (
      <p className="glass rounded-leaf-md px-6 py-8 text-center text-sm text-white/80">
        Wkrótce pojawią się tu nasze serie podcastowe.
      </p>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <button type="button" onClick={scrollPrev} className={arrowClass} aria-label="Poprzednie serie">
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>

      <div
        ref={emblaRef}
        className="min-w-0 flex-1 cursor-grab overflow-hidden py-4 active:cursor-grabbing"
      >
        <div className="-ml-6 flex">
          {state.series.map((series) => (
            <div key={series.id} className="h-[26rem] w-64 shrink-0 pl-6 sm:w-72 box-content">
              <SeriesCard series={series} />
            </div>
          ))}
        </div>
      </div>

      <button type="button" onClick={scrollNext} className={arrowClass} aria-label="Następne serie">
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );
}