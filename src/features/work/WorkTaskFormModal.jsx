import { useEffect, useState } from 'react';
import { Modal } from '../../components/ui/Modal';
import { Field, Input, Select } from '../../components/ui/Field';
import { Button } from '../../components/ui/Button';

const EMPTY = { title: '', dueDate: '', clientId: '', delegableTo: '', delegated: false };

/**
 * Form per i task dell'Area Lavoro (task una tantum, non generati da checklist).
 * Se lockedClientId è passato, il cliente/area è fisso e non selezionabile.
 */
export function WorkTaskFormModal({ open, onClose, onSubmit, initial, clientOptions, lockedClientId }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    if (open) {
      setForm(
        initial
          ? { ...EMPTY, ...initial, dueDate: initial.dueDate ?? '', delegableTo: initial.delegableTo ?? '' }
          : { ...EMPTY, clientId: lockedClientId ?? '' },
      );
    }
  }, [open, initial, lockedClientId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onSubmit({
      ...form,
      dueDate: form.dueDate || null,
      clientId: lockedClientId ?? form.clientId,
    });
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={initial ? 'Modifica task' : 'Nuovo task'}>
      <form onSubmit={handleSubmit}>
        <Field label="Titolo">
          <Input
            autoFocus
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Es. Preparare proposta commerciale"
            required
          />
        </Field>
        {!lockedClientId && (
          <Field label="Cliente/area">
            <Select value={form.clientId} onChange={(e) => setForm({ ...form, clientId: e.target.value })} required>
              <option value="">Seleziona...</option>
              {clientOptions.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </Select>
          </Field>
        )}
        <Field label="Scadenza (opzionale)">
          <Input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Delegabile a (opzionale)">
            <Input
              value={form.delegableTo}
              onChange={(e) => setForm({ ...form, delegableTo: e.target.value })}
              placeholder="Es. Fabio, Martina..."
            />
          </Field>
          <Field label=" ">
            <label className="mt-2 flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-300">
              <input
                type="checkbox"
                checked={form.delegated}
                onChange={(e) => setForm({ ...form, delegated: e.target.checked })}
              />
              Già delegato
            </label>
          </Field>
        </div>
        <div className="mt-2 flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Annulla
          </Button>
          <Button type="submit">{initial ? 'Salva' : 'Crea task'}</Button>
        </div>
      </form>
    </Modal>
  );
}
