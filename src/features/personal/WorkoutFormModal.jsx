import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { Modal } from '../../components/ui/Modal';
import { Field, Input, Textarea } from '../../components/ui/Field';
import { Button } from '../../components/ui/Button';

const TYPE_SUGGESTIONS = ['Palestra', 'Corsa', 'Yoga', 'Nuoto', 'Ciclismo', 'Camminata'];

const EMPTY = { date: format(new Date(), 'yyyy-MM-dd'), type: '', durationMinutes: '', notes: '' };

export function WorkoutFormModal({ open, onClose, onSubmit, initial }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    if (open) {
      setForm(
        initial
          ? { ...EMPTY, ...initial, durationMinutes: initial.durationMinutes ?? '' }
          : EMPTY,
      );
    }
  }, [open, initial]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.type.trim()) return;
    onSubmit({
      ...form,
      durationMinutes: form.durationMinutes ? Number(form.durationMinutes) : null,
    });
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={initial ? 'Modifica allenamento' : 'Nuovo allenamento'}>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Data">
            <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          </Field>
          <Field label="Durata in minuti (opzionale)">
            <Input
              type="number"
              min={1}
              value={form.durationMinutes}
              onChange={(e) => setForm({ ...form, durationMinutes: e.target.value })}
            />
          </Field>
        </div>
        <Field label="Tipo">
          <Input
            autoFocus
            list="workout-type-suggestions"
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            placeholder="Es. Palestra, Corsa..."
            required
          />
          <datalist id="workout-type-suggestions">
            {TYPE_SUGGESTIONS.map((t) => (
              <option key={t} value={t} />
            ))}
          </datalist>
        </Field>
        <Field label="Note (opzionale)">
          <Textarea
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder="Serie, ripetizioni, sensazioni..."
          />
        </Field>
        <div className="mt-2 flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Annulla
          </Button>
          <Button type="submit">{initial ? 'Salva' : 'Aggiungi'}</Button>
        </div>
      </form>
    </Modal>
  );
}
