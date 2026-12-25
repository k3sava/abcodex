---
id: con_ai-mention-direct-lift-vs-direct-channel-noise
title: AI mentions lift direct visits vs. your Direct channel cannot show it
captured_date: 2026-12-25
---

# AI mentions lift direct visits vs. your Direct channel cannot show it

## Position A, the lift is measurable
- Operator: Rand Fishkin (`ins_fishkin-ai-mention-direct-visit-lift`)
- Claim: In SparkToro and Similarweb data, a recommendation by an AI tool is followed within seven days by more direct visits: 7.2% more likely for American Express, 14.2% for Capital One.

## Position B, GA4 Direct cannot isolate it
- Operator: Kevin Indig (`ins_indig-ai-direct-traffic-unverifiable`)
- Claim: Across 4 brands and 632 correlation tests there was no reliable link between AI visibility and Direct growth. Bot traffic swamps the signal, and only 0.003% of Direct sessions carried any identifiable AI trace.

## Conditions distinguishing them
- **Brand size**: Position A covers large consumer brands with predictable domain names. The card says the effect is not established for mid-market B2B or niche brands.
- **Method**: Position A looks at visits in a seven-day window after a mention. Position B correlates a visibility score with a GA4 channel that includes bots.
- **Date**: June 2026 against October 2026.

## Resolution / synthesis
These do not measure the same thing, so neither cancels the other. Do not report your own Direct growth as proof that AI search is working. Use three signals together, as Indig proposes: mentions across AI answers, what customers say when asked how they found you, and conversion or revenue. This narrows the last step of `pat_ai-search-mentions-are-the-scoreboard`, which expects the effect to arrive as direct visits.
