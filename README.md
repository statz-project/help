# statz-help

End-user help about the statistical methods Stat-z runs. This repo holds the **prose**; the
**catalogue** of which help is relevant to which element lives in the core, at
`core/json/help_topics.js`. Neither half is useful alone, and the split is deliberate: routing
changes with the analysis code, wording changes with the reader.

Only a list of topic ids crosses the boundary. The core says "this element should offer
`kruskalWallis` and `pValue`"; this repo says what those two say, in three languages.

## Adding or editing a topic

One directory per topic id, one file per language:

    topics/<topic-id>/{pt_br,en_us,es_es}.md

Every file starts with front matter and then answers **exactly four questions, in order**:

    ---
    id: kruskalWallis
    lang: pt_br
    title: Kruskal-Wallis
    template: method
    status: published
    ---

    ## O que este teste responde

    ...

The four headings are fixed per `template` and per language — see `scripts/templates.mjs`. There are
two shapes: `method` (used by method and post-hoc topics) and `concept` (used by concept and
descriptive topics). Getting them wrong is a test failure, not a style note: the template is what
keeps the help short and actionable instead of drifting into a textbook.

Rules the tests enforce:

- All three languages, or none. A topic missing one language would read as English on a Portuguese
  page and nothing would look broken.
- `title` must equal the badge label the core produces for that id — the user clicks one name and
  must land on the same name.
- `template` must match the topic's category in the core.
- No paragraph over 500 characters.
- `status: draft` keeps a file out of the shipped bundle, so the catalogue can carry ids whose prose
  is still unwritten. A topic published in one language only fails the build.

Markdown support is a strict subset — `## ` headings, paragraphs, `- ` lists, bold, italic and code
spans. Anything else (tables, block quotes, fenced code, `###`) fails the build rather than being
silently mangled. Authored text is escaped, so it can never inject markup.

## Build

    npm run build     # writes dist/
    npm test

No dependencies and no install step: the runtime is one template file and the content is data.

One build, one content set, three outputs:

| File | What it is | Where it goes |
|---|---|---|
| `dist/statz-help.js` | defines `window.StatzHelp` | anywhere a script tag can go |
| `dist/statz-help-inline.html` | the same, wrapped in a `<script>` tag | pasted into Bubble, as with `bubblescripts` |
| `dist/statz-help-page.html` | a standalone browsable page | hosted, or opened straight from disk |

## The standalone page

`statz-help-page.html` is the whole help as a public, linkable page: an index grouped by category,
a language switcher and a topic body. It carries the same runtime the panel uses, so the page and
the in-app help can never disagree about what a topic says.

It is self-contained — no CDN, no web fonts, no fetch — which a test enforces; the Quick start's
images, by URL, are the one exception, and without them the page still reads as text. Open it
from a `file://` path to check a change before publishing, host it on any static host, or drop it
in an iframe.

Deep links carry the state:

    statz-help-page.html?topic=kruskalWallis&lang=pt_br

Both parameters are optional. With no language the page follows the reader's browser and falls back
to `pt_br`; with no topic it shows the index. Selecting a topic rewrites the URL, so the address bar
is always a shareable link to what is on screen. Only `topic` and `lang` are rewritten; any other
parameter is kept.

The index's entries are real links (`<a href="?topic=…">`), so a search engine finds every topic;
search engines follow hrefs, they do not click. A plain click still opens the topic in place, with
no reload, and puts its title in the tab; Ctrl, Cmd, Shift or the middle button leave it to the
browser, which opens a new tab. On a phone (760px or less) the index sits above the topic and is
not sticky, so it never slides over it.

Every topic ends with a fifth section, "Example with the practice spreadsheet" (in each language):
how to read the table of its example, with no number in it. The lint refuses a topic without it. The build runs that example
through the core (`core/scripts/dev/practice-run.mjs`, `practiceExampleView`) and puts the prose,
the columns by role and the Element's own table into the page, below the topic. Only the page: the
panel's bundle keeps the four sections. The build refuses a topic list that differs from the
core's `PRACTICE_EXAMPLES`; without the core alongside, it warns and the page has no examples.
The example is a card of its own below the topic's, so a reader coming from the panel sees where
the page adds to it; embedded, its link to Practice carries `from_topic`, which the host's "Back to
help" uses to return to the topic. A concept read in a method's table (the core's
`PRACTICE_SAME_AS`: the p-value in the t-test's, say) shows, below its prose, "The same table,
read for the method:" and a real link to that method's topic.

