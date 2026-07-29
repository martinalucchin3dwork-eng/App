import { useCollection } from '../../hooks/useCollection';
import { COLLECTIONS } from '../../lib/collections';
import { createPomodoroSession } from '../../lib/models';

export function usePomodoroSessions() {
  const { items, loading, upsert, remove } = useCollection(COLLECTIONS.POMODORO_SESSIONS);

  const logSession = ({ durationMinutes, ...data }) => {
    const completedAt = new Date();
    const startedAt = new Date(completedAt.getTime() - durationMinutes * 60000);
    return upsert(
      createPomodoroSession({
        ...data,
        durationMinutes,
        startedAt: startedAt.toISOString(),
        completedAt: completedAt.toISOString(),
      }),
    );
  };

  const deleteSession = (id) => remove(id);

  return { sessions: items, loading, logSession, deleteSession };
}
