import { AppLink } from '@/components/AppLink';
import { safeColor, transparentOf } from '@/lib/color';
import type { PodcastSeries } from '@/types/podcast';

type SeriesCardProps = {
  series: PodcastSeries;
};

export function SeriesCard({ series }: SeriesCardProps) {
  const color = safeColor(series.accent_color);

  return (
    <AppLink
      to={`/podcasty#${series.id}`}
      className="glass group relative flex h-full w-full flex-col gap-4 overflow-hidden rounded-leaf p-3 transition-[transform,box-shadow] duration-700 ease-fluid hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent/20"
    >
      {/* Gradient: przezroczysty -> kolor serii */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-40"
        style={{ backgroundImage: `linear-gradient(135deg, ${transparentOf(color)}, ${color})` }}
        aria-hidden="true"
      />

      <div className="relative z-10 p-2">
        <div className="aspect-square overflow-hidden rounded-leaf-sm bg-ink-soft shadow-lg shadow-black/40">
          <img src={series.image_url} alt={series.title} loading="lazy" className="h-full w-full object-cover" />
        </div>
      </div>
      <div className="relative z-10 flex flex-1 flex-col gap-2 px-2 pb-2">
        <h3 className="text-lg text-white">{series.title}</h3>
        <p className="text-sm leading-normal text-white/75">{series.description}</p>
        <span className="mt-auto h-1 w-10 rounded-full bg-accent transition-all duration-700 ease-fluid group-hover:w-24" />
      </div>
    </AppLink>
  );
}