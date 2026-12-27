# serbantica.github.io

Source of a personal website that presents AI prototypes as case studies, each linked to its own public repository.

Live site: https://serbantica.github.io/

- [`SITE_CHARTER.md`](SITE_CHARTER.md): the site's constitution: principles, rules and decisions.
- [`CASE_DISCOVERY_TEMPLATE.md`](CASE_DISCOVERY_TEMPLATE.md): the structure every case study follows.

Built with [Eleventy](https://www.11ty.dev/) and deployed to GitHub Pages by GitHub Actions. Build locally with `npm ci && npm run build`.

## Case pages

Case pages are generated at build time from the README of each repository listed in [`src/_data/caseRepos.json`](src/_data/caseRepos.json). A case is built only when its README attests the publish check (`publish_check.passed: true` with a date). Until then, and while its repository is private, it is skipped. If GitHub fails to serve a listed repository for any other reason, the build retries and then stops, so the published site stays as it was.

To preview a case that is not yet attested, put its repository next to this one and run:

```sh
CASE_README_DIR=.. CASE_PREVIEW_UNATTESTED=1 npx eleventy --serve
```

Neither variable is set in CI, so a preview never reaches the live site.

For each case it builds, the site downloads the case repo, runs its tests and its evaluation (`npm test`, `npm run eval`), and reads `results/eval.json`. The stage on the page and the ledger come from that run, never from text typed into the page (charter §8). If the case's tests fail, the stage falls back to the owner-declared stage.

The home page's card for a case comes from the `solution` block in the same README front matter. Without it, the card shows the case's title and summary.

The images shown when a page is shared (`src/assets/previews/`) are drawn by `node scripts/link-previews.cjs`, run by hand after a change to the headline, the tagline or a case's art.

Visits are counted with [Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/about/), without cookies. The token is `analyticsToken` in `src/_data/site.json`; it is public by design. Leave it empty to turn counting off. Live pages of the case repos are counted only if they carry the same snippet.

Text is licensed under [CC BY-NC 4.0](LICENSE-CONTENT), code under the [MIT License](LICENSE).
