---
id: ins_spec-is-the-bottleneck
operator: Dan Shiebler
operator_role: Co-Founder and CTO, Artemis Security
co_operators: []
source_url: https://tomtunguz.com/dan-shiebler-office-hours-debrief/
source_type: essay
source_title: "How to Build a Software Factory"
source_date: 2026-12-03
captured_date: 2026-12-10
domain: [ai-native, engineering]
lifecycle: [ai-workflow, process-cadence]
maturity: frontier
artifact_class: case-study
score: { originality: 4, specificity: 5, evidence: 4, transferability: 4, source: 3 }
tier: B
related: []
raw_ref: ""
---

# When AI agents handle code throughput, product specification becomes the scarce resource that determines team output

## Claim
When AI agents absorb most of the coding work, the bottleneck in an engineering organization shifts from writing code to deciding what to build and writing a specification clear enough for agents to execute.

## Mechanism
Code generation is now cheap enough that the constraint on team output is no longer engineering capacity but specification quality. A vague or ambiguous PRD becomes a throughput killer because agents build quickly in the wrong direction. Artemis automated feature triage to filter 10 to 25 daily customer requests through five agents before a product manager sees them, treating the planning document as the primary mechanism for declining wrong work rather than specifying right work.

## Conditions
Holds when: AI agents handle most routine code generation and teams face high-volume request queues. Fails when: specification quality was already the pacing factor before AI tooling, or when the team lacks access to agents capable of consistent code output.

## Evidence
Artemis Security, with fewer than 25 engineers, merged 72,000 pull requests in 13 weeks. That is more than 220 PRs per engineer per week; the most productive run at 250 to 300. Dan Shiebler describes the remaining hard problems as "product specification and product precision problems." Customer requests arrive via an in-product chat box and often ship to all customers the following day.

## Signals
- Engineers spend more time on requirements documents and triage than writing code.
- PR velocity is high while product defect rates remain controlled.
- Feature requests are declined before an engineer touches them.

## Counter-evidence
Some organizations report specification quality has not improved with AI tooling because writing clear PRDs is itself a skill that takes time to develop, and AI agents cannot compensate for a vague or incomplete spec. Early-stage teams with tight feedback loops may still find code throughput limiting, particularly for novel architectural decisions.

## Cross-references
(none in current corpus)
