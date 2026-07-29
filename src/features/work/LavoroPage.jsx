import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { it } from 'date-fns/locale';
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Users, Sparkles } from 'lucide-react';
import { useWorkTasks } from './useWorkTasks';
import { computeClientiFeliciTrend, computeLibertaTrend } from './trends';
import { Card } from '../../components/ui/Card';

export function LavoroPage() {
  const navigate = useNavigate();
  const { workTasks } = useWorkTasks();

  const chartData = useMemo(() => {
    const clientiFelici = computeClientiFeliciTrend(workTasks);
    const liberta = computeLibertaTrend(workTasks);
    return clientiFelici.map((entry, i) => ({
      label: format(new Date(`${entry.month}-01`), 'MMM yy', { locale: it }),
      'Clienti Felici': entry.value,
      Libertà: liberta[i].value,
    }));
  }, [workTasks]);

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Panoramica Lavoro</h1>
        <p className="text-sm text-neutral-400">L'andamento dei tuoi due obiettivi principali.</p>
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
              <Line type="monotone" dataKey="Clienti Felici" stroke="var(--color-accent)" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="Libertà" stroke="#16a34a" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          onClick={() => navigate('/lavoro/clienti-felici')}
          className="flex items-center gap-3 rounded-xl border border-neutral-200 p-4 text-left transition-colors hover:border-accent hover:bg-accent/5 dark:border-neutral-800"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-500 dark:bg-neutral-800">
            <Users size={18} />
          </div>
          <div>
            <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Obiettivo Clienti Felici</p>
            <p className="text-xs text-neutral-400">Clienti e i loro task</p>
          </div>
        </button>

        <button
          onClick={() => navigate('/lavoro/liberta')}
          className="flex items-center gap-3 rounded-xl border border-neutral-200 p-4 text-left transition-colors hover:border-accent hover:bg-accent/5 dark:border-neutral-800"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-500 dark:bg-neutral-800">
            <Sparkles size={18} />
          </div>
          <div>
            <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Obiettivo Libertà</p>
            <p className="text-xs text-neutral-400">Percorso di delega</p>
          </div>
        </button>
      </div>
    </div>
  );
}
