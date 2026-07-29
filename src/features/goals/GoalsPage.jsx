import { useState } from 'react';
import { Plus, Target } from 'lucide-react';
import { useGoals } from './useGoals';
import { useMilestones, computeProgress } from './useMilestones';
import { GoalCard } from './GoalCard';
import { GoalFormModal } from './GoalFormModal';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';

const STATUS_TABS = [
  { value: 'all', label: 'Tutti' },
  { value: 'in_progress', label: 'In corso' },
  { value: 'paused', label: 'In pausa' },
  { value: 'completed', label: 'Completati' },
];

export function GoalsPage() {
  const { goals, addGoal, updateGoal, deleteGoal } = useGoals();
  const { milestones: allMilestones, deleteMilestone } = useMilestones();

  const [statusFilter, setStatusFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const filteredGoals = goals.filter((g) => statusFilter === 'all' || g.status === statusFilter);

  const handleSubmit = (data) => {
    if (editing) updateGoal(editing.id, data);
    else addGoal(data);
  };

  const handleDelete = (goal) => {
    if (window.confirm(`Eliminare l'obiettivo "${goal.title}"? Verranno eliminate anche le sue milestone.`)) {
      allMilestones.filter((m) => m.goalId === goal.id).forEach((m) => deleteMilestone(m.id));
      deleteGoal(goal.id);
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Obiettivi</h1>
          <p className="text-sm text-neutral-400">I tuoi traguardi personali, scomposti in milestone.</p>
        </div>
        <Button
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
        >
          <Plus size={16} /> Nuovo
        </Button>
      </div>

      <div className="mb-4 flex gap-1 border-b border-neutral-200 dark:border-neutral-800">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setStatusFilter(tab.value)}
            className={`-mb-px border-b-2 px-3 py-1.5 text-sm font-medium transition-colors ${
              statusFilter === tab.value
                ? 'border-accent text-neutral-900 dark:text-neutral-100'
                : 'border-transparent text-neutral-400 hover:text-neutral-600'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filteredGoals.length === 0 ? (
        <EmptyState
          icon={Target}
          title="Nessun obiettivo qui"
          description="Crea un obiettivo e scomponilo in milestone per tenere traccia dei progressi."
          action={
            <Button className="mt-2" onClick={() => setModalOpen(true)}>
              <Plus size={16} /> Crea obiettivo
            </Button>
          }
        />
      ) : (
        <div className="flex flex-col gap-3">
          {filteredGoals.map((goal) => {
            const goalMilestones = allMilestones.filter((m) => m.goalId === goal.id);
            return (
              <GoalCard
                key={goal.id}
                goal={goal}
                progress={computeProgress(goalMilestones)}
                milestoneCount={goalMilestones.length}
                onEdit={() => {
                  setEditing(goal);
                  setModalOpen(true);
                }}
                onDelete={() => handleDelete(goal)}
              />
            );
          })}
        </div>
      )}

      <GoalFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} initial={editing} />
    </div>
  );
}
