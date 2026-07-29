import { Document, Packer, Paragraph, HeadingLevel, TextRun } from 'docx';
import { format } from 'date-fns';
import { it } from 'date-fns/locale';

function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/**
 * Genera un file Word (.docx) con tutti i task passati come checklist,
 * raggruppati per data di pubblicazione in ordine di urgenza (i più
 * imminenti per primi). Ogni riga mostra titolo task e cliente; la data
 * è il titolo del gruppo a cui la riga appartiene.
 */
export async function exportTasksDocx(tasks, clientById) {
  const sorted = [...tasks].sort((a, b) => {
    if (!a.dueDate && !b.dueDate) return 0;
    if (!a.dueDate) return 1;
    if (!b.dueDate) return -1;
    return a.dueDate.localeCompare(b.dueDate);
  });

  const children = [
    new Paragraph({ text: 'Task da fare', heading: HeadingLevel.TITLE }),
    new Paragraph({
      text: `Generato il ${format(new Date(), 'd MMMM yyyy', { locale: it })}`,
      spacing: { after: 300 },
    }),
  ];

  let currentGroup = null;
  for (const task of sorted) {
    const groupLabel = task.dueDate
      ? capitalize(format(new Date(task.dueDate), 'EEEE d MMMM yyyy', { locale: it }))
      : 'Senza data';

    if (groupLabel !== currentGroup) {
      currentGroup = groupLabel;
      children.push(
        new Paragraph({
          text: groupLabel,
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 300, after: 150 },
        }),
      );
    }

    const clientName = clientById[task.clientId]?.name ?? 'Senza cliente';
    children.push(
      new Paragraph({
        children: [
          new TextRun({ text: '☐  ' }),
          new TextRun({ text: task.title, bold: true }),
          new TextRun({ text: `  —  Cliente: ${clientName}` }),
        ],
        spacing: { after: 100 },
      }),
    );
  }

  const doc = new Document({ sections: [{ children }] });
  const blob = await Packer.toBlob(doc);

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `task-da-fare-${format(new Date(), 'yyyy-MM-dd')}.docx`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
