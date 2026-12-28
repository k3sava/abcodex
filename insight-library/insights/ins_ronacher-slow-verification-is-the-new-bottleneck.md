---
id: ins_ronacher-slow-verification-is-the-new-bottleneck
operator: Armin Ronacher
operator_role: Creator of Flask, Jinja2, Click, and Werkzeug; software engineer and writer
co_operators: []
source_url: https://lucumr.pocoo.org/2026/12/27/endings-and-beginnings/
source_type: essay
source_title: "Endings and Beginnings"
source_date: 2026-12-27
captured_date: 2026-12-28
domain: [ai-native, engineering]
lifecycle: [ai-workflow]
maturity: frontier
artifact_class: framework
score: { originality: 3, specificity: 3, evidence: 2, transferability: 4, source: 4 }
tier: B
related: [ins_ronacher-harness-loop-comprehension-cost]
raw_ref: ""
---

# With agents writing the code, slow build and verify loops now limit progress more than the humans do

## Claim
Ronacher argues the bottleneck in software work moved from people to systems. Agents produce code fast, so the wait for compile, test, and deploy feedback sets the pace.

## Mechanism
An agent loop is write, verify, fix. When writing costs seconds, the verify step dominates the cycle. A check that takes minutes, where it used to be tolerable next to human typing time, now sits idle most of the loop. That pushes teams to build faster iteration environments and languages shaped for agents, so the verify step shrinks toward milliseconds.

## Conditions
Holds when: an agent writes most of the change and a machine check (compiler, test suite, cloud deploy) gates each step.
Fails when: the real limit is deciding what to build, or review by a person is the gate, since faster machines do not speed either.

## Evidence
Ronacher says he was wrong earlier in the year about models having peaked, and that systems, not people, now hold work back.

> "What holds us back now are our inefficient systems."

> "But the problem is the same there: it takes us minutes to verify instead of milliseconds where we want to land."

He adds that there is a push toward programming environments that are faster to iterate on. This is one essay, an observation and a forecast, not a measured study.

## Signals
- Agent sessions spend most wall-clock time waiting on builds, tests, or deploys.
- Teams start caching, sharding tests, or moving checks local to cut the wait.
- Agent runs stall at the same slow step again and again.

## Counter-evidence
No timing data is given. Ronacher's own earlier work argues review and comprehension cost can outrun typing speed, which points to a human limit.

## Cross-references
- `ins_ronacher-harness-loop-comprehension-cost`: Comprehension cost is the human-side limit this card sets aside.
