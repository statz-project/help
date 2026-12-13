import test from "node:test";
import assert from "node:assert/strict";
import { readAllTopics, parseTopic } from "../scripts/content.mjs";
import { renderMarkdown } from "../scripts/markdown.mjs";
import { TEMPLATES, LANGS } from "../scripts/templates.mjs";

const { topics, problems, ids } = await readAllTopics();

// ---------------------------------------------------------------------------
// The repo as it stands.
// ---------------------------------------------------------------------------

test("every topic file parses, renders and matches its template", () => {
  assert.deepEqual(problems, [], problems.join('\n'));
  assert.ok(ids.length > 0, 'no topics found');
});

test("every topic exists in all three languages", () => {
  for (const id of ids) {
    const langs = topics.filter((t) => t.id === id).map((t) => t.lang).sort();
    assert.deepEqual(langs, [...LANGS].sort(), id + ' is not complete');
  }
});

// "Short and actionable" was the agreed depth, and depth is the one property a template cannot
// enforce on its own: four headings with four essays under them satisfies every other check here.
test("the prose stays short", () => {
  const LIMIT = 500;
  for (const topic of topics) {
    for (const [, paragraph] of topic.html.matchAll(/<p>(.*?)<\/p>/g)) {
      assert.ok(paragraph.length <= LIMIT,
        topic.id + '/' + topic.lang + ': a paragraph runs to ' + paragraph.length
        + ' characters (limit ' + LIMIT + '). Help that long stops being read.');
    }
  }
});

test("no topic leaks raw HTML into the bundle", () => {
  for (const topic of topics) {
    // Everything authored is escaped; the only tags present are the ones the renderer emits.
    const tags = [...topic.html.matchAll(/<\/?([a-z0-9]+)/gi)].map((m) => m[1].toLowerCase());
    for (const tag of tags) {
      assert.ok(['p', 'h2', 'ul', 'li', 'strong', 'em', 'code'].includes(tag),
        topic.id + '/' + topic.lang + ' emitted an unexpected <' + tag + '>');
    }
  }
});

// ---------------------------------------------------------------------------
// The guards themselves must be able to fail, or they prove nothing.
// ---------------------------------------------------------------------------

const frontMatter = (over = {}) => {
  const meta = { id: 'anova', lang: 'pt_br', title: 'ANOVA', template: 'method', status: 'published', ...over };
  return '---\n' + Object.entries(meta).map(([k, v]) => k + ': ' + v).join('\n') + '\n---\n\n';
};
const body = (headings) => headings.map((h) => '## ' + h + '\n\nTexto.\n').join('\n');
const sections = TEMPLATES.method.pt_br;
const check = (text) => parseTopic(text, 'anova', 'pt_br', 'probe').problems;

test("a well-formed topic produces no problems", () => {
  assert.deepEqual(check(frontMatter() + body(sections)), []);
});

test("a missing, extra, renamed or reordered section is caught", () => {
  const swapped = [sections[1], sections[0], sections[2], sections[3]];
  for (const [name, headings] of [
    ['missing', sections.slice(0, 3)],
    ['extra', [...sections, 'Bônus']],
    ['renamed', [...sections.slice(0, 3), 'Cuidados']],
    ['reordered', swapped]
  ]) {
    const found = check(frontMatter() + body(headings));
    assert.equal(found.length, 1, name + ' should be reported once, got: ' + found.join(' / '));
    assert.match(found[0], /sections must be exactly/);
  }
});

test("a heading with no content under it is caught", () => {
  const text = frontMatter() + '## ' + sections[0] + '\n\n## ' + sections[1]
    + '\n\nTexto.\n\n## ' + sections[2] + '\n\nTexto.\n\n## ' + sections[3] + '\n\nTexto.\n';
  assert.ok(check(text).some((p) => /heading but no content/.test(p)), check(text).join(' / '));
});

