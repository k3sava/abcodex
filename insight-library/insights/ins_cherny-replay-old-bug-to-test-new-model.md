---
id: ins_cherny-replay-old-bug-to-test-new-model
operator: Boris Cherny
operator_role: Head of Claude Code, Anthropic
co_operators: []
source_url: https://borischerny.com/ai/2026/12/21/software-singularity.html
source_type: essay
source_title: "We are entering the software singularity"
source_date: 2026-12-21
captured_date: 2026-12-25
domain: [ai-native, engineering]
lifecycle: [ai-workflow]
maturity: frontier
artifact_class: workflow
score: { originality: 3, specificity: 4, evidence: 3, transferability: 4, source: 5 }
tier: B
related: []
raw_ref: ""
---

# A real production bug makes a better test for a new model than a public benchmark

## Claim
Cherny describes replaying a bug that shipped to production against newer models, and treats whether the model catches it as a measure of progress.

## Mechanism
A bug that reached users is a case where human review and tests both missed. It has a known answer and real stakes, so it is hard to game and cannot be in a model's training set as a benchmark item. Running the same change through each new model release gives a like-for-like read on review ability.

## Conditions
Holds when: you keep the original diff and context from past incidents, and the bug had a clear cause that can be named afterward.

Fails when: the incident depended on production state that cannot be recreated, or when one case is read as a trend.

## Evidence
Cherny says a forgetfulness bug shipped in March and affected Claude for two weeks. Opus 4.6 missed it when the change was replayed. Opus 4.7, released ten weeks later, caught it. This is one case from his own team.

## Signals
- You have a short list of past incidents with saved diffs.
- Each model release gets run against that list before you switch review tooling.

## Counter-evidence
A single replay is an anecdote. A model that catches a bug it was shown after the fact has the advantage of a known failure, and may do worse on bugs nobody has found yet.

## Cross-references
- (none in current corpus)
