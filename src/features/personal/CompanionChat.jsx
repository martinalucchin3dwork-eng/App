import { useEffect, useRef, useState } from 'react';
import { format } from 'date-fns';
import { Send, RotateCcw, HeartHandshake } from 'lucide-react';
import { useCompanionMessages } from './useCompanionMessages';
import { generateCompanionReply } from './companionResponses';
import { Button } from '../../components/ui/Button';

const REPLY_DELAY_MS = 700;

export function CompanionChat() {
  const { messages, sendMessage, addCompanionReply, clearHistory } = useCompanionMessages();
  const [draft, setDraft] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef(null);

  const sorted = [...messages].sort((a, b) => a.createdAt.localeCompare(b.createdAt));

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [sorted.length, isThinking]);

  const handleSend = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    sendMessage(text);
    setDraft('');
    setIsThinking(true);
    setTimeout(() => {
      addCompanionReply(generateCompanionReply(text));
      setIsThinking(false);
    }, REPLY_DELAY_MS);
  };

  const handleReset = () => {
    if (window.confirm('Cancellare la conversazione? Non potrà essere recuperata.')) clearHistory();
  };

  return (
    <div className="flex h-[60vh] flex-col rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
      <div className="flex items-center justify-between border-b border-neutral-100 px-4 py-2.5 dark:border-neutral-800">
        <div className="flex items-center gap-1.5 text-sm font-medium text-neutral-700 dark:text-neutral-200">
          <HeartHandshake size={15} className="text-accent" />
          Il tuo companion
        </div>
        {sorted.length > 0 && (
          <button
            onClick={handleReset}
            className="rounded-md p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-800 dark:hover:text-neutral-200"
            aria-label="Ricomincia conversazione"
          >
            <RotateCcw size={14} />
          </button>
        )}
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3">
        {sorted.length === 0 && (
          <p className="mt-6 text-center text-sm text-neutral-400">
            Scrivi qui come ti senti o cosa hai in mente. Sono qui per ascoltarti, sempre.
          </p>
        )}
        <div className="flex flex-col gap-2.5">
          {sorted.map((m) => (
            <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm ${
                  m.role === 'user'
                    ? 'bg-accent text-accent-fg'
                    : 'bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200'
                }`}
              >
                <p className="whitespace-pre-wrap">{m.text}</p>
                <p className={`mt-1 text-[10px] ${m.role === 'user' ? 'text-accent-fg/70' : 'text-neutral-400'}`}>
                  {format(new Date(m.createdAt), 'HH:mm')}
                </p>
              </div>
            </div>
          ))}
          {isThinking && (
            <div className="flex justify-start">
              <div className="rounded-2xl bg-neutral-100 px-3.5 py-2 text-sm text-neutral-400 dark:bg-neutral-800">...</div>
            </div>
          )}
        </div>
      </div>

      <form onSubmit={handleSend} className="flex items-center gap-2 border-t border-neutral-100 p-3 dark:border-neutral-800">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Scrivi come ti senti..."
          className="flex-1 rounded-lg border border-neutral-200 bg-transparent px-3 py-2 text-sm outline-none placeholder:text-neutral-400 focus:border-accent dark:border-neutral-700"
        />
        <Button type="submit">
          <Send size={15} />
        </Button>
      </form>
    </div>
  );
}
