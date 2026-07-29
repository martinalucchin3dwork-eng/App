import { useState } from 'react';
import { ChevronDown, Pencil, Trash2, Calendar, CircleDot, CircleCheck, CirclePause } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { MilestoneList } from './MilestoneList';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { format } from 'date-fns';
import { it } from 'date-fns/locale';

const STATUS_META = {
  in_progress: { label: 'In corso', icon: CircleDot },
  completed: { label: 'Completato', icon: CircleCheck },
  paused: { label: 'In pausa', icon: CirclePause },
};

export function GoalCard({ goal, progress = 0, milestoneCount = 0, onEdit, onDelete }) {
  const [expanded, setExpanded] = useState(false);
  const status = STATUS_META[goal.status] ?? STATUS_META.in_progress;
  const StatusIcon = status.icon;

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <button className="min-w-0 flex-1 text-left" onClick={() => setExpanded((v) => !v)}>
          <div className="mb-1 flex flex-wrap items-center gap-1.5">
            <Badge>
              <StatusIcon size={11} />
              {status.label}
            </Badge>
            {goal.dueDate && (
              <Badge>
                <Calendar size={11} />
                {format(new Date(goal.dueDate), 'd MMM yyyy', { locale: it })}
              </Badge>
            )}
          </div>
          <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">{goal.title}</p>
          {goal.description && <p className="mt-0.5 line-clamp-2 text-xs text-neutral-400">{goal.description}</p>}
          {milestoneCount > 0 && (
            <div className="mt-2 flex items-center gap-2">
              <ProgressBar value={progress} className="max-w-40" />
              <span className="text-xs text-neutral-400">{progress}%</span>
            </div>
          )}
        </button>
        <div className="flex shrink-0 items-center gap-1">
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
        <div className="mt-3">
          <MilestoneList goalId={goal.id} />
        </div>
      )}
    </Card>
  );
}
