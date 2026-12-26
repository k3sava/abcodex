---
id: ins_husain-report-evals-as-a-story-not-a-dashboard
operator: Hamel Husain
operator_role: AI consultant and researcher
co_operators: []
source_url: https://www.linkedin.com/posts/hamelhusain_dont-give-stakeholders-a-dashboard-when-activity-7540823501830569984-E1TT
source_type: post
source_title: "Don't give stakeholders a dashboard when reporting evals"
source_date: 2026-12-21
captured_date: 2026-12-26
domain: [engineering, ai-native]
lifecycle: [ai-workflow, process-cadence]
maturity: applied
artifact_class: playbook
score: { originality: 3, specificity: 4, evidence: 2, transferability: 5, source: 4 }
tier: B
related: [ins_husain-generic-helpfulness-score-hides-real-failures]
raw_ref: ""
---

# Report evals to stakeholders as a story about one fixed failure, not as a dashboard

## Claim
Stakeholders get more from an eval report that tells what went wrong, how it was fixed, and a chart of that one error rate falling than from a dashboard of every metric.

## Mechanism
A dashboard hands the reader the job of deciding what matters. Most stakeholders do not have the context to do that, so they skim or misread. A narrative does the sorting for them. It names one failure, shows the change, and uses a chart built only for that story. The reader sees cause and effect, and trusts the work more.

## Conditions
Holds when: the audience is not reading traces daily and needs to know what changed this week or month.

Fails when: the reader is the engineer who needs to monitor many metrics at once. Husain says dashboards are still useful for monitoring evals yourself.

## Evidence
Husain's example: an AI assistant was mishandling requests like "let's schedule a tour two weeks from now." The report explains what went wrong, how it was fixed, and shows the error rate for that specific problem going down.

> Instead, think like a data journalist. Tell the story of what you're finding in the data and what's different this week or this month.

## Signals
- Each report has one finding, one fix and one chart.
- Stakeholders ask about next steps rather than what a number means.
- The charts in a report differ from week to week because the story differs.

## Counter-evidence
Some stakeholders want raw access and distrust a curated story. A narrative can also hide metrics that got worse. The claim is a practitioner's recommendation, with no comparison against dashboard reporting.

## Cross-references
- `ins_husain-generic-helpfulness-score-hides-real-failures`: Failure-specific evals give the report something to narrate.
