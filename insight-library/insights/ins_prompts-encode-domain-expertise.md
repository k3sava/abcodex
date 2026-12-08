---
id: ins_prompts-encode-domain-expertise
operator: Bill Dettering
operator_role: Co-founder, Hoopsalytics
co_operators: [Mike Murphy]
source_url: https://www.lennysnewsletter.com/p/how-two-basketball-coaches-built
source_type: essay
source_title: "How two basketball coaches built an AI assistant coach with Claude Code"
source_date: 2026-12-07
captured_date: 2026-12-08
domain: [ai-native, founder-operator]
lifecycle: [ai-workflow, process-cadence]
maturity: applied
artifact_class: case-study
score: { originality: 3, specificity: 4, evidence: 4, transferability: 4, source: 3 }
tier: B
related: []
raw_ref: ""
---

# Prompts are where domain expertise becomes a product: an expert's vocabulary in the prompt determines whether AI output is usable in their workflow

## Claim
Domain experts unlock AI value by encoding their tacit knowledge into prompts, so the AI output uses the expert's own decision vocabulary and reasoning rather than generic language.

## Mechanism
Generic AI assistants fail domain experts not because the model lacks capability, but because the output uses generalist language calibrated to no one's actual workflow. When a domain expert writes the prompt, they encode their criteria, terminology, and judgment structure into the instruction. The model then produces output in that framework. The AI becomes usable not because it is smarter, but because its output speaks the language the practitioner actually uses when making decisions. Expertise compression into prompts is the work product; the AI is the execution layer.

Dettering and Murphy applied this by encoding basketball coaching knowledge into prompts that produce scouting reports, lineup recommendations, and shooting evaluations. The scouting reports use the coaches' own terminology because the prompts were written by coaches, not engineers. The result is an output a coaching staff can read and act on without translation.

## Conditions
Holds when: the domain expert can articulate their tacit knowledge explicitly enough to write a prompt; the AI model has sufficient general capability; and the domain has structured decision criteria (who plays, what shots to take, which lineup to run).

Fails when: the expert cannot articulate their criteria because their judgment is fully tacit and embodied rather than propositional; when the domain requires real-time physical feedback; or when the AI is used to produce output in a domain the expert doesn't actually understand, making quality verification impossible.

## Evidence
Dettering and Murphy are basketball coaches who co-founded Hoopsalytics, a basketball video, stats, and AI platform. They built their AI assistant coach using Claude Code against their existing PHP and MySQL product. From the Lenny Rachitsky article on December 7, 2026:

The episode learning objective: "Why prompts are where your expertise becomes a product."

The article describes the coaches encoding coaching know-how into prompts to produce scouting reports, lineup recommendations, and shooting evaluations. It also notes: "Why shooting reports should use the coach's own words."

## Signals
- AI output in your domain that practitioners can read and act on without asking "what does this mean?"
- Faster iteration on decisions when AI output uses your team's exact terminology.
- Practitioners beginning to write their own prompt variations without prompting from an engineer.

## Counter-evidence
Expertise encoding into prompts works for structured, repeatable decisions with stable criteria. Many expert domains involve judgment calls that resist formalization. A coach evaluating game-time situational play (reading momentum, fatigue, opponent adjustments) may find the prompt-encoded model useful for pre-game prep but not for in-game decisions. The same principle that makes prompts valuable (explicit criteria) may exclude the most tacit and high-stakes parts of expert judgment.

## Cross-references
- (none in current corpus)
