import { useEffect, useRef } from 'react';
import { format } from 'date-fns';
import { useSettings } from '../../context/SettingsContext';
import { useHabits, isHabitDueOn } from '../habits/useHabits';
import { useHabitLogs } from '../habits/useHabitLogs';
import { showLocalNotification } from '../../lib/notifications';

const CHECK_INTERVAL_MS = 20000;

/** Controlla periodicamente le abitudini con promemoria orario e mostra una notifica locale al momento giusto. */
export function useReminderScheduler() {
  const { settings } = useSettings();
  const { habits } = useHabits();
  const { logs } = useHabitLogs();
  const notifiedRef = useRef(new Set());

  useEffect(() => {
    if (!settings.notificationsEnabled) return undefined;

    const check = () => {
      const now = new Date();
      const hhmm = format(now, 'HH:mm');
      const todayKey = format(now, 'yyyy-MM-dd');

      for (const habit of habits) {
        if (!habit.reminderTime || habit.reminderTime !== hhmm) continue;
        if (!isHabitDueOn(habit, now)) continue;
        const doneToday = logs.some((l) => l.habitId === habit.id && l.date === todayKey);
        if (doneToday) continue;
        const key = `habit-${habit.id}-${todayKey}`;
        if (notifiedRef.current.has(key)) continue;
        notifiedRef.current.add(key);
        showLocalNotification('Promemoria abitudine', { body: habit.title, tag: key });
      }
    };

    check();
    const interval = setInterval(check, CHECK_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [settings.notificationsEnabled, habits, logs]);
}
