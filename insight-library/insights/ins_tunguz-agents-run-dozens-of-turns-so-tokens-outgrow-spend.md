---
id: ins_tunguz-agents-run-dozens-of-turns-so-tokens-outgrow-spend
operator: Tom Tunguz
operator_role: Founder, Theory Ventures
co_operators: []
source_url: https://tomtunguz.com/state-of-ai-2026-office-hours-recap/
source_type: essay
source_title: "What Comes After Quadrillion?"
source_date: 2026-12-22
captured_date: 2026-12-27
domain: [ai-native, growth-demand]
lifecycle: [measurement, strategy]
maturity: frontier
artifact_class: metric-model
score: { originality: 3, specificity: 4, evidence: 3, transferability: 3, source: 4 }
tier: B
related: []
raw_ref: ""
---

# Agents drove token volume up 25x while spend grew only 9x

## Claim
In OpenRouter's 2026 data, token volume rose 25x and dollar spend rose 9x. Agents account for roughly 80% of recent traffic, and that shift explains the gap.

## Mechanism
A person types one question at a time. An agent runs many turns in a row on its own, and each turn consumes tokens. Usage per task jumps, so token counts climb faster than the price paid per token, which is why spend lags volume. Planning around human-scale request patterns understates load.

## Conditions
Holds when: the traffic mix is moving toward long-running agent sessions.

Fails when: your own product still serves single-turn human queries, where the OpenRouter mix does not apply.

## Evidence
Tunguz recaps OpenRouter's State of AI 2026 office hours. OpenRouter analyzed 3.1 quadrillion tokens over the past 12 months and now processes 251 trillion tokens a week. He writes that agents account for roughly 80% of recent traffic.

> Once machines could run for hours or days on their own, AI usage broke every familiar scale.

## Signals
- Tokens per user session rise while requests per user stay flat
- Spend per token falls as volume grows

## Counter-evidence
The data is OpenRouter's own traffic, a routing platform with its own customer mix. Tunguz attributes the 25x versus 9x gap to the agent shift, and it is his reading of that data.

## Cross-references
- (none in current corpus)
