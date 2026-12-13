// Reads and validates the topic files. Shared by the build and by the lint test on purpose: the
// build must refuse exactly what the test refuses, or the test stops meaning anything.

import { readdir, readFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  TEMPLATES, LANGS, STATUSES, EXAMPLE_SECTION, QUICKSTART_STEPS, QUICKSTART_AFTER, QUICKSTART_WORDS
} from './templates.mjs';
import { renderMarkdown } from './markdown.mjs';

export const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const TOPICS_DIR = resolve(REPO_ROOT, 'topics');
export const QUICKSTART_DIR = resolve(REPO_ROOT, 'quickstart');

/**
 * Front matter is a flat `key: value` block between two `---` lines. No nesting, no lists — the
 * fields are an id, a language and three enums, and a real YAML parser would be a dependency
 * bought to read five strings.
 * @param {string} text
 * @param {string} where
 */
function parseFrontMatter(text, where) {
  const normalized = text.replace(/^﻿/, '').replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) throw new Error(where + ': missing front matter');
  const end = normalized.indexOf('\n---\n', 3);
  if (end === -1) throw new Error(where + ': front matter is not closed');
  const meta = {};
  for (const line of normalized.slice(4, end).split('\n')) {
    if (line.trim() === '') continue;
    const colon = line.indexOf(':');
    if (colon === -1) throw new Error(where + ': front matter line is not "key: value": ' + line);
    meta[line.slice(0, colon).trim()] = line.slice(colon + 1).trim();
  }
  return { meta, body: normalized.slice(end + 5) };
}

const REQUIRED_FIELDS = ['id', 'lang', 'title', 'template', 'status'];

/**
 * One topic file, parsed, rendered and checked against its template.
 * @returns {{topic: any, problems: string[]}}
 */
export function parseTopic(text, expectedId, expectedLang, where) {
  const problems = [];
  const { meta, body } = parseFrontMatter(text, where);

  for (const field of REQUIRED_FIELDS) {
    if (!meta[field]) problems.push(where + ': front matter is missing "' + field + '"');
  }
  if (meta.id && meta.id !== expectedId) {
    problems.push(where + ': front matter id "' + meta.id + '" does not match its directory');
  }
  if (meta.lang && meta.lang !== expectedLang) {
    problems.push(where + ': front matter lang "' + meta.lang + '" does not match its filename');
  }
  if (meta.status && !STATUSES.includes(meta.status)) {
    problems.push(where + ': unknown status "' + meta.status + '"');
  }
  if (meta.template && !TEMPLATES[meta.template]) {
    problems.push(where + ': unknown template "' + meta.template + '"');
  }

  let rendered = { html: '', sections: [] };
  try {
    rendered = renderMarkdown(body, where);
  } catch (err) {
    problems.push(String(err.message));
  }

  // The template contract: same four questions, same order, every language, then one more, last:
  // how to read its example (EXAMPLE_SECTION). Every topic has it since stage 5; readAllTopics
  // refuses a topic without it (checkExample), so a probe here can still be four sections.
  const expected = TEMPLATES[meta.template]?.[expectedLang];
  const exampleHeading = EXAMPLE_SECTION[expectedLang];
  const hasExample = !!expected
    && rendered.sections.length === expected.length + 1
    && rendered.sections[expected.length] === exampleHeading;
  if (expected) {
    const got = hasExample ? rendered.sections.slice(0, -1) : rendered.sections;
    if (got.length !== expected.length || got.some((s, i) => s !== expected[i])) {
      problems.push(where + ': sections must be exactly [' + expected.join(' | ') + '], got ['
        + got.join(' | ') + ']');
    }
  }
  // A heading with nothing under it passes the section check and helps nobody.
  if (/<h2>[^<]*<\/h2>\s*(<h2>|$)/.test(rendered.html)) {
    problems.push(where + ': a section has a heading but no content');
  }

  // The example's prose leaves the topic's html: the panel shows the four sections only, and the
  // page renders the example itself, under a heading of its own.
  let html = rendered.html;
  let example = null;
  if (hasExample) {
    const marker = '<h2>' + exampleHeading + '</h2>';
    const at = html.lastIndexOf(marker);
    example = html.slice(at + marker.length);
    html = html.slice(0, at);
  }

  return {
    topic: {
      id: expectedId, lang: expectedLang, title: meta.title || expectedId,
      template: meta.template, status: meta.status, html, example
    },
    problems
  };
}

