import { createContext, useContext, useEffect } from 'react';
import { useSettingValue } from '../hooks/useSettingValue';

export const DEFAULT_SETTINGS = {
  accentColor: '#171717',
  pomodoro: { work: 25, shortBreak: 5, longBreak: 15, sessionsBeforeLongBreak: 4 },
  notificationsEnabled: false,
};

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useSettingValue('appSettings', DEFAULT_SETTINGS);

  useEffect(() => {
    document.documentElement.style.setProperty('--color-accent', settings.accentColor);
  }, [settings.accentColor]);

  const updateSettings = (patch) => setSettings({ ...settings, ...patch });

  return (
    <SettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider');
  return ctx;
}
