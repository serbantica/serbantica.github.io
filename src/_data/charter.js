// Reads SITE_CHARTER.md at build time so the method explainer (How I build page)
// shows the charter's own wording for two-level validation (§4) and the
// deviation model (§6). The charter stays the single source; if its shape
// changes so that these parts cannot be read, the build fails loudly
// instead of publishing a stale or empty explainer.
import { readFileSync } from "node:fs";

const LEVELS = ["implementation", "criteria", "intent"];

function section(md, number) {
  const re = new RegExp(`^## ${number}\\. .*$([\\s\\S]*?)(?=^## \\d+\\. |(?![\\s\\S]))`, "m");
  const match = md.match(re);
  if (!match) throw new Error(`SITE_CHARTER.md: section ${number} not found`);
  return match[1];
}

// Strips bold markers and charter cross-references such as "(§8)".
const plain = (text) =>
  text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\s*\(§\d+\)/g, "").trim();

export default function () {
  const md = readFileSync(new URL("../../SITE_CHARTER.md", import.meta.url), "utf8");

  // §4: numbered list "1. **Title.** Text"
  const validation = [...section(md, 4).matchAll(/^\d+\.\s+\*\*(.+?)\*\*\s*(.+)$/gm)].map(
    ([, title, text]) => ({ title: title.replace(/\.$/, ""), text: plain(text) })
  );
  if (validation.length !== 2) {
    throw new Error(`SITE_CHARTER.md §4: expected 2 validation levels, found ${validation.length}`);
  }

  // §6: table rows "| Drift | Meaning | Usually fixed at |"
  const drifts = section(md, 6)
    .split("\n")
    .filter((line) => /^\|/.test(line) && !/^\|\s*(Drift|-)/.test(line))
    .map((line) => {
      const [name, meaning, fixedAt] = line.split("|").slice(1, 4).map(plain);
      const levels = LEVELS.filter((level) => fixedAt.toLowerCase().includes(level));
      return { name, meaning, fixedAt, levels };
    });
  if (drifts.length !== 3 || drifts.some((d) => !d.meaning || d.levels.length === 0)) {
    throw new Error("SITE_CHARTER.md §6: expected 3 drift rows, each with a meaning and a fix level");
  }

  // §7: table rows "| Thread | `slug` | What it covers |", read for display names.
  const threads = Object.fromEntries(
    [...section(md, 7).matchAll(/^\|\s*([^|]+?)\s*\|\s*`([a-z-]+)`\s*\|/gm)].map(([, name, slug]) => [slug, name])
  );
  if (Object.keys(threads).length === 0) throw new Error("SITE_CHARTER.md §7: no thread rows found");

  return { validation, drifts, levels: LEVELS, threads };
}
