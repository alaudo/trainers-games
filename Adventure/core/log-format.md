# Game folder, log and state formats (PROVISIONAL, v0.4)

These formats are **provisional**: they exist to make games resumable and the post-session analysis mechanical. Expect to revise them after real sessions. Because the raw log is the source of truth, any derived file can be regenerated. Design goal for v0.2: keep a turn entry to **~25–35 lines** (a 35-turn game ≈ 1000 lines) — the log is read through an index and in ranges, never in one piece.

## 1. Game folder

`Adventure/Games/<yyyy-mm-dd>_<player>_<setting-slug>/` (Latin-only; if the same player starts the same setting twice on the same day, append `-2`).

| File | Audience | Purpose |
|---|---|---|
| `setting.md` | player | player-facing instance (see §5) |
| `gm-notes.md` | GM only | secrets and engine data (see §4); **never print to the player** |
| `state.md` | GM | resume state (see §3) |
| `log.md` | GM | per-turn log (see §2) |
| `annotated.md`, `session-vocabulary.md`, `session-grammar.md`, `report.md` | player | written by the post-session pipeline (`post-session.md`) |

## 2. `log.md`

### 2.1 Mechanics (append with one edit per entry)

The file ends with the sentinel line `<!-- NEXT -->`. To append an entry, **replace the sentinel** with `<entry>\n\n<!-- NEXT -->` (one `edit` call: `old_str: <!-- NEXT -->`). Never rewrite earlier entries. If the sentinel is missing, append it at the end first.

Header (written at game creation):

```markdown
# Game log — <title>

player: <slug> · language: <lang> · setting: <setting-id> · started: <yyyy-mm-dd> · model: <model name or unknown>

<!-- NEXT -->
```

Every entry starts with a level-2 heading, so `grep "^## "` is the **log index** (use it to navigate; view entries by line range). Heading forms: `## T07` (game turn), `## T00 · opening`, `## E07.1 · lookup` (event). **Timestamps are optional** — the GM tools cannot read a clock; add `· <hh:mm>` only if you happen to know it.

### 2.2 Turn entry

````markdown
## T07

**Player:** <verbatim player message (the whole message, including any `?lookup` lines)>

**GM:**
<verbatim reply shown to the player: narration, 📖, 🎲, 📝, 🎯 lines — without the status line>

```yaml
turn: 7
rating: {cefr: B1, comm: ok, support: false, note: "past narration, 1 gender slip"}   # comm: ok|partial|fail; cefr null if unrateable; support: true if the message had a ?lookup/[ ]/!hint/whole-L1 (or a standalone lookup preceded it)
errors:                            # all errors found (sev ≥ 1), including those not shown
  - {span: "un leche", fix: "una leche", id: ES-GEN-NOUN, type: grammar, sev: 2, shown: true, l1: ru-S1a}
obs:                               # observations that are NOT errors and NOT counted (sev 0: variety forms, colloquial, unsure)
  - {span: "cojo", note: "valid in Spain; game variety is latam-neutral", id: ES-X-VARIETY}
correct:                           # positive evidence, one entry per ID (see "Always log correct" below); add recall: true for a delayed-recall success
  - {id: ES-PRET-IND, span: "pasó"}
unknown:                           # [expr] productive gaps
  - {l1_text: "key", lang: en, es: "la llave", lemma: llave, pos: noun, gender: f}
new_words: [la cerradura, el estante]   # lemmas glossed by the GM (exposure only); the glosses live in the shown 📖 line. glossed: false items: {lemma: tirar de, glossed: false}
check:                             # only if a check happened; a YAML LIST when two checks resolve in one turn; `witness:` when one check applies to several NPCs
  - {id: store-polite-request, attempt: 1, dc: B1, dc_eff: B1, result: partial, reason: "met past tense; missed polite form"}
used_suggestion: null              # with scaffold: choices: 1|2|3 if the player used a suggested reply
opps:                              # see "Opportunities" below; only what errors/correct do NOT already imply
  - {item: devolver, kind: vocab, outcome: avoided, source: lookup_recall}
difficulty: {input: 0, output: 0, change: null}   # dial values IN FORCE FROM THE NEXT TURN; change: "+1 auto" | "-1 auto" | "+1 manual" | null
xp: 8                              # total XP gained this turn (components stack, gm-rules §10)
meters_delta: {patience: -1}
state_delta:                       # only what changed (absolute new values for scalars; add/remove for lists)
  location: pasillo-2
  inventory_add: [cesta]
  flags: {cajera_nombre_sabido: true}
  goals: {interim_done: [encontrar-leche]}
  bonus: {quest-pretérito: pending}
  streak: 4
  xp_total: 120
  recall_add: [{item: devolver, type: vocab, due_turn: 12, source: unknown, first_context: "T05 cashier asks about returning the cake"}]
  recall_done: []
state: <full snapshot, only on every 5th turn (T05, T10, …): see §3 `snapshot`>
```
````

