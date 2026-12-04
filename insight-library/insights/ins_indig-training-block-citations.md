---
id: ins_indig-training-block-citations
operator: Kevin Indig
operator_role: Founder, Growth Memo; growth advisor and AI search researcher
co_operators: []
source_url: https://www.growth-memo.com/p/the-impact-of-blocking-ai-training
source_type: research
source_title: "The impact of blocking AI training bots"
source_date: 2026-11-30
captured_date: 2026-12-04
domain: [aeo, seo]
lifecycle: [aeo, positioning]
maturity: frontier
artifact_class: metric-model
score: { originality: 4, specificity: 5, evidence: 4, transferability: 4, source: 3 }
tier: B
related: [ins_indig-citation-vs-mention-depth-breadth, ins_indig-ai-search-category-ownership]
raw_ref: ""
---

# Blocking AI training crawlers cuts citation rates by roughly 30% but leaves brand mentions near parity for large sites, because they draw from different sources

## Claim
Sites that block AI training crawlers (GPTBot) are cited about 30% less often in ChatGPT answers, while brand mention rates stay within 7% of unblocked peers for large sites. The gap exists because citations require active retrieval while brand mentions draw from parametric training data already in model weights.

## Mechanism
Citations and brand mentions are produced by different model operations. A citation requires the model to have fetched and indexed the page at query time (retrieval-augmented generation). A brand mention can come from parametric knowledge baked into the model during training, without any live retrieval. Blocking the training crawler affects what gets learned during training, which shifts brand mentions on a months-long lag. It does not directly affect live retrieval, so citation rate drops quickly once the crawler is blocked. The two channels are technically independent.

## Conditions
Holds when: the brand is a large-enough site (top 1 million by traffic) to have established parametric presence through prior training data. Mentions for large brands appear insulated from training blocks in the short term.

Fails when: the site is outside the top 1 million. Smaller sites that block GPTBot saw 27 to 29% fewer brand mentions across ChatGPT, Gemini, and Perplexity, and 41% fewer in ChatGPT specifically. For small sites, citations and mentions move together.

## Evidence
Kevin Indig, "The impact of blocking AI training bots" (Growth Memo, November 30, 2026). Data from AirOps comparing sites that block GPTBot but allow search bots with sites that allow both. Disclosure: Indig is an advisor to AirOps, which supplied the data. Semrush sponsored the issue.

- Sites blocking GPTBot but allowing search bots: 3.9 vs. 5.6 citations per 10,000 ChatGPT answers (roughly 30% reduction).
- Brand mentions across five engines (ChatGPT, Gemini, Perplexity, AI Mode, AI Overviews): 0.93x to 1.04x for most large-site size bands.
- Before/after test across eight weeks: approximately 3% citation decrease with a wide confidence interval (77 to 123).
- E-commerce blockers were named 1.4x to 1.8x more often on every engine, suggesting blocking may correlate with other signals.

> "There is no fixed relationship between citations and mentions on the engine level."

Cited research (Chen and Koudas, referenced by Indig): "Pages are cited only after they are retrieved, whereas brands can be named from memory."

## Signals
- Citation rates in ChatGPT drop within weeks of a training bot block, before model weights update.
- Brand mention rates stay flat for large brands after a training bot block, then may dip as the model retrains over months.
- Monitoring "AI appearances" as a single metric conflates the two channels and masks the divergence.

## Counter-evidence
Eight weeks is too short to observe the full parametric training effect. Blocking GPTBot may show no visible mention impact in the short term precisely because training data lags by months. Indig's own note:

> "Treat a GPTBot block as a bet you can't really grade for months."

The AirOps advisor relationship introduces potential bias in both the data collection and the framing. The e-commerce finding (blockers named more often) suggests selection effects: who chooses to block may differ systematically from who does not. Sample sizes are not disclosed.

## Cross-references
- `ins_indig-citation-vs-mention-depth-breadth`: Indig's August 3, 2026 finding that citations and brand mentions respond to different optimization inputs (depth drives mentions; breadth tolerates citations). This November 30 card adds the training-block mechanism: the two channels are independent not just in terms of optimization strategy, but technically.
- `ins_indig-ai-search-category-ownership`: Indig's July 2026 finding that category leaders are defined by mention dominance rather than citation frequency. This card adds the mechanism by which a training block can erode one without immediately affecting the other.
