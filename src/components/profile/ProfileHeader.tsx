import React from 'react';
import { Camera, MapPin, Shield, ArrowLeft } from 'lucide-react';
import type { UserProfile } from '../../types';
import { ASSETS, UI_LABELS } from '../../config';
import { formatUserHandle, type UserXpSummary } from '../../utils';
import { UserAvatar } from '../shared';

interface ProfileHeaderProps {
  profile: UserProfile;
  userSummary: UserXpSummary;
  isEditing: boolean;
  onToggleEdit: () => void;
  onChangeAvatarClick: () => void;
  onBackHome: () => void;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  profile,
  userSummary,
  isEditing,
  onToggleEdit,
  onChangeAvatarClick,
  onBackHome,
}) => {
  const displayName = profile.name?.trim() || 'Diogo Silas';
  const handle = formatUserHandle(displayName);

  return (
    <section className="rounded-[3px] overflow-hidden bg-[#1b1e25] border border-[#333846]">
      {/* Banner de capa estilo rede social */}
      <div className="relative h-36 sm:h-48 lg:h-56 w-full bg-[#14161c] overflow-hidden">
        <img
          src={ASSETS.heroSlides.astropolitica}
          alt="Capa do perfil"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1b1e25] via-[#1b1e25]/35 to-transparent"
        />
        <button
          type="button"
          onClick={onBackHome}
          className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] bg-[#0a0a0c]/80 backdrop-blur-sm border border-[#333846] text-xs font-medium text-[#f4f4f1] hover:border-[#c9a227] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{UI_LABELS.profile.backHome}</span>
        </button>
      </div>

      {/* Área de identidade sobreposta ao banner */}
      <div className="px-5 sm:px-8 pb-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12 sm:-mt-16 relative z-10">
          <div className="relative w-24 h-24 sm:w-32 sm:h-32 shrink-0">
            <UserAvatar
              src={profile.avatarUrl}
              name={displayName}
              sizeClass="w-24 h-24 sm:w-32 sm:h-32"
              textClass="text-2xl sm:text-3xl font-display"
              borderClass="border-4 border-[#1b1e25] ring-2 ring-[#c9a227]"
            />
            <button
              type="button"
              onClick={onChangeAvatarClick}
              aria-label={UI_LABELS.profile.changePhoto}
              title={UI_LABELS.profile.changePhoto}
              className="absolute bottom-0 right-0 w-9 h-9 rounded-full bg-[#0a0a0c] border border-[#c9a227] text-[#f4f4f1] hover:bg-[#252933] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a227]"
            >
              <Camera className="w-4 h-4 text-[#c9a227]" />
            </button>
          </div>

          <div className="flex items-center gap-3 sm:pb-1">
            <button
              type="button"
              onClick={onToggleEdit}
              className={`px-4 py-2 rounded-[3px] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                isEditing
                  ? 'bg-[#252933] text-[#f4f4f1] border border-[#333846] hover:border-[#c9a227]'
                  : 'bg-[#1d4ed8] text-white hover:bg-[#2563eb]'
              }`}
            >
              {isEditing
                ? UI_LABELS.profile.viewProfileButton
                : UI_LABELS.profile.editButton}
            </button>
          </div>
        </div>

        {/* Nome, arroba, patente, bio e localização */}
        <div className="mt-4 space-y-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#f4f4f1] tracking-wide">
                {displayName}
              </h1>
              <span className="text-sm text-[#98a1b2]">{handle}</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#c8cdd6]">
              <span className="inline-flex items-center gap-1.5 text-[#dfba46] font-medium">
                <Shield className="w-3.5 h-3.5" />
                <span>
                  {userSummary.currentRank.title} · Nível {userSummary.currentRank.level}
                </span>
              </span>
              {profile.address && (
                <>
                  <span aria-hidden="true" className="text-[#4b5263]">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#98a1b2]" />
                    <span>{profile.address}</span>
                  </span>
                </>
              )}
            </div>
          </div>

          {profile.bio && (
            <p className="text-sm sm:text-[15px] text-[#d6dbe4] leading-relaxed max-w-2xl">
              {profile.bio}
            </p>
          )}

          {/* Estatísticas em linha limpa estilo rede social (sem caixas/pílulas) */}
          <div className="pt-3 border-t border-[#252933] flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <div className="flex items-baseline gap-1.5">
              <span className="font-semibold text-[#f4f4f1] tabular-nums">
                {userSummary.completedLessons}
              </span>
              <span className="text-[#98a1b2]">aulas concluídas</span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-semibold text-[#f4f4f1] tabular-nums">
                {userSummary.completedCourses}
              </span>
              <span className="text-[#98a1b2]">cursos completos</span>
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
              <span className="text-[#98a1b2]">XP total</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
