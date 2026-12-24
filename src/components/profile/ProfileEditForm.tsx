import React, { useState, useRef, type ChangeEvent, type FormEvent } from 'react';
import { Camera, Check, RotateCcw, Trash2 } from 'lucide-react';
import type { UserProfile } from '../../types';
import { APP_CONFIG, ASSETS, UI_LABELS } from '../../config';
import { UserAvatar } from '../shared';

interface ProfileEditFormProps {
  profile: UserProfile;
  onSaveProfile: (next: UserProfile) => void;
  onCancel: () => void;
  openFileTriggerRef?: React.MutableRefObject<(() => void) | null>;
}

const MAX_FILE_SIZE_BYTES = 2 * 1024 * 1024;
const ALLOWED_MIME_TYPES = ['image/png', 'image/jpeg', 'image/webp'];

export const ProfileEditForm: React.FC<ProfileEditFormProps> = ({
  profile,
  onSaveProfile,
  onCancel,
  openFileTriggerRef,
}) => {
  const [formState, setFormState] = useState<UserProfile>(profile);
  const [photoError, setPhotoError] = useState<string>('');
  const [savedNotice, setSavedNotice] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (openFileTriggerRef) {
    openFileTriggerRef.current = () => fileInputRef.current?.click();
  }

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

  const handleRestoreDefaultPhoto = () => {
    setPhotoError('');
    const nextProfile = { ...formState, avatarUrl: ASSETS.defaultAvatar };
    setFormState(nextProfile);
    onSaveProfile(nextProfile);
    setSavedNotice(true);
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
      name: formState.name.trim() || 'Diogo Silas',
      email: formState.email.trim(),
      address: formState.address.trim(),
      bio: formState.bio.trim(),
    });
    setSavedNotice(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[3px] bg-[#1b1e25] border border-[#333846] p-6 sm:p-8 space-y-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-6 pb-8 border-b border-[#333846]">
        <UserAvatar
          src={formState.avatarUrl}
          name={formState.name}
          sizeClass="w-24 h-24"
          textClass="text-2xl font-display"
          borderClass="border-2 border-[#c9a227]"
        />

        <div className="space-y-3">
          <div>
            <h2 className="text-sm font-semibold text-[#f4f4f1]">
              {UI_LABELS.profile.photoLabel}
            </h2>
            <p className="text-xs text-[#98a1b2] mt-0.5">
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
              className="inline-flex items-center gap-2 px-4 py-2 rounded-[3px] text-xs font-semibold bg-[#252933] hover:bg-[#333846] text-white border border-[#333846] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Camera className="w-3.5 h-3.5 text-[#c9a227]" />
              <span>{UI_LABELS.profile.changePhoto}</span>
            </button>

            {formState.avatarUrl !== ASSETS.defaultAvatar && (
              <button
                type="button"
                onClick={handleRestoreDefaultPhoto}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[3px] text-xs font-medium text-[#f4f4f1] border border-[#333846] hover:border-[#c9a227] transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#c9a227]" />
                <span>{UI_LABELS.profile.restoreDefaultPhoto}</span>
              </button>
            )}

            {formState.avatarUrl && (
              <button
                type="button"
                onClick={handleRemovePhoto}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[3px] text-xs font-medium text-[#c8cdd6] hover:text-white border border-[#333846] hover:border-[#7f142b] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{UI_LABELS.profile.removePhoto}</span>
              </button>
            )}
          </div>

          {photoError && (
            <p className="text-xs text-[#e07a90]" role="alert">
              {photoError}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label
            htmlFor="profile-name"
            className="block text-xs font-medium text-[#c8cdd6]"
          >
            {UI_LABELS.profile.nameLabel}
          </label>
          <input
            id="profile-name"
            type="text"
            value={formState.name}
            onChange={(e) => handleFieldChange('name', e.target.value)}
            placeholder={UI_LABELS.profile.namePlaceholder}
            className="w-full bg-[#0a0a0c] text-[#f4f4f1] placeholder-[#6d7688] px-3.5 py-2.5 rounded-[3px] border border-[#333846] focus:border-[#c9a227] focus:outline-none text-sm"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="profile-email"
            className="block text-xs font-medium text-[#c8cdd6]"
          >
            {UI_LABELS.profile.emailLabel}
          </label>
          <input
            id="profile-email"
            type="email"
            value={formState.email}
            onChange={(e) => handleFieldChange('email', e.target.value)}
            placeholder={UI_LABELS.profile.emailPlaceholder}
            className="w-full bg-[#0a0a0c] text-[#f4f4f1] placeholder-[#6d7688] px-3.5 py-2.5 rounded-[3px] border border-[#333846] focus:border-[#c9a227] focus:outline-none text-sm"
          />
        </div>

        <div className="sm:col-span-2 space-y-2">
          <label
            htmlFor="profile-address"
            className="block text-xs font-medium text-[#c8cdd6]"
          >
            {UI_LABELS.profile.addressLabel}
          </label>
          <input
            id="profile-address"
            type="text"
            value={formState.address}
            onChange={(e) => handleFieldChange('address', e.target.value)}
            placeholder={UI_LABELS.profile.addressPlaceholder}
            className="w-full bg-[#0a0a0c] text-[#f4f4f1] placeholder-[#6d7688] px-3.5 py-2.5 rounded-[3px] border border-[#333846] focus:border-[#c9a227] focus:outline-none text-sm"
          />
        </div>

        <div className="sm:col-span-2 space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="profile-bio"
              className="block text-xs font-medium text-[#c8cdd6]"
            >
              {UI_LABELS.profile.bioLabel}
            </label>
            <span className="text-xs text-[#98a1b2] tabular-nums">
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
            className="w-full bg-[#0a0a0c] text-[#f4f4f1] placeholder-[#6d7688] px-3.5 py-2.5 rounded-[3px] border border-[#333846] focus:border-[#c9a227] focus:outline-none text-sm leading-relaxed resize-none"
          />
        </div>
      </div>

      <div className="pt-4 border-t border-[#333846] flex flex-wrap items-center justify-between gap-4">
        <div className="min-h-[20px]">
          {savedNotice && (
            <p
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#dfba46]"
              role="status"
            >
              <Check className="w-4 h-4" />
              <span>{UI_LABELS.profile.savedMessage}</span>
            </p>
          )}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 rounded-[3px] text-sm font-medium text-[#c8cdd6] hover:text-white border border-[#333846] hover:border-[#c9a227] transition-colors cursor-pointer whitespace-nowrap"
          >
            {UI_LABELS.profile.cancelButton}
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-[3px] text-sm font-semibold bg-[#1d4ed8] hover:bg-[#2563eb] text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            {UI_LABELS.profile.saveButton}
          </button>
        </div>
      </div>
    </form>
  );
};
