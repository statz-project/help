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
