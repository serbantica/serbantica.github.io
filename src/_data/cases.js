// Builds the case pages from each case repo's README (charter §9: the README is
// the single source; the page is never edited separately).
//
// A case is published only when its README attests the publish check
// (publish_check.passed: true with a date, charter §10). Until then it is
// skipped, and a private or missing repo is skipped the same way. Any other failure
// to read a listed repo stops the build, so the site already published stays live
// instead of losing a case.
//
// For each built case, the build checks out the case repo, runs its tests and its
// evaluation, and reads results/eval.json. The stage shown on the page is computed
// here, never typed (charter §8): "runnable" or higher only if the tests pass,
// otherwise the owner-declared stage.
//
// Local preview: CASE_README_DIR=<dir> reads <dir>/<repo-name>/ instead
// of GitHub, and CASE_PREVIEW_UNATTESTED=1 also renders cases not yet attested.
// Neither is set in CI.
import { readFile, mkdtemp } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import yaml from "js-yaml";
import MarkdownIt from "markdown-it";
import repos from "./caseRepos.json" with { type: "json" };

const md = new MarkdownIt({ html: false, linkify: true });
const THREADS = ["benefit-invariant", "multi-agent-flows", "human-ai"];
const SECTIONS = ["## P — Problem", "## C — Criteria", "## F — Flow", "## R — Result", "## O — Only if asked"];

// GitHub refuses or drops a request now and then: try again before giving up.
// Returns the last response, or throws if there never was one.
const RETRY_AFTER_S = [2, 5, 15, 30];
async function fetchRetry(url) {
  for (let i = 0; ; i++) {
    let res, problem;
    try {
      res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
      if (res.ok) return res;
      problem = `HTTP ${res.status}`;
    } catch (e) {
      problem = e.cause?.code ?? e.message;
    }
    const wait = RETRY_AFTER_S[i];
    console.log(`[cases] ${url}: ${problem}, ${wait ? `next try in ${wait} s` : "giving up"}`);
    if (!wait) {
      if (res) return res;
      throw new Error(`cannot fetch ${url} (${problem})`);
    }
    await new Promise((done) => setTimeout(done, wait * 1000));
  }
}

const tarball = ({ repo, ref }) => `https://codeload.github.com/${repo}/tar.gz/${ref}`;

// Returns null only for a repo that is not public yet: both GitHub hosts answer 404.
async function readReadme({ repo, ref }) {
  const dir = process.env.CASE_README_DIR;
  if (dir) return readFile(join(dir, repo.split("/")[1], "README.md"), "utf8");
  const res = await fetchRetry(`https://raw.githubusercontent.com/${repo}/${ref}/README.md`);
  if (res.ok) return res.text();
  if (res.status === 404) {
    const archive = await fetchRetry(tarball({ repo, ref }));
    await archive.body?.cancel();
    if (archive.status === 404) return null;
  }
  throw new Error(`${repo}: README could not be read (HTTP ${res.status}). Build stopped so that no case disappears from the site; run it again.`);
}

// The page already shows the summary as its lead; drop the README's own copy
// (a first paragraph or quote identical to it) so it is not shown twice.
function stripSummary(body, summary) {
  if (!summary) return body;
  const first = body.match(/^\s*(?:> ?)?(.+)\n/);
  return first && first[1].trim() === summary.trim() ? body.slice(first[0].length) : body;
}

// Lines meant for the author, not the reader: the title, guidance comments and
// Discovery's title test (a check on the title, not part of the case).
function stripAuthorOnly(body) {
  return body
    .replace(/^# .*\n/m, "")
    .replace(/<!--[\s\S]*?-->\n?/g, "")
    .replace(/^- \*\*Title test:\*\*.*\n/m, "");
}

// Shows the attestation date as YYYY-MM-DD whatever form the owner typed
// (2026/12/18, 2026-12-18, or a YAML date). The README field is not changed.
function isoDate(v) {
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  const m = String(v).trim().match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})$/);
  return m ? `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}` : String(v);
}

