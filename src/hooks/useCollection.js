import { useCallback, useEffect, useState } from 'react';
import { dataStore } from '../lib/dataStore';

/**
 * Hook generico che tiene una collection sincronizzata con lo stato React.
 * Qualsiasi feature (clienti, obiettivi, task, ...) si appoggia a questo
 * invece di parlare direttamente con dataStore: se domani dataStore diventa
 * un client Supabase, questo hook non cambia.
 */
export function useCollection(collection) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    dataStore.getAll(collection).then((data) => {
      if (active) {
        setItems(data);
        setLoading(false);
      }
    });
    const unsubscribe = dataStore.subscribe(collection, (data) => setItems(data));
    return () => {
      active = false;
      unsubscribe();
    };
  }, [collection]);

  const upsert = useCallback((item) => dataStore.upsert(collection, item), [collection]);
  const remove = useCallback((itemId) => dataStore.remove(collection, itemId), [collection]);
  const setAll = useCallback((newItems) => dataStore.setAll(collection, newItems), [collection]);

  return { items, loading, upsert, remove, setAll };
}