test("front matter that contradicts the file's own path is caught", () => {
  assert.ok(check(frontMatter({ id: 'tStudent' }) + body(sections))
    .some((p) => /does not match its directory/.test(p)));
  assert.ok(check(frontMatter({ lang: 'en_us' }) + body(sections))
    .some((p) => /does not match its filename/.test(p)));
  assert.ok(check(frontMatter({ status: 'ready' }) + body(sections))
    .some((p) => /unknown status/.test(p)));
  assert.ok(check(frontMatter({ template: 'essay' }) + body(sections))
    .some((p) => /unknown template/.test(p)));
});

test("a topic using the wrong template shape for its language is caught", () => {
  // `concept` sections under a `method` topic: each heading exists, none of them belongs here.
  const found = check(frontMatter() + body(TEMPLATES.concept.pt_br));
  assert.ok(found.some((p) => /sections must be exactly/.test(p)), found.join(' / '));
});

// ---------------------------------------------------------------------------
// The renderer: a strict subset, and strict about it.
// ---------------------------------------------------------------------------

test("the renderer supports exactly the subset the template needs", () => {
  const { html, sections: got } = renderMarkdown(
    '## Um\n\nCom **negrito**, *itálico* e `p_value`.\n\n- a\n- b\n', 'probe');
  assert.deepEqual(got, ['Um']);
  assert.equal(html,
    '<h2>Um</h2><p>Com <strong>negrito</strong>, <em>itálico</em> e <code>p_value</code>.</p>'
    + '<ul><li>a</li><li>b</li></ul>');
});

test("the renderer escapes authored text instead of trusting it", () => {
  assert.equal(renderMarkdown('Um <script>alert(1)</script> perdido & solto', 'probe').html,
    '<p>Um &lt;script&gt;alert(1)&lt;/script&gt; perdido &amp; solto</p>');
});

test("a number in prose is not mistaken for a code span", () => {
  // The regression this guards: an index-based placeholder turned "em 3 grupos" into a <code>.
  const { html } = renderMarkdown('Compara `alpha` em 3 grupos e 0 casos.', 'probe');
  assert.equal(html, '<p>Compara <code>alpha</code> em 3 grupos e 0 casos.</p>');
});

test("the renderer refuses what it cannot render", () => {
  for (const bad of ['| a | b |', '### fundo', '```js', '> citação', '1. primeiro']) {
    assert.throws(() => renderMarkdown(bad, 'probe'), /probe:/, 'accepted: ' + bad);
  }
  assert.throws(() => renderMarkdown('tem `um aberto', 'probe'), /Unbalanced code/);
  assert.throws(() => renderMarkdown('tem *um aberto', 'probe'), /Unbalanced emphasis/);
});

// ---------------------------------------------------------------------------
// The example section (dev-docs/HELP_SYSTEM.md, stages 3 and 5): every topic's fifth.
// ---------------------------------------------------------------------------

import { EXAMPLE_SECTION } from "../scripts/templates.mjs";

test("a topic ends with its example section, which leaves the panel's html", () => {
  const text = frontMatter() + body([...sections, EXAMPLE_SECTION.pt_br]);
  const { topic, problems: found } = parseTopic(text, 'anova', 'pt_br', 'probe');
  assert.deepEqual(found, []);
  assert.equal(topic.example, '<p>Texto.</p>');
  assert.ok(!topic.html.includes(EXAMPLE_SECTION.pt_br), 'the panel would show the example prose with no table');
  assert.equal((topic.html.match(/<h2>/g) || []).length, 4);
  assert.equal(parseTopic(frontMatter() + body(sections), 'anova', 'pt_br', 'probe').topic.example, null);
});

test("the example section is refused out of place, or in another language", () => {
  for (const [name, text] of [
    ['first', frontMatter() + body([EXAMPLE_SECTION.pt_br, ...sections])],
    ['English heading', frontMatter() + body([...sections, EXAMPLE_SECTION.en_us])],
    ['twice', frontMatter() + body([...sections, EXAMPLE_SECTION.pt_br, EXAMPLE_SECTION.pt_br])]
  ]) {
    assert.ok(check(text).some((p) => /sections must be exactly/.test(p)), name + ' was accepted');
  }
});