/**
 * Every topic ends with its example (dev-docs/HELP_SYSTEM.md, stage 5): the 30 have one, and a new
 * topic without it would be the one page with a bare idea and no table.
 * @returns {string[]} problems
 */
export function checkExample(topic, where) {
  return topic.example === null
    ? [where + ': the topic must end with its example section, "' + EXAMPLE_SECTION[topic.lang] + '"']
    : [];
}

/**
 * Every topic file in the repo.
 * @returns {Promise<{topics: any[], problems: string[], ids: string[]}>}
 */
export async function readAllTopics() {
  const problems = [];
  const topics = [];
  let dirs = [];
  try {
    dirs = (await readdir(TOPICS_DIR, { withFileTypes: true }))
      .filter((e) => e.isDirectory()).map((e) => e.name).sort();
  } catch {
    return { topics, problems: ['topics/ directory not found'], ids: [] };
  }

  for (const id of dirs) {
    const files = (await readdir(resolve(TOPICS_DIR, id))).filter((f) => f.endsWith('.md')).sort();
    const langs = files.map((f) => f.replace(/\.md$/, ''));
    for (const lang of langs) {
      if (!LANGS.includes(lang)) {
        problems.push('topics/' + id + '/' + lang + '.md: unknown language');
      }
    }
    // A topic present in one language and not the others reads as English on a Portuguese page.
    for (const lang of LANGS) {
      if (!langs.includes(lang)) problems.push('topics/' + id + ': missing ' + lang + '.md');
    }
    for (const lang of langs.filter((l) => LANGS.includes(l))) {
      const where = 'topics/' + id + '/' + lang + '.md';
      const text = await readFile(resolve(TOPICS_DIR, id, lang + '.md'), 'utf8');
      const result = parseTopic(text, id, lang, where);
      problems.push(...result.problems, ...checkExample(result.topic, where));
      topics.push(result.topic);
    }
  }
  return { topics, problems, ids: dirs };
}

// ---------------------------------------------------------------------------
// The Quick start (dev-docs/HELP_SYSTEM.md, stage 4): one file per step and language, prose only.
// ---------------------------------------------------------------------------

const STEP_FIELDS = ['id', 'lang', 'title', 'status'];

/** Words in rendered prose, tags left out. */
export const countWords = (html) => html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;

/**
 * One step file: front matter (id, lang, title, status) and a body of paragraphs and lists. No
 * heading: the page titles each card with the step's title, and a step with sections is a topic.
 * @returns {{step: any, problems: string[]}}
 */
export function parseStep(text, expectedId, expectedLang, where) {
  const problems = [];
  const { meta, body } = parseFrontMatter(text, where);
  for (const field of STEP_FIELDS) {
    if (!meta[field]) problems.push(where + ': front matter is missing "' + field + '"');
  }
  if (meta.id && meta.id !== expectedId) {
    problems.push(where + ': front matter id "' + meta.id + '" does not match its directory');
  }
  if (meta.lang && meta.lang !== expectedLang) {
    problems.push(where + ': front matter lang "' + meta.lang + '" does not match its filename');
  }
  if (meta.status && !STATUSES.includes(meta.status)) {
    problems.push(where + ': unknown status "' + meta.status + '"');
  }
  let rendered = { html: '', sections: [] };
  try {
    rendered = renderMarkdown(body, where);
  } catch (err) {
    problems.push(String(err.message));
  }
  if (rendered.sections.length > 0) problems.push(where + ': a step has no headings; its title is the card\'s');
  if (!rendered.html) problems.push(where + ': the step is empty');
  const cap = QUICKSTART_AFTER.includes(expectedId) ? QUICKSTART_WORDS.after : QUICKSTART_WORDS.step;
  const words = countWords(rendered.html);
  if (words > cap) problems.push(where + ': ' + words + ' words (limit ' + cap + '). A start, not a manual.');
  return {
    step: { id: expectedId, lang: expectedLang, title: meta.title || expectedId, status: meta.status, html: rendered.html },
    problems
  };
}

