import React, { useState, useRef, type ChangeEvent, type FormEvent } from 'react';
import { ArrowLeft, Camera, Check, Trash2 } from 'lucide-react';
import type { Course, UserProfile } from '../types';
import { APP_CONFIG, UI_LABELS } from '../config';
import { Navbar, Footer } from '../components/layout';

interface ProfilePageProps {
  profile: UserProfile;
  allCourses: Course[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onSelectSearchResult: (courseId: string, lessonId?: string) => void;
  onSaveProfile: (next: UserProfile) => void;
  onHomeClick: () => void;
  onCoursesClick: () => void;
  onAboutClick: () => void;
}

const MAX_FILE_SIZE_BYTES = 2 * 1024 * 1024;
const ALLOWED_MIME_TYPES = ['image/png', 'image/jpeg', 'image/webp'];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'DS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  profile,
  allCourses,
  searchQuery,
  setSearchQuery,
  onSelectSearchResult,
  onSaveProfile,
  onHomeClick,
  onCoursesClick,
  onAboutClick,
}) => {
  const [formState, setFormState] = useState<UserProfile>(profile);
  const [photoError, setPhotoError] = useState<string>('');
  const [savedNotice, setSavedNotice] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFieldChange = (field: keyof UserProfile, value: string) => {
    setSavedNotice(false);
    setFormState((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setPhotoError('');
    setSavedNotice(false);

    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      setPhotoError(UI_LABELS.profile.photoErrorType);
      e.target.value = '';
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setPhotoError(UI_LABELS.profile.photoErrorSize);
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const nextProfile = { ...formState, avatarUrl: reader.result };
        setFormState(nextProfile);
        onSaveProfile(nextProfile);
        setSavedNotice(true);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleRemovePhoto = () => {
    setPhotoError('');
    const nextProfile = { ...formState, avatarUrl: '' };
    setFormState(nextProfile);
    onSaveProfile(nextProfile);
    setSavedNotice(true);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      ...formState,
      name: formState.name.trim() || 'Aluno DS',
      email: formState.email.trim(),
      address: formState.address.trim(),
      bio: formState.bio.trim(),
    });
    setSavedNotice(true);
  };

  const initials = getInitials(formState.name);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <Navbar
        activeView="profile"
        profile={profile}
        allCourses={allCourses}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSelectSearchResult={onSelectSearchResult}
        onHomeClick={onHomeClick}
        onCoursesClick={onCoursesClick}
        onAboutClick={onAboutClick}
        onProfileClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        <div className="space-y-4">
          <button
            type="button"
            onClick={onHomeClick}
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{UI_LABELS.profile.backHome}</span>
          </button>

          <div className="space-y-1.5">
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-wide text-white">
              {UI_LABELS.profile.title}
            </h1>
            <p className="text-sm text-zinc-400">{UI_LABELS.profile.subtitle}</p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-xl bg-[#0c0c10] border border-white/12 p-6 sm:p-8 space-y-8"
        >
          {/* Seção da Foto de Perfil */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 pb-8 border-b border-white/10">
            <div className="w-24 h-24 rounded-full overflow-hidden shrink-0 border-2 border-white/40 bg-gradient-to-br from-[#8c1632] via-[#1c1b22] to-[#1d4ed8] flex items-center justify-center">
              {formState.avatarUrl ? (
                <img
                  src={formState.avatarUrl}
                  alt={formState.name || UI_LABELS.profile.photoLabel}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="font-display text-2xl font-bold text-white tracking-wider">
                  {initials}
                </span>
              )}
            </div>

            <div className="space-y-3">
              <div>
                <h2 className="text-sm font-semibold text-white">
                  {UI_LABELS.profile.photoLabel}
                </h2>
                <p className="text-xs text-zinc-500 mt-0.5">
                  {UI_LABELS.profile.photoHint}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-semibold bg-white/10 hover:bg-white/15 text-white border border-white/15 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Camera className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>{UI_LABELS.profile.changePhoto}</span>
                </button>

                {formState.avatarUrl && (
                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium text-zinc-400 hover:text-[#f0b1c0] border border-white/10 hover:border-[#8c1632]/60 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{UI_LABELS.profile.removePhoto}</span>
                  </button>
                )}
              </div>

              {photoError && (
                <p className="text-xs text-[#f0b1c0]" role="alert">
                  {photoError}
                </p>
              )}
            </div>
          </div>

          {/* Campos de dados pessoais */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label
                htmlFor="profile-name"
                className="block text-xs font-medium text-zinc-300"
              >
                {UI_LABELS.profile.nameLabel}
              </label>
              <input
                id="profile-name"
                type="text"
                value={formState.name}
                onChange={(e) => handleFieldChange('name', e.target.value)}
                placeholder={UI_LABELS.profile.namePlaceholder}
                className="w-full bg-[#131319] text-white placeholder-zinc-500 px-3.5 py-2.5 rounded-md border border-white/12 focus:border-white/50 focus:outline-none text-sm transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="profile-email"
                className="block text-xs font-medium text-zinc-300"
              >
                {UI_LABELS.profile.emailLabel}
              </label>
              <input
                id="profile-email"
                type="email"
                value={formState.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                placeholder={UI_LABELS.profile.emailPlaceholder}
                className="w-full bg-[#131319] text-white placeholder-zinc-500 px-3.5 py-2.5 rounded-md border border-white/12 focus:border-white/50 focus:outline-none text-sm transition-colors"
              />
            </div>

            <div className="sm:col-span-2 space-y-2">
              <label
                htmlFor="profile-address"
                className="block text-xs font-medium text-zinc-300"
              >
                {UI_LABELS.profile.addressLabel}
              </label>
              <input
                id="profile-address"
                type="text"
                value={formState.address}
                onChange={(e) => handleFieldChange('address', e.target.value)}
                placeholder={UI_LABELS.profile.addressPlaceholder}
                className="w-full bg-[#131319] text-white placeholder-zinc-500 px-3.5 py-2.5 rounded-md border border-white/12 focus:border-white/50 focus:outline-none text-sm transition-colors"
              />
            </div>

            <div className="sm:col-span-2 space-y-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="profile-bio"
                  className="block text-xs font-medium text-zinc-300"
                >
                  {UI_LABELS.profile.bioLabel}
                </label>
                <span className="text-xs text-zinc-500 tabular-nums">
                  {formState.bio.length}/{APP_CONFIG.maxBioLength}
                </span>
              </div>
              <textarea
                id="profile-bio"
                rows={4}
                maxLength={APP_CONFIG.maxBioLength}
                value={formState.bio}
                onChange={(e) => handleFieldChange('bio', e.target.value)}
                placeholder={UI_LABELS.profile.bioPlaceholder}
                className="w-full bg-[#131319] text-white placeholder-zinc-500 px-3.5 py-2.5 rounded-md border border-white/12 focus:border-white/50 focus:outline-none text-sm leading-relaxed transition-colors resize-none"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="min-h-[20px]">
              {savedNotice && (
                <p
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#d4af37]"
                  role="status"
                >
                  <Check className="w-4 h-4" />
                  <span>{UI_LABELS.profile.savedMessage}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-md text-sm font-semibold bg-white text-black hover:bg-zinc-200 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
            >
              {UI_LABELS.profile.saveButton}
            </button>
          </div>
        </form>
      </main>

      <Footer
        onHomeClick={onHomeClick}
        onCoursesClick={onCoursesClick}
        onAboutClick={onAboutClick}
        onProfileClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      />
    </div>
  );
};