test("an example's prose stays short, quotes no result and leaks no HTML", () => {
  const withExample = topics.filter((t) => t.example !== null);
  assert.ok(withExample.length > 0, 'no topic has an example');
  for (const topic of withExample) {
    for (const [, paragraph] of topic.example.matchAll(/<p>(.*?)<\/p>/g)) {
      assert.ok(paragraph.length <= 500, topic.id + '/' + topic.lang + ': ' + paragraph.length + ' characters');
      // The table carries the numbers; prose quoting them goes wrong when the data change.
      assert.ok(!/\d[.,]\d|<\s*0|p\s*[=<]/.test(paragraph), topic.id + '/' + topic.lang + ' quotes a result: ' + paragraph);
    }
    const tags = [...topic.example.matchAll(/<\/?([a-z0-9]+)/gi)].map((m) => m[1].toLowerCase());
    for (const tag of tags) assert.ok(['p', 'ul', 'li', 'strong', 'em', 'code'].includes(tag), topic.id + ': <' + tag + '>');
  }
});

// ---------------------------------------------------------------------------
// The Quick start (dev-docs/HELP_SYSTEM.md, stage 4).
// ---------------------------------------------------------------------------

import { readQuickstart, parseStep, checkImages, quickstartPayload, countWords } from "../scripts/content.mjs";
import { QUICKSTART_STEPS, QUICKSTART_AFTER, QUICKSTART_WORDS, QUICKSTART_LABELS } from "../scripts/templates.mjs";

const qs = await readQuickstart();
const stepFile = (body, { id = 'project', lang = 'en_us', title = 'Create a project', status = 'published' } = {}) =>
  '---\nid: ' + id + '\nlang: ' + lang + '\ntitle: ' + title + '\nstatus: ' + status + '\n---\n\n' + body + '\n';

test("every Quick start step parses, in every language, in the declared order", () => {
  assert.deepEqual(qs.problems, [], qs.problems.join('\n'));
  const ids = [...new Set(qs.steps.map((s) => s.id))];
  assert.deepEqual(ids, [...QUICKSTART_STEPS, ...QUICKSTART_AFTER]);
  for (const id of ids) {
    assert.deepEqual(qs.steps.filter((s) => s.id === id).map((s) => s.lang).sort(), [...LANGS].sort(), id);
  }
});

test("a step stays a start: within its word cap, with no heading and no raw HTML", () => {
  for (const step of qs.steps) {
    const cap = QUICKSTART_AFTER.includes(step.id) ? QUICKSTART_WORDS.after : QUICKSTART_WORDS.step;
    assert.ok(countWords(step.html) <= cap, step.id + '/' + step.lang);
    const tags = [...step.html.matchAll(/<\/?([a-z0-9]+)/gi)].map((m) => m[1].toLowerCase());
    for (const tag of tags) assert.ok(['p', 'ul', 'li', 'strong', 'em', 'code'].includes(tag), step.id + ': <' + tag + '>');
  }
});

test("the Element step states the app's roles: predictors in the rows, the response in the columns", () => {
  // The user's convention (2026-12-13): Panel_manage_variables and the Element call the table's
  // columns the response and its rows the predictors. The step must say so in every language.
  const words = {
    en_us: ['predictors', 'rows', 'response', 'columns'],
    pt_br: ['preditoras', 'linhas', 'resposta', 'colunas'],
    es_es: ['predictoras', 'filas', 'respuesta', 'columnas']
  };
  for (const lang of LANGS) {
    const html = qs.steps.find((s) => s.id === 'element' && s.lang === lang).html.toLowerCase();
    for (const word of words[lang]) assert.ok(html.includes(word), lang + ' misses "' + word + '"');
    assert.ok(/<strong>(predictors|preditoras|predictoras)<\/strong>/.test(html), lang + ': the predictor role is in bold');
  }
});

