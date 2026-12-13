---
id: ins_indig-ai-ctr-mobile-content
operator: Kevin Indig
operator_role: Founder, Growth Memo; former VP SEO at Shopify
co_operators: []
source_url: https://www.growth-memo.com/p/everything-we-ever-wanted-to-know
source_type: research
source_title: "Everything we ever wanted to know about AI Clicks on Google"
source_date: 2026-12-07
captured_date: 2026-12-13
domain: [aeo, seo, growth-demand]
lifecycle: [aeo, measurement-experimentation]
maturity: frontier
artifact_class: metric-model
score: { originality: 4, specificity: 5, evidence: 4, transferability: 4, source: 4 }
tier: B
related: [ins_indig-ai-search-attribution-gap, ins_indig-ai-mode-commercial-shift, ins_indig-algorithm-visibility-rental]
raw_ref: ""
---

# AI CTR on content pages beats regular Search CTR by 48%, while mobile drives two-thirds of AI clicks at 3.8 times the desktop rate

## Claim
Strip navigational and brand pages from the data and AI CTR on content pages exceeds regular Search CTR by 48%. Mobile accounts for two-thirds of AI clicks while generating only one-third of AI impressions, running at 3.8 times the desktop click rate.

## Mechanism
Navigational and brand queries (homepage, login, pricing) pull the aggregate AI CTR downward because users on those queries have high intent without needing to click through for information. Remove them and informational content pages remain, where AI Overviews surface browsing-intent queries and users do click through. Mobile has limited screen real estate and more local and contextual intent, making users more likely to click through when AI surfaces a result. The result: AI CTR comparisons made on total site traffic underweight mobile and inflate navigational drag, making AI search appear worse than it performs on content-only traffic.

> "Google ships the metric that grows and withholds the metric that shrinks."

> "AI clicks are by far not enough to offset the loss in regular clicks."

## Conditions
Holds when: a site carries significant navigational traffic that suppresses its aggregate AI CTR average. The content-page advantage is most pronounced for informational and research-intent content.

Fails when: a site is primarily transactional or brand-navigational, in which case the navigational drag IS the site's AI CTR reality. Sample size caveat: 9-site dataset spanning May 18 to late November 2026. Treat as directional, not benchmarks.

## Evidence
Indig measured 9 sites over six months (May 18 to late November 2026). Key findings:

- Regular clicks fell 16.7%; AI clicks rose 6.8%; total clicks fell 14.6%
- AI impressions +40.4% vs AI clicks +6.8%, so AI CTR fell 23.9% over the period
- On content pages (excluding navigational and brand pages): AI CTR was 48% above regular Search CTR
- Mobile drove approximately two-thirds of AI clicks while generating one-third of AI impressions
- Mobile AI CTR was 3.8 times desktop AI CTR

## Signals
- After segmenting nav and brand pages from content pages, content-page AI CTR should run above your site's regular CTR baseline.
- Mobile should account for a disproportionate share of AI clicks relative to its share of AI impressions.
- If total AI CTR looks low, check the navigational-page mix before concluding AI search is underperforming.

## Counter-evidence
Nine sites is too small to generalize confidently by category or business type. The methodology relies on GSC impression data, which Indig's own prior work notes misses a significant share of AI impressions. AI click data in GSC may undercount AI-referred traffic if session attribution is incomplete for AI-surfaced pages.

## Cross-references
- `ins_indig-ai-search-attribution-gap`: Indig's earlier framing of the structural attribution gap in AI search (September 2026)
- `ins_indig-ai-mode-commercial-shift`: earlier data on how AI Mode reshapes commercial traffic (August 2026)
