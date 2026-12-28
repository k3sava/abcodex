---
id: ins_willison-agents-make-refactoring-a-side-quest-so-debt-stops-paying
operator: Simon Willison
operator_role: Creator of Datasette; programmer and writer on AI and open-source software
co_operators: []
source_url: https://news.ycombinator.com/item?id=51072289
source_type: post
source_title: "Comment on: You Can't Force People to Fix Things: An Interview with Colin Percival"
source_date: 2026-12-27
captured_date: 2026-12-28
domain: [ai-native, engineering]
lifecycle: [ai-workflow]
maturity: applied
artifact_class: excerpt
score: { originality: 3, specificity: 3, evidence: 2, transferability: 4, source: 3 }
tier: B
related: [ins_willison-agents-complexity-shift]
raw_ref: ""
---

# Technical debt only made sense when paying it back was expensive, and coding agents made paying it back cheap

## Claim
Willison says leaning on coding agents cut his tolerance for technical debt. Debt was a trade of speed now for cleanup later. Once cleanup is a prompt, there is little reason to take the loan.

## Mechanism
Debt pays off when the later cost is large and can be deferred. A restructure that an agent runs as a side task, with a result he reviews minutes later, makes the later cost small. The short-term gain from cutting a corner shrinks to match, so the corner is not worth cutting.

## Conditions
Holds when: the codebase has tests and docs an agent can update, and the refactor is mechanical enough to review quickly.
Fails when: the debt is design or data debt, where the fix needs a decision, not a rewrite.

## Evidence
From his Hacker News comment, with the quotes split where the page gave them in segments.

> "Since I started leaning hard into coding agents, I have noticed that my tolerance for technical debt has gone WAY down."

> "Now, telling an agent to 'restructure that method into a new class, then update the tests and docs"

> "and all points that use it' is a prompt, it can run as a side quest and I can review the resulting work a few minutes later."

## Signals
- Small cleanups get done in the same session instead of going on a backlog.
- Review time, not writing time, becomes the cost of a refactor.

## Counter-evidence
One practitioner's report in a comment thread. Review of agent refactors still takes attention, and large unreviewed rewrites can add new bugs.

## Cross-references
- `ins_willison-agents-complexity-shift`: Related view on where complexity moves when agents write code.