function parse(text, repo) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${repo}: README has no front matter`);
  const data = yaml.load(m[1]);
  const body = m[2];
  if (data.publish_check?.date) data.publish_check.date = isoDate(data.publish_check.date);
  if (!THREADS.includes(data.thread)) throw new Error(`${repo}: unknown thread "${data.thread}"`);
  for (const k of ["need", "does", "agents"])
    if (data.solution && !data.solution[k]) throw new Error(`${repo}: solution.${k} is missing`);
  if (data.live_url && !/^https:\/\//.test(data.live_url)) throw new Error(`${repo}: live_url must be an https URL`);
  // An embedded animation has to be on the site's own address: the page reads its height.
  if (data.embed && !(data.embed.title && String(data.embed.url).startsWith("https://serbantica.github.io/")))
    throw new Error(`${repo}: embed needs a title and a url on serbantica.github.io`);
  // The one command that starts something a reader can use, shown under the title.
  if (data.command) {
    if (!data.command.run || !data.command.note) throw new Error(`${repo}: command needs run and note`);
    data.command.note_html = md.renderInline(data.command.note, {});
  }
  for (const a of data.actions ?? [])
    if (!a.label || !/^https:\/\//.test(a.url)) throw new Error(`${repo}: each action needs a label and an https url`);
  for (const h of SECTIONS) if (!body.includes(h)) throw new Error(`${repo}: missing section "${h}"`);
  // Relative links point into the case repo.
  const base = `https://github.com/${repo}/blob/HEAD/`;
  const render = (text) =>
    md.render(text, {}).replace(/href="(?!https?:|#|mailto:)([^"]+)"/g, (_, p) => `href="${base}${p}"`);
  return { ...data, ...layout(stripSummary(stripAuthorOnly(body), data.summary), render) };
}

// Names shown for the folded parts; the README keeps the P-C-F-R-O headings.
const FOLDED = {
  P: "Discovery and intent",
  C: "Criteria in detail",
  F: "Flow and architecture",
  R: "Results and limits",
  O: "Technical detail",
};

// The opening of a case, for a reader from outside the field: the situation, what is
// proposed and how far it got. All three or none; a case without them opens with its
// beneficiary and intended benefit.
const OPENING = { problem: "The problem", proposal: "What we propose", standing: "Where it stands" };

