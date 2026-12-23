import React, { useState } from 'react';
import { Send, ThumbsUp } from 'lucide-react';
import type { CommentItem } from '../../types';
import { UI_LABELS } from '../../config';

interface CommentSectionProps {
  comments: CommentItem[];
  onAddComment: (content: string) => void;
}

export const CommentSection: React.FC<CommentSectionProps> = ({
  comments,
  onAddComment,
}) => {
  const [commentText, setCommentText] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(commentText);
    setCommentText('');
  };

  return (
    <section className="space-y-4">
      <h2 className="font-display text-lg font-bold text-[#d4af37]">
        {UI_LABELS.video.commentsTitle}
      </h2>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          placeholder={UI_LABELS.video.commentPlaceholder}
          className="flex-1 bg-[#0f0f13] text-white placeholder-zinc-500 px-4 py-2.5 rounded-md border border-white/12 focus:border-[#d4af37] focus:outline-none text-sm"
        />
        <button
          type="submit"
          className="px-4 py-2.5 bg-[#1d4ed8] hover:bg-[#2563eb] text-white rounded-md flex items-center gap-1.5 text-sm transition-colors cursor-pointer"
          aria-label={UI_LABELS.video.commentSendAria}
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

      <div className="space-y-3">
        {comments.map((com) => (
          <div
            key={com.id}
            className="p-4 rounded-md border border-white/10 bg-[#0d0d11] space-y-1.5"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-white">{com.userName}</span>
              <span className="text-zinc-400">{com.date}</span>
            </div>
            <p className="text-xs text-white leading-relaxed">{com.content}</p>
            <div className="flex items-center gap-1.5 text-xs text-zinc-400 tabular-nums">
              <ThumbsUp className="w-3 h-3" />
              <span>{com.likes}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
