export const DAILY_PROMPTS = [
  'Cosa ho fatto bene oggi?',
  'Per cosa sono grato/a oggi?',
  "Cos'è stato difficile e cosa ho imparato?",
  'Qual è la priorità di domani?',
];

export const WEEKLY_PROMPTS = [
  'Quali sono stati i successi di questa settimana?',
  'Cosa non ha funzionato, e perché?',
  'Su cosa voglio concentrarmi la prossima settimana?',
  'Come mi sono sentito/a in generale?',
];

export function promptsForType(type) {
  return type === 'weekly' ? WEEKLY_PROMPTS : DAILY_PROMPTS;
}