**Opportunities (counting rule).** One outcome per grammar ID **per message**, worst outcome wins: any `errors` entry (sev ≥ 1) with that ID → `incorrect`; else an entry in `correct` → `correct`. `obs` entries never count. These are **derived**, so do not repeat them in `opps`. `opps` records only: `avoided` (obligatory context, simpler structure used), `looked_up` (not part of the correct/incorrect/avoided denominator), `not_elicited` (a target the GM tried to elicit), and **vocabulary** outcomes `correct | incorrect | avoided | looked_up | unknown_gap | not_elicited` (`unknown_gap` = the player used `[ ]` for it). `source` ∈ `target | lookup_recall | free`.

**Always log `correct`** (so counts do not depend on how generous the logger is): every ID of the game's **target set** (the 3–5 IDs in `gm-notes.md → Targets`) when elicited, every ID that has an error in the same game, and — in strict-accents mode — an accent-perfect message (`ES-ORTH-ACC` / `ES-ORTH-TILDE`). Other correct uses are optional (≤ 4 per turn, only notable ones); the aggregate never depends on them. **Own-variety forms** (e.g. `ordenador`, `coger`, `vale` in a `spain` game) are logged nowhere; forms of another variety go to `obs`.

**Keep entries small** (target ≈ 25–35 lines): `new_words` is a lemma list; use `correct` sparingly; full `snapshot` flags only list non-default flags.

**Strict-accent errors:** log **one** entry per message: `{id: ES-ORTH-ACC, words: [Lucia, triangulo], fix: [Lucía, triángulo], type: spelling, sev: 1}` (use `sev: 2–3` and a separate entry only for a word whose missing mark changes the meaning/tense). It shows as one correction line.

**Rules:** omit empty fields; keep YAML valid (quote strings with `:` or `#`); the GM text must be identical to what the player sees. The `state_delta` of turn N applies to the previous state; the latest full `snapshot` plus the deltas after it reconstruct the state. Every flag that appears in `state.md`'s snapshot must also be reconstructable from the log (a `pause`/`end` event carries a full snapshot).

### 2.3 Event entries (no game time)

Heading `## E<N>.<k> · <event>`, where `N` is the number of the **next** game turn (events before T05 are `E05.1`, `E05.2`…; an event after the last turn uses last+1) and `k` counts the events in a row; **`k` continues across a pause/resume** (pause `E09.1` → resume `E09.2`). Body: `**Player:**` (verbatim; for a GM-initiated `end` write `— (final goal reached)`), `**GM:**` (verbatim answer, when something was shown), YAML. An event whose command changes the state (`!hint` costing a token, `!set`) may carry a `state_delta`.

```markdown
## E07.1 · lookup

**Player:** ?(cerradura)

**GM:**
📚 la cerradura = lock · замок · Schloss …

```yaml
event: lookup
kind: word            # word | phrase | grammar | translate | confirm
expr: cerradura
gloss: {en: lock, ru: замок, de: Schloss}
id: null              # grammar ID for kind: grammar
opp: looked_up        # optional: the item looked up (vocab lemma or grammar ID)
```
```

`event` values and extra fields: `lookup` (as above; `confirm` = the player asked about something they had already produced correctly earlier in this game — not a gap) · `hint` (`cost`, `state_delta`) · `status` · `checks` · `games` · `settings_change` (`changes: {guidance: 2}`, `profile: false`, `from_turn: 5`) · `difficulty_manual` (`dir: easier|harder`, `from_turn`) · `save_setting` (`path`) · `pause` (**full `state:` snapshot**) · `resume` (`model`, `discrepancies: []`) · `end` (`ending: clean|costly|lucky|abandoned`, `turns`, `session_level`, `tier_reason`, `rated_turns`, `support_events`, full `state:` snapshot).
A message that mixes `?lookups`/`!commands` and an action: the lookups/commands become events `E<N>.<k>` (before the turn), the turn entry's `**Player:**` holds the whole message.

### 2.4 Opening entry

```markdown
## T00 · opening

**Intro:** <verbatim intro text shown to the player (premise, goal, known lists, bonus quests, input forms, level)>

**GM:**
<verbatim opening scene>

```yaml
turn: 0
state: <full snapshot>
```
```

## 3. `state.md`

