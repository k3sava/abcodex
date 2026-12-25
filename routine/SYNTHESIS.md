# Weekly synthesis pass (routine prompt, part two)

The daily scan adds cards. This pass turns cards into patterns, contradictions and
current playbooks. Without it the library only grows at the bottom: on 2026-12-25,
1,054 of 1,481 cards were used by no pattern or playbook, and no playbook had been
updated with new cards since 2026-05-30.

`routine/PROMPT.md` step 4b sends you here when `insight-library/synthesis/LAST-RUN.md`
is seven or more days old. Do the daily scan first, then this, in the same run and the
same commit.

## What you do, in order

1. **Get the worklist.** Run `node scripts/synthesis-queue.mjs` and read all three
   lists. Run it with `--json` to get the card ids behind any row. Read
   `insight-library/synthesis/LAST-RUN.md` to see what the last pass covered, and pick
   a different topic unless new cards arrived on the same one.

2. **Pick one topic for this week.** Choose the row with the most unused cards from
   three or more operators where the newest card is recent. One topic done properly
   beats five touched. Take the 15 to 40 unused cards on that topic and read each
   card's Claim, Mechanism, Conditions and Evidence in full.

3. **Write or update patterns.** A pattern needs three or more distinct operators who
   reached the same finding independently.
   - If an existing pattern already states the finding, update it: add the new
     operators and cards to `uses_cards`, the Operators list and Sources, raise
     `convergence_count`, set `last_updated`, and revise Variation or Implication
     only where the new cards change them.
   - If no pattern states it, write a new one at
     `insight-library/synthesis/patterns/<slug>.md`, in the shape of
     `ai-search-mentions-are-the-scoreboard.md`.
   - Write at most three patterns in one pass. Name fewer when fewer are real.

4. **Record contradictions.** Where new cards disagree with an existing pattern, a
   playbook step, or each other, write
   `insight-library/synthesis/contradictions/<a>-vs-<b>.md` in the shape of
   `off-site-weight-vs-owned-product-pages.md`: both positions with their cards, the
   conditions that tell them apart (date, engine, segment, stage), and a resolution a
   reader can act on. A newer card that overturns an older one is a contradiction
   with a date condition. Never delete the older card.

5. **Update one or two playbooks.** Take the playbooks in the worklist whose domain
   matches this week's topic. Follow `scripts/playbook-rebuild-spec.md` for structure,
   voice and the quote rules. Edit in place:
   - Put each new finding inside the step it changes. Rewrite a step when new
     evidence overturns its instruction, and say what changed and since when.
   - Add the cards, patterns and contradictions you used to the front matter
     (`uses_cards`, `uses_patterns`, `uses_contradictions`) and set
     `updated_date` to today.
   - Add a step only when the new evidence describes work no existing step covers.
   - Leave a playbook alone when the new cards change nothing in it.
   - Write a new playbook only when a pattern has no playbook that could carry it
     and at least five operators supply sequenced, usable steps.

6. **Write the marker and the log.**
   - Overwrite `insight-library/synthesis/LAST-RUN.md` with: the date, the topic, the
     patterns added and updated, contradictions added, playbooks updated, how many
     cards were newly used, and the unused-card total before and after (from the
     worklist's first line).
   - In today's daily release log, add a themed H2 for the synthesis and fill
     `patterns_added`, `patterns_updated` and `playbooks_added` in the front matter.

7. **Check.** In addition to the daily gates:
   - `node scripts/verify-playbooks.mjs` must report every edited playbook clean.
   - `node scripts/validate.mjs` must pass with the new pattern and contradiction ids.
   - Run `node scripts/synthesis-queue.mjs` again. The unused total must be lower
     than before. If it is not, the pass did nothing: say so in the marker.

## Hard rules (in addition to those in PROMPT.md)

- Every `ins_`, `pat_` and `con_` id you write must exist on disk. Check each one.
- A number in a pattern or playbook is copied from the card that carries it, with the
  card's id beside it. No rounding, no merging of two studies into one figure.
- A pattern states what the operators found. It does not add a claim of its own.
- Do not change a card to make it fit a pattern.
- Change only files under `insight-library/`. Anything else stops the automatic
  publish and waits for a person.
- If no topic clears the bar of three operators, write the marker saying so and
  change nothing else. An empty honest pass beats a padded one.
