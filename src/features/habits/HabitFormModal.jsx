import { useEffect, useState } from 'react';
import { Modal } from '../../components/ui/Modal';
import { Field, Input, Select } from '../../components/ui/Field';
import { Button } from '../../components/ui/Button';

const DAY_LABELS = ['D', 'L', 'M', 'M', 'G', 'V', 'S'];
const AREA_SUGGESTIONS = ['Produttività', 'Studio', 'Allenamento', 'Salute', 'Relazioni'];

const EMPTY = {
  title: '',
  area: '',
  frequency: 'daily',
  daysOfWeek: [0, 1, 2, 3, 4, 5, 6],
  reminderTime: '',
};

export function HabitFormModal({ open, onClose, onSubmit, initial }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    if (open) {
      setForm(initial ? { ...EMPTY, ...initial, reminderTime: initial.reminderTime ?? '' } : EMPTY);
    }
  }, [open, initial]);

  const toggleDay = (day) => {
    setForm((f) => ({
      ...f,
      daysOfWeek: f.daysOfWeek.includes(day) ? f.daysOfWeek.filter((d) => d !== day) : [...f.daysOfWeek, day].sort(),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onSubmit({
      ...form,
      reminderTime: form.reminderTime || null,
      daysOfWeek: form.frequency === 'daily' ? [0, 1, 2, 3, 4, 5, 6] : form.daysOfWeek,
    });
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={initial ? 'Modifica abitudine' : 'Nuova abitudine'}>
      <form onSubmit={handleSubmit}>
        <Field label="Titolo">
          <Input
            autoFocus
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Es. Bere 2L d'acqua"
            required
          />
        </Field>
        <Field label="Area (opzionale, per il grafico in dashboard)">
          <Input
            list="habit-area-suggestions"
            value={form.area}
            onChange={(e) => setForm({ ...form, area: e.target.value })}
            placeholder="Es. Produttività, Studio, Allenamento..."
          />
          <datalist id="habit-area-suggestions">
            {AREA_SUGGESTIONS.map((a) => (
              <option key={a} value={a} />
            ))}
          </datalist>
        </Field>
        <Field label="Frequenza">
          <Select value={form.frequency} onChange={(e) => setForm({ ...form, frequency: e.target.value })}>
            <option value="daily">Ogni giorno</option>
            <option value="weekly">Giorni specifici della settimana</option>
          </Select>
        </Field>
        {form.frequency === 'weekly' && (
          <Field label="Giorni">
            <div className="flex gap-1.5">
              {DAY_LABELS.map((label, day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleDay(day)}
                  className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs font-medium transition-colors ${
                    form.daysOfWeek.includes(day)
                      ? 'border-accent bg-accent text-accent-fg'
                      : 'border-neutral-200 text-neutral-500 dark:border-neutral-700'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </Field>
        )}
        <Field label="Promemoria orario (opzionale)">
          <Input
            type="time"
            value={form.reminderTime}
            onChange={(e) => setForm({ ...form, reminderTime: e.target.value })}
          />
        </Field>
        <div className="mt-2 flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Annulla
          </Button>
          <Button type="submit">{initial ? 'Salva' : 'Crea abitudine'}</Button>
        </div>
      </form>
    </Modal>
  );
}
