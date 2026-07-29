import { useMemo, useState } from 'react';
import { ChevronDown, Pencil, Trash2, Flame, Check } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { HabitHeatmap } from './HabitHeatmap';
import { isHabitDueOn } from './useHabits';
import { useHabitLogs } from './useHabitLogs';
import { computeStreak } from './streak';
import { format } from 'date-fns';

const DAY_LABELS = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];

function frequencyLabel(habit) {
  if (habit.frequency === 'daily') return 'Ogni giorno';
  return habit.daysOfWeek.map((d) => DAY_LABELS[d]).join(', ');
}

export function HabitCard({ habit, onEdit, onDelete }) {
  const [expanded, setExpanded] = useState(false);
  const { logs, toggleLog } = useHabitLogs(habit.id);
  const logDates = useMemo(() => logs.map((l) => l.date), [logs]);
  const streak = useMemo(() => computeStreak(habit, logDates), [habit, logDates]);
  const todayKey = format(new Date(), 'yyyy-MM-dd');
  const doneToday = logDates.includes(todayKey);
  const dueToday = isHabitDueOn(habit, new Date());

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <button className="min-w-0 flex-1 text-left" onClick={() => setExpanded((v) => !v)}>
          <div className="mb-1 flex flex-wrap items-center gap-1.5">
            <Badge>{frequencyLabel(habit)}</Badge>
            {streak > 0 && (
              <Badge color="#ea580c">
                <Flame size={11} />
                {streak} {streak === 1 ? 'giorno' : 'giorni'}
              </Badge>
            )}
          </div>
          <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">{habit.title}</p>
        </button>
        <div className="flex shrink-0 items-center gap-1">
          {dueToday && (
            <button
              onClick={() => toggleLog(new Date())}
              className={`flex h-7 w-7 items-center justify-center rounded-full border transition-colors ${
                doneToday ? 'border-accent bg-accent text-accent-fg' : 'border-neutral-300 dark:border-neutral-600'
              }`}
              aria-label={doneToday ? 'Segna come non fatta oggi' : 'Segna come fatta oggi'}
              title="Oggi"
            >
              {doneToday && <Check size={14} />}
            </button>
          )}
          <button onClick={onEdit} className="rounded-md p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-800 dark:hover:text-neutral-200" aria-label="Modifica">
            <Pencil size={14} />
          </button>
          <button onClick={onDelete} className="rounded-md p-1.5 text-neutral-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950" aria-label="Elimina">
            <Trash2 size={14} />
          </button>
          <button
            onClick={() => setExpanded((v) => !v)}
            className="rounded-md p-1.5 text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800"
            aria-label={expanded ? 'Comprimi' : 'Espandi'}
          >
            <ChevronDown size={15} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>

      {expanded && (
        <div className="mt-3 border-t border-neutral-100 pt-3 dark:border-neutral-800">
          <HabitHeatmap habit={habit} logDates={logDates} onToggle={toggleLog} />
        </div>
      )}
    </Card>
  );
}
