import React, { useState, useMemo, useRef, useEffect, useLayoutEffect } from 'react';
import { Search, X, Menu, Bell, CheckCheck } from 'lucide-react';
import type { AppView, Course, NotificationItem, UserProfile } from '../../types';
import { UI_LABELS } from '../../config';
import { searchPlatformContent, type SearchResultItem } from '../../utils';
import { BrandEmblem, UserAvatar } from '../shared';
import { NotificationsList, SearchResultsList } from '../navigation';

interface NavbarProps {
  activeView: AppView;
  activeSection?: 'inicio' | 'sobre' | 'cursos';
  profile: UserProfile;
  allCourses: Course[];
  notifications: NotificationItem[];
  unreadCount: number;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onMarkNotificationRead: (id: string) => void;
  onMarkAllNotificationsRead: () => void;
  onSelectSearchResult: (courseId: string, lessonId?: string) => void;
  onHomeClick: () => void;
  onAboutClick: () => void;
  onCoursesClick: () => void;
  onRankingClick: () => void;
  onProfileClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  activeSection = 'inicio',
  profile,
  allCourses,
  notifications,
  unreadCount,
  searchQuery,
  setSearchQuery,
  onMarkNotificationRead,
  onMarkAllNotificationsRead,
  onSelectSearchResult,
  onHomeClick,
  onAboutClick,
  onCoursesClick,
  onRankingClick,
  onProfileClick,
}) => {
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCompactNav, setIsCompactNav] = useState(false);
  const [collapseSearchBox, setCollapseSearchBox] = useState(false);

  const headerContainerRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);

  const results = useMemo(
    () => searchPlatformContent(allCourses, searchQuery),
    [allCourses, searchQuery]
  );

  useLayoutEffect(() => {
    const checkNavFit = () => {
      const container = headerContainerRef.current;
      if (!container) return;

      const availableWidth = container.clientWidth;
      if (window.innerWidth < 960) {
        setIsCompactNav(true);
        return;
      }

      setIsCompactNav(false);
      // Mantém a caixa de pesquisa aberta sempre que houver espaço suficiente no header
      if (availableWidth < 1120) {
        setCollapseSearchBox(true);
      } else {
        setCollapseSearchBox(false);
        setIsSearchExpanded(false);
      }
    };

    checkNavFit();
    const observer = new ResizeObserver(checkNavFit);
    if (headerContainerRef.current) {
      observer.observe(headerContainerRef.current);
    }
    window.addEventListener('resize', checkNavFit);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', checkNavFit);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (isSearchExpanded) {
      searchInputRef.current?.focus();
    }
  }, [isSearchExpanded]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setIsSearchFocused(false);
        setIsSearchExpanded(false);
      }
      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(e.target as Node)
      ) {
        setIsNotificationsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSearchFocused(false);
        setIsSearchExpanded(false);
        setIsNotificationsOpen(false);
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
    key: 'inicio' | 'sobre' | 'cursos' | 'ranking' | 'perfil';
    label: string;
    onClick: () => void;
  }> = [
    { key: 'inicio', label: UI_LABELS.nav.home, onClick: onHomeClick },
    { key: 'sobre', label: UI_LABELS.nav.about, onClick: onAboutClick },
    { key: 'cursos', label: UI_LABELS.nav.courses, onClick: onCoursesClick },
    { key: 'ranking', label: UI_LABELS.nav.ranking, onClick: onRankingClick },
    { key: 'perfil', label: UI_LABELS.nav.profile, onClick: onProfileClick },
  ];

  const isNavActive = (
    key: 'inicio' | 'sobre' | 'cursos' | 'ranking' | 'perfil'
  ) => {
    if (activeView === 'ranking') return key === 'ranking';
    if (activeView === 'profile') return key === 'perfil';
    if (activeView === 'course') return key === 'cursos';
    return activeSection === key;
  };

  const showSearchInput = !collapseSearchBox || isSearchExpanded;
  const showResults =
    (isSearchFocused || isSearchExpanded) && searchQuery.trim().length > 0;

  const handleSelectItem = (item: SearchResultItem) => {
    setIsSearchFocused(false);
    setIsSearchExpanded(false);
    setIsMobileMenuOpen(false);
    setSearchQuery('');
    onSelectSearchResult(item.courseId, item.lessonId);
  };

  const handleNotificationClick = (notif: NotificationItem) => {
    onMarkNotificationRead(notif.id);
    setIsNotificationsOpen(false);
    setIsMobileMenuOpen(false);
    if (notif.courseId) {
      onSelectSearchResult(notif.courseId, notif.lessonId);
    }
  };

  const handleMobileNav = (action: () => void) => {
    setIsMobileMenuOpen(false);
    action();
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-[#050507] border-b border-[#333846]">
        <div
          ref={headerContainerRef}
          className={`w-full px-4 sm:px-6 lg:px-10 h-[76px] ${
            isCompactNav
              ? 'flex items-center justify-between gap-4'
              : 'grid grid-cols-[1fr_auto_1fr] items-center gap-6'
          }`}
        >
          {/* Esquerda: Monograma DS + Diogo Silas */}
          <div className="flex items-center justify-start min-w-0">
            <button
              ref={brandRef}
              type="button"
              onClick={() => handleMobileNav(onHomeClick)}
              className="flex items-center gap-3 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a227] rounded-[3px]"
              aria-label={UI_LABELS.nav.homeAria}
            >
              <BrandEmblem className="h-12 w-12" />
              <span className="font-display text-lg sm:text-[19px] font-bold tracking-wide text-[#f4f4f1]">
                Diogo Silas
              </span>
            </button>
          </div>

          {/* Centro: Links de navegação centralizados */}
          {!isCompactNav && (
            <nav
              ref={navRef}
              aria-label="Navegação principal"
              className="flex items-center justify-center gap-6 xl:gap-8 shrink-0"
            >
              {navItems.map((item) => {
                const active = isNavActive(item.key);
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={item.onClick}
                    className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a227] rounded-[3px] ${
                      active
                        ? 'text-white'
                        : 'text-[#c8cdd6] hover:text-white'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#c9a227] transition-opacity duration-200 ${
                        active ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>
          )}

          {/* Direita: Notificações + Caixa de pesquisa aberta + Foto de perfil */}
          {!isCompactNav && (
            <div className="flex items-center justify-end gap-3 shrink-0 min-w-0">
              {/* Notificações */}
              <div ref={notificationsRef} className="relative shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setIsNotificationsOpen((prev) => !prev);
                    setIsSearchFocused(false);
                  }}
                  aria-label={UI_LABELS.nav.notificationsAria}
                  aria-expanded={isNotificationsOpen}
                  className={`relative w-9 h-9 rounded-[3px] flex items-center justify-center border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a227] ${
                    isNotificationsOpen
                      ? 'bg-[#252933] border-[#c9a227] text-white'
                      : 'bg-[#1b1e25] border-[#333846] text-[#f4f4f1] hover:border-[#c9a227]'
                  }`}
                >
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-[3px] bg-[#7f142b] border border-[#c9a227] text-[10px] font-semibold text-white flex items-center justify-center tabular-nums">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {isNotificationsOpen && (
                  <div
                    role="dialog"
                    aria-label="Central de notificações"
                    className="absolute right-0 mt-2 w-[360px] rounded-[3px] bg-[#1b1e25] border border-[#333846] shadow-2xl z-50 overflow-hidden"
                  >
                    <div className="px-4 py-3 bg-[#14161c] border-b border-[#333846] flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold tracking-wide text-[#f4f4f1]">
                        Notificações
                      </span>
                      {unreadCount > 0 && (
                        <button
                          type="button"
                          onClick={onMarkAllNotificationsRead}
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-[#dfba46] hover:text-white transition-colors cursor-pointer"
                        >
                          <CheckCheck className="w-3.5 h-3.5" />
                          <span>Marcar lidas</span>
                        </button>
                      )}
                    </div>

                    <div className="max-h-[340px] overflow-y-auto ds-scrollbar">
                      <NotificationsList
                        notifications={notifications}
                        onSelect={handleNotificationClick}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Pesquisa: caixa aberta por padrão quando há espaço; recolhe para lupa se faltar espaço */}
              <div ref={searchContainerRef} className="relative shrink-0">
                {showSearchInput ? (
                  <div className="relative w-44 xl:w-56">
                    <Search className="w-3.5 h-3.5 text-[#c9a227] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={searchQuery}
                      onFocus={() => {
                        setIsSearchFocused(true);
                        setIsNotificationsOpen(false);
                      }}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Pesquisar..."
                      aria-label={UI_LABELS.nav.searchAria}
                      aria-expanded={showResults}
                      className={`w-full h-9 bg-[#1b1e25] text-[#f4f4f1] placeholder-[#98a1b2] pl-8 pr-8 rounded-[3px] border focus:outline-none text-sm transition-colors ${
                        isSearchFocused || isSearchExpanded
                          ? 'border-[#c9a227]'
                          : 'border-[#333846] hover:border-[#c9a227]/70'
                      }`}
                    />
                    {(searchQuery || (collapseSearchBox && isSearchExpanded)) && (
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          if (collapseSearchBox) {
                            setIsSearchExpanded(false);
                          }
                          setIsSearchFocused(false);
                        }}
                        aria-label={UI_LABELS.nav.closeSearchAria}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-[#98a1b2] hover:text-white cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setIsSearchExpanded(true);
                      setIsSearchFocused(true);
                      setIsNotificationsOpen(false);
                    }}
                    aria-label={UI_LABELS.nav.searchAria}
                    className="w-9 h-9 rounded-[3px] flex items-center justify-center bg-[#1b1e25] border border-[#333846] text-[#f4f4f1] hover:border-[#c9a227] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a227]"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                )}

                {showResults && (
                  <div
                    role="listbox"
                    aria-label="Resultados da busca"
                    className="absolute right-0 mt-2 w-[390px] max-h-[380px] overflow-y-auto ds-scrollbar rounded-[3px] bg-[#1b1e25] border border-[#333846] shadow-2xl z-50"
                  >
                    <SearchResultsList
                      results={results}
                      query={searchQuery}
                      onSelect={handleSelectItem}
                    />
                  </div>
                )}
              </div>

              {/* Foto de perfil */}
              <button
                type="button"
                onClick={onProfileClick}
                aria-label={UI_LABELS.nav.profileAria}
                title={profile.name || UI_LABELS.profile.title}
                className="rounded-full shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a227]"
              >
                <UserAvatar
                  src={profile.avatarUrl}
                  name={profile.name}
                  sizeClass="w-9 h-9"
                  borderClass={
                    activeView === 'profile'
                      ? 'border-2 border-[#c9a227]'
                      : 'border border-[#c9a227]/70 hover:border-[#c9a227]'
                  }
                />
              </button>
            </div>
          )}

          {/* Menu móvel */}
          {isCompactNav && (
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={isMobileMenuOpen}
              className="relative w-10 h-10 rounded-[3px] flex items-center justify-center text-[#f4f4f1] bg-[#1b1e25] border border-[#333846] hover:border-[#c9a227] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-[3px] bg-[#7f142b] border border-[#c9a227] text-[10px] font-semibold text-white flex items-center justify-center tabular-nums">
                  {unreadCount}
                </span>
              )}
            </button>
          )}
        </div>
      </header>

      {/* Drawer em tela cheia para telas menores */}
      {isMobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          className="fixed inset-0 z-[100] bg-[#0a0a0c] flex flex-col"
        >
          <div className="h-[76px] px-4 sm:px-6 border-b border-[#333846] bg-[#050507] flex items-center justify-between shrink-0">
            <button
              type="button"
              onClick={() => handleMobileNav(onHomeClick)}
              className="flex items-center gap-3 cursor-pointer"
              aria-label={UI_LABELS.nav.homeAria}
            >
              <BrandEmblem className="h-12 w-12" />
              <span className="font-display text-lg sm:text-[19px] font-bold tracking-wide text-[#f4f4f1]">
                Diogo Silas
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Fechar menu"
              className="w-10 h-10 rounded-[3px] flex items-center justify-center text-[#f4f4f1] bg-[#1b1e25] border border-[#333846] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-8 ds-scrollbar">
            <div className="space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#c9a227] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={UI_LABELS.nav.searchPlaceholder}
                  aria-label={UI_LABELS.nav.searchAria}
                  className="w-full bg-[#1b1e25] text-[#f4f4f1] placeholder-[#98a1b2] pl-10 pr-10 py-3 rounded-[3px] border border-[#333846] focus:border-[#c9a227] focus:outline-none text-sm"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={UI_LABELS.nav.closeSearchAria}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#98a1b2] hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {searchQuery.trim().length > 0 && (
                <div className="max-h-64 overflow-y-auto ds-scrollbar rounded-[3px] border border-[#333846] bg-[#1b1e25]">
                  <SearchResultsList
                    results={results}
                    query={searchQuery}
                    onSelect={handleSelectItem}
                  />
                </div>
              )}
            </div>

            <nav aria-label="Links do menu" className="flex flex-col gap-2">
              {navItems.map((item) => {
                const active = isNavActive(item.key);
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleMobileNav(item.onClick)}
                    className={`w-full text-left py-2.5 text-2xl font-display font-bold tracking-wide transition-colors cursor-pointer ${
                      active
                        ? 'text-[#dfba46]'
                        : 'text-[#f4f4f1] hover:text-[#dfba46]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="space-y-3 pt-4 border-t border-[#333846]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-wide text-[#c8cdd6] tabular-nums">
                  Notificações ({unreadCount})
                </span>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={onMarkAllNotificationsRead}
                    className="text-xs text-[#dfba46] cursor-pointer"
                  >
                    Marcar lidas
                  </button>
                )}
              </div>
              <div className="rounded-[3px] border border-[#333846] bg-[#1b1e25] overflow-hidden">
                <NotificationsList
                  notifications={notifications}
                  onSelect={handleNotificationClick}
                  maxItems={4}
                />
              </div>
            </div>
          </div>

          <div className="px-6 py-5 shrink-0 border-t border-[#333846] bg-[#050507]">
            <button
              type="button"
              onClick={() => handleMobileNav(onProfileClick)}
              className="w-full flex items-center gap-3.5 text-left group cursor-pointer"
            >
              <UserAvatar
                src={profile.avatarUrl}
                name={profile.name}
                sizeClass="w-11 h-11"
                borderClass="border border-[#c9a227]"
              />
              <div className="min-w-0">
                <span className="block text-sm font-semibold text-[#f4f4f1] group-hover:text-[#dfba46] truncate">
                  {profile.name || 'Diogo Silas'}
                </span>
                <span className="block text-xs text-[#98a1b2]">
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
