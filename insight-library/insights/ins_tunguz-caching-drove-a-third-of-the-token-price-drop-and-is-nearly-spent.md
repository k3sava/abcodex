---
id: ins_tunguz-caching-drove-a-third-of-the-token-price-drop-and-is-nearly-spent
operator: Tom Tunguz
operator_role: Founder, Theory Ventures
co_operators: []
source_url: https://tomtunguz.com/state-of-ai-2026-office-hours-recap/
source_type: essay
source_title: "What Comes After Quadrillion?"
source_date: 2026-12-22
captured_date: 2026-12-29
domain: [ai-native, growth-demand]
lifecycle: [measurement, strategy]
maturity: frontier
artifact_class: metric-model
score: { originality: 4, specificity: 5, evidence: 4, transferability: 3, source: 4 }
tier: B
related: [ins_tunguz-agents-run-dozens-of-turns-so-tokens-outgrow-spend]
raw_ref: ""
---

# Prompt caching drove a third of the 2026 token price drop, and agent traffic has nearly used it up

## Claim
In OpenRouter's 2026 data, the blended price per million tokens fell from $0.88 to $0.17. Caching accounts for about a third of that decline, and agent traffic already reads over 90% of its input from cache.

## Mechanism
Cached input costs about 20x less than standard input. Agents send long chains of turns, and each turn re-reads the same growing context, so most of their input is cheap cache reads. Humans type one question at a time and rarely build that reuse. Once agent keys sit above 90% cache hits, there is little left to gain from caching. The next price cuts have to come from somewhere else, such as routing work to smaller, specialized models.

## Conditions
Holds when: your workload is long multi-turn agent sessions that reuse context.

Fails when: your traffic is one-shot prompts with little shared context, where cache hit rates stay low and this lever is still open.

## Evidence
Tunguz recaps an office hours session on OpenRouter's State of AI 2026 report. He reports the blended price fell from $0.88 to $0.17 per million tokens between January and November, with caching worth 33%, a shift to open-weight models 28%, and an input-heavy mix 16%. Agentic API keys read 93% of input tokens from cache, against 28% for human keys.

## Signals
- Your cache hit rate on agent runs sits above 90%.
- Your per-token price stops falling quarter over quarter even though volume grows.

## Counter-evidence
The breakdown comes from one provider's traffic mix and may not match a single company's bill. Tunguz also reports that the session expects further cost declines from other sources, so a flat caching curve does not mean flat prices.

## Cross-references
- ins_tunguz-agents-run-dozens-of-turns-so-tokens-outgrow-spend
