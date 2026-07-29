import { Link } from 'react-router-dom';
import { Trash2, Sparkles } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { ProgressBar } from '../../components/ui/ProgressBar';

export function ClientCard({ client, tasksThisMonth, onDelete }) {
  const completed = tasksThisMonth.filter((t) => t.status === 'completed').length;
  const total = tasksThisMonth.length;
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-2">
        <Link to={`/lavoro/clienti/${client.id}`} className="min-w-0 flex-1">
          <div className="mb-1.5 flex items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: client.color }} />
            <p className="truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">{client.name}</p>
          </div>
          {client.isOwnBrand && (
            <Badge color={client.color} className="mb-2">
              <Sparkles size={10} /> Brand proprio
            </Badge>
          )}
          <p className="mb-1 text-xs text-neutral-400">
            {total === 0 ? 'Nessun task questo mese' : `${completed}/${total} task completati questo mese`}
          </p>
          {total > 0 && <ProgressBar value={progress} />}
        </Link>
        <button
          onClick={onDelete}
          className="shrink-0 rounded-md p-1.5 text-neutral-300 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950"
          aria-label="Rimuovi cliente"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </Card>
  );
}