/**
 * The images, one per step and language, kept in Bubble's storage: only their URLs and alt texts
 * live here (quickstart/images.json). Every entry must name a step, a language, an https URL and
 * an alt text; a step may have none.
 * @returns {string[]} problems
 */
export function checkImages(images, where = 'quickstart/images.json') {
  const problems = [];
  if (!images || typeof images !== 'object' || Array.isArray(images)) return [where + ': must be an object'];
  const ids = [...QUICKSTART_STEPS, ...QUICKSTART_AFTER];
  for (const [id, byLang] of Object.entries(images)) {
    if (!ids.includes(id)) { problems.push(where + ': unknown step "' + id + '"'); continue; }
    for (const [lang, image] of Object.entries(byLang || {})) {
      const at = where + ' ' + id + '/' + lang;
      if (!LANGS.includes(lang)) { problems.push(at + ': unknown language'); continue; }
      if (!image || !/^https:\/\/\S+$/.test(image.src || '')) problems.push(at + ': src must be an https URL');
      if (!image || !String(image.alt || '').trim()) problems.push(at + ': alt text is required');
    }
  }
  return problems;
}

/**
 * Every step file, in page order, with its images.
 * @returns {Promise<{steps: any[], images: any, problems: string[]}>}
 */
export async function readQuickstart() {
  const problems = [];
  const steps = [];
  const ids = [...QUICKSTART_STEPS, ...QUICKSTART_AFTER];
  let dirs;
  try {
    dirs = (await readdir(QUICKSTART_DIR, { withFileTypes: true }))
      .filter((e) => e.isDirectory()).map((e) => e.name);
  } catch {
    return { steps, images: {}, problems: ['quickstart/ directory not found'] };
  }
  for (const dir of dirs) {
    if (!ids.includes(dir)) problems.push('quickstart/' + dir + ': not a step in QUICKSTART_STEPS or QUICKSTART_AFTER');
  }
  for (const id of ids) {
    if (!dirs.includes(id)) { problems.push('quickstart/' + id + ': missing'); continue; }
    const files = (await readdir(resolve(QUICKSTART_DIR, id))).filter((f) => f.endsWith('.md'));
    for (const f of files) {
      if (!LANGS.includes(f.replace(/\.md$/, ''))) problems.push('quickstart/' + id + '/' + f + ': unknown language');
    }
    for (const lang of LANGS) {
      const where = 'quickstart/' + id + '/' + lang + '.md';
      if (!files.includes(lang + '.md')) { problems.push('quickstart/' + id + ': missing ' + lang + '.md'); continue; }
      const result = parseStep(await readFile(resolve(QUICKSTART_DIR, id, lang + '.md'), 'utf8'), id, lang, where);
      problems.push(...result.problems);
      steps.push(result.step);
    }
  }
  let images = {};
  try {
    images = JSON.parse(await readFile(resolve(QUICKSTART_DIR, 'images.json'), 'utf8'));
  } catch (err) {
    problems.push('quickstart/images.json: ' + (err.code === 'ENOENT' ? 'missing' : 'not valid JSON'));
  }
  problems.push(...checkImages(images));
  return { steps, images, problems };
}

/**
 * What the page carries: the steps in order, each with its title, html and image per language.
 * Drafts are held back; a step that is published in some languages only is a problem, as a topic.
 * @returns {{quickstart: any, problems: string[]}}
 */
export function quickstartPayload(steps, images, labels) {
  const problems = [];
  const order = [...QUICKSTART_STEPS, ...QUICKSTART_AFTER];
  const byId = {};
  for (const step of steps.filter((s) => s.status === 'published')) {
    (byId[step.id] ??= {})[step.lang] = {
      title: step.title, html: step.html, image: images[step.id]?.[step.lang] ?? null
    };
  }
  for (const [id, byLang] of Object.entries(byId)) {
    if (LANGS.some((l) => !byLang[l])) problems.push('quickstart/' + id + ': published in some languages only');
  }
  const shown = order.filter((id) => byId[id]);
  if (shown.length === 0) return { quickstart: null, problems };
  return {
    quickstart: {
      labels,
      order: shown,
      numbered: Object.fromEntries(shown.map((id) => [id, QUICKSTART_STEPS.includes(id)])),
      steps: byId
    },
    problems
  };
}
