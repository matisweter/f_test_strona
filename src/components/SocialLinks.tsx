import { ArrowUpRight } from 'lucide-react';
import { SOCIAL_LINKS } from '@/lib/site';

export function SocialLinks() {
  return (
    <ul className="flex flex-col gap-3">
      {SOCIAL_LINKS.map(({ label, handle, href, icon: Icon }) => (
        <li key={label} className="glass-static rounded-leaf-md">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-leaf-md px-5 py-4 transition-transform duration-700 ease-fluid hover:-translate-y-1"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white shadow-lg shadow-accent/30 transition-all duration-700 ease-fluid group-hover:-rotate-6 group-hover:scale-110">
              <Icon className="h-5 w-5" />
            </span>
            <span className="flex flex-1 flex-col">
              <span className="text-sm font-bold text-white">{label}</span>
              <span className="text-xs text-white/65">{handle}</span>
            </span>
            <ArrowUpRight
              className="h-4 w-4 text-white/60 transition-all duration-700 ease-fluid group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent"
              aria-hidden="true"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}