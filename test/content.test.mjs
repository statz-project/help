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
