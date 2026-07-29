import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, UserCheck } from 'lucide-react';

export function WorkDraggableTaskChip({ task, client }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: task.id });

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.4 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="flex touch-none items-start gap-1.5 rounded-lg border border-neutral-200 bg-white px-2.5 py-2 text-sm shadow-sm dark:border-neutral-700 dark:bg-neutral-900"
    >
      <GripVertical size={13} className="mt-0.5 shrink-0 text-neutral-300" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-neutral-700 dark:text-neutral-200">{task.title}</p>
        <div className="mt-1 flex items-center gap-1.5">
          {client && (
            <span
              className="inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-medium"
              style={{ backgroundColor: `${client.color}1a`, color: client.color }}
            >
              {client.name}
            </span>
          )}
          {task.delegated && <UserCheck size={11} className="shrink-0 text-green-600" />}
        </div>
      </div>
    </div>
  );
}
