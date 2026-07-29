import { useEffect } from 'react';
import { format } from 'date-fns';
import { useClients } from './useClients';
import { useWorkTasks } from './useWorkTasks';

/**
 * Ad ogni avvio dell'app, per ogni voce della checklist template di ogni
 * cliente, genera il task del mese corrente se non esiste già (idempotente:
 * verifica per sourceChecklistItemId + month prima di creare).
 */
export function useMonthlyChecklistGeneration() {
  const { clients, loading: clientsLoading } = useClients();
  const { workTasks, loading: tasksLoading, addWorkTask } = useWorkTasks();

  useEffect(() => {
    if (clientsLoading || tasksLoading) return;
    const month = format(new Date(), 'yyyy-MM');

    for (const client of clients) {
      for (const item of client.checklistItems) {
        const exists = workTasks.some((t) => t.sourceChecklistItemId === item.id && t.month === month);
        if (!exists) {
          addWorkTask({
            title: item.title,
            clientId: client.id,
            month,
            sourceChecklistItemId: item.id,
          });
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clientsLoading, tasksLoading, clients, workTasks]);
}
