# Case Template

Every case study follows the author's **P-C-F-R-O** structure:

- **P — Problem**: the benefit and the beneficiary, and the intent behind them.
- **C — Criteria**: measurable thresholds derived from the benefit, defined before any technology choice.
- **F — Flow**: the flow and architecture, with replaceable parts visibly marked.
- **R — Result**: what was measured, always including validation of the criteria in use.
- **O — Only if asked**: technical detail. It lives in the repo, and the page only points to it.

Each case is written as the **README of the case's own repo**, and the site page is generated from that README. The README is the single source of the case, so the site page is never edited separately.

The README shows the **current state** of the case. Its **history** lives in log files in the case repo, linked from the README: the intent change log, the criteria change log and the details of the human-agreement checks for automated judges (see [Log files](#log-files) below).

Rules behind the structure are in [`SITE_CHARTER.md`](SITE_CHARTER.md). In short:

- The benefit and the intent come first and are kept for the project's whole life (charter §2–3).
- Criteria are defined **before** technology choices, and each one traces back to the intent (§3, §6).
- Criteria are validated in development (CI) **and** in use, where a user sees them (§4).
- Stage badges come from CI. Do not type a stage above "decision-model" anywhere (§8).
- "Publish check passed" is an attestation by the owner, with a date (§10).

How to use it:

1. Copy the README block below into the case repo's `README.md`.
2. Fill the front matter and every section. Delete the guidance comments (`<!-- ... -->`).
3. Keep the section headings exactly as written: the site generator relies on them.
4. Create the three log files in the case repo's `docs/` folder, from the skeletons under [Log files](#log-files).
5. Fill the case repo's **About** box on GitHub (gear icon on the repo page): the description is the front matter's `summary`, and the website is the case page, `https://serbantica.github.io/cases/<repo>/`. This is a manual step: GitHub keeps these fields in the repo settings, not in a file.
6. Add the repo to [`src/_data/caseRepos.json`](src/_data/caseRepos.json) in this repo. The case page is built only once the README attests the publish check.

## README

````markdown
---
title: ""                  # Short name of the case
summary: ""                # One sentence: who benefits, and how
thread: ""                 # One of: benefit-invariant | multi-agent-flows | human-ai
sector: ""                 # The sector the case is set in. No two consecutive cases share a sector
declared_stage: concept    # Owner-declared only: concept | decision-model
repo: ""                   # https://github.com/<owner>/<case-repo>
intent_owner: ""           # Who holds the mandate to change the intent
publish_check:
  passed: false            # Owner attestation against the publish rule (charter §10)
  date: ""                 # YYYY-MM-DD of the attestation
---

# <Case title>

<!-- Stage badge goes here. It is produced by this repo's CI, never typed by hand.
     Until CI exists, the site shows the declared_stage from the front matter. -->

> <One-sentence summary, same as in the front matter.>

## P — Problem: benefit and beneficiary

**Beneficiary:** <who, specifically. A role or a person-type, not "users".>

**Intended benefit:** <what becomes better for them. Stated once and kept for the project's life.>

### Intent

<!-- Intent is written in its own words, separate from the criteria.
     It changes only by an explicit, recorded decision of the intent owner. -->

- **Initial request, as first stated:** "<the request in its original words>"
- **Clarified benefit:** <the benefit as understood after clarification>
- **How it was clarified:** <conversations, observation, a first prototype shown, etc.>
- **Long-term satisfaction signal:** <what would show, later on, that the beneficiary is still well served>
- **Intent owner:** <who holds the mandate to change the intent>

**Intent change log:** [docs/intent-log.md](docs/intent-log.md) (explicit changes only)

## C — Criteria

<!-- Defined before any technology choice. Each criterion is a measurable threshold
     and traces to an element of the intent. A criterion that traces to nothing is criteria drift. -->

| ID | Criterion | Traces to (intent) | Threshold | Checked in development (CI) | Checked in use (where the user sees it) |
|---|---|---|---|---|---|
| C1 | | | | | |

**Automated judges.** <If any criterion is scored by an automated judge, such as an LLM: which criteria, the current agreement rate with human judgment, and the agreement level below which the judge is not trusted. Details of each check: [docs/judge-agreement.md](docs/judge-agreement.md). Otherwise: "None".>

**Criteria change log:** [docs/criteria-log.md](docs/criteria-log.md). A threshold is never lowered silently.

## F — Flow and architecture

<!-- The flow from the beneficiary's point of view, then the parts.
     Replaceable parts are visibly marked: dashed in the diagram, "yes" in the table. -->

```mermaid
flowchart LR
  U[Beneficiary] --> A[Component A]
  A --> B[Component B]
  classDef replaceable stroke-dasharray: 5 5
  class B replaceable
```

| Component | Role | Replaceable | Current choice |
|---|---|---|---|
| | | yes / no | |

## R — Result

- **Stage:** <shown from CI; see the badge above>
- **Criteria results:**

| ID | Threshold | Result | Measured where |
|---|---|---|---|
| C1 | | | |

- **In-use validation (required):** <how the product shows and checks its criteria where the user sees them, and what was observed>
- **Judge agreement:** <if automated judges are used: the result of the latest human-agreement check; details in [docs/judge-agreement.md](docs/judge-agreement.md)>
- **Drift observed:** <criteria / Goodhart / intent drift, if any, and the level at which it was fixed: implementation, criteria or intent>
- **Swap demo (required on the benefit-invariant thread):** <what part was replaced, the criteria results before and after, and whether the benefit held>
- **Limits:** <what this case does not show>

## O — Only if asked: technical detail

<!-- Pointers only. The technical detail lives in the repo, not on the page. -->

- How to run: `<path or command>`
- Tests: `<path>`
- Evals and thresholds: `<path>`
- Data: `<path, and its public source>`
````

## Log files

Each log is append-only: a new row for each change, newest at the bottom. Nothing is edited out.

`docs/intent-log.md`:

```markdown
# Intent change log

Explicit changes to the intent only, each decided by the intent owner (charter §3).

| Date | Change | Reason | Decided by |
|---|---|---|---|
```

`docs/criteria-log.md`:

```markdown
# Criteria change log

Every change to a criterion or a threshold, with the level at which it was made (charter §6). A threshold is never lowered silently.

| Date | Criterion | Before → after | Level (implementation / criteria / intent) | Reason |
|---|---|---|---|---|
```

`docs/judge-agreement.md`:

```markdown
# Human-agreement checks for automated judges

Each check compares an automated judge with human judgment on a sample (charter §5, meta-evaluation). A falling agreement rate means the criteria are drifting from the intent, even when every score is green.

| Date | Judge (model, prompt version) | Criteria judged | Sample size | Agreement rate | Trust threshold | Action taken |
|---|---|---|---|---|---|---|
```
