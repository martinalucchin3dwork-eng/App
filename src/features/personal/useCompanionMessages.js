import { useCollection } from '../../hooks/useCollection';
import { COLLECTIONS } from '../../lib/collections';
import { createCompanionMessage } from '../../lib/models';

export function useCompanionMessages() {
  const { items, loading, upsert, remove } = useCollection(COLLECTIONS.COMPANION_MESSAGES);

  const sendMessage = (text) => upsert(createCompanionMessage({ role: 'user', text }));
  const addCompanionReply = (text) => upsert(createCompanionMessage({ role: 'companion', text }));
  const clearHistory = () => items.forEach((m) => remove(m.id));

  return { messages: items, loading, sendMessage, addCompanionReply, clearHistory };
}
