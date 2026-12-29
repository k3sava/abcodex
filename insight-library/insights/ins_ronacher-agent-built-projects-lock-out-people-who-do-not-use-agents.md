---
id: ins_ronacher-agent-built-projects-lock-out-people-who-do-not-use-agents
operator: Armin Ronacher
operator_role: Creator of Flask, writes on agentic coding
co_operators: []
source_url: https://lucumr.pocoo.org/2026/12/27/endings-and-beginnings/
source_type: essay
source_title: "Endings and Beginnings"
source_date: 2026-12-27
captured_date: 2026-12-29
domain: [ai-native, engineering]
lifecycle: [ai-workflow]
maturity: frontier
artifact_class: case-study
score: { originality: 4, specificity: 3, evidence: 3, transferability: 3, source: 5 }
tier: B
related: [ins_ronacher-slow-verification-is-the-new-bottleneck, ins_ronacher-effort-no-longer-signals-quality]
raw_ref: ""
---

# Projects built entirely by agents can become unreadable to anyone who does not use agents

## Claim
When a project is written and maintained by agents, the human-facing parts rot. Documentation turns terse, build scripts go stale, and newcomers without agents cannot get in.

## Mechanism
Agents do not need readable docs, working makefiles, or human-friendly compiler output, so nobody keeps them up. Documentation gets tuned to be efficient for agents instead of people. Over time the only working path into the code runs through an agent. People who opted out of the tools lose access, and in some cases the original authors cannot contribute without an agent either.

## Conditions
Holds when: the project is built and maintained mainly by agents and has no human-facing maintenance habit.

Fails when: the team treats build scripts and human docs as required artifacts and checks them on a schedule.

## Evidence
Ronacher describes new agent-oriented languages whose compiler output is minimal and largely unreadable to humans, and projects whose own developers need an agent to contribute to their codebases.

> There are now projects that are entirely made
> with agents and are impenetrable to people who do not use those tools. In some
> cases the developers that created those projects don’t even know how to
> contribute to their own code bases without the help of agents, as script
> runners, makefiles and build setups are no longer maintained or might not even
> exist.

## Signals
- Contributors ask how to build the project and the answer is "ask the agent."
- The Makefile or build script has not run on a clean machine in months.
- Docs read like prompts rather than guides.

## Counter-evidence
Ronacher himself calls this the hardest part of the transition and says the shift was not made to exclude anyone. Many of his former colleagues disagree with his direction, and he notes they see him as having lost the plot.

## Cross-references
- ins_ronacher-slow-verification-is-the-new-bottleneck
- ins_ronacher-effort-no-longer-signals-quality
