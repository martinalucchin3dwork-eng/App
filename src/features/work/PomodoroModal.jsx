import { useMemo, useState } from 'react';
import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { usePomodoroTimer } from '../pomodoro/usePomodoroTimer';
import { usePomodoroSessions } from '../pomodoro/usePomodoroSessions';
import { useWorkTasks } from './useWorkTasks';
import { Modal } from '../../components/ui/Modal';
import { Button } from '../../components/ui/Button';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { Select } from '../../components/ui/Field';

const PHASE_LABELS = { work: 'Lavoro', shortBreak: 'Pausa breve', longBreak: 'Pausa lunga' };

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/** Pomodoro come strumento proposto dentro Lavoro > Task, non più una pagina a sé. */
export function PomodoroModal({ open, onClose }) {
  const { settings } = useSettings();
  const { logSession } = usePomodoroSessions();
  const { workTasks } = useWorkTasks();
  const [workTaskId, setWorkTaskId] = useState('');

  const timer = usePomodoroTimer({
    workMinutes: settings.pomodoro.work,
    shortBreakMinutes: settings.pomodoro.shortBreak,
    longBreakMinutes: settings.pomodoro.longBreak,
    sessionsBeforeLongBreak: settings.pomodoro.sessionsBeforeLongBreak,
    onPhaseComplete: (phase, durationMinutes) => {
      logSession({
        type: phase === 'work' ? 'work' : 'break',
        durationMinutes,
        workTaskId: phase === 'work' ? workTaskId || null : null,
      });
    },
  });

  const openTasks = useMemo(() => workTasks.filter((t) => t.status !== 'completed'), [workTasks]);
  const progress = ((timer.totalSeconds - timer.secondsLeft) / timer.totalSeconds) * 100;

  return (
    <Modal open={open} onClose={onClose} title="Sessione Pomodoro">
      <div className="text-center">
        <p className="mb-3 text-sm font-medium uppercase tracking-wide text-neutral-400">{PHASE_LABELS[timer.phase]}</p>
        <p className="mb-4 text-6xl font-semibold tabular-nums text-neutral-900 dark:text-neutral-100">
          {formatTime(timer.secondsLeft)}
        </p>
        <ProgressBar value={progress} className="mb-5" />

        <div className="mb-5 flex justify-center gap-2">
          {!timer.isRunning ? (
            <Button onClick={timer.start}>
              <Play size={16} /> Avvia
            </Button>
          ) : (
            <Button onClick={timer.pause} variant="secondary">
              <Pause size={16} /> Pausa
            </Button>
          )}
          <Button onClick={timer.reset} variant="secondary">
            <RotateCcw size={16} />
          </Button>
          <Button onClick={timer.skip} variant="secondary">
            <SkipForward size={16} />
          </Button>
        </div>

        {timer.phase === 'work' && (
          <Select value={workTaskId} onChange={(e) => setWorkTaskId(e.target.value)}>
            <option value="">Nessun task collegato</option>
            {openTasks.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </Select>
        )}

        <p className="mt-4 text-xs text-neutral-400">
          {timer.completedWorkSessions} sessioni di lavoro completate in questo ciclo
        </p>
      </div>
    </Modal>
  );
}
