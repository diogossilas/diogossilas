import React from 'react';
import { Award, Layers, TrendingUp, Bell } from 'lucide-react';
import type { NotificationItem } from '../../types';

interface NotificationsListProps {
  notifications: NotificationItem[];
  onSelect: (notif: NotificationItem) => void;
  maxItems?: number;
}

const KIND_ICON = {
  module: Layers,
  achievement: Award,
  ranking: TrendingUp,
  system: Bell,
} as const;

export const NotificationsList: React.FC<NotificationsListProps> = ({
  notifications,
  onSelect,
  maxItems,
}) => {
  const list = maxItems ? notifications.slice(0, maxItems) : notifications;

  if (list.length === 0) {
    return (
      <div className="px-4 py-6 text-center text-xs text-[#98a1b2]">
        Nenhuma notificação no momento.
      </div>
    );
  }

  return (
    <div className="divide-y divide-[#252933]">
      {list.map((notif) => {
        const Icon = KIND_ICON[notif.kind || 'system'];
        return (
          <button
            key={notif.id}
            type="button"
            onClick={() => onSelect(notif)}
            className={`w-full text-left px-4 py-3 flex items-start gap-3 transition-colors cursor-pointer ${
              notif.read
                ? 'bg-transparent hover:bg-[#252933]'
                : 'bg-[#7f142b]/25 hover:bg-[#7f142b]/35'
            }`}
          >
            <span className="mt-0.5 w-7 h-7 rounded-[3px] bg-[#0a0a0c] border border-[#333846] flex items-center justify-center shrink-0">
              <Icon className="w-3.5 h-3.5 text-[#c9a227]" />
            </span>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#f4f4f1] line-clamp-1">
                  {notif.title}
                </span>
                <span className="text-[11px] text-[#98a1b2] shrink-0 tabular-nums">
                  {notif.timeLabel}
                </span>
              </div>
              <p className="text-xs text-[#c8cdd6] leading-relaxed line-clamp-2">
                {notif.description}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
};