test("a step with a heading, a wrong path, an empty body or too many words is refused", () => {
  assert.deepEqual(parseStep(stepFile('One sentence.'), 'project', 'en_us', 'x').problems, []);
  assert.match(parseStep(stepFile('## A heading\n\nText.'), 'project', 'en_us', 'x').problems.join(), /no headings/);
  assert.match(parseStep(stepFile('Text.', { id: 'import' }), 'project', 'en_us', 'x').problems.join(), /does not match its directory/);
  assert.match(parseStep(stepFile('Text.', { lang: 'pt_br' }), 'project', 'en_us', 'x').problems.join(), /does not match its filename/);
  assert.match(parseStep(stepFile(''), 'project', 'en_us', 'x').problems.join(), /empty/);
  const long = Array(QUICKSTART_WORDS.step + 1).fill('word').join(' ') + '.';
  assert.match(parseStep(stepFile(long), 'project', 'en_us', 'x').problems.join(), /words \(limit/);
  // The AI block has room for its list.
  assert.deepEqual(parseStep(stepFile(long, { id: 'ai' }), 'ai', 'en_us', 'x').problems, []);
});

test("the images name a step, a language, an https URL and an alt text", () => {
  assert.deepEqual(checkImages({}), []);
  assert.deepEqual(checkImages({ project: { pt_br: { src: 'https://cdn.example/p.png', alt: 'A página de projetos' } } }), []);
  assert.match(checkImages({ nope: {} }).join(), /unknown step/);
  assert.match(checkImages({ project: { fr_fr: { src: 'https://a/b', alt: 'x' } } }).join(), /unknown language/);
  assert.match(checkImages({ project: { pt_br: { src: 'http://a/b', alt: 'x' } } }).join(), /https URL/);
  assert.match(checkImages({ project: { pt_br: { src: 'https://a/b', alt: ' ' } } }).join(), /alt text/);
  assert.match(checkImages([]).join(), /must be an object/);
});

test("the page's payload keeps the order, numbers the steps, holds back drafts and attaches images", () => {
  const steps = [];
  for (const id of ['project', 'import', 'ai']) for (const lang of LANGS) {
    steps.push({ id, lang, title: id, status: id === 'import' ? 'draft' : 'published', html: '<p>' + id + '</p>' });
  }
  const image = { src: 'https://cdn.example/p.png', alt: 'Projects' };
  const { quickstart, problems } = quickstartPayload(steps, { project: { en_us: image } }, QUICKSTART_LABELS);
  assert.deepEqual(problems, []);
  assert.deepEqual(quickstart.order, ['project', 'ai'], 'a draft is held back');
  assert.deepEqual(quickstart.numbered, { project: true, ai: false });
  assert.deepEqual(quickstart.steps.project.en_us.image, image);
  assert.equal(quickstart.steps.project.pt_br.image, null);
  // A step published in one language only would show English on a Portuguese page.
  const partial = quickstartPayload(steps.filter((s) => !(s.id === 'ai' && s.lang === 'es_es')), {}, QUICKSTART_LABELS);
  assert.match(partial.problems.join(), /ai: published in some languages only/);
  assert.equal(quickstartPayload([], {}, QUICKSTART_LABELS).quickstart, null);
});

// ---------------------------------------------------------------------------
// Stage 5: every topic has its example, concepts and summaries included.
// ---------------------------------------------------------------------------

import { checkExample } from "../scripts/content.mjs";

test("stage 5: a concept takes the example section as a method does", () => {
  const concept = TEMPLATES.concept.pt_br;
  const { topic, problems: found } = parseTopic(
    frontMatter({ template: 'concept' }) + body([...concept, EXAMPLE_SECTION.pt_br]), 'anova', 'pt_br', 'probe');
  assert.deepEqual(found, []);
  assert.equal(topic.example, '<p>Texto.</p>');
  assert.equal((topic.html.match(/<h2>/g) || []).length, 4);
});

test("stage 5: a topic without its example is refused, and every topic on disk has one", () => {
  const bare = parseTopic(frontMatter() + body(sections), 'anova', 'pt_br', 'probe').topic;
  assert.match(checkExample(bare, 'probe').join(''), /must end with its example section, "Exemplo com a planilha de prática"/);
  assert.equal(ids.length, 30);
  for (const topic of topics) assert.notEqual(topic.example, null, topic.id + '/' + topic.lang);
});
