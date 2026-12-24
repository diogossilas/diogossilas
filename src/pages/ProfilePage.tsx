import React, { useMemo, useRef, useState } from 'react';
import type { Course, NotificationItem, UserProfile } from '../types';
import { calculateUserXpSummary } from '../utils';
import { Navbar, Footer } from '../components/layout';
import {
  ProfileEditForm,
  ProfileHeader,
  ProfileOverviewTab,
  ProfileRanksTab,
} from '../components/profile';

type ProfileTabKey = 'overview' | 'ranks' | 'edit';

interface ProfilePageProps {
  profile: UserProfile;
  allCourses: Course[];
  notifications: NotificationItem[];
  unreadCount: number;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onMarkNotificationRead: (id: string) => void;
  onMarkAllNotificationsRead: () => void;
  onSelectSearchResult: (courseId: string, lessonId?: string) => void;
  onSelectCourse?: (courseId: string) => void;
  onSaveProfile: (next: UserProfile) => void;
  onHomeClick: () => void;
  onAboutClick: () => void;
  onCoursesClick: () => void;
  onRankingClick: () => void;
}

const PROFILE_TABS: Array<{ key: ProfileTabKey; label: string }> = [
  { key: 'overview', label: 'Visão Geral' },
  { key: 'ranks', label: 'Patentes' },
  { key: 'edit', label: 'Editar Dados' },
];

export const ProfilePage: React.FC<ProfilePageProps> = ({
  profile,
  allCourses,
  notifications,
  unreadCount,
  searchQuery,
  setSearchQuery,
  onMarkNotificationRead,
  onMarkAllNotificationsRead,
  onSelectSearchResult,
  onSelectCourse,
  onSaveProfile,
  onHomeClick,
  onAboutClick,
  onCoursesClick,
  onRankingClick,
}) => {
  const [activeTab, setActiveTab] = useState<ProfileTabKey>('overview');
  const openFileTriggerRef = useRef<(() => void) | null>(null);

  const userSummary = useMemo(
    () => calculateUserXpSummary(allCourses),
    [allCourses]
  );

  const handleAvatarShortcut = () => {
    setActiveTab('edit');
    setTimeout(() => {
      openFileTriggerRef.current?.();
    }, 60);
  };

  return (
    <div className="min-h-screen ds-canvas text-[#f4f4f1] flex flex-col">
      <Navbar
        activeView="profile"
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
        onRankingClick={onRankingClick}
        onProfileClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      />

      <main className="flex-1 w-full max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
        <ProfileHeader
          profile={profile}
          userSummary={userSummary}
          isEditing={activeTab === 'edit'}
          onToggleEdit={() =>
            setActiveTab((prev) => (prev === 'edit' ? 'overview' : 'edit'))
          }
          onChangeAvatarClick={handleAvatarShortcut}
          onBackHome={onHomeClick}
        />

        {/* Abas de navegação estilo rede social */}
        <div
          role="tablist"
          aria-label="Seções do perfil"
          className="flex items-center gap-6 border-b border-[#333846] overflow-x-auto scrollbar-hide"
        >
          {PROFILE_TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.key)}
                className={`relative py-3 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive ? 'text-[#f4f4f1]' : 'text-[#98a1b2] hover:text-white'
                }`}
              >
                {tab.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#c9a227] transition-opacity ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="pt-1">
          {activeTab === 'overview' && (
            <ProfileOverviewTab
              allCourses={allCourses}
              userSummary={userSummary}
              onSelectCourse={onSelectCourse}
            />
          )}

          {activeTab === 'ranks' && (
            <ProfileRanksTab userSummary={userSummary} />
          )}

          {activeTab === 'edit' && (
            <ProfileEditForm
              profile={profile}
              onSaveProfile={onSaveProfile}
              onCancel={() => setActiveTab('overview')}
              openFileTriggerRef={openFileTriggerRef}
            />
          )}
        </div>
      </main>

      <Footer
        onHomeClick={onHomeClick}
        onAboutClick={onAboutClick}
        onCoursesClick={onCoursesClick}
        onRankingClick={onRankingClick}
        onProfileClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      />
    </div>
  );
};

export default ProfilePage;
