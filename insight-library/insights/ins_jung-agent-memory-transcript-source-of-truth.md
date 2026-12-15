---
id: ins_jung-agent-memory-transcript-source-of-truth
operator: Jannik Jung
operator_role: Researcher, Every Frontier
co_operators: []
source_url: https://frontier.every.to/experiments/hops-memory-for-coding-agents-built-from-the-transcripts-they-already-write
source_type: essay
source_title: "Hops: memory for coding agents, built from the transcripts they already write"
source_date: 2026-12-10
captured_date: 2026-12-15
domain: [ai-native, engineering]
lifecycle: [ai-workflow-tooling, process-cadence]
maturity: frontier
artifact_class: framework
score: { originality: 3, specificity: 3, evidence: 2, transferability: 4, source: 3 }
tier: C
related: []
raw_ref: ""
---

# Coding agent memory can be built from the session logs agents already write

## Claim
Coding agents can develop persistent memory without a separate capture system by treating their existing session transcripts as the authoritative data source and layering derived summaries and a cited wiki on top.

## Mechanism
Every agent session already produces a full record of what happened. That log is the most trustworthy artifact available because it contains the raw turns. Summaries derived from the log serve as a faster, cheaper query layer. A wiki of linked pages organizes knowledge into topics, with each claim citing the specific session turn that produced it. The derived layers gain lookup speed; the log gains authority as the ground truth. No new instrumentation is required. The only novel work is the pipeline that reads existing transcripts and builds the cache and wiki from them.

## Conditions
Holds when: agents produce structured session logs with enough context to reconstruct what happened (goal, steps, outcome, errors).
Fails when: session logs are sparse or stripped of intermediate steps; when the agent's history is too short to yield useful memory; when the same agent runs in many simultaneous sessions that need to merge their histories.

## Evidence
Jung published Hops as a Week 50 experiment for Every Frontier in December 2026. The design keeps the raw log as the source of truth with summaries and a cited wiki layered on top.

> "memory for coding agents, built from the transcripts they already write"

> "the raw session log stays the source of truth, with summaries and a cited wiki on top for fast, cheap answers"

The experiment was built for Claude Code and Codex. A secondary summary (AGI Hunt, December 2026) reports that on the MemoryTax benchmark, Claude responded in 8 seconds instead of 23 when memory was available. This benchmark result is from an aggregator, not the primary source, and should be treated as preliminary.

## Signals
- Agents stop repeating questions they asked in prior sessions.
- Wiki entries accumulate without the agent being instructed to write them.
- Session costs (tokens) decline for tasks where prior context is relevant.

## Counter-evidence
Maintaining derived layers creates overhead. Memory files accumulate duplicates and contradictions over time. Every's own coverage notes that memory adds overhead, and that keeping derived layers synchronized with the evolving log requires maintenance. The MemoryTax paper (2026) describes the "bitter lesson of agent memory" -- complex memory systems often underperform simple retrieval once context windows grow large enough to hold recent history directly.

## Cross-references
- (none in current corpus)
