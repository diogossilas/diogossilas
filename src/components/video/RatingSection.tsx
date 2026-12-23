import React, { useState } from 'react';
import { Star } from 'lucide-react';
import type { RatingItem } from '../../types';
import { APP_CONFIG, UI_LABELS } from '../../config';

interface RatingSectionProps {
  rating: number;
  reviews: RatingItem[];
  onAddReview: (rating: number, comment: string) => void;
}

export const RatingSection: React.FC<RatingSectionProps> = ({
  rating,
  reviews,
  onAddReview,
}) => {
  const [newRating, setNewRating] = useState<number>(APP_CONFIG.defaultRating);
  const [comment, setComment] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    onAddReview(newRating, comment);
    setComment('');
  };

  return (
    <section className="space-y-4 pb-6 border-b border-white/10">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-bold text-[#d4af37]">
          {UI_LABELS.video.ratingTitle}
        </h2>
        <span className="flex items-center gap-1.5 text-[#d4af37] font-semibold text-sm tabular-nums">
          <Star className="w-4 h-4 fill-[#d4af37] text-[#d4af37]" />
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
                    star <= newRating ? 'fill-[#d4af37] text-[#d4af37]' : 'text-zinc-600'
                  }`}
                />
              </button>
            )
          )}
        </div>

        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={3}
          placeholder={UI_LABELS.video.ratingPlaceholder}
          className="w-full bg-[#0f0f13] text-white placeholder-zinc-500 p-3 rounded-md border border-white/12 focus:border-[#d4af37] focus:outline-none text-sm"
        />

        <button
          type="submit"
          className="px-5 py-2 bg-[#8c1632] hover:bg-[#a31d3d] text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
        >
          {UI_LABELS.video.ratingSubmit}
        </button>
      </form>

      <div className="space-y-3">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="p-4 rounded-md border border-white/10 bg-[#0d0d11] space-y-1.5"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-white">{rev.userName}</span>
              <span className="text-zinc-400">{rev.date}</span>
            </div>
            <div className="flex items-center gap-0.5">
              {Array.from({ length: APP_CONFIG.maxRatingStars }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < rev.rating ? 'fill-[#d4af37] text-[#d4af37]' : 'text-zinc-700'
                  }`}
                />
              ))}
            </div>
            <p className="text-xs text-white leading-relaxed">{rev.comment}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
