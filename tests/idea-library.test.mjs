import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { withEpisodeIndex } from "../src/lib/episode-index.ts";

const html = await readFile("src/app/ideas/library.html", "utf8");
test("the indexed tools page leads directly to the series, the worked example and the pickup calculator", async () => {
  const tools = await readFile("src/app/tools/page.tsx", "utf8");
  for (const path of ["/ideas", "/insights/business-ideas-to-test-on-a-small-budget", "/insights/contractor-returns-business#pickup-calculator", "/insights/how-to-find-your-first-ten-customers#sephora"]) {
    assert.ok(tools.includes('href="' + path + '"'));
  }
  const guide = await readFile("src/lib/insights.ts", "utf8");
  assert.ok(guide.includes('anchor: "sephora"'));
  assert.ok(guide.includes("7494732545813565440"));
});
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
