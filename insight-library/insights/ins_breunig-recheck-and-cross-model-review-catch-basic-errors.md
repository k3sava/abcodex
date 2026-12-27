---
id: ins_breunig-recheck-and-cross-model-review-catch-basic-errors
operator: Drew Breunig
operator_role: Writer and AI product thinker, dbreunig.com
co_operators: []
source_url: https://x.com/dbreunig/status/2135606922183393497
source_type: thread
source_title: ""
source_date: 2026-12-23
captured_date: 2026-12-27
domain: [ai-engineering, ai-native]
lifecycle: [ai-workflow, measurement]
maturity: applied
artifact_class: workflow
score: { originality: 3, specificity: 3, evidence: 2, transferability: 5, source: 3 }
tier: B
related: [ins_willison-cross-model-review]
raw_ref: ""
---

# Ask the model to recheck its work at every pause, then have a second model review it

## Claim
Current models do strong collaborative data analysis but leave basic errors in it. Two passes catch most of them: a self-recheck with written evidence at each natural pause, then a review by a different model.

## Mechanism
A model that produced an answer tends to carry its own framing forward. Asking it to write down its evidence and how it got there forces the steps into view, where bad calculations show up. A second model does not share the first model's blind spots, so it flags a different set of mistakes. Each pass costs tokens, and the tokens buy independent looks at the same work.

## Conditions
Holds when: the work has checkable steps, such as calculations and assessments, and the pause points are real handoffs in a longer analysis.

Fails when: the second model is the same model with the same context, or the task has no stated evidence to check.

## Evidence
Breunig reports this from his own use in a thread on December 23, 2026. He says that every time he reaches a natural pause he has the models recheck their work and write down their evidence, and they find basic errors every time. He then has another model review, and it finds more.

> Then I have another model review, and it finds basic issues. Bad calculations, incomplete assessments, etc. They are better than ever but there are basic errors everywhere. And the best defense is more tokens, from different models, and structured analysis.

## Signals
- The recheck pass returns a nonzero list of fixes on most runs
- The reviewing model flags issues the author model missed in its own recheck
- Errors found are arithmetic and completeness gaps, not taste calls

## Counter-evidence
This is one practitioner's report with no error rates. He does not say how many errors the second model adds as false alarms, or what the extra passes cost.

## Cross-references
- `ins_willison-cross-model-review`: Simon Willison also uses a second model as reviewer.