**Rewrite schedule (single source of truth):** on `!pause`; on `resume` (set `status: in_progress`, `updated`); when settings or dials change by command (`!set`, `!easier`, `!harder`); every 10th turn; at the end of the game. At `!pause` and at the end also **refresh `setting.md`** (interim goals reached, known locations). Between rewrites, the latest full `snapshot` in `log.md` plus later `state_delta`s are the newer truth; `state.md` is richer (summary, ledgers) and **at pause it is the source of truth** for everything the log does not record.

**Tool note:** `create` cannot overwrite an existing file and `edit` needs a unique `old_str`. To rewrite `state.md`, **delete it and create it again** (PowerShell `Remove-Item <path>` then `create`), or edit its front-matter keys / anchored blocks one by one. Never leave the game without a valid `state.md`; write the **full** snapshot (no abbreviations).

```markdown
---
game: 2026-11-14_alaudo_convenience-store-twist
player: alaudo
language: es
setting: convenience-store-twist
status: in_progress            # in_progress | paused | finished
turn: 7
started: 2026-11-14
updated: 2026-11-14            # date (ISO datetime if you know the time); !games orders by updated, then by turn
model: unknown                 # the model name if you know it, else unknown
settings:
  guidance: 1
  scaffold: off
  leading: player
  variety: latam-neutral
  accents: lenient
  explain_lang: es
  translate_lang: en
  vocab_glosses: [en, ru, de]
  recasts: on
  announce_difficulty: on
  content: "family-friendly"
  length_turns: 35
dial_timers: {last_auto_change_turn: null, hold_auto_until_turn: null}     # the dial VALUES live in snapshot.dials
snapshot:                      # the same shape is used for the full `state:` snapshot in the log
  location: pasillo-2
  inventory: [cesta, billete-20]
  meters: {patience: 3}
  dials: {input: 0, output: 0}     # dials belong to the snapshot so a resume restores them
  flags: {}                         # only non-default flags
  goals: {interim_done: [], final: pending}
  bonus: {}
  streak: 4
  xp_total: 120
  recall_queue: [{item: devolver, type: vocab, due_turn: 12, source: unknown, first_context: "T05 cashier asks about returning the cake"}]
checks: [{id: c1-ask-where, attempts: [pass], final: pass}]     # check history (for !checks, tiers, retries)
ending: null                   # set at the end: clean | costly | lucky | abandoned
session_level: null            # set at the end, e.g. B1-
---

# Narrative summary
<5–10 lines in the explanation language: what happened, NPC attitudes, important facts the player learned>

# Open threads / next hook
<what is unresolved; the last situation/prompt shown to the player (and the last suggestions, with scaffold: choices); planned beats for the remaining turns>

# Knowledge ledger
<who knows what: the player knows / each NPC knows / still hidden; puzzle and hint-ladder progress; deals/offers and their lifetime>

# Rulings
<improvised decisions the next GM must keep (also copied to gm-notes.md → Rulings)>
```

`!games` and the startup flow read only the front matter (`player`, `status`, `setting`, `turn`, `updated`).

## 4. `gm-notes.md` (GM-only)

```markdown
# GM notes — <title>

## Variables (chosen for this game)
culprit: ... · safe_code: ... · colours: ...      # no RNG tool: choose deliberately, prefer values not met in earlier games

## Secrets and solution path
<NPC secrets, solution steps, alternate routes, what each fail-forward consequence does>

## Language checks (instance)
| id | trigger | dc | type | requires (most important first) | on_pass | on_partial | on_fail |
(copied/adapted from the template; ad-hoc checks are appended here)

## Targets
- grammar: [ES-PRET-IND (weak, profile), ES-SUBJ-PRES (setting), ...]  with source: weak | setting | stretch
- vocabulary: [lemma (source), ...]
- visible bonus quests: ...
- hidden targets: ...
- fallback note (first game / no evidence): which priors were used

## Setup choices
<why this setting was proposed/chosen, the options the player picked, overrides of the profile defaults (the setup dialogue is not stored anywhere else)>

## Rulings
<improvised decisions during play that a later GM must keep consistent: deal lifetimes, what NPCs overhear, decoy handling, hint policy, …>
```
(The recall queue lives in the state snapshot, not here.)

## 5. `setting.md` (player-facing)

```markdown
# <title>
**Level:** B1 · **Leading:** player · **Content:** <rating> · **Length:** ~35 turns · **Variety:** latam-neutral
## Premise
## Goal
## What you know at the start (lists, rules, deadline — exactly what the intro said)
## Interim goals (known so far)
## Bonus quests (visible)
## Known locations
```
