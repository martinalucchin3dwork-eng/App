import { useState } from 'react';
import { CompanionChat } from './CompanionChat';
import { JournalPage } from '../journal/JournalPage';

const TABS = [
  { value: 'companion', label: 'Companion' },
  { value: 'journal', label: 'Journal' },
];

export function MenteAnimaPage() {
  const [tab, setTab] = useState('companion');

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Mente e Anima</h1>
        <p className="text-sm text-neutral-400">Un momento per te: parla con il tuo companion o scrivi una riflessione.</p>
      </div>

      <div className="mb-5 flex gap-1 border-b border-neutral-200 dark:border-neutral-800">
        {TABS.map((t) => (
          <button
            key={t.value}
            onClick={() => setTab(t.value)}
            className={`-mb-px border-b-2 px-3 py-1.5 text-sm font-medium transition-colors ${
              tab === t.value
                ? 'border-accent text-neutral-900 dark:text-neutral-100'
                : 'border-transparent text-neutral-400 hover:text-neutral-600'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'companion' ? <CompanionChat /> : <JournalPage />}
    </div>
  );
}
