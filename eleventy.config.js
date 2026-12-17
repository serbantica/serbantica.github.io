// Eleventy configuration. Only src/ is rendered; the repo's root documents
// (charter, template, backlog) stay repository files, not site pages.
export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
}

export const config = {
  dir: {
    input: "src",
    output: "_site",
  },
};