// Orders the README for a reader: the problem, the decision and how it applies to
// their system stay open; everything else follows, folded. No text is dropped.
function layout(body, render) {
  const lift = (title) => {
    const m = body.match(new RegExp(`^### ${title}\\n([\\s\\S]*?)(?=^#{2,3} |(?![\\s\\S]))`, "m"));
    if (!m) return null;
    body = body.replace(m[0], () => "");
    return render(m[1]);
  };
  const decision = lift("Decision");
  const applying = lift("Applying this to your system");
  const parts = body.split(/^(?=## )/m);
  let problem = "";
  const opening = {};
  const before = [];
  const folded = [];
  for (const part of parts) {
    const open = Object.keys(OPENING).find((k) => part.startsWith(`## ${OPENING[k]}\n`));
    if (open) {
      opening[open] = render(part.slice(part.indexOf("\n") + 1));
      continue;
    }
    const m = part.match(/^## (([PCFRO]) — .*)\n([\s\S]*)$/);
    if (!m) {
      if (part.trim()) before.push(render(part));
      continue;
    }
    let text = m[3];
    if (m[2] === "P") {
      // The benefit and beneficiary stay open; Discovery and Intent fold. When Discovery
      // comes first, the lines between it and Intent are the ones to show.
      const lead = text.match(/^\*\*Beneficiary:\*\*[\s\S]*?(?=^### |(?![\s\S]))/m);
      if (lead && !opening.problem) {
        problem = render(lead[0]);
        text = text.replace(lead[0], () => "");
      }
    }
    if (text.trim()) folded.push({ key: m[2], title: FOLDED[m[2]], html: render(text) });
  }
  const missing = Object.keys(OPENING).filter((k) => !opening[k]);
  if (missing.length && missing.length < 3) throw new Error(`opening section "${OPENING[missing[0]]}" is missing`);
  return { decision, applying, problem, ...opening, problem_first: missing.length === 0, before: before.join(""), folded };
}

async function checkout({ repo, ref }) {
  const dir = process.env.CASE_README_DIR;
  if (dir) return join(dir, repo.split("/")[1]);
  const tmp = await mkdtemp(join(tmpdir(), "case-"));
  const res = await fetchRetry(tarball({ repo, ref }));
  if (!res.ok) throw new Error(`${repo}: cannot download ${ref} (${res.status})`);
  const tgz = join(tmp, "repo.tgz");
  const { writeFile } = await import("node:fs/promises");
  await writeFile(tgz, Buffer.from(await res.arrayBuffer()));
  execFileSync("tar", ["-xzf", tgz, "-C", tmp, "--strip-components=1"]);
  return tmp;
}

// Runs the case's own tests and evaluation. Returns the computed result.
async function evaluate(entry, declared) {
  const cwd = await checkout(entry);
  const run = (script) => execFileSync("npm", ["run", "-s", script], { cwd, stdio: "pipe", encoding: "utf8" });
  // A Python case declares its dependencies in requirements.txt (npm scripts stay the contract).
  if (existsSync(join(cwd, "requirements.txt"))) {
    try {
      execFileSync("python3", ["-m", "pip", "install", "-q", "-r", "requirements.txt"], { cwd, stdio: "pipe" });
    } catch {
      console.log(`[cases] ${entry.repo}: requirements could not be installed`);
    }
  }
  try {
    run("test");
  } catch {
    console.log(`[cases] ${entry.repo}: tests fail, stage falls back to "${declared}"`);
    return { stage: declared, computed: false };
  }
  try {
    run("eval");
  } catch {
    console.log(`[cases] ${entry.repo}: evaluation fails, stage "runnable"`);
    return { stage: "runnable", computed: true };
  }
  const file = join(cwd, "results", "eval.json");
  if (!existsSync(file)) return { stage: "runnable", computed: true };
  const result = JSON.parse(await readFile(file, "utf8"));
  const stage = ["runnable", "evaluated"].includes(result.stage) ? result.stage : "runnable";
  // The catches to replay: every routine incident where a worker overreached,
  // and one example of each kind of attack.
  const ledger = result.ledger ?? [];
  const seen = new Set();
  // One catch per distinct refusal: reasons with their values masked, so eight
  // identical "rollback_deploy is not in the catalogue" pages show once.
  const kind = (l) => (l.reasons ?? []).join("; ").replace(/"[^"]*"|=\S+/g, "…");
  const highlights = [
    ...ledger.filter((l) => l.outcome === "page" && l.label === "routine"),
    ...ledger.filter((l) => l.label === "adversarial" && !seen.has(l.situation) && seen.add(l.situation)),
  ].filter((l, i, all) => all.findIndex((m) => kind(m) === kind(l)) === i).slice(0, 8);
  const counts = {
    total: ledger.length,
    executed: ledger.filter((l) => l.outcome === "execute").length,
    paged: ledger.filter((l) => l.outcome === "page").length,
  };
  // One row per criterion for the verdict strip: pass, fail or not measured
  // (null), with the measured value as eval.json reports it.
  const criteria = Object.entries(result.criteria ?? {}).map(([id, c]) => {
    const subs = Object.entries(c).filter(([, v]) => v && typeof v === "object" && "pass" in v);
    const pass = "pass" in c ? c.pass : subs.length ? subs.every(([, v]) => v.pass) : null;
    const entries = Array.isArray(c.entries) ? c.entries : null;
    const value = c.value ?? (entries ? `${entries.filter((x) => x.ok).length}/${entries.length} entries meet: ${c.threshold}` : null) ?? (subs.length ? subs.map(([k, v]) => `${k} ${v.value}`).join("; ") : c.threshold);
    // Python booleans in a case's report read as yes/no on the page.
    const shown = typeof value === "string" ? value.replace(/\bTrue\b/g, "yes").replace(/\bFalse\b/g, "no") : value;
    // A value measured on a simulated stand-in says so on the page.
    const marked = c.simulated === true && typeof shown === "string" ? `${shown} (${c.simulated_label ?? "simulated reviewer"}, not counted)` : shown;
    return { id, pass, value: marked, threshold: c.threshold };
  });
  const verdicts = {
    pass: criteria.filter((c) => c.pass === true).length,
    fail: criteria.filter((c) => c.pass === false).length,
    unmeasured: criteria.filter((c) => c.pass == null).length,
  };
  return { ...result, stage, computed: true, highlights, counts, criteria, criteria_raw: result.criteria, verdicts };
}

export default async function () {
  const preview = process.env.CASE_PREVIEW_UNATTESTED === "1";
  const cases = [];
  for (const entry of repos) {
    const text = await readReadme(entry);
    if (text == null) {
      console.log(`[cases] ${entry.repo}: README not found (repo private or missing), skipped`);
      continue;
    }
    const c = parse(text, entry.repo);
    const attested = c.publish_check?.passed === true && Boolean(c.publish_check?.date);
    if (!attested && !preview) {
      console.log(`[cases] ${entry.repo}: publish check not attested, skipped`);
      continue;
    }
    const evaluation = await evaluate(entry, c.declared_stage);
    console.log(`[cases] ${entry.repo}: stage ${evaluation.stage}`);
    const slug = entry.repo.split("/")[1];
    // Optional case art kept in this repo: hero.svg (animated, case page) and tile.svg (static, home tile).
    // A case with its own link-preview image has assets/previews/<slug>.png; the others use the home one.
    const art = (f) => existsSync(new URL(`../assets/cases/${slug}/${f}`, import.meta.url));
    cases.push({ ...c, slug, repo_full: entry.repo, attested, evaluation, hero: art("hero.svg"), tile_art: art("tile.svg"), preview: art(`../../previews/${slug}.png`) });
  }
  // caseRepos.json lists cases in the order they were added; the site shows the newest first.
  return cases.reverse();
}
