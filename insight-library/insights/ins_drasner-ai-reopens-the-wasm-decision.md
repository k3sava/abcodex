---
id: ins_drasner-ai-reopens-the-wasm-decision
operator: Sarah Drasner
operator_role: Writer, sarah.dev
co_operators: []
source_url: https://sarah.dev/blog/recalculating-how-we-use-webassembly/
source_type: essay
source_title: "Recalculating How We Use WebAssembly"
source_date: unknown
captured_date: 2026-12-19
domain: [engineering, ai-native]
lifecycle: [strategy]
maturity: frontier
artifact_class: excerpt
score: { originality: 3, specificity: 3, evidence: 2, transferability: 3, source: 3 }
tier: C
related: []
raw_ref: ""
---

# AI lowers the cost of targeting WebAssembly and raises the need for portable sandboxes

## Claim
Teams that ruled out WebAssembly a couple of years ago should recheck the decision, because AI absorbs much of the toolchain and binding friction while agent-generated code creates demand for fast, portable sandboxes.

## Mechanism
Two things moved at once. The cost side fell, because AI handles toolchain and foreign function interface work that once required a large platform team. The demand side rose, because code written by agents needs somewhere safe and portable to run. A decision made on the old cost and need is stale on both inputs.

## Conditions
Holds when: you build plugin systems, edge compute, shared logic across clients, or sandboxes for agent-generated code.

Fails when: you have none of those needs, or the binding work still dominates your cost.

## Evidence
The claim comes from Simon Willison quoting Drasner on December 14, 2026, which is the date I could verify. The date of her original essay is unverified, so source_date is unknown. This is a quoted excerpt, not a measured result.

> You don't need a Google-sized platform team to care anymore. If you're building plugin systems, edge compute, multi-client shared logic, or sandboxes for agent-generated code, the math on WASM has changed.

## Signals
- A prototype that compiles an existing library to WASM takes days, not quarters.
- Agent-written code runs inside a sandbox with no host access by default.

## Counter-evidence
No data is given. Willison's own sandbox work this month uses a hosted sandbox service, which shows WASM is one of several options.

## Cross-references
- (none in current corpus)
