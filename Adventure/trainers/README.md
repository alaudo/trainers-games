# Adventure trainers (sample build for review)

Two standalone HTML trainers that practise what you got wrong in the games. **They are prototypes built from the simulated games** (`sim-ru-b1`); the real decks will be generated from your own player folder after a game (see `../docs/format-review.md` §3–§6).

| File | What it is |
|---|---|
| `vocab-trainer.html` | Vocabulary: flashcards (direction by gap type), gap-fill with dropdown, gap-fill with free typing, mixed session, word list, Leitner boxes (1-3-7-14-30 days) |
| `grammar-trainer.html` | Grammar: lesson cards (rule, examples, Russian-interference note, your own mistakes), fix-the-sentence with your real wrong sentences, gap-fill dropdown/typing, transform |

**Open them by double-click** (no server needed). Both work offline, on desktop and phone.

## Features

- Meaning language `en / ru / de / all` (vocab), explanation language `es / en` (grammar).
- Free typing is checked **accent-insensitively by default** (ñ = n, missing ¿¡ ignored); `Strict accents` makes marks count. Typo tolerance (vocab: one letter in words of 5+ letters = "almost") — off by default in the grammar trainer, because a wrong ending is usually the mistake being practised.
- Optional read-aloud (browser speech synthesis; `es-ES` for `variety: spain`, otherwise `es-MX`).
- Progress and settings are kept only in this browser (`localStorage`, one key per player and deck).
- **Export results** (JSON, schema `adventure-trainer-results/1`) after a session, or copy it to the clipboard — drop it into the player folder / paste it into chat. This is a separate evidence channel: it never marks a word “known” in the profile by itself.
- Load another deck with *Load deck…* or by dragging a `.json` onto the page.
- Keyboard: `Space`/`Enter` reveal, `1`/`2`/`3` grade a flashcard, `Enter` next, `Ctrl+Enter` check a sentence.

## Files

```
sample-decks/vocab.sample.deck.json      22 words from the three simulated games (44 gap-fill sentences)
sample-decks/grammar.sample.deck.json    12 grammar elements, 52 exercises (17 are the learner's real wrong sentences)
src/common.js  common.css  vocab.js  grammar.js   the engines (no dependencies, no innerHTML)
build_trainers.py                        engine + deck -> standalone HTML (validates the deck first)
```

Rebuild: `python build_trainers.py` (or `--vocab my.deck.json --grammar my.deck.json --out some/folder`). Deck schemas: see the two sample files (`adventure-vocab-deck/1`, `adventure-grammar-deck/1`).

## Status / what is still a prototype

- Decks are **hand-authored samples**; there is no `build_decks.py` yet (the plan: scripts compute status/history from `log.md`, the GM writes the exercises in a post-session step — see `docs/format-review.md` §3).
- No results import yet (`import_results.py`), no spaced-review sharing between devices.
- Not yet reviewed by you — layout, wording and exercise types are the thing to review.

