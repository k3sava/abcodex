---
id: ins_indig-citation-churn-mentions-trend-line
operator: Kevin Indig
operator_role: Growth advisor, author of the Growth Memo
co_operators: []
source_url: https://library.growth-memo.com/p/citation-churn
source_type: essay
source_title: "Citation churn"
source_date: 2026-12-17
captured_date: 2026-12-19
domain: [growth-demand, aeo]
lifecycle: [measurement]
maturity: applied
artifact_class: metric-model
score: { originality: 4, specificity: 5, evidence: 4, transferability: 4, source: 4 }
tier: B
related: [ins_indig-citation-share-not-raw-count, ins_aeo-citation-rotation-makes-snapshots-worthless]
raw_ref: ""
---

# Track brand mentions as the AI search trend line and treat citation swings as engine changes

## Claim
Weekly citation counts mostly tell you what the AI engine changed, so report mentions per prompt monthly as the trend line and use citations as the diagnostic.

## Mechanism
After a model or interface update, an engine can swap which pages it cites and how many it cites per answer. Brand mentions in the answer text move on a slower schedule. If you chart citations week to week, you are charting the engine's behavior, and a drop says little about your content. Mentions per prompt, reported monthly by engine, filter out most of that noise.

## Conditions
Holds when: you track a fixed prompt set across several engines and have a record of engine updates.

Fails when: your category is small enough that citation pools are stable, or your tracker changed its parsing mid-period without dating the fix.

## Evidence
Indig draws on a HubSpot AI Search Sensor export of about 210 million prompt runs across ChatGPT, Gemini, and Perplexity from May 1 to September 14, 2026. In that window the three engines changed the number of pages cited per answer by 30% or more week to week 8 times. ChatGPT crossed the 30% line 5 times, about once every 4 weeks. His limit on the data: HubSpot fixed parts of its citation parsing over the summer without dating the fixes, so some of the June drop in brand sites' citation share on ChatGPT may be measurement.

> Still, week to week, a citation count mostly tells you what the engine changed.

## Signals
- Citation counts jump together across unrelated brands in the same week.
- Mentions per prompt stay flat through the same week.
- Your alert at a 30% weekly citation swing lines up with an engine changelog entry.

## Counter-evidence
The export comes from one vendor's tracker, and Indig flags the parsing caveat himself. Aleyda Solis reports a related rotation problem and prescribes weekly, segmented measurement instead of a monthly roll-up.

## Cross-references
- `ins_indig-citation-share-not-raw-count`: Share of citations beats raw counts.
- `ins_aeo-citation-rotation-makes-snapshots-worthless`: Weekly rotation makes snapshots noisy.
