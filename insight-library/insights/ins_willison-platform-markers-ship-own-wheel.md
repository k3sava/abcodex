---
id: ins_willison-platform-markers-ship-own-wheel
operator: Simon Willison
operator_role: Creator of Datasette; independent researcher and blogger
co_operators: []
source_url: https://simonwillison.net/2026/Dec/17/re2-pyodide/
source_type: post
source_title: "re2-pyodide v1.1.20261208"
source_date: 2026-12-17
captured_date: 2026-12-18
domain: [engineering]
lifecycle: [process-cadence]
maturity: applied
artifact_class: playbook
score: { originality: 3, specificity: 4, evidence: 3, transferability: 3, source: 4 }
tier: B
related: []
raw_ref: ""
---

# When an upstream package skips a platform, publish your own build and select it with an environment marker

## Claim
If a dependency has no build for your target platform, you can ship your own wheel under a new name and use platform markers in the dependency list so only that platform installs it.

## Mechanism
Google's re2 is published as wheels for nearly every platform, but the google-re2 package had no Emscripten build for Pyodide. Willison built that variant and published it as re2-pyodide. Pyodide reports its platform as emscripten, so one marker installs google-re2 everywhere else and re2-pyodide there. No platform waits on upstream, and the fork can be dropped once upstream ships its own build.

## Conditions
Holds when: you can build the missing variant and the platform reports a distinct marker value.

Fails when: the fork needs long term maintenance you cannot staff, or upstream licensing forbids redistribution.

## Evidence
The post covers the release and the dependency markers that route installs by sys_platform.

> "I shipped my own wheel to PyPI under the name re2-pyodide to close that gap."

## Signals
- Installs on the unsupported platform succeed with one dependency list.
- Other platforms are unchanged.

## Counter-evidence
A fork adds a package to track. If upstream adds a build under a different shape, the two can diverge.

## Cross-references
- (none in current corpus)
