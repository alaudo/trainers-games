# Post-session pipeline (PROVISIONAL formats)

Runs when a game ends (`final goal reached`, `!end`). Not run on `!pause`. Inputs: the game's `log.md` (source of truth), `state.md`, `gm-notes.md`, the player profile. All outputs are **derived** from the log and can be regenerated. Tell the player what you are doing, work file by file, and finish with the short summary in §7.

Read the log **through its index**, not in one piece. Recipe: `grep "^## "` on `log.md` lists all entries; then extract the regular YAML fields with **structured greps** (`^## `, `rating:`, `^  - \{span`, `^  - \{id:` (correct rows), `result: (critical|pass|partial|fail)` (checks), `^xp:`, `^difficulty:`, `^meters_delta:`, `\*\*Player:\*\*`) and view ranges of ~10 turns only where you need the narration. Write the derived files **incrementally** (for example `annotated.md` one chunk at a time, appending each chunk before reading the next). Each turn is already annotated (errors, opportunities, unknown/lookups, checks); do not re-judge from scratch unless an entry looks wrong — you may correct log annotations you now judge mistaken, noting `revised: true` in the annotated file (and a `revised:` note in the log entry). `state.md` and the `end` event carry the final state.

## 1. `annotated.md` — detailed annotated session

One block per **game turn** (`T01…`), in order, with lookup/hint events attached under the turn they follow:

````markdown
# Annotated session — <title> (<date>, <player>, <lang>)
Outcome: <ending> · Turns: 31 · Checks: 6 (2 pass, 3 partial, 1 fail) · Session level (est.): B1 (confidence: medium)

### T07 · B1 · communicative: ok
**You wrote:** Quisiera comprar un leche, por favor.
**Corrected:** Quisiera comprar **una** leche, por favor.
**Notes:**
- ✗ `un leche → una leche` — [ES-GEN-NOUN] (sev 2) gender of *leche* (f). RU *молоко* is neuter → transfer (ru-S1a).
- ✅ polite request `quisiera` [ES-REG-REQ2]
- 💡 more natural: `¿Me da una leche, por favor?` / `Quisiera una leche, por favor.`
- 🔎 lookup after this turn: `?(cerradura)` = lock
**Check:** store-polite-request (B1): pass — polite form + quantity met.
````

Rules: the full notes are written here **regardless of the guidance level shown during play** (this is the study document). Include for each turn: original, corrected full sentence (minimal fix), every error with ID/severity/explanation (2–3 lines, in the explanation language, with the L1 link when present), positive evidence worth noting, 1–2 idiomatic alternatives when they teach something (skip when nothing useful), the check line, and attached lookups/`[ ]` entries. Skip empty parts. Turns with `cefr: null` can be one-liners.

## 2. `session-vocabulary.md` — words and expressions the player did not know or used incorrectly

```markdown
# Session vocabulary — <title> (<date>)
| # | Lemma / expression | POS · gender | en | ru | de | How it arose | Context (player sentence → fix, or narration line) | Turn | Recalled in session? |
```
- Include items from: `lookups` (receptive), `unknown` `[ ]` (productive), lexical errors, and — in a second table "Introduced words (exposure only)" — `new_words` that the player never used or asked about.
- `How it arose`: `lookup | unknown | error`. `Recalled in session?`: yes/no/not tested (from the `recall queue` and opportunities with `source: lookup_recall`).
- Glosses in the profile's `vocab_glosses` (default en, ru, de). Nouns with article (`la llave`). Verbs in infinitive. Phrases as chunks.

## 3. `session-grammar.md` — grammar the player did not know or missed

```markdown
# Session grammar — <title> (<date>)
| ID | Element | Level | Opportunities (this game) | ok | err | avoided | Sequence this game (✓✗~) | Status after game (window, all games) | Typical example (you wrote → correct) | Explanation |
```
- One row per grammar ID with at least one `incorrect`/`avoided` outcome or error entry; second table "Used correctly (positive evidence)" for IDs with ≥ 2 correct uses and no errors, listing example sentences.
- `Explanation`: 2–4 lines, in the explanation language, with the rule and one extra example; link the L1 interference code if relevant.
- Sort by priority: severity × frequency, target items first.

## 4. Profile update

Update `Adventure/Players/<player>/<lang>/grammar.md` and `vocabulary.md` per `assessment-rubric.md` §4–§6:

- **grammar.md**: for each ID touched in this game append the new outcomes to the ID's history string (rolling last 20: `✓ ✗ ~`), recompute counts, `status`, `est. level`, `last seen`, and the **comment on how estimated** (counts + 1–2 examples). Add a History line for this game. Update the overall estimates (productive/receptive, confidence) and `updated` date. The file is **rewritten wholesale** (delete + `create`, rows sorted by ID; rows are long single lines, so editing them in place is impractical); keep the `<!-- ROWS -->` / `<!-- HISTORY -->` anchors.
- **vocabulary.md**: add this game's section (broken down by game session, as the player asked) listing the items missed; update the `Open items` summary (`status`, `times_missed`, `last_seen`); apply recall results (`open → learning → known`). A gender error on a noun becomes an open item `<article> + noun` (see `assessment-rubric.md` §6).
- Counts in the profile are cumulative across games (rolling window), while `session-grammar.md` counts are **this game only**: label the columns accordingly (e.g. "this game" vs "window").
- Keep both files sorted and the history append-only. If the file does not exist (new player) copy from `Adventure/Players/_template/<lang>/` first.
- Update `profile.yaml` for `overall` estimates, `games_played`, `last_game`, and **append an entry to `games:`** `{id, date, setting, level, rated_turns, support_events, ending}` (needed for the median of the last 3 game levels and for the confidence rule). Never overwrite the player's explicit preferences.

## 5. `report.md` — short report

```markdown
# Session report — <title> (<date>)
## Summary
Outcome and **why this tier** (which meters/checks decided it), turns, language checks (resolutions and distinct checks; pass/partial/fail/critical), XP, difficulty changes, session level (est.) and confidence, change vs previous games.
## What went well
3–5 bullets with concrete evidence.
## Main gaps (priority order)
Top 3–5 grammar IDs and top vocabulary themes with one example each.
## Targets
Visible bonus quests: done/not done. Hidden targets (revealed now): hit/missed with outcome counts.
## L1 interference observed
Short list of codes + examples.
## Next time
Recommended setting (and why), 3–5 target grammar IDs, 8–12 vocabulary items to recycle, suggested guidance/scaffold change if warranted.
```

## 6. Finalise

- `state.md`: `status: finished`, final snapshot, `ending`, `session_level`.
- Append an `end` event to `log.md` (with `ending`, `turns`, `session_level`).
- Report the counts of checks as **resolutions** and **distinct checks (final resolution)** separately.
- List the created files with their paths.

## 7. Closing message to the player (≤ 10 lines)

Outcome, session level, 2 strengths, 2 gaps, top 5 words to review, the path of the game folder, and the suggested next game. Offer to explain any item or to open the HTML trainers when they exist (`Adventure/trainers/`, not built yet).
