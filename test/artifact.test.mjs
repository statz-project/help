import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import vm from "node:vm";
import { REPO_ROOT } from "../scripts/content.mjs";
import { LANGS } from "../scripts/templates.mjs";

// The artifact is what actually ships, so it is what gets tested: the built script is evaluated in
// a sandbox with no window, exactly as a page would run it, and the API is exercised from outside.
const DIST = resolve(REPO_ROOT, 'dist');

async function loadArtifact() {
  const js = await readFile(resolve(DIST, 'statz-help.js'), 'utf8');
  const sandbox = { console: { warn: (...args) => sandbox.__warnings.push(args.join(' ')) }, __warnings: [] };
  vm.createContext(sandbox);
  new vm.Script(js).runInContext(sandbox);
  return { help: sandbox.StatzHelp, warnings: sandbox.__warnings };
}

const built = await loadArtifact().catch(() => null);
const skip = built ? false : 'dist/ not built — run `npm run build` first';

test("the artifact defines StatzHelp with the topics it was built from", { skip }, () => {
  const { help } = built;
  assert.ok(Array.isArray(help.TOPIC_IDS) && help.TOPIC_IDS.length > 0);
  assert.match(help.BUILT_AT, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(typeof help.VERSION, 'string');
});

test("every shipped topic answers in every language", { skip }, () => {
  const { help } = built;
  for (const id of help.TOPIC_IDS) {
    for (const lang of LANGS) {
      assert.ok(help.hasTopic(id, lang), id + ' is missing ' + lang);
      assert.ok(help.getTopicTitle(id, lang).length > 0);
    }
  }
});

test("getTopicHTML is a Promise from day one", { skip }, async () => {
  const { help } = built;
  const pending = help.getTopicHTML(help.TOPIC_IDS[0], 'pt_br');
  assert.ok(typeof pending.then === 'function', 'must be thenable so a future fetch changes nothing');
  const html = await pending;
  assert.match(html, /^<h2>/);
});

test("an unknown topic resolves to null rather than throwing", { skip }, async () => {
  const { help } = built;
  assert.equal(help.hasTopic('nãoExiste', 'pt_br'), false);
  assert.equal(await help.getTopicHTML('nãoExiste', 'pt_br'), null);
  assert.equal(help.getTopicTitle('nãoExiste', 'pt_br'), null);
});

test("an unknown language falls back to English rather than blanking the panel", { skip }, async () => {
  const { help } = built;
  const id = help.TOPIC_IDS[0];
  assert.equal(await help.getTopicHTML(id, 'fr_fr'), await help.getTopicHTML(id, 'en_us'));
});

test("the two languages really do carry different prose", { skip }, async () => {
  const { help } = built;
  const id = help.TOPIC_IDS[0];
  assert.notEqual(await help.getTopicHTML(id, 'pt_br'), await help.getTopicHTML(id, 'en_us'));
});

test("checkCatalogue warns once on a stale bundle and stays quiet when it agrees", { skip }, async () => {
  const { help, warnings } = await loadArtifact();
  assert.equal(help.checkCatalogue(help.BUILT_AGAINST_HASH), true);
  assert.equal(help.checkCatalogue(null), true, 'a core that cannot say is not a mismatch');
  assert.deepEqual(warnings, []);

  assert.equal(help.checkCatalogue('deadbeef'), false);
  assert.equal(warnings.length, 1, 'exactly one line, not one per call');
  assert.match(warnings[0], /statz-help/);
  help.checkCatalogue('cafe1234');
  assert.equal(warnings.length, 1, 'the warning must not repeat');
});

test("the inline artifact cannot close its own script tag", { skip }, async () => {
  const inline = await readFile(resolve(DIST, 'statz-help-inline.html'), 'utf8');
  assert.ok(inline.startsWith('<script>') && inline.endsWith('</script>'));
  // Exactly one closing tag: the wrapper's own. Any other would end the script early in a browser.
  assert.equal(inline.split('</script>').length - 1, 1);
});

// ---------------------------------------------------------------------------
// The standalone page. It ships the same runtime, so what needs guarding is the seam between
// the page's own script and that runtime's API.
// ---------------------------------------------------------------------------

const pageHtml = await readFile(resolve(DIST, 'statz-help-page.html'), 'utf8').catch(() => null);
// Deliberately NOT skipped on a missing page: dist/ exists, so the page should be in it. A
// skip here would turn 'the build stopped emitting the page' into a silent pass.
const skipPage = skip;

test("the page embeds the same runtime it renders", { skip: skipPage }, async () => {
  assert.ok(pageHtml, 'the build did not emit dist/statz-help-page.html');
  const js = await readFile(resolve(DIST, 'statz-help.js'), 'utf8');
  assert.ok(pageHtml.includes(js), 'the page must carry the built bundle verbatim, not a copy');
  assert.ok(!pageHtml.includes('__RUNTIME__'), 'the placeholder must be substituted');
});

test("the page calls only methods the runtime actually exposes", { skip: skipPage }, () => {
  const { help } = built;
  assert.ok(pageHtml, 'the build did not emit the page');
  const called = [...pageHtml.matchAll(/window\.StatzHelp\.([A-Za-z_]+)/g)].map((m) => m[1]);
  assert.ok(called.length >= 5, 'expected the page to use the API, found ' + called.length + ' calls');
  for (const name of new Set(called)) {
    assert.ok(name in help, 'the page calls StatzHelp.' + name + ', which the runtime does not define');
  }
});

test("the page is self-contained", { skip: skipPage }, () => {
  // No CDN, no font host, no fetch: it has to work from a file:// path and inside an iframe.
  const external = [...pageHtml.matchAll(/(?:src|href)\s*=\s*["'](https?:)?\/\//g)];
  assert.deepEqual(external.map((m) => m[0]), [], 'the page must not load anything over the network');
  assert.ok(!/fetch\s*\(/.test(pageHtml), 'no runtime fetching');
});

test("the page offers every language the bundle carries", { skip: skipPage }, () => {
  assert.ok(pageHtml, 'the build did not emit the page');
  // Read the page's OWN list rather than searching the file for the string: "es_es" appears in a
  // dozen unrelated places in a 100 KB document, so a substring check passes even after the
  // language is dropped from the switcher. This asserts the array the switcher is built from.
  const declared = pageHtml.match(/var LANGS = (\[[^\]]*\]);/);
  assert.ok(declared, "could not find the page LANGS declaration");
  const offered = JSON.parse(declared[1].replace(/'/g, '"'));
  assert.deepEqual(offered.sort(), [...LANGS].sort(),
    'the page must offer exactly the languages the bundle carries');
});

test("topic categories reach the artifact for the page's index", { skip }, () => {
  const { help } = built;
  const categories = new Set(help.TOPIC_IDS.map((id) => help.getTopicCategory(id)));
  assert.ok(!categories.has(null),
    'a null category means the build could not read the core catalogue; the index would collapse '
    + 'into one undifferentiated list of 30 topics');
  for (const category of categories) {
    assert.ok(['method', 'posthoc', 'concept', 'descriptive'].includes(category),
      'unexpected category: ' + category);
  }
});

test("the bundle names both licences it combines", { skip }, async () => {
  // The artifact carries CC BY 4.0 prose and AGPL-3.0 code in one file. A recipient who only ever
  // sees the pasted bundle has nothing else to read, so the banner is the notice.
  const js = await readFile(resolve(DIST, 'statz-help.js'), 'utf8');
  const banner = js.slice(0, js.indexOf('\n'));
  assert.match(banner, /CC BY 4\.0/, 'the content licence must be named');
  assert.match(banner, /AGPL-3\.0/, 'the code licence must be named');
  assert.ok(banner.startsWith('/*!'), 'a bang comment survives minifiers that strip the rest');

  const inline = await readFile(resolve(DIST, 'statz-help-inline.html'), 'utf8');
  assert.ok(inline.includes(banner), 'the inline paste must carry the notice too');
  assert.ok(pageHtml.includes(banner), 'and so must the standalone page');
});

test("the page takes its category order from the bundle", { skip: skipPage }, () => {
  // Not merely "an order exists": the page must READ the one the core defined. A literal list
  // here would look identical on screen today and diverge the first time the core reorders.
  assert.match(pageHtml, /window\.StatzHelp\.CATEGORY_ORDER/,
    'the page must derive its grouping order from the bundle');
});

test("the bundle carries an order covering every category present", { skip }, () => {
  const { help } = built;
  assert.ok(help.CATEGORY_ORDER.length > 0, 'the order did not reach the artifact');
  const present = new Set(help.TOPIC_IDS.map((id) => help.getTopicCategory(id)));
  for (const category of present) {
    assert.ok(help.CATEGORY_ORDER.includes(category),
      "category " + category + " has no place in CATEGORY_ORDER, so its topics would fall into "
      + "the catch-all group on the page");
  }
});
