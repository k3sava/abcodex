---
id: ins_willison-learn-one-layer-down
operator: Simon Willison
operator_role: Creator of Datasette, independent AI engineer and writer
co_operators: []
source_url: https://simonwillison.net/2026/Dec/15/hn-50906511/
source_type: post
source_title: "Comment on Ask HN: How do I stop getting dumber"
source_date: 2026-12-15
captured_date: 2026-12-19
domain: [engineering, ai-native]
lifecycle: [ai-workflow]
maturity: foundational
artifact_class: excerpt
score: { originality: 3, specificity: 3, evidence: 3, transferability: 5, source: 4 }
tier: B
related: []
raw_ref: ""
---

# Learning the layer below your stack pays off, and AI makes that learning faster

## Claim
Studying the next layer down from the one you work in finds optimizations and fixes the layer above hides, and AI shortens the time it takes to learn that layer if you use it as a learning tool.

## Mechanism
Abstractions leak. When the layer you work in behaves strangely, the cause sits one layer lower. Someone who understands that layer sees options others cannot. AI helps because it can build interactive explainers on demand, which cuts the cost of getting into an unfamiliar layer. The condition is intent: you have to ask it to teach, not just to produce.

## Conditions
Holds when: you work in a stack with real lower layers and have time to study them.

Fails when: you use AI to skip understanding and only collect output.

## Evidence
Willison relays advice he took from Brad Fitzpatrick's interview in the book Coders at Work. Fitzpatrick found that learning lower layers of the stack kept paying off. His example from LiveJournal was that knowing how data sits on spinning hard drive platters helped him find new ways to optimize the site. This is Willison's paraphrase of the interview, and he marks it as such. His own current use of AI is getting it to build interactive explainers.

> One of the most impactful pieces of programming advice I ever picked up was from Brad Fitzpatrick, who built LiveJournal (and memcached and much more).

## Signals
- You can explain why a slow or odd behavior happens, not just work around it.
- You keep a running list of lower-layer topics you have studied.
- AI sessions end with you able to explain the topic without the AI.

## Counter-evidence
Time spent below your layer is time not shipping. Sebastian Raschka reaches a similar view for coding agents, saying you get more from the agent when you understand the tool and the subject, but he frames it as a two-part approach that also includes learning to work with agents.

## Cross-references
- (none in current corpus)
