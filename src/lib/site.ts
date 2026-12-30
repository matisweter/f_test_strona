import type { ComponentType } from 'react';
import { Facebook, Instagram, Youtube } from 'lucide-react';
import { TikTokIcon } from '@/components/TikTokIcon';

export const STUDIO_NAME = 'Feniks';

export const NAV_ITEMS = [
  { label: 'Start', path: '/' },
  { label: 'Podcasty', path: '/podcasty' },
  { label: 'O nas', path: '/o-nas' },
  { label: 'Rekrutacja', path: '/rekrutacja' }
];

export type SocialLink = {
  label: string;
  handle: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'YouTube',
    handle: 'Kanał Feniks',
    href: 'https://www.youtube.com/channel/UC_dGX4bvbZfgEKWiFL6ekkw?sub_confirmation=1',
    icon: Youtube,
  },
  {
    label: 'Instagram',
    handle: '@studiopodcastowefeniks',
    href: 'https://www.instagram.com/studiopodcastowefeniks',
    icon: Instagram,
  },
  {
    label: 'Facebook',
    handle: '@studiopodcastowefeniks',
    href: 'https://www.facebook.com/studiopodcastowefeniks',
    icon: Facebook,
  },
  {
    label: 'TikTok',
    handle: '@studiopodcastowefeniks',
    href: 'https://www.tiktok.com/@studiopodcastowefeniks',
    icon: TikTokIcon,
  },
];
