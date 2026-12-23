---
id: ins_hamel-grader-checks-unstated-rules
operator: Hamel Husain
operator_role: Independent AI engineer and researcher
co_operators: [Antaripa Saha]
source_url: https://hamel.dev/blog/posts/benchmarks/
source_type: essay
source_title: "Lies, Damned Lies, and AI Benchmarks"
source_date: 2026-12-17
captured_date: 2026-12-23
domain: [engineering, ai-native]
lifecycle: [ai-workflow]
maturity: applied
artifact_class: playbook
score: { originality: 3, specificity: 4, evidence: 4, transferability: 4, source: 4 }
tier: B
related: [ins_hamel-benchmark-audit-trace-viewer]
raw_ref: ""
---

# Look for graders that check rules the prompt never stated

## Claim
A benchmark can fail correct work because its grader enforces a rule the task prompt never mentions, so one audit step is to find those hidden rules.

## Mechanism
The task author knows the intended rules and the prompt omits some of them. A model that does the stated task well still fails the unstated check. The score then measures how well the model guessed the author's habits, not whether it did the work.

## Conditions
Holds when: the grader is code or a rubric written separately from the prompt.

Fails when: the prompt and grader are generated from one spec and both are reviewed together.

## Evidence
Husain and Saha cite an audit of Terminal-Bench 4 by Preference Model. In it, 41 of 65 tasks graded rules the prompt never stated, including a rule that failed any run under one second on the assumption that fast code cheated. Fixing those bugs raised Claude Sonnet 5.5 from 62.8% to 89.2%. This is a second-hand figure from the audit they cite, not a result from their own run. Their rule of thumb is to look for tasks where the grader checks rules not stated in the prompt.

> Find tasks where the grader checks rules not stated in the prompt.

## Signals
- A failed trace shows a correct answer rejected by a check you cannot find in the prompt.
- Adding the hidden rule to the prompt lifts the score sharply.

## Counter-evidence
Some unstated rules are fair, such as basic safety limits. The 41 of 65 count comes from one third-party audit and the post does not independently verify it.

## Cross-references
- `ins_hamel-benchmark-audit-trace-viewer`: Reading traces is how you spot these rules.
