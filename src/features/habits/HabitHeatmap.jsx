import { useMemo } from 'react';
import { format, subDays, isAfter, isToday } from 'date-fns';
import { isHabitDueOn } from './useHabits';

const WEEKS = 12;
const DAYS = WEEKS * 7;

export function HabitHeatmap({ habit, logDates, onToggle }) {
  const logSet = useMemo(() => new Set(logDates), [logDates]);

  const days = useMemo(() => {
    const today = new Date();
    const list = [];
    for (let i = DAYS - 1; i >= 0; i--) {
      list.push(subDays(today, i));
    }
    return list;
  }, []);

  return (
    <div className="overflow-x-auto">
      <div className="grid w-max grid-flow-col grid-rows-7 gap-1">
        {days.map((day) => {
          const key = format(day, 'yyyy-MM-dd');
          const due = isHabitDueOn(habit, day);
          const done = logSet.has(key);
          const future = isAfter(day, new Date()) && !isToday(day);

          let className = 'h-3 w-3 rounded-sm ';
          if (!due) className += 'bg-neutral-100 dark:bg-neutral-800/50';
          else if (done) className += 'bg-accent';
          else className += 'border border-neutral-300 dark:border-neutral-600';

          return (
            <button
              key={key}
              type="button"
              disabled={!due || future}
              onClick={() => onToggle(day)}
              className={className}
              title={`${format(day, 'd MMM yyyy')}${due ? (done ? ' — completata' : ' — da fare') : ''}`}
            />
          );
        })}
      </div>
    </div>
  );
}
