import { useMemo } from 'react';
import {
  addMonths,
  subMonths,
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isToday,
} from 'date-fns';
import { it } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';

const WEEKDAY_LABELS = ['L', 'M', 'M', 'G', 'V', 'S', 'D'];

/**
 * Griglia calendario mensile riusabile. `postsByDate` è una mappa
 * 'yyyy-MM-dd' -> array di { id, title, color }. Ogni cella permette di
 * aggiungere un nuovo post e i post esistenti sono chip cliccabili.
 */
export function MonthCalendar({ month, onMonthChange, postsByDate, onAddPost, onSelectPost }) {
  const days = useMemo(() => {
    const monthStart = startOfMonth(month);
    const monthEnd = endOfMonth(month);
    const gridStart = startOfWeek(monthStart, { weekStartsOn: 1 });
    const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });
    return eachDayOfInterval({ start: gridStart, end: gridEnd });
  }, [month]);

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <button
          onClick={() => onMonthChange(subMonths(month, 1))}
          className="rounded-md p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-800 dark:hover:text-neutral-200"
          aria-label="Mese precedente"
        >
          <ChevronLeft size={16} />
        </button>
        <p className="text-sm font-semibold capitalize text-neutral-900 dark:text-neutral-100">
          {format(month, 'MMMM yyyy', { locale: it })}
        </p>
        <button
          onClick={() => onMonthChange(addMonths(month, 1))}
          className="rounded-md p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-800 dark:hover:text-neutral-200"
          aria-label="Mese successivo"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="mb-1 grid grid-cols-7 gap-1 text-center text-[10px] font-medium text-neutral-400">
        {WEEKDAY_LABELS.map((label, i) => (
          <div key={i}>{label}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day) => {
          const key = format(day, 'yyyy-MM-dd');
          const posts = postsByDate[key] ?? [];
          const inMonth = isSameMonth(day, month);
          return (
            <div
              key={key}
              className={`min-h-[4.5rem] rounded-md border p-1 text-left ${
                inMonth ? 'border-neutral-200 dark:border-neutral-800' : 'border-transparent opacity-30'
              } ${isToday(day) ? 'ring-1 ring-accent' : ''}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-neutral-400">{format(day, 'd')}</span>
                <button
                  onClick={() => onAddPost(key)}
                  className="rounded p-0.5 text-neutral-300 hover:text-accent"
                  aria-label="Aggiungi post"
                >
                  <Plus size={11} />
                </button>
              </div>
              <div className="mt-1 flex flex-col gap-0.5">
                {posts.map((post) => (
                  <button
                    key={post.id}
                    onClick={() => onSelectPost(post)}
                    className="w-full truncate rounded px-1 py-0.5 text-left text-[10px] font-medium"
                    style={{ backgroundColor: `${post.color}1a`, color: post.color }}
                    title={post.title}
                  >
                    {post.title}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
