---
id: ins_willison-permission-checks-used-flag
operator: Simon Willison
operator_role: Creator of Datasette; independent researcher and blogger
co_operators: []
source_url: https://simonwillison.net/2026/Dec/16/datasette/
source_type: post
source_title: "datasette 1.0a49"
source_date: 2026-12-16
captured_date: 2026-12-18
domain: [engineering, ai-native]
lifecycle: [process-cadence]
maturity: applied
artifact_class: workflow
score: { originality: 3, specificity: 4, evidence: 3, transferability: 3, source: 4 }
tier: B
related: []
raw_ref: ""
---

# A permission log is only useful if it marks which checks actually gated an action

## Claim
Logging every authorization check buries the signal, so Datasette marks a check as used only when it gated a real action such as updating or deleting a row.

## Mechanism
Interfaces ask permission questions constantly just to decide what to draw, such as whether to show an edit button. Those checks fire on every page view and flood a log. The checks that matter for debugging a policy are the ones that allowed or blocked a change. Tagging the second kind at the moment it gates the action lets a rolling window of recent checks stay readable, and lets plugins react to only the checks that counted.

## Conditions
Holds when: the system has many display-time checks and a small number of action-time checks, and someone must debug why an action was allowed or denied.

Fails when: display-time checks are themselves sensitive, for example when leaking that a button exists is a disclosure.

## Evidence
Willison's release notes for datasette 1.0a49 describe the change. Users with the permissions-debug permission can inspect the log, and plugins get a new hook, request_permission_checks, to act on the used checks from a request.

> "Datasette tracks the 200 most recent permission checks that were performed"

## Signals
- The debug view shows few entries per request, mostly writes.
- Policy bugs are traced to a single flagged check, not scanned out of hundreds.

## Counter-evidence
This is a release note, not a study. A rolling window of 200 can still push out the one check you need on a busy instance.

## Cross-references
- (none in current corpus)
