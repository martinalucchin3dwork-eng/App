import { useCollection } from '../../hooks/useCollection';
import { COLLECTIONS } from '../../lib/collections';
import { createMilestone } from '../../lib/models';

/** Percentuale di completamento di un obiettivo in base alle sue milestone. */
export function computeProgress(milestones) {
  if (!milestones.length) return 0;
  const completed = milestones.filter((m) => m.completed).length;
  return Math.round((completed / milestones.length) * 100);
}

/** Se goalId è omesso, ritorna tutte le milestone (utile per calcolare il progresso di più obiettivi insieme). */
export function useMilestones(goalId) {
  const { items, loading, upsert, remove } = useCollection(COLLECTIONS.MILESTONES);

  const milestones = goalId
    ? items.filter((m) => m.goalId === goalId).sort((a, b) => a.order - b.order)
    : items;

  const addMilestone = (title) => {
    upsert(createMilestone({ goalId, title, order: milestones.length }));
  };

  const toggleMilestone = (id) => {
    const milestone = items.find((m) => m.id === id);
    if (!milestone) return;
    upsert({ ...milestone, completed: !milestone.completed });
  };

  const renameMilestone = (id, title) => {
    const milestone = items.find((m) => m.id === id);
    if (!milestone) return;
    upsert({ ...milestone, title });
  };

  const deleteMilestone = (id) => remove(id);

  return { milestones, loading, addMilestone, toggleMilestone, renameMilestone, deleteMilestone };
}
