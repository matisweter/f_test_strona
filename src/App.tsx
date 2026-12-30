import type { ComponentType } from 'react';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { usePathname } from '@/lib/navigation';
import { AboutPage } from '@/pages/AboutPage';
import { ContactPage } from '@/pages/ContactPage';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { PodcastsPage } from '@/pages/PodcastsPage';
import { JoinUsPage } from '@/pages/JoinUsPage';

// Adres strony -> strona, która ma się pokazać
const PAGES: Record<string, ComponentType> = {
  '/': HomePage,
  '/podcasty': PodcastsPage,
  '/o-nas': AboutPage,
  '/kontakt': ContactPage,
  '/rekrutacja': JoinUsPage,
};

function App() {
  const pathname = usePathname();
  const Page = PAGES[pathname] ?? NotFoundPage;

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-[#171b1a] to-[#0c0f0e]">
      {/* Definicja gradientu używanego przez ikony (np. ikonę Play) */}
      <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="feniks-icon-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#ffb79a" />
          </linearGradient>
        </defs>
      </svg>
      <SiteHeader pathname={pathname} />
      <main className="flex-1">
        <Page />
      </main>
      <SiteFooter />
    </div>
  );
}

export default App;
