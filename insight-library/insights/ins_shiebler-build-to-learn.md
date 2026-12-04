---
id: ins_shiebler-build-to-learn
operator: Dan Shiebler
operator_role: Co-Founder and CTO, Artemis Security
co_operators: []
source_url: https://tomtunguz.com/dan-shiebler-office-hours-debrief/
source_type: recap
source_title: "How to Build a Software Factory"
source_date: 2026-12-03
captured_date: 2026-12-04
domain: [engineering-ai-eng, ai-native]
lifecycle: [ai-workflow, process-cadence]
maturity: frontier
artifact_class: framework
score: { originality: 4, specificity: 4, evidence: 3, transferability: 4, source: 3 }
tier: B
related: [ins_shiebler-spec-not-throughput, ins_shiebler-prd-refusal]
raw_ref: ""
---

# When implementation cost collapses, building a rough prototype beats upfront technical design

## Claim
When agents can implement cheaply, building a prototype to discover hidden requirements is faster than writing technical design documents upfront. The information gained from building is worth more than the cost of the build itself.

## Mechanism
Technical design documents (TDDs) served two purposes historically: coordinating teams to prevent duplicate work, and surfacing constraints before implementation. When an agent can build a prototype in hours, the second purpose is better served by the prototype itself, because real constraints only appear during building. The first purpose, coordination, is partly replaced by shared pipeline tooling and monitored output. When both reasons for a TDD are addressed by other means, the value of upfront design falls below the value of an early prototype.

## Conditions
Holds when: the implementation cost per iteration is low enough that building reveals constraints faster than designing them upfront. Requires short feedback loops.

Fails when: the system under construction has constraints that cannot be learned from a prototype, such as regulatory requirements, infrastructure dependencies, or compliance requirements that must be verified before any build starts. Also fails when feedback cycles are too slow to redirect from a prototype quickly.

## Evidence
Dan Shiebler, Theory Ventures Office Hours debrief as written by Tom Tunguz (December 3, 2026). Shiebler on the build-to-learn approach at Artemis Security:

> "Build something three times, as opposed to trying to really, really think hard"

Tunguz's summary of the session notes that hidden information is best uncovered by mapping the problem or building rather than by designing upfront. TDDs were used mainly to coordinate teams and avoid duplicated work; when agent pipelines track and merge work at scale, the coordination function shifts to the pipeline.

## Signals
- Engineers stop writing long technical design documents before starting a build.
- The first prototype frequently reveals constraints the design process would have missed.
- Teams can point to examples where building a rough version changed what they subsequently specified.

## Counter-evidence
This approach is most defensible for product features with short feedback loops. Infrastructure refactors, database migrations, and network-level changes may still require upfront design to avoid expensive rollbacks. Building to learn also requires fast feedback cycles. A team that cannot evaluate the prototype quickly enough to redirect may waste more time building wrong versions than a TDD would have cost.

## Cross-references
- `ins_shiebler-spec-not-throughput`: The underlying condition that makes this claim possible: engineering throughput is no longer the constraint, so the marginal cost of an iteration is low.
- `ins_shiebler-prd-refusal`: The companion claim about the PRD's purpose shift. Build-to-learn applies at the individual feature level; the PRD-as-refusal claim applies at the portfolio level.
