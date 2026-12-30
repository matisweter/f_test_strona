import { ArrowRight } from 'lucide-react';
import { AppLink } from '@/components/AppLink';
import { LatestEpisode } from '@/components/LatestEpisode';
import { SeriesCarousel } from '@/components/SeriesCarousel';
import { SocialLinks } from '@/components/SocialLinks';
import { PageIntro } from '@/components/PageIntro';

export function HomePage() {
  return (
    <>
      <section className="mx-auto max-w-6xl animate-fade-up px-5 pb-20 pt-28 sm:px-8 lg:pt-36">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12">
          <LatestEpisode />

          <aside className="flex flex-col gap-5 lg:pt-2">
            <div className="flex flex-col gap-2 mt-6">
              <h2 className="text-xl text-white">Rekrutacja trwa🗂️</h2>
              <p className="text-sm leading-normal text-white/70">
                Wypełnij formularz i dołącz do naszej ekipy!
              </p>
              <div className="mt-2">
            <AppLink to="/rekrutacja" className="btn btn-accent group">
              Dowiedz się więcej
              <ArrowRight className="h-4 w-4 transition-transform duration-700 ease-fluid group-hover:translate-x-1" aria-hidden="true" />
            </AppLink>
              </div>
            </div>
            <div className="flex flex-col gap-2 mt-10">
              <h2 className="text-xl text-white">Nasze social media🤳</h2>
              <p className="text-sm leading-normal text-white/70">
                Zaobserwuj nas, aby nie przegapić niczego ze świata Feniksa!
              </p>
            </div>
            
            <SocialLinks />
          </aside>
        </div>
      </section>

      <section className="border-t border-white/10 py-12 sm:py-18">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-8">
          <PageIntro
            eyebrow="Nasze podcasty"
            title="Posłuchaj czegoś nowego!"
            description="Na naszym kanale znajdziesz bogatą ofertę podcastów tematycznych. Przesuń listę, kliknij interesujący Cię podcast i zacznij słuchać!" />
            </div>
            <AppLink to="/podcasty" className="btn btn-accent group">
              Zobacz wszystkie podcasty
              <ArrowRight className="h-4 w-4 transition-transform duration-700 ease-fluid group-hover:translate-x-1" aria-hidden="true" />
            </AppLink>
          </div>

          <SeriesCarousel />
        </div>
      </section>

      <section className="border-t border-white/10 py-12 sm:py-18">
  <div className="mx-auto max-w-6xl px-5 sm:px-8">
    <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex max-w-xl flex-col gap-3">
         <PageIntro
            eyebrow="O nas"
            title="Czym jest Feniks?"
            description="Feniks to studio podcastowe działające przy Centrum Mediów Akademickich Uniwersytetu Rzeszowskiego. Tworzymy studenckie podcasty i rozmawiamy o tematach, które nas interesują." />
      </div>
      <AppLink to="/o-nas" className="btn btn-accent group">
        Poznaj nas bliżej
        <ArrowRight className="h-4 w-4 transition-transform duration-700 ease-fluid group-hover:translate-x-1" aria-hidden="true" />
      </AppLink>
    </div>
  </div>
</section>
    </>
  );
}
