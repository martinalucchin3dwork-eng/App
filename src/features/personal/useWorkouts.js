import { useCollection } from '../../hooks/useCollection';
import { COLLECTIONS } from '../../lib/collections';
import { createWorkoutEntry } from '../../lib/models';

export function useWorkouts() {
  const { items, loading, upsert, remove } = useCollection(COLLECTIONS.WORKOUTS);

  const addWorkout = (data) => upsert(createWorkoutEntry(data));

  const updateWorkout = (id, patch) => {
    const existing = items.find((w) => w.id === id);
    if (!existing) return;
    upsert({ ...existing, ...patch });
  };

  const deleteWorkout = (id) => remove(id);

  return { workouts: items, loading, addWorkout, updateWorkout, deleteWorkout };
}
