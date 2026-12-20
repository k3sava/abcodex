---
id: ins_ronacher-running-program-is-a-test-oracle
operator: Armin Ronacher
operator_role: Creator of Flask; software engineer and independent writer on programming and AI
co_operators: []
source_url: https://lucumr.pocoo.org/2026/12/13/a-language-for-nobody/
source_type: essay
source_title: "A Language For Nobody"
source_date: 2026-12-13
captured_date: 2026-12-20
domain: [ai-native, engineering]
lifecycle: [ai-workflow]
maturity: frontier
artifact_class: workflow
score: { originality: 4, specificity: 4, evidence: 3, transferability: 4, source: 4 }
tier: B
related: [ins_ronacher-language-choice-ai-era]
raw_ref: ""
---

# Any program you can run can supply the tests for its own reimplementation

## Claim
An agent can generate a strong test suite by running an existing program and recording what it does, so the missing piece for a reimplementation is no longer the test suite.

## Mechanism
A reimplementation needs a spec that is precise enough to check. A running binary is that spec: it answers any input you throw at it. An agent can produce a large volume of inputs, record the outputs, and turn them into tests, then iterate on a new implementation until it matches. Ronacher also notes that a known good reference gives the agent something to hill-climb against, for example on compile speed or token efficiency, because every change can be checked against the original.

## Conditions
Holds when: the original tool is deterministic enough to record, runnable in your environment, and its behavior is what you actually want to match.

Fails when: the behavior you need lives in states the generated inputs never reach, or when the original has side effects that make recording unsafe.

## Evidence
Ronacher describes his own small attempt at a non GPL implementation of a line reading library, built by running a readline binary, generating tests from it, and writing a new implementation against them. He also notes that agent-built Rust toolchain forks and new languages use the original implementations as references.

> An excellent test suite is all you need for a reimplementation. But I also know at this point that you can have an agent build a really good test suite against almost any tool that exists.

## Signals
- You can point to a binary or service that defines correct behavior.
- Generated tests fail on the new implementation in ways that expose real gaps.
- The new implementation improves on a measurable axis while the same tests keep passing.

## Counter-evidence
The essay is an opinion piece with one small first-hand example, not a measured study. Ronacher is also unsure what this does to the people and communities around languages, and says the outcome is open. Tests recorded from a binary copy its bugs along with its features.

## Cross-references
- `ins_ronacher-language-choice-ai-era`: Earlier Ronacher view on language choice for agents.
