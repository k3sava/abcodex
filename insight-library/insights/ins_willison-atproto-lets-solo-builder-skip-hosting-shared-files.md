---
id: ins_willison-atproto-lets-solo-builder-skip-hosting-shared-files
operator: Simon Willison
operator_role: Co-creator of Django; creator of Datasette; prolific open-source developer
co_operators: []
source_url: https://simonwillison.net/2026/Dec/24/dbshare-town/
source_type: post
source_title: "Sharing SQLite databases with others on dbshare.town (Datasette Advent Day 24)"
source_date: 2026-12-24
captured_date: 2026-12-25
domain: [ai-native, founder-operator]
lifecycle: [strategy-bets]
maturity: applied
artifact_class: case-study
score: { originality: 3, specificity: 3, evidence: 3, transferability: 3, source: 5 }
tier: B
related: []
raw_ref: ""
---

# Building a sharing service on an open protocol means the builder never hosts the files

## Claim
Willison points out that dbshare.town, a SQLite sharing service by Alex Garcia, publishes databases through the AT Protocol behind Bluesky, so Garcia does not host any of the shared files himself.

## Mechanism
The files live in each user's own storage on the protocol, and the service only indexes and presents them. That removes storage and bandwidth from the builder's cost, which is usually what makes a free sharing tool expensive to run alone.

## Conditions
Holds when: users already have an account on the protocol and the product is mostly publish, discover, and open.

Fails when: the product needs private files, strict deletion guarantees, or control over uptime that a third-party protocol cannot give.

## Evidence
Willison's post says the service supports publishing SQLite databases using the AT Protocol and that this means Garcia does not have to host the shared files. The post also covers the Datasette Lite integration. No usage or cost figures are given.

## Signals
- Running costs stay flat as users publish more files.
- Users can move or delete their files without asking the service.

## Counter-evidence
Dependence on a protocol and its operators is a different risk, not no risk. No data is given on how the service performs under load.

## Cross-references
- (none in current corpus)
