---
id: ins_tunguz-three-tier-ai-harness
operator: Tom Tunguz
operator_role: General Partner, Theory Ventures
co_operators: []
source_url: https://tomtunguz.com/the-three-models-every-ai-harness-needs/
source_type: essay
source_title: "The Neapolitan AI Harness"
source_date: 2026-12-08
captured_date: 2026-12-13
domain: [ai-native, engineering, founder-operator]
lifecycle: [ai-workflow, process-cadence]
maturity: applied
artifact_class: framework
score: { originality: 4, specificity: 5, evidence: 4, transferability: 4, source: 4 }
tier: B
related: [ins_tunguz-minimill-local-routing, ins_tunguz-harness-three-disciplines, ins_tunguz-effort-scaling-provider-divergence]
raw_ref: ""
---

# A three-tier AI harness with a dedicated classifier shifts 70-80% of agent work off cloud at near-zero routing cost

## Claim
A routing classifier as the third tier of a frontier-plus-local harness removes the classification bottleneck that pushes every request to a paying API, shifting 70-80% of agent work to a local worker at near-zero per-token cost.

## Mechanism
The three tiers have distinct jobs. The frontier model (20-30% of calls) plans: it decomposes a goal into steps the worker can execute and escalates worker failures. The local mid-range model runs those decomposed steps without paying per token. The routing classifier (SemIf, approximately 142ms per call) decides which tier handles each request at a cost low enough to call thousands of times daily for free. The critical upgrade from a two-tier harness is that routing itself becomes a free operation. When routing is free, the harness can check continuously rather than batch, changing what the system is allowed to verify.

> "Every harness needs a state-of-the-art model, a reasonably good worker model, & a decision model."

> "Architects plan, workers execute, & classifiers route."

> "The remaining 70-80% never pays frontier prices, because the plan is already decomposed into steps a worker can execute."

## Conditions
Holds when: tasks can be decomposed into simple steps a local worker can execute and a classifier can distinguish them from judgment-heavy tasks. Best for personal productivity or single-node agent harnesses with predictable task mixes.

Fails when: most tasks require frontier-level judgment, when the hardware cannot run a capable local model, or when task distribution is unpredictable enough to defeat classification.

## Evidence
Tunguz reports running this stack on a single M5 Max laptop with 8 parallel Ollama threads. He attributes the same tripartite structure to Satya Nadella at Microsoft Ignite: "we have a decision engine, we have an in-house model, & we teach it to also use frontier models." The economic case: shifting 70-80% of work off frontier APIs converts an AI cost center into a margin story. He calls this the "neapolitan" harness by analogy to three-flavor ice cream: distinct layers, same container.

## Signals
- Frontier API spend stabilizes at 20-30% of total token volume as local execution absorbs the bulk.
- Classification latency stays under 200ms, keeping routing invisible to users.
- Worker failure rate drops as frontier-generated plans reduce ambiguity in steps handed to the local model.

## Counter-evidence
The June 2026 two-tier minimill experiment (see `ins_tunguz-minimill-local-routing`) achieved 78% local handling on a simpler routing design. The incremental local-share gain from adding a dedicated classifier tier is not benchmarked in this post. Measurements come from one personal harness on one operator's task mix; multi-user or multi-agent deployments have not been tested. Satya Nadella's framing at Ignite describes an enterprise architecture; the analogy to a one-person harness involves different scale assumptions.

## Cross-references
- `ins_tunguz-minimill-local-routing`: earlier two-tier version of the same local-routing idea (June 2026)
- `ins_tunguz-harness-three-disciplines`: the broader strategic case that harness mastery, not model access, is the competitive moat (June 2026)
- `ins_tunguz-effort-scaling-provider-divergence`: the companion Dec 11 card on model size vs. effort scaling
