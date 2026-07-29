import { useEffect } from 'react';
import { useCollection } from '../../hooks/useCollection';
import { COLLECTIONS } from '../../lib/collections';
import { createClient, createChecklistItem } from '../../lib/models';

const DEFAULT_CLIENTS = [
  createClient({ id: 'ca-group', name: 'CA Group', color: '#2563eb' }),
  createClient({ id: 'aloha-poke', name: 'Aloha Poké', color: '#16a34a' }),
  createClient({ id: 'stanza-artigiana', name: 'Stanza Artigiana', color: '#d97706' }),
  createClient({ id: 'eolo-village', name: 'Eolo Village', color: '#0891b2' }),
  createClient({
    id: 'crimini-social',
    name: 'Comunicazione Social Crimini',
    color: '#7c3aed',
    isOwnBrand: true,
  }),
];

export function useClients() {
  const { items, loading, upsert, remove } = useCollection(COLLECTIONS.CLIENTS);

  useEffect(() => {
    if (loading || items.length > 0) return;
    DEFAULT_CLIENTS.forEach((client) => upsert(client));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, items.length]);

  const addClient = (data) => upsert(createClient(data));

  const updateClient = (id, patch) => {
    const existing = items.find((c) => c.id === id);
    if (!existing) return;
    upsert({ ...existing, ...patch });
  };

  const deleteClient = (id) => remove(id);

  const addChecklistItem = (clientId, title) => {
    const client = items.find((c) => c.id === clientId);
    if (!client) return;
    updateClient(clientId, { checklistItems: [...client.checklistItems, createChecklistItem({ title })] });
  };

  const removeChecklistItem = (clientId, itemId) => {
    const client = items.find((c) => c.id === clientId);
    if (!client) return;
    updateClient(clientId, { checklistItems: client.checklistItems.filter((i) => i.id !== itemId) });
  };

  return {
    clients: items,
    loading,
    addClient,
    updateClient,
    deleteClient,
    addChecklistItem,
    removeChecklistItem,
  };
}
