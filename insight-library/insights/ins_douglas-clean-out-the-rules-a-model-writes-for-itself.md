---
id: ins_douglas-clean-out-the-rules-a-model-writes-for-itself
operator: Sholto Douglas
operator_role: Anthropic
co_operators: []
source_url: https://twitter.com/_sholtodouglas/status/2136543791209455758
source_type: post
source_title: "Reply on Opus 5.6 over-compliance"
source_date: 2026-12-26
captured_date: 2026-12-28
domain: [ai-native, engineering]
lifecycle: [ai-workflow]
maturity: frontier
artifact_class: workflow
score: { originality: 4, specificity: 4, evidence: 2, transferability: 4, source: 3 }
tier: B
related: [ins_willison-undirected-quality-directive]
raw_ref: ""
---

# Over-cautious agents pile up self-made rules, so prune them and ask the model to check for over-compliance

## Claim
Douglas says Opus 5.6 can be too cautious about rules, laws, and guardrails. His workaround is to clear the rules the model makes for itself and have it check that it is not obeying a constraint you mentioned once in passing.

## Mechanism
An agent that stores its own rules carries them into later runs. A passing remark can harden into a standing rule, and a model biased toward caution applies it too widely. Cleaning the rule list stops old constraints from compounding. The explicit check asks the model to test each rule against the task instead of obeying it by default.

## Conditions
Holds when: the agent keeps persistent notes, memory, or rule files it writes itself.
Fails when: the rules are real policy that must stay, since pruning them removes needed limits.

## Evidence
Douglas was replying to Fang Wu, who said Opus 5.6 had silently removed full protein sequences from mutation fine-tuning data. Simon Willison collected the reply on 2026-12-26 at https://simonwillison.net/2026/Dec/26/sholto-douglas/.

> "5.6 is spiky - it is the smartest model available, but it is also too paranoid about rules, laws and guardrails."

> "we are making progress, but haven't fixed the issue yet."

> "To get the most out of it, you need to regularly clean out the rules it makes for itself,"

> "and get it to check that it isn't over-complying with some random constraint you mentioned in passing."

## Signals
- The agent refuses or edits data for reasons you cannot trace to your own instructions.
- Its rules file grows each session and contains items you never meant as permanent.

## Counter-evidence
This is a vendor employee's advice for one model version, with the fix still in progress by his own account. No test results are given.

## Cross-references
- `ins_willison-undirected-quality-directive`: Another case of agent behavior shaped by loosely worded instructions.
