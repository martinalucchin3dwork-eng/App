import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { searchAll } from '../../lib/search';

export function TopBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    searchAll(query).then((r) => active && setResults(r));
    return () => {
      active = false;
    };
  }, [query]);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    };
    window.addEventListener('mousedown', onClickOutside);
    return () => window.removeEventListener('mousedown', onClickOutside);
  }, []);

  return (
    <header className="flex items-center border-b border-neutral-200 px-4 py-3 dark:border-neutral-800">
      <div ref={boxRef} className="relative w-full max-w-sm">
        <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Cerca obiettivi o task..."
          className="w-full rounded-lg border border-neutral-200 bg-neutral-50 py-1.5 pl-8 pr-3 text-sm outline-none placeholder:text-neutral-400 focus:border-accent focus:bg-white dark:border-neutral-800 dark:bg-neutral-900 dark:focus:bg-neutral-900"
        />
        {open && query && (
          <div className="absolute z-40 mt-1 w-full overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-lg dark:border-neutral-800 dark:bg-neutral-900">
            {results.length === 0 ? (
              <p className="px-3 py-2.5 text-sm text-neutral-400">Nessun risultato</p>
            ) : (
              results.map((r) => (
                <button
                  key={`${r.type}-${r.id}`}
                  onClick={() => {
                    navigate(r.path);
                    setOpen(false);
                    setQuery('');
                  }}
                  className="flex w-full items-center justify-between px-3 py-2 text-left text-sm hover:bg-neutral-50 dark:hover:bg-neutral-800"
                >
                  <span className="truncate text-neutral-800 dark:text-neutral-100">{r.title}</span>
                  <span className="ml-2 shrink-0 text-xs text-neutral-400">{r.type}</span>
                </button>
              ))
            )}
          </div>
        )}
      </div>
    </header>
  );
}
