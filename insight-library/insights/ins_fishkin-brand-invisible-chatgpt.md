---
id: ins_fishkin-brand-invisible-chatgpt
operator: Rand Fishkin
operator_role: Co-founder and CEO, SparkToro; founder of Moz
co_operators: []
source_url: https://sparktoro.com/blog/we-analyzed-11800-chatgpt-prompts-from-12000-users-to-answer-how-do-americans-use-ai-tools-in-2026/
source_type: research
source_title: "We Analyzed 118,000 ChatGPT Prompts from 12,000+ Users to Answer: How Do Americans Use AI Tools in 2026?"
source_date: 2026-11-17
captured_date: 2026-12-06
domain: [aeo, pmm]
lifecycle: [attribution, messaging-narrative]
maturity: applied
artifact_class: metric-model
score: { originality: 3, specificity: 5, evidence: 4, transferability: 4, source: 4 }
tier: B
related: [ins_fishkin-chatgpt-16x-intent-gap, ins_fishkin-aeo-focus-google-ai-mode, ins_fishkin-website-as-ai-source-accuracy]
raw_ref: ""
---

# 87.9% of ChatGPT responses name no brand, so brand absence in AI answers is the default state

## Claim
Brands appear in only 12.1% of all ChatGPT conversations in the SparkToro 2026 panel. When they do appear, the model recommends them slightly more often than users explicitly request them, suggesting LLMs offer brand names opportunistically, not as a primary discovery function.

## Mechanism
Most ChatGPT conversations have no commercial context. Creative tasks, roleplay, school help, and life-admin prompts do not call for a brand recommendation, so the model produces none. When users do ask a commercial question, the model names brands it has absorbed at high frequency during training, with a modest bias toward brands that appear repeatedly across the web. The 12.1% figure is a ceiling, not a floor: it includes all brand appearances, whether the user asked or not.

## Conditions
Holds when: tracking brand visibility across the full range of ChatGPT conversations. Most useful as a calibration tool to prevent over-investment in ChatGPT-specific visibility tactics.

Fails when: a brand's target audience has a workflow pattern that happens to involve frequent ChatGPT use for related tasks (e.g., developer tools, writing aids, research tools). In those niches, brand exposure inside ChatGPT may be systematically higher than the aggregate 12.1% figure.

## Evidence
Same Verso panel (118,163 prompts, 12,321 US users, Jan-Oct 2026). Claude labeled each conversation for brand presence. A second labeler re-coded a random sample blind; brand-tag agreement was 97 to 99%.

> "Responses recommended brands somewhat more often than users explicitly requested them"

## Signals
- Internal brand-mention tracking in ChatGPT comes in well below what the team expected from the platform's user-count headlines.
- Teams that audit ChatGPT citations find their brand absent even in category queries where Google ranks them well.

## Counter-evidence
The panel excludes API-based ChatGPT usage, which may include more brand-research behavior. Consumer panels also miss power users whose daily workflows involve product research. The 12.1% figure covers all brand appearances; it may understate brand exposure in the specific topics where a given brand competes.

## Cross-references
- ins_fishkin-chatgpt-16x-intent-gap
- ins_fishkin-aeo-focus-google-ai-mode
- ins_fishkin-website-as-ai-source-accuracy
