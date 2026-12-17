# CLAUDE.md

Standing instructions for every session in this repo. The repo is public, so this file holds only what may be public.

## Source of truth

- [`SITE_CHARTER.md`](SITE_CHARTER.md): the decisions, principles and rules. Read it before any substantive change.
- [`CASE_TEMPLATE.md`](CASE_TEMPLATE.md): the structure of every case study and of every case repo's README.

The idea backlog is kept privately, outside this repo. Do not create one here.

If a prompt or a file conflicts with the charter, the charter wins. Raise the conflict with the owner instead of resolving it yourself.

## Publish rule (check it for every case, page and post, from the moment it enters this repo)

1. Built only from public material and the owner's general experience.
2. Nothing seen only inside an employer: no code, client data, internal metrics or unreleased decisions.
3. Clear of the owner's reserved topic. The owner keeps that list privately. Never ask for it, and never write it here or anywhere in this repo. If you are unsure whether something touches it, stop and ask.

## Workflow

- Never push to `main`. Work on a branch, open a pull request, and let the owner review and merge.
- Ask instead of inventing, above all for public text about the owner.
- Stage badges come from CI and are never hand-written.
- No secrets or credentials in the repo.
- Keep it simple: owner time is limited and irregular.

## Build

`npm ci && npm run build` writes the site to `_site/`. `npm run serve` previews it locally.
