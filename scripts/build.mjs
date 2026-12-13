#!/usr/bin/env node
// Compiles topics/**.md into a single self-contained script that defines window.StatzHelp, plus
// the inline <script> form that gets pasted into Bubble. Same shape as the bubblescripts build
// (repo -> dist -> inline HTML -> own global), minus the bundler: the runtime is one template file
// and the content is data, so there is nothing to resolve and a content repo whose contributors
// are writers is better off with no install step at all.

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readAllTopics, readQuickstart, quickstartPayload, REPO_ROOT } from './content.mjs';
import { LANGS, EXAMPLE_LABELS, QUICKSTART_LABELS } from './templates.mjs';

const DIST = resolve(REPO_ROOT, 'dist');
const OUT = Object.freeze({
  bundle: 'statz-help.js',        // defines window.StatzHelp
  inline: 'statz-help-inline.html', // the same, wrapped for pasting into Bubble
  page: 'statz-help-page.html'    // the standalone public page
});
const CORE_CATALOGUE = resolve(REPO_ROOT, '..', 'core', 'json', 'help_topics.js');
const CORE_PRACTICE = resolve(REPO_ROOT, '..', 'core', 'scripts', 'dev', 'practice-run.mjs');

/** The core catalogue, when it is cloned alongside. Absent is not an error: the bundle still
 *  works, it just cannot report which catalogue it matches or group an index by category. */
async function readCore() {
  try {
    const catalogue = (await import(pathToFileURL(CORE_CATALOGUE).href)).default;
    const categories = {};
    for (const [id, meta] of Object.entries(catalogue.HELP_TOPICS)) categories[id] = meta.category;
    return {
      hash: catalogue.HELP_CATALOGUE_HASH ?? null,
      categories,
      categoryOrder: [...(catalogue.HELP_CATEGORY_ORDER || [])]
    };
  } catch {
    console.warn('[build] core not found alongside this repo; BUILT_AGAINST_HASH and topic '
      + 'categories will be null.');
    return { hash: null, categories: null, categoryOrder: null };
  }
}

const pkg = JSON.parse(await readFile(resolve(REPO_ROOT, 'package.json'), 'utf8'));
const { topics, problems } = await readAllTopics();
// The Quick start (HELP_SYSTEM.md, stage 4) is checked with the topics: one refusal, one list.
const qs = await readQuickstart();
problems.push(...qs.problems);
const { quickstart, problems: qsProblems } = quickstartPayload(qs.steps, qs.images, QUICKSTART_LABELS);
problems.push(...qsProblems);

if (problems.length > 0) {
  console.error('[build] refusing to build, ' + problems.length + ' problem(s):');
  for (const p of problems) console.error('  - ' + p);
  process.exit(1);
}

// Drafts are written but not shipped, which is what lets the core carry all 30 ids while most of
// the prose is still unwritten: the panel asks hasTopic() and simply shows no body.
const published = topics.filter((t) => t.status === 'published');
const drafts = topics.length - published.length;

/** @type {Record<string, Record<string, {title: string, html: string}>>} */
const content = {};
for (const topic of published) {
  content[topic.id] ??= {};
  content[topic.id][topic.lang] = { title: topic.title, html: topic.html };
}

// A topic published in only some languages would silently serve English to the others. The lint
// already refuses a missing FILE; this refuses a missing PUBLICATION.
const partial = Object.entries(content)
  .filter(([, byLang]) => LANGS.some((l) => !byLang[l]))
  .map(([id]) => id);
if (partial.length > 0) {
  console.error('[build] published in some languages only: ' + partial.join(', '));
  process.exit(1);
}

// The examples (HELP_SYSTEM.md, stage 3): the core runs each on the practice data and renders the
// Element's table, so no number is typed here. Page only, so the panel's bundle stays as it was.
// Without the core there are none, and the page shows the four sections, as before.
const examples = await buildExamples();

