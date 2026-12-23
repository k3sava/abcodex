---
id: ins_hamel-saturated-benchmark-read-failures-first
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

# When a benchmark passes about 75 percent, read the failures before you read the score

## Claim
Once a benchmark is near saturation, the failures that remain are the cheapest place to find broken tasks, so read those first.

## Mechanism
Easy tasks are already passed. What is left over is a mix of genuinely hard tasks and tasks the grader gets wrong. A model that fails a task near the top of the scale is more likely to be failing a bad check than a hard problem. A short read of those failures tells you whether the remaining headroom is real.

## Conditions
Holds when: the benchmark publishes traces or you can run it, and the pass rate is high enough that the remaining failures are few enough to read.

Fails when: the pass rate is low, where most failures are real capability gaps and the grader is not the main suspect.

## Evidence
Husain and Saha list this as the first rule in their method for reading traces. They give the example threshold of a pass rate above 75%. They pair it with other checks: prioritize tasks with high score variance across repeated runs, check that models scoring very differently had comparable scaffolds, prompts, and budgets, and inspect outliers in turns, latency, or tool calls.

> When a benchmark is near saturation (e.g., >75% pass rate), read the failures first.

## Signals
- A handful of failed traces show the grader rejecting a correct answer.
- Fixing a few tasks moves the headline score by double digits.

## Counter-evidence
The 75% figure is given as an example, not a measured cutoff. The post cites other audits for the size of the effect and does not run a controlled test of this rule.

## Cross-references
- `ins_hamel-benchmark-audit-trace-viewer`: The trace viewer that makes this reading cheap.
- `ins_yan-eval-grader-errors-persist`: Eugene Yan on grader errors becoming a larger share of the failures left as scores climb.
