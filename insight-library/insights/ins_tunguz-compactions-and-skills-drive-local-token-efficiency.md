---
id: ins_tunguz-compactions-and-skills-drive-local-token-efficiency
operator: Tom Tunguz
operator_role: Founder, Theory Ventures
co_operators: []
source_url: https://tomtunguz.com/tokenmaxxing-local-first/
source_type: essay
source_title: "Tokenmaxxing, local first"
source_date: 2026-12-27
captured_date: 2026-12-29
domain: [ai-native, engineering]
lifecycle: [ai-workflow, process-cadence]
maturity: frontier
artifact_class: case-study
score: { originality: 3, specificity: 5, evidence: 3, transferability: 3, source: 4 }
tier: B
related: [ins_five-layer-local-harness, ins_tunguz-agents-run-dozens-of-turns-so-tokens-outgrow-spend]
raw_ref: ""
---

# Tunguz cut cloud token use by moving execution local and shrinking sessions through compactions and reusable skills

## Claim
Tunguz runs a frontier cloud model as the planner and local models as the executors. In his session data, compactions and reusable skill files explain most of the drop in tokens per turn.

## Mechanism
Cloud tokens cost money at volume, and local hardware does not bill per call. So the planner stays in the cloud and the repetitive execution moves to the laptop. What makes that work is shorter sessions. A compaction resets a bloated context, and a skill file turns a recurring process into a fixed instruction the local model can follow without re-deriving it. Both cut the tokens each turn has to carry.

## Conditions
Holds when: the work is repetitive enough to be written down as skills, and a local model is strong enough to run those steps unattended.

Fails when: tasks need frontier-level judgment on every step, or the local setup has no health checks, timeouts, and context caps, so a stuck job burns hours.

## Evidence
Tunguz reports that on December 26 his local agents processed about 1.2 billion tokens, and that 73% of his tokens over the prior seven days ran locally. He fit a regression on 3,678 sessions and reports R² = 0.71, with compactions and skill file reads the two largest drivers. He also reports turns per day down 72% and tokens per turn down 69% from the September peak.

> On Dec 26, my local agents processed 1.2b tokens, more than 4.7x my entire tokenmaxxing day in April. Over the last 7 days, 73% of all my tokens have run locally.

## Signals
- Tokens per turn fall while merged work per day holds steady.
- Skill file reads rise as ad hoc prompting falls.
- Cloud spend flattens even as total token volume climbs.

## Counter-evidence
This is one operator's own workload, not a controlled test. He also reports that an outlier runaway cloud session had to be excluded from his historical charts, which shows how a local-first setup can still fail without guardrails. A regression on his own sessions shows correlation, not proof that compactions cause the savings.

## Cross-references
- ins_five-layer-local-harness
- ins_tunguz-agents-run-dozens-of-turns-so-tokens-outgrow-spend
