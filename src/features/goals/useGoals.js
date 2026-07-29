import { useCollection } from '../../hooks/useCollection';
import { COLLECTIONS } from '../../lib/collections';
import { createGoal } from '../../lib/models';

export function useGoals() {
  const { items, loading, upsert, remove } = useCollection(COLLECTIONS.GOALS);

  const addGoal = (data) => upsert(createGoal(data));

  const updateGoal = (id, patch) => {
    const existing = items.find((g) => g.id === id);
    if (!existing) return;
    upsert({ ...existing, ...patch });
  };

  const deleteGoal = (id) => remove(id);

  return { goals: items, loading, addGoal, updateGoal, deleteGoal };
}
