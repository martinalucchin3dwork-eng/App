/**
 * Motore di risposte locale per il companion di "Mente e Anima": nessuna IA
 * reale, nessuna chiamata esterna. Sceglie una risposta di supporto in base
 * a semplici parole chiave nel messaggio, con un pool generico di ripiego.
 */
const CATEGORIES = [
  {
    keywords: ['stanc', 'esaust', 'sfinit', 'sonno'],
    responses: [
      "Sembra che tu abbia dato tanto. È normale sentirsi stanchi — cosa potresti fare adesso per ricaricarti, anche solo un po'?",
      'La stanchezza è un segnale, non una debolezza. Cosa ti ha prosciugato di più oggi?',
      'Va bene rallentare. Di cosa hai bisogno in questo momento per sentirti un po\' meglio?',
    ],
  },
  {
    keywords: ['stress', 'ansi', 'preoccup', 'nervos', 'panico'],
    responses: [
      'Capisco, sembra pesante. Qual è la cosa più urgente che ti preoccupa adesso?',
      'Non devi risolvere tutto subito — cosa puoi davvero controllare in questo momento?',
      'Quello che senti conta. Cosa ti aiuterebbe a sentirti anche solo un po\' più leggero ora?',
    ],
  },
  {
    keywords: ['trist', 'giù', 'demoral', 'scoraggi', 'delus', 'solo'],
    responses: [
      'Mi dispiace che tu ti senta così. Sono qui e ti ascolto — vuoi dirmi di più su cosa è successo?',
      'È giusto sentirsi giù ogni tanto. Cosa ti farebbe sentire anche solo un po\' più sostenuto adesso?',
      'Grazie per avermelo detto. Cosa vorresti che succedesse da qui in poi?',
    ],
  },
  {
    keywords: ['orgogli', 'felice', 'content', 'ottim', 'grande', 'riuscit'],
    responses: [
      'Che bello sentirlo! Cosa ha reso questo momento così positivo per te?',
      'Sono davvero contento per te. Come vuoi riconoscere questo risultato?',
      'Ottimo lavoro. Cosa hai imparato su te stesso da questo successo?',
    ],
  },
  {
    keywords: ['bloccat', 'non so', 'confus', 'incastrat', 'boh'],
    responses: [
      'Sentirsi bloccati è frustrante. Qual è il primo piccolo passo, anche minuscolo, che potresti provare?',
      'A volte non serve vedere tutta la strada, solo il prossimo passo. Cosa proveresti a fare per primo?',
      'Va bene non avere subito la risposta. Cosa succederebbe se procedessi per piccoli tentativi?',
    ],
  },
];

const FALLBACK_RESPONSES = [
  'Ti ascolto. Vuoi raccontarmi qualcosa in più?',
  'Grazie per averlo condiviso. Come ti fa sentire, a pensarci ora?',
  'Sono qui per te. Cosa ti aiuterebbe di più in questo momento?',
  'Capisco. Cosa vorresti che succedesse da qui in avanti?',
  "Apprezzo che tu l'abbia condiviso con me. Cosa ti passa per la mente adesso?",
];

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

export function generateCompanionReply(userText) {
  const lower = userText.toLowerCase();
  for (const category of CATEGORIES) {
    if (category.keywords.some((k) => lower.includes(k))) {
      return pickRandom(category.responses);
    }
  }
  return pickRandom(FALLBACK_RESPONSES);
}
