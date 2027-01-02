---
id: ins_ronacher-agent-loops-turn-hallucination-into-wasted-tokens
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
artifact_class: case-study
score: { originality: 4, specificity: 4, evidence: 4, transferability: 4, source: 5 }
tier: B
related: []
raw_ref: ""
---

# In an agent loop, a made-up answer costs tokens but does not block the solution, as long as something pushes back

## Claim
A model that can run tools and see errors can guess wrong and still converge. Hallucination becomes wasted tokens, not a failed task, so "LLMs can't do that" is a poor default belief.

## Mechanism
The model starts from what it already knows about languages and makes guesses. Each rejected guess narrows the search, and each accepted one adds information it had never seen. Compilers, validators and formal checkers push back hard enough that even weak models recover within a few iterations. What survives is whatever nothing tested.

## Conditions
Holds when: the agent has a tool that returns clear errors, such as an interpreter, a validator for a strict file format or a formal verifier, and it can run many small experiments.
Fails when: nothing checks the output. Ronacher's example is the claim that the toy language's unit type has no literal. It stayed in the documentation until one program tested it.

## Evidence
Ronacher built a toy language with a native compiler, then handed only the binary to a model. Claude Opus 5.6 ran the help flag, dumped strings and symbols, guessed syntax, and wrote scripts that ran batches of tiny programs. After about five minutes it could write example programs and preliminary documentation. A second session wrote programs from that documentation and corrected it. He says DeepSeek V4.1 Flash also succeeded with a different trajectory in about the same time. A compiler that hid the standard library source also worked, just slower.

> "In a loop, hallucinations are better thought of as potentially wasted tokens while solving a problem, and not an issue that prevents a solution from being found."

## Signals
- Your agent tries several wrong forms, reads the errors, and lands on the right one without help.
- Tasks that failed a year ago now pass when re-run with a test or compile step.

## Counter-evidence
Ronacher says there are still plenty of things models fail at. His advice is to find out by trying, not by assuming. The example is one toy language run by one person, with reproducible sessions he links.

## Cross-references
- `ins_ronacher-error-messages-disclose-tool-capabilities-on-demand`: the tool-design lesson from the same experiment.
