import { PageIntro } from '@/components/PageIntro';
import { SeriesFeatureCard } from '@/components/SeriesFeatureCard';
import { usePodcastSeries } from '@/hooks/usePodcastSeries';
import { useScrollToHashTarget } from '@/hooks/useScrollToHashTarget';

export function PodcastsPage() {
  const state = usePodcastSeries();
  useScrollToHashTarget(state.status === 'success');

  return (
    <section className="mx-auto max-w-6xl animate-fade-up px-5 pb-20 pt-32 sm:px-8 lg:pt-36">
      <PageIntro
        eyebrow="Podcasty"
        title="Wszystkie nasze serie"
        description="Różne zainteresowania, różne perspektywy, jedno miejsce. Poznaj nasze podcasty i wybierz coś dla siebie!"
      />

      <div className="mt-14">
        {state.status === 'loading' && (
          <div className="flex flex-col gap-8">
            {[0, 1].map((item) => (
              <div key={item} className="h-[32rem] animate-pulse rounded-leaf bg-white/10" />
            ))}
          </div>
        )}

        {state.status === 'error' && (
          <p className="glass rounded-leaf-md px-6 py-8 text-center text-sm text-white/80">
            Nie udało się wczytać listy serii. Odśwież stronę, aby spróbować ponownie.
          </p>
        )}

        {state.status === 'success' && state.series.length === 0 && (
          <p className="glass rounded-leaf-md px-6 py-8 text-center text-sm text-white/80">
            Wkrótce pojawią się tu nasze serie podcastowe.
          </p>
        )}

        {state.status === 'success' && state.series.length > 0 && (
          <div className="flex flex-col gap-8">
            {state.series.map((series) => (
              <SeriesFeatureCard key={series.id} series={series} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
