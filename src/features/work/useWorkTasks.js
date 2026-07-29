import { useCollection } from '../../hooks/useCollection';
import { COLLECTIONS } from '../../lib/collections';
import { createWorkTask } from '../../lib/models';

export function useWorkTasks() {
  const { items, loading, upsert, remove } = useCollection(COLLECTIONS.WORK_TASKS);

  const addWorkTask = (data) => upsert(createWorkTask(data));

  const updateWorkTask = (id, patch) => {
    const existing = items.find((t) => t.id === id);
    if (!existing) return;
    upsert({ ...existing, ...patch });
  };

  const toggleWorkTaskStatus = (id) => {
    const existing = items.find((t) => t.id === id);
    if (!existing) return;
    const completed = existing.status !== 'completed';
    upsert({
      ...existing,
      status: completed ? 'completed' : 'pending',
      completedAt: completed ? new Date().toISOString() : null,
    });
  };

  const deleteWorkTask = (id) => remove(id);

  return { workTasks: items, loading, addWorkTask, updateWorkTask, toggleWorkTaskStatus, deleteWorkTask };
}
