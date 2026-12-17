# Case Template

Every case study follows this structure. It is written as the **README of the case's own repo**, and the site page is generated from that README. The README is the single source of the case, so the site page is never edited separately.

Rules behind the structure are in [`SITE_CHARTER.md`](SITE_CHARTER.md). In short:

- The benefit and the intent come first and are kept for the project's whole life (charter §2–3).
- Criteria are defined **before** technology choices, and each one traces back to the intent (§3, §6).
- Criteria are validated in development (CI) **and** in use, where a user sees them (§4).
- Stage badges come from CI. Do not type a stage above "decision-model" anywhere (§8).
- "Publish check passed" is an attestation by the owner, with a date (§10).

How to use it:

1. Copy everything below the line into the case repo's `README.md`.
2. Fill the front matter and every section. Delete the guidance comments (`<!-- ... -->`).
3. Keep the section headings exactly as written: the site generator relies on them.

---

````markdown
---
title: ""                  # Short name of the case
summary: ""                # One sentence: who benefits, and how
thread: ""                 # One of: benefit-invariant | multi-agent-flows | hmai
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

## P — Benefit and beneficiary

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

**Intent change log** (explicit changes only):

| Date | Change | Reason | Decided by |
|---|---|---|---|
| | | | |

## C — Criteria

<!-- Defined before any technology choice. Each criterion is a measurable threshold
     and traces to an element of the intent. A criterion that traces to nothing is criteria drift. -->

| ID | Criterion | Traces to (intent) | Threshold | Checked in development (CI) | Checked in use (where the user sees it) |
|---|---|---|---|---|---|
| C1 | | | | | |

**Automated judges.** <If any criterion is scored by an automated judge, such as an LLM: the human-agreement check, with sample size, current agreement rate, and the agreement level below which the judge is not trusted. Otherwise: "None".>

**Criteria change log.** A threshold is never lowered silently.

| Date | Criterion | Before → after | Level (implementation / criteria / intent) | Reason |
|---|---|---|---|---|
| | | | | |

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

## R — Results

- **Stage:** <shown from CI; see the badge above>
- **Criteria results:**

| ID | Threshold | Result | Measured where |
|---|---|---|---|
| C1 | | | |

- **In-use validation (required):** <how the product shows and checks its criteria where the user sees them, and what was observed>
- **Judge agreement:** <if automated judges are used: the result of the human-agreement check>
- **Drift observed:** <criteria / Goodhart / intent drift, if any, and the level at which it was fixed: implementation, criteria or intent>
- **Swap demo (required on the benefit-invariant thread):** <what part was replaced, the criteria results before and after, and whether the benefit held>
- **Limits:** <what this case does not show>

## O — Technical detail

<!-- Pointers only. The technical detail lives in the repo, not on the page. -->

- How to run: `<path or command>`
- Tests: `<path>`
- Evals and thresholds: `<path>`
- Data: `<path, and its public source>`
````
