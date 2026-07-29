import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { it } from 'date-fns/locale';
import { Modal } from '../../components/ui/Modal';
import { Field, Input, Textarea, Select } from '../../components/ui/Field';
import { Button } from '../../components/ui/Button';

/**
 * Form per aggiungere/modificare un post nel calendario. `date` è la data del
 * giorno cliccato (per un nuovo post); in modifica si usa `initial.date`.
 * Se `lockedClientId` è passato il cliente è fisso (calendario di un solo
 * cliente); altrimenti va scelto tra `clientOptions` (calendario aggregato).
 */
export function PostFormModal({ open, onClose, onSubmit, onDelete, initial, date, clientOptions, lockedClientId }) {
  const buildEmpty = () => ({ title: '', notes: '', clientId: lockedClientId ?? clientOptions?.[0]?.id ?? '' });
  const [form, setForm] = useState(buildEmpty);

  useEffect(() => {
    if (open) {
      setForm(initial ? { title: initial.title, notes: initial.notes, clientId: initial.clientId } : buildEmpty());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initial]);

  const displayDate = initial?.date ?? date;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onSubmit({ ...form, clientId: lockedClientId ?? form.clientId, date: displayDate });
    onClose();
  };

  const handleDelete = () => {
    if (window.confirm('Eliminare questo post?')) {
      onDelete(initial);
      onClose();
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={
        initial
          ? 'Modifica post'
          : `Nuovo post${displayDate ? ' — ' + format(new Date(displayDate), 'd MMMM yyyy', { locale: it }) : ''}`
      }
    >
      <form onSubmit={handleSubmit}>
        {clientOptions && !lockedClientId && (
          <Field label="Cliente">
            <Select value={form.clientId} onChange={(e) => setForm({ ...form, clientId: e.target.value })}>
              {clientOptions.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </Select>
          </Field>
        )}
        <Field label="Titolo post">
          <Input
            autoFocus
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Es. Reel dietro le quinte"
            required
          />
        </Field>
        <Field label="Note (opzionale)">
          <Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        </Field>
        <div className="mt-2 flex items-center justify-between gap-2">
          {initial && onDelete ? (
            <Button type="button" variant="danger" onClick={handleDelete}>
              Elimina
            </Button>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <Button type="button" variant="secondary" onClick={onClose}>
              Annulla
            </Button>
            <Button type="submit">{initial ? 'Salva' : 'Aggiungi'}</Button>
          </div>
        </div>
      </form>
    </Modal>
  );
}
