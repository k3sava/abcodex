---
id: ins_willison-agents-learn-yaml-from-help-text
operator: Simon Willison
operator_role: Creator of Datasette; independent researcher and blogger
co_operators: []
source_url: https://simonwillison.net/2026/Dec/13/shot-scraper-video/
source_type: post
source_title: "shot-scraper video, to help agents make videos of their work (Datasette Advent Day 13)"
source_date: 2026-12-13
captured_date: 2026-12-18
domain: [engineering, ai-native]
lifecycle: [ai-workflow]
maturity: applied
artifact_class: workflow
score: { originality: 3, specificity: 3, evidence: 2, transferability: 4, source: 4 }
tier: B
related: []
raw_ref: ""
---

# A command that documents itself in its help text lets an agent drive it with no extra setup

## Claim
When a tool takes a small declarative file and explains the format in its own help output, a coding agent can read the help, write the file, and record proof of its work without separate documentation.

## Mechanism
Agents run commands and read the output. If the full syntax lives in the help text, the instructions travel with the tool and cannot drift out of date. A declarative YAML list of steps is easy for a model to produce and easy for a human to review. The recorded video then gives a person a quick check of what the agent did.

## Conditions
Holds when: the action sequence fits a short declarative format and the help text is complete.

Fails when: the page needs logic that a flat list of steps cannot express, or the help text is thin.

## Evidence
Willison describes shot-scraper video as taking a YAML file that lists actions to run against a website while recording a video, aimed at helping agents show their work.

> "uses a YAML format to describe a sequence of actions to be taken against a website while recording a video"

## Signals
- The agent produces a working file on its first read of the help output.
- Reviewers watch the clip instead of rereading the diff.

## Counter-evidence
The post is a feature announcement. Willison does not report success rates for agents writing these files.

## Cross-references
- (none in current corpus)
