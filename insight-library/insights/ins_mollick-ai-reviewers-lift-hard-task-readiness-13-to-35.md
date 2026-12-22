---
id: ins_mollick-ai-reviewers-lift-hard-task-readiness-13-to-35
operator: Ethan Mollick
operator_role: Professor, Wharton School; author of One Useful Thing
co_operators: []
source_url: https://www.oneusefulthing.org/p/machines-i-built-in-my-sleep
source_type: essay
source_title: "Machines I Built in My Sleep"
source_date: 2026-12-21
captured_date: 2026-12-22
domain: [ai-native, leadership-org]
lifecycle: [ai-workflow]
maturity: frontier
artifact_class: workflow
score: { originality: 3, specificity: 4, evidence: 3, transferability: 4, source: 4 }
tier: B
related: [ins_mollick-hidden-complications-cut-ready-work-to-11-percent]
raw_ref: ""
---

# A second AI pass tripled ready-to-use work on the hardest tasks

## Claim
Ethan Mollick reports that when other AI models reviewed and revised a subsample of the hardest assignments, the share ready to use rose from 13% to 35% with no human involved.

## Mechanism
A model reviewing finished work is a different job from a model producing it. The reviewer reads the output against the task and catches gaps the first pass left. Repeating produce, review, revise lets errors surface that a single pass misses. It does not close the gap, since most hard work was still not ready after the loop.

## Conditions
Holds when: the reviewer can see the task and the source files, and the work can be checked against them.

Fails when: the flaw is one the reviewer shares with the producer, or needs judgment the models lack.

## Evidence
The figure comes from the O*NET task study in his newsletter post, on a subsample of the hardest versions. Mollick also describes his own builds, where he gives a short prompt, the model works overnight, and other models critique the output in loops.

> the share that was ready to use rose from 13% to 35%, with no human involved.

## Signals
- A review pass catches errors in the first draft that you would have caught by hand.
- Ready-rate rises across passes, then flattens.
- Remaining failures are ones that need domain taste, not more checking.

## Counter-evidence
The subsample is not described in the text I read, so its size is unverified. A 35% ready rate means roughly two in three hard tasks still need a person. Mollick says taste still matters, which limits what model-only review can do.

## Cross-references
- `ins_mollick-hidden-complications-cut-ready-work-to-11-percent`: The baseline this loop improves on.
