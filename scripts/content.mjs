// Reads and validates the topic files. Shared by the build and by the lint test on purpose: the
// build must refuse exactly what the test refuses, or the test stops meaning anything.

import { readdir, readFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TEMPLATES, LANGS, STATUSES } from './templates.mjs';
import { renderMarkdown } from './markdown.mjs';

export const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const TOPICS_DIR = resolve(REPO_ROOT, 'topics');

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

  // The template contract: same four questions, same order, every language.
  const expected = TEMPLATES[meta.template]?.[expectedLang];
  if (expected) {
    const got = rendered.sections;
    if (got.length !== expected.length || got.some((s, i) => s !== expected[i])) {
      problems.push(where + ': sections must be exactly [' + expected.join(' | ') + '], got ['
        + got.join(' | ') + ']');
    }
  }
  // A heading with nothing under it passes the section check and helps nobody.
  if (/<h2>[^<]*<\/h2>\s*(<h2>|$)/.test(rendered.html)) {
    problems.push(where + ': a section has a heading but no content');
  }

  return {
    topic: {
      id: expectedId, lang: expectedLang, title: meta.title || expectedId,
      template: meta.template, status: meta.status, html: rendered.html
    },
    problems
  };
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
      problems.push(...result.problems);
      topics.push(result.topic);
    }
  }
  return { topics, problems, ids: dirs };
}
