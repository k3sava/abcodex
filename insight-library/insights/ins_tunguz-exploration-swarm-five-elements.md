---
id: ins_tunguz-exploration-swarm-five-elements
operator: Tom Tunguz
operator_role: General Partner, Theory Ventures
co_operators: []
source_url: https://tomtunguz.com/from-chat-to-agents-to-exploration/
source_type: essay
source_title: "From Chat to Agents to Exploration"
source_date: 2026-12-17
captured_date: 2026-12-18
domain: [ai-native, engineering]
lifecycle: [ai-workflow, process-cadence]
maturity: frontier
artifact_class: framework
score: { originality: 4, specificity: 4, evidence: 2, transferability: 4, source: 4 }
tier: B
related: [ins_mollick-swarm-direction-bottleneck, ins_tunguz-eight-agents-per-employee]
raw_ref: ""
---

# Parallel agents only answer questions you already thought to ask, so exploration needs five parts

## Claim
Most teams stop at parallel agents that work through a known list, and an exploratory swarm needs five parts to find things nobody listed: missions, evaluation criteria, shared learnings, Thompson sampling, and write guardrails.

## Mechanism
A parallel agent run is a faster loop over a checklist. Every item on it was anticipated by a human, so the output can never contain a surprise. An exploratory swarm removes the fixed list and replaces it with a boundary and a way to judge results.

Each of the five parts blocks a specific failure. A mission stops the swarm drifting. Pass or fail criteria stop it grading its own work generously. A shared log of what worked and what failed stops agents repeating each other. Thompson sampling, which balances untried paths against known winners, stops the swarm settling on the first decent answer. Read-only exploration with approval for any change to live systems keeps free search from causing damage. Tunguz describes a coordinator plus a shared task board that the swarm can add to, with dependencies tracked and blockers escalated to a human.

## Conditions
Holds when: the question is open ended, candidate answers can be scored against explicit rules, and the environment allows read-only search.

Fails when: the objective cannot be written as pass or fail criteria, or the work is a routine repeat task better served by a smaller model running a distilled skill.

## Evidence
Tunguz lays out three stages of AI use and says he has started five swarms of his own, each using half of his laptop's free GPU time. He expects smaller models and skill distillation to absorb much of the semi-repetitive parallel work over time. He has not yet reported results.

> "In short : AI usage evolves through three stages : single-turn chat, parallelized agents, & exploratory swarms."

## Signals
- The swarm returns candidates nobody put on the original list.
- The shared log shows failed paths that later agents skipped.
- Every change to a live system has a recorded human approval.

## Counter-evidence
No discoveries are reported yet, so the claim is a design argument, not a measured result. Ethan Mollick's work on swarms puts the bottleneck on human direction quality, which the five parts do not remove.

## Cross-references
- `ins_mollick-swarm-direction-bottleneck`: Direction quality limits what a swarm can deliver.
- `ins_tunguz-eight-agents-per-employee`: The staffing ratio that makes swarms worth running.
