/** Ogni contenuto pianificato a calendario genera questi 3 task di produzione. */
export const CONTENT_TASK_STAGES = ['Scrittura', 'Produzione', 'Editing'];

/** Costruisce i dati (non ancora creati) dei 3 task legati a un contenuto del calendario. */
export function buildContentTasks({ clientId, date, contentTitle }) {
  return CONTENT_TASK_STAGES.map((stage) => ({
    title: `${stage}: ${contentTitle}`,
    clientId,
    dueDate: date,
  }));
}
