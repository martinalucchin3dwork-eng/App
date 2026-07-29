import { useCollection } from '../../hooks/useCollection';
import { COLLECTIONS } from '../../lib/collections';
import { createHabitLog } from '../../lib/models';
import { format } from 'date-fns';

/** Se habitId è omesso, ritorna tutti i log (utile per calcolare heatmap/streak di più abitudini insieme). */
export function useHabitLogs(habitId) {
  const { items, loading, upsert, remove } = useCollection(COLLECTIONS.HABIT_LOGS);

  const logs = habitId ? items.filter((l) => l.habitId === habitId) : items;

  const toggleLog = (date) => {
    const key = format(date, 'yyyy-MM-dd');
    const existing = items.find((l) => l.habitId === habitId && l.date === key);
    if (existing) remove(existing.id);
    else upsert(createHabitLog({ habitId, date: key }));
  };

  return { logs, loading, toggleLog };
}
