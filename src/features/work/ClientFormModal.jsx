import { useEffect, useState } from 'react';
import { Modal } from '../../components/ui/Modal';
import { Field, Input } from '../../components/ui/Field';
import { ColorPicker } from '../../components/ui/ColorPicker';
import { Button } from '../../components/ui/Button';

const EMPTY = { name: '', color: '#2563eb', isOwnBrand: false };

export function ClientFormModal({ open, onClose, onSubmit, initial }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    if (open) setForm(initial ?? EMPTY);
  }, [open, initial]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    onSubmit(form);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={initial ? 'Modifica cliente' : 'Nuovo cliente'}>
      <form onSubmit={handleSubmit}>
        <Field label="Nome">
          <Input
            autoFocus
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Es. Nome cliente"
            required
          />
        </Field>
        <Field label="Colore tag">
          <ColorPicker value={form.color} onChange={(color) => setForm({ ...form, color })} />
        </Field>
        <label className="mt-1 flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-300">
          <input
            type="checkbox"
            checked={form.isOwnBrand}
            onChange={(e) => setForm({ ...form, isOwnBrand: e.target.checked })}
          />
          È un brand proprio (non un cliente esterno)
        </label>
        <div className="mt-5 flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Annulla
          </Button>
          <Button type="submit">{initial ? 'Salva' : 'Aggiungi cliente'}</Button>
        </div>
      </form>
    </Modal>
  );
}
