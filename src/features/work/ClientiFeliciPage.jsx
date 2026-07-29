import { useMemo, useState } from 'react';
import { format, isBefore, startOfDay } from 'date-fns';
import { Plus, CheckSquare, Timer, X, Download } from 'lucide-react';
import { useClients } from './useClients';
import { useWorkTasks } from './useWorkTasks';
import { usePosts } from './usePosts';
import { ClientCard } from './ClientCard';
import { ClientFormModal } from './ClientFormModal';
import { WorkTaskRow } from './WorkTaskRow';
import { WorkTaskFormModal } from './WorkTaskFormModal';
import { PomodoroModal } from './PomodoroModal';
import { WorkEisenhowerPage } from './WorkEisenhowerPage';
import { MonthCalendar } from './MonthCalendar';
import { PostFormModal } from './PostFormModal';
import { buildContentTasks } from './contentTasks';
import { exportTasksDocx } from './exportTasksDocx';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { EmptyState } from '../../components/ui/EmptyState';
import { ORGANIZZAZIONE_INTERNA } from './constants';

const VIEW_TABS = [
  { value: 'all', label: 'Tutti' },
  { value: 'today', label: 'Oggi' },
  { value: 'overdue', label: 'In ritardo' },
  { value: 'no_date', label: 'Senza data' },
];

const OVERDUE_SUGGESTION_THRESHOLD = 3;

