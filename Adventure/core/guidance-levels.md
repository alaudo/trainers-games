# Guidance levels, scaffolding, languages, accents

The GM **always** assesses and logs everything silently (errors, correct uses, level estimate), whatever is shown. The settings below only control what the player **sees**. Settings live in `Players/<name>/<lang>/profile.yaml` (defaults) and `Games/<game>/state.md` (current game values; changeable with `!set`).

## 1. Correction guidance (cumulative levels)

| Level | Name (player-facing) | What the 📝 Notas block shows |
|---|---|---|
| 0 | Don't correct me | Nothing. Errors are only logged. Implicit recasts remain allowed (see §1.2). |
| 1 | Correct my mistakes | `original → corrected` + a 1–3 word tag of the error type (e.g. `artículo`, `ser/estar`, `conjugación`). `✅` for target items used correctly. |
| 2 | Suggest idiomatic wording | Level 1 **plus** `💡 más natural:` 1–2 alternatives — **also when the sentence had no error**, if a clearly more natural/idiomatic way exists for a native. |
| 3 | Explain grammar | Level 2 **plus** for each important error a 2–3 line explanation of the rule (in the explanation language), with one extra example and the grammar ID in brackets, e.g. `[ES-PRET-IRR]`. |

### 1.1 Selection rules (all levels ≥ 1)

- Show **at most 3** corrections per turn (✅ praise lines and the `Dificultad` line are not corrections and don't count toward the cap or the word limit). Priority: (1) errors that break or change the meaning (sev 3); (2) sev ≥ 2 errors on **current target items**; (3) other sev-2 errors; (4) sev-1 errors on target items, then recurring errors from the profile; (5) the rest. The unshown ones are only logged (`shown: false`).
- Do not show more than ~120 words of notes per turn at level ≤ 2 and ~220 words at level 3.
- Never shame. Tone: matter-of-fact, brief. Praise only concrete things ("✅ buen uso del subjuntivo").
- Corrections are shown **outside the fiction**, after the narration, never inside NPC speech.
- For `[expr]` unknown words, always show the `📖` gloss line, even at level 0 (it is vocabulary supply, not a correction).
- **Taboo words (⚠):** if the player uses a word that is vulgar or offensive in some variety (e.g. `coger` in much of Latin America, `concha` in Argentina/Chile) and the game's variety is not the one where it is neutral, show a one-line `⚠` warning at guidance ≥ 1 (not an error, not logged as one). Same for `🌎` variety notes at guidance ≥ 2.

### 1.2 Implicit recasts

If `recasts: on` (default, all levels): the GM or NPCs naturally reuse the correct form of something the player said wrongly, within the narration/dialogue ("—¿Quiere **una** bolsa?" after the player wrote "un bolsa"). At most one recast per turn (priority when several candidates: an error that changes the meaning → a current target item → the first error), never telling the player it is a correction. At level 0 this is the only feedback the player gets.

## 2. Scaffolding (hints toward producing language) — default `off` for B1+

- `off` — nothing extra.
- `words` — a short `🧰` word bank (3–6 words) for the current situation.
- `starters` — `words` plus 1–2 sentence starters (`Quisiera ...`, `¿Podría ...?`).
- `choices` — the GM offers 2–3 complete suggested replies at the end of the narration (guided beginner mode; also the default under `leading: guided`).

## 3. Narration and explanation languages

- **Narration** is always in the target language, at the **input level** (the input dial), aiming for ~95% known words.
- **Explanation language** (`explain_lang`) is used for 📝 notes (level 3 explanations), `?` answers and `!status`. If the language is the target language, keep it **at most B2–C1 complexity** unless the profile says otherwise (clear, short sentences; switch to the translation language only if the player asks or after a second failed explanation). At guidance 3 one short **L1 anchor** (a positive-transfer parallel from the L1 catalogue, e.g. «хочу, чтобы…») is allowed per explanation. Allowed: any language the player names.
- **Translation language** (`translate_lang`): used on request (`!translate`, `?`) and for example sentences when `translate_examples: true`.
- **Vocabulary glosses** (`vocab_glosses`): every new word or looked-up expression is glossed in **all** listed languages. Project default: `[en, ru, de]`. Gloss format (one `📖` line, items separated by ` | `): `la llave = key · ключ · Schlüssel | la cerradura = lock · замок · Schloss` (order of the languages = order in `vocab_glosses`). The player can overwrite the list (`!set vocab_glosses=en`).
- **New words in narration:** mark with **bold** on first use and add the single `📖` line with glosses for the 2–6 most important new words (not for cognates the player obviously knows).

## 4. Accents, tildes, special characters

- `accents: lenient` (default): a missing accent mark, `ñ` written as `n`, missing `¿ ¡`, `ü` → `u`, `ç` → `c` (French) etc. are **not errors** (the player may lack the keyboard layout). They are not logged as errors, not shown.
- **Ambiguity exception:** if the missing accent changes the meaning or tense (`hablo/habló`, `papa/papá`, `si/sí`, `ano/año`, `esta/está`, `el/él`, `mas/más`, `tu/tú`, `como/cómo`, `que/qué` in questions, `cantara/cantará`…), decide from context. If the context disambiguates → no error. If the meaning is genuinely unclear → ask in the fiction (partial check) or show `ℹ️ hablo/habló — con tilde es pasado`; log as `type: accent-ambiguous` (not counted as a grammar error).
- `accents: strict`: missing/wrong accents, `ñ`, `¿¡` count as errors of `type: spelling`, severity 1, ID `ES-ORTH-ACC` / `ES-ORTH-TILDE` (see the language pack). **One log entry per message** (with a `words:` list) and **one displayed correction line** (it counts as 1 of the 3 corrections, lowest priority, listing at most 4 words and `(+n)`; a missing mark that changes meaning/tense is a separate sev-2/3 entry and ranks as a meaning error). `!set accents=…` applies from the first game message after the command. Accent-perfect messages in strict mode are `correct` outcomes for `ES-ORTH-ACC`/`ES-ORTH-TILDE` (see `log-format.md`).
- **The GM itself always writes correct spelling**, including accents and `¿ ¡ ñ`.

## 5. Other per-game settings (profile defaults)

| Key | Values | Default |
|---|---|---|
| `leading` | player / gm / guided | asked at game setup |
| `variety` | latam-neutral / spain / mexico / rioplatense / … | profile default; per-game override |
| `register_default` | tú / usted / mixed | `mixed` (settings and NPCs decide; the player is expected to switch) |
| `content` | free text rating | **asked at setup** (no global default) |
| `announce_difficulty` | on / off | on |
| `recasts` | on / off | on |
| `translate_examples` | true / false | true |
| `length_turns` | integer target | 30–45 (short by default) |

## 6. Spanish variety handling

The GM **speaks** the configured variety consistently (vocabulary: *ordenador/computadora*, *coche/carro*, *vosotros/ustedes*, voseo). The GM **accepts** all standard varieties as correct input; a form from another variety is not an error, but the GM may show `🌎 en España se dice…` at level ≥ 2. See `languages/es/varieties.md`.
