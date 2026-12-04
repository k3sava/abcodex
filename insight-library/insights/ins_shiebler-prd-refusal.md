---
id: ins_shiebler-prd-refusal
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
score: { originality: 5, specificity: 4, evidence: 3, transferability: 4, source: 3 }
tier: B
related: [ins_shiebler-spec-not-throughput]
raw_ref: ""
---

# When agents can build anything quickly, the PRD's primary function shifts from specifying what to build to deciding what not to build

## Claim
Unlimited agent capacity inverts the purpose of product planning. The PRD stops being a specification document and becomes a refusal instrument. Its most important function is now to determine which requests do not get built.

## Mechanism
Traditional PRDs allocated scarce engineering capacity: they translated a decision already made into a build plan. When implementation cost collapses, the allocation question is no longer "do we have capacity to build this?" but "should we build this at all?" The PRD becomes the place where that judgment is recorded and enforced. When the constraint is judgment, not capacity, the planning document's value is in what it refuses, not what it approves.

## Conditions
Holds when: implementation capacity is no longer the gating factor, and the team faces genuine abundance of buildable options.

Fails when: engineering is still capacity-constrained, in which case the PRD's allocation function remains primary. Also fails when the team lacks product judgment strong enough to make refusal decisions under uncertainty.

## Evidence
Dan Shiebler, Theory Ventures Office Hours debrief as written by Tom Tunguz (December 3, 2026). At Artemis Security, five agents evaluate each of the 10 to 25 daily feature requests before a product manager reviews them. The filtering happens before any human engineering time is allocated, not after. Shiebler describes the PRD as:

> "the most important document, because you can build anything"

## Signals
- The majority of feature requests evaluated never reach the build queue.
- PM time concentrates on refusal decisions rather than specification writing.
- The team can explain which requests were declined and why, not just which ones shipped.

## Counter-evidence
This reframing applies to teams with genuine agent-driven throughput. For most organizations in 2026, the PRD's allocation function still dominates. The refusal function is also culturally difficult: teams accustomed to treating PRDs as build plans will resist using them as refusal instruments, and product managers may not be equipped to make high-volume refusal decisions under time pressure.

## Cross-references
- `ins_shiebler-spec-not-throughput`: The companion card on the bottleneck shift from engineering to product specification. These two cards describe the same underlying condition from different angles: one is about throughput limits, the other about what the planning artifact is for.