export function ClientiFeliciPage() {
  const { clients, addClient, deleteClient } = useClients();
  const { workTasks, addWorkTask, updateWorkTask, toggleWorkTaskStatus, deleteWorkTask } = useWorkTasks();
  const { posts, addPost, updatePost, deletePost } = usePosts();

  const [clientModalOpen, setClientModalOpen] = useState(false);
  const [clientFilter, setClientFilter] = useState('all');
  const [view, setView] = useState('all');
  const [hideCompleted, setHideCompleted] = useState(true);
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [pomodoroOpen, setPomodoroOpen] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(new Date());
  const [postModalOpen, setPostModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [newPostDate, setNewPostDate] = useState(null);
  const [exporting, setExporting] = useState(false);

  const clientOptions = useMemo(() => [...clients, ORGANIZZAZIONE_INTERNA], [clients]);
  const clientById = useMemo(() => Object.fromEntries(clientOptions.map((c) => [c.id, c])), [clientOptions]);

  const postsByDate = useMemo(() => {
    const map = {};
    for (const post of posts) {
      const client = clientById[post.clientId];
      if (!client) continue;
      (map[post.date] ??= []).push({ ...post, color: client.color });
    }
    return map;
  }, [posts, clientById]);

  const currentMonth = format(new Date(), 'yyyy-MM');
  const tasksThisMonthByClient = useMemo(() => {
    const map = {};
    for (const client of clients) {
      map[client.id] = workTasks.filter((t) => t.clientId === client.id && t.month === currentMonth);
    }
    return map;
  }, [clients, workTasks, currentMonth]);

  const today = startOfDay(new Date());
  const overdueCount = workTasks.filter(
    (t) => t.status !== 'completed' && t.dueDate && isBefore(new Date(t.dueDate), today),
  ).length;

  const filteredTasks = useMemo(
    () =>
      workTasks
        .filter((t) => {
          if (clientFilter !== 'all' && t.clientId !== clientFilter) return false;
          if (hideCompleted && t.status === 'completed') return false;
          if (view === 'today') return t.dueDate && startOfDay(new Date(t.dueDate)).getTime() === today.getTime();
          if (view === 'overdue') return t.dueDate && isBefore(new Date(t.dueDate), today) && t.status !== 'completed';
          if (view === 'no_date') return !t.dueDate;
          return true;
        })
        .sort((a, b) => (a.dueDate ?? '9999').localeCompare(b.dueDate ?? '9999')),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [workTasks, clientFilter, view, hideCompleted],
  );

  const handleDeleteClient = (client) => {
    if (window.confirm(`Rimuovere il cliente "${client.name}"? I suoi task resteranno ma senza cliente collegato.`)) {
      deleteClient(client.id);
    }
  };

  const handleTaskSubmit = (data) => {
    if (editingTask) updateWorkTask(editingTask.id, data);
    else addWorkTask(data);
  };

  const handleDeleteTask = (task) => {
    if (window.confirm(`Eliminare il task "${task.title}"?`)) deleteWorkTask(task.id);
  };

  const handleAddPostDay = (dateKey) => {
    setEditingPost(null);
    setNewPostDate(dateKey);
    setPostModalOpen(true);
  };

  const handleSelectPost = (post) => {
    setEditingPost(posts.find((p) => p.id === post.id));
    setPostModalOpen(true);
  };

  const handleExport = async () => {
    setExporting(true);
    try {
      const pendingTasks = workTasks.filter((t) => t.status !== 'completed');
      await exportTasksDocx(pendingTasks, clientById);
    } finally {
      setExporting(false);
    }
  };

  const handlePostSubmit = (data) => {
    if (editingPost) {
      updatePost(editingPost.id, data);
    } else {
      addPost(data);
      buildContentTasks({ clientId: data.clientId, date: data.date, contentTitle: data.title }).forEach((t) => addWorkTask(t));
    }
  };

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Obiettivo Clienti Felici</h1>
        <p className="text-sm text-neutral-400">I tuoi clienti e i task che li riguardano.</p>
      </div>

      <Card className="mb-6 p-4">
        <h2 className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Calendario di tutti i clienti</h2>
        <MonthCalendar
          month={calendarMonth}
          onMonthChange={setCalendarMonth}
          postsByDate={postsByDate}
          onAddPost={handleAddPostDay}
          onSelectPost={handleSelectPost}
        />
        <div className="mt-3 flex flex-wrap gap-2">
          {clients.map((c) => (
            <span key={c.id} className="flex items-center gap-1 text-[11px] text-neutral-500">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: c.color }} />
              {c.name}
            </span>
          ))}
        </div>
      </Card>

      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Clienti</h2>
        <Button onClick={() => setClientModalOpen(true)}>
          <Plus size={16} /> Nuovo cliente
        </Button>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {clients.map((client) => (
          <ClientCard
            key={client.id}
            client={client}
            tasksThisMonth={tasksThisMonthByClient[client.id] ?? []}
            onDelete={() => handleDeleteClient(client)}
          />
        ))}
      </div>

      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Task dei clienti</h2>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={handleExport} disabled={exporting}>
            <Download size={16} /> {exporting ? 'Esportazione...' : 'Esporta'}
          </Button>
          <Button
            onClick={() => {
              setEditingTask(null);
              setTaskModalOpen(true);
            }}
          >
            <Plus size={16} /> Nuovo task
          </Button>
        </div>
      </div>

      {overdueCount >= OVERDUE_SUGGESTION_THRESHOLD && !bannerDismissed && (
        <Card className="mb-4 flex items-center justify-between gap-3 border-accent/40 bg-accent/5 p-3">
          <div className="flex items-center gap-2">
            <Timer size={16} className="shrink-0 text-accent" />
            <p className="text-sm text-neutral-700 dark:text-neutral-200">
              Hai {overdueCount} task in ritardo. Prova una sessione Pomodoro per recuperare terreno.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <Button variant="secondary" onClick={() => setPomodoroOpen(true)}>
              Avvia Pomodoro
            </Button>
            <button
              onClick={() => setBannerDismissed(true)}
              className="rounded-md p-1.5 text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800"
              aria-label="Nascondi suggerimento"
            >
              <X size={14} />
            </button>
          </div>
        </Card>
      )}

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <button
          onClick={() => setClientFilter('all')}
          className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
            clientFilter === 'all'
              ? 'border-accent bg-accent text-accent-fg'
              : 'border-neutral-200 text-neutral-500 hover:border-neutral-300 dark:border-neutral-700 dark:text-neutral-400'
          }`}
        >
          Tutti
        </button>
        {clientOptions.map((c) => (
          <button
            key={c.id}
            onClick={() => setClientFilter(c.id)}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              clientFilter === c.id ? 'text-white' : 'border-neutral-200 text-neutral-500 hover:border-neutral-300 dark:border-neutral-700 dark:text-neutral-400'
            }`}
            style={clientFilter === c.id ? { backgroundColor: c.color, borderColor: c.color } : undefined}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1 border-b border-neutral-200 dark:border-neutral-800">
          {VIEW_TABS.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setView(tab.value)}
              className={`-mb-px border-b-2 px-3 py-1.5 text-sm font-medium transition-colors ${
                view === tab.value
                  ? 'border-accent text-neutral-900 dark:text-neutral-100'
                  : 'border-transparent text-neutral-400 hover:text-neutral-600'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-1.5 text-xs text-neutral-500">
          <input type="checkbox" checked={hideCompleted} onChange={(e) => setHideCompleted(e.target.checked)} />
          Nascondi completati
        </label>
      </div>

      {filteredTasks.length === 0 ? (
        <EmptyState icon={CheckSquare} title="Nessun task qui" description="Crea un nuovo task per un cliente o per l'organizzazione interna." />
      ) : (
        <div className="flex flex-col gap-2">
          {filteredTasks.map((task) => (
            <div key={task.id} className="flex flex-col gap-1">
              <WorkTaskRow
                task={task}
                onToggle={() => toggleWorkTaskStatus(task.id)}
                onEdit={() => {
                  setEditingTask(task);
                  setTaskModalOpen(true);
                }}
                onDelete={() => handleDeleteTask(task)}
              />
              {clientById[task.clientId] && (
                <span
                  className="ml-8 -mt-1 inline-flex w-fit items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-medium"
                  style={{ backgroundColor: `${clientById[task.clientId].color}1a`, color: clientById[task.clientId].color }}
                >
                  {clientById[task.clientId].name}
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 border-t border-neutral-200 pt-6 dark:border-neutral-800">
        <WorkEisenhowerPage />
      </div>

      <ClientFormModal open={clientModalOpen} onClose={() => setClientModalOpen(false)} onSubmit={addClient} />
      <WorkTaskFormModal
        open={taskModalOpen}
        onClose={() => setTaskModalOpen(false)}
        onSubmit={handleTaskSubmit}
        initial={editingTask}
        clientOptions={clientOptions}
      />
      <PomodoroModal open={pomodoroOpen} onClose={() => setPomodoroOpen(false)} />
      <PostFormModal
        open={postModalOpen}
        onClose={() => setPostModalOpen(false)}
        onSubmit={handlePostSubmit}
        onDelete={(post) => deletePost(post.id)}
        initial={editingPost}
        date={newPostDate}
        clientOptions={clients}
      />
    </div>
  );
}
