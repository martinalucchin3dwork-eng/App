import { getLastMonths } from '../../lib/trends';
import { ORGANIZZAZIONE_INTERNA } from './constants';

function effectiveMonth(task) {
  return task.month ?? task.createdAt.slice(0, 7);
}

/** % di task cliente (esclusa organizzazione interna) completati, per mese — proxy di "clienti felici". */
export function computeClientiFeliciTrend(workTasks, months = 6) {
  return getLastMonths(months).map((month) => {
    const clientTasks = workTasks.filter((t) => t.clientId !== ORGANIZZAZIONE_INTERNA.id && effectiveMonth(t) === month);
    const value = clientTasks.length > 0
      ? Math.round((clientTasks.filter((t) => t.status === 'completed').length / clientTasks.length) * 100)
      : 0;
    return { month, value };
  });
}

/** % di task delegati, per mese. */
export function computeLibertaTrend(workTasks, months = 6) {
  return getLastMonths(months).map((month) => {
    const monthTasks = workTasks.filter((t) => effectiveMonth(t) === month);
    const value = monthTasks.length > 0
      ? Math.round((monthTasks.filter((t) => t.delegated).length / monthTasks.length) * 100)
      : 0;
    return { month, value };
  });
}
