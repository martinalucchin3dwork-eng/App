import { useMemo } from 'react';
import { format } from 'date-fns';
import { it } from 'date-fns/locale';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { UserCheck, CheckSquare, TrendingUp } from 'lucide-react';
import { useClients } from './useClients';
import { useWorkTasks } from './useWorkTasks';
import { computeLibertaTrend } from './trends';
import { Card } from '../../components/ui/Card';
import { StatTile } from '../../components/ui/StatTile';
import { ProgressBar } from '../../components/ui/ProgressBar';

function effectiveMonth(task) {
  return task.month ?? format(new Date(task.createdAt), 'yyyy-MM');
}

export function WorkDashboardPage() {
  const { clients } = useClients();
  const { workTasks } = useWorkTasks();

  const totalTasks = workTasks.length;
  const delegatedCount = workTasks.filter((t) => t.delegated).length;
  const delegationRate = totalTasks > 0 ? Math.round((delegatedCount / totalTasks) * 100) : 0;

  const completedTotal = workTasks.filter((t) => t.status === 'completed').length;

  const currentMonth = format(new Date(), 'yyyy-MM');
  const clientStatsThisMonth = useMemo(
    () =>
      clients.map((client) => {
        const clientTasks = workTasks.filter((t) => t.clientId === client.id && effectiveMonth(t) === currentMonth);
        const completed = clientTasks.filter((t) => t.status === 'completed').length;
        return { client, completed, total: clientTasks.length };
      }),
    [clients, workTasks, currentMonth],
  );

  const delegationTrend = useMemo(
    () =>
      computeLibertaTrend(workTasks).map(({ month, value }) => ({
        label: format(new Date(`${month}-01`), 'MMM yy', { locale: it }),
        value,
      })),
    [workTasks],
  );

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Obiettivo Libertà</h1>
        <p className="text-sm text-neutral-400">Quanto stai davvero delegando, cliente per cliente.</p>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <StatTile icon={UserCheck} label="Task delegati" value={`${delegationRate}%`} sublabel={`${delegatedCount} su ${totalTasks}`} />
        <StatTile icon={CheckSquare} label="Task completati" value={completedTotal} sublabel="in totale" />
        <StatTile icon={TrendingUp} label="Clienti attivi" value={clients.length} sublabel="in gestione" />
      </div>

      <Card className="mb-6 p-4">
        <h2 className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Delegato vs. a mio carico</h2>
        <div className="flex items-center gap-3">
          <ProgressBar value={delegationRate} className="flex-1" />
          <span className="w-12 shrink-0 text-right text-sm font-medium text-neutral-600 dark:text-neutral-300">
            {delegationRate}%
          </span>
        </div>
        <p className="mt-2 text-xs text-neutral-400">
          {delegatedCount} delegati, {totalTasks - delegatedCount} ancora a tuo carico.
        </p>
      </Card>

      <Card className="mb-6 p-4">
        <h2 className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Task completati questo mese, per cliente</h2>
        <div className="flex flex-col gap-3">
          {clientStatsThisMonth.map(({ client, completed, total }) => (
            <div key={client.id} className="flex items-center gap-3">
              <span className="w-36 shrink-0 truncate text-sm text-neutral-700 dark:text-neutral-200">{client.name}</span>
              <ProgressBar value={total > 0 ? (completed / total) * 100 : 0} className="flex-1" />
              <span className="w-14 shrink-0 text-right text-xs text-neutral-400">{completed}/{total}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-4">
        <h2 className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Andamento svincolo (% task delegati)</h2>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={delegationTrend}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-neutral-200, #e5e5e5)" />
              <XAxis dataKey="label" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} width={32} unit="%" />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="var(--color-accent)" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
