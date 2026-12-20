---
id: ins_willison-build-your-own-benchmark
operator: Simon Willison
operator_role: Creator of Datasette; independent writer on LLMs and agentic engineering
co_operators: []
source_url: https://spoken.md/episode/simon-willison-ai-agents-made-me-more-productive-so-1000807642062
source_type: podcast
source_title: "Simon Willison: AI Agents Made Me More Productive. So Why Am I Working Harder?"
source_date: 2026-12-15
captured_date: 2026-12-20
domain: [ai-native, engineering]
lifecycle: [ai-workflow, measurement-experimentation]
maturity: applied
artifact_class: workflow
score: { originality: 3, specificity: 3, evidence: 3, transferability: 5, source: 3 }
tier: B
related: [ins_husain-read-benchmark-traces-before-trusting-score]
raw_ref: ""
---

# A personal benchmark built from your own tasks beats any public leaderboard

## Claim
If you do serious work with models, build a small benchmark from the thing you use them for, because it is now cheap to make and will beat any open benchmark for your decision.

## Mechanism
A public benchmark measures what its authors chose to test. Your work has its own tasks, tools and failure modes. A personal benchmark tests exactly those, so differences between models show up where they matter to you. Willison adds that building one is easier than it was, because the models can help write it.

## Conditions
Holds when: you repeat similar tasks often enough that a fixed test set stays relevant, and model choice has real cost.

Fails when: your tasks change weekly, or you lack examples of good output to grade against.

## Evidence
Willison says his long-running pelican-on-a-bicycle test no longer tells him what he needs, because it does not test tool calling or long context. What he now cares about is whether a model can drive tools for hours, so he is trying to design a new benchmark. For picking models he points to cost-per-test-suite figures from Artificial Analysis and benchmarking from Epoch AI, and says for individual needs it comes down to personal benchmarks.

> But yeah, I think if you're doing serious work with these models, it's worth the time now to build your own custom benchmark because it's not as difficult as it used to be. And that will always be better than any of the existing open benchmark because it's the thing that you're using the models for.

## Signals
- You can rerun the same set against each new model release in under an hour.
- Model choice changes follow your benchmark, not launch-day charts.
- The set grows each time a real task fails.

## Counter-evidence
Willison admits his own benchmark has gone stale and he has not yet replaced it. A small personal set can overfit to a handful of tasks, and the transcript is auto-generated, so wording outside the quoted lines may be imperfect.

## Cross-references
- `ins_husain-read-benchmark-traces-before-trusting-score`: Audit public scores by reading traces.
