import { useState } from 'react';
import { useSettings } from '../../context/SettingsContext';
import { Card } from '../../components/ui/Card';
import { Field, Input } from '../../components/ui/Field';
import { ColorPicker } from '../../components/ui/ColorPicker';
import { isNotificationSupported, requestNotificationPermission } from '../../lib/notifications';

export function SettingsPage() {
  const { settings, updateSettings } = useSettings();
  const [permissionError, setPermissionError] = useState('');

  const handleNotificationsToggle = async (checked) => {
    setPermissionError('');
    if (checked) {
      if (!isNotificationSupported()) {
        setPermissionError('Le notifiche non sono supportate su questo browser/dispositivo.');
        return;
      }
      const result = await requestNotificationPermission();
      if (result !== 'granted') {
        setPermissionError('Permesso notifiche negato. Abilitalo dalle impostazioni del browser.');
        return;
      }
    }
    updateSettings({ notificationsEnabled: checked });
  };

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="mb-5 text-lg font-semibold text-neutral-900 dark:text-neutral-100">Impostazioni</h1>

      <Card className="mb-4 p-4">
        <h2 className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Aspetto</h2>
        <Field label="Colore accento">
          <ColorPicker value={settings.accentColor} onChange={(accentColor) => updateSettings({ accentColor })} />
        </Field>
      </Card>

      <Card className="mb-4 p-4">
        <h2 className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Pomodoro</h2>
        <div className="grid grid-cols-3 gap-3">
          <Field label="Lavoro (min)">
            <Input
              type="number"
              min={1}
              value={settings.pomodoro.work}
              onChange={(e) => updateSettings({ pomodoro: { ...settings.pomodoro, work: Number(e.target.value) } })}
            />
          </Field>
          <Field label="Pausa breve (min)">
            <Input
              type="number"
              min={1}
              value={settings.pomodoro.shortBreak}
              onChange={(e) =>
                updateSettings({ pomodoro: { ...settings.pomodoro, shortBreak: Number(e.target.value) } })
              }
            />
          </Field>
          <Field label="Pausa lunga (min)">
            <Input
              type="number"
              min={1}
              value={settings.pomodoro.longBreak}
              onChange={(e) =>
                updateSettings({ pomodoro: { ...settings.pomodoro, longBreak: Number(e.target.value) } })
              }
            />
          </Field>
        </div>
      </Card>

      <Card className="p-4">
        <h2 className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Notifiche</h2>
        <label className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-300">
          <input
            type="checkbox"
            checked={settings.notificationsEnabled}
            onChange={(e) => handleNotificationsToggle(e.target.checked)}
          />
          Promemoria per task e abitudini
        </label>
        <p className="mt-1 text-xs text-neutral-400">
          Funzionano mentre l'app è aperta (in tab o installata). Imposta l'orario nel singolo task o abitudine.
        </p>
        {permissionError && <p className="mt-1 text-xs text-red-500">{permissionError}</p>}
      </Card>
    </div>
  );
}
