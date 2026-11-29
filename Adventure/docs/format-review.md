# Adventure — design review after three simulated games

Status: **skill v0.4 built, 3 simulated games played, formats ready for discussion. Two prototype HTML trainers (`trainers/vocab-trainer.html`, `trainers/grammar-trainer.html`) were built afterwards from the sample data for you to review** — the rest of this document proposes how decks will be generated from a real player folder. Everything below is a *proposal* unless marked "done".

## 1. What exists now (done)

| Part | Where | State |
|---|---|---|
| Skill entry (Copilot app + Claude Code) | `.claude/skills/adventure/SKILL.md` | done |
| Core rules (turn loop, checks "dice", adaptation, recycling, commands, guidance levels, assessment rubric, log/state formats, post-session) | `Adventure/core/*.md` | done, revised 3× after playtests |
| Spanish pack: **141 grammar IDs** with CEFR levels + disambiguation rules, varieties (spain/latam…), accent/typing rules, Russian-L1 interference catalogue | `Adventure/languages/` | done |
| 3 prepared settings (store with a twist, escape room, detective interviews), language-neutral | `Adventure/settings/` | done, revised after playtests |
| Player profile templates | `Adventure/Players/_template/es/` | done |
| 3 complete sample games for the synthetic learner `sim-ru-b1` (logs, annotated sessions, vocabulary/grammar lists, reports, profile) | `Adventure/Games/`, `Adventure/Players/sim-ru-b1/` | sample data — delete before real play (see §9) |

**How to play:** open a new chat in this repo with Copilot and say "adventure" (or "juguemos"). The GM asks your name, onboards you once, offers three settings, and starts. Commands: `?palabra` (don't understand, time frozen), `[word]` (don't know it in Spanish), `!hint !status !pause !set !easier !harder !games !checks !translate !end`.

## 2. What the simulations showed

| | S1 convenience store | S2 escape room (paused at T8, resumed by a **fresh** agent) | S3 detective (variety `spain`) |
|---|---|---|---|
| Guidance / leading | 1 / player | 3 / gm (+scaffold choices, strict accents T11–12) | 0→2 / player |
| Turns · events · checks | 15 · 6 · 7 (6 distinct) | 15 · 12 · 11 (9 distinct) | 15 · 9 · 15 (14 distinct) |
| Ending · session level | clean · B1 | costly · B1 | clean · B1 |
| Log size | 873 lines (49 KB) | 987 lines (68 KB) | 915 lines (57 KB) |
| Errors logged (sev ≥ 1) | 16 | 26 (8 are strict accent) | 15 |
| **Independent blind examiner vs GM** | 14/14 seeded errors found by both; 1 GM extra (a missing polite formula, not an error) | 18/18 blind errors found by GM; GM extras: 1 secondary clitic gender, accent words | 13/15 matched; both differences are policy (accent-ambiguous `hablo`, merged `SUBJ-DOUBT`) |

* **Detection works** (blind examiner = a fresh agent that saw only the learner messages): recall ≈ 100%, no invented errors. Caveat: same model family on both sides, and the learner is synthetic — *your* real mistakes will be messier.
* **Resume works:** a fresh agent resumed the paused game from `state.md` + `log.md` + `gm-notes.md` alone; what it could not reconstruct became protocol fixes (state ledger, `pause` snapshot, setting refresh, who-is-the-player rule).
* **Cost:** ≈ 50 log lines per turn (target is 25–35; v0.4 trims `new_words`/`correct`). A 35-turn game ≈ 1700–2000 lines — never read in one piece (index + grep recipe). Post-session is the heavy part (≈ 9 files; the `grammar.md` rewrite is a 14–19 KB file).
* **About 140 protocol issues** were reported over 5 playthrough passes; the high-severity ones (dial semantics, copy evidence, ending tier decided by an optional check, recall queue, resume gaps, log size) are fixed in v0.2–v0.4. Not exercised yet: `!save-setting`, custom topic creation, `gm`/`guided` leading with a real weak player, voseo, content-rating steering, German pack.

## 3. The real finding: counts must be computed by scripts, not by agents

Three different agents wrote the profile. The rolling "last 20 opportunities" counts depend on how generously each agent logged `correct`; every post-session rewrites a 14–19 KB markdown table by hand; arithmetic (history strings, status, level medians, tie rounding) is error-prone. Evidence: S2-B found logging-density differences between S2-A and itself; S3 reconstructed `games:` from prose.

**Proposal D1 — a data layer with deterministic tools (Python, like the existing `build-*.py` in this repo):**

