---
id: ins_mollick-hidden-complications-cut-ready-work-to-11-percent
operator: Ethan Mollick
operator_role: Professor, Wharton School; author of One Useful Thing
co_operators: []
source_url: https://www.oneusefulthing.org/p/machines-i-built-in-my-sleep
source_type: essay
source_title: "Machines I Built in My Sleep"
source_date: 2026-12-21
captured_date: 2026-12-22
domain: [ai-native, leadership-org]
lifecycle: [ai-workflow]
maturity: frontier
artifact_class: metric-model
score: { originality: 3, specificity: 4, evidence: 4, transferability: 4, source: 4 }
tier: B
related: [ins_mollick-agent-era-favors-experts]
raw_ref: ""
---

# Complications hidden in the files cut AI work that is ready to use from 52% to 11%

## Claim
Ethan Mollick reports that on a study of 5,327 tasks across 806 occupations, 52% of Opus 5.6's output on ordinary requests was ready to use, but only 11% was ready when the task had complications hidden in the files.

## Mechanism
Ordinary requests spell out what is needed, so the model can finish them alone. Real work often carries problems nobody states. A model that does not notice them returns something that looks complete and is not. The gap between 52% and 11% is the cost of what the request left unsaid, and a human who knows the domain is the one who spots it.

## Conditions
Holds when: the task has traps in the source material that a normal prompt does not mention.

Fails when: the task is fully specified up front, where the ordinary-request figure is the better guide.

## Evidence
Mollick describes the study as 5,327 tasks across 806 occupations, run on Opus 5.6.

> On the hardest version of each task, with complications hidden in the files, only 11% was ready to use.

On the human role he writes:

> Right now, I play a big role in guiding the work, and especially in spotting where the AI's work needs additional help.

## Signals
- AI output reads finished but fails when a domain expert checks the source files.
- Review time goes to finding what the model missed, not fixing what it wrote.
- Easy tasks pass at high rates while messy real-file tasks do not.

## Counter-evidence
The 11% figure is for the hardest version only. Mollick also notes capability keeps climbing with each release, so the number is a snapshot of one model. The study is summarized in his newsletter, and I did not check the underlying paper.

## Cross-references
- `ins_mollick-agent-era-favors-experts`: Same author on why expertise still pays when agents do the work.
