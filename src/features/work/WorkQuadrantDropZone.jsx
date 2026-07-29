import { useDroppable } from '@dnd-kit/core';
import { WorkDraggableTaskChip } from './WorkDraggableTaskChip';

export function WorkQuadrantDropZone({ id, title, hint, tasks, clientById }) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className={`flex min-h-48 flex-col gap-2 rounded-xl border p-3 transition-colors ${
        isOver ? 'border-accent bg-accent/5' : 'border-neutral-200 dark:border-neutral-800'
      }`}
    >
      <div className="mb-1">
        <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">{title}</p>
        <p className="text-xs text-neutral-400">{hint}</p>
      </div>
      {tasks.map((task) => (
        <WorkDraggableTaskChip key={task.id} task={task} client={clientById[task.clientId]} />
      ))}
    </div>
  );
}
