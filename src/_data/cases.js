// Builds the case pages from each case repo's README (charter §9: the README is
// the single source; the page is never edited separately).
//
// A case is published only when its README attests the publish check
// (publish_check.passed: true with a date, charter §10). Until then it is
// skipped, and a private or unreachable repo is skipped the same way.
//
// Local preview: CASE_README_DIR=<dir> reads <dir>/<repo-name>/README.md instead
// of GitHub, and CASE_PREVIEW_UNATTESTED=1 also renders cases not yet attested.
// Neither is set in CI.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import yaml from "js-yaml";
import MarkdownIt from "markdown-it";
import repos from "./caseRepos.json" with { type: "json" };

const md = new MarkdownIt({ html: false, linkify: true });
const THREADS = ["benefit-invariant", "multi-agent-flows", "human-ai"];
const SECTIONS = ["## P — Problem", "## C — Criteria", "## F — Flow", "## R — Result", "## O — Only if asked"];

async function readReadme({ repo, ref }) {
  const dir = process.env.CASE_README_DIR;
  if (dir) return readFile(join(dir, repo.split("/")[1], "README.md"), "utf8");
  const res = await fetch(`https://raw.githubusercontent.com/${repo}/${ref}/README.md`);
  if (!res.ok) return null; // private or missing: not public yet
  return res.text();
}

function parse(text, repo) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${repo}: README has no front matter`);
  const data = yaml.load(m[1]);
  const body = m[2];
  if (!THREADS.includes(data.thread)) throw new Error(`${repo}: unknown thread "${data.thread}"`);
  for (const h of SECTIONS) if (!body.includes(h)) throw new Error(`${repo}: missing section "${h}"`);
  // Relative links point into the case repo.
  const base = `https://github.com/${repo}/blob/HEAD/`;
  const env = {};
  const html = md
    .render(body.replace(/^# .*\n/m, ""), env)
    .replace(/href="(?!https?:|#|mailto:)([^"]+)"/g, (_, p) => `href="${base}${p}"`);
  return { ...data, html };
}

export default async function () {
  const preview = process.env.CASE_PREVIEW_UNATTESTED === "1";
  const cases = [];
  for (const entry of repos) {
    const text = await readReadme(entry);
    if (text == null) {
      console.log(`[cases] ${entry.repo}: README not reachable (private or missing), skipped`);
      continue;
    }
    const c = parse(text, entry.repo);
    const attested = c.publish_check?.passed === true && Boolean(c.publish_check?.date);
    if (!attested && !preview) {
      console.log(`[cases] ${entry.repo}: publish check not attested, skipped`);
      continue;
    }
    cases.push({ ...c, slug: entry.repo.split("/")[1], repo_full: entry.repo, attested });
  }
  return cases;
}
