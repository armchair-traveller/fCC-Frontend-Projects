import test from "node:test";
import assert from "node:assert/strict";
import { QUOTES, shuffleQuotes } from "../src/data/quotes.js";
import { DEFAULT_MARKDOWN, renderMarkdown } from "../src/data/markdown.js";

test("quote deck preserves all 27 quotes and shuffles without immediate repeat", () => {
  assert.equal(QUOTES.length, 27);

  const deck = shuffleQuotes();
  assert.equal(deck.length, 27);
  for (const item of deck) {
    assert.ok(item.text.length > 0);
    assert.ok(item.author.length > 0);
  }

  for (let i = 0; i < 20; i += 1) {
    const avoided = QUOTES[0][0];
    const nextDeck = shuffleQuotes(avoided);
    assert.notEqual(nextDeck[0].text, avoided);
  }
});

test("markdown renderer converts all fCC required elements and escapes raw HTML", () => {
  const html = renderMarkdown(DEFAULT_MARKDOWN);
  assert.match(html, /<h1>my dog is<\/h1>/);
  assert.match(html, /<h2>Not my dog<\/h2>/);
  assert.match(html, /<a href="">But a cog<\/a>/);
  assert.match(html, /<code>Maybe\.<\/code>/);
  assert.match(html, /<pre><code>And twice the ferociousness/);
  assert.match(html, /<li>Of a squirrel<\/li>/);
  assert.match(html, /<blockquote>/);
  assert.match(html, /<img src="https:\/\/www\.pbs\.org/);
  assert.match(html, /<strong>That's very ferocious!<\/strong>/);

  const breaksHtml = renderMarkdown("line one\nline two");
  assert.match(breaksHtml, /line one<br>\s*line two/);

  const xssHtml = renderMarkdown("<script>alert(1)</script>");
  assert.ok(!xssHtml.includes("<script>"));
});
