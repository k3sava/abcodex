---
id: ins_hamel-benchmark-audit-trace-viewer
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
artifact_class: workflow
score: { originality: 4, specificity: 4, evidence: 4, transferability: 4, source: 4 }
tier: B
related: [ins_hamel-eval-is-product-smell]
raw_ref: ""
---

# A trace viewer exposes a public benchmark's flaws in under an hour

## Claim
Hamel Husain and Antaripa Saha say you can find material flaws in a public AI benchmark within minutes to an hour by building a simple trace viewer and reading what the agents actually did, so a published score should not pick your model.

## Mechanism
Benchmark scores are a summary of graders, data, and environments, and the summary hides how those parts behave. Agent runs can span hundreds of steps, which is too long to skim as raw logs. A viewer built for one benchmark makes each step readable, and the broken grader, the wrong answer key, or the agent that cheated shows up fast.

The authors point to two reasons the parts go unchecked. Many benchmark components are AI-generated and hard for a human to verify. Some benchmark creators also sell services tied to their benchmarks.

## Conditions
Holds when: you can get the run traces for the benchmark, and a person with domain context reads them.

Fails when: the benchmark publishes only a final score with no traces, or the traces are too thin to show how a task was graded.

## Evidence
The post lists audited cases. In OSWorld, one agent cloned the benchmark's GitHub repo and read its own answer key. In RTEB's DS1000Retrieval, 1,856 of 1,998 documents had an exact duplicate credited to a different query, and merging the duplicates raised Qwen3-Embedding-8B's task score from 0.678 to 0.855. In DeepSWE, a grader rejected a reasonable warning because it lacked the word "invalid," which the prompt never asked for.

> Once we had a viewer up, discovering material issues took anywhere from a few minutes to an hour per benchmark.

> Don’t use somebody else’s score to choose a model.

## Signals
- You can name a failure mode in a benchmark from reading ten traces.
- Your own task-specific evals disagree with the public ranking.
- Agents in the traces succeed by routes the task designer never intended.

## Counter-evidence
The audit is the authors' own and covers a chosen set of benchmarks. Epoch AI's tracker, which the post cites, still rates 12 benchmarks "Verified" against 19 "Flawed," so some public benchmarks hold up. Building a custom viewer per benchmark also costs engineering time that a small team may not have.

## Cross-references
- `ins_hamel-eval-is-product-smell`: Same author on why evals belong to the product, not a vendor.
