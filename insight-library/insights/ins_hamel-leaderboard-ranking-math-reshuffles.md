---
id: ins_hamel-leaderboard-ranking-math-reshuffles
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
artifact_class: metric-model
score: { originality: 3, specificity: 4, evidence: 4, transferability: 4, source: 4 }
tier: B
related: [ins_hamel-benchmark-audit-trace-viewer]
raw_ref: ""
---

# Ranking math can reorder a leaderboard even when every task is clean

## Claim
When a leaderboard ranks by Borda count and some models skip some tasks, having a score on one extra task can lift a model above higher-scoring rivals.

## Mechanism
In a Borda count, a model that is missing a task receives no points on it. A task that only a few models ran therefore adds points to those few and nothing to the rest. The ordering then reflects who ran which tasks, not only how well each model did.

## Conditions
Holds when: coverage across tasks is uneven and the final rank is a sum of per-task ranks.

Fails when: every model is run on every task, or the ranking uses average score on a shared task set.

## Evidence
Husain and Saha note that the RTEB retrieval leaderboard ranks 299 model configurations across 17 tasks using Borda count. Only 32 of the 299 configurations were evaluated on one task, SWEbenchCodeRetrieval. Merely having a score on it lifts those models ahead of higher-scoring models that did not run it. This is in a footnote of the post.

## Signals
- Models high on a leaderboard are missing scores on several tasks.
- Recomputing the rank on the shared tasks only changes the order.

## Counter-evidence
The post gives the coverage counts but not a recomputed ranking. Borda count is a legitimate rule when coverage is complete.

## Cross-references
- `ins_hamel-single-run-average-hides-variance`: Another way one reported number hides what produced it.
