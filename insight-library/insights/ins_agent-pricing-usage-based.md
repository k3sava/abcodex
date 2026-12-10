---
id: ins_agent-pricing-usage-based
operator: Tom Tunguz
operator_role: General Partner, Theory Ventures
co_operators: []
source_url: https://tomtunguz.com/how-prices-change-with-user-sophistication-in-ai/
source_type: essay
source_title: "How Prices Change with User Sophistication in AI"
source_date: 2026-12-07
captured_date: 2026-12-10
domain: [ai-native, founder-operator]
lifecycle: [pricing-packaging, strategy]
maturity: frontier
artifact_class: framework
score: { originality: 3, specificity: 4, evidence: 4, transferability: 4, source: 4 }
tier: B
related: [ins_three-tier-ai-harness, ins_five-layer-local-harness]
raw_ref: ""
---

# Flat subscription pricing collapses when users graduate from chat to agentic workflows because agent loops consume roughly 1,000 times more tokens than chat

## Claim
Flat subscription pricing fails at scale when users move from conversational AI to agentic workflows. Agents run dozens to hundreds of parallel conversations, consuming roughly 1,000 times more tokens than chat, which outpaces the 5 to 10 times annual drop in token prices.

## Mechanism
Token costs fall 5 to 10 times per year. Agent loops outpace those savings because they plan, call subagents, and iterate across many turns. As users grow more sophisticated, usage scales faster than price declines, compressing gross margins. Average AI product gross margins run at 45 percent today. Four structural responses exist: eat the loss and bet on enterprise conversion, bill the buyer per usage or per outcome, cap the user to protect margins, or build a model harness that fits agent compute within flat prices by routing most work to cheaper tiers.

## Conditions
Holds when: a meaningful share of users is building agentic workflows. Fails when: usage stays conversational and token volume stays low, or when the platform already holds enough margin buffer to absorb agentic volume growth at current token prices.

## Evidence
> "Token prices fall fast, yet agent loops outpace the discount."

> "Companies that align pricing & harnesses with the buyer lifecycle capture the margin without punishing the user."

Four named strategies: eat the loss (bet on enterprise conversion from power users), bill the buyer (Replit effort-based billing, Sierra per-ticket pricing), cap the user (limits growth but protects margin), use a harness (requires engineering, routes most work to cheaper models).

## Signals
- Gross margins on AI seats fall below 60 percent as a share of users adopts agentic workflows.
- Average tokens per active user grows faster than list price declines.
- Engineering teams start routing tasks to smaller models to protect margins.

## Counter-evidence
Platforms like Cursor have held flat pricing while growing because their harness approach bundles frontier calls with cheaper model routing and absorbs most costs. If inference prices fall faster than the 5 to 10 times annual estimate, flat pricing may survive longer than Tunguz projects.

## Cross-references
- `ins_three-tier-ai-harness` (Tom Tunguz, the three-tier harness approach is option four of the four pricing strategies here)
- `ins_five-layer-local-harness` (Tom Tunguz, the local harness is a concrete implementation of the harness pricing strategy)
