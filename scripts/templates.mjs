// The contract that keeps the help short and actionable: every topic answers the same four
// questions, in the same order, in every language. A topic that grows a fifth section, drops one,
// or reorders them fails the lint — which is the whole point of fixing the template rather than
// trusting each author to stay brief.
//
// Two shapes, because a test and a concept do not answer the same four questions. Which one a
// topic uses is declared in its front matter (`template:`) so this repo lints on its own, and is
// cross-checked against the core's `category` by test/sync.test.mjs when the core is cloned
// alongside.

export const LANGS = Object.freeze(['pt_br', 'en_us', 'es_es']);

export const TEMPLATES = Object.freeze({
  method: Object.freeze({
    pt_br: Object.freeze([
      'O que este teste responde',
      'O que a hipótese nula afirma',
      'Como ler o p-valor aqui',
      'Quando desconfiar'
    ]),
    en_us: Object.freeze([
      'What this test answers',
      'What the null hypothesis claims',
      'How to read the p-value here',
      'When to be suspicious'
    ]),
    es_es: Object.freeze([
      'Qué responde esta prueba',
      'Qué afirma la hipótesis nula',
      'Cómo leer el valor p aquí',
      'Cuándo desconfiar'
    ])
  }),
  concept: Object.freeze({
    pt_br: Object.freeze([
      'O que é',
      'Como ler aqui',
      'Equívoco comum',
      'Quando desconfiar'
    ]),
    en_us: Object.freeze([
      'What it is',
      'How to read it here',
      'Common misreading',
      'When to be suspicious'
    ]),
    es_es: Object.freeze([
      'Qué es',
      'Cómo leerlo aquí',
      'Error común',
      'Cuándo desconfiar'
    ])
  })
});

/** Core categories that map onto each template shape. Checked by the sync test. */
export const CATEGORY_TEMPLATE = Object.freeze({
  method: 'method',
  posthoc: 'method',
  concept: 'concept',
  descriptive: 'concept'
});

export const STATUSES = Object.freeze(['published', 'draft']);

/**
 * The fifth section of every topic: how to read its example, the practice spreadsheet's table,
 * which the build renders below it (dev-docs/HELP_SYSTEM.md, stages 3 and 5). Only the standalone
 * page shows it; the panel's bundle keeps the four sections. The lint requires it in every topic,
 * and the core's PRACTICE_EXAMPLES must name the same topics, checked where it is cloned alongside.
 */
export const EXAMPLE_SECTION = Object.freeze({
  pt_br: 'Exemplo com a planilha de prática',
  en_us: 'Example with the practice spreadsheet',
  es_es: 'Ejemplo con la hoja de práctica'
});

/** The page's words around an example: the roles as the app names them, the link to the method
 *  whose table a concept reads (stage 5), and the link to the Practice section (shown only when
 *  embedded in the app, where that section exists). */
export const EXAMPLE_LABELS = Object.freeze({
  pt_br: Object.freeze({
    heading: EXAMPLE_SECTION.pt_br, predictor: 'Preditora', predictors: 'Preditoras',
    response: 'Resposta', responses: 'Respostas',
    sameAs: 'A mesma tabela, lida pelo método:',
    practice: 'Baixe a planilha de prática e repita a análise'
  }),
  en_us: Object.freeze({
    heading: EXAMPLE_SECTION.en_us, predictor: 'Predictor', predictors: 'Predictors',
    response: 'Response', responses: 'Responses',
    sameAs: 'The same table, read for the method:',
    practice: 'Download the practice spreadsheet and repeat the analysis'
  }),
  es_es: Object.freeze({
    heading: EXAMPLE_SECTION.es_es, predictor: 'Predictora', predictors: 'Predictoras',
    response: 'Respuesta', responses: 'Respuestas',
    sameAs: 'La misma tabla, leída por el método:',
    practice: 'Descarga la hoja de práctica y repite el análisis'
  })
});

/**
 * The Quick start (dev-docs/HELP_SYSTEM.md, stage 4): numbered steps, read in order on one screen,
 * then the AI block, unnumbered. Each id is a directory of quickstart/, one file per language, and
 * the order here is the order on the page. The lint refuses a directory that is not listed and a
 * listed id with no directory.
 */
export const QUICKSTART_STEPS = Object.freeze([
  'project', 'import', 'variables', 'file', 'element', 'options', 'help', 'export'
]);
export const QUICKSTART_AFTER = Object.freeze(['ai']);

/** A step is two to four sentences; the AI block lists its features. Word caps, so the Quick
 *  start stays a start and not a manual. */
export const QUICKSTART_WORDS = Object.freeze({ step: 120, after: 170 });

/** The page's own words around the steps: the subtitle and the index heading, the intro card and
 *  its link to the Practice section (shown only when embedded in the app). */
export const QUICKSTART_LABELS = Object.freeze({
  pt_br: Object.freeze({
    subtitle: 'Primeiros passos no Stat-z', index: 'Passos',
    intro: 'Oito passos, de um projeto vazio a um relatório pronto para entregar. Para acompanhar com dados de verdade, use a planilha de prática no passo 2.',
    practice: 'Baixe a planilha de prática'
  }),
  en_us: Object.freeze({
    subtitle: 'Getting started with Stat-z', index: 'Steps',
    intro: 'Eight steps, from an empty project to a report you can hand in. To follow along with real data, use the practice spreadsheet at step 2.',
    practice: 'Download the practice spreadsheet'
  }),
  es_es: Object.freeze({
    subtitle: 'Primeros pasos en Stat-z', index: 'Pasos',
    intro: 'Ocho pasos, de un proyecto vacío a un informe listo para entregar. Para seguirlos con datos reales, use la hoja de práctica en el paso 2.',
    practice: 'Descargue la hoja de práctica'
  })
});
