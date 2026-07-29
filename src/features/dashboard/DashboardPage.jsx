import { useMemo, useState } from 'react';
import { format, subDays, eachDayOfInterval } from 'date-fns';
import { it } from 'date-fns/locale';
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Target, Flame, Repeat, Plus } from 'lucide-react';
import { useGoals } from '../goals/useGoals';
import { useHabits } from '../habits/useHabits';
import { useHabitLogs } from '../habits/useHabitLogs';
import { computeStreak } from '../habits/streak';
import { usePomodoroSessions } from '../pomodoro/usePomodoroSessions';
import { useWorkTasks } from '../work/useWorkTasks';
import { computeClientiFeliciTrend, computeLibertaTrend } from '../work/trends';
import { useWorkouts } from '../personal/useWorkouts';
import { useJournalEntries } from '../journal/useJournalEntries';
import { useCompanionMessages } from '../personal/useCompanionMessages';
import { computeCorpoTrend, computeMenteTrend } from '../personal/trends';
import { HabitCard } from '../habits/HabitCard';
import { HabitFormModal } from '../habits/HabitFormModal';
import { Card } from '../../components/ui/Card';
import { StatTile } from '../../components/ui/StatTile';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';

const LAST_7_DAYS = eachDayOfInterval({ start: subDays(new Date(), 6), end: new Date() });

export function DashboardPage() {
  const { goals } = useGoals();
  const { habits, addHabit, updateHabit, deleteHabit } = useHabits();
  const { logs: allHabitLogs } = useHabitLogs();
  const { sessions } = usePomodoroSessions();
  const { workTasks } = useWorkTasks();
  const { workouts } = useWorkouts();
  const { entries: journalEntries } = useJournalEntries();
  const { messages: companionMessages } = useCompanionMessages();

  const [habitModalOpen, setHabitModalOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);

  const overviewTrend = useMemo(() => {
    const lavoro = computeClientiFeliciTrend(workTasks);
    const liberta = computeLibertaTrend(workTasks);
    const corpo = computeCorpoTrend(workouts);
    const mente = computeMenteTrend(journalEntries, companionMessages);
    return lavoro.map((entry, i) => ({
      label: format(new Date(`${entry.month}-01`), 'MMM yy', { locale: it }),
      Lavoro: entry.value,
      Libertà: liberta[i].value,
      Corpo: corpo[i].value,
      Mente: mente[i].value,
    }));
  }, [workTasks, workouts, journalEntries, companionMessages]);

  const completedGoals = goals.filter((g) => g.status === 'completed').length;

  const bestStreak = useMemo(
    () =>
      habits.reduce((max, h) => {
        const logDates = allHabitLogs.filter((l) => l.habitId === h.id).map((l) => l.date);
        return Math.max(max, computeStreak(h, logDates));
      }, 0),
    [habits, allHabitLogs],
  );

  const minutesPerDay = useMemo(
    () =>
      LAST_7_DAYS.map((day) => {
        const key = format(day, 'yyyy-MM-dd');
        const minutes = sessions
          .filter((s) => s.type === 'work' && s.completedAt?.startsWith(key))
          .reduce((sum, s) => sum + s.durationMinutes, 0);
        return { label: format(day, 'EEE', { locale: it }), value: Math.round(minutes) };
      }),
    [sessions],
  );

  const handleHabitSubmit = (data) => {
    if (editingHabit) updateHabit(editingHabit.id, data);
    else addHabit(data);
  };

  const handleDeleteHabit = (habit) => {
    if (window.confirm(`Eliminare l'abitudine "${habit.title}"? Andrà perso anche lo storico.`)) {
      deleteHabit(habit.id);
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-5">
        <h1 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Dashboard</h1>
        <p className="text-sm text-neutral-400">Uno sguardo d'insieme su obiettivi, abitudini e tempo tracciato.</p>
      </div>

      <Card className="mb-6 p-4">
        <h2 className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Andamento generale</h2>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={overviewTrend}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-neutral-200, #e5e5e5)" />
              <XAxis dataKey="label" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} width={32} unit="%" />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="Lavoro" stroke="var(--color-accent)" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="Libertà" stroke="#16a34a" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="Corpo" stroke="#d97706" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="Mente" stroke="#7c3aed" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="mb-6 grid grid-cols-2 gap-3">
        <StatTile icon={Target} label="Obiettivi completati" value={completedGoals} sublabel={`su ${goals.length} totali`} />
        <StatTile icon={Flame} label="Streak migliore" value={bestStreak} sublabel={bestStreak === 1 ? 'giorno' : 'giorni'} />
      </div>

      <Card className="mb-6 p-4">
        <h2 className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Minuti tracciati (7 giorni)</h2>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={minutesPerDay}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-neutral-200, #e5e5e5)" />
              <XAxis dataKey="label" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} axisLine={false} tickLine={false} width={24} />
              <Tooltip />
              <Bar dataKey="value" fill="var(--color-accent)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Le tue abitudini</h2>
        <Button
          onClick={() => {
            setEditingHabit(null);
            setHabitModalOpen(true);
          }}
        >
          <Plus size={16} /> Nuova
        </Button>
      </div>

      {habits.length === 0 ? (
        <EmptyState
          icon={Repeat}
          title="Nessuna abitudine qui"
          description="Aggiungi un'abitudine che vuoi costruire: te la ricorderemo ogni giorno qui in dashboard."
          action={
            <Button className="mt-2" onClick={() => setHabitModalOpen(true)}>
              <Plus size={16} /> Crea abitudine
            </Button>
          }
        />
      ) : (
        <div className="flex flex-col gap-3">
          {habits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onEdit={() => {
                setEditingHabit(habit);
                setHabitModalOpen(true);
              }}
              onDelete={() => handleDeleteHabit(habit)}
            />
          ))}
        </div>
      )}

      <HabitFormModal
        open={habitModalOpen}
        onClose={() => setHabitModalOpen(false)}
        onSubmit={handleHabitSubmit}
        initial={editingHabit}
      />
    </div>
  );
}
