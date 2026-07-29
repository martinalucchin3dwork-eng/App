import { Check, Pencil, Trash2, UserCheck, UserPlus } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { format } from 'date-fns';
import { it } from 'date-fns/locale';

export function WorkTaskRow({ task, onToggle, onEdit, onDelete }) {
  const done = task.status === 'completed';

  return (
    <div className="group flex items-center gap-3 rounded-lg border border-neutral-200 bg-white px-3 py-2.5 dark:border-neutral-800 dark:bg-neutral-900">
      <button
        onClick={onToggle}
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
          done ? 'border-accent bg-accent text-accent-fg' : 'border-neutral-300 dark:border-neutral-600'
        }`}
        aria-label={done ? 'Segna come da fare' : 'Segna come completato'}
      >
        {done && <Check size={12} />}
      </button>

      <div className="min-w-0 flex-1">
        <p className={`truncate text-sm ${done ? 'text-neutral-400 line-through' : 'text-neutral-800 dark:text-neutral-100'}`}>
          {task.title}
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-1.5">
          {task.dueDate && (
            <span className="text-xs text-neutral-400">{format(new Date(task.dueDate), 'd MMM', { locale: it })}</span>
          )}
          {task.delegated ? (
            <Badge color="#16a34a">
              <UserCheck size={10} /> Delegato{task.delegableTo ? ` a ${task.delegableTo}` : ''}
            </Badge>
          ) : (
            task.delegableTo && (
              <Badge>
                <UserPlus size={10} /> Delegabile a {task.delegableTo}
              </Badge>
            )
          )}
        </div>
      </div>

      <div className="flex shrink-0 gap-1 opacity-0 transition-opacity group-hover:opacity-100">
        <button onClick={onEdit} className="rounded-md p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-800 dark:hover:text-neutral-200" aria-label="Modifica">
          <Pencil size={13} />
        </button>
        <button onClick={onDelete} className="rounded-md p-1.5 text-neutral-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950" aria-label="Elimina">
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  );
}
