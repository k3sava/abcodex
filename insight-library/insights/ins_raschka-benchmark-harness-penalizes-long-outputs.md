---
id: ins_raschka-benchmark-harness-penalizes-long-outputs
operator: Sebastian Raschka
operator_role: LLM research engineer and author, Ahead of AI
co_operators: []
source_url: https://sebastianraschka.com/blog/2026/kimi-k3-1-pro-vs-deepseek-v4-1-flash.html
source_type: essay
source_title: "Kimi Wins on Intelligence, DeepSeek on Efficiency"
source_date: 2026-12-16
captured_date: 2026-12-19
domain: [ai-native, engineering]
lifecycle: [measurement]
maturity: applied
artifact_class: case-study
score: { originality: 4, specificity: 5, evidence: 4, transferability: 4, source: 4 }
tier: B
related: [ins_tunguz-harness-benchmark-delta, ins_tunguz-harness-benchmark-lift]
raw_ref: ""
---

# A shared minimal test harness can rank a model low because it never compacts context

## Claim
When a benchmark runs every model in one minimal harness with no context compaction, models that write long outputs run out of context and get scored as failures, so the ranking partly measures the harness.

## Mechanism
In a minimal loop, every shell result goes back into the context window. The same long traceback five times in a row takes five slots. A model that emits many tokens per task fills its window sooner. A harness that summarizes earlier attempts and keeps the latest result in full leaves room for more tries. Same model, more usable context, different score.

## Conditions
Holds when: the model is verbose per task, tasks run many steps, and the benchmark harness differs from the one people actually use.

Fails when: tasks are short enough to fit in the window, or every model in the comparison is equally terse.

## Evidence
Raschka compared two open-weight models on Artificial Analysis. DeepSeek V4.1 Flash 1214 scored 40.6 on the Intelligence Index at $0.86 per task. Kimi K3.1 Pro scored 46.6 at $3.68. DeepSeek wrote about 3 times as many output tokens per task (208k vs. 72k). On one benchmark it averaged about 650k output tokens per task, and about 41% of its attempts hit the 1-million-token limit and counted as failures. On Artificial Analysis's separate coding agent index, which runs each model in its own harness, DeepSeek scored 48.99 against Kimi's 48.64, at $0.43 per task against $2.94. Raschka notes the harnesses differ, so the gain cannot be credited to compaction alone.

> So, if I’m deciding between two coding agents, I’d also like to see how well each LLM does in its own harness (or at least in popular harnesses like Pi and OpenCode).

## Signals
- A model's score rises when run in its native harness.
- Failure logs show hitting the token cap, not wrong answers.
- Output tokens per task is several times a peer's.

## Counter-evidence
Raschka also likes the shared minimal harness, because it tests all models in the same environment and lowers the chance a team overfit its own harness. He asks for a rerun with and without compaction in one harness to separate the effects.

## Cross-references
- `ins_tunguz-harness-benchmark-delta`: The harness changes the benchmark result.
- `ins_tunguz-harness-benchmark-lift`: Harness lift on benchmark scores.
