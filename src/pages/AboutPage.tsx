import { PageIntro } from '@/components/PageIntro';
import { Headphones, Mails, Mic, Users } from 'lucide-react';
import { TeamMemberCard } from '@/components/TeamMemberCard';
import { useTeamMembers } from '@/hooks/useTeamMembers';

const SKELETON_ITEMS = [0, 1, 2, 3];
const GRID = 'flex flex-wrap justify-center gap-5';
const ITEM_WIDTH = 'w-full md:w-[calc(50%-0.625rem)]';

const VALUES = [
  {
    icon: Mic,
    title: 'Od studentów, dla studentów',
    text: 'Wszystkie treści, jakich uświadczycie na naszych profilach są tworzone w pełni przez studentów. To oni wychodzą z pomysłami, realizują je, zajmują się researchem, nagraniem, postprodukcją, a na koniec gotowy produkt trafia do Waszych uszu w formie podcastu!',
  },
  {
    icon: Headphones,
    title: 'Tyle do przesłuchania!',
    text: 'W każdym miesiącu Feniks publikuje nawet do kilkunastu odcinków z różnych serii podcastowych. Ich zakres tematyczny jest naprawdę szeroki - od sportu, przez media, literaturę, aż po biotechnologię! Tu każdy znajdzie coś dla siebie.',
  },
  {
    icon: Users,
    title: 'Wiedza, pasja i doświadczenie',
    text: 'Do naszych podcastów zapraszamy ludzi, którzy mają coś ciekawego do powiedzenia. Rozmawiamy z wykładowcami akademickimi, ekspertami, pasjonatami i osobami związanymi ze światem mediów czy sportu. Dzięki temu poruszamy tematy z wielu stron i odkrywamy historie, których nie znajdziecie nigdzie indziej.',
  },
];

