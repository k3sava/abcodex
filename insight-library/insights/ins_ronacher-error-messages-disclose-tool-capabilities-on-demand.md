---
id: ins_ronacher-error-messages-disclose-tool-capabilities-on-demand
operator: Armin Ronacher
operator_role: Creator of Flask; independent developer writing on agentic coding
co_operators: []
source_url: https://lucumr.pocoo.org/2027/1/1/agents-dont-hallucinate/
source_type: essay
source_title: "Agents Don't Hallucinate"
source_date: 2027-01-01
captured_date: 2027-01-02
domain: [ai-native, engineering]
lifecycle: [ai-workflow]
maturity: applied
artifact_class: excerpt
score: { originality: 4, specificity: 3, evidence: 3, transferability: 5, source: 5 }
tier: B
related: [ins_ronacher-agent-loops-turn-hallucination-into-wasted-tokens]
raw_ref: ""
---

# Write tools with precise error messages and describe less upfront, so the agent learns capabilities only when it needs them

## Claim
Errors from bad tool calls can teach an agent what a tool can do. That lets you keep tool descriptions short and skip explaining every scenario.

## Mechanism
Every token spent describing a capability is paid on every run, including runs that never use it. A precise error costs tokens only when the agent actually hits the edge. The agent reads the error, narrows its next attempt, and discloses the capability in context, exactly when it matters.

## Conditions
Holds when: errors name what was wrong and what is allowed, and a failed call is cheap and safe to retry.
Fails when: a failed call has side effects, or errors are vague. Then the agent burns retries without learning anything.

## Evidence
In Ronacher's compiler experiment the model rejected its own guesses by reading compiler errors, and grouped errors by token position to find the one valid form for callback bindings. He draws the tool-design conclusion directly.

> "Errors from bad tool calls are a great way to put progressive disclosure of capabilities into agents without having to waste tokens upfront describing every possible scenario, even if those might not matter at all for some tasks."

## Signals
- Tool descriptions shrink while success rates hold.
- Agent traces show a failed call followed by a corrected one, not a hallucinated workaround.

## Counter-evidence
Ronacher frames this as a situation where it can be better to be less descriptive, not a universal rule. Tasks where the first attempt must be right, such as destructive operations, need upfront guidance.

## Cross-references
- `ins_ronacher-agent-loops-turn-hallucination-into-wasted-tokens`: the loop behavior that makes this approach work.
