import { dataStore } from './dataStore';
import { COLLECTIONS } from './collections';

/**
 * Ricerca rapida trasversale. Oggi copre obiettivi personali e task Lavoro;
 * ogni nuova feature che introduce entità "cercabili" aggiunge qui la propria sezione.
 */
export async function searchAll(query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const [goals, workTasks] = await Promise.all([
    dataStore.getAll(COLLECTIONS.GOALS),
    dataStore.getAll(COLLECTIONS.WORK_TASKS),
  ]);

  const results = [];

  for (const goal of goals) {
    if (goal.title?.toLowerCase().includes(q) || goal.description?.toLowerCase().includes(q)) {
      results.push({ type: 'Obiettivo', id: goal.id, title: goal.title, path: '/goals' });
    }
  }

  for (const task of workTasks) {
    if (task.title?.toLowerCase().includes(q)) {
      results.push({ type: 'Task Lavoro', id: task.id, title: task.title, path: '/lavoro/clienti-felici' });
    }
  }

  return results.slice(0, 8);
}
