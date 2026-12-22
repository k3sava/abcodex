---
id: ins_hamel-single-run-average-hides-variance
operator: Hamel Husain
operator_role: Independent AI engineer and researcher
co_operators: [Antaripa Saha]
source_url: https://hamel.dev/blog/posts/benchmarks/
source_type: essay
source_title: "Lies, Damned Lies, and AI Benchmarks"
source_date: 2026-12-17
captured_date: 2026-12-22
domain: [engineering, ai-native]
lifecycle: [ai-workflow]
maturity: applied
artifact_class: metric-model
score: { originality: 3, specificity: 5, evidence: 4, transferability: 4, source: 4 }
tier: B
related: [ins_hamel-benchmark-audit-trace-viewer]
raw_ref: ""
---

# One averaged benchmark score can hide a task the agent mostly fails

## Claim
Reporting a single averaged score over a few agent attempts hides the spread between attempts, so a headline number can describe a model that either nails a task or misses it entirely.

## Mechanism
Agent runs are not repeatable the way a unit test is. The same agent on the same task can land at both ends of the scale. An average collapses those outcomes into one middle number that no single run ever produced. A reader then reads reliability into a score that came from luck.

## Conditions
Holds when: tasks are scored per attempt and the agent is non-deterministic.

Fails when: the task is deterministic enough that repeat runs match, or when you report the full distribution alongside the mean.

## Evidence
In GDPx, Claude Opus 5.5 scored 0, 1.0, and 0.034 on one task. The reported average was 0.345. The post also cites Eugene Yan's keynote, where LiveMCPBench was run 23 times with the same agent and judge and scores swung from 58% to 77%. Separately, GDPx runs that hit the 8-hour limit were recorded as `timedOut: false`, which is another way a clean-looking number hides what happened.

> Reporting a single average of `0.345` hides that one attempt earned full points while the other two earned almost nothing:

## Signals
- You see repeat runs of one task with scores far apart.
- A leaderboard gap between two models is smaller than the run-to-run swing on either.
- Failures cluster on a few tasks instead of spreading evenly.

## Counter-evidence
Averages are fine when variance is small and reported next to the mean. The post's own examples come from a handful of benchmarks, so the size of the swing will differ across tasks. A 58% to 77% range on one benchmark does not tell you the range on yours, which is why the authors push teams to run their own evals.

## Cross-references
- `ins_hamel-benchmark-audit-trace-viewer`: Same post, the audit method that surfaced these cases.
