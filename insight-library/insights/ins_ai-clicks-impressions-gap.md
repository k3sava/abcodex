---
id: ins_ai-clicks-impressions-gap
operator: Kevin Indig
operator_role: Founder of Growth Memo; growth advisor and SEO researcher; former VP SEO at Shopify
co_operators: []
source_url: https://www.growth-memo.com/p/everything-we-ever-wanted-to-know
source_type: essay
source_title: "Everything we ever wanted to know about AI Clicks on Google"
source_date: 2026-12-07
captured_date: 2026-12-09
domain: [aeo-llm-search, seo]
lifecycle: [attribution-measurement]
maturity: frontier
artifact_class: metric-model
score: { originality: 3, specificity: 5, evidence: 4, transferability: 4, source: 5 }
tier: B
related: [ins_indig-ai-search-attribution-gap, ins_ai-search-attribution-triangulation]
raw_ref: ""
---

# Google AI features expand impressions faster than clicks, leaving net publisher traffic lower

## Claim
AI impressions in Google grow much faster than AI clicks, so publishers face lower total click volume even as AI features become more prevalent in search results.

## Mechanism
When Google expands AI Overviews or AI Mode into new query types, the new coverage concentrates in lower-intent searches where users have less reason to click any link. AI click-through rate therefore falls as coverage grows. Regular clicks also fall in proportion to AI exposure, because the AI feature occupies space where a standard result used to appear. The two effects compound: regular clicks fall and AI clicks grow, but do not grow fast enough to close the gap. France provides a clean natural experiment: Google launched AI Mode there on July 22, 2026, and on two of three French sites, clicks trailed matched comparison markets after the launch.

## Conditions
Holds when: the publisher's query mix contains a significant share of informational searches where AI features appear.

Fails when: the publisher owns navigational or brand-driven traffic, or commands a category position where AI features consistently cite them. One site in Indig's 9-site sample grew Web clicks 43.5% while AI impressions rose 67.9%, showing the effect is not universal.

## Evidence
Indig analysed 9 Google Search Console properties across 8 businesses, comparing data from May 18 to November 29, 2026. Across the sample:

- Estimated regular clicks fell 16.7%.
- AI clicks rose 6.8%.
- Total clicks fell 14.6%.
- AI's share of Web clicks rose from 8.9% to 11.1%.
- AI's share of Web impressions rose from 13% to 23%.

> "AI clicks are by far not enough to offset the loss in regular clicks."

The France natural experiment showed French clicks trailing comparison markets on two of three sites after AI Mode launched. Indig frames this as a test of direction, not magnitude, because national volumes differ. Mobile users click AI links at higher rates than desktop, which Indig attributes to users wanting more context on smaller screens.

## Signals
- Google Search Console shows AI impression share rising while AI click share stays flat or falls.
- Overall site Web clicks declining despite stable or improved average position.
- AI CTR on non-navigational pages rising above regular CTR once brand pages are excluded from the comparison.

## Counter-evidence
One finance site in Indig's sample grew Web clicks 43.5% while AI impressions rose 67.9%, showing that strong SEO plus AI visibility can offset declines. Indig states that "A 9-site sample describes these sites and cannot produce an industry-wide average." The exposure-to-click-loss correlation is weak and unstable across the sample. The article explicitly recommends treating findings as a hypothesis to test on each site's own data.

## Cross-references
- `ins_indig-ai-search-attribution-gap`: the upstream attribution problem when users jump from AI to direct traffic
- `ins_ai-search-attribution-triangulation`: how to measure visibility when clicks no longer track exposure
