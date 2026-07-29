import { useState } from 'react';
import { ChevronDown, Pencil, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { it } from 'date-fns/locale';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';

export function JournalEntryCard({ entry, onEdit, onDelete }) {
  const [expanded, setExpanded] = useState(false);
  const firstAnswer = entry.promptResponses.find((p) => p.response.trim())?.response ?? entry.freeText;

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <button className="min-w-0 flex-1 text-left" onClick={() => setExpanded((v) => !v)}>
          <div className="mb-1 flex items-center gap-1.5">
            <Badge>{entry.type === 'weekly' ? 'Settimanale' : 'Giornaliera'}</Badge>
            <span className="text-xs text-neutral-400">{format(new Date(entry.date), 'EEEE d MMMM yyyy', { locale: it })}</span>
          </div>
          {!expanded && firstAnswer && <p className="line-clamp-2 text-sm text-neutral-600 dark:text-neutral-300">{firstAnswer}</p>}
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
        <div className="mt-3 flex flex-col gap-3 border-t border-neutral-100 pt-3 dark:border-neutral-800">
          {entry.promptResponses
            .filter((p) => p.response.trim())
            .map((p) => (
              <div key={p.prompt}>
                <p className="mb-0.5 text-xs font-medium text-neutral-400">{p.prompt}</p>
                <p className="whitespace-pre-wrap text-sm text-neutral-700 dark:text-neutral-200">{p.response}</p>
              </div>
            ))}
          {entry.freeText && (
            <div>
              <p className="mb-0.5 text-xs font-medium text-neutral-400">Note libere</p>
              <p className="whitespace-pre-wrap text-sm text-neutral-700 dark:text-neutral-200">{entry.freeText}</p>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}
