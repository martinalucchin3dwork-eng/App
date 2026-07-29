import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { it } from 'date-fns/locale';
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Dumbbell, HeartHandshake } from 'lucide-react';
import { useWorkouts } from './useWorkouts';
import { useJournalEntries } from '../journal/useJournalEntries';
import { useCompanionMessages } from './useCompanionMessages';
import { computeCorpoTrend, computeMenteTrend } from './trends';
import { Card } from '../../components/ui/Card';

export function PersonaleOverviewPage() {
  const navigate = useNavigate();
  const { workouts } = useWorkouts();
  const { entries } = useJournalEntries();
  const { messages } = useCompanionMessages();

  const chartData = useMemo(() => {
    const corpo = computeCorpoTrend(workouts);
    const mente = computeMenteTrend(entries, messages);
    return corpo.map((entry, i) => ({
      label: format(new Date(`${entry.month}-01`), 'MMM yy', { locale: it }),
      Corpo: entry.value,
      Mente: mente[i].value,
    }));
  }, [workouts, entries, messages]);

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Panoramica Personale</h1>
        <p className="text-sm text-neutral-400">L'andamento del tuo benessere fisico e mentale.</p>
      </div>

      <Card className="mb-6 p-4">
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-neutral-200, #e5e5e5)" />
              <XAxis dataKey="label" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} width={32} unit="%" />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="Corpo" stroke="var(--color-accent)" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="Mente" stroke="#7c3aed" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          onClick={() => navigate('/personale/corpo')}
          className="flex items-center gap-3 rounded-xl border border-neutral-200 p-4 text-left transition-colors hover:border-accent hover:bg-accent/5 dark:border-neutral-800"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-500 dark:bg-neutral-800">
            <Dumbbell size={18} />
          </div>
          <div>
            <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Obiettivo Corpo Sano</p>
            <p className="text-xs text-neutral-400">Allenamenti e palestra</p>
          </div>
        </button>

        <button
          onClick={() => navigate('/personale/mente-anima')}
          className="flex items-center gap-3 rounded-xl border border-neutral-200 p-4 text-left transition-colors hover:border-accent hover:bg-accent/5 dark:border-neutral-800"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-500 dark:bg-neutral-800">
            <HeartHandshake size={18} />
          </div>
          <div>
            <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Obiettivo Mente Sana</p>
            <p className="text-xs text-neutral-400">Companion e journaling</p>
          </div>
        </button>
      </div>
    </div>
  );
}
