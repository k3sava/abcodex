---
id: ins_willison-subagents-protect-the-main-context-window
operator: Simon Willison
operator_role: Independent developer; creator of Datasette and Django co-creator
co_operators: []
source_url: https://simonwillison.net/2027/Jan/1/2026-in-llms/
source_type: essay
source_title: "2026 in LLMs: The year of tools in a loop"
source_date: 2027-01-01
captured_date: 2027-01-02
domain: [ai-native, engineering]
lifecycle: [ai-workflow]
maturity: applied
artifact_class: workflow
score: { originality: 3, specificity: 4, evidence: 3, transferability: 5, source: 4 }
tier: B
related: []
raw_ref: ""
---

# Hand side tasks to sub-agents so the main conversation stays short enough for the model to think well

## Claim
The main value of a sub-agent is protecting the parent's context window, not giving it a specialist persona.

## Mechanism
Model quality declines as the context grows. A sub-agent does the noisy work in its own window and returns only a result. The parent keeps its context for the core task. Because labs have trained models to prompt each other, frontier models can now split work into many sub-tasks and gather the results.

## Conditions
Holds when: a task produces a lot of intermediate output, such as searches or file reads, and only the conclusion matters to the parent.
Fails when: the sub-tasks need each other's detail, or token cost is the constraint. Willison notes that swarm modes burn tokens at a much higher rate.

## Evidence
Willison says he once found multi-agent setups slightly absurd, since a "research specialist" and a "code review" agent are the same model underneath. The sub-agent pattern in Claude Code and Codex changed his mind.

> "I saw this as mainly a context management hack: most models start to decline in quality beyond around 400,000 tokens, so delegating a task to a sub-agent is a neat way to preserve that top-level context for the core task at hand."

## Signals
- Long sessions stay coherent because exploration happens in child sessions.
- Parent context holds decisions and results, not raw search output.

## Counter-evidence
The 400,000 token figure is Willison's general observation, not a measured threshold for a named model. Swarms can solve hard problems but cost far more tokens, so the tradeoff is budget against quality.

## Cross-references
- (none in current corpus)
