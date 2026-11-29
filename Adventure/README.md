# Adventure — a language-learning game master

A text adventure where the AI is the narrator / game master and **you must use the target language to get along and reach the goal**. While you play, the GM silently tracks your strengths and gaps; afterwards it produces an annotated session, vocabulary and grammar lists and updates your player profile. Primary language: Spanish. The core is language-agnostic (see `languages/`).

Start playing: open a new chat and say e.g. *"adventure"*, *"play Adventure"*, *"juguemos"* — the skill `.claude/skills/adventure/SKILL.md` takes over. **Full quick start: [HOW-TO-PLAY.md](HOW-TO-PLAY.md).**

## Layout

```
Adventure/
  README.md
  core/                       Rules the GM follows (language-agnostic)
    gm-rules.md               Turn loop, turn layout, leading modes, language checks, adaptation, recycling
    commands.md               ?expr  [expr]  !commands
    guidance-levels.md        Correction levels 0-3, scaffolding, translation/explanation languages, accents
    assessment-rubric.md      Silent per-turn rating, evidence -> level rules
    log-format.md             Game folder files, log.md, state.md (PROVISIONAL)
    post-session.md           End-of-game pipeline and output files (PROVISIONAL)
  languages/
    es/                       Spanish pack: syllabus (grammar IDs + CEFR), varieties, typing (accents)
    l1/                       Learner-L1 interference catalogues (ru)
  settings/                   Reusable language-neutral game templates (GM-only, contain secrets)
  docs/format-review.md       Design review after the simulated games: findings, trainer/report format proposals, open decisions
  Players/<name>/<lang>/      profile.yaml, grammar.md, vocabulary.md   (one folder per player and language)
  Games/<yyyy-mm-dd>_<name>_<slug>/    One folder per game (an "instance" of a setting)
  trainers/                   Sample vocabulary + grammar HTML trainers (prototypes built from the simulated games; open by double-click)
```

All file and folder names are Latin-only (no Cyrillic, no accents). Player data (profiles, logs) is committed to the repo.

## Key ideas

- **Language as dice.** Key actions need a message at a minimum CEFR level; below it the story goes sideways (fail-forward, never game over). Results are shown: `🎲 Language check (B1): passed / partial / failed`.
- **Raw log is the source of truth.** The GM appends a structured record every turn; annotated session, lists, trainer decks and reports are derived views and can be regenerated.
- **Resumable.** Several games can be in progress for days or weeks; `state.md` + `log.md` are enough to continue in a fresh chat.
- **Configurable per player and per game:** guidance level, explanation/translation languages, vocabulary glosses (default en + ru + de), Spanish variety, accent strictness, content rating, length, leading mode.

## Status

Skill v0.4 (provisional formats; revised after three simulated games — see [`docs/format-review.md`](docs/format-review.md)). `Players/sim-ru-b1/` and the three games in `Games/` are **simulation sample data** (synthetic learner), not a real player. Two **prototype trainers** (`trainers/vocab-trainer.html`, `trainers/grammar-trainer.html`) are built from that sample data for design review; generating decks automatically from a player folder is not implemented yet.
