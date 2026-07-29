import { useCollection } from '../../hooks/useCollection';
import { COLLECTIONS } from '../../lib/collections';
import { createHabit } from '../../lib/models';

export function useHabits() {
  const { items, loading, upsert, remove } = useCollection(COLLECTIONS.HABITS);

  const addHabit = (data) => upsert(createHabit(data));

  const updateHabit = (id, patch) => {
    const existing = items.find((h) => h.id === id);
    if (!existing) return;
    upsert({ ...existing, ...patch });
  };

  const deleteHabit = (id) => remove(id);

  return { habits: items, loading, addHabit, updateHabit, deleteHabit };
}

/** Un'abitudine è "dovuta" in un dato giorno in base alla sua ricorrenza. */
export function isHabitDueOn(habit, date) {
  if (habit.frequency === 'daily') return true;
  const dayOfWeek = date.getDay(); // 0 = domenica ... 6 = sabato
  return habit.daysOfWeek.includes(dayOfWeek);
}
