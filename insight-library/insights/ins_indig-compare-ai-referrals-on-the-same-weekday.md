---
id: ins_indig-compare-ai-referrals-on-the-same-weekday
operator: Kevin Indig
operator_role: Growth advisor, author of the Growth Memo
co_operators: []
source_url: https://www.growth-memo.com/p/citation-churn
source_type: essay
source_title: "Citation churn"
source_date: 2026-12-21
captured_date: 2026-12-24
domain: [aeo, growth-demand]
lifecycle: [measurement]
maturity: applied
artifact_class: metric-model
score: { originality: 4, specificity: 5, evidence: 4, transferability: 4, source: 4 }
tier: B
related: [ins_indig-citation-churn-mentions-trend-line]
raw_ref: ""
---

# Compare AI referral traffic on the same weekday, because clicks follow the work week

## Claim
AI referral visits follow people's schedules while citation counts follow the engine, so week-over-week comparisons must match weekdays or a weekend dip will look like lost visibility.

## Mechanism
Referral clicks come from people at work, and the sites in this data skew B2B. Weekend visits drop sharply even when the engine cites more pages. Citations are set by the engine, so the two measures move on different clocks. Comparing a Friday to a Sunday shows a drop your content did not cause.

## Conditions
Holds when: the audience is mostly professionals using AI during working hours.
Fails when: the audience is consumers whose usage peaks on weekends.

## Evidence
In the HubSpot AI Search Sensor export, Mondays to Thursdays ran 12% to 21% above an average day and Saturdays 35% to 38% below. AI-referred visits on weekends fell 56% on ChatGPT, 59% on Gemini and 58% on Perplexity against weekday levels. ChatGPT cited 14% more pages per answer on weekends while its referrals fell 44%. Indig:

> "Clicks follow people’s schedules; citation counts follow the engine."

His rule: compare Monday to Monday.

## Signals
- Weekly reports show a recurring Saturday and Sunday trough in AI referrals.
- Citations per answer stay flat or rise on days when referrals fall.
- Same-weekday comparisons remove most of the apparent weekly swing.

## Counter-evidence
Indig notes the tracked sites likely skew B2B, which deepens the weekend dip, and advises checking your own split. The export does not connect a citation to a visit.

## Cross-references
- `ins_indig-citation-churn-mentions-trend-line`: the same essay's mentions-first reporting rule.
