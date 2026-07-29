/** Factory functions per le entità dell'app: valori di default coerenti + id univoco. */

function id() {
  return crypto.randomUUID();
}

const now = () => new Date().toISOString();

export function createGoal({
  title,
  description = '',
  dueDate = null,
  status = 'in_progress', // 'in_progress' | 'completed' | 'paused'
} = {}) {
  return {
    id: id(),
    title,
    description,
    dueDate,
    status,
    createdAt: now(),
  };
}

export function createMilestone({ goalId, title, order = 0 } = {}) {
  return {
    id: id(),
    goalId,
    title,
    completed: false,
    order,
    createdAt: now(),
  };
}

export function createHabit({
  title,
  area = '', // etichetta libera per raggruppare nel grafico dashboard: Produttività, Studio, Allenamento...
  frequency = 'daily', // 'daily' | 'weekly'
  daysOfWeek = [0, 1, 2, 3, 4, 5, 6], // 0 = domenica ... 6 = sabato
  reminderTime = null, // 'HH:mm'
} = {}) {
  return {
    id: id(),
    title,
    area,
    frequency,
    daysOfWeek,
    reminderTime,
    createdAt: now(),
  };
}

export function createHabitLog({ habitId, date }) {
  return {
    id: id(),
    habitId,
    date, // 'YYYY-MM-DD'
    completed: true,
  };
}

export function createPomodoroSession({
  workTaskId = null,
  goalId = null,
  type = 'work', // 'work' | 'break'
  durationMinutes,
  startedAt = now(),
  completedAt = null,
}) {
  return {
    id: id(),
    workTaskId,
    goalId,
    type,
    durationMinutes,
    startedAt,
    completedAt,
  };
}

export function createJournalEntry({
  date,
  type = 'daily', // 'daily' | 'weekly'
  promptResponses = [], // [{ prompt, response }]
  freeText = '',
} = {}) {
  return {
    id: id(),
    date,
    type,
    promptResponses,
    freeText,
    createdAt: now(),
  };
}

/** Cliente dell'Area Lavoro. Comunicazione Social Crimini è un cliente con isOwnBrand:true. */
export function createClient({
  id: presetId,
  name,
  color = '#2563eb',
  isOwnBrand = false,
  checklistItems = [], // [{ id, title }] — template ricorrente mensile
} = {}) {
  return {
    id: presetId ?? id(),
    name,
    color,
    isOwnBrand,
    checklistItems,
    createdAt: now(),
  };
}

export function createChecklistItem({ title }) {
  return { id: id(), title };
}

/** Task dell'Area Lavoro: sempre legato a un cliente o alla pseudo-area "organizzazione-interna". */
export function createWorkTask({
  title,
  status = 'pending', // 'pending' | 'completed'
  dueDate = null,
  clientId,
  delegableTo = '', // nome libero della persona a cui si può delegare; vuoto = non delegabile
  delegated = false,
  urgent = false,
  important = false,
  month = null, // 'yyyy-MM': valorizzato per i task generati dalla checklist template
  sourceChecklistItemId = null,
} = {}) {
  return {
    id: id(),
    title,
    status,
    dueDate,
    clientId,
    delegableTo,
    delegated,
    urgent,
    important,
    month,
    sourceChecklistItemId,
    completedAt: null,
    createdAt: now(),
  };
}

/** Post social pianificato per un cliente (o Crimini Social) in una data del calendario mensile. */
export function createSocialPost({ clientId, date, title, notes = '' } = {}) {
  return {
    id: id(),
    clientId,
    date, // 'yyyy-MM-dd'
    title,
    notes,
    createdAt: now(),
  };
}

/** Voce del tracking allenamenti (Area Personale — Corpo). */
export function createWorkoutEntry({
  date,
  type = '', // Es. Palestra, Corsa, Yoga...
  durationMinutes = null,
  notes = '',
} = {}) {
  return {
    id: id(),
    date,
    type,
    durationMinutes,
    notes,
    createdAt: now(),
  };
}

/** Messaggio della chat companion locale (Area Personale — Mente e Anima). */
export function createCompanionMessage({ role, text }) {
  return {
    id: id(),
    role, // 'user' | 'companion'
    text,
    createdAt: now(),
  };
}
