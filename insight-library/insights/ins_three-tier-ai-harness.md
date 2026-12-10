---
id: ins_three-tier-ai-harness
operator: Tom Tunguz
operator_role: General Partner, Theory Ventures
co_operators: []
source_url: https://tomtunguz.com/the-three-models-every-ai-harness-needs/
source_type: essay
source_title: "The Neapolitan AI Harness: Three Flavors for Optimum Performance"
source_date: 2026-12-08
captured_date: 2026-12-10
domain: [ai-native, engineering]
lifecycle: [ai-workflow]
maturity: applied
artifact_class: framework
score: { originality: 4, specificity: 4, evidence: 4, transferability: 4, source: 4 }
tier: B
related: [ins_five-layer-local-harness, ins_agent-pricing-usage-based]
raw_ref: ""
---

# Every AI agent harness needs three tiers: a frontier architect for judgment, a mid-range worker for execution, and a small decision model for routing

## Claim
Effective AI agent harnesses use three distinct model tiers, each matched to task complexity: a frontier model for judgment and novel problems, a capable mid-range model for execution, and a small classifier for fast routing.

## Mechanism
Each tier's cost maps to its function. The architect handles 20 to 30 percent of work where reasoning quality matters, paying frontier prices. The worker handles 70 to 80 percent of execution where dependability matters more than peak intelligence. The decision model routes in under 200 milliseconds at near-zero cost. Running the worker tier locally eliminates 70 to 80 percent of inference costs without touching output quality on routine tasks.

## Conditions
Holds when: tasks can be decomposed into planning, execution, and routing steps. Fails when: every task requires frontier-level reasoning throughout with no routine execution work, or when the team cannot build or maintain the routing layer.

## Evidence
> "Architects plan, workers execute, & classifiers route."

On one M5 Max laptop, Qwen4-35b served by Ollama runs 8 simultaneous worker threads at no inference cost. The SemIf decision model averages 142.1 milliseconds per routing call (range: 106 to 312 ms). Blended cost per million tokens (200:1 input-to-output ratio): frontier architect $8.16, Sonnet-class worker $2.04, GLM 5.3 Flash $0.15, local free.

## Signals
- Blended cost per agent task falls below the frontier-only baseline.
- Worker threads handle 70 percent or more of tasks without cloud calls.
- Routing model latency stays below 200 ms.

## Counter-evidence
Requires engineering investment to implement routing logic and harness wiring. Teams with low total task volume may not achieve cost savings that justify the complexity. The frontier model still handles all novel problems, so quality degrades only on tasks the worker gets routed to incorrectly.

## Cross-references
- `ins_five-layer-local-harness` (Tom Tunguz, the five-layer local harness that enables the worker tier to run on-device)
- `ins_agent-pricing-usage-based` (Tom Tunguz, on why flat pricing collapses when agents run at the wrong tier mix)
