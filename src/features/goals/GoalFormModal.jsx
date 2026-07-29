import { useEffect, useState } from 'react';
import { Modal } from '../../components/ui/Modal';
import { Field, Input, Textarea, Select } from '../../components/ui/Field';
import { Button } from '../../components/ui/Button';

const EMPTY = { title: '', description: '', dueDate: '', status: 'in_progress' };

export function GoalFormModal({ open, onClose, onSubmit, initial }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    if (open) {
      setForm(initial ? { ...EMPTY, ...initial, dueDate: initial.dueDate ?? '' } : EMPTY);
    }
  }, [open, initial]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onSubmit({
      ...form,
      dueDate: form.dueDate || null,
    });
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={initial ? 'Modifica obiettivo' : 'Nuovo obiettivo'}>
      <form onSubmit={handleSubmit}>
        <Field label="Titolo">
          <Input
            autoFocus
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Es. Imparare il francese"
            required
          />
        </Field>
        <Field label="Descrizione">
          <Textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Dettagli, motivazione, note..."
          />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Scadenza (opzionale)">
            <Input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
          </Field>
          <Field label="Stato">
            <Select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              <option value="in_progress">In corso</option>
              <option value="paused">In pausa</option>
              <option value="completed">Completato</option>
            </Select>
          </Field>
        </div>
        <div className="mt-2 flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Annulla
          </Button>
          <Button type="submit">{initial ? 'Salva' : 'Crea obiettivo'}</Button>
        </div>
      </form>
    </Modal>
  );
}
