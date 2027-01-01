# Case Template

Every case opens with three short sections for a reader from outside the field: **The problem**, **What we propose** and **Where it stands**. The site shows them first, before any criterion. After them, every case study follows the author's **P-C-F-R-O** structure:

- **P — Problem**: the benefit and the beneficiary, and the intent behind them. It opens with **Discovery**: what the whole product offers a client, before anything about our validation feature.
- **C — Criteria**: measurable thresholds that make the benefit checkable. The owner chooses and defends each one; some protect the benefit, others guard against a risk to it.
- **F — Flow**: the flow and architecture, with replaceable parts visibly marked. It ends with **Applying this to your system**: how the same method would be applied to a client's own system.
- **R — Result**: what was measured, always including validation of the criteria in use.
- **O — Only if asked**: technical detail. It lives in the repo, and the page only points to it.

Each case is written as the **README of the case's own repo**, and the site page is generated from that README. The README is the single source of the case, so the site page is never edited separately.

The README shows the **current state** of the case. Its **history** lives in log files in the case repo, linked from the README: the intent change log, the criteria change log and the details of the human-agreement checks for automated judges (see [Log files](#log-files) below).

Rules behind the structure are in [`SITE_CHARTER.md`](SITE_CHARTER.md). In short:

- The page opens with the situation, not with what we validate. Someone who reads only the title, the summary and "The problem" can retell the problem to someone else, without the words "agent", "drift" or "harness".
- Discovery comes first. Its product questions are answered before its validation questions, and the criteria (C) are not negotiated until Discovery has no OPEN field.
- The benefit and the intent come first and change only by an explicit, recorded decision of their owner (charter §2–3).
- Each criterion traces to the intent, or to a risk to it, and names which (§3, §6).
- Criteria are validated in development (CI) **and** in use, where a user sees them (§4).
- Stage badges come from CI. Do not type a stage above "decision-model" anywhere (§8).
- "Publish check passed" is an attestation by the owner, with a date (§10).

How to use it:

1. Copy the README block below into the case repo's `README.md`.
2. Fill Discovery first, one question at a time, then the front matter and every other section. A field not yet settled says `OPEN`; it is asked, never guessed. Delete the guidance comments (`<!-- ... -->`).
3. Write the opening in two passes (see [The opening](#the-opening)). Title, summary, "The problem" and "What we propose" come right after Discovery, before the criteria. "Where it stands" comes after the results. The site build fails if a case has only some of the three sections.
4. Keep the section headings exactly as written: the site generator relies on them.
5. Create the three log files in the case repo's `docs/` folder, from the skeletons under [Log files](#log-files).
6. Fill the case repo's **About** box on GitHub (gear icon on the repo page): the description is the front matter's `summary`, and the website is the case page, `https://serbantica.github.io/cases/<repo>/`. This is a manual step: GitHub keeps these fields in the repo settings, not in a file.
7. Add the repo to [`src/_data/caseRepos.json`](src/_data/caseRepos.json) in this repo. The case page is built only once the README attests the publish check.

## The opening

A case is a business use case first and an evaluation second. The reader follows one line: in this situation, this person has this problem; here is what we propose; here is what our validation adds; here is how far it got.

| Part | What it answers | Example (School air) |
|---|---|---|
| Title | The question or the gain, in the words of the person who has the problem | Pollution this morning: do the children go out? |
| Summary | Who, when, and what they have to decide | On a school morning in Bucharest, a director decides whether the children play outside, often without knowing how clean the air is. |
| The problem | What goes wrong today, who gets hurt, and what each mistake costs | A wrong yes exposes the children. A wrong no costs them play and sport. |
| What we propose | What the person gets; what already exists; **what we add, the validation layer**; about three steps; the criteria that measure it | Air apps already show numbers, and an AI agent can turn them into a decision. What we add is a validation layer that checks the decision, the agent and the person who approves it. |
| Where it stands | What works, what fails and what is simulated: the product first, then the validation layer | It caught only about half of the bad mornings, and almost half of its alerts were false. |

Check the opening before the criteria are negotiated, and again before publishing:

1. **Retell test.** Someone from outside the field reads the title, the summary and "The problem", and can retell the problem without the words "agent", "drift" or "harness".
2. **Added value test.** The same person reads "What we propose" and can say what we add to the tools that already exist: the validation layer, what it checks, and why that check is needed.
3. **Criteria test.** One sentence says which criteria measure the product and which measure the validation layer. Every criterion is in one of the two groups.
4. **Honesty test.** Nothing in the opening is stronger than the measured results, and a step that does not run yet is described as designed, not as working.

## README

````markdown
---
title: ""                  # The situation or the gain, in the words of the person who has the problem
summary: ""                # One sentence: who, when, and what they have to decide or do
thread: ""                 # One of: benefit-invariant | multi-agent-flows | human-ai
sector: ""                 # The sector the case is set in. No two consecutive cases share a sector
solution:                  # The case's card on the home page: what it offers, in plain words
  need: ""                 # The need it answers, as a short title. No result stronger than the measured one
  does: ""                 # One sentence: what the system does
  agents: ""               # What is live, simulated or rule-based today
declared_stage: concept    # Owner-declared only: concept | decision-model
repo: ""                   # https://github.com/<owner>/<case-repo>
live_url: ""               # Optional: where the product shows its criteria in use (charter §4), e.g. a static dashboard
# embed:                   # Optional: an animation shown on the case page itself, under the title
#   title: "What it shows, for a reader who cannot see it"
#   url: "https://serbantica.github.io/..."
# command:                 # Optional: the one command that starts it, highlighted under the title
#   run: "uvx ..."
#   note: "What it needs and what it does to the reader's files; Markdown links allowed"
# actions:                 # Optional: buttons under the title, for something the reader can take
#   - label: "Download the skill"
#     url: "https://..."
                           # The live page must link back, at its top, to its case page (https://serbantica.github.io/cases/<repo-name>/) and to the home page
intent_owner: ""           # Who holds the mandate to change the intent
publish_check:
  passed: false            # Owner attestation against the publish rule (charter §10)
  date: ""                 # YYYY-MM-DD of the attestation
---

# <Case title>

<!-- Stage badge goes here. It is produced by this repo's CI, never typed by hand.
     Until CI exists, the site shows the declared_stage from the front matter. -->

> <One-sentence summary, same as in the front matter.>

## The problem

<!-- Who, at what moment, and what goes wrong today. Who gets hurt by it. No "agent", "drift" or "harness" here.
     A factual claim about the world carries its public source. -->

## What we propose

<!-- What the person gets. Then what already exists, and "What we add is a **validation layer**" with what it checks.
     Then how it works in about three steps, with the reason for the check. Close with the criteria:
     which measure the product, which measure the validation layer.
     Say "designed to" for any step that does not run yet. -->

## Where it stands

<!-- What works and what does not, the product first, then the validation layer, in plain words, no stronger than the measured results.
     Say what is simulated. The stage and the criteria are added below it by the site's build. -->

## P — Problem: benefit and beneficiary

### Discovery

<!-- Settled with the owner before anything else, one question at a time.
     First the product layer: what the whole prototype offers a potential client.
     Only then the validation layer: where our validation feature belongs.
     A field not yet settled says OPEN. Criteria (C) are not negotiated while any field is OPEN. -->

**The product**

- **Who uses it, and in what situation:** <the person and the moment they reach for it>
- **What they do today without it, and what hurts:** <the current workaround and its cost>
- **Who decides to adopt it, or pays:** <often not the beneficiary, e.g. an institution rather than the person cared for>
- **What would make them abandon it after a month:** <the failure that ends adoption, not the one that makes news>

**Where validation belongs**

- **Where the product could look fine while working against the beneficiary:** <the silent failure. The validation feature sits here.>
- **Title test:** <does the title name the product's benefit, or only the feature's? Answer yes or no, and why. Kept in the README, left off the site page.>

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

<!-- Each criterion is a measurable threshold you choose and can defend. It traces to an element
     of the intent, or to a risk to it (say which). A criterion that traces to nothing is criteria drift. -->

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

### Decision

<!-- The one choice that shaped this case, in four short lines, in plain words.
     The first three are close to an Architecture Decision Record. The last one names the new fact that would reopen it. -->

- **Chosen:** <what was chosen>
- **Rejected:** <the alternative that was left out>
- **Why:** <one sentence>
- **What would reopen it:** <the new fact that would change the choice>

### Applying this to your system

<!-- How the owner would apply this case's method to a client's own system, written to the client ("I", "you").
     The five steps are the same in every case; only their concrete content differs.
     Promise nothing the case has not measured. The last line is required: say plainly which parts
     of this case are simulated or rule-based, and where the client's real agent or LLM would plug in. -->

1. **Discovery with you:** <the first questions, specific to this kind of system>
2. **Intent and criteria, written together:** <what we write down, who owns the intent, which of this case's criteria are likely to carry over and which are rewritten>
3. **Where the check sits in your system:** <the hook, monitor or contract, the exact point in your flow where it sits, and where your own agent plugs in>
4. **Who approves:** <who owns the intent, and who approves a change to a criterion or a threshold>
5. **What CI computes, and what you see in use:** <the stage and criteria computed on every change, and the view where your users see the criteria>

- **What I need from you:** <access, logs, owners, sample data>
- **What you get:** <what stays with you at the end>
- **Real or simulated in this case:** <which parts are simulated or rule-based, and what that leaves unproven for your system>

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
