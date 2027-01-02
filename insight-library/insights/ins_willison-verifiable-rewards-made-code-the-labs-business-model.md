---
id: ins_willison-verifiable-rewards-made-code-the-labs-business-model
operator: Simon Willison
operator_role: Independent developer; creator of Datasette and Django co-creator
co_operators: []
source_url: https://simonwillison.net/2027/Jan/1/2026-in-llms/
source_type: essay
source_title: "2026 in LLMs: The year of tools in a loop"
source_date: 2027-01-01
captured_date: 2027-01-02
domain: [ai-native, engineering]
lifecycle: [ai-workflow, strategy]
maturity: applied
artifact_class: framework
score: { originality: 3, specificity: 4, evidence: 4, transferability: 4, source: 5 }
tier: B
related: []
raw_ref: ""
---

# Labs got good at coding agents because code can be scored automatically, and code turned out to pay the most

## Claim
Frontier labs put their training effort into code for two linked reasons. Code gives an automatic pass or fail signal, and it is the most commercially valuable use of LLMs.

## Mechanism
Reinforcement learning needs a reliable score. Code supplies one: it compiles and passes tests, or it does not. Training against that score produced models that could drive coding agents by November 2025. Agents then sold well, which pulled more compute and focus toward code.

## Conditions
Holds when: the task has a cheap, automatic check. Tasks without one, such as taste or positioning, get far less of this training pressure.
Fails when: the verifier is weak. Willison calls verifying agent-written code one of the year's hardest open questions.

## Evidence
Willison says the labs spent most of 2025 training for this. He cites the Anthropic IPO prospectus for run-rate revenue of $1bn in January 2025, $9bn in January 2026 and $81bn by October, and says the growth appears to be almost entirely driven by Claude Code. He reports that OpenAI killed its Sora platform in March to redirect compute to Codex, and that Google DeepMind redirected its focus toward code in August.

> "Code is the perfect target for “Reinforcement Learning from Verifiable Rewards”, where model output during training is verified against a score."

## Signals
- Model releases advertise coding-agent gains first.
- Labs cut non-code products to free compute.
- Tasks with tests improve faster than tasks judged by taste.

## Counter-evidence
The revenue attribution to Claude Code is Willison's reading ("appears to be"), not a reported split. Budget pressure is real too: he notes the early-2026 push to maximize token use led to surprise bills and per-employee caps.

## Cross-references
- (none in current corpus)