```
Adventure/tools/
  parse_log.py       log.md  → Games/<game>/session.json   (turns, errors, correct, unknown, lookups, checks, recall, xp, meters)
  merge_profile.py   session.json (+ profile data/) → Players/<n>/<l>/data/{grammar,vocabulary}.json  + regenerated grammar.md / vocabulary.md
  build_decks.py     data/*.json + per-game LLM-authored exercises → decks/{vocab,grammar}.deck.json
  import_results.py  trainer-results/*.json → data/*.json (separate evidence channel)
  build_trainer.py   engine HTML + deck JSON → standalone HTML (same pattern as dialog-trainer)
Players/<n>/<l>/data/  grammar.json  vocabulary.json     ← source of truth; the .md files become generated views
```

* The **agent keeps** what needs language intelligence: assessment per turn, explanations, annotated session prose, **exercise authoring** (a new post-session step 8: for each gap, 2–4 exercises with accepted answers/distractors, written into `decks/*.pending.json`, validated by `build_decks.py`).
* The **scripts own** everything arithmetic: opportunity counts, history strings, status ladder, level medians, `games:` list, `!checks`/`!status` projections, and `session.json`.
* Risk: needs a shell in the Copilot session (it has PowerShell/Python; Claude Code too). Fallback: the agent still follows the written rules (what we have now).

## 4. Vocabulary trainer (proposal)

**Source:** `data/vocabulary.json` — one item per lemma, e.g. built from the real S2 data:

```json
{
  "id": "v-es-la-tapa", "lemma": "la tapa", "pos": "noun", "gender": "f",
  "gloss": {"en": "lid, cover", "ru": "крышка", "de": "Deckel"},
  "gap": "productive", "status": "learning", "times_missed": 1,
  "first_seen": {"game": "2026-11-15_sim-ru-b1_escape-room", "turn": 6, "how": "unknown", "you_wrote": "la [крышка] del reloj de bolsillo"},
  "contexts": [{"es": "Levanto la tapa del reloj.", "who": "player", "turn": 14}],
  "exercises": [
    {"type": "cloze-dropdown", "text": "Levanto la ___ del reloj de bolsillo.", "answer": "tapa", "options": ["tapa", "rueda", "repisa", "tarjeta"]},
    {"type": "cloze-type", "text": "Levanto la ___ del reloj.", "accepted": ["tapa"]}
  ]
}
```

**Modes (all in one HTML page):**
1. **Flashcards** — direction chosen by gap type: productive gap → gloss → Spanish (type or reveal), receptive gap → Spanish → gloss. Gloss language toggle (en/ru/de), flip/self-grade (know / almost / no).
2. **Gap-fill, dropdown** — sentence from your own game (your corrected sentence or the GM narration), distractors from the same game's vocabulary (same POS first).
3. **Gap-fill, free typing** — checked accent-insensitively by default (toggle "strict accents"), tolerates one typo for words > 4 letters, accepts listed alternatives; shows the correct form with accents.
4. **Optional:** listening via browser TTS (`es-ES` / `es-MX` per game variety); "mixed session" of 20 items.
* **Scheduling:** simple Leitner boxes (1-3-7-14 days) stored in `localStorage`; due items first, then new gaps by `times_missed`.
* **Filters:** by game, status (`open`/`learning`), gap type, POS.

## 5. Grammar trainer (proposal)

**Source:** `data/grammar.json` per grammar ID plus your own errors from the logs.

```json
{
  "id": "ES-PRON-CLIT-POS", "element": "Clitic position", "level": "A2",
  "status": "shaky", "recent": "✗✓✗✗✓✓",
  "card": {
    "rule": "With a conjugated verb + infinitive the pronoun goes before both verbs or attached to the infinitive — never in the middle.",
    "examples": ["Quiero comprarlas.", "Las quiero comprar."],
    "l1": {"code": "ru-E13a", "note": "RU puts the object where it fits the case; ES clitics move as a block."}
  },
  "own_errors": [
    {"wrote": "quiero las comprar", "fix": ["quiero comprarlas", "las quiero comprar"], "game": "…store-twist", "turn": 3},
    {"wrote": "voy a mirar lo", "fix": ["voy a mirarlo", "lo voy a mirar"], "game": "…escape-room", "turn": 4}
  ],
  "exercises": [
    {"type": "fix", "prompt": "Quiero las comprar también.", "accepted": ["Quiero comprarlas también.", "Las quiero comprar también."], "origin": "own_error"},
    {"type": "gap-dropdown", "prompt": "Voy a ___ mañana. (comprar + las)", "options": ["comprarlas", "las comprar", "comprar las"], "answer": "comprarlas"},
    {"type": "gap-type", "prompt": "¿Las llaves? ___ (yo: buscar + las) ahora mismo.", "accepted": ["Las busco", "Voy a buscarlas", "Voy a buscar las"], "note": "…"}
  ]
}
```

