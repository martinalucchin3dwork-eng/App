import { format } from 'date-fns';
import { isHabitDueOn } from './useHabits';

/**
 * Streak = giorni consecutivi (a ritroso da oggi) in cui l'abitudine era dovuta
 * ed è stata completata. Il giorno corrente non ancora completato non interrompe
 * la serie (c'è ancora tempo per farlo).
 */
export function computeStreak(habit, logDates) {
  const logSet = new Set(logDates);
  const todayKey = format(new Date(), 'yyyy-MM-dd');

  let streak = 0;
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);
  const createdAt = new Date(habit.createdAt);
  createdAt.setHours(0, 0, 0, 0);

  while (cursor >= createdAt) {
    if (isHabitDueOn(habit, cursor)) {
      const key = format(cursor, 'yyyy-MM-dd');
      if (logSet.has(key)) {
        streak++;
      } else if (key !== todayKey) {
        break;
      }
    }
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}
