# serbantica.github.io

Source of a personal website that presents AI prototypes as case studies, each linked to its own public repository.

Live site: https://serbantica.github.io/

- [`SITE_CHARTER.md`](SITE_CHARTER.md): the site's constitution: principles, rules and decisions.
- [`CASE_TEMPLATE.md`](CASE_TEMPLATE.md): the structure every case study follows.

Built with [Eleventy](https://www.11ty.dev/) and deployed to GitHub Pages by GitHub Actions. Build locally with `npm ci && npm run build`.

## Case pages

Case pages are generated at build time from the README of each repository listed in [`src/_data/caseRepos.json`](src/_data/caseRepos.json). A case is built only when its README attests the publish check (`publish_check.passed: true` with a date). Until then, and while its repository is private, it is skipped.

To preview a case that is not yet attested, put its repository next to this one and run:

```sh
CASE_README_DIR=.. CASE_PREVIEW_UNATTESTED=1 npx eleventy --serve
```

Neither variable is set in CI, so a preview never reaches the live site.

Text is licensed under [CC BY-NC 4.0](LICENSE-CONTENT), code under the [MIT License](LICENSE).
