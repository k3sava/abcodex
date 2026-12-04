---
id: ins_shiebler-spec-not-throughput
operator: Dan Shiebler
operator_role: Co-Founder and CTO, Artemis Security
co_operators: []
source_url: https://tomtunguz.com/dan-shiebler-office-hours-debrief/
source_type: recap
source_title: "How to Build a Software Factory"
source_date: 2026-12-03
captured_date: 2026-12-04
domain: [engineering-ai-eng, agentic-coding, ai-native]
lifecycle: [ai-workflow, process-cadence]
maturity: frontier
artifact_class: case-study
score: { originality: 4, specificity: 5, evidence: 4, transferability: 4, source: 3 }
tier: B
related: [ins_lloyd-software-factory-pipeline, ins_tunguz-systems-over-code]
raw_ref: ""
---

# At 220+ PRs per engineer per week, the bottleneck shifts from coding to product specification

## Claim
When AI agents allow a team of under 25 engineers to merge 72,000 pull requests in 13 weeks, the constraint is no longer coding throughput. The bottleneck shifts to product specification and prioritization: what to build, and what to refuse.

## Mechanism
Cheap implementation makes the decision of what NOT to build the scarce resource. When every engineer in the team can produce 220 to 300 PRs per week, the queue empties faster than judgment can fill it with the right work. Teams hit scale limits on the product side, not the engineering side. The scarce skill becomes deciding which of the 10 to 25 daily feature requests deserves a build slot.

## Conditions
Holds when: a team has achieved genuine AI-native throughput at scale, not just a few hundred AI-generated lines per sprint. The bottleneck shift only happens after engineering output ceases to be the pacing factor.

Fails when: the team's agents still require substantial human review and rework per PR, keeping engineering throughput as the constraint. Also fails when a team lacks the product discipline to make fast refusal decisions; the bottleneck can shift back to implementation.

## Evidence
Dan Shiebler, Theory Ventures Office Hours debrief as written by Tom Tunguz (December 3, 2026). Artemis Security merged 72,000 pull requests in thirteen weeks with fewer than 25 engineers. The most productive engineers reached 250 to 300 PRs per week. The team deploys roughly six times per day through a single monorepo pipeline, and receives 10 to 25 feature requests daily, each evaluated by five agents across different model providers before a product manager reviews.

> "A lot of the problems that we face are not engineering throughput problems"

## Signals
- Feature request volume exceeds the team's ability to evaluate and prioritize, not to implement.
- Engineering capacity is idle while product decisions are pending.
- The team can point to specific requests they declined to build despite having the agent capacity to build them in hours.

## Counter-evidence
The 72,000 PR figure comes from a single company with a specific product domain (cybersecurity tooling). Security software may be more amenable to agent-driven development than products requiring deep domain knowledge, long feedback cycles, or heavily regulated compliance reviews. Teams without an established PR pipeline and test infrastructure may still face engineering throughput as their primary constraint.

## Cross-references
- `ins_lloyd-software-factory-pipeline`: Zach Lloyd's September 2026 account of Warp's pipeline from idea intake to merged PR, which reached 2,000 PRs per month. Shiebler's data shows a later and faster state: more than 72,000 in 13 weeks, with the bottleneck now on the product side rather than the engineering side.
- `ins_tunguz-systems-over-code`: Tunguz's September 2026 argument that engineering value lies in feedback system design. Artemis's product specification bottleneck is a live case of that thesis playing out.
