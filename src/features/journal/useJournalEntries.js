import { useCollection } from '../../hooks/useCollection';
import { COLLECTIONS } from '../../lib/collections';
import { createJournalEntry } from '../../lib/models';

export function useJournalEntries() {
  const { items, loading, upsert, remove } = useCollection(COLLECTIONS.JOURNAL_ENTRIES);

  const addEntry = (data) => upsert(createJournalEntry(data));

  const updateEntry = (id, patch) => {
    const existing = items.find((e) => e.id === id);
    if (!existing) return;
    upsert({ ...existing, ...patch });
  };

  const deleteEntry = (id) => remove(id);

  return { entries: items, loading, addEntry, updateEntry, deleteEntry };
}
