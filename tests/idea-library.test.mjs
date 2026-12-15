import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { withEpisodeIndex } from "../src/lib/episode-index.ts";

const html = await readFile("src/app/ideas/library.html", "utf8");
test("every published idea and its original Reel can be read without JavaScript", () => {
  const page = withEpisodeIndex(html);
  const content = page.split('<details id="episodes">')[1].split("</details>")[0];
  const rows = JSON.parse(html.split("const data = ")[1].split(";\nconst stories")[0]);
  assert.ok(rows.length >= 74);
  assert.equal(content.match(/<article id="day-/g).length, rows.length);
  for (const row of rows) {
    assert.ok(content.includes('id="day-' + row.d + '"'));
    assert.ok(content.includes('href="' + row.url + '"'));
  }
  assert.ok(content.includes("Contractor returns"));
  const graph = JSON.parse(page.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
  assert.equal(graph.author.name, "Michael Scott Cohen");
  assert.equal(graph.hasPart.length, 2);
  assert.ok(page.includes("first-ten-customers"));
});
test("the HTML index escapes content and rejects unexpected destinations", () => {
  assert.ok(withEpisodeIndex(html.replace("Contractor returns", "<b>Test</b>")).includes("&lt;b&gt;Test&lt;/b&gt;"));
  assert.throws(() => withEpisodeIndex(html.replace("https://www.instagram.com/reel/Dgvt5FTBT43/", "javascript:void(0)")));
});
