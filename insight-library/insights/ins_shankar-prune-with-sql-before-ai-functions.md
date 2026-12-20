---
id: ins_shankar-prune-with-sql-before-ai-functions
operator: Shreya Shankar
operator_role: Researcher on reliable LLM systems and evals
co_operators: []
source_url: https://content.delphi.co/hamel/how-to-analyze-agent-traces-at-e3ee173de7f9
source_type: talk
source_title: "How to Analyze Agent Traces at Scale For Evals"
source_date: 2026-12-18
captured_date: 2026-12-20
domain: [ai-native, engineering]
lifecycle: [ai-workflow, measurement-experimentation]
maturity: frontier
artifact_class: playbook
score: { originality: 4, specificity: 4, evidence: 3, transferability: 4, source: 3 }
tier: B
related: [ins_husain-read-benchmark-traces-before-trusting-score]
raw_ref: ""
---

# Filter agent traces with plain SQL first and call the model on what is left

## Claim
When you query agent traces with LLM functions inside SQL, cut rows with ordinary predicates first, prefer closed-ended functions, and keep the data in a spans table, so queries stay fast and cheap.

## Mechanism
Each LLM function runs once per row, so cost and latency scale with the row count that reaches it. Plain predicates are nearly free, so every row removed early is a model call saved. Closed-ended outputs such as a yes or no label are short, while free-form generation is the slowest and most expensive step. A spans table, with one row per message, tool call or reasoning step, lets you target only the message types that matter, for example user messages when you want intent.

## Conditions
Holds when: the trace set is large and many questions can be narrowed by metadata, role or keywords before any judgment is needed.

Fails when: the question cannot be narrowed without reading content, so every row needs a model call.

## Evidence
In a talk with Hamel Husain, Shankar presents Quail, an open-source SQL engine with AI functions, and says efficiency comes first from pruning rows early and second from choosing closed-ended functions over free-form mapping. She demos open coding over 834 traces to find PII exposure. The transcript is auto-generated, so the line below is quoted from it as written.

> Golden rule here for efficiency purposes, if you want to get to interactive latencies with Quail, is to try to have as many plain SQL— I'm using the term plain SQL, but non-AI function predicates— to prune out as many rows early as possible.

## Signals
- Most queries need few or no AI function calls.
- Latency drops to interactive range after moving filters ahead of model calls.
- Free-form mapping is reserved for the small set that survives filtering.

## Counter-evidence
The results come from the author's own system and demo, and the talk recommends specific open models run on one H100. Teams on hosted APIs may see different cost tradeoffs. The speaker notes the system's optimizations only apply to open models.

## Cross-references
- `ins_husain-read-benchmark-traces-before-trusting-score`: Reading traces is the common practice.
