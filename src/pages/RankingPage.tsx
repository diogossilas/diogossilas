import React, { useMemo } from 'react';
import { ArrowLeft, Trophy, Flame, Clock, BookCheck } from 'lucide-react';
import type {
  Course,
  MilitaryRank,
  NotificationItem,
  RankingMember,
  UserProfile,
} from '../types';
import { ASSETS, TOP_RANKING_COHORT, UI_LABELS } from '../config';
import { calculateUserXpSummary, getRankForXp } from '../utils';
import { Navbar, Footer } from '../components/layout';
import { RankProgressPanel } from '../components/ranking';
import { UserAvatar } from '../components/shared';

interface RankingPageProps {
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
  onProfileClick: () => void;
}

interface RankingTableSectionProps {
  title: string;
  subtitle: string;
  members: Array<{ member: RankingMember; position: number }>;
  ranks: MilitaryRank[];
  highlightTopThree?: boolean;
}

const formatHours = (hours: number) => `${hours.toFixed(1).replace('.', ',')}h`;

const RankingTableSection: React.FC<RankingTableSectionProps> = ({
  title,
  subtitle,
  members,
  ranks,
  highlightTopThree = false,
}) => {
  return (
    <section className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div className="space-y-1">
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-wide text-[#f4f4f1]">
            {title}
          </h2>
          <p className="text-xs sm:text-sm text-[#98a1b2]">{subtitle}</p>
        </div>
        <span className="text-xs text-[#c8cdd6] tabular-nums shrink-0">
          {members.length} {members.length === 1 ? 'participante' : 'participantes'}
        </span>
      </div>

      <div className="rounded-[3px] bg-[#1b1e25] border border-[#333846] overflow-hidden">
        <div className="overflow-x-auto ds-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#14161c] border-b border-[#333846] text-xs font-medium text-[#c8cdd6]">
                <th className="py-3.5 pl-6 pr-3 w-16">#</th>
                <th className="py-3.5 px-3">Estudante</th>
                <th className="py-3.5 px-3 text-right">
                  <span className="inline-flex items-center gap-1.5 justify-end">
                    <BookCheck className="w-3.5 h-3.5 text-[#98a1b2]" />
                    {UI_LABELS.ranking.completedHeader}
                  </span>
                </th>
                <th className="py-3.5 px-3 text-right">
                  <span className="inline-flex items-center gap-1.5 justify-end">
                    <Clock className="w-3.5 h-3.5 text-[#98a1b2]" />
                    {UI_LABELS.ranking.hoursHeader}
                  </span>
                </th>
                <th className="py-3.5 px-3 text-right">
                  <span className="inline-flex items-center gap-1.5 justify-end">
                    <Flame className="w-3.5 h-3.5 text-[#c9a227]" />
                    {UI_LABELS.ranking.streakHeader}
                  </span>
                </th>
                <th className="py-3.5 pl-3 pr-6 text-right">
                  <span className="inline-flex items-center gap-1.5 justify-end">
                    <Trophy className="w-3.5 h-3.5 text-[#c9a227]" />
                    {UI_LABELS.ranking.xpHeader}
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#252933] text-sm">
              {members.map(({ member, position }) => {
                const memberRank = getRankForXp(member.xp, ranks).currentRank;
                return (
                  <tr
                    key={member.id}
                    className={
                      member.isCurrentUser
                        ? 'bg-[#7f142b]/25'
                        : 'hover:bg-[#252933] transition-colors'
                    }
                  >
                    <td className="py-3.5 pl-6 pr-3 font-semibold tabular-nums">
                      <span
                        className={
                          highlightTopThree && position === 1
                            ? 'text-[#dfba46]'
                            : highlightTopThree && position === 2
                              ? 'text-[#f4f4f1]'
                              : highlightTopThree && position === 3
                                ? 'text-[#c9a227]'
                                : 'text-[#98a1b2]'
                        }
                      >
                        {String(position).padStart(2, '0')}
                      </span>
                    </td>

                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <UserAvatar
                          src={member.avatarUrl}
                          name={member.name}
                          sizeClass="w-9 h-9"
                        />
                        <div className="min-w-0">
                          <div className="font-medium text-[#f4f4f1] truncate">
                            {member.name}
                            {member.isCurrentUser && (
                              <span className="ml-2 text-xs font-medium text-[#dfba46]">
                                (Você)
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-[#98a1b2] truncate">
                            {memberRank.title}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-3 text-right text-[#f4f4f1] tabular-nums">
                      {member.completedLessons}
                    </td>

                    <td className="py-3.5 px-3 text-right text-[#c8cdd6] tabular-nums">
                      {formatHours(member.studyHours)}
                    </td>

                    <td className="py-3.5 px-3 text-right text-[#c8cdd6] tabular-nums">
                      {member.streakDays}d
                    </td>

                    <td className="py-3.5 pl-3 pr-6 text-right font-semibold text-[#dfba46] tabular-nums">
                      {member.xp.toLocaleString('pt-BR')} XP
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export const RankingPage: React.FC<RankingPageProps> = ({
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
  onProfileClick,
}) => {
  const userSummary = useMemo(
    () => calculateUserXpSummary(allCourses),
    [allCourses]
  );

  const rankedList = useMemo(() => {
    const currentUserEntry: RankingMember = {
      id: 'current-user',
      name: profile.name || 'Diogo Silas',
      role: userSummary.currentRank.title,
      avatarUrl: profile.avatarUrl || ASSETS.defaultAvatar,
      focusTrack: '',
      completedLessons: userSummary.completedLessons,
      completedModules: userSummary.completedModules,
      completedCourses: userSummary.completedCourses,
      studyHours: userSummary.studyHours,
      streakDays: userSummary.streakDays,
      xp: userSummary.xp,
      isCurrentUser: true,
    };

    const combined: RankingMember[] = [
      ...TOP_RANKING_COHORT.map((member) => ({ ...member, isCurrentUser: false })),
      currentUserEntry,
    ];

    return combined
      .sort((a, b) => {
        if (b.xp !== a.xp) return b.xp - a.xp;
        if (b.completedLessons !== a.completedLessons) {
          return b.completedLessons - a.completedLessons;
        }
        return b.studyHours - a.studyHours;
      })
      .slice(0, 100);
  }, [profile, userSummary]);

  const currentUserRank = rankedList.findIndex((item) => item.isCurrentUser) + 1;

  const topTen = useMemo(
    () =>
      rankedList.slice(0, 10).map((member, idx) => ({
        member,
        position: idx + 1,
      })),
    [rankedList]
  );

  const nextNinety = useMemo(
    () =>
      rankedList.slice(10, 100).map((member, idx) => ({
        member,
        position: idx + 11,
      })),
    [rankedList]
  );

  return (
    <div className="min-h-screen ds-canvas text-[#f4f4f1] flex flex-col">
      <Navbar
        activeView="ranking"
        profile={profile}
        allCourses={allCourses}
        notifications={notifications}
        unreadCount={unreadCount}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onMarkNotificationRead={onMarkNotificationRead}
        onMarkAllNotificationsRead={onMarkAllNotificationsRead}
        onSelectSearchResult={onSelectSearchResult}
        onHomeClick={onHomeClick}
        onAboutClick={onAboutClick}
        onCoursesClick={onCoursesClick}
        onRankingClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onProfileClick={onProfileClick}
      />

      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        <div className="space-y-4">
          <button
            type="button"
            onClick={onHomeClick}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#c8cdd6] hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{UI_LABELS.ranking.backHome}</span>
          </button>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-wide text-[#f4f4f1] text-balance">
                {UI_LABELS.ranking.title}
              </h1>
              <p className="text-sm text-[#c8cdd6] leading-relaxed">
                {UI_LABELS.ranking.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-6 px-5 py-3.5 rounded-[3px] bg-[#1b1e25] border border-[#c9a227] shrink-0">
              <div>
                <div className="text-xs text-[#98a1b2]">
                  {UI_LABELS.ranking.yourPosition}
                </div>
                <div className="font-display text-2xl font-bold text-[#dfba46] tabular-nums">
                  #{currentUserRank > 0 ? currentUserRank : rankedList.length}
                </div>
              </div>
              <div className="h-8 w-px bg-[#333846]" aria-hidden="true" />
              <div>
                <div className="text-xs text-[#98a1b2]">Aulas concluídas</div>
                <div className="text-lg font-semibold text-white tabular-nums">
                  {userSummary.completedLessons}/{userSummary.totalLessons}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Painel de XP Total, próximo nível e XP máximo base */}
        <RankProgressPanel summary={userSummary} />

        {/* Seção Top 10 */}
        <RankingTableSection
          title="Top 10"
          subtitle="Os dez estudantes com maior XP acumulado na plataforma."
          members={topTen}
          ranks={userSummary.ranks}
          highlightTopThree
        />

        {/* Seção 11 ao 100 */}
        {nextNinety.length > 0 && (
          <RankingTableSection
            title="Posições 11 a 100"
            subtitle="Demais noventa colocados ordenados por maior experiência."
            members={nextNinety}
            ranks={userSummary.ranks}
          />
        )}
      </main>

      <Footer
        onHomeClick={onHomeClick}
        onAboutClick={onAboutClick}
        onCoursesClick={onCoursesClick}
        onRankingClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onProfileClick={onProfileClick}
      />
    </div>
  );
};

export default RankingPage;
