// Draws the link-preview images (1200×630 PNG) in src/assets/previews/:
// home.png, plus one for each case that has art. Not part of the build: run it by hand
// after changing the headline, the tagline or a case's art, and commit the result.
//   node scripts/link-previews.cjs      (needs Playwright with Chromium)
const { readFileSync, readdirSync, existsSync } = require("node:fs");
const { join } = require("node:path");
const { chromium } = require("playwright");

const src = join(__dirname, "..", "src");
const site = JSON.parse(readFileSync(join(src, "_data/site.json"), "utf8"));
const uri = (file, type) => `data:${type};base64,${readFileSync(file).toString("base64")}`;
const font = "https://fonts.googleapis.com/css2?family=Geist:wght@400;600;700&display=swap";
const page = (body) => `<!DOCTYPE html><link rel="stylesheet" href="${font}"><style>
  body { margin: 0; width: 1200px; height: 630px; box-sizing: border-box; padding: 70px 80px; background: #fff;
    font-family: Geist, Inter, system-ui, sans-serif; color: #1e1f24; display: flex; flex-direction: column; }
  .name { font-size: 38px; font-weight: 700; } .ai { color: #1384c2; }
  .home { flex: 1; display: flex; align-items: center; gap: 60px; }
  h1 { font-size: 74px; line-height: 1.1; letter-spacing: -0.02em; margin: 0 0 28px; }
  p { font-size: 36px; line-height: 1.35; color: #3a3d46; margin: 0; }
  .art { flex: 1; min-height: 0; display: flex; justify-content: center; } .art img { height: 100%; }
</style><div class="name">${site.name} <span class="ai">+ AI</span></div>${body}`;

(async () => {
  const browser = await chromium.launch();
  const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const draw = async (name, body) => {
    await tab.setContent(page(body), { waitUntil: "networkidle" });
    await tab.evaluate(() => document.fonts.ready);
    await tab.screenshot({ path: join(src, "assets/previews", `${name}.png`) });
  };
  await draw("home", `<div class="home"><div><h1>${site.headline.replace("AI", '<span class="ai">AI</span>')}</h1><p>${site.tagline}</p></div>
    <img src="${uri(join(src, "assets/aim-robot.png"), "image/png")}" height="330"></div>`);
  for (const slug of readdirSync(join(src, "assets/cases"))) {
    const tile = join(src, "assets/cases", slug, "tile.svg");
    if (existsSync(tile)) await draw(slug, `<div class="art"><img src="${uri(tile, "image/svg+xml")}"></div>`);
  }
  await browser.close();
})();
