---
id: ins_agent-skill-from-work-not-plan
operator: Brandon Gell
operator_role: COO, Every
co_operators: []
source_url: https://every.to/context-window/your-agent-should-learn-on-the-job
source_type: essay
source_title: "How to Turn Any Job Into an AI Agent Skill"
source_date: 2026-12-06
captured_date: 2026-12-09
domain: [ai-native, agentic-coding]
lifecycle: [ai-workflow, process-cadence]
maturity: applied
artifact_class: workflow
score: { originality: 4, specificity: 4, evidence: 3, transferability: 5, source: 3 }
tier: B
related: [ins_prompts-encode-domain-expertise]
raw_ref: ""
---

# Agent skills built from actual execution encode real failure modes; skills designed from plans are over-engineered

## Claim
Agent skills created by extracting lessons from a completed real task are more effective than skills designed in advance, because they capture actual failure modes rather than imagined ones.

## Mechanism
Planning-derived skills try to anticipate what an agent will need. They encode the author's assumptions about what could go wrong. Execution-derived skills carry corrections to mistakes the agent actually made, in the actual environment, on the actual task. The lesson set is therefore grounded rather than speculative. Skill creation costs zero extra effort when it is a byproduct of the work itself: the corrections happen during the task run regardless, and the extraction step is a single follow-up prompt.

## Conditions
Holds when: the task is repeatable enough to warrant a persistent skill, and an agent was available to run the task at least once with a human supervising and correcting mistakes.

Fails when: the task is one-off and will not recur, or the first run was too heavily constrained to surface the agent's natural failure modes.

## Evidence
Brandon Gell, COO at Every, demonstrated the method at Thesis: 2027 with Notion's Jordan Miller. His three-step procedure:

1. Do the job once with the agent, slowly, correcting every mistake.
2. Ask the agent: "Look back through this chat and tell me all the lessons learned from the mistakes that you made."
3. Tell it: "Great. Turn that into a skill."

> "You're not building a skill. You're just doing the job."

Jordan Miller's reaction to skills written from planning:

> "super-overengineered"

Dan Shipper's related observation from the same article: skills stored only on a local machine break portability when switching models. Future skills should live in a shared workspace accessible to any agent.

## Signals
- An agent skill runs the second time with noticeably fewer corrections than the first.
- Skills from real runs are shorter and more specific than those written from a plan.
- Team members who did not create the skill can run it without modification.

## Counter-evidence
The method requires at least one successful-enough first run to extract lessons from. For tasks where the agent fails completely on the first attempt, there may be no coherent lesson set to extract. The article describes one conference demonstration; broader generalization to production-level agents in complex environments is not yet tested in published form.

## Cross-references
- `ins_prompts-encode-domain-expertise`: adjacent finding that encoding domain expertise directly into prompts makes AI output usable in real workflows without translation
