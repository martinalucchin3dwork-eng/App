/**
 * dataStore.js
 *
 * Layer di persistenza generico. Oggi scrive su localStorage, ma l'interfaccia
 * (getAll/getById/upsert/remove/subscribe, tutte async) è pensata per essere
 * implementata domani da un backend reale (Supabase/Firebase) senza toccare
 * gli hook o i componenti che la usano: basterà sostituire il corpo di queste
 * funzioni con chiamate di rete/realtime.
 */

const PREFIX = 'prodapp:';

const listeners = new Map();

function notify(collection, items) {
  const subs = listeners.get(collection);
  if (subs) subs.forEach((callback) => callback(items));
}

function readRaw(collection) {
  try {
    const raw = localStorage.getItem(PREFIX + collection);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeRaw(collection, items) {
  localStorage.setItem(PREFIX + collection, JSON.stringify(items));
  notify(collection, items);
}

export const dataStore = {
  /** Ritorna tutti gli elementi di una collection. */
  async getAll(collection) {
    return readRaw(collection);
  },

  /** Ritorna un singolo elemento per id, o null se non esiste. */
  async getById(collection, id) {
    return readRaw(collection).find((item) => item.id === id) ?? null;
  },

  /** Sovrascrive l'intera collection (utile per riordini/bulk update). */
  async setAll(collection, items) {
    writeRaw(collection, items);
    return items;
  },

  /** Crea o aggiorna un elemento (match per id). */
  async upsert(collection, item) {
    const items = readRaw(collection);
    const index = items.findIndex((i) => i.id === item.id);
    if (index >= 0) {
      items[index] = item;
    } else {
      items.push(item);
    }
    writeRaw(collection, items);
    return item;
  },

  /** Rimuove un elemento per id. */
  async remove(collection, id) {
    const items = readRaw(collection).filter((i) => i.id !== id);
    writeRaw(collection, items);
    return id;
  },

  /**
   * Si iscrive ai cambiamenti di una collection (aggiornamenti locali,
   * multi-tab via evento "storage"). Ritorna la funzione di unsubscribe.
   */
  subscribe(collection, callback) {
    if (!listeners.has(collection)) {
      listeners.set(collection, new Set());
    }
    listeners.get(collection).add(callback);
    return () => listeners.get(collection)?.delete(callback);
  },

  /** Legge un valore singolo (non una lista), es. le impostazioni app. */
  async getValue(key, defaultValue = null) {
    try {
      const raw = localStorage.getItem(PREFIX + 'value:' + key);
      return raw ? JSON.parse(raw) : defaultValue;
    } catch {
      return defaultValue;
    }
  },

  /** Scrive un valore singolo. */
  async setValue(key, value) {
    localStorage.setItem(PREFIX + 'value:' + key, JSON.stringify(value));
    notify('value:' + key, value);
    return value;
  },

  /** Si iscrive ai cambiamenti di un valore singolo. */
  subscribeValue(key, callback) {
    return this.subscribe('value:' + key, callback);
  },
};

// Tiene sincronizzate più schede/finestre della stessa app.
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (!event.key || !event.key.startsWith(PREFIX)) return;
    const collection = event.key.slice(PREFIX.length);
    notify(collection, readRaw(collection));
  });
}