With `section=quickstart` (and no `topic`, which always wins) the page shows the Quick start
instead: an intro card, then one card per step, `#step-<id>`, with the index linking to each. The
text lives in `quickstart/<step>/<lang>.md`: front matter `id`, `lang`, `title` and `status`,
then Markdown with no heading (the title is the card's), at most 120 words (the AI block, 170).
The order is `QUICKSTART_STEPS` then `QUICKSTART_AFTER` in `scripts/templates.mjs`; the first are
numbered, the last are not. A step's image, when `quickstart/images.json` has one
(`{ "<step>": { "<lang>": { "src": "https://…", "alt": "…" } } }`), shows below its text; it is the
one thing the page loads from outside. A step must be published in every language or in none; the
build refuses the rest. Page only, as the examples; embedded, the intro links to Practice with
`from_section=quickstart`, the way back.

### Embedded in the app

A page that embeds this one sets, before the page's script runs:

    <script>window.StatzHelpHost = { lang: "<the signed-in user's language, or empty>" };</script>

The host then owns the language: the page reads the URL's `lang`, then the host's, then the browser,
shows no language switcher, and never writes `lang` into the URL. It also drops its own "Stat-z"
title, keeping only the subtitle, since the host's header already names the app; and its sticky
index clears an 85px floating bar. In Bubble the HTML element clips its content (`overflow:
hidden`), which would make it the index's sticky box; the page sets it back to visible. Stat-z's `help` page does this,
because its visitors carry the language in `lang` and its signed-in users in their account, never in
the URL (`dev-docs/pages/AUTHENTICATE.md`, "Language across pages").

The index is grouped by each topic's category, which the build copies from the core catalogue.
Without the core cloned alongside, the categories are null and the index would flatten into one
list of thirty — so a test refuses a bundle built that way.

## The API the Bubble panel uses

    StatzHelp.hasTopic(id, lang)          -> boolean
    StatzHelp.getTopicTitle(id, lang)     -> string | null
    StatzHelp.getTopicCategory(id)        -> string | null   (from the core, at build time)
    StatzHelp.getTopicHTML(id, lang)      -> Promise<string | null>
    StatzHelp.listTopics(lang)            -> [{ id, title, category }]
    StatzHelp.checkCatalogue(coreHash)    -> boolean, warns once on a mismatch

`getTopicHTML` returns a Promise even though it resolves from memory, so moving the content behind a
fetch later changes nothing for the caller.

Call `StatzHelp.checkCatalogue(Statz.HELP_CATALOGUE_HASH)` once when the panel initialises. A
mismatch means one of the two bundles pasted into Bubble is older than the other, and one console
line beats a badge that mysteriously does nothing.

## Staying in sync with the core

`test/sync.test.mjs` reads `../core/json/help_topics.js` when the core is cloned alongside — which
is how the workspace is used — and **skips with a visible message** when it is not. It reports how
many of the catalogue's topics still have no prose, so the remaining work is in the test output
rather than in someone's memory.

## Licensing

This repo holds two different kinds of thing, and they are licensed differently.

| What | Where | Licence |
|---|---|---|
| The help content | `topics/**` | [CC BY 4.0](./LICENSE.md) |
| The code that builds and serves it | `scripts/`, `src/`, `test/` | [AGPL-3.0](./LICENSE-CODE), matching `core` |

Creative Commons licences are not meant for software — they carry no patent grant and none of the
source/object provisions a code licence needs — so the build scripts, the runtime and the page
template follow the same licence as the rest of Stat-z instead.

The built artifacts in `dist/` are a **combination** of the two: `statz-help.js` carries the prose
and the runtime in one file, so anyone redistributing it (by pasting it into a page, for instance)
is redistributing both, under both licences. That is why each build stamps a banner naming them.

Note that AGPL-3.0 covers use over a network: publishing the standalone page means offering the
corresponding source. The same already applies to the core bundle, which is served to every
visitor's browser.
