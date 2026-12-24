import React, { useState } from 'react';
import { Star } from 'lucide-react';
import type { RatingItem } from '../../types';
import { APP_CONFIG, UI_LABELS } from '../../config';
import { UserAvatar } from '../shared';

interface RatingSectionProps {
  rating: number;
  reviews: RatingItem[];
  currentUserName?: string;
  currentUserAvatarUrl?: string;
  onAddReview: (rating: number, comment: string, title?: string) => void;
}

export const RatingSection: React.FC<RatingSectionProps> = ({
  rating,
  reviews,
  currentUserName,
  currentUserAvatarUrl,
  onAddReview,
}) => {
  const resolveAvatar = (userName: string, savedAvatar?: string) => {
    if (savedAvatar) return savedAvatar;
    if (
      currentUserAvatarUrl &&
      currentUserName &&
      userName.trim().toLowerCase() === currentUserName.trim().toLowerCase()
    ) {
      return currentUserAvatarUrl;
    }
    return undefined;
  };
  const [newRating, setNewRating] = useState<number>(APP_CONFIG.defaultRating);
  const [title, setTitle] = useState<string>('');
  const [comment, setComment] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    onAddReview(newRating, comment, title);
    setTitle('');
    setComment('');
  };

  return (
    <section className="space-y-4 pb-6 border-b border-[#333846]">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-bold text-[#dfba46]">
          {UI_LABELS.video.ratingTitle}
        </h2>
        <span className="flex items-center gap-1.5 text-[#dfba46] font-semibold text-sm tabular-nums">
          <Star className="w-4 h-4 fill-[#c9a227] text-[#c9a227]" />
          {rating.toFixed(1)}
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="flex items-center gap-1">
          {Array.from({ length: APP_CONFIG.maxRatingStars }, (_, idx) => idx + 1).map(
            (star) => (
              <button
                type="button"
                key={star}
                onClick={() => setNewRating(star)}
                className="p-0.5 cursor-pointer"
                aria-label={`${star} estrelas`}
              >
                <Star
                  className={`w-5 h-5 ${
                    star <= newRating ? 'fill-[#c9a227] text-[#c9a227]' : 'text-[#6d7688]'
                  }`}
                />
              </button>
            )
          )}
        </div>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={UI_LABELS.video.ratingTitlePlaceholder}
          className="w-full bg-[#1b1e25] text-[#f4f4f1] placeholder-[#98a1b2] px-3.5 py-2.5 rounded-[3px] border border-[#333846] focus:border-[#c9a227] focus:outline-none text-sm"
        />

        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={3}
          placeholder={UI_LABELS.video.ratingPlaceholder}
          className="w-full bg-[#1b1e25] text-[#f4f4f1] placeholder-[#98a1b2] p-3.5 rounded-[3px] border border-[#333846] focus:border-[#c9a227] focus:outline-none text-sm"
        />

        <button
          type="submit"
          className="px-5 py-2 bg-[#7f142b] hover:bg-[#991b36] text-white text-xs font-semibold rounded-[3px] transition-colors cursor-pointer"
        >
          {UI_LABELS.video.ratingSubmit}
        </button>
      </form>

      <div className="space-y-3">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="p-4 rounded-[3px] border border-[#333846] bg-[#1b1e25] space-y-1.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2.5 min-w-0">
                <UserAvatar
                  src={resolveAvatar(rev.userName, rev.avatarUrl)}
                  name={rev.userName}
                  sizeClass="w-8 h-8"
                  textClass="text-[11px]"
                  borderClass="border border-[#c9a227]/60"
                />
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
                  <span className="font-semibold text-[#f4f4f1] truncate">
                    {rev.userName}
                  </span>
                  {rev.rankLabel && (
                    <span className="text-[#c9a227]">· {rev.rankLabel}</span>
                  )}
                </div>
              </div>
              <span className="text-[#98a1b2]">{rev.date}</span>
            </div>
            <div className="flex items-center gap-0.5">
              {Array.from({ length: APP_CONFIG.maxRatingStars }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < rev.rating ? 'fill-[#c9a227] text-[#c9a227]' : 'text-[#4b5263]'
                  }`}
                />
              ))}
            </div>
            {rev.title && (
              <div className="text-sm font-semibold text-white">{rev.title}</div>
            )}
            <p className="text-xs text-[#c8cdd6] leading-relaxed">{rev.comment}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
