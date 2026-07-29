import { useMemo, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { format } from 'date-fns';
import { it } from 'date-fns/locale';
import { ArrowLeft, Plus, X, Pencil, Sparkles, ChevronDown } from 'lucide-react';
import { useClients } from './useClients';
import { useWorkTasks } from './useWorkTasks';
import { usePosts } from './usePosts';
import { WorkTaskRow } from './WorkTaskRow';
import { WorkTaskFormModal } from './WorkTaskFormModal';
import { ClientFormModal } from './ClientFormModal';
import { MonthCalendar } from './MonthCalendar';
import { PostFormModal } from './PostFormModal';
import { buildContentTasks } from './contentTasks';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { ProgressBar } from '../../components/ui/ProgressBar';

export function ClientDetailPage() {
  const { clientId } = useParams();
  const navigate = useNavigate();
  const { clients, updateClient, addChecklistItem, removeChecklistItem } = useClients();
  const { workTasks, addWorkTask, updateWorkTask, toggleWorkTaskStatus, deleteWorkTask } = useWorkTasks();
  const { posts, addPost, updatePost, deletePost } = usePosts();

  const [newItemTitle, setNewItemTitle] = useState('');
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [clientModalOpen, setClientModalOpen] = useState(false);
  const [expandedMonth, setExpandedMonth] = useState(null);
  const [calendarMonth, setCalendarMonth] = useState(new Date());
  const [postModalOpen, setPostModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [newPostDate, setNewPostDate] = useState(null);

  const client = clients.find((c) => c.id === clientId);
  const clientTasks = useMemo(() => workTasks.filter((t) => t.clientId === clientId), [workTasks, clientId]);

  const clientPosts = useMemo(() => posts.filter((p) => p.clientId === clientId), [posts, clientId]);
  const postsByDate = useMemo(() => {
    const map = {};
    for (const post of clientPosts) {
      const color = client?.color ?? '#171717';
      (map[post.date] ??= []).push({ ...post, color });
    }
    return map;
  }, [clientPosts, client]);

  const activeTasks = clientTasks
    .filter((t) => t.status !== 'completed')
    .sort((a, b) => (a.dueDate ?? '9999').localeCompare(b.dueDate ?? '9999'));

  const currentMonth = format(new Date(), 'yyyy-MM');
  const pastMonths = useMemo(() => {
    const months = new Map();
    for (const task of clientTasks) {
      if (!task.month || task.month === currentMonth) continue;
      if (!months.has(task.month)) months.set(task.month, []);
      months.get(task.month).push(task);
    }
    return [...months.entries()].sort((a, b) => b[0].localeCompare(a[0]));
  }, [clientTasks, currentMonth]);

  if (!client) {
    return (
      <div>
        <p className="text-sm text-neutral-400">Cliente non trovato.</p>
        <Link to="/lavoro" className="text-sm text-accent">
          Torna alla panoramica
        </Link>
      </div>
    );
  }

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItemTitle.trim()) return;
    addChecklistItem(client.id, newItemTitle.trim());
    setNewItemTitle('');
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
      <button
        onClick={() => navigate('/lavoro')}
        className="mb-4 flex items-center gap-1 text-sm text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
      >
        <ArrowLeft size={14} /> Panoramica Lavoro
      </button>

      <div className="mb-6 flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: client.color }} />
          <h1 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">{client.name}</h1>
          {client.isOwnBrand && (
            <Badge color={client.color}>
              <Sparkles size={10} /> Brand proprio
            </Badge>
          )}
        </div>
        <button
          onClick={() => setClientModalOpen(true)}
          className="rounded-md p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-800 dark:hover:text-neutral-200"
          aria-label="Modifica cliente"
        >
          <Pencil size={15} />
        </button>
      </div>

      <Card className="mb-6 p-4">
        <h2 className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Calendario post</h2>
        <MonthCalendar
          month={calendarMonth}
          onMonthChange={setCalendarMonth}
          postsByDate={postsByDate}
          onAddPost={handleAddPostDay}
          onSelectPost={handleSelectPost}
        />
      </Card>

      <Card className="mb-6 p-4">
        <h2 className="mb-1 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Checklist template mensile</h2>
        <p className="mb-3 text-xs text-neutral-400">
          Definita una volta sola: viene rigenerata automaticamente come nuovi task a ogni inizio mese.
        </p>
        <ul className="mb-2 flex flex-col gap-1">
          {client.checklistItems.map((item) => (
            <li key={item.id} className="group flex items-center justify-between rounded-md px-1 py-1 hover:bg-neutral-50 dark:hover:bg-neutral-800/60">
              <span className="text-sm text-neutral-700 dark:text-neutral-200">{item.title}</span>
              <button
                onClick={() => removeChecklistItem(client.id, item.id)}
                className="rounded p-0.5 text-neutral-300 opacity-0 hover:text-red-500 group-hover:opacity-100"
                aria-label="Rimuovi voce"
              >
                <X size={13} />
              </button>
            </li>
          ))}
          {client.checklistItems.length === 0 && (
            <p className="px-1 py-1 text-sm text-neutral-400">Nessuna voce ancora: aggiungi la prima qui sotto.</p>
          )}
        </ul>
        <form onSubmit={handleAddItem} className="flex items-center gap-1.5">
          <input
            value={newItemTitle}
            onChange={(e) => setNewItemTitle(e.target.value)}
            placeholder="Es. Pubblicare 3 reel..."
            className="flex-1 rounded-md border border-neutral-200 bg-transparent px-2 py-1.5 text-sm outline-none placeholder:text-neutral-400 focus:border-accent dark:border-neutral-700"
          />
          <button
            type="submit"
            className="flex shrink-0 items-center justify-center rounded-md p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-800"
            aria-label="Aggiungi voce"
          >
            <Plus size={15} />
          </button>
        </form>
      </Card>

      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Task attivi</h2>
        <Button
          onClick={() => {
            setEditingTask(null);
            setTaskModalOpen(true);
          }}
        >
          <Plus size={16} /> Task una tantum
        </Button>
      </div>

      {activeTasks.length === 0 ? (
        <p className="mb-6 text-sm text-neutral-400">Nessun task attivo per questo cliente.</p>
      ) : (
        <div className="mb-6 flex flex-col gap-2">
          {activeTasks.map((task) => (
            <WorkTaskRow
              key={task.id}
              task={task}
              onToggle={() => toggleWorkTaskStatus(task.id)}
              onEdit={() => {
                setEditingTask(task);
                setTaskModalOpen(true);
              }}
              onDelete={() => handleDeleteTask(task)}
            />
          ))}
        </div>
      )}

      <h2 className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Storico mesi passati</h2>
      {pastMonths.length === 0 ? (
        <p className="text-sm text-neutral-400">Non ci sono ancora mesi passati da mostrare.</p>
      ) : (
        <div className="flex flex-col gap-2">
          {pastMonths.map(([month, tasks]) => {
            const completed = tasks.filter((t) => t.status === 'completed').length;
            const progress = Math.round((completed / tasks.length) * 100);
            const expanded = expandedMonth === month;
            return (
              <Card key={month} className="p-3">
                <button
                  className="flex w-full items-center justify-between gap-3"
                  onClick={() => setExpandedMonth(expanded ? null : month)}
                >
                  <span className="text-sm font-medium capitalize text-neutral-800 dark:text-neutral-100">
                    {format(new Date(`${month}-01`), 'MMMM yyyy', { locale: it })}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-neutral-400">{completed}/{tasks.length}</span>
                    <ProgressBar value={progress} className="w-24" />
                    <ChevronDown size={14} className={`text-neutral-400 transition-transform ${expanded ? 'rotate-180' : ''}`} />
                  </div>
                </button>
                {expanded && (
                  <ul className="mt-3 flex flex-col gap-1 border-t border-neutral-100 pt-3 dark:border-neutral-800">
                    {tasks.map((t) => (
                      <li key={t.id} className={`text-sm ${t.status === 'completed' ? 'text-neutral-400 line-through' : 'text-neutral-700 dark:text-neutral-200'}`}>
                        {t.title}
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            );
          })}
        </div>
      )}

      <WorkTaskFormModal
        open={taskModalOpen}
        onClose={() => setTaskModalOpen(false)}
        onSubmit={handleTaskSubmit}
        initial={editingTask}
        lockedClientId={client.id}
      />
      <ClientFormModal
        open={clientModalOpen}
        onClose={() => setClientModalOpen(false)}
        onSubmit={(data) => updateClient(client.id, data)}
        initial={client}
      />
      <PostFormModal
        open={postModalOpen}
        onClose={() => setPostModalOpen(false)}
        onSubmit={handlePostSubmit}
        onDelete={(post) => deletePost(post.id)}
        initial={editingPost}
        date={newPostDate}
        lockedClientId={client.id}
      />
    </div>
  );
}
