import { useEffect, useRef, useState } from 'react';

/**
 * Motore del timer pomodoro. Usa Date.now() come riferimento (non un semplice
 * decremento a intervalli) così il conto alla rovescia resta accurato anche
 * se il tab perde il focus o il browser rallenta i timer in background.
 */
export function usePomodoroTimer({ workMinutes, shortBreakMinutes, longBreakMinutes, sessionsBeforeLongBreak, onPhaseComplete }) {
  const [phase, setPhase] = useState('work'); // 'work' | 'shortBreak' | 'longBreak'
  const [secondsLeft, setSecondsLeft] = useState(workMinutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [completedWorkSessions, setCompletedWorkSessions] = useState(0);
  const endTimeRef = useRef(null);

  const phaseDuration = (p) => {
    if (p === 'work') return workMinutes * 60;
    if (p === 'shortBreak') return shortBreakMinutes * 60;
    return longBreakMinutes * 60;
  };

  // Se l'utente cambia le durate nelle impostazioni mentre il timer è fermo, si aggiorna subito.
  useEffect(() => {
    if (!isRunning) setSecondsLeft(phaseDuration(phase));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, workMinutes, shortBreakMinutes, longBreakMinutes]);

  useEffect(() => {
    if (!isRunning) return undefined;
    endTimeRef.current = Date.now() + secondsLeft * 1000;
    const interval = setInterval(() => {
      const remaining = Math.round((endTimeRef.current - Date.now()) / 1000);
      if (remaining <= 0) {
        setSecondsLeft(0);
        advance(true);
      } else {
        setSecondsLeft(remaining);
      }
    }, 250);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning]);

  function advance(shouldLog) {
    const finishedPhase = phase;
    const durationMinutes = phaseDuration(finishedPhase) / 60;
    setIsRunning(false);
    if (shouldLog) onPhaseComplete?.(finishedPhase, durationMinutes);

    if (finishedPhase === 'work') {
      const nextCount = completedWorkSessions + 1;
      setCompletedWorkSessions(nextCount);
      const nextPhase = nextCount % sessionsBeforeLongBreak === 0 ? 'longBreak' : 'shortBreak';
      setPhase(nextPhase);
      setSecondsLeft(phaseDuration(nextPhase));
    } else {
      setPhase('work');
      setSecondsLeft(phaseDuration('work'));
    }
  }

  return {
    phase,
    secondsLeft,
    isRunning,
    completedWorkSessions,
    totalSeconds: phaseDuration(phase),
    start: () => setIsRunning(true),
    pause: () => setIsRunning(false),
    reset: () => {
      setIsRunning(false);
      setSecondsLeft(phaseDuration(phase));
    },
    skip: () => advance(false),
  };
}
