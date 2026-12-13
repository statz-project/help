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

// ---------------------------------------------------------------------------
// The page's own script, run against a small stand-in for the DOM: the index must be links a
// search engine can follow, while a plain click still opens the topic in place.
// ---------------------------------------------------------------------------

function fakeNode(tag) {
  return {
    tagName: tag.toUpperCase(), children: [], attrs: {}, listeners: {}, className: '', _text: '', _html: '',
    get childNodes() { return this.children; },
    appendChild(child) { this.children.push(child); return child; },
    setAttribute(key, value) { this.attrs[key] = String(value); },
    getAttribute(key) { return key in this.attrs ? this.attrs[key] : null; },
    addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); },
    set textContent(value) { this._text = String(value); this.children = []; },
    get textContent() { return this._text + this.children.map((c) => c.textContent).join(''); },
    set innerHTML(value) { this._html = String(value); this._text = ''; this.children = []; },
    get innerHTML() { return this._html; },
  };
}

function runPage({ search = '', host = null, title = 'Help | Stat-z', html = pageHtml, hash = '' } = {}) {
  const ids = {};
  const location = { pathname: '/help', search, hash };
  const sandbox = {
    URLSearchParams, console,
    navigator: { language: 'pt-BR' },
    // The page polls the URL and listens for popstate; the test calls them by hand.
    timers: [], listeners: {},
    setInterval(fn) { sandbox.timers.push(fn); return sandbox.timers.length; },
    addEventListener(type, fn) { (sandbox.listeners[type] = sandbox.listeners[type] || []).push(fn); },
    location,
    history: { state: null, replaceState(state, unused, url) { location.search = url.includes('?') ? url.slice(url.indexOf('?')) : ''; } },
    document: {
      title,
      documentElement: {},
      getElementById: (id) => (ids[id] = ids[id] || fakeNode('div')),
      createElement: fakeNode,
      createTextNode: (text) => ({ textContent: String(text) }),
    },
  };
  if (host) sandbox.StatzHelpHost = host;
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  for (const [, code] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new vm.Script(code).runInContext(sandbox);
  const links = () => ids.index.children.filter((n) => n.tagName === 'A');
  // The host rewrites the address without a reload (Bubble's "Go to page" to the same page).
  const navigate = (search) => { location.search = search; sandbox.timers.forEach((fn) => fn()); };
  const back = (search) => { location.search = search; (sandbox.listeners.popstate || []).forEach((fn) => fn()); };
  return { sandbox, ids, location, links, navigate, back, help: sandbox.StatzHelp };
}

const tick = () => new Promise((done) => setImmediate(done));
const paramsOf = (href) => new URLSearchParams(href.slice(href.indexOf('?')));

test("the index is links a crawler can follow, one per topic", { skip: skipPage }, () => {
  const { links, help } = runPage({ search: '?lang=en_us' });
  const found = links();
  assert.equal(found.length, help.TOPIC_IDS.length, 'every topic must be an <a>, not a button');
  for (const a of found) {
    assert.ok(a.href.startsWith('/help?'), 'the link stays on the page it is in: ' + a.href);
    const params = paramsOf(a.href);
    assert.ok(help.TOPIC_IDS.includes(params.get('topic')), a.href);
    assert.equal(params.get('lang'), 'en_us', 'standalone, the link carries the language');
  }
});

test("embedded, a topic's link keeps the host's parameters and writes no lang", { skip: skipPage }, () => {
  const { links } = runPage({ search: '?section=methods', host: { lang: 'es_es' } });
  const params = paramsOf(links()[0].href);
  assert.equal(params.get('section'), 'methods', "the host's section must survive, or the link lands on the hub");
  assert.equal(params.get('lang'), null, "a signed-in user's language is the account's, never the URL's");
  assert.ok(params.get('topic'));
});

test("a plain click opens the topic in place, with its title in the tab", { skip: skipPage }, async () => {
  const page = runPage({ search: '?section=methods', host: { lang: 'en_us' } });
  assert.equal(page.sandbox.document.title, 'Help | Stat-z', "with no topic the host's title stays");
  const a = page.links().find((n) => n.textContent === page.help.getTopicTitle('pearson', 'en_us'));
  let prevented = false;
  a.listeners.click.forEach((fn) => fn({ button: 0, preventDefault() { prevented = true; } }));
  assert.ok(prevented, 'a plain click must not reload the page');
  assert.equal(paramsOf(page.location.search).get('topic'), 'pearson');
  assert.equal(paramsOf(page.location.search).get('section'), 'methods');
  const current = page.links().filter((n) => n.getAttribute('aria-current') === 'page');
  assert.deepEqual(current.map((n) => n.textContent), [a.textContent]);
  await tick();
  assert.equal(page.sandbox.document.title, page.help.getTopicTitle('pearson', 'en_us') + ' - Stat-z');
});

test("a click with Ctrl, Cmd, Shift or another button is left to the browser", { skip: skipPage }, () => {
  const page = runPage({ host: { lang: 'en_us' } });
  for (const event of [{ button: 0, ctrlKey: true }, { button: 0, metaKey: true }, { button: 0, shiftKey: true }, { button: 1 }]) {
    let prevented = false;
    page.links()[0].listeners.click.forEach((fn) => fn({ ...event, preventDefault() { prevented = true; } }));
    assert.equal(prevented, false, JSON.stringify(event) + ' must open a new tab or window, not the topic here');
  }
  assert.equal(page.location.search, '', 'nor rewrite the URL of the page that stays');
});

test("on a phone the index is not sticky", { skip: skipPage }, () => {
  // One column: a sticky index slides down over the topic as the page scrolls. The phone's rule
  // must come after nav's own, which sets sticky with the same specificity.
  const sticky = pageHtml.lastIndexOf('position: sticky');
  const phone = pageHtml.search(/@media \(max-width: 760px\) \{ nav, \.embedded nav \{ position: static; max-height: none; overflow: visible; \} \}/);
  assert.ok(phone !== -1, 'the phone rule is gone');
  assert.ok(phone > sticky, "the phone rule must follow nav's sticky one, or it loses");
});

// ---------------------------------------------------------------------------
// The examples (dev-docs/HELP_SYSTEM.md, stage 3): on the page, below the topic, never in the
// panel's bundle.
// ---------------------------------------------------------------------------

import { pathToFileURL } from "node:url";
import { EXAMPLE_SECTION, EXAMPLE_LABELS } from "../scripts/templates.mjs";

const practice = await import(pathToFileURL(resolve(REPO_ROOT, '..', 'core', 'scripts', 'dev', 'practice-data.mjs')).href)
  .catch(() => null);
const skipExamples = skipPage || (practice ? false : 'core not cloned alongside: the page carries no examples');

async function openTopic(topic, { search = '', host = { lang: 'en_us' } } = {}) {
  const page = runPage({ search: search + (search ? '&' : '?') + 'topic=' + topic, host });
  await tick();
  const body = page.ids.body.children;
  const has = (n, name) => n.className.split(' ').includes(name);
  return { ...page, cards: body, example: body.find((n) => has(n, 'example')) || null };
}

test("every topic shows its practice example, in every language", { skip: skipExamples }, async () => {
  assert.equal(Object.keys(practice.PRACTICE_EXAMPLES).length, 30, 'stage 5: all 30 topics');
  for (const id of Object.keys(practice.PRACTICE_EXAMPLES)) {
    for (const lang of LANGS) {
      const { example } = await openTopic(id, { host: { lang } });
      assert.ok(example, id + '/' + lang + ' shows no example');
      assert.equal(example.children[0].textContent, EXAMPLE_SECTION[lang]);
      const table = example.children.find((n) => n.className === 'example-table');
      assert.ok(table.innerHTML.startsWith('<table>'), id + '/' + lang + ": the table is the core exporter's");
    }
  }
});

test("the panel's bundle carries no example", { skip: skipExamples }, async () => {
  const js = await readFile(resolve(DIST, 'statz-help.js'), 'utf8');
  for (const lang of LANGS) {
    assert.ok(!js.includes(EXAMPLE_SECTION[lang]), 'the example of a topic leaked into the bundle (' + lang + ')');
  }
  assert.ok(!js.includes('example-table') && !js.includes('<tfoot>'), 'no table either');
});

test("an example names its columns by the roles the app gives them", { skip: skipExamples }, async () => {
  const roles = (example) => example.children.find((n) => n.className === 'roles').textContent;
  // A group comparison: the measured variable is the predictor, the group the response.
  assert.equal(roles((await openTopic('tStudent')).example),
    'Predictor: Systolic pressure (visit 3) · Response: Group');
  // Paired: no predictor, the moments are the responses.
  assert.equal(roles((await openTopic('pairedT', { host: { lang: 'pt_br' } })).example),
    'Respostas: Pressão sistólica (visita 1), Pressão sistólica (visita 2)');
});

test("embedded, an example links to the Practice section, keeping the visitor's lang", { skip: skipExamples }, async () => {
  const { example } = await openTopic('anova', { search: '?section=methods&lang=es_es', host: { lang: '' } });
  const link = example.children.at(-1).children[0];
  assert.equal(link.tagName, 'A');
  const params = paramsOf(link.href);
  assert.equal(params.get('section'), 'practice');
  assert.equal(params.get('topic'), null, 'a topic would hide the Practice section');
  assert.equal(params.get('lang'), 'es_es');
  assert.ok(link.href.startsWith('/help?'));
});

test("standalone, an example has no Practice link: there is no such section", { skip: skipExamples }, async () => {
  const { example } = await openTopic('anova', { host: null });
  assert.ok(!example.children.some((n) => n.className === 'practice'));
});

// ---------------------------------------------------------------------------
// The example as its own card, its table on a phone, and the way back from Practice (2026-12-13).
// ---------------------------------------------------------------------------

test("a topic and its example are two cards, the topic first", { skip: skipExamples }, async () => {
  const { cards } = await openTopic('tStudent');
  assert.deepEqual(cards.map((n) => n.className), ['card topic', 'card example statz-help'],
    "what the panel also shows, then what only the page shows, apart");
  assert.equal(cards[0].children[0].className, 'topic-title');
  const { cards: concept } = await openTopic('pValue');
  assert.deepEqual(concept.map((n) => n.className), ['card topic', 'card example statz-help'], 'a concept as a method (stage 5)');
  assert.deepEqual(runPage({ host: { lang: 'en_us' } }).ids.body.children.map((n) => n.className), ['card intro']);
});

test("the page's column can narrow below a table, so the table scrolls in its box", { skip: skipPage }, () => {
  // A plain 1fr track is never narrower than its content: on a phone the table widened the page.
  const columns = [...pageHtml.matchAll(/grid-template-columns:([^;]+);/g)].map((m) => m[1].trim());
  assert.deepEqual(columns, ['260px minmax(0, 1fr)', 'minmax(0, 1fr)']);
  assert.ok(pageHtml.includes('.example-table { overflow-x: auto;'));
});

test("the example's table centres its values, as the app's tables do", { skip: skipPage }, () => {
  assert.ok(pageHtml.includes('.example-table tr > :not(:first-child) { text-align: center; }'));
  // After the cells' own left alignment, though more specific anyway: one rule to read.
  assert.ok(pageHtml.indexOf(':not(:first-child) { text-align: center; }') > pageHtml.indexOf('.example-table th, .example-table td'));
});

test("the Practice link names the topic it came from, for the way back", { skip: skipExamples }, async () => {
  const { example } = await openTopic('anova', { search: '?section=methods&lang=es_es', host: { lang: '' } });
  const params = paramsOf(example.children.at(-1).children[0].href);
  assert.equal(params.get('from_topic'), 'anova');
  assert.equal(params.get('topic'), null);
});

test("a topic's own address never carries from_topic", { skip: skipPage }, async () => {
  const page = runPage({ search: '?section=methods&from_topic=anova', host: { lang: 'en_us' } });
  for (const a of page.links()) assert.equal(paramsOf(a.href).get('from_topic'), null, a.href);
  const opened = runPage({ search: '?section=methods&topic=anova&from_topic=anova', host: { lang: 'en_us' } });
  assert.equal(paramsOf(opened.location.search).get('from_topic'), null, 'nor the address bar of an open topic');
});

test("with no topic open, the page leaves from_topic in the address bar", { skip: skipPage }, () => {
  // In the app the page runs, hidden, beside the Practice section (test 9, 2026-12-13): rewriting
  // the URL there took away "Back to help"'s way back to the topic.
  const page = runPage({ search: '?debug_mode=true&section=practice&from_topic=anova', host: { lang: 'en_us' } });
  const params = paramsOf(page.location.search);
  assert.equal(params.get('from_topic'), 'anova');
  assert.equal(params.get('section'), 'practice');
  assert.equal(params.get('debug_mode'), 'true');
});

test("the page follows a URL the host changes without a reload", { skip: skipExamples }, async () => {
  // Test 9, as a visitor: Practice's "Back to help" went to ?section=methods&topic=anova on the
  // same page, and the page, loaded on Practice, still showed no topic.
  const page = runPage({ search: '?section=practice&from_topic=anova&lang=es_es', host: { lang: '' } });
  assert.deepEqual(page.ids.body.children.map((n) => n.className), ['card intro']);
  page.navigate('?section=methods&topic=anova&lang=es_es');
  await tick();
  const cards = page.ids.body.children;
  assert.equal(cards[0].children[0].textContent, page.help.getTopicTitle('anova', 'es_es'));
  assert.ok(cards.some((n) => n.className.includes('example')));
  assert.equal(page.links().filter((n) => n.getAttribute('aria-current') === 'page').length, 1);
});

test("the browser's Back reaches the page at once, and the page's own rewrite is no navigation", { skip: skipPage }, async () => {
  const page = runPage({ search: '?section=methods&topic=anova', host: { lang: 'en_us' } });
  await tick();
  page.back('?section=methods');
  assert.deepEqual(page.ids.body.children.map((n) => n.className), ['card intro']);
  // The page's own replaceState must not read as a change: the next poll renders nothing.
  let renders = 0;
  const index = page.ids.index;
  const before = index.children;
  page.sandbox.timers.forEach((fn) => fn());
  if (index.children !== before) renders++;
  assert.equal(renders, 0);
});

test("a language the host puts in the URL later is followed too", { skip: skipPage }, () => {
  const page = runPage({ search: '?section=methods&lang=pt_br', host: { lang: '' } });
  page.navigate('?section=methods&lang=en_us');
  assert.equal(page.ids.subtitle.textContent, 'Help on the statistical methods');
});

// ---------------------------------------------------------------------------
// The Quick start (dev-docs/HELP_SYSTEM.md, stage 4): the same page with section=quickstart, one
// screen of step cards. Page only, as the examples.
// ---------------------------------------------------------------------------

import { QUICKSTART_STEPS, QUICKSTART_AFTER, QUICKSTART_LABELS } from "../scripts/templates.mjs";

const STEP_IDS = [...QUICKSTART_STEPS, ...QUICKSTART_AFTER];
const stepCards = (page) => page.ids.body.children.filter((n) => n.className === 'card step');

test("section=quickstart shows the intro and one card per step, in order", { skip: skipPage }, () => {
  const page = runPage({ search: '?section=quickstart', host: { lang: 'en_us' } });
  const cards = page.ids.body.children;
  assert.equal(cards[0].className, 'card qs-intro intro');
  assert.equal(cards[0].children[0].textContent, QUICKSTART_LABELS.en_us.intro);
  assert.deepEqual(stepCards(page).map((n) => n.id), STEP_IDS.map((id) => 'step-' + id));
  for (const card of stepCards(page)) {
    assert.equal(card.children[0].className, 'topic-title');
    assert.equal(card.children[1].className, 'statz-help');
    assert.ok(card.children[1].innerHTML.startsWith('<p>'), card.id + ' has no text');
  }
  assert.equal(page.sandbox.document.title, QUICKSTART_LABELS.en_us.subtitle + ' - Stat-z');
});

test("the steps are numbered, the AI block after them is not", { skip: skipPage }, () => {
  const titles = stepCards(runPage({ search: '?section=quickstart', host: { lang: 'pt_br' } })).map((n) => n.children[0].textContent);
  QUICKSTART_STEPS.forEach((id, i) => assert.ok(titles[i].startsWith((i + 1) + '. '), titles[i]));
  for (const title of titles.slice(QUICKSTART_STEPS.length)) assert.ok(!/^\d/.test(title), title);
});

test("the index lists the steps as anchors on the same screen", { skip: skipPage }, () => {
  const page = runPage({ search: '?section=quickstart', host: { lang: 'es_es' } });
  const nav = page.ids.index.children;
  assert.equal(nav[0].textContent, QUICKSTART_LABELS.es_es.index);
  assert.deepEqual(page.links().map((a) => a.href), STEP_IDS.map((id) => '#step-' + id));
  assert.deepEqual(page.links().map((a) => a.textContent), stepCards(page).map((n) => n.children[0].textContent));
});

test("the Quick start speaks every language, with its own subtitle", { skip: skipPage }, () => {
  const seen = new Set();
  for (const lang of LANGS) {
    const page = runPage({ search: '?section=quickstart&lang=' + lang });
    assert.equal(page.ids.subtitle.textContent, QUICKSTART_LABELS[lang].subtitle);
    seen.add(stepCards(page)[0].children[1].innerHTML);
  }
  assert.equal(seen.size, LANGS.length, 'the same text in two languages');
});

test("embedded, the intro links to Practice with the way back to the Quick start", { skip: skipPage }, () => {
  const page = runPage({ search: '?section=quickstart&lang=es_es&from_topic=anova', host: { lang: '' } });
  const link = page.ids.body.children[0].children[1].children[0];
  assert.equal(link.tagName, 'A');
  assert.equal(link.textContent, QUICKSTART_LABELS.es_es.practice);
  assert.ok(link.href.startsWith('/help?'));
  const params = paramsOf(link.href);
  assert.equal(params.get('section'), 'practice');
  assert.equal(params.get('from_section'), 'quickstart');
  assert.equal(params.get('from_topic'), null, 'one way back, not two');
  assert.equal(params.get('topic'), null);
  assert.equal(params.get('lang'), 'es_es');
});

test("standalone, the Quick start has no Practice link", { skip: skipPage }, () => {
  const intro = runPage({ search: '?section=quickstart&lang=en_us' }).ids.body.children[0];
  assert.equal(intro.children.length, 1);
});

test("a topic wins over section=quickstart", { skip: skipPage }, async () => {
  const page = runPage({ search: '?section=quickstart&topic=anova', host: { lang: 'en_us' } });
  await tick();
  assert.equal(stepCards(page).length, 0);
  assert.equal(page.ids.body.children[0].className, 'card topic');
  assert.equal(page.links().length, page.help.TOPIC_IDS.length, 'the index is the topics');
});

test("a topic's link drops from_section, as it drops from_topic", { skip: skipPage }, () => {
  const page = runPage({ search: '?section=methods&from_section=quickstart', host: { lang: 'en_us' } });
  for (const a of page.links()) assert.equal(paramsOf(a.href).get('from_section'), null, a.href);
  // With no topic open it stays, for Practice's way back (the page runs hidden beside it).
  assert.equal(paramsOf(page.location.search).get('from_section'), 'quickstart');
});

test("the page follows the host from the hub to the Quick start and back", { skip: skipPage }, () => {
  const page = runPage({ search: '', host: { lang: 'en_us' } });
  assert.deepEqual(page.ids.body.children.map((n) => n.className), ['card intro']);
  page.navigate('?section=quickstart');
  assert.equal(stepCards(page).length, STEP_IDS.length);
  assert.equal(page.ids.subtitle.textContent, QUICKSTART_LABELS.en_us.subtitle);
  page.back('?section=methods');
  assert.deepEqual(page.ids.body.children.map((n) => n.className), ['card intro']);
  assert.equal(page.ids.subtitle.textContent, 'Help on the statistical methods');
  assert.equal(page.sandbox.document.title, 'Help | Stat-z');
});

test("a step's image shows below its text, with its alt", { skip: skipPage }, () => {
  assert.ok(pageHtml.includes('"image":null'), 'no step has an image yet: this test injects one');
  const html = pageHtml.replace('"image":null', '"image":{"src":"https://example.com/step.png","alt":"The new project dialog"}');
  const card = stepCards(runPage({ search: '?section=quickstart&lang=pt_br', html }))[0];
  const img = card.children.at(-1);
  assert.equal(img.tagName, 'IMG');
  assert.equal(img.src, 'https://example.com/step.png');
  assert.equal(img.alt, 'The new project dialog');
  assert.equal(img.loading, 'lazy');
});

test("the panel's bundle carries no Quick start", { skip }, async () => {
  const js = await readFile(resolve(DIST, 'statz-help.js'), 'utf8');
  for (const lang of LANGS) {
    for (const text of [QUICKSTART_LABELS[lang].intro, QUICKSTART_LABELS[lang].subtitle]) {
      assert.ok(!js.includes(text), 'the Quick start leaked into the bundle (' + lang + ')');
    }
  }
  assert.ok(!js.includes('step-'), 'no step anchors either');
});

test("embedded, the index sticks to the window, not to Bubble's clipping HTML element", { skip: skipPage }, () => {
  // Test 10 (2026-12-13): the HTML element's overflow: hidden made it the index's sticky box. It
  // never scrolls, so the index scrolled away and sat 105px below its top, under the article's.
  assert.ok(pageHtml.includes('.bubble-element.HTML:has(#statz-help-root) { overflow: visible !important; }'));
  assert.ok(pageHtml.includes('.embedded nav { top: 105px;'), "the offset clears the host's bar, in the window");
  assert.ok(!pageHtml.includes('alignIndex'), 'no script moves the index: the stylesheet places it');
});

test("a card is as tall as its content: no blank space below an intro", { skip: skipPage }, () => {
  // 2026-12-14: a min-height from the days the article was one box left the intro cards half empty.
  assert.ok(!pageHtml.includes('min-height'));
});

test("the index is never taller than the screen, so it stays in view with thirty topics", { skip: skipPage }, () => {
  assert.ok(pageHtml.includes('position: sticky; top: 20px; max-height: calc(100vh - 40px); overflow-y: auto;'));
  assert.ok(pageHtml.includes('.embedded nav { top: 105px; max-height: calc(100vh - 125px); }'), '105px above, 20px below');
});

test("the index's scrollbar is thin and light, in Firefox and in Chrome or Safari", { skip: skipPage }, () => {
  // 2026-12-14: the browser's default bar was thick and dark beside the index.
  assert.ok(pageHtml.includes('nav { scrollbar-width: thin; scrollbar-color: var(--line) transparent; }'));
  assert.ok(pageHtml.includes('nav::-webkit-scrollbar { width: 6px; }'));
  assert.ok(pageHtml.includes('nav::-webkit-scrollbar-thumb { background: var(--line);'));
});

test("a topic opened below the index's fold is scrolled into the index's view", { skip: skipPage }, () => {
  const page = runPage({ search: '?section=methods', host: { lang: 'en_us' } });
  const nav = page.ids.index;
  const setUp = (scrollTop) => {
    Object.assign(nav, { scrollHeight: 900, clientHeight: 400, scrollTop });
    nav.querySelector = () => {
      const i = nav.children.findIndex((n) => n.getAttribute && n.getAttribute('aria-current') === 'page');
      return i === -1 ? null : Object.assign(nav.children[i], { offsetTop: i * 25, offsetHeight: 25 });
    };
  };
  setUp(0);
  page.navigate('?section=methods&topic=wilcoxonSigned');
  const at = nav.children.findIndex((n) => n.getAttribute && n.getAttribute('aria-current') === 'page') * 25;
  assert.ok(at > 400, 'the test needs a topic below the fold');
  assert.equal(nav.scrollTop, at - 200, 'the topic in the middle of the index');
  // Already in view: the index does not move under the reader's pointer.
  page.navigate('?section=methods');
  setUp(at - 100);
  page.navigate('?section=methods&topic=wilcoxonSigned');
  assert.equal(nav.scrollTop, at - 100);
});

// ---------------------------------------------------------------------------
// Stage 5: a concept read in a method's table links to that method.
// ---------------------------------------------------------------------------

const sameAsOf = (example) => example.children.find((n) => n.className === 'same-as') || null;

test("a concept read in a method's table names that method, by a real link", { skip: skipExamples }, async () => {
  for (const [id, method] of Object.entries(practice.PRACTICE_SAME_AS)) {
    for (const lang of LANGS) {
      const { example, help } = await openTopic(id, { search: '?section=methods', host: { lang } });
      const line = sameAsOf(example);
      assert.ok(line, id + '/' + lang + ' has no link to ' + method);
      assert.equal(line.textContent, EXAMPLE_LABELS[lang].sameAs + ' ' + help.getTopicTitle(method, lang));
      const a = line.children.find((n) => n.tagName === 'A');
      const params = paramsOf(a.href);
      assert.equal(params.get('topic'), method);
      assert.equal(params.get('section'), 'methods', "the host's section stays, as in the index's links");
      // Below the prose, above the roles and the table.
      const order = example.children.map((n) => n.className || n.tagName);
      assert.ok(order.indexOf('same-as') < order.indexOf('roles'), order.join(','));
    }
  }
  // The methods, the post-hoc topics and the concepts with a table of their own: no such line.
  for (const id of ['tStudent', 'tukey', 'dunn', 'meanSd', 'medianIqr', 'frequencyPercent', 'effectSize', 'listExpansion']) {
    assert.equal(sameAsOf((await openTopic(id)).example), null, id);
  }
});

test("standalone, the method's link carries the language, and a click opens it here from the top", { skip: skipExamples }, async () => {
  const page = runPage({ search: '?lang=es_es&topic=smallSample' });
  let scrolled = 0;
  Object.assign(page.ids.body, { getBoundingClientRect: () => ({ top: -800 }), scrollIntoView() { scrolled += 1; } });
  await tick();
  const example = page.ids.body.children.find((n) => n.className.includes('example'));
  const a = sameAsOf(example).children.find((n) => n.tagName === 'A');
  assert.equal(paramsOf(a.href).get('lang'), 'es_es');
  let prevented = false;
  a.listeners.click.forEach((fn) => fn({ button: 0, preventDefault() { prevented = true; } }));
  assert.ok(prevented, 'a plain click must not reload the page');
  assert.equal(paramsOf(page.location.search).get('topic'), 'fisherExact');
  assert.equal(scrolled, 1, 'the reader clicked at the bottom of a card; the method opens from its top');
  const current = page.links().filter((n) => n.getAttribute('aria-current') === 'page');
  assert.deepEqual(current.map((n) => paramsOf(n.href).get('topic')), ['fisherExact'], 'the index follows');
  // Ctrl+click is the browser's: a new tab, and this page stays.
  const again = runPage({ search: '?lang=es_es&topic=smallSample' });
  await tick();
  const b = sameAsOf(again.ids.body.children.find((n) => n.className.includes('example'))).children.find((n) => n.tagName === 'A');
  b.listeners.click.forEach((fn) => fn({ button: 0, ctrlKey: true, preventDefault() { throw new Error('prevented'); } }));
  assert.equal(paramsOf(again.location.search).get('topic'), 'smallSample');
});

test("the method's link has its own words in each language, and its place in the page's CSS", { skip: skipPage }, () => {
  for (const lang of LANGS) assert.ok(EXAMPLE_LABELS[lang].sameAs.endsWith(':'), lang);
  assert.ok(pageHtml.includes('.example .same-as {'));
});

// ---------------------------------------------------------------------------
// A topic opened from the index starts at its top (2026-12-14).
// ---------------------------------------------------------------------------

/** A page whose article's top sits at `top` px from the window's, counting scrollIntoView calls. */
function scrolledPage(top, options) {
  const page = runPage(options);
  const calls = { n: 0 };
  Object.assign(page.ids.body, { getBoundingClientRect: () => ({ top }), scrollIntoView() { calls.n += 1; } });
  const click = (id) => {
    const a = page.links().find((n) => paramsOf(n.href).get('topic') === id);
    a.listeners.click.forEach((fn) => fn({ button: 0, preventDefault() {} }));
  };
  return { page, calls, click };
}

test("a click in the index opens the topic from its top, when the old one was scrolled", { skip: skipPage }, () => {
  // Standalone: the article's top above the window.
  const away = scrolledPage(-600, { search: '?lang=en_us&topic=anova' });
  away.click('pearson');
  assert.equal(away.calls.n, 1);
  assert.equal(paramsOf(away.page.location.search).get('topic'), 'pearson');
  // Its top still in view: no jump.
  const near = scrolledPage(40, { search: '?lang=en_us&topic=anova' });
  near.click('pearson');
  assert.equal(near.calls.n, 0, 'a click near the top must not move the page');
  // Embedded, under the host's Header (105px) counts as gone.
  const under = scrolledPage(60, { search: '?section=methods&topic=anova', host: { lang: 'en_us' } });
  under.click('pearson');
  assert.equal(under.calls.n, 1);
  const below = scrolledPage(140, { search: '?section=methods&topic=anova', host: { lang: 'en_us' } });
  below.click('pearson');
  assert.equal(below.calls.n, 0);
  // Ctrl+click opens a new tab and leaves this page where it is.
  const ctrl = scrolledPage(-600, { search: '?lang=en_us&topic=anova' });
  ctrl.page.links()[0].listeners.click.forEach((fn) => fn({ button: 0, ctrlKey: true, preventDefault() {} }));
  assert.equal(ctrl.calls.n, 0);
});

test("the article stops below the host's Header when it scrolls into view", { skip: skipPage }, () => {
  assert.ok(pageHtml.includes('#body { scroll-margin-top: 20px; }'));
  assert.ok(pageHtml.includes('.embedded #body { scroll-margin-top: 110px; }'));
  assert.ok(!pageHtml.includes('window.scrollTo'), 'one way to scroll: the article into view');
});

test("on a phone, a click in the index above brings the topic below into view", { skip: skipPage }, () => {
  // The index is above the article: its top lies below the screen, not above it.
  const phone = scrolledPage(1400, { search: '?section=methods&topic=anova', host: { lang: 'en_us' } });
  phone.page.sandbox.innerHeight = 700;
  phone.click('pearson');
  assert.equal(phone.calls.n, 1, 'the topic opened out of sight');
  // Its top just below the index's end, still low on the screen: brought up too.
  const low = scrolledPage(600, { search: '?lang=en_us&topic=anova' });
  low.page.sandbox.innerHeight = 700;
  low.click('pearson');
  assert.equal(low.calls.n, 1);
  // Desktop, nothing scrolled: the top in the upper third, no jump.
  const desk = scrolledPage(241, { search: '?section=methods&topic=anova', host: { lang: 'en_us' } });
  desk.page.sandbox.innerHeight = 900;
  desk.click('pearson');
  assert.equal(desk.calls.n, 0);
});
