/* statz-help runtime. The two placeholders below are replaced by scripts/build.mjs; the file is
   valid JavaScript as it stands so it can be read and reasoned about on its own. */
(function (global) {
  'use strict';

  var CONTENT = /*__CONTENT__*/ {};
  var META = /*__META__*/ { version: '0.0.0', builtAgainstHash: null, builtAt: null };

  var FALLBACK_LANG = 'en_us';
  var warned = false;

  function pick(id, lang) {
    var topic = CONTENT[id];
    if (!topic) return null;
    // Falling back to English beats a blank panel. The lint refuses a topic that is missing a
    // language, so this only fires for a caller passing a language the repo does not carry.
    return topic[lang] || topic[FALLBACK_LANG] || null;
  }

  var API = {
    VERSION: META.version,
    BUILT_AT: META.builtAt,

    /* Hash of the CORE catalogue this bundle was built against, so a stale paste is one console
       line rather than a badge that mysteriously does nothing. */
    BUILT_AGAINST_HASH: META.builtAgainstHash,

    TOPIC_IDS: Object.keys(CONTENT),

    /* Presentation order of the categories, taken from the core catalogue at build time so
       the standalone page and the in-app panel group their badges the same way. */
    CATEGORY_ORDER: (META.categories && META.categoryOrder) || [],

    hasTopic: function (id, lang) {
      return pick(id, lang) !== null;
    },

    getTopicTitle: function (id, lang) {
      var topic = pick(id, lang);
      return topic ? topic.title : null;
    },

    /* A Promise from day one, even though it resolves from memory: if the content ever outgrows
       the inline bundle and has to be fetched, no consumer has to change. */
    getTopicHTML: function (id, lang) {
      var topic = pick(id, lang);
      return Promise.resolve(topic ? topic.html : null);
    },

    /* The category comes from the CORE catalogue at build time, so the standalone page can group
       an index without loading the core itself. Null when the core was not present at build. */
    getTopicCategory: function (id) {
      return (META.categories && META.categories[id]) || null;
    },

    listTopics: function (lang) {
      return Object.keys(CONTENT).map(function (id) {
        return { id: id, title: API.getTopicTitle(id, lang), category: API.getTopicCategory(id) };
      });
    },

    /* Call once with window.Statz.HELP_CATALOGUE_HASH. Returns true when the two agree or when
       either side cannot say; warns exactly once otherwise. */
    checkCatalogue: function (coreHash) {
      if (!coreHash || !META.builtAgainstHash || coreHash === META.builtAgainstHash) return true;
      if (!warned && typeof console !== 'undefined' && console.warn) {
        warned = true;
        console.warn('[statz-help] built against catalogue ' + META.builtAgainstHash
          + ' but the core reports ' + coreHash + '; the help bundle may be stale.');
      }
      return false;
    }
  };

  global.StatzHelp = API;
})(typeof window !== 'undefined' ? window : globalThis);
