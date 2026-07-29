import { useCallback, useEffect, useState } from 'react';
import { dataStore } from '../lib/dataStore';

/** Hook per un valore singolo persistito (es. impostazioni app), non una lista. */
export function useSettingValue(key, defaultValue) {
  const [value, setValue] = useState(defaultValue);

  useEffect(() => {
    let active = true;
    dataStore.getValue(key, defaultValue).then((v) => {
      if (active) setValue(v);
    });
    const unsubscribe = dataStore.subscribeValue(key, setValue);
    return () => {
      active = false;
      unsubscribe();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const set = useCallback((v) => dataStore.setValue(key, v), [key]);

  return [value, set];
}
