import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { readAllTopics, REPO_ROOT } from "../scripts/content.mjs";
import { CATEGORY_TEMPLATE, LANGS } from "../scripts/templates.mjs";

// The core is the catalogue; this repo is the content. They live in separate repos with no CI
// between them, so the check is a local test that runs when the core is cloned alongside — which is
// how the workspace is actually used — and SKIPS with a visible message when it is not. A skip that
// says why is honest; a silent pass would be the thing this test exists to prevent.
const CORE = resolve(REPO_ROOT, '..', 'core', 'json', 'help_topics.js');

const core = await import('file://' + CORE.replace(/\\/g, '/')).then((m) => m.default).catch(() => null);
const skip = core ? false : 'core not cloned alongside (' + CORE + ')';

const { topics, ids } = await readAllTopics();

test("every topic here exists in the core catalogue", { skip }, () => {
  const orphans = ids.filter((id) => !core.HELP_TOPIC_IDS.includes(id));
  assert.deepEqual(orphans, [], 'content with no catalogue entry can never be reached: ' + orphans);
});

test("each topic uses the template shape its core category calls for", { skip }, () => {
  for (const topic of topics) {
    const category = core.HELP_TOPICS[topic.id].category;
    assert.equal(topic.template, CATEGORY_TEMPLATE[category],
      topic.id + ' is a ' + category + ' topic, so it must use the '
      + CATEGORY_TEMPLATE[category] + ' template');
  }
});

test("the panel heading and the badge say the same thing", { skip }, () => {
  for (const topic of topics) {
    assert.equal(topic.title, core.getHelpTopicLabel(topic.id, topic.lang),
      topic.id + '/' + topic.lang + ': the front-matter title must match the core badge label, '
      + 'or the user clicks one name and lands on another');
  }
});

test("the built artifact was built against the current catalogue", { skip }, async () => {
  let js;
  try {
    js = await readFile(resolve(REPO_ROOT, 'dist', 'statz-help.js'), 'utf8');
  } catch {
    return; // Not built here; the artifact suite already reports that.
  }
  assert.ok(js.includes('"builtAgainstHash":"' + core.HELP_CATALOGUE_HASH + '"'),
    'dist/ is stale: rebuild after changing the core catalogue');
});

test("the catalogue is ahead of the content, and by how much", { skip }, () => {
  // Not a failure: the plan ships the catalogue whole and the prose in slices. This states the
  // remaining work in one line so it is visible in the test output rather than in someone's memory.
  const missing = core.HELP_TOPIC_IDS.filter((id) => !ids.includes(id));
  console.log('    [sync] ' + ids.length + '/' + core.HELP_TOPIC_IDS.length
    + ' topics written; still to write: ' + (missing.join(', ') || 'none'));
  assert.ok(ids.length <= core.HELP_TOPIC_IDS.length);
  assert.equal(LANGS.length, 3);
});

test("the artifact presents categories in the core's order", { skip }, async () => {
  let js;
  try { js = await readFile(resolve(REPO_ROOT, 'dist', 'statz-help.js'), 'utf8'); }
  catch { return; }
  assert.ok(js.includes(JSON.stringify(core.HELP_CATEGORY_ORDER)),
    'dist/ groups categories in a different order than the core does; rebuild');
});

// The examples' prose and the core's examples, both ways: prose with no example has no table, and
// an example with no prose is a bare table. The build refuses the same mismatch.
const PRACTICE = resolve(REPO_ROOT, '..', 'core', 'scripts', 'dev', 'practice-data.mjs');
const practice = await import('file://' + PRACTICE.replace(/\\/g, '/')).catch(() => null);

test("the topics with an example section are exactly the core's practice examples", { skip: practice ? false : 'core not cloned alongside' }, () => {
  const expected = Object.keys(practice.PRACTICE_EXAMPLES).sort();
  for (const lang of LANGS) {
    const written = topics.filter((t) => t.lang === lang && t.example !== null).map((t) => t.id).sort();
    assert.deepEqual(written, expected, lang);
  }
});
