# How to play Adventure

A text adventure where an AI is the narrator and you must use Spanish (other languages possible) to act. This page is the quick start. Details live in `core/` (rules for the GM) and `README.md` (layout).

## 1. Start a game (2 minutes)

1. Open a **new chat** with GitHub Copilot in this repository (the branch/worktree that contains `.claude/skills/adventure/` — the skill is only available where these files exist; until they are merged to `main`, use this branch).
2. Type one of: `adventure`, `play adventure`, `juguemos`, `new adventure`, `continue my game`.
3. Answer the GM's questions. A **new player** is asked once (about 8 questions): your name (a short Latin-letters name, e.g. `alaudo`), target language, your level, native language(s), explanation/translation language, vocabulary glosses (default English + Russian + German), Spanish variety, accent strictness, correction level. Use your own name, **not** `sim-ru-b1` (that is simulation sample data).
4. Pick a setting: one chosen for your weak spots, a prepared one (store with a twist A2+, escape room B1, detective interviews B1), or **your own topic**.
5. Answer the per-game questions: content rating, length (default ~35 turns; say `15` for a short game), who leads (`player`: the world waits for you; `gm`: the narrator drives; `guided`: `gm` + suggested replies).
6. Read the intro and play.

Different models can be selected in the Copilot chat; the protocol is written to be model-independent (the model name is recorded in the log if known).

## 2. What you type

| You type | Meaning | Game time |
|---|---|---|
| normal Spanish | your action or speech | advances one beat |
| `?palabra` or `?(expresión)` | "I don't understand this" — the GM explains it (glosses in your languages, examples, grammar if you ask about grammar) | frozen |
| `[word]` inside a sentence | "I don't know this in Spanish": `Abro la [door] con la llave` — the action still happens, the GM gives the Spanish and makes you reuse it later | normal |
| a whole message in English/Russian/… | works like `[ ]` for the whole message; counts as a failed language check if one was pending | normal |
| `!hint` | a nudge (may cost a hint token in some settings) | frozen |
| `!translate` | translate the last narration | frozen |
| `!status` | location, inventory, meters, goals, bonus quests, settings | frozen |
| `!checks` | all language checks so far | frozen |
| `!set key=value` | change a setting, e.g. `!set guidance=3`, `!set scaffold=choices`, `!set accents=strict`, `!set variety=spain`, `!set explain_lang=en` | effective next message |
| `!easier` / `!harder` | adjust difficulty | next message |
| `!pause` | save and stop; continue later in a new chat with `continue my game` | — |
| `!games` | list your games | frozen |
| `!end` | finish now and run the post-game analysis | — |
| `!save-setting` | keep a custom topic as a reusable setting | — |

Accents, `ñ` and `¿ ¡` are **not** counted as mistakes by default (the GM always writes them correctly); switch with `!set accents=strict`. Settings keys: `guidance` (0–3), `scaffold` (off/words/starters/choices), `explain_lang`, `translate_lang`, `vocab_glosses`, `variety`, `accents`, `recasts`, `leading`, `content`, `difficulty`, `announce_difficulty`.

## 3. What a turn looks like

```
<narration in Spanish; new words in bold>
📖 la llave = key · ключ · Schlüssel | la cerradura = lock · замок · Schloss
🎲 Language check (B1): superado — usaste ¿podría…? y el orden correcto
📝 Notas                      (what you see depends on the correction level, below)
🎯 Bonus: usa el pretérito para contar qué pasó
📍 Sala azul · 🎒 llave · 😠 Paciencia ▮▮▮▯ · ⭐ 120 XP · 🔥 4
```

- **🎲 language checks** are the dice: key actions need a message of at least a given level. Fail-forward: a failed check changes the story (misunderstanding, cost, detour), never ends the game.
- **Correction levels** (cumulative): `0` don't correct me (the story may still repeat your sentence correctly) · `1` correct my mistakes · `2` + more natural wording · `3` + explain the grammar. The GM assesses you silently at every level.
- **Bonus quests** (🎯) are optional; the GM also weaves in hidden practice targets based on your past mistakes and tells you afterwards.
- **Meters** (patience, time, cooperation …) depend on the setting; running out is a story setback, not game over.

## 4. Finishing, pausing, continuing

- The game ends when you reach the goal (the GM plays the ending) or you type `!end`.
- `!pause` saves everything; start a new chat, say `continue my game`, give your name, and the GM recaps and carries on. You can keep several games in progress for days or weeks.
- After the ending the GM writes (in `Adventure/Games/<date>_<you>_<setting>/`): `annotated.md` (each of your messages with corrections), `session-vocabulary.md`, `session-grammar.md`, `report.md` (what went well, main gaps, what to do next), and updates your profile in `Adventure/Players/<you>/es/` (`grammar.md`, `vocabulary.md`, `profile.yaml`).

## 5. Where things are

```
Adventure/Players/<you>/es/      your profile: grammar levels per element, vocabulary list, preferences
Adventure/Games/<game>/          setting.md (what you know) · log.md (full turn log) · state.md · and the files above after the ending
Adventure/settings/              the prepared settings (GM-only: they contain spoilers — don't open them if you want to play them)
Adventure/docs/format-review.md  design review and the proposals for trainers and reports
```

Tips: don't open `gm-notes.md` or `Adventure/settings/*` of a game you want to play (spoilers). If something feels wrong, say it in the chat (`!set`, `!easier`, or plain words) — the log shows exactly what the GM did.

## 6. HTML trainers — sample build for your review

Two prototype trainers exist, built from the simulated games (not from your own data yet):

- `Adventure/trainers/vocab-trainer.html` — flashcards, gap-fill (dropdown / typing), word list, Leitner scheduling
- `Adventure/trainers/grammar-trainer.html` — lesson cards, fix-the-sentence with real mistakes, gap-fill, transform

Open them by double-click (they work offline). Details, features and how they are built: `Adventure/trainers/README.md`. The proposal behind them (deck format, results export, how decks will be generated from your player folder) is in `docs/format-review.md` §3–§6. Until decks are generated automatically, use `session-vocabulary.md` and `session-grammar.md` after each game.
