import { APP_CONFIG } from '../config';
import { readStorage, writeStorage } from './storage';

interface StreakRecord {
  lastDate?: string;
  count?: number;
}

/**
 * Registers and returns the user's consecutive login streak persisted locally.
 */
export function getLoginStreakDays(): number {
  if (typeof window === 'undefined') return 1;

  const today = new Date().toISOString().slice(0, 10);
  const saved = readStorage<StreakRecord | null>(
    APP_CONFIG.streakStorageKey,
    null
  );

  if (!saved) {
    writeStorage<StreakRecord>(APP_CONFIG.streakStorageKey, {
      lastDate: today,
      count: 1,
    });
    return 1;
  }

  const count = Math.max(1, Number(saved.count) || 1);
  if (saved.lastDate === today) {
    return count;
  }

  const prevDate = saved.lastDate ? new Date(`${saved.lastDate}T00:00:00Z`) : null;
  const currDate = new Date(`${today}T00:00:00Z`);
  const diffDays = prevDate
    ? Math.round((currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24))
    : 0;
  const nextCount = diffDays === 1 ? count + 1 : 1;

  writeStorage<StreakRecord>(APP_CONFIG.streakStorageKey, {
    lastDate: today,
    count: nextCount,
  });
  return nextCount;
}
