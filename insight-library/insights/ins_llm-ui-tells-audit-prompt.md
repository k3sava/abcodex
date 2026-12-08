---
id: ins_llm-ui-tells-audit-prompt
operator: Simon Willison
operator_role: Creator of Datasette; author of simonwillison.net weblog
co_operators: []
source_url: https://simonwillison.net/2026/Dec/7/llm-ui-smells
source_type: post
source_title: "LLM UI Smells & How to Avoid Them"
source_date: 2026-12-07
captured_date: 2026-12-08
domain: [agentic-coding, engineering, ai-native]
lifecycle: [ai-workflow]
maturity: applied
artifact_class: framework
score: { originality: 3, specificity: 4, evidence: 3, transferability: 4, source: 4 }
tier: B
related: []
raw_ref: ""
---

# LLM-generated UIs carry recognizable pattern tells, and an audit prompt can catch them before shipping

## Claim
LLMs reproduce consistent stylistic patterns in UI output the same way they do in text output, producing detectable "tells" that signal where human taste has not yet been applied.

## Mechanism
Language models were trained on vast quantities of UI code that shares common patterns. When generating UI, they reproduce those patterns by default, so their output carries signatures across different projects and authors. The patterns are not random variation; they recur reliably enough that they can be listed and checked for systematically. Because the same model that generated the UI understands those patterns, it can audit its own output for them when given a focused prompt. The agent becomes its own critic.

## Conditions
Holds when: the UI was generated or heavily influenced by an LLM without a human design pass. The tells concentrate more in scaffolded apps than in fine-tuned or heavily iterated products.

Fails when: the developer has already applied a consistent design system or brand guidelines that override model defaults. Longer, iterative human-AI design sessions tend to dilute the tell density.

## Evidence
Simon Willison shared Taylor Finley's compiled gist of LLM UI tells on December 7, 2026, noting that heavy LLM-UI users start to recognize the patterns in their own work. Specific tells in the list include:

- Monospace "Eyebrows": small ALL CAPS subheadings at the top of sections.
- Context Leakage: copy that claims files are processed locally when they are not uploaded anywhere.
- "Fingernail" Cards: cards with a colored, curved top border.
- Performative Marketing Copy: Finley describes it as "Every screen reads like an insecure startup landing page."

Willison on using the gist:

> "The more you lean into tools like Claude to help with UI design the more you start to notice the tells"

> "I tried it on one of my own projects and it spotted something I hadn't yet stamped out."

The gist is designed to be pasted into an agent to run an audit pass on the project.

## Signals
- Reviewing shipped AI-generated UI and recognizing any pattern on the list.
- Pasting the audit prompt into the same agent and having it flag a component you had not yet revised.
- Design feedback from users describing the product as feeling "template-like" or "startup-generic."

## Counter-evidence
Not all LLM UI output carries these patterns. Models fine-tuned on specific design systems, or developers who iterate heavily with explicit style constraints, produce cleaner output. The gist was compiled by one practitioner and may not cover every model's specific defaults. Some patterns (rounded cards, brief marketing copy) also appear in human-designed apps and are not exclusive to LLM output.

## Cross-references
- (none in current corpus)
