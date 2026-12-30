import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppLink } from '@/components/AppLink';
import { NAV_ITEMS, STUDIO_NAME } from '@/lib/site';

type SiteHeaderProps = {
  pathname: string;
};

export function SiteHeader({ pathname }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="glass mx-auto flex h-16 max-w-6xl items-center justify-between rounded-leaf-md px-4 sm:px-6">
        <AppLink to="/" className="group flex items-center p-2 -m-2">
          <img
         src="/LOGO_FENIKS_RGB_GRADIENT_.svg"
         alt={STUDIO_NAME}
         className="h-7 w-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] transition-all duration-500 ease-fluid group-hover:scale-105 group-hover:drop-shadow-[0_0_12px_rgba(0,0,0,0.95)]"
         />
        </AppLink>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Główna nawigacja">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.path;
            return (
              <AppLink
                key={item.path}
                to={item.path}
                aria-current={active ? 'page' : undefined}
                className={`relative py-2 text-sm font-bold text-white transition-opacity duration-500 ease-fluid after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-accent after:transition-transform after:duration-700 after:ease-fluid ${
                  active
                    ? 'after:scale-x-100'
                    : 'opacity-75 after:scale-x-0 hover:opacity-100 hover:after:scale-x-100'
                }`}
              >
                {item.label}
              </AppLink>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="btn btn-accent btn-icon text-white md:hidden"
          aria-label={menuOpen ? 'Zamknij menu' : 'Otwórz menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <X className="h-5 w-5 !stroke-white" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5 !stroke-white" aria-hidden="true" />
            )}
        </button>
      </div>

      {menuOpen && (
        <nav
          className="glass mx-auto mt-3 flex max-w-6xl animate-fade-up flex-col gap-1 rounded-leaf-md p-3 md:hidden"
          aria-label="Menu mobilne"
        >
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.path;
            return (
              <AppLink
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                aria-current={active ? 'page' : undefined}
                className={`rounded-leaf-sm px-5 py-3 text-base font-bold transition-all duration-500 ease-fluid hover:translate-x-1 hover:bg-white/10 ${
                  active ? 'bg-white/10 text-white' : 'text-white/85'
                }`}
              >
                {item.label}
              </AppLink>
            );
          })}
        </nav>
      )}
    </header>
  );
}
