import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";

const read = name => readFileSync(new URL("../site/" + name, import.meta.url), "utf8");
const script = read("report-links.js");
const routes = read("_redirects").trim().split("\n").map(line => line.split(/\s+/));
const pdf = "https://marketing.khelvision.com/downloads/khelvision-evaluation-brief.pdf";
const anchors = [...read("index.html").matchAll(/href="([^"]+)"/g)]
  .map(match => match[1]).filter(link => link.startsWith(pdf));

function check(path, expected) {
  const links = anchors.map(link => new URL(link));
  const location = new URL(path, "https://evidence.khelsutra.guru");
  const document = { querySelectorAll(selector) {
    assert.equal(selector, 'a[href^="' + pdf + '"]');
    return links;
  }};
  runInNewContext(script, { location, document, URLSearchParams });
  assert.ok(links.length >= 2);
  links.forEach((link, i) => assert.equal(link.href, pdf + expected + new URL(anchors[i]).hash));
}

test("each December Short has an organic and a paid path", () => {
  for (const sport of ["badminton1", "tt1", "pickleball1"]) {
    for (const prefix of ["yt-", "ad-"]) {
      const key = prefix + sport;
      assert.deepEqual(routes.find(([path]) => path === "/" + key), ["/" + key, "/", "200"]);
      check("/" + key + "?gclid=ignore&utm_source=other#results", "?utm_source=" + key);
      check("/" + key + "?qa=0&qa=1#results", "?qa=1");
    }
  }
});
test("generic traffic, legacy channels and QA stay separate", () => {
  check("/youtube", "?utm_source=youtube");
  check("/youtube-video", "?utm_source=youtube-video");
  check("/qa", "?qa=1");
  check("/?utm_source=yt-tt1", "?utm_source=library");
  check("/yt-tt123", "?utm_source=library");
});
