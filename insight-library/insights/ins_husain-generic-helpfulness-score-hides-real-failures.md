---
id: ins_husain-generic-helpfulness-score-hides-real-failures
operator: Hamel Husain
operator_role: AI consultant and researcher
co_operators: []
source_url: https://www.linkedin.com/posts/hamelhusain_ive-seen-teams-celebrate-improving-their-activity-7541910716472102914-JoY7
source_type: post
source_title: "Generic eval metrics like helpfulness or correctness"
source_date: 2026-12-24
captured_date: 2026-12-26
domain: [engineering, ai-native]
lifecycle: [ai-workflow]
maturity: applied
artifact_class: framework
score: { originality: 3, specificity: 4, evidence: 3, transferability: 5, source: 4 }
tier: B
related: [ins_hamel-eval-is-product-smell]
raw_ref: ""
---

# A generic helpfulness score can climb while users still fail at basic tasks

## Claim
Generic eval metrics such as helpfulness or correctness are easy to chart but can rise while the product still fails in the specific ways users care about, so evals should be built from errors found in your own application.

## Mechanism
A generic score measures an abstract quality. It averages over every kind of response, so one costly failure mode disappears into the mean. Error analysis works the other way. You read real outputs, name the failures that actually happen, and write one eval per failure. The metric then moves only when that failure moves.

## Conditions
Holds when: you have a live application with real traces you can read, and failures are specific to the domain.

Fails when: the product is brand new with no traces yet, or the task is so narrow that a generic metric already matches the failure.

## Evidence
Husain gives a concrete case. For a real estate assistant, the question that matters is whether it suggests property showings that are not available. He says a helpfulness score will not necessarily tell you that. He also reports having seen teams celebrate a 10% gain in helpfulness while users still struggled with basic tasks.

> Instead of relying on generic metrics, use error analysis to identify real failures in your application and design your evals around those specific problems.

## Signals
- Each eval in your suite maps to a named failure you saw in traces.
- A metric moves when you fix the failure it tracks, and not otherwise.
- Support tickets and the dashboard stop disagreeing.

## Counter-evidence
Generic metrics are cheap and need no trace reading, which is why teams adopt them. They can still serve as a smoke alarm for large regressions. Husain's argument is that they should not stand in for failure-specific evals, not that they have no use. The claim rests on his consulting experience and one worked example, not a published study.

## Cross-references
- `ins_hamel-eval-is-product-smell`: Evals tied to the product's own failures.
