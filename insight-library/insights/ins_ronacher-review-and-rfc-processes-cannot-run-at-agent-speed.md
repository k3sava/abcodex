---
id: ins_ronacher-review-and-rfc-processes-cannot-run-at-agent-speed
operator: Armin Ronacher
operator_role: Creator of Flask, Jinja2, Click, and Werkzeug; software engineer and writer
co_operators: []
source_url: https://lucumr.pocoo.org/2026/12/27/endings-and-beginnings/
source_type: essay
source_title: "Endings and Beginnings"
source_date: 2026-12-27
captured_date: 2027-01-01
domain: [ai-native, engineering]
lifecycle: [ai-workflow, process-cadence]
maturity: frontier
artifact_class: case-study
score: { originality: 4, specificity: 3, evidence: 3, transferability: 4, source: 4 }
tier: B
related: [ins_ronacher-slow-verification-is-the-new-bottleneck, ins_ronacher-agent-built-projects-lock-out-people-who-do-not-use-agents]
raw_ref: ""
---

# Projects run on human review and consensus cannot take agent-speed contributions without changing how they work

## Claim
A project whose quality rests on human code review and consensus will hit a wall when agents can produce fixes faster than people can review them.

## Mechanism
Review, RFCs and a felt sense of responsibility for maintained code all scale with human attention, and attention does not speed up. Agents remove the cost of writing the change, so the queue backs up at the human step. A project built the other way, with the agent running the loop and checks doing the gating, moves at machine speed. The two cannot share one process for long.

## Conditions
Holds when: the project gates changes on people reading them, and agents can already produce the changes.
Fails when: the project decides to accept a different gate, such as automated verification in place of line-by-line review.

## Evidence
Ronacher uses Rust as the example. He says most long-standing complaints about compiler performance could be fixed quickly with agents, and that he knows this because people do it. He contrasts it with Blood, a language of 1.5 million lines written in two months. He does not call Rust's position wrong.

> But the Rust project cannot and does not want to be run the way Blood is run. It is built on extensive code review, consensus building through the RFC process and the people working on the language feel a level of responsibility for the code they maintain that would be hard to do with agents at speed.

## Signals
- Agent-authored pull requests pile up unreviewed while maintainers stay the same size.
- Contributors start forking or cloning the project to get the speed the process will not allow.
- Maintainers begin debating which changes may skip line-by-line review.

## Counter-evidence
Ronacher frames this as a prediction about a specific project, not a measured outcome. Review-heavy projects may choose to stay slow on purpose and accept the tradeoff, as he says is understandable.

## Cross-references
- `ins_ronacher-slow-verification-is-the-new-bottleneck`: the same essay on verification time as the limit.
- `ins_ronacher-agent-built-projects-lock-out-people-who-do-not-use-agents`: the other side, projects that only agents can work on.
