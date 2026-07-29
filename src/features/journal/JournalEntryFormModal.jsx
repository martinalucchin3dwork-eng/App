import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { Modal } from '../../components/ui/Modal';
import { Field, Input, Textarea, Select } from '../../components/ui/Field';
import { Button } from '../../components/ui/Button';
import { promptsForType } from './prompts';

function buildEmpty(type = 'daily') {
  return {
    date: format(new Date(), 'yyyy-MM-dd'),
    type,
    promptResponses: promptsForType(type).map((prompt) => ({ prompt, response: '' })),
    freeText: '',
  };
}

export function JournalEntryFormModal({ open, onClose, onSubmit, initial }) {
  const [form, setForm] = useState(buildEmpty());

  useEffect(() => {
    if (open) setForm(initial ?? buildEmpty());
  }, [open, initial]);

  const handleTypeChange = (type) => {
    setForm((f) => ({ ...f, type, promptResponses: promptsForType(type).map((prompt) => ({ prompt, response: '' })) }));
  };

  const handlePromptChange = (index, response) => {
    setForm((f) => {
      const promptResponses = [...f.promptResponses];
      promptResponses[index] = { ...promptResponses[index], response };
      return { ...f, promptResponses };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={initial ? 'Modifica riflessione' : 'Nuova riflessione'}>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Data">
            <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          </Field>
          <Field label="Tipo">
            <Select value={form.type} onChange={(e) => handleTypeChange(e.target.value)}>
              <option value="daily">Giornaliera</option>
              <option value="weekly">Settimanale</option>
            </Select>
          </Field>
        </div>

        {form.promptResponses.map((pr, index) => (
          <Field key={pr.prompt} label={pr.prompt}>
            <Textarea value={pr.response} onChange={(e) => handlePromptChange(index, e.target.value)} />
          </Field>
        ))}

        <Field label="Note libere (opzionale)">
          <Textarea value={form.freeText} onChange={(e) => setForm({ ...form, freeText: e.target.value })} />
        </Field>

        <div className="mt-2 flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Annulla
          </Button>
          <Button type="submit">{initial ? 'Salva' : 'Salva riflessione'}</Button>
        </div>
      </form>
    </Modal>
  );
}
