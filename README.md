# Trainers and Games

Standalone language trainers (single-file HTML apps with local assets) for German and Spanish practice.

## Available Trainers

| Trainer | Language | Focus | Direct link |
|---|---|---|---|
| Artikel Trainer | German | Articles and cases in context | [german-trainers/artikel-trainer/artikel-trainer.html](german-trainers/artikel-trainer/artikel-trainer.html) |
| Genus Trainer | German | Noun gender (`der`/`die`/`das`) | [german-trainers/genus-trainer/genus-trainer.html](german-trainers/genus-trainer/genus-trainer.html) |
| Plural Trainer | German | Plural forms (regular + irregular) | [german-trainers/plural-trainer/plural-trainer.html](german-trainers/plural-trainer/plural-trainer.html) |
| TeKaMoLo Trainer | German | Word-order practice (Te-Ka-Mo-Lo) | [german-trainers/tekamolo-trainer/tekamolo-trainer.html](german-trainers/tekamolo-trainer/tekamolo-trainer.html) |
| Wortschatz Trainer | German | Vocabulary training | [german-trainers/wortschatz/wortschatz.html](german-trainers/wortschatz/wortschatz.html) |
| Dialog Trainer | Spanish | Dialog/comprehension practice | [spanish-trainers/dialog-trainer/dialog-trainer.html](spanish-trainers/dialog-trainer/dialog-trainer.html) |
| Dialog Trainer (Standalone) | Spanish | Standalone dialog build | [spanish-trainers/dialog-trainer/dialog-trainer-standalone.html](spanish-trainers/dialog-trainer/dialog-trainer-standalone.html) |
| Adventure Vocabulary Trainer (sample) | Spanish | Flashcards + gap-fill from the Adventure game (prototype) | [Adventure/trainers/vocab-trainer.html](Adventure/trainers/vocab-trainer.html) |
| Adventure Grammar Trainer (sample) | Spanish | Lessons, fix-your-mistakes, gap-fill from the Adventure game (prototype) | [Adventure/trainers/grammar-trainer.html](Adventure/trainers/grammar-trainer.html) |
| Verbos Trainer | Spanish | Spanish verb practice | [spanish-trainers/verbos-trainer/verbos-trainer.html](spanish-trainers/verbos-trainer/verbos-trainer.html) |
| Expresiones Trainer | Spanish | Fixed expressions and colloquial phrases (TOP-5000): insert the right expression in the right form | [spanish-trainers/expresiones-trainer/expresiones-trainer.html](spanish-trainers/expresiones-trainer/expresiones-trainer.html) |

## Adventure (language-learning game master)

A text adventure where the AI is the game master and you must use the target language (primarily Spanish) to reach the goal. It tracks your strengths and gaps, logs every turn, and produces annotated sessions, vocabulary/grammar lists and a player profile. Start with the `adventure` skill (`.claude/skills/adventure/SKILL.md`); how to play: [`Adventure/HOW-TO-PLAY.md`](Adventure/HOW-TO-PLAY.md); everything lives in [`Adventure/`](Adventure/README.md). Trainer HTML pages for the generated vocabulary/grammar lists are planned (`Adventure/trainers/`).

## Run Locally

From repository root:

```powershell
python -m http.server 8000
```

Then open any trainer via:

`http://127.0.0.1:8000/<path-to-html>`

Example:

`http://127.0.0.1:8000/german-trainers/tekamolo-trainer/tekamolo-trainer.html`

## Public-Repo Readiness

- Trainers are static HTML/CSS/JS and can be hosted on any static host (GitHub Pages, Netlify, etc.).
- German trainers include PWA assets (`manifest.webmanifest` + `sw.js`) in each trainer folder.
- No build step is required for normal usage.
