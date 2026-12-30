import { AppLink } from '@/components/AppLink';
import { PageIntro } from '@/components/PageIntro';
import { ArrowRight } from 'lucide-react';

export function JoinUsPage() {
  return (
    <><section className="mx-auto max-w-6xl animate-fade-up px-5 pb-20 pt-32 sm:px-8 lg:pt-36">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-4">
      <PageIntro
        eyebrow="Rekrutacja"
        title="Dołącz do załogi"
        description="Trwa rekrutacja na nowych członków Studia Podcastowego Feniks. Spróbuj swoich szans i wypełnij formularz już teraz!"
      />
        <p className="text-base leading-normal text-white">
         W Feniksie funkcjonują cztery piony, które odpowiadają za sprawy związane z poszczególnymi etapami powstawania podcastów. Możesz wybrać te obszary, w których czujesz się najlepiej. Czekają na Ciebie:
       </p>
       <ul className="flex flex-col list-disc pl-5 gap-2 mb-4 text-white">
         <li><strong>Pion programowy</strong> - Masz głowę pełną pomysłów? Przekuj je w podcasty!</li>
         <li><strong>Pion wizerunkowy</strong> - Rolki, grafiki i social media: jeśli to Twoje klimaty, szukamy właśnie Ciebie!</li>
         <li><strong>Pion marketingowy</strong> - Masz smykałkę do kontaktów i organizacji? Otwórz z nami drzwi do nowych możliwości!</li>
         <li><strong>Pion techniczny</strong> - Wiesz, jak okiełznać mikrofon i mikser? A może chcesz się tego nauczyć? Zapraszamy na pokład!</li>
        </ul>
      <div>
       <a
         href="https://forms.gle/3X1gUeyRFcxe8HnN6"
         target="_blank"
        rel="noopener noreferrer"
        className="btn btn-accent mx-auto my-auto w-fit items-center mb-4 group"
        >
          Formularz rekrutacyjny
        <ArrowRight className="h-4 w-4 transition-transform duration-700 ease-fluid group-hover:translate-x-1" aria-hidden="true" />
        </a>
      </div>
        </div>

<figure>
  <div className="group overflow-hidden rounded-leaf shadow-2xl shadow-black/40 ring-1 ring-white/10">
    <img
      src="/zdj/feniks_zaloga.jpg"
      alt="Wspólna fotografia członków Studia Podcastowego Feniks"
      className="aspect-[4/3] h-full w-full object-cover transition-transform duration-1000 ease-fluid group-hover:scale-105"
    />
  </div>
  <figcaption className="mt-3 text-sm italic text-white/70">
    Już wkrótce nasz skład może powiększyć się także o Ciebie! Nie zwlekaj - wypełnij formularz już teraz!
  </figcaption>
</figure>
      </div>


    </section></>
  );
}