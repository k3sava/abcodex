---
id: ins_llm-ui-pattern-signatures
operator: Simon Willison
operator_role: Creator of Datasette; independent LLM and agentic engineering blogger
co_operators: []
source_url: https://simonwillison.net/2026/Dec/7/llm-ui-smells/
source_type: post
source_title: "LLM UI Smells and How to Avoid Them"
source_date: 2026-12-07
captured_date: 2026-12-10
domain: [engineering, ai-native]
lifecycle: [ai-workflow]
maturity: applied
artifact_class: framework
score: { originality: 3, specificity: 4, evidence: 3, transferability: 4, source: 4 }
tier: B
related: []
raw_ref: ""
---

# LLM-generated user interfaces carry recognizable stylistic signatures that an automated audit prompt can catch before human review

## Claim
Just as LLM-generated text has detectable language tells, LLM-generated user interfaces carry recognizable visual and copy patterns that reveal their origin. These patterns can be caught with a prompt pasted into an agent.

## Mechanism
LLMs trained on the same corpora converge on the same visual and copy defaults. The same training distribution that produces "worth noting" and "No X, no Y" in text produces all-caps eyebrow labels, context-leaking reassurance copy, colored-border cards, and landing-page tone in UI. These patterns are systematic enough to audit programmatically. The audit works like a code lint pass: paste the taxonomy into an agent, let it scan the interface, and it surfaces patterns the developer has stopped noticing.

## Conditions
Holds when: the UI was generated primarily by an LLM without an explicit design system prompt or a human design pass. Fails when: the developer actively instructs the model with a custom design system, brand tokens, or a style guide that overrides LLM defaults.

## Evidence
Willison describes the audit prompt as "designed to be pasted into an agent to have it run an audit pass." He ran Taylor Finley's Gist at https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb on one of his own projects and reports it found something he had not yet removed. Four named patterns from Finley's taxonomy: Monospace Eyebrows (all-caps subheadings above sections), Context Leakage (unnecessary local-processing reassurance text), Fingernail Cards (colored curved-border cards), Performative Marketing Copy ("Every screen reads like an insecure startup landing page").

## Signals
- Automated audit pass catches patterns before merge review.
- The team notices a drop in user feedback describing the UI as AI-generated.
- Design review time falls as mechanical issues surface at the agent pass rather than human review.

## Counter-evidence
As models improve and developers build better default system prompts, these specific patterns may become less common. The list is a snapshot of 2026 LLM defaults, not a permanent signal. A developer using a strong design system prompt may produce none of these patterns regardless of how much generation was involved.

## Cross-references
(none in current corpus)
