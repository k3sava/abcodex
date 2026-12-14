---
id: ins_willison-agent-tool-self-describe
operator: Simon Willison
operator_role: Co-creator of Django; creator of Datasette; prolific open-source developer
co_operators: []
source_url: https://simonwillison.net/2026/Dec/13/shot-scraper-video/
source_type: essay
source_title: "shot-scraper video, to help agents make videos of their work (Datasette Advent Day 13)"
source_date: 2026-12-13
captured_date: 2026-12-14
domain: [engineering, ai-native]
lifecycle: [ai-workflow]
maturity: frontier
artifact_class: framework
score: { originality: 4, specificity: 4, evidence: 3, transferability: 4, source: 4 }
tier: B
related: [ins_willison-fable-relentlessly-proactive, ins_wasm-sandbox-agent-code-execution]
raw_ref: ""
---

# Design agent tools so agents can learn syntax from help text, not from pre-loaded documentation

## Claim
Agent-facing CLI tools should use a structured help output that agents can read on demand, so agents discover the correct syntax at call time rather than relying on documentation pre-loaded into their context window.

## Mechanism
Pre-loading tool documentation into an agent's context uses tokens on every call, regardless of whether the agent uses that tool. The documentation can also drift from the actual tool version. When a tool's --help output is itself structured and agent-readable, the agent issues a single --help call before its first use of the tool and learns the current, authoritative syntax. This keeps context lean for all calls where the tool is not needed, ensures documentation is always version-matched, and follows the same self-description pattern used by Unix tools for decades. The design shifts documentation responsibility from the agent harness to the tool itself.

## Conditions
Holds when: the agent harness allows the agent to call --help or equivalent before invoking a new tool, and the tool's help output is structured and unambiguous.

Fails when: the tool's help output is too verbose or too human-centric to parse quickly, or when the harness restricts what commands the agent can run before execution.

## Evidence
Willison added a `shot-scraper video` command whose YAML action format was explicitly designed to be easy for agents to generate after reading the --help output. Rather than distributing documentation through the harness, the design relies on agents issuing `shot-scraper video --help` to learn what YAML keys and values are valid.

> "The format is designed to be easy for agents to write."
> "after first reading the `shot-scraper video --help` output to learn the syntax"

## Signals
- Agent harness logs show --help calls preceding first use of a new tool.
- Context windows stay lean because tool documentation is not injected at session start.
- Agents using the tool after a version update produce valid commands without harness changes.

## Counter-evidence
Self-describing help requires the tool author to invest in structured, agent-readable output. Generic help text written for humans can be too verbose, inconsistent, or ambiguous for agents to parse reliably. Some harnesses address this problem by providing curated tool schemas rather than relying on --help output, which gives the agent author more control.

## Cross-references
- `ins_willison-fable-relentlessly-proactive`: Related framing on how capable agents use breadth-first tool exploration when blocked.
- `ins_wasm-sandbox-agent-code-execution`: Willison's earlier work on sandboxed execution environments for agent tooling.
