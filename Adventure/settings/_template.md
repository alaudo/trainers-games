---
# SETTING TEMPLATE — language-neutral. Copy to Adventure/settings/<id>.md and fill in.
# Written in English. Communicative `functions` are language-neutral; grammar IDs and target vocabulary live in `per_language`.
# This file is GM-ONLY (contains secrets). The player only ever sees the instance's setting.md written from it.
id: example-setting                 # Latin-only slug; equals the file name
title: Example setting
level: B1                           # OUTPUT level: the minimum level the player must show in the key checks
input_level: A2+                    # narration level at dial 0
length_turns: {short: 15, standard: 35}    # short = compact path (skip optional locations)
genre: slice of life
tone: comic, warm
content_notes: "Suggested rating: family-friendly. Final rating is asked at game start."
leading_suggested: player           # player | gm | guided
variety_sensitive: true             # vocabulary/register differs between varieties
meters:                             # 1-2 meters, 0-5 scale
  - {id: patience, name: Paciencia, start: 4, on_zero: "<fail-forward consequence>"}
functions: [polite request, ask for information]     # language-neutral communicative functions exercised
variables:                          # randomised per game (values stored in gm-notes.md)
  - {id: some-var, description: "...", options: [a, b, c]}
per_language:
  es:
    target_grammar: [ES-REG-REQ2]   # IDs from Adventure/languages/es/syllabus.md (must exist)
    target_vocab: [la leche]        # lemmas, with article for nouns
    varieties: {note: "words that differ by variety, e.g. bolsa/funda"}
---

# Premise
Background and what the player knows at the start (2–5 sentences). Player-facing summary lines are marked **[player-facing]**.

# Goals
- **Final goal:** ...
- **Interim goals:** 1) ... 2) ... 3) ...
- **Success tiers (endings):** `clean` (…), `costly` (…), `lucky` (…) — how performance decides.

# Locations (graph)
| id | description (sensory, 2–3 lines) | exits | items | NPCs |
|---|---|---|---|---|
Mark optional locations (`optional: true`); the short path must not require them.

# NPCs
| id | role | voice and register (tú/usted…) | goal | secret | reacts to checks |
|---|---|---|---|---|---|

# Mechanics, puzzles, clocks
How things work, solutions, alternate routes, hint ladder (3 rungs: nudge → clearer → explicit), what happens when each meter reaches 0.

# Language checks
Spread across the DC range (some below, at, and above `level`). 6–10 checks for the standard path; the short path uses ≥ 4 of them. List `requires` **most important first** (1–3 observable items; the engine makes the last-ranked items optional at a low output dial and adds precision conditions at a high one). Mark stretch attempts `optional: true`: their partial/fail cost nothing and never change an ending tier. If a check can be retried after a `partial`, define the follow-up exchange explicitly; otherwise a retry exists only after a `fail` (and must model only the missing chunks). **Ending tiers must be decidable from meters and required checks only** — never from an optional check or a bonus-quest reward.

| id | trigger (what the player tries) | dc | type | requires | on_pass | on_partial | on_fail (fail-forward!) |
|---|---|---|---|---|---|---|---|

Exemplary good (critical) formulations for each check: …

# Hints
`hint_cost`: what an out-of-fiction `!hint` costs in this setting (default none) and what in-fiction hint requests cost. A hint ladder per puzzle (3 rungs: nudge → clearer → explicit) **including the short-path variant**, who speaks each rung, and a **language-nudge rung** for linguistic obstacles. A hint rung never executes the player's action by itself.

# Information asymmetry (if relevant)
What each side can see/hear, what NPCs overhear, what objects the player can pass.

# Bonus-quest candidates (visible, optional)
Each links to a target item: e.g. "Use the past tense to tell the clerk what happened" → ES-PRET-IND; reward XP/meter.

# Opening scene
5–8 lines of narration in English as a **brief** for the GM; the GM renders it in the target language at the input level.

# Vocabulary field
Core nouns/verbs/adjectives/expressions of the scene (the GM glosses new words when first used).

# Replay variation
How variables and NPC moods change the game.
