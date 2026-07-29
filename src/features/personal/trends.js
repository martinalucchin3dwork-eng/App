import { getLastMonths, activityRate } from '../../lib/trends';

/** % di giorni del mese con almeno un allenamento — proxy di "corpo sano". */
export function computeCorpoTrend(workouts, months = 6) {
  const dates = workouts.map((w) => w.date);
  return getLastMonths(months).map((month) => ({ month, value: activityRate(dates, month) }));
}

/** % di giorni del mese con una riflessione (journal o companion) — proxy di "mente sana". */
export function computeMenteTrend(journalEntries, companionMessages, months = 6) {
  const dates = [
    ...journalEntries.map((e) => e.date),
    ...companionMessages.filter((m) => m.role === 'user').map((m) => m.createdAt.slice(0, 10)),
  ];
  return getLastMonths(months).map((month) => ({ month, value: activityRate(dates, month) }));
}
