import { AppLink } from '@/components/AppLink';
import { SOCIAL_LINKS, STUDIO_NAME } from '@/lib/site';

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-12 sm:flex-row sm:justify-between sm:px-8">
        <AppLink to="/" className="flex items-center transition-opacity duration-500 ease-fluid hover:opacity-80">
          <img src="/LOGO_FENIKS_RGB_GRADIENT_.svg" alt={STUDIO_NAME} className="h-6 w-auto" />
        </AppLink>

        <div className="flex items-center gap-3">
          {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
            <a key={label} href={href} aria-label={label} className="btn btn-accent btn-icon">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
          ))}
        </div>

        <div className="flex flex-col items-center sm:items-end">
          <p className="text-xs text-white/60">
           © {new Date().getFullYear()} {STUDIO_NAME}.
          </p>
          <p className="text-xs text-white/60">
            Akademickie studio podcastowe Uniwersytetu Rzeszowskiego.
         </p>
        </div>
      </div>
    </footer>
  );
}