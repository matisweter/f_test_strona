import { PageIntro } from '@/components/PageIntro';
import { AppLink } from '@/components/AppLink';

export function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-6xl animate-fade-up flex-col items-center justify-center gap-8 px-5 pb-20 pt-32 text-center sm:px-8">
      <PageIntro
        eyebrow="Błąd 404"
        title="Tej strony nie ma... 🫥"
        description="Adres mógł się zmienić albo został wpisany z błędem. Wróć na stronę główną i odkryj nasze podcasty!"
      />
      <AppLink to="/" className="btn btn-accent">
        Strona główna
      </AppLink>
    </section>
  );
}
