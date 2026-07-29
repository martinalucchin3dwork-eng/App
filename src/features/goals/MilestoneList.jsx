import { useState } from 'react';
import { Plus, X, Check } from 'lucide-react';
import { useMilestones, computeProgress } from './useMilestones';
import { ProgressBar } from '../../components/ui/ProgressBar';

export function MilestoneList({ goalId }) {
  const { milestones, addMilestone, toggleMilestone, deleteMilestone } = useMilestones(goalId);
  const [title, setTitle] = useState('');
  const progress = computeProgress(milestones);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addMilestone(title.trim());
    setTitle('');
  };

  return (
    <div className="border-t border-neutral-100 pt-3 dark:border-neutral-800">
      <div className="mb-2 flex items-center gap-2">
        <ProgressBar value={progress} className="flex-1" />
        <span className="w-9 shrink-0 text-right text-xs font-medium text-neutral-400">{progress}%</span>
      </div>

      <ul className="mb-2 flex flex-col gap-1">
        {milestones.map((m) => (
          <li key={m.id} className="group flex items-center gap-2 rounded-md px-1 py-1 hover:bg-neutral-50 dark:hover:bg-neutral-800/60">
            <button
              onClick={() => toggleMilestone(m.id)}
              className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded border transition-colors ${
                m.completed ? 'border-accent bg-accent text-accent-fg' : 'border-neutral-300 dark:border-neutral-600'
              }`}
              aria-label={m.completed ? 'Segna come da fare' : 'Segna come completata'}
            >
              {m.completed && <Check size={11} />}
            </button>
            <span
              className={`flex-1 text-left text-sm ${
                m.completed ? 'text-neutral-400 line-through' : 'text-neutral-700 dark:text-neutral-200'
              }`}
            >
              {m.title}
            </span>
            <button
              onClick={() => deleteMilestone(m.id)}
              className="shrink-0 rounded p-0.5 text-neutral-300 opacity-0 hover:text-red-500 group-hover:opacity-100"
              aria-label="Elimina milestone"
            >
              <X size={13} />
            </button>
          </li>
        ))}
      </ul>

      <form onSubmit={handleAdd} className="flex items-center gap-1.5">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Aggiungi milestone..."
          className="flex-1 rounded-md border border-neutral-200 bg-transparent px-2 py-1 text-xs outline-none placeholder:text-neutral-400 focus:border-accent dark:border-neutral-700"
        />
        <button
          type="submit"
          className="flex shrink-0 items-center justify-center rounded-md p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-800"
          aria-label="Aggiungi"
        >
          <Plus size={14} />
        </button>
      </form>
    </div>
  );
}