**Modes:** (1) **Lesson card** (rule + your own examples + L1 contrast, in the explanation language); (2) **Fix the sentence** — your *real* wrong sentences from the log, type the correction (multiple accepted answers); (3) **Gap-fill dropdown** and (4) **gap-fill typing**, generated from corrected sentences by blanking the target form; (5) **Transform** (e.g. singular → plural, present → preterite) for conjugation IDs; (6) spiral review: `gap`/`shaky` IDs first, solid ones occasionally.
Accent policy in the trainer follows your profile (`lenient` by default; strict is a toggle).

## 6. Closing the loop (trainer results → profile)

Static HTML can't write files (decision D4: export JSON). Proposal: the trainer's *Export results* button downloads `trainer-results/<date>.json`:

```json
{"schema": "adventure-trainer-results/1", "player": "sim-ru-b1", "lang": "es", "deck": "vocab", "deck_built": "2026-11-16",
 "results": [{"item": "v-es-la-tapa", "mode": "cloze-type", "correct": true, "attempts": 1, "ms": 5100, "answer": "tapa"}]}
```

You drop it into the player folder (or paste it into chat: "import results"), `import_results.py` merges it. **Trainer evidence is a separate channel** (weaker than in-game production): it updates SRS boxes and can move an item `open → learning`, but `known` still needs correct production in a later *game*; for grammar it adds `T`-marked entries to the history string with half weight in the status rule.

## 7. Reports

Keep `report.md` and `annotated.md` as Markdown (they read well — see `Adventure/Games/*/report.md`). Add a machine-readable header block to `report.md` (ending, tier reason, level, checks, top gaps) so a later dashboard/HTML report can be generated; an optional `report.html` (charts: level over games, status per grammar area, recall rate) is a Phase 5 nice-to-have.

## 8. Decisions I need from you

| # | Question | My recommendation |
|---|---|---|
| D1 | Build the Python data layer (scripts own counts; Markdown profile files become generated views)? | **Yes** — it fixes the biggest reliability risk (§3). |
| D2 | Trainers as **two generic engine pages** (vocab, grammar) that load a deck JSON by file picker/drag-and-drop **and** a build step that embeds the player's deck into a standalone HTML (like `dialog-trainer`)? | Yes, both; PWA/mobile like the German trainers. |
| D3 | Trainer UI language? | UI in English; content glosses follow `vocab_glosses`; explanations in the profile's `explain_lang`. |
| D4 | Exercise authoring: the GM writes 2–4 exercises per gap in a post-session step 8 (validated by script) — acceptable extra cost (~2–4 min per game)? | Yes; otherwise only flashcards + auto-cloze from your own sentences. |
| D5 | Weight of trainer evidence in the profile (separate channel, half weight)? | Yes as in §6. |
| D6 | TTS (browser speech) and typo tolerance in free typing? | Yes, both, with toggles. |
| D7 | Sample data: remove `sim-ru-b1` and the 3 sample games before real play, or keep them under `Adventure/examples/`? | Move to `examples/` (keeps them as format samples; your own player folder starts clean). |
| D8 | Next live test: play one **real** short game (15 turns) with Copilot before building anything else? | **Yes — a real session will show what self-play cannot** (your real error patterns, pacing, which commands feel clumsy). |

## 9. Proposed next steps (after your answers)

1. You play 1–2 real games (`adventure` in a fresh chat; choose guidance and variety; tell me what felt wrong).
2. Phase 1: `parse_log.py`, `merge_profile.py` + regenerate the three sample profiles; unit-test against the sample games (they are an excellent test set).
3. Phase 2: vocabulary trainer engine + deck builder. Phase 3: grammar trainer. Phase 4: results import. Phase 5: German language pack, Telegram front-end, HTML reports.

## 10. Known limits of this round

* Self-play bias (see §2); real learners, other models (Copilot offers several) and long games (35+ turns, context pressure) are untested. The protocol is written to be model-agnostic, but expect the first real games to surface new issues — keep the `!`-feedback loop short.
* `gm`/`guided` leading, custom topics, `!save-setting`, content-rating steering, voseo/other varieties and the German pack are written but not exercised.
* Syllabus (141 IDs) and the Spanish examples were generated and spot-checked, not proofread line by line by a native speaker — treat explanations as a draft and tell me when one is wrong.
