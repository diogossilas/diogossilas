import React, { useState } from 'react';
import { Send, ThumbsUp, MessageSquare } from 'lucide-react';
import type { CommentItem } from '../../types';
import { UI_LABELS } from '../../config';
import { UserAvatar } from '../shared';

interface CommentSectionProps {
  comments: CommentItem[];
  currentUserName?: string;
  currentUserAvatarUrl?: string;
  onAddComment: (content: string) => void;
  onAddReply: (parentCommentId: string, content: string) => void;
}

export const CommentSection: React.FC<CommentSectionProps> = ({
  comments,
  currentUserName,
  currentUserAvatarUrl,
  onAddComment,
  onAddReply,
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
  const [commentText, setCommentText] = useState<string>('');
  const [replyingToId, setReplyingToId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(commentText);
    setCommentText('');
  };

  const handleReplySubmit = (e: React.FormEvent, parentId: string) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    onAddReply(parentId, replyText);
    setReplyText('');
    setReplyingToId(null);
  };

  return (
    <section className="space-y-4">
      <h2 className="font-display text-lg font-bold text-[#dfba46]">
        {UI_LABELS.video.commentsTitle}
      </h2>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          placeholder={UI_LABELS.video.commentPlaceholder}
          className="flex-1 bg-[#1b1e25] text-[#f4f4f1] placeholder-[#98a1b2] px-4 py-2.5 rounded-[3px] border border-[#333846] focus:border-[#c9a227] focus:outline-none text-sm"
        />
        <button
          type="submit"
          className="px-4 py-2.5 bg-[#1d4ed8] hover:bg-[#2563eb] text-white rounded-[3px] flex items-center gap-1.5 text-sm transition-colors cursor-pointer"
          aria-label={UI_LABELS.video.commentSendAria}
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

      <div className="space-y-3">
        {comments.map((com) => (
          <div
            key={com.id}
            className="p-4 rounded-[3px] border border-[#333846] bg-[#1b1e25] space-y-2.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2.5 min-w-0">
                <UserAvatar
                  src={resolveAvatar(com.userName, com.avatarUrl)}
                  name={com.userName}
                  sizeClass="w-8 h-8"
                  textClass="text-[11px]"
                  borderClass="border border-[#c9a227]/60"
                />
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
                  <span className="font-semibold text-[#f4f4f1] truncate">
                    {com.userName}
                  </span>
                  {com.rankLabel && (
                    <span className="text-[#c9a227]">· {com.rankLabel}</span>
                  )}
                </div>
              </div>
              <span className="text-[#98a1b2]">{com.date}</span>
            </div>

            <p className="text-sm text-[#f4f4f1] leading-relaxed">{com.content}</p>

            <div className="flex items-center gap-4 text-xs text-[#c8cdd6]">
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <ThumbsUp className="w-3.5 h-3.5" />
                {com.likes}
              </span>
              <button
                type="button"
                onClick={() =>
                  setReplyingToId((prev) => (prev === com.id ? null : com.id))
                }
                className="inline-flex items-center gap-1.5 hover:text-[#dfba46] transition-colors cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                Responder
              </button>
            </div>

            {replyingToId === com.id && (
              <form
                onSubmit={(e) => handleReplySubmit(e, com.id)}
                className="pt-2 flex gap-2"
              >
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder={UI_LABELS.video.replyPlaceholder}
                  className="flex-1 bg-[#0a0a0c] text-[#f4f4f1] placeholder-[#98a1b2] px-3 py-2 rounded-[3px] border border-[#333846] focus:border-[#c9a227] focus:outline-none text-xs"
                />
                <button
                  type="submit"
                  className="px-3 py-2 bg-[#1d4ed8] hover:bg-[#2563eb] text-white text-xs font-semibold rounded-[3px] cursor-pointer"
                >
                  Enviar
                </button>
              </form>
            )}

            {com.replies && com.replies.length > 0 && (
              <div className="pt-2 pl-4 border-t border-[#252933] space-y-2">
                {com.replies.map((reply) => (
                  <div
                    key={reply.id}
                    className="p-3 rounded-[3px] bg-[#14161c] border border-[#252933] space-y-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2 min-w-0">
                        <UserAvatar
                          src={resolveAvatar(reply.userName, reply.avatarUrl)}
                          name={reply.userName}
                          sizeClass="w-6 h-6"
                          textClass="text-[10px]"
                          borderClass="border border-[#c9a227]/50"
                        />
                        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 min-w-0">
                          <span className="font-semibold text-[#f4f4f1] truncate">
                            {reply.userName}
                          </span>
                          {reply.rankLabel && (
                            <span className="text-[#c9a227]">· {reply.rankLabel}</span>
                          )}
                        </div>
                      </div>
                      <span className="text-[#98a1b2]">{reply.date}</span>
                    </div>
                    <p className="text-xs text-[#c8cdd6] leading-relaxed">
                      {reply.content}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
