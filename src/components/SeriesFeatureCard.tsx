import { ExternalLink, Users } from 'lucide-react';
import { CarouselArrows } from '@/components/CarouselArrows';
import { useHorizontalScroll } from '@/hooks/useHorizontalScroll';
import { usePlaylistEpisodes } from '@/hooks/usePlaylistEpisodes';
import { formatPolishDate } from '@/lib/format';
import type { PodcastSeries } from '@/types/podcast';

type SeriesFeatureCardProps = {
  series: PodcastSeries;
};

const DEFAULT_COLOR = '#f97316'; // kolor domyślny (hex), zmień na swój

const safeColor = (value: string | null | undefined) =>
  value && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value) ? value : DEFAULT_COLOR;

export function SeriesFeatureCard({ series }: SeriesFeatureCardProps) {
  const color = safeColor(series.accent_color);

  return (
    <article
      id={series.id}
      className="glass relative flex scroll-mt-28 flex-col gap-8 overflow-hidden rounded-leaf p-6 sm:p-8"
    >
      {/* Gradient: od koloru domyślnego do koloru z bazy */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-30"
        style={{ backgroundImage: `linear-gradient(135deg, ${color}00, ${color})` }}
        aria-hidden="true"
      />    

      <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-start">
        <div className="aspect-square w-full shrink-0 overflow-hidden rounded-leaf-sm bg-ink-soft shadow-lg shadow-black/40 md:w-56 lg:w-64">
          <img src={series.image_url} alt={series.title} loading="lazy" className="h-full w-full object-cover" />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <h2 className="text-3xl text-white sm:text-4xl">{series.title}</h2>
          <p className="flex items-center gap-2 text-base font-bold text-white/90">
            <Users className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
            {series.hosts}
          </p>
          <p className="max-w-prose text-base leading-normal text-white/75">{series.description}</p>
          <a
            href={`https://www.youtube.com/playlist?list=${series.playlist_id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-accent mt-auto self-start"
          >
            Cała playlista na YouTube
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="relative z-10 border-t border-white/10 pt-8">
        <SeriesEpisodes playlistId={series.playlist_id} />
      </div>
    </article>
  );
}

const SKELETON_ITEMS = [0, 1, 2, 3];

function SeriesEpisodes({ playlistId }: { playlistId: string }) {
  const state = usePlaylistEpisodes(playlistId);
  const { trackRef, canScrollPrev, canScrollNext, updateScrollState, scrollByPage } = useHorizontalScroll(
    state.status,
  );

  if (state.status === 'loading') {
    return (
      <div className="flex gap-5 overflow-hidden">
        {SKELETON_ITEMS.map((item) => (
          <div key={item} className="flex w-56 shrink-0 flex-col gap-3 sm:w-64">
            <div className="aspect-video animate-pulse rounded-leaf-sm bg-white/10" />
            <div className="h-4 w-4/5 animate-pulse rounded-leaf-sm bg-white/10" />
          </div>
        ))}
      </div>
    );
  }

  if (state.status === 'error') {
    return (
      <p className="glass rounded-leaf-md px-6 py-6 text-center text-sm text-white/80">
        Nie udało się wczytać odcinków tej serii. Odśwież stronę, aby spróbować ponownie.
      </p>
    );
  }

  if (state.playlist.episodes.length === 0) {
    return (
      <p className="glass rounded-leaf-md px-6 py-6 text-center text-sm text-white/80">
        Pierwsze odcinki pojawią się wkrótce.
      </p>
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-4">
        <h3 className="text-xs text-white/80">Odcinki</h3>
        <CarouselArrows
          canScrollPrev={canScrollPrev}
          canScrollNext={canScrollNext}
          onPrev={() => scrollByPage(-1)}
          onNext={() => scrollByPage(1)}
          prevLabel="Poprzednie odcinki"
          nextLabel="Następne odcinki"
        />
      </div>

      <div
        ref={trackRef}
        onScroll={updateScrollState}
        className="-mx-2 flex snap-x snap-mandatory gap-5 overflow-x-auto px-2 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {state.playlist.episodes.map((episode) => (
          <a
            key={episode.videoId}
            href={`https://www.youtube.com/watch?v=${episode.videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-56 shrink-0 snap-start flex-col gap-3 rounded-leaf-sm sm:w-64"
          >
            <div className="relative aspect-video overflow-hidden rounded-leaf-sm bg-ink-soft ring-1 ring-white/10">
              <img
                src={`https://i.ytimg.com/vi/${episode.videoId}/hqdefault.jpg`}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-1000 ease-fluid group-hover:scale-105"
              />
            </div>
            <h4 className="line-clamp-2 text-sm text-white transition-colors duration-500 group-hover:text-accent">
              {episode.title}
            </h4>
            <time dateTime={episode.published} className="text-xs text-white/65">
              {formatPolishDate(episode.published)}
            </time>
          </a>
        ))}
      </div>
    </div>
  );
}