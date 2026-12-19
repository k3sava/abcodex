---
id: ins_shipper-unattended-runs-lose-half-their-novelty
operator: Dan Shipper
operator_role: CEO and co-founder, Every
co_operators: []
source_url: https://frontier.every.to/experiments/is-persistent-mode-actually-open-ended-every-unattended-run-hit-a-0-50x-novelty-half-life
source_type: research
source_title: "Is Persistent Mode Actually Open-Ended? Every Unattended Run Hit a 0.50× Novelty Half-Life"
source_date: 2026-12-12
captured_date: 2026-12-19
domain: [ai-native, engineering]
lifecycle: [ai-workflow, process-cadence]
maturity: frontier
artifact_class: metric-model
score: { originality: 4, specificity: 4, evidence: 3, transferability: 4, source: 4 }
tier: B
related: [ins_tunguz-exploration-swarm-five-elements, ins_shipper-front-brief-autonomous-run]
raw_ref: ""
---

# Long unattended agent runs find half as much new material in their second half

## Claim
An agent left alone for hours converges on what it already found instead of exploring, so the second half of the run turns up about half as many new files and concepts as the first half. A human stepping in mid-run is what lifted the one run that did better.

## Mechanism
A long run reads, then verifies, then audits what it has already read. Each pass narrows toward the same ground, so new territory dries up at a steady rate. Nothing inside the loop rewards leaving that ground. A person steering mid-run supplies the one thing the loop cannot generate for itself, a reason to go somewhere new.

Shipper's team measured it by splitting each run in half and counting brand-new files and technical terms in each half.

## Conditions
Holds when: the task is open ended, the run lasts hours, and no one checks in.

Fails when: the prompt forces branching exploration, or the task has a fixed target that the agent can reach and stop at.

## Evidence
Every ran five multi-hour runs of one model's persistent mode, from 1.1 to 34.5 hours, across creative text visualization, data harvesting, and software engineering. Four runs were unattended or lightly steered. They landed between 0.49× and 0.58× in the second half. The fifth, where a human steered mid-run, reached 0.64×. The sample is five runs on one model, so treat the ratio as a measured pattern, not a law.

> In all four unattended or minimally steered runs, discovery decayed to almost the exact same floor: the second half of the run uncovered roughly **half** as many brand-new files and concepts as the first half

## Signals
- Count new files and terms per half of a long run. A ratio near 0.5 means the run is polishing.
- A midpoint check-in that changes direction lifts the second-half count.
- Late-run logs are dominated by verify and re-read steps.

## Counter-evidence
Five runs on one model is a small sample. Shipper's own note says the half-life broke when a prompt forced branching exploration, so prompt shape matters. Tom Tunguz argues a swarm with shared learnings and sampling can keep exploring, which this test did not try.

## Cross-references
- `ins_tunguz-exploration-swarm-five-elements`: Structure that pushes agents past the checklist.
- `ins_shipper-front-brief-autonomous-run`: Briefing the run before it starts.
