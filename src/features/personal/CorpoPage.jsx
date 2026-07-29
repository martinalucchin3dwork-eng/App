import { useMemo, useState } from 'react';
import { format, startOfWeek, isWithinInterval, endOfWeek } from 'date-fns';
import { it } from 'date-fns/locale';
import { Plus, Pencil, Trash2, Dumbbell } from 'lucide-react';
import { useWorkouts } from './useWorkouts';
import { WorkoutFormModal } from './WorkoutFormModal';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { StatTile } from '../../components/ui/StatTile';
import { EmptyState } from '../../components/ui/EmptyState';

export function CorpoPage() {
  const { workouts, addWorkout, updateWorkout, deleteWorkout } = useWorkouts();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const weekInterval = useMemo(
    () => ({ start: startOfWeek(new Date(), { weekStartsOn: 1 }), end: endOfWeek(new Date(), { weekStartsOn: 1 }) }),
    [],
  );

  const thisWeekCount = workouts.filter((w) => isWithinInterval(new Date(w.date), weekInterval)).length;

  const sorted = [...workouts].sort((a, b) => b.date.localeCompare(a.date));

  const handleSubmit = (data) => {
    if (editing) updateWorkout(editing.id, data);
    else addWorkout(data);
  };

  const handleDelete = (workout) => {
    if (window.confirm(`Eliminare l'allenamento "${workout.type}" del ${format(new Date(workout.date), 'd MMM yyyy', { locale: it })}?`)) {
      deleteWorkout(workout.id);
    }
  };

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Corpo</h1>
          <p className="text-sm text-neutral-400">Allenamenti e palestra.</p>
        </div>
        <Button
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
        >
          <Plus size={16} /> Nuovo allenamento
        </Button>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <StatTile icon={Dumbbell} label="Questa settimana" value={thisWeekCount} sublabel={thisWeekCount === 1 ? 'allenamento' : 'allenamenti'} />
        <StatTile icon={Dumbbell} label="Totale" value={workouts.length} sublabel="allenamenti registrati" />
      </div>

      {sorted.length === 0 ? (
        <EmptyState
          icon={Dumbbell}
          title="Nessun allenamento registrato"
          description="Aggiungi il tuo primo allenamento per iniziare a tenerne traccia."
          action={
            <Button className="mt-2" onClick={() => setModalOpen(true)}>
              <Plus size={16} /> Aggiungi allenamento
            </Button>
          }
        />
      ) : (
        <div className="flex flex-col gap-2">
          {sorted.map((workout) => (
            <Card key={workout.id} className="flex items-start justify-between gap-3 p-3">
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center gap-1.5">
                  <Badge>{workout.type}</Badge>
                  <span className="text-xs text-neutral-400">{format(new Date(workout.date), 'EEEE d MMM', { locale: it })}</span>
                  {workout.durationMinutes && <span className="text-xs text-neutral-400">— {workout.durationMinutes} min</span>}
                </div>
                {workout.notes && <p className="text-sm text-neutral-600 dark:text-neutral-300">{workout.notes}</p>}
              </div>
              <div className="flex shrink-0 gap-1">
                <button
                  onClick={() => {
                    setEditing(workout);
                    setModalOpen(true);
                  }}
                  className="rounded-md p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-800 dark:hover:text-neutral-200"
                  aria-label="Modifica"
                >
                  <Pencil size={14} />
                </button>
                <button
                  onClick={() => handleDelete(workout)}
                  className="rounded-md p-1.5 text-neutral-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950"
                  aria-label="Elimina"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <WorkoutFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} initial={editing} />
    </div>
  );
}
