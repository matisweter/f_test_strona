import { PageIntro } from '@/components/PageIntro';
import { SocialLinks } from '@/components/SocialLinks';

export function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl animate-fade-up px-5 pb-20 pt-32 sm:px-8 lg:pt-36">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <PageIntro
          eyebrow="Kontakt"
          title="Porozmawiajmy"
          description="Masz pomysł na gościa, chcesz nawiązać współpracę albo po prostu zostawić komentarz? Napisz do nas w mediach społecznościowych, odpowiadamy regularnie."
        />

        <div className="glass rounded-leaf p-6 sm:p-8">
          <h2 className="mb-6 text-lg text-white">Znajdziesz nas w sieci</h2>
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}
