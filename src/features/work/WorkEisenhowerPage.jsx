import { useMemo, useState } from 'react';
import { DndContext } from '@dnd-kit/core';
import { useClients } from './useClients';
import { useWorkTasks } from './useWorkTasks';
import { WorkQuadrantDropZone } from './WorkQuadrantDropZone';
import { ORGANIZZAZIONE_INTERNA } from './constants';

const QUADRANTS = [
  { id: 'do', title: 'Fai subito', hint: 'Urgente e importante', urgent: true, important: true },
  { id: 'schedule', title: 'Pianifica', hint: 'Importante, non urgente', urgent: false, important: true },
  { id: 'delegate', title: 'Delega', hint: 'Urgente, non importante', urgent: true, important: false },
  { id: 'eliminate', title: 'Elimina', hint: 'Né urgente né importante', urgent: false, important: false },
];

export function WorkEisenhowerPage() {
  const { clients } = useClients();
  const { workTasks, updateWorkTask } = useWorkTasks();
  const [clientFilter, setClientFilter] = useState('all');
  const [onlyDelegable, setOnlyDelegable] = useState(false);

  const filterableEntities = useMemo(() => [...clients, ORGANIZZAZIONE_INTERNA], [clients]);
  const clientById = useMemo(() => Object.fromEntries(filterableEntities.map((c) => [c.id, c])), [filterableEntities]);

  const openTasks = workTasks.filter((t) => {
    if (t.status === 'completed') return false;
    if (clientFilter !== 'all' && t.clientId !== clientFilter) return false;
    if (onlyDelegable && !t.delegableTo) return false;
    return true;
  });

  const tasksByQuadrant = useMemo(() => {
    const map = { do: [], schedule: [], delegate: [], eliminate: [] };
    for (const task of openTasks) {
      const quadrant = QUADRANTS.find((q) => q.urgent === !!task.urgent && q.important === !!task.important);
      map[quadrant.id].push(task);
    }
    return map;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openTasks]);

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;
    const quadrant = QUADRANTS.find((q) => q.id === over.id);
    if (!quadrant) return;
    updateWorkTask(active.id, { urgent: quadrant.urgent, important: quadrant.important });
  };

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Matrice di Eisenhower — Lavoro</h1>
        <p className="text-sm text-neutral-400">Tutti i task attivi dell'area Lavoro, da ogni cliente e area.</p>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <button
          onClick={() => setClientFilter('all')}
          className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
            clientFilter === 'all'
              ? 'border-accent bg-accent text-accent-fg'
              : 'border-neutral-200 text-neutral-500 hover:border-neutral-300 dark:border-neutral-700 dark:text-neutral-400'
          }`}
        >
          Tutti
        </button>
        {filterableEntities.map((entity) => (
          <button
            key={entity.id}
            onClick={() => setClientFilter(entity.id)}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              clientFilter === entity.id ? 'text-white' : 'border-neutral-200 text-neutral-500 hover:border-neutral-300 dark:border-neutral-700 dark:text-neutral-400'
            }`}
            style={clientFilter === entity.id ? { backgroundColor: entity.color, borderColor: entity.color } : undefined}
          >
            {entity.name}
          </button>
        ))}
        <label className="ml-1 flex items-center gap-1.5 text-xs text-neutral-500">
          <input type="checkbox" checked={onlyDelegable} onChange={(e) => setOnlyDelegable(e.target.checked)} />
          Solo delegabili
        </label>
      </div>

      <DndContext onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {QUADRANTS.map((q) => (
            <WorkQuadrantDropZone
              key={q.id}
              id={q.id}
              title={q.title}
              hint={q.hint}
              tasks={tasksByQuadrant[q.id]}
              clientById={clientById}
            />
          ))}
        </div>
      </DndContext>
    </div>
  );
}