export function AboutPage() {
  const state = useTeamMembers();
  return (
    <><section className="mx-auto max-w-6xl animate-fade-up px-5 pb-20 pt-32 sm:px-8 lg:pt-36">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-8">
          <PageIntro
            eyebrow="O nas"
            title="Poznaj nas bliżej!"
            description="Feniks to akademickie studio podcastowe Uniwersytetu Rzeszowskiego działające w ramach Centrum Mediów Akademickich." />
              <p className="text-base leading-normal text-white">
                Dajemy studentom przestrzeń do wyrażania siebie, opowiadania o swoich zainteresowaniach i rozwijania pasji do działania w mediach. Zdobywamy doświadczenie, poznajemy nowych ludzi, a przy okazji spędzamy czas robiąc to, co nas kręci. 
              </p>
        </div>

        <div className="group overflow-hidden rounded-leaf shadow-2xl shadow-black/40 ring-1 ring-white/10">
          <img
            src="/zdj/F_studio2025.webp"
            alt="Studio nagrań z mikrofonem i słuchawkami"
            className="aspect-[4/3] h-full w-full object-cover transition-transform duration-1000 ease-fluid group-hover:scale-105" />
        </div>
      </div>

      <ul className="mt-20 grid gap-6 md:grid-cols-3">
        {VALUES.map(({ icon: Icon, title, text }) => (
          <li
            key={title}
            className="glass group flex flex-col gap-4 rounded-leaf p-7 transition-all duration-700 ease-fluid hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent/20"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-leaf-sm bg-accent shadow-lg shadow-accent/30 transition-transform duration-700 ease-fluid group-hover:-rotate-6 group-hover:scale-110">
              <Icon className="h-5 w-5 text-white" aria-hidden="true" />
            </span>
            <h2 className="text-lg text-white">{title}</h2>
            <p className="text-sm leading-normal text-white/75">{text}</p>
          </li>
        ))}
      </ul>
    </section>

<section className="border-t border-white/10 py-12 sm:py-20">
  <div className="mx-auto flex max-w-6xl flex-col gap-14 px-5 sm:gap-20 sm:px-8">
    {/* Blok 1: tekst po lewej, zdjęcie po prawej */}
    <div className="grid items-center gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-6">
      <div className="flex max-w-xl flex-col gap-3 md:order-1">
        <h2 className="text-3xl text-white sm:text-4xl">Z radia w podcasty</h2>
        <p className="text-base leading-normal text-white/75">
          W 2025 roku Radio Feniks zmieniło się w studio podcastowe. Zmiana formuły podyktowana była adaptacją do nowych realiów rynkowych – młodzi ludzie będący naszą grupą docelową, coraz częściej sięgają po podcasty. Chcemy więc nie tylko dostarczać im treści do słuchania w wolnym czasie, ale też stworzyć miejsce, w którym mogą się rozwijać.
        </p>
      </div>
      <div className="group overflow-hidden rounded-leaf shadow-2xl shadow-black/40 ring-1 ring-white/10 md:order-2">
        <img
          src="/zdj/F_cisza.webp"
          alt="Zapalony sygnalizator z napisem CISZA"
          loading="lazy"
          className="aspect-[16/9] h-full w-full object-cover transition-transform duration-1000 ease-fluid group-hover:scale-105"
        />
      </div>
    </div>

    {/* Blok 2: zdjęcie po lewej, tekst po prawej (wyrównany do prawej) */}
    <div className="grid items-center gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-6">
      <div className="flex max-w-xl flex-col gap-3 md:order-2 md:justify-self-end md:text-right">
        <h2 className="text-3xl text-white sm:text-4xl">Cztery piony - wspólny proces</h2>
        <p className="text-base leading-normal text-white/75">
          Organizacja pracy w Feniksie jest spójna z procesem powstawania każdego podcastu. Pion programowy odpowiada za przygotowanie i merytorykę odcinka, pion techniczny przygotowuje i realizuje nagranie, pion wizerunkowy dba o oprawę graficzną i promocję podcastu w mediach społecznościowych, a pion marketingowy nawiązuje kontakty zewnętrzne.
        </p>
      </div>
      <div className="group overflow-hidden rounded-leaf shadow-2xl shadow-black/40 ring-1 ring-white/10 md:order-1">
        <img
          src="/zdj/F_zebranie.webp"
          alt="Spotkanie redakcyjne Feniksa"
          loading="lazy"
          className="aspect-[16/9] h-full w-full object-cover transition-transform duration-1000 ease-fluid group-hover:scale-105"
        />
      </div>
    </div>

    {/* Blok 3: tekst po lewej, zdjęcie po prawej */}
    <div className="grid items-center gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-6">
      <div className="flex max-w-xl flex-col gap-3 md:order-1">
        <h2 className="text-3xl text-white sm:text-4xl">Sprzęt, który daje możliwości</h2>
        <p className="text-base leading-normal text-white/75">
          Feniks to wyjątkowe miejsce, w którym możesz rozwijać swoje pasje, poszerzać umiejętności i zdobywać doświadczenie działając na sprzęcie faktycznie wykorzystywanym w poważnych redakcjach.
        </p>
      </div>
      <div className="group overflow-hidden rounded-leaf shadow-2xl shadow-black/40 ring-1 ring-white/10 md:order-2">
        <img
          src="/zdj/F_sprzet.webp"
          alt="Konsoleta realizatorska"
          loading="lazy"
          className="aspect-[16/9] h-full w-full object-cover transition-transform duration-1000 ease-fluid group-hover:scale-105"
        />
      </div>
    </div>
  </div>
</section>

    <section className="border-t border-white/10 py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex max-w-2xl flex-col gap-3">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Zarząd</p>
          <h2 className="text-3xl text-white sm:text-4xl">Ludzie, którzy tworzą Feniksa</h2>
          <p className="text-base leading-normal text-white/75">
            Wszyscy działamy w studiu jako studenci. Poznaj osoby odpowiedzialne za nasze odcinki.
          </p>
        </div>

        {state.status === 'loading' && (
          <div className={GRID}>
            {SKELETON_ITEMS.map((item) => (
              <div
                key={item}
                className={`${ITEM_WIDTH} h-40 animate-pulse rounded-leaf bg-white/10`}
              />
            ))}
          </div>
        )}

{state.status === 'error' && (
  <p className="glass rounded-leaf-md px-6 py-8 text-center text-sm text-white/80">
    Nie udało się wczytać listy ekipy. Odśwież stronę, aby spróbować ponownie.
  </p>
)}

{state.status === 'success' && state.members.length === 0 && (
  <p className="glass rounded-leaf-md px-6 py-8 text-center text-sm text-white/80">
    Wkrótce pojawią się tu osoby z ekipy Feniksa.
  </p>
)}

        {state.status === 'success' && state.members.length > 0 && (
          <ul className={GRID}>
            {state.members.map((member) => (
              <li key={member.id} className={ITEM_WIDTH}>
                <TeamMemberCard member={member} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>

        <section className="border-t border-white/10 py-12">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-10 flex flex-col gap-6 items-center text-center">
            <div className="flex max-w-xl flex-col gap-3">
              <h1 className="text-3xl text-white sm:text-4xl">Skontaktuj się z nami</h1>
              <p className="text-base leading-normal text-white/75">
                Masz pomysł na podcast, chcesz nawiązać współpracę albo po prostu zostawić komentarz? Napisz do nas w mediach społecznościowych (znajdziesz nas pod <strong>@studiopodcastowefeniks</strong>) lub na adres mailowy:
              </p>
           </div>
         </div>
        </div>
          <a
            className="btn-txt group glass flex mx-auto my-auto w-fit items-center gap-1 rounded-leaf-md px-6 py-3 transition-all duration-700 ease-fluid hover:-translate-y-1 hover:shadow-2xl hover:shadow-accent/20"
            href="mailto:kontakt.radiofeniks@gmail.com"
          >
            <span className="flex h-10 w-10 text-white">
              <Mails className="flex -translate-x-2 mx-auto my-auto h-6 w-6" />
            </span>
            <span className="flex flex-1 flex-col">
              <span className="text-sm font-bold text-white">kontakt.radiofeniks@gmail.com</span>
            </span>
          </a>
        </section></>
  );
}