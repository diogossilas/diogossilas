import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, MapPin, Shield } from 'lucide-react';
import type { Course, HeroSlide, UserProfile } from '../../types';
import { calculateUserXpSummary, formatUserHandle } from '../../utils';
import { AmanoVectorCover, getAmanoVectorVariant } from '../course';
import { UserAvatar } from '../shared';

interface LogoBannerProps {
  slides: HeroSlide[];
  profile: UserProfile;
  allCourses: Course[];
  onSelectCourse: (courseId: string) => void;
  onProfileClick: () => void;
}

const SLIDE_INTERVAL_MS = 4000;

export const LogoBanner: React.FC<LogoBannerProps> = ({
  slides,
  profile,
  allCourses,
  onSelectCourse,
  onProfileClick,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouching, setIsTouching] = useState(false);

  const isPaused = isHovered || isTouching;

  const userSummary = useMemo(
    () => calculateUserXpSummary(allCourses),
    [allCourses]
  );

  const displayName = profile.name?.trim() || 'Diogo Silas';
  const handle = formatUserHandle(displayName);

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [slides.length, isPaused, activeIndex]);

  if (slides.length === 0) return null;

  return (
    <section
      id="inicio"
      aria-label="Destaques dos cursos e visão geral do perfil"
      className="w-full bg-[#0a0a0c] pt-4 pb-2"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10">
        <div
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') setIsHovered(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') setIsHovered(false);
          }}
          onTouchStart={() => setIsTouching(true)}
          onTouchEnd={() => setIsTouching(false)}
          onTouchCancel={() => setIsTouching(false)}
          className="relative w-full h-[360px] sm:h-[420px] lg:h-[500px] overflow-hidden rounded-[3px] border border-[#333846] bg-[#14161c]"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            const isProfileSlide = slide.kind === 'profile-overview';
            const vectorVariant = getAmanoVectorVariant(slide.courseId);

            if (isProfileSlide) {
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={onProfileClick}
                  aria-hidden={!isActive}
                  tabIndex={isActive ? 0 : -1}
                  className={`group absolute inset-0 w-full h-full text-left cursor-pointer transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#c9a227] ${
                    isActive
                      ? 'opacity-100 z-10 pointer-events-auto'
                      : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  <img
                    src={slide.imageUrl}
                    alt={slide.altText}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-[#050507]/95 via-[#0a0a0c]/82 to-[#050507]/60"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#050507]/95 via-transparent to-[#050507]/45"
                  />

                  <div className="relative z-10 h-full w-full flex flex-col justify-between p-5 sm:p-9 lg:p-12">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-medium tracking-wide text-[#dfba46]">
                        Visão Geral · Meu Perfil
                      </span>
                      <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] border border-[#c9a227] bg-[#0a0a0c]/75 text-xs font-semibold text-[#f4f4f1] group-hover:bg-[#7f142b] transition-colors whitespace-nowrap">
                        <span>Abrir Meu Perfil</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#dfba46]" />
                      </span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end my-auto py-3">
                      {/* Cópia ao vivo do cabeçalho de Meu Perfil */}
                      <div className="lg:col-span-7 flex flex-col gap-3.5 min-w-0">
                        <div className="flex items-center gap-4">
                          <UserAvatar
                            src={profile.avatarUrl}
                            name={displayName}
                            sizeClass="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24"
                            textClass="text-xl sm:text-2xl font-display"
                            borderClass="border-2 border-[#c9a227]"
                          />
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#f4f4f1] leading-tight truncate">
                                {displayName}
                              </h2>
                              <span className="text-xs sm:text-sm text-[#98a1b2]">
                                {handle}
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#c8cdd6]">
                              <span className="inline-flex items-center gap-1.5 text-[#dfba46] font-medium">
                                <Shield className="w-3.5 h-3.5 shrink-0" />
                                <span>
                                  {userSummary.currentRank.title} · Nível{' '}
                                  {userSummary.currentRank.level}
                                </span>
                              </span>
                              {profile.address && (
                                <>
                                  <span aria-hidden="true" className="text-[#4b5263]">
                                    ·
                                  </span>
                                  <span className="inline-flex items-center gap-1">
                                    <MapPin className="w-3.5 h-3.5 text-[#98a1b2] shrink-0" />
                                    <span>{profile.address}</span>
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        {profile.bio && (
                          <p className="hidden sm:block text-sm text-[#d6dbe4] leading-relaxed line-clamp-2 max-w-2xl">
                            {profile.bio}
                          </p>
                        )}

                        <div className="pt-2.5 border-t border-[#333846]/80 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs sm:text-sm">
                          <div className="flex items-baseline gap-1.5">
                            <span className="font-semibold text-[#f4f4f1] tabular-nums">
                              {userSummary.completedLessons}
                            </span>
                            <span className="text-[#98a1b2]">aulas</span>
                          </div>
                          <div className="flex items-baseline gap-1.5">
                            <span className="font-semibold text-[#f4f4f1] tabular-nums">
                              {userSummary.completedCourses}
                            </span>
                            <span className="text-[#98a1b2]">cursos</span>
                          </div>
                          <div className="flex items-baseline gap-1.5">
                            <span className="font-semibold text-[#f4f4f1] tabular-nums">
                              {userSummary.commentsCount}
                            </span>
                            <span className="text-[#98a1b2]">comentários</span>
                          </div>
                          <div className="flex items-baseline gap-1.5">
                            <span className="font-semibold text-[#dfba46] tabular-nums">
                              {userSummary.xp.toLocaleString('pt-BR')}
                            </span>
                            <span className="text-[#98a1b2]">XP</span>
                          </div>
                        </div>
                      </div>

                      {/* Painel compacto de evolução de patente (espelha a aba Visão Geral) */}
                      <div className="lg:col-span-5 rounded-[3px] border border-[#333846] bg-[#14161c]/88 backdrop-blur-sm p-4 sm:p-5 space-y-3.5">
                        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#252933]">
                          <div>
                            <div className="text-[11px] text-[#98a1b2] tabular-nums">
                              Patente {userSummary.currentRank.level} de 17
                            </div>
                            <div className="font-display text-lg font-bold text-[#f4f4f1]">
                              {userSummary.currentRank.title}
                            </div>
                          </div>
                          <div className="text-right tabular-nums">
                            <div className="font-display text-lg font-bold text-[#dfba46]">
                              {userSummary.xp.toLocaleString('pt-BR')} XP
                            </div>
                            <div className="text-[11px] text-[#98a1b2]">
                              {userSummary.completedLessons}/{userSummary.totalLessons} aulas
                            </div>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="text-[#c8cdd6]">
                              {userSummary.nextRank
                                ? `Próximo: ${userSummary.nextRank.title}`
                                : 'Patente máxima alcançada'}
                            </span>
                            <span className="text-[#dfba46] font-semibold tabular-nums">
                              {userSummary.progressToNextPercent}%
                            </span>
                          </div>
                          <div className="h-2 w-full rounded-[2px] bg-[#0a0a0c] overflow-hidden border border-[#333846]">
                            <div
                              className="h-full bg-[#1d4ed8] transition-all duration-300"
                              style={{ width: `${userSummary.progressToNextPercent}%` }}
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="text-[#c8cdd6]">
                              Base até {userSummary.maxRank.title}
                            </span>
                            <span className="text-[#dfba46] font-semibold tabular-nums">
                              {userSummary.progressToMaxPercent}%
                            </span>
                          </div>
                          <div className="h-2 w-full rounded-[2px] bg-[#0a0a0c] overflow-hidden border border-[#333846]">
                            <div
                              className="h-full bg-[#c9a227] transition-all duration-300"
                              style={{ width: `${userSummary.progressToMaxPercent}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="h-2" aria-hidden="true" />
                  </div>
                </button>
              );
            }

            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => onSelectCourse(slide.courseId)}
                aria-hidden={!isActive}
                tabIndex={isActive ? 0 : -1}
                className={`absolute inset-0 w-full h-full text-left cursor-pointer transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#c9a227] ${
                  isActive
                    ? 'opacity-100 z-10 pointer-events-auto'
                    : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                {vectorVariant ? (
                  <div className="absolute inset-0 w-full h-full">
                    <AmanoVectorCover variant={vectorVariant} />
                  </div>
                ) : (
                  <img
                    src={slide.imageUrl}
                    alt={slide.altText}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#050507]/92 via-[#050507]/30 to-transparent"
                />
                <div className="relative z-10 h-full flex items-end p-6 sm:p-10 lg:p-12">
                  <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#f4f4f1] leading-tight max-w-3xl text-balance">
                    {slide.title}
                  </h2>
                </div>
              </button>
            );
          })}

          {/* Indicadores angulares da sequência de slides */}
          <div className="absolute bottom-5 right-5 z-20 flex items-center gap-1.5">
            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={`dot-${slide.id}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Ir para slide ${idx + 1}: ${slide.title}`}
                  className={`h-1.5 rounded-[2px] transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'w-7 bg-[#c9a227]'
                      : 'w-2.5 bg-[#f4f4f1]/45 hover:bg-[#f4f4f1]/80'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