async function buildExamples() {
  let practice;
  try {
    practice = await import(pathToFileURL(CORE_PRACTICE).href);
  } catch {
    console.warn('[build] core practice data not found alongside this repo; the page will carry no examples.');
    return null;
  }
  const expected = Object.keys(practice.PRACTICE_EXAMPLES).sort();
  const written = [...new Set(published.filter((t) => t.example !== null).map((t) => t.id))].sort();
  // Both ways: an example with no prose is a bare table, and prose with no example has no table.
  const missing = expected.filter((id) => !written.includes(id));
  const extra = written.filter((id) => !expected.includes(id));
  if (missing.length > 0 || extra.length > 0) {
    console.error('[build] example sections out of step with the core\'s PRACTICE_EXAMPLES:'
      + (missing.length ? ' missing in ' + missing.join(', ') + '.' : '')
      + (extra.length ? ' no example in the core for ' + extra.join(', ') + '.' : ''));
    process.exit(1);
  }
  /** @type {Record<string, Record<string, {prose: string, predictors: string[], responses: string[], table: string, sameAs: string | null}>>} */
  const topicsOut = {};
  for (const topic of published.filter((t) => t.example !== null)) {
    const view = practice.practiceExampleView(topic.id, topic.lang);
    topicsOut[topic.id] ??= {};
    topicsOut[topic.id][topic.lang] = { prose: topic.example, ...view };
  }
  return { labels: EXAMPLE_LABELS, topics: topicsOut };
}

const core = await readCore();
const meta = {
  version: pkg.version,
  builtAgainstHash: core.hash,
  categories: core.categories,
  categoryOrder: core.categoryOrder,
  builtAt: new Date().toISOString().slice(0, 10)
};

const template = await readFile(resolve(REPO_ROOT, 'src', 'runtime.template.js'), 'utf8');

// Each substitution is verified to have HAPPENED, not merely to have left no marker behind.
// Checking for a leftover `__CONTENT__` looks equivalent and is not: rename the placeholder in the
// template and the marker is gone, the replace matches nothing, and the build cheerfully ships a
// bundle with no content in it — which is exactly what a mutation of this file produced.
function substitute(text, pattern, value, what) {
  const next = text.replace(pattern, value);
  if (next === text) {
    throw new Error('[build] the ' + what + ' placeholder was not found; runtime.template.js '
      + 'changed shape. Refusing to ship a bundle built from an unsubstituted template.');
  }
  return next;
}

let js = substitute(template, '/*__CONTENT__*/ {}', () => JSON.stringify(content), 'content');
js = substitute(js, /\/\*__META__\*\/ \{[^}]*\}/, () => JSON.stringify(meta), 'meta');

// The bundle is a combination of two differently licensed things: the prose from topics/ (CC BY
// 4.0) and the runtime that serves it (AGPL-3.0). Whoever pastes this file into a page is
// redistributing both, so the file has to say so on its own - a README they never see cannot.
const banner = '/*! statz-help v' + pkg.version + ' | content CC BY 4.0 | code AGPL-3.0 | '
  + 'https://github.com/statz-project/help */';
js = banner + '\n' + js;

await mkdir(DIST, { recursive: true });
await writeFile(resolve(DIST, OUT.bundle), js, 'utf8');

// `</` has to be broken up or the browser ends the script tag early, exactly as bubblescripts does.
const inline = '<script>' + js.replace(/<\//g, '<\\/') + '</script>';
await writeFile(resolve(DIST, OUT.inline), inline, 'utf8');

// The standalone page: the same artifact, plus a browsable index and deep links. Emitted here
// rather than kept as a separate project because it must never drift from the bundle it renders -
// one build, one content set, three outputs.
const pageTemplate = await readFile(resolve(REPO_ROOT, 'src', 'page.template.html'), 'utf8');
let page = substitute(pageTemplate, '/*__RUNTIME__*/', () => js, 'page runtime');
// `</` broken up as in the inline form: the tables carry closing tags.
page = substitute(page, '/*__EXAMPLES__*/ null',
  () => JSON.stringify(examples).replace(/<\//g, '<\\/'), 'page examples');
// The Quick start: page only, as the examples.
page = substitute(page, '/*__QUICKSTART__*/ null',
  () => JSON.stringify(quickstart).replace(/<\//g, '<\\/'), 'page quick start');
await writeFile(resolve(DIST, OUT.page), page, 'utf8');

const ids = Object.keys(content);
console.log('[build] ' + ids.length + ' topic(s) x ' + LANGS.length + ' languages'
  + (drafts > 0 ? ', ' + drafts + ' draft file(s) held back' : '')
  + ', catalogue ' + (meta.builtAgainstHash || 'unknown')
  + ', ' + Math.round(inline.length / 1024) + ' KB inline'
  + ', ' + Math.round(page.length / 1024) + ' KB page'
  + ', ' + (examples ? Object.keys(examples.topics).length : 0) + ' example(s)'
  + ', ' + (quickstart ? quickstart.order.length : 0) + ' quick start step(s)');
console.log('[build] ' + ids.join(', '));

// Last line, in the shape core's build uses: which files to reach for.
console.log('Build OK: dist/' + OUT.bundle + ', dist/' + OUT.inline
  + ' and dist/' + OUT.page);
