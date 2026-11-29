# Player commands

The player types normal text (the in-game action or speech) or one of the commands below. Commands never advance game time unless stated.

## `?expr` — "I don't understand this" (receptive gap)

- Syntax: a message starting with `?` followed by the expression: `?llave inglesa`, `?(se me cayó)`. Parentheses are optional. Several in one message: `?(llave) ?(cerradura)`.
- A Spanish question mark inside normal text (`¿Dónde está?`) is **not** a command. Only a `?` at the very start of the message (or at the start of a line) counts.
- Effect: **time is frozen**. The GM does not react in the fiction. Answer in a `📚` block, in the player's explanation language and guidance depth:
  - meaning (glossed in the profile's `vocab_glosses`, default en + ru + de), part of speech/gender for nouns, register,
  - how it is used here (1 short note) and 1–2 example sentences (with translation per profile),
  - for a grammar question (`?(por qué "estuvo"?)`) explain the rule briefly, linked to the grammar ID.
- Log: a `lookup` event (see `log-format.md` §2.3), kind `word | phrase | grammar`. It is a **receptive gap** — unless the player had already produced that item correctly earlier in the same game (kind `confirm`: not a gap).
- If the message contains `?...` lookups **and** other text on later lines, answer the lookups first (events `E<N>.<k>`), then process the rest as a normal turn (whose `**Player:**` field holds the whole message).

## `[expr]` — "I don't know this in the target language" (productive gap)

- Syntax: the player writes the unknown part in another language inside square brackets within an otherwise Spanish sentence: `Abro la puerta con la [key]`, `Quiero [to exchange] esta camisa`. Any language is allowed (English, Russian, German...).
- The action **still happens** in the fiction (decision D6). The GM:
  1. continues the story normally (recasting the correct Spanish naturally in the narration or NPC speech — at every guidance level),
  2. adds a short note (shown at guidance ≥ 1, and always as a `📖` gloss line): `[key] → la llave`,
  3. logs a **productive gap** (`unknown` entry: the L1 text, the Spanish supplied, lemma, POS, gender),
  4. makes the player reuse the item later (recycling, see `gm-rules.md` §9).
- A message written **entirely** in another language is handled the same way: the action happens, the GM models the Spanish version of the **gap chunks only** (`💬 En español: ...`; not a full utterance that would satisfy a pending check's `requires`), logs the gaps, and resolves any check that the action triggers as `fail` (the communicative attempt was not in the target language; one retry allowed, see `gm-rules.md` §7). The turn counts as `communicative: fail` for adaptation.

## `!` commands

| Command | Effect |
|---|---|
| `!hint` | Time frozen. **Out-of-fiction GM nudge** toward the goal (no solution), plus 1–3 useful words/phrases; it never executes the player's action and never advances a puzzle rung by itself. A **language nudge** is allowed when the obstacle is linguistic. Counts as a support event. Cost: none by default — a setting may charge a resource (`hint_cost`, e.g. one hint token). (In-fiction hint requests to an NPC are handled by the setting's own rules and checks.) Logged as event `hint`. |
| `!translate` | Time frozen. Translate the last GM narration (or `!translate <text>` / `!translate <lang>` for a specific text/language) into the profile's translation language. Logged as `lookup` kind `translate`. |
| `!status` | Time frozen. Full status: location, inventory, meters, goals (interim/final), bonus quests (visible ones), difficulty dials, language XP/streak, current settings. Never reveal hidden targets or secrets. |
| `!pause` | Save and stop. GM rewrites `state.md` (status: paused, narrative summary, next hook), appends a `pause` event, confirms the game folder path, and says how to resume. |
| `!end` | Finish the game now (abandon or conclude early). Run the post-session pipeline (`post-session.md`). Final goal not reached → ending `abandoned`. |
| `!set key=value` | Change a setting mid-game (see list below). Takes effect with the **first game message after the command** (log `from_turn: N`); logged as `settings_change`. Without arguments: show settings. |
| `!easier` / `!harder` | Shift both difficulty dials by one step (input narration level and check strictness). Effective from the next game message; overrides auto-adjustment for the next 5 turns. Logged as `difficulty_manual`. |
| `!games` | List the player's games (from `Games/*/state.md` front matter with `player: <name>`): setting, status, turn and `updated`, most recently updated first. |
| `!save-setting` | Promote the current (custom) game setting into `Adventure/settings/` as a reusable template (language-neutral; secrets stay GM-only). |
| `!checks` | Show all language checks made so far (id, DC, result, reason). |

### `!set` keys

`guidance` (0–3), `scaffold` (off | words | starters | choices), `explain_lang` (es | en | ru | de | ...), `translate_lang`, `vocab_glosses` (comma list, e.g. `en,ru,de`), `variety` (e.g. `latam-neutral | spain | mexico | rioplatense | ...`), `accents` (lenient | strict), `recasts` (on | off), `leading` (player | gm | guided), `difficulty` (-2..+2), `content` (rating text), `announce_difficulty` (on | off).

Whether a key is stored only for the game or also in the player profile: `!set` changes the **current game**; `!set --profile key=value` also updates `profile.yaml`.

## Ambiguity rules

- Every command and lookup is logged as an event (`log-format.md` §2.3): `lookup`, `hint`, `status`, `checks`, `games`, `settings_change`, `difficulty_manual`, `save_setting`, `pause`, `resume`, `end`. `!translate` is a `lookup` with `kind: translate`. Events never advance game time.
- A message that starts with `?` or `!` is a command. Everything else is an in-game action/speech.
- Out-of-fiction questions in plain words ("how do you say ...", "I don't understand the last sentence") are treated as `?` (lookup) or `!translate`, whichever fits, and time stays frozen.
- If the player's text is unintelligible, do not guess silently: in the fiction have the NPC/narrator ask for clarification (this is a partial/failed check, not a frozen-time lookup), unless it is clearly a typo.
