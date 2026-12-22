// Eleventy configuration. Only src/ is rendered; the repo's root documents
// (charter, template, backlog) stay repository files, not site pages.
import { readFileSync } from "node:fs";
import MarkdownIt from "markdown-it";

const labels = JSON.parse(readFileSync(new URL("./src/_data/labels.json", import.meta.url), "utf8"));

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  // At the root, so the live pages of the case repos show it too.
  eleventyConfig.addPassthroughCopy("src/favicon.ico");
  // Links inside a sentence kept in a data file.
  const md = new MarkdownIt({ html: false });
  eleventyConfig.addFilter("mdInline", (text) => md.renderInline(text));
  // English label for an identifier a case repo reports in its own language.
  eleventyConfig.addFilter("label", (code) =>
    code == null ? code : labels[code] ?? String(code).replace(/_/g, " ")
  );
}

export const config = {
  dir: {
    input: "src",
    output: "_site",
  },
};
