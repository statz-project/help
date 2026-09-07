// A deliberately tiny Markdown renderer, and a strict one: it supports exactly the subset the
// topic template allows and THROWS on anything else, rather than passing it through or mangling it
// quietly. A content repo whose build fails loudly on an unsupported construct is safer than one
// that ships a stray table row as prose, and the strictness is what lets this stay dependency-free.
//
// Supported: "## " headings, paragraphs, "- " lists, and inline bold, italic and code spans.

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;' };
const escapeHtml = (text) => text.replace(/[&<>]/g, (c) => ESCAPES[c]);

const BOLD = /\*\*([^*]+)\*\*/g;
const ITALIC = /\*([^*]+)\*/g;

/**
 * Inline formatting, applied AFTER escaping so authored text can never inject markup.
 *
 * Code spans are handled by splitting on the backtick rather than by substituting a placeholder:
 * a placeholder has to be a string that cannot occur in the prose, and every candidate either
 * collides with real content (a bare index collides with "em 3 grupos") or puts a control
 * character in the source file. Splitting has neither problem — odd segments are code, even
 * segments are prose, and emphasis is only ever applied to the even ones.
 *
 * @param {string} text
 */
function renderInline(text) {
  const segments = escapeHtml(text).split('`');
  if (segments.length % 2 === 0) throw new Error('Unbalanced code marker in: ' + text);
  return segments.map((segment, i) => {
    if (i % 2 === 1) return '<code>' + segment + '</code>';
    const emphasised = segment.replace(BOLD, '<strong>$1</strong>').replace(ITALIC, '<em>$1</em>');
    if (emphasised.includes('*')) throw new Error('Unbalanced emphasis marker in: ' + text);
    return emphasised;
  }).join('');
}

/**
 * Render the body of a topic (front matter already stripped).
 * @param {string} body
 * @param {string} where Path used in error messages.
 * @returns {{html: string, sections: string[]}} sections are the "## " headings, in order.
 */
export function renderMarkdown(body, where = 'topic') {
  const lines = body.replace(/\r\n/g, '\n').split('\n');
  const html = [];
  const sections = [];
  let paragraph = [];
  let list = [];

  const flushParagraph = () => {
    if (paragraph.length === 0) return;
    html.push('<p>' + renderInline(paragraph.join(' ').trim()) + '</p>');
    paragraph = [];
  };
  const flushList = () => {
    if (list.length === 0) return;
    html.push('<ul>' + list.map((i) => '<li>' + renderInline(i) + '</li>').join('') + '</ul>');
    list = [];
  };
  const flush = () => { flushParagraph(); flushList(); };

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (line.trim() === '') { flush(); continue; }

    if (line.startsWith('#')) {
      flush();
      if (!line.startsWith('## ') || line.startsWith('### ')) {
        throw new Error(where + ': only "## " headings are allowed, got: ' + line);
      }
      const heading = line.slice(3).trim();
      sections.push(heading);
      html.push('<h2>' + renderInline(heading) + '</h2>');
      continue;
    }

    if (line.startsWith('- ')) {
      flushParagraph();
      list.push(line.slice(2).trim());
      continue;
    }

    if (/^\s*(\||>|\d+\.\s)/.test(line) || line.trim().startsWith('```')) {
      throw new Error(where + ': unsupported Markdown construct: ' + line.trim());
    }

    flushList();
    paragraph.push(line.trim());
  }
  flush();
  return { html: html.join(''), sections };
}
