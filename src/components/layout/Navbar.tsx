import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Search, X, Play, Layers, BookOpen, Menu } from 'lucide-react';
import type { AppView, Course, UserProfile } from '../../types';
import { ASSETS, UI_LABELS } from '../../config';
import { searchPlatformContent, type SearchResultItem } from '../../utils';

interface NavbarProps {
  activeView: AppView;
  activeSection?: 'inicio' | 'cursos' | 'sobre';
  profile: UserProfile;
  allCourses: Course[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onSelectSearchResult: (courseId: string, lessonId?: string) => void;
  onHomeClick: () => void;
  onCoursesClick: () => void;
  onAboutClick: () => void;
  onProfileClick: () => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'DS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function renderHighlightedTitle(text: string, query: string): React.ReactNode {
  const terms = query
    .trim()
    .split(/\s+/)
    .filter((t) => t.length >= 2);
  if (terms.length === 0) return text;

  const pattern = new RegExp(`(${terms.map(escapeRegExp).join('|')})`, 'gi');
  const parts = text.split(pattern);

  return parts.map((part, idx) =>
    terms.some((term) => term.toLowerCase() === part.toLowerCase()) ? (
      <span key={idx} className="text-[#d4af37] font-semibold">
        {part}
      </span>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

const RESULT_TYPE_META: Record<
  SearchResultItem['type'],
  { label: string; icon: typeof Play }
> = {
  lesson: { label: 'Aula', icon: Play },
  module: { label: 'Módulo', icon: Layers },
  course: { label: 'Curso', icon: BookOpen },
};

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  activeSection = 'inicio',
  profile,
  allCourses,
  searchQuery,
  setSearchQuery,
  onSelectSearchResult,
  onHomeClick,
  onCoursesClick,
  onAboutClick,
  onProfileClick,
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const results = useMemo(
    () => searchPlatformContent(allCourses, searchQuery),
    [allCourses, searchQuery]
  );

  // Trava a rolagem do fundo quando o menu mobile/tablet ocupa 100% da tela
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsDropdownOpen(false);
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navItems: Array<{
    key: 'inicio' | 'cursos' | 'sobre';
    label: string;
    onClick: () => void;
  }> = [
    { key: 'inicio', label: UI_LABELS.nav.home, onClick: onHomeClick },
    { key: 'cursos', label: UI_LABELS.nav.courses, onClick: onCoursesClick },
    { key: 'sobre', label: UI_LABELS.nav.about, onClick: onAboutClick },
  ];

  const isNavActive = (key: 'inicio' | 'cursos' | 'sobre') => {
    if (activeView === 'profile') return false;
    if (activeView === 'course') return key === 'cursos';
    return activeSection === key;
  };

  const initials = getInitials(profile.name);
  const showResults = isDropdownOpen && searchQuery.trim().length > 0;
  const showMobileResults = searchQuery.trim().length > 0;

  const handleSelectItem = (item: SearchResultItem) => {
    setIsDropdownOpen(false);
    setIsMobileMenuOpen(false);
    setSearchQuery('');
    onSelectSearchResult(item.courseId, item.lessonId);
  };

  const handleMobileNav = (action: () => void) => {
    setIsMobileMenuOpen(false);
    action();
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-6">
          {/* Marca: Logo + Diogo Silas */}
          <button
            type="button"
            onClick={() => handleMobileNav(onHomeClick)}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] rounded-sm"
            aria-label={UI_LABELS.nav.homeAria}
          >
            <img
              src={ASSETS.logoIcon}
              alt={UI_LABELS.nav.logoAlt}
              className="h-8 w-auto object-contain"
            />
            <span className="font-display text-base sm:text-lg font-bold tracking-wide text-white">
              Diogo Silas
            </span>
          </button>

          {/* Navegação desktop (>= 1100px) */}
          <nav
            aria-label="Navegação principal"
            className="hidden min-[1100px]:flex items-center gap-8"
          >
            {navItems.map((item) => {
              const active = isNavActive(item.key);
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={item.onClick}
                  className={`relative py-2 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] rounded-sm ${
                    active ? 'text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-[1px] h-[1.5px] bg-white transition-opacity duration-200 ${
                      active ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Busca + Avatar desktop (>= 1100px) */}
          <div className="hidden min-[1100px]:flex items-center gap-3.5 shrink-0">
            <div ref={searchContainerRef} className="relative w-56">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setIsDropdownOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsDropdownOpen(true);
                }}
                placeholder="Pesquisar..."
                aria-label={UI_LABELS.nav.searchAria}
                aria-expanded={showResults}
                className="w-full bg-white/[0.06] text-white placeholder-zinc-400 pl-8 pr-7 py-1.5 rounded-md border border-white/15 focus:border-white/50 focus:outline-none text-sm transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setIsDropdownOpen(false);
                  }}
                  aria-label={UI_LABELS.nav.closeSearchAria}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}

              {showResults && (
                <div
                  role="listbox"
                  aria-label="Resultados da busca"
                  className="absolute right-0 mt-2 w-[390px] max-h-[380px] overflow-y-auto ds-scrollbar rounded-lg bg-[#0d0d12]/98 backdrop-blur-xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.85)] z-50"
                >
                  {results.length > 0 ? (
                    <div className="divide-y divide-white/[0.07]">
                      {results.map((item) => {
                        const typeInfo = RESULT_TYPE_META[item.type];
                        const Icon = typeInfo.icon;

                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleSelectItem(item)}
                            className="w-full text-left px-3.5 py-3 flex items-start gap-3 hover:bg-white/[0.08] transition-colors cursor-pointer"
                          >
                            <span className="mt-0.5 w-6 h-6 rounded-md bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
                              <Icon className="w-3 h-3 text-[#d4af37]" />
                            </span>

                            <div className="min-w-0 flex-1 space-y-1">
                              <div className="text-[13px] font-medium text-white leading-snug line-clamp-2">
                                {renderHighlightedTitle(item.title, searchQuery)}
                              </div>

                              <div className="flex items-center gap-1.5 text-[11px] text-zinc-400 min-w-0">
                                <span className="text-zinc-300 shrink-0">
                                  {typeInfo.label}
                                </span>
                                <span aria-hidden="true" className="text-zinc-600 shrink-0">
                                  ·
                                </span>
                                <span className="truncate">{item.location}</span>
                              </div>

                              <div className="text-[11px] text-zinc-500 tabular-nums">
                                {item.meta}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="px-4 py-6 text-center text-xs text-zinc-400">
                      Nenhum vídeo, módulo ou curso encontrado para{' '}
                      <span className="text-white font-medium">
                        &ldquo;{searchQuery}&rdquo;
                      </span>
                      .
                    </div>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onProfileClick}
              aria-label={UI_LABELS.nav.profileAria}
              title={profile.name || UI_LABELS.profile.title}
              className={`w-9 h-9 rounded-full overflow-hidden shrink-0 flex items-center justify-center border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] ${
                activeView === 'profile'
                  ? 'border-[#d4af37] ring-2 ring-[#d4af37]/30'
                  : 'border-white/30 hover:border-white'
              }`}
            >
              {profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={profile.name || UI_LABELS.profile.photoLabel}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#8c1632] via-[#1c1b22] to-[#1d4ed8] text-[11px] font-semibold tracking-wider text-white">
                  {initials}
                </span>
              )}
            </button>
          </div>

          {/* Botão hambúrguer para celular e tablet (< 1100px) */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Abrir menu"
            aria-expanded={isMobileMenuOpen}
            className="min-[1100px]:hidden w-10 h-10 rounded-md flex items-center justify-center text-white border border-white/15 hover:border-white/40 transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Menu em tela cheia (100%) para celular e tablet */}
      {isMobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          className="fixed inset-0 z-[100] bg-black flex flex-col min-[1100px]:hidden"
        >
          {/* Topo do menu: Logo + Diogo Silas e botão X */}
          <div className="h-16 px-4 sm:px-6 border-b border-white/10 flex items-center justify-between shrink-0">
            <button
              type="button"
              onClick={() => handleMobileNav(onHomeClick)}
              className="flex items-center gap-2.5 cursor-pointer"
              aria-label={UI_LABELS.nav.homeAria}
            >
              <img
                src={ASSETS.logoIcon}
                alt={UI_LABELS.nav.logoAlt}
                className="h-8 w-auto object-contain"
              />
              <span className="font-display text-base sm:text-lg font-bold tracking-wide text-white">
                Diogo Silas
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Fechar menu"
              className="w-10 h-10 rounded-md flex items-center justify-center text-white border border-white/15 hover:border-white/40 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Corpo rolável: Pesquisa + Links */}
          <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-8 ds-scrollbar">
            {/* Caixa de pesquisa no topo */}
            <div className="space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Pesquisar aulas, módulos ou cursos..."
                  aria-label={UI_LABELS.nav.searchAria}
                  className="w-full bg-white/[0.06] text-white placeholder-zinc-400 pl-10 pr-10 py-3 rounded-lg border border-white/15 focus:border-white/50 focus:outline-none text-sm"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={UI_LABELS.nav.closeSearchAria}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {showMobileResults && (
                <div className="max-h-64 overflow-y-auto ds-scrollbar rounded-lg border border-white/12 bg-[#0d0d12] divide-y divide-white/[0.07]">
                  {results.length > 0 ? (
                    results.map((item) => {
                      const typeInfo = RESULT_TYPE_META[item.type];
                      const Icon = typeInfo.icon;

                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectItem(item)}
                          className="w-full text-left px-3.5 py-3 flex items-start gap-3 hover:bg-white/[0.08] transition-colors cursor-pointer"
                        >
                          <span className="mt-0.5 w-6 h-6 rounded-md bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
                            <Icon className="w-3 h-3 text-[#d4af37]" />
                          </span>
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="text-sm font-medium text-white leading-snug line-clamp-2">
                              {renderHighlightedTitle(item.title, searchQuery)}
                            </div>
                            <div className="text-xs text-zinc-400 truncate">
                              {typeInfo.label} · {item.location}
                            </div>
                          </div>
                        </button>
                      );
                    })
                  ) : (
                    <div className="px-4 py-5 text-center text-xs text-zinc-400">
                      Nenhum resultado para{' '}
                      <span className="text-white">&ldquo;{searchQuery}&rdquo;</span>.
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Navegação principal */}
            <nav aria-label="Links do menu" className="flex flex-col gap-2">
              {navItems.map((item) => {
                const active = isNavActive(item.key);
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleMobileNav(item.onClick)}
                    className={`w-full text-left py-3 text-2xl font-display font-bold tracking-wide transition-colors cursor-pointer ${
                      active ? 'text-[#d4af37]' : 'text-white hover:text-[#d4af37]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Rodapé do menu: linha horizontal + foto circular + nome do aluno */}
          <div className="px-6 py-6 shrink-0">
            <div className="w-16 h-px bg-white/30 mb-5" aria-hidden="true" />
            <button
              type="button"
              onClick={() => handleMobileNav(onProfileClick)}
              className="w-full flex items-center gap-3.5 text-left group cursor-pointer"
              aria-label={UI_LABELS.nav.profileAria}
            >
              <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 border border-white/30 group-hover:border-[#d4af37] transition-colors flex items-center justify-center">
                {profile.avatarUrl ? (
                  <img
                    src={profile.avatarUrl}
                    alt={profile.name || UI_LABELS.profile.photoLabel}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#8c1632] via-[#1c1b22] to-[#1d4ed8] text-xs font-semibold tracking-wider text-white">
                    {initials}
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <span className="block text-sm font-semibold text-white group-hover:text-[#d4af37] transition-colors truncate">
                  {profile.name || 'Aluno DS'}
                </span>
                <span className="block text-xs text-zinc-400">
                  Ver meu perfil
                </span>
              </div>
            </button>
          </div>
        </div>
      )}
    </>
  );
};
