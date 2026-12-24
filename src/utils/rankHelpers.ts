import type { Course, MilitaryRank } from '../types';
import {
  DEFAULT_MAX_BASE_XP,
  RANK_DEFINITIONS,
  XP_RULES,
} from '../config/ranks';
import { getLoginStreakDays } from '../services/streakService';

export interface UserXpSummary {
  completedLessons: number;
  totalLessons: number;
  completedModules: number;
  totalModules: number;
  completedCourses: number;
  totalCourses: number;
  reviewsCount: number;
  commentsCount: number;
  studyHours: number;
  streakDays: number;
  xp: number;
  baseXp: number;
  bonusXp: number;
  maxBaseXp: number;
  currentRank: MilitaryRank;
  nextRank: MilitaryRank | null;
  maxRank: MilitaryRank;
  progressToNextPercent: number;
  progressToMaxPercent: number;
  ranks: MilitaryRank[];
}

/**
 * Parses duration labels such as "1h 18m", "44 min", "05 min" or "2h" into minutes.
 */
export function parseDurationToMinutes(duration?: string): number {
  if (!duration) return 0;
  const hoursMatch = duration.match(/(\d+)\s*h/i);
  const minsMatch = duration.match(/(\d+)\s*m/i);
  const hours = hoursMatch ? parseInt(hoursMatch[1], 10) : 0;
  const mins = minsMatch ? parseInt(minsMatch[1], 10) : 0;
  return hours * 60 + mins;
}

/**
 * Generates the 17 military rank thresholds scaled from 0 to maxBaseXp.
 */
export function buildMilitaryRanks(
  maxBaseXp: number = DEFAULT_MAX_BASE_XP
): MilitaryRank[] {
  const safeMax = Math.max(1700, maxBaseXp);
  const steps = RANK_DEFINITIONS.length - 1;
  return RANK_DEFINITIONS.map((def, idx) => {
    if (idx === 0) return { ...def, minXp: 0 };
    if (idx === steps) return { ...def, minXp: safeMax };
    const ratio = Math.pow(idx / steps, 1.45);
    const minXp = Math.round((safeMax * ratio) / 10) * 10;
    return { ...def, minXp };
  });
}

export const MILITARY_RANKS: MilitaryRank[] = buildMilitaryRanks(DEFAULT_MAX_BASE_XP);

export function getRankForXp(
  xp: number,
  ranksList: MilitaryRank[] = MILITARY_RANKS
): {
  currentRank: MilitaryRank;
  nextRank: MilitaryRank | null;
  maxRank: MilitaryRank;
  progressToNextPercent: number;
  progressToMaxPercent: number;
} {
  let currentIndex = 0;
  for (let i = 0; i < ranksList.length; i += 1) {
    if (xp >= ranksList[i].minXp) {
      currentIndex = i;
    } else {
      break;
    }
  }

  const currentRank = ranksList[currentIndex];
  const nextRank =
    currentIndex + 1 < ranksList.length ? ranksList[currentIndex + 1] : null;
  const maxRank = ranksList[ranksList.length - 1];

  const progressToNextPercent = nextRank
    ? Math.min(
        100,
        Math.max(
          0,
          Math.round(
            ((xp - currentRank.minXp) / (nextRank.minXp - currentRank.minXp)) * 100
          )
        )
      )
    : 100;

  const progressToMaxPercent = Math.min(
    100,
    Math.max(0, Math.round((xp / Math.max(1, maxRank.minXp)) * 100))
  );

  return {
    currentRank,
    nextRank,
    maxRank,
    progressToNextPercent,
    progressToMaxPercent,
  };
}

export function calculateUserXpSummary(courses: Course[]): UserXpSummary {
  let completedLessons = 0;
  let totalLessons = 0;
  let completedModules = 0;
  let totalModules = 0;
  let completedCourses = 0;
  let reviewsCount = 0;
  let commentsCount = 0;
  let completedMinutes = 0;

  courses.forEach((course) => {
    let courseAllDone = course.modules.length > 0;
    reviewsCount += (course.reviews || []).length;
    (course.comments || []).forEach((comment) => {
      commentsCount += 1 + (comment.replies ? comment.replies.length : 0);
    });

    course.modules.forEach((mod) => {
      totalModules += 1;
      const modTotal = mod.lessons.length;
      const modCompletedLessons = mod.lessons.filter((l) => l.completed);
      const modDone = modCompletedLessons.length;
      totalLessons += modTotal;
      completedLessons += modDone;

      modCompletedLessons.forEach((l) => {
        completedMinutes += parseDurationToMinutes(l.duration);
      });

      if (modTotal > 0 && modDone === modTotal) {
        completedModules += 1;
      } else {
        courseAllDone = false;
      }
    });

    if (courseAllDone && course.modules.some((m) => m.lessons.length > 0)) {
      completedCourses += 1;
    }
  });

  const maxBaseXp =
    totalLessons * XP_RULES.lessonCompleted +
    courses.length * XP_RULES.courseCompleted;

  const baseXp =
    completedLessons * XP_RULES.lessonCompleted +
    completedCourses * XP_RULES.courseCompleted;

  const bonusXp = commentsCount * XP_RULES.commentPosted;
  const xp = baseXp + bonusXp;

  const studyHours = Math.round((completedMinutes / 60) * 10) / 10;
  const streakDays = getLoginStreakDays();

  const ranks = buildMilitaryRanks(maxBaseXp);
  const rankData = getRankForXp(xp, ranks);

  return {
    completedLessons,
    totalLessons,
    completedModules,
    totalModules,
    completedCourses,
    totalCourses: courses.length,
    reviewsCount,
    commentsCount,
    studyHours,
    streakDays,
    xp,
    baseXp,
    bonusXp,
    maxBaseXp,
    ranks,
    ...rankData,
  };
}
