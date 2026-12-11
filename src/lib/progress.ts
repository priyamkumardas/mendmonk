import { addDays, type DateKey } from './dates';
import type { DayLog } from './store';

export function isCheckedIn(log: DayLog | undefined): boolean {
  return !!log && (log.mood != null || log.completed.length > 0);
}

/**
 * Consecutive check-in days ending today. If today has no check-in yet,
 * the streak still counts up to yesterday so it does not look broken at breakfast.
 */
export function currentStreak(logs: Record<DateKey, DayLog>, today: DateKey): number {
  let day = isCheckedIn(logs[today]) ? today : addDays(today, -1);
  let streak = 0;
  while (isCheckedIn(logs[day])) {
    streak++;
    day = addDays(day, -1);
  }
  return streak;
}

export function totalCheckIns(logs: Record<DateKey, DayLog>): number {
  return Object.values(logs).filter(isCheckedIn).length;
}
