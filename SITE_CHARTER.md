# Site Charter

This charter is the constitution of the site. It records the decisions every case study, page and session works from. When a prompt, a file or a habit conflicts with this charter, the charter wins until it is changed in the way described at the end.

## 1. Purpose and scope

The site presents AI prototypes as case studies. Each case links to its own public GitHub repository. Everything is built on the owner's personal accounts, in cloud sessions, and written in English.

In scope:
- case studies of prototypes, each following [`CASE_DISCOVERY_TEMPLATE.md`](CASE_DISCOVERY_TEMPLATE.md);
- a home page that shows what the owner builds, with the cases as solutions;
- a statement of how the owner works with AI agents, with a link to what demonstrates it;
- runnable demos that need a small server, under the conditions in §11;
- one About page, approved by the owner and dated: who he is and what to come to him for, the pattern he keeps seeing, and the position he takes on it.

Out of scope for now:
- news commentary (phase 1 has none; see §12).

## 2. Central concept: benefit for a beneficiary

Every project is defined by its **intended benefit for a specific beneficiary**. The benefit is stated at the start and changes only by an explicit, recorded decision of its owner (§3). Technology, architecture and metrics serve the benefit and may be replaced freely.

## 3. Working hypothesis: intent is discovered together

The first request is a first approximation of intent, not the intent itself. People often know what they would like to have (a site, an agent, a dashboard) before the benefit they need, and what will keep them well served over time, has been put into words. That is a normal starting point, not a shortcoming. So intent is clarified together with the beneficiary, not only received.

The consequences, which apply to every case:

1. **Intent is written down in its own words**, kept separate from the criteria.
2. **Intent changes only by an explicit, recorded decision**, never by drift.
3. **Criteria are always proxies for intent.** They can be met while the intent is missed. They are informed by the benefit, not mechanically derived from it: the owner chooses each metric and threshold and has to defend it. Some protect the benefit directly, others guard against a risk to it, and each names what it protects.
4. **Every validator is itself a proxy.** The question of who validates the validator does not close with another metric. It closes with a decision owned by someone with a mandate.
5. **Every case names who owns its intent**: the person with the mandate to change it.

**Tone rule.** On the site and in this repo, this is never presented as "the client doesn't know what they want". It is presented as "intent is discovered together".

## 4. Site-wide constant: two-level validation

In every case, whatever its topic, the criteria that make the benefit measurable are validated at two levels:

1. **In development.** CI checks the criteria and computes the maturity stage (§8).
2. **In the use case itself.** The product shows its criteria, and checks them, where a user sees them.

A case that passes in CI but never shows its criteria in use has done only half the work.

## 5. Reference frame

These ideas shape the rules above. Each is cited with a short attribution.

- **Verification vs. validation** (Barry Boehm, *Software Engineering Economics*, 1981). Verification asks "Are we building the product right?" Validation asks "Are we building the right product?" Criteria verify. Only a confrontation with intent validates.
- **Goodhart's law** (Charles Goodhart, 1975; the popular wording is Marilyn Strathern's, 1997). "When a measure becomes a target, it ceases to be a good measure." Consequence here: a deviation is never fixed by silently lowering a threshold.
- **Commander's intent** (from *Auftragstaktik*, Prussian and later German mission-type command doctrine; "commander's intent" is the term later used in US doctrine). The order says what to do. The intent says why. When the plan breaks, people act on the intent, which is why it is written separately from the plan.
- **Meta-evaluation** (established practice in LLM evaluation). Before an automated judge is trusted, measure how often it agrees with human judgment on a sample. A falling agreement rate means the criteria are drifting from intent, even when every score is green.
- **"Quis custodiet ipsos custodes?"** (Juvenal, *Satires* VI). Who guards the guards? Every validator is a proxy. The chain ends in a decision with a mandate, not in another metric.

## 6. Deviation model

Every case uses the same vocabulary for things going wrong.

Three kinds of drift, and the level at which each is usually fixed:

| Drift | What it means | Usually fixed at |
|---|---|---|
| Criteria drift | The criteria no longer trace back to the intent. | criteria |
| Goodhart drift | The metrics pass and the intent fails. | implementation or criteria |
| Intent drift | The world has changed and the intent no longer fits it. This is legitimate only as an explicit, recorded decision by the intent owner. | intent, by its owner |

Fix at the right level: **implementation**, **criteria** or **intent**. A change to a threshold is a criteria change: it is logged with its reason, never made silently.

The method explainer on the How I build page reads §4 and this table at build time, and the build fails if it cannot. Keep their shape when editing them.

## 7. Central threads

Each case declares exactly one central thread. Threads become tags or sections on the site.

| Thread | Slug | What it covers |
|---|---|---|
| Benefit as invariant | `benefit-invariant` | Technology is replaceable. Cases on this thread include a **swap demo**: one part is replaced, and the metrics show whether the benefit held. |
| Multi-agent flows | `multi-agent-flows` | Multi-agent AI flow automation with tools. |
| Human + AI work | `human-ai` | How humans and AI agents share real work: where handoffs happen and which decisions stay human. |

