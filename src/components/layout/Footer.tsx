import React from 'react';
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { APP_CONFIG, UI_LABELS } from '../../config';
import { BrandEmblem } from '../shared';

interface FooterProps {
  onHomeClick?: () => void;
  onAboutClick?: () => void;
  onCoursesClick?: () => void;
  onRankingClick?: () => void;
  onProfileClick?: () => void;
}

const SOCIAL_LINKS = [
  { name: 'Facebook', href: 'https://facebook.com/diogossilas', icon: Facebook },
  { name: 'Instagram', href: 'https://instagram.com/diogossilas', icon: Instagram },
  {
    name: 'X',
    href: 'https://x.com/diogossilas',
    icon: () => (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/diogossilas', icon: Linkedin },
  {
    name: 'Threads',
    href: 'https://threads.net/@diogossilas',
    icon: () => (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <path d="M19 12c0-4.97-3.13-8-7.5-8S4 7.36 4 12s3.13 8 7.5 8c2.7 0 4.86-.93 6.25-2.5" />
        <path d="M15.5 11.5c0-2-1.3-3.5-3.3-3.5-1.6 0-2.8.8-3.3 2" />
        <path d="M15.5 11.5v1.5c0 1.4.8 2.5 2 2.5s2-1.1 2-3.5" />
        <path d="M15.5 13c0 1.6-1.2 2.7-3 2.7-1.7 0-2.8-.9-2.8-2.2 0-1.4 1.3-2.3 3.3-2.3h2.5" />
      </svg>
    ),
  },
  { name: 'YouTube', href: 'https://youtube.com/@diogossilas', icon: Youtube },
  {
    name: 'TikTok',
    href: 'https://tiktok.com/diogossilas',
    icon: () => (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    ),
  },
  {
    name: 'GitHub',
    href: 'https://github.com/diogossilas',
    icon: () => (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
];

export const Footer: React.FC<FooterProps> = ({
  onHomeClick,
  onAboutClick,
  onCoursesClick,
  onRankingClick,
  onProfileClick,
}) => {
  return (
    <footer className="w-full bg-[#050507] border-t border-[#333846]">
      <div className="w-full px-4 sm:px-6 lg:px-10 py-12 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <BrandEmblem className="h-8 w-8" />
              <span className="font-display text-base font-bold tracking-wide text-[#f4f4f1]">
                Diogo Silas
              </span>
            </div>
            <p className="text-sm text-[#c8cdd6] leading-relaxed max-w-sm">
              {UI_LABELS.footer.tagline}
            </p>
          </div>

          {/* Navegação dividida em duas colunas pequenas */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#c9a227]">
              {UI_LABELS.footer.navigationTitle}
            </h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#c8cdd6] max-w-[260px]">
              <ul className="space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={onHomeClick}
                    className="hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {UI_LABELS.nav.home}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onCoursesClick}
                    className="hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {UI_LABELS.nav.courses}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onAboutClick}
                    className="hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {UI_LABELS.nav.about}
                  </button>
                </li>
              </ul>

              <ul className="space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={onRankingClick}
                    className="hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {UI_LABELS.nav.ranking}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onProfileClick}
                    className="hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {UI_LABELS.nav.profile}
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#c9a227]">
              Redes Sociais
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#c8cdd6]">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 hover:text-white transition-colors"
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{social.name}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-[#252933] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#98a1b2]">
          <span>
            &copy; {new Date().getFullYear()} {APP_CONFIG.brandName}.{' '}
            {UI_LABELS.footer.copyrightSuffix}
          </span>
          <span>@diogossilas</span>
        </div>
      </div>
    </footer>
  );
};
