// Build stamp: the date and commit this page was built from. Computed at
// build time, never typed.
import { execSync } from "node:child_process";

export default function () {
  let commit = process.env.GITHUB_SHA;
  if (!commit) {
    try {
      commit = execSync("git rev-parse HEAD", { encoding: "utf8" }).trim();
    } catch {
      commit = "";
    }
  }
  return {
    date: new Date().toISOString().slice(0, 10),
    commit: commit ? commit.slice(0, 7) : "local",
    commitUrl: commit ? `https://github.com/serbantica/serbantica.github.io/commit/${commit}` : "",
  };
}