More threads may be added by amending this charter.

## 8. Maturity stages

Every case shows one stage, from this ordered list:

1. **concept**: declared by the owner.
2. **decision model (simulated)**: declared by the owner. A static, simulated version (JS plus precomputed data) shows how the decisions would work.
3. **runnable**: computed by CI. The build and the tests pass.
4. **evaluated**: computed by CI. The build and tests pass and the eval thresholds are met.

Rules:

- **Stage badges come from CI, never hand-written.** No page, README or commit states "runnable" or "evaluated" by hand.
- **Computed stages can fall.** The stage shown is the highest stage whose conditions hold *now*. If the build, the tests or an eval threshold fails, the stage falls back to the next stage whose conditions still hold, and if none do, to the owner-declared stage.
- The owner declares at most "decision model". Everything above it is computed.

## 9. Case studies

Every case follows [`CASE_DISCOVERY_TEMPLATE.md`](CASE_DISCOVERY_TEMPLATE.md), which uses the author's P-C-F-R-O structure: **Problem** (benefit and beneficiary), **Criteria**, **Flow** (flow and architecture), **Result**, and **Only if asked** (technical detail, which lives in the repo). Each case repo's README follows the template, and the site page is generated from that README. The README is the single source of a case. The site page is never edited separately. The README shows the current state of the case. Its history (the intent change log, the criteria change log and the human-agreement checks for automated judges) lives in log files in the case repo, linked from the README.

**Editorial check.** Before a case or page is published, and in every review of the live site, its text is read against this list:

1. Every claim matches the computed stage and the case's stated limits; a simulation says it is simulated.
2. No "never", "every", "always" or "sees" is stronger than the evidence behind it.
3. Terms follow this charter: the benefit is what the beneficiary gains; the intent is the benefit written down, with its owner and long-term signal; criteria trace to the intent or to a risk to it.
4. No repository identifiers on the page: no code tokens, no field names, no text in another language.
5. Read aloud, the text has no repeated openings or filler.
6. Words the case's owner has ruled out for that case do not appear.

**Idea filter.** An idea qualifies as a case if it has:
1. a clear benefit for a specific beneficiary, and
2. criteria that can be verified in use, not only in development.

Ideas at an early stage are kept in a private backlog, outside this repo. An idea enters this repo only as a case, and from that moment the publish rule (§10) applies to it.

## 10. Publish rule

Every case, page and post is checked against this rule before it is published:

1. It is built only from public material and the owner's general experience.
2. It contains nothing seen only inside an employer: no code, client data, internal metrics or unreleased decisions.

Because point 2 depends on what the owner saw where, the publish check cannot be computed in this public repo. "Publish check passed" is therefore an **attestation by the owner**, recorded with its date. It is the one fixed field that is declared rather than computed, and it says so openly.

The rule applies from the moment a case enters this repo. The idea backlog is kept privately, outside this repo.

## 11. Hosting and architecture

- A static site on GitHub Pages, built and deployed by GitHub Actions. Generator: Eleventy.
- Simulated dashboards are static pages (JS plus precomputed data) with no server.
- Case pages are generated at build time from each case repo's README.
- A runnable demo that needs a server runs on Cloudflare Workers, on the free plan, and is deployed through Actions. Moving a demo elsewhere, such as the owner's VPS, is a change to this charter.
- Such a demo has a fixed monthly spend cap. When the cap is reached it stops, and the page still works without it.
- Before a visitor writes anything, the demo says that they are talking to an AI, where their text goes and what is kept. The demo keeps nothing they write without their explicit consent.
- No secrets or credentials in the repo. A demo's keys live in the settings of the service that runs or deploys it.

## 12. Phases

Phases are a sequence, not dates. Each starts when the previous one is done.

- **Phase 0**: charter, case template, backlog (kept privately), published skeleton.
- **Phase 1**: home and positioning page, and the first case study.
- **Phase 2**: further cases, and possibly a short "important AI news" brief, written by the owner from a separate digest that is not part of this repo.

## 13. Working rules

- Changes go through pull requests. The owner reviews and merges. Nothing is pushed straight to `main`.
- When a decision is ambiguous, ask the owner instead of inventing. This applies above all to public text about the owner.
- Keep it simple. Owner time is limited and irregular.
- The headline and tagline are the owner's decision (2026-12-17) and live in `src/_data/site.json`. They change only when the owner decides.

## 14. Changing this charter

This charter is the intent of the site, so it follows its own rule: it changes only by an explicit, recorded decision. A change is a pull request that the owner merges, with the reason stated in the pull request description.

## 15. Licensing

Written content (this charter, the case template, case texts and site pages) is licensed under [CC BY-NC 4.0](LICENSE-CONTENT). Code (site source, build configuration and workflows) is licensed under the [MIT License](LICENSE).
