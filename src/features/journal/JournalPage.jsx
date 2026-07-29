import { useState } from 'react';
import { Plus, NotebookPen } from 'lucide-react';
import { useJournalEntries } from './useJournalEntries';
import { JournalEntryCard } from './JournalEntryCard';
import { JournalEntryFormModal } from './JournalEntryFormModal';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';

const TYPE_TABS = [
  { value: 'all', label: 'Tutte' },
  { value: 'daily', label: 'Giornaliere' },
  { value: 'weekly', label: 'Settimanali' },
];

export function JournalPage() {
  const { entries, addEntry, updateEntry, deleteEntry } = useJournalEntries();
  const [typeFilter, setTypeFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const filteredEntries = entries
    .filter((e) => typeFilter === 'all' || e.type === typeFilter)
    .sort((a, b) => b.date.localeCompare(a.date));

  const handleSubmit = (data) => {
    if (editing) updateEntry(editing.id, data);
    else addEntry(data);
  };

  const handleDelete = (entry) => {
    if (window.confirm('Eliminare questa riflessione?')) deleteEntry(entry.id);
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Journal</h1>
          <p className="text-sm text-neutral-400">Un momento per riflettere, ogni giorno o ogni settimana.</p>
        </div>
        <Button
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
        >
          <Plus size={16} /> Nuova
        </Button>
      </div>

      <div className="mb-4 flex gap-1 border-b border-neutral-200 dark:border-neutral-800">
        {TYPE_TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setTypeFilter(tab.value)}
            className={`-mb-px border-b-2 px-3 py-1.5 text-sm font-medium transition-colors ${
              typeFilter === tab.value
                ? 'border-accent text-neutral-900 dark:text-neutral-100'
                : 'border-transparent text-neutral-400 hover:text-neutral-600'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filteredEntries.length === 0 ? (
        <EmptyState
          icon={NotebookPen}
          title="Nessuna riflessione qui"
          description="Scrivi la tua prima riflessione, guidata da qualche domanda semplice."
          action={
            <Button className="mt-2" onClick={() => setModalOpen(true)}>
              <Plus size={16} /> Scrivi
            </Button>
          }
        />
      ) : (
        <div className="flex flex-col gap-3">
          {filteredEntries.map((entry) => (
            <JournalEntryCard
              key={entry.id}
              entry={entry}
              onEdit={() => {
                setEditing(entry);
                setModalOpen(true);
              }}
              onDelete={() => handleDelete(entry)}
            />
          ))}
        </div>
      )}

      <JournalEntryFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} initial={editing} />
    </div>
  );
}
