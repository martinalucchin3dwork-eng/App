import { format, subMonths } from 'date-fns';

/** Ultimi n mesi come 'yyyy-MM', dal più vecchio al corrente. */
export function getLastMonths(n) {
  const months = [];
  for (let i = n - 1; i >= 0; i--) months.push(format(subMonths(new Date(), i), 'yyyy-MM'));
  return months;
}

export function daysInMonth(monthKey) {
  const [y, m] = monthKey.split('-').map(Number);
  return new Date(y, m, 0).getDate();
}

/** % di giorni del mese in cui c'è almeno una voce in dateStrings ('yyyy-MM-dd'). */
export function activityRate(dateStrings, monthKey) {
  const daysWithActivity = new Set(dateStrings.filter((d) => d?.startsWith(monthKey))).size;
  return Math.round((daysWithActivity / daysInMonth(monthKey)) * 100);
}
