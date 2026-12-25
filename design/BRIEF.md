# abcodex site redesign: brief

## Purpose, in two lines

1. abcodex is for a working product marketer or founder with a job to do this week (positioning, a launch, AI search, pricing). It hands them the play to run and shows the evidence under every step, in under a minute.
2. A returning reader gets what landed today. Everything else (1,481 cards, 592 operators, the counts) is evidence, one link under the play, never the front door.

The path the site walks: problem → playbook → the patterns under it and where operators disagree → the cards → the original source.

## What the site has today (inventory, 25 Dec 2026)

Two skins serve the same content: a hash-routed single page app (`index.html` + `app.js` 170 KB + `style.css` 116 KB, which fetches the 2.4 MB `INDEX.json` on every visit) and a set of pre-rendered pages with their own inline stylesheet. Three type families (Newsreader, Inter, JetBrains Mono), uppercase mono labels.

### Addresses

| address | what it is | kept |
|---|---|---|
| `/` | hero, five counters, release marquee, tier A cards, 8 patterns, 4 contradictions, domain chips | yes, rebuilt |
| `/play/<id>/`, `/play/<slug>/` alias | playbook, contents rail, insight chips, animated visuals | yes |
| `/playbooks/` | playbooks by domain | yes |
| `/pat/<id>/`, `/patterns/` | pattern; list by domain | yes |
| `/con/<id>/` | contradiction | yes; listed at `/patterns/#contradictions` |
| `/ins/<id>/` | insight card | yes |
| `/o/<slug>/`, `/operators/` | operator; A to Z list | yes |
| `/d/<domain>/` | domain page | yes |
| `/today/`, `/today/<date>/` | release log; one day | yes |
| `/about/` | about, how to read a card, for agents | yes |
| `/404.html` | not found | yes |
| `/browse/` | linked from every domain page breadcrumb, does not exist | now exists, as search |
| `#/browse`, `#/timeline`, `#/flash`, `#/map` and every other `#/…` | app-only views | old links forward to the static page (see cuts) |
| `rss.xml`, `sitemap.xml`, `llms.txt`, `robots.txt`, `CNAME`, `og.png`, `og.svg`, `og/**`, `search-index.json`, `graph.json`, `.well-known/*`, `insight-library/**` | feeds and machine files | all kept, same addresses |

### Actions

| action | where today | new home |
|---|---|---|
| search titles, operators, patterns (⌘K, `/`) | modal dialog | a field in the header on every page; results replace the page in place; `/search/?q=` is a real address |
| filter cards by domain, tier; sort by date, operator, tier | `#/browse` drawer | `/search/` filters: kind, tier, domain, sort |
| light and dark | header button | header key; `d`; the icon shows the mode a press goes to |
| copy citation (`c`) | card rail | card key |
| copy card as markdown | card rail | card key |
| share (`s`): native share, or copy link, X, LinkedIn, email | floating button and menu | one key: native share where it exists, copy link elsewhere |
| listen (`l`), speed (`[` `]`) | floating button | page key on every reading page |
| original source, raw markdown on GitHub | card rail | card keys (links) |
| previous and next card by the same operator (`j` `k`) | card rail | links at the foot of the card |
| sort an operator's cards: tier, newest, A to Z | operator page | kept, one selector |
| operators list: search, domain chips, minimum cards, sort | `#/operators` | one filter field and a sort (name, most cards) |
| patterns and playbooks: domain chips | list pages | cut: the lists are short and already grouped |
| `g` then `h t o p b`: go home, today, operators, patterns, browse | everywhere | kept (`b` goes to search) |
| `?` keyboard help | modal | a section of the about page |
| contents rail | playbook, card | playbook: the steps list |
| permalink per release day | today | each day is its own page |
| RSS | today | footer, today |

### Facts shown

Card: title, operator and role, co-operators, tier, domains, lifecycle, source title, type, date and link, read time, claim, mechanism, conditions, evidence, signals, counter-evidence, cross-references, related cards, patterns and playbooks that use it. Operator: bio, roles, outside links, cards, patterns, playbooks, domains. Pattern: convergence, operators, variation, implication, counter-evidence, cards. Contradiction: both positions, conditions, resolution, cards. Playbook: intro, when to use, inputs, steps, checks, what goes wrong, what you get, cards used, operators. Day: title, summary, sources, cards added. Home: counts of cards, operators, patterns, contradictions, playbooks, domains, tier A.

All of these stay. One is added: a playbook now lists the patterns and contradictions it stands on (`uses_patterns`, `uses_contradictions` in the playbook file), which the old page never showed.

## What is cut, and why

| cut | why |
|---|---|
| the single page app and its second skin | one site, one template; every page is plain HTML that reads without scripts |
| loading `INDEX.json` (2.4 MB) to show any page | a page carries its own words; search loads a small index only when used |
| map (`#/map`) | `graph.json` is a 17-node placeholder; the real map of the library is patterns and playbooks. Old link goes to `/patterns/` |
| timeline (`#/timeline`) | a view of the archive by date; `/search/` sorted by date answers it |
| flash cards (`#/flash`) | a toy for the archive, not a job a reader came with. Old link goes to `/search/` |
| splash screen, scroll progress bar, counting numbers, release marquee, scroll cue, reveal animations | motion that means nothing; the page is there at once |
| search dialog, share menu, shortcut dialog, mobile menu sheet, filter drawer | nothing floats over the page; each became a place on the page |
| tier A wall, domain chip cloud and five counters on the home page | the archive is not the front door; counts are one sentence in the footer of home |
| Inter, Newsreader, JetBrains Mono from Google Fonts; uppercase mono labels | one self-hosted family, sentence case, no monospace, a fixed scale |
| "Open the interactive view" buttons | there is one view now |

## Rules the build is held to

- One header, one footer, one token file, one script. Light and dark differ in colour only: this is a reading library, a second structure would not earn its cost.
- Type sizes only from the scale. No uppercase transform, no monospace for labels.
- Every reading page is one continuous page with every part whole. No disclosure hides text.
- Every control has a key, a visible focus ring, and says what it did.
- Every address in `sitemap.xml` resolves in the built `docs/`.
- abcodex is its own brand. From the house standard it takes the method (scale, tokens, speed, keyboard, calm), not the Casewah look.
