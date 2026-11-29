# Langbooks — Multi-Chapter Book Workshop

This project is a book-writing workspace. Each book lives in its own subfolder. Books come in three types:

1. **Standard books** — fiction authored in English, optionally translated.
2. **Language-immersion books** — multilingual diary novels where prose shifts from L1 to L2.
3. **Detective-textbook books** — didactic detective fiction where mysteries teach technical subjects.

Global book settings always live in a language-neutral `plot/` folder.

## Project Structure

### Standard book (created by `new-book`, optionally translated by `book-translate`)

```
langbooks/
├── .claude/                          # Skills & agents
└── <book-folder>/                    # One folder per book
    ├── plot/                         # Global, language-neutral source of truth
    │   ├── book.yaml                 # Settings: title, genre, POV, style guide, languages list
    │   ├── protagonists.md           # Cast: traits, kinship, relationships, per-character arcs
    │   ├── locations.md              # Settings and their significance
    │   ├── arcs.md                   # Over-arching, main, multi-chapter, and chapter-level arcs
    │   └── historical-events.md      # Optional: real or in-world events shaping the story
    ├── en/                           # English prose (source)
    │   ├── chapters/
    │   │   ├── chapter_01.md
    │   │   └── ...
    │   └── consistency-report.md     # Post-writing review
    └── <lang>/                       # One folder per translation (fr, es, ja, …)
        ├── plot/                     # Translation-specific files ONLY (no duplicates of global plot/)
        │   ├── memory.md             # Named-entity glossary EN → target language
        │   └── notes.md              # Optional local translator instructions / overrides
        ├── chapters/
        │   ├── chapter_01.md
        │   └── ...
        └── translation-report.md     # Optional post-translation review
```

### Language-immersion book (created by `language-immersion`)

A diary-format bilingual novel; prose lives in a single `diary/` folder because each chapter is intentionally a mix of two languages, shifting from L1 to L2 across the book.

```
<book-folder>/
├── plot/                             # Global design (same as above) plus:
│   ├── book.yaml                     # Includes type: language-immersion, languages.L1, languages.L2
│   ├── protagonists.md
│   ├── locations.md
│   ├── arcs.md                       # Includes the language-acquisition arc as a main thread
│   ├── historical-events.md          # Optional
│   ├── language-progression.md       # Per-chapter L1/L2 curve, code-switching policy, glossing strategy
│   ├── language-curriculum.md        # Cumulative per-chapter vocabulary, grammar, expression plan
│   └── l1-interference.md           # L1→L2 negative transfer errors & positive transfer per chapter
└── diary/
    ├── chapters/
    │   ├── chapter_01.md
    │   └── ...
    └── consistency-report.md
```

### Detective-textbook book (created by `detective-textbook`)

A series of detective stories where each mystery teaches a technical subject. Each chapter produces three files: the story, a companion study guide, and exercises. Supports LaTeX formulas, diagrams, and code.

```
<book-folder>/
├── plot/                               # Book design
│   ├── book.yaml                       # Settings: title, subject, type: detective-textbook
│   ├── protagonists.md                 # The detective pair (Sherlock-Watson analogues)
│   ├── subject-map.md                  # Curriculum: what each chapter teaches, prerequisites, mystery hooks
│   └── arcs.md                         # Optional: overarching mystery arc, Watson's growth
├── chapters/
│   ├── chapter_01.md                   # The mystery story (~10K words, with LaTeX/code/diagrams)
│   ├── chapter_01_guide.md             # Companion study guide (definitions, formulas, worked examples)
│   ├── chapter_01_exercises.md         # Thinking exercises + project suggestions
│   ├── chapter_02.md
│   ├── chapter_02_guide.md
│   ├── chapter_02_exercises.md
│   └── ...
├── interactive/
│   ├── build-reader.py                 # Builds standalone HTML with MathJax, search, index
│   └── <bookname>.html                 # Output: self-contained interactive reader
├── build_epub.py                       # EPUB builder with math support
└── consistency-report.md
```

## Conventions

- **All global book settings live under `<book-folder>/plot/`.** The standard set is `book.yaml` plus design files. Standard books use `protagonists.md`, `locations.md`, `arcs.md`, and optionally `historical-events.md`. Language-immersion books add `language-progression.md`, `language-curriculum.md`, `l1-interference.md`. Detective-textbook books use `protagonists.md`, `subject-map.md`, and optionally `arcs.md`. These are language-neutral and never duplicated per language.
- A language folder for a **standard book** contains only what is language-specific: the chapters in that language, an optional report, and — for translations — a `plot/` subfolder holding `memory.md` (named-entity glossary) and optional `notes.md` (local translator instructions). The English source folder `en/` does not need a `plot/` subfolder.
- A **language-immersion** book uses a single `diary/` folder for its multilingual prose. It is not compatible with `book-translate`.
- A **detective-textbook** book uses a single `chapters/` folder. Each chapter produces three files: `chapter_NN.md` (story), `chapter_NN_guide.md` (study guide), `chapter_NN_exercises.md` (exercises). It may be translated via `book-translate`.
- The user reviews and approves all files under `plot/` before any chapter is written, and reviews and approves a language's `plot/memory.md` before any chapter is translated into that language.
- Chapters are written as Markdown files in `<book-folder>/<lang>/chapters/` (standard) or `<book-folder>/diary/chapters/` (language-immersion).
- Chapter filenames use zero-padded numbers: `chapter_01.md`, `chapter_02.md`, etc., and match across languages for standard books.
- Consistency / translation reports are generated after writing or translating.

## Skills

- **`new-book`** — Create a new standard book in English, from interview through scaffolding, parallel chapter writing, and consistency review. Populates `<book-folder>/plot/` (global settings) and `<book-folder>/en/` (English prose).
- **`book-translate`** — Add one or more language translations to a finished standard book. Builds a `<lang>/plot/memory.md` glossary per target language (user-reviewed), then translates chapters in parallel into `<lang>/chapters/`. Never touches the global `plot/` or `en/`. Not compatible with language-immersion books.
- **`language-immersion`** — Create a bilingual diary-format novel where the protagonist's prose gradually shifts from L1 to L2 across the book, giving the reader natural progressive exposure to the new language. Adds `plot/language-progression.md` and `plot/language-curriculum.md` to the standard design set and writes prose into `diary/chapters/`.
- **`detective-textbook`** — Create a detective-format didactic book where each chapter is a mystery solvable only through domain knowledge. A Sherlock-Watson pair investigates — Watson reasons incorrectly (student misconceptions), Sherlock explains every step (the teaching moment). Each chapter produces a story, companion study guide, and exercises. Supports LaTeX, diagrams, and code. Uses `plot/subject-map.md` for curriculum planning.
- **`immersion-reader`** — Build an interactive standalone HTML reader (`<bookname>.html`) for a language-immersion or detective-textbook book. Triggered by asking for a "sneak peek" or "interactive reader."
- **`book-publish`** — Generate EPUB/FB2 export scripts via Calibre.
- **`adventure`** — Language-learning text adventure (game master). Entry point for `Adventure/` (core rules, language packs, settings, players, games). Works in Copilot and Claude Code.

## Writing Guidelines

- When writing prose, prioritize literary quality, vivid characterization, and narrative tension.
- Dialogue should feel natural and reveal character.
- Show, don't tell.
- When translating, preserve the author's voice and structure; never silently invent renderings of named entities — flag them for the user via the translator-notes mechanism described in the `book-translate` skill.
- When writing language-immersion prose, subtlety is the highest virtue: language learning happens "by the way" inside emotional and dialogue moments, never as exercises, lists, or grammar explanations.
- When writing detective-textbook prose, the mystery must work AS a mystery — the reader should want the answer. Watson's errors must be plausible student misconceptions. Sherlock's explanations must be complete chains of reasoning. Technical accuracy is paramount — every formula, code snippet, and deduction must be correct. LaTeX formulas and code appear naturally within dialogue and narration, not as inserted asides.

## Image and GPU Asset Policy

- **Limit local image copies to 50 files max.** Small batches (up to 50 images) may be copied locally for post-processing or embedding. If a task requires copying more than 50 images, ask the user for explicit approval before proceeding. If it exceeds 200 images, do not copy them locally — find a different approach (e.g., build on the GPU side, use relative paths, or process in-place).
- **Build artifacts with relative image paths when possible.** When building HTML readers, EPUBs, or other artifacts that reference images, prefer relative paths (e.g., `<book>-images/ch01_s01.webp`) so images resolve correctly when the artifact is placed alongside the image folder on the GPU machine.
- **Copy finished artifacts TO the GPU machine**, not images FROM it. Use `backup-artifacts.ps1` or manual copy to place the built HTML/EPUB into the GPU's artifact tree at `Z:\GPU\artefacts\fiction\<category>\<book>\`.
- **SVG vector diagrams are an exception** — small hand-crafted SVGs (e.g., `occams-razor/interactive/figures/`) may live locally since they are authored here, not generated on the GPU.
- **Post-processing (PNG to WebP) runs on the GPU side.** If a conversion step is needed, script it to execute on the GPU machine rather than copying PNGs locally for conversion.

## Publishing to Bingdat Servers

Servers with "bingdat" in their hostname (e.g., `bingdataz1.corp.ms`) run a server-side HTML rewriter that scans the **raw text** of every `.html` response for structural HTML tags — `<head>`, `</head>`, `<body>`, `</body>`, etc. — and injects scripts (jQuery, PageManager, CSS) at those positions. This happens even inside `<script>` blocks, because the rewriter does raw text matching, not DOM-aware parsing.

### Two-layer defense

Both layers are needed. Each addresses a different injection mechanism on bingdat servers.

**Layer 1 — `<!-- PageManager.js -->` comment in `<head>`:**
Adding this exact HTML comment as the first child of `<head>` tells the server's PageManager injector that scripts are already present. This suppresses injection of jQuery, PageManager.js, dataTables, CSS links, and other boilerplate into `<head>`. Without this, the server prepends ~6 external scripts and 4 CSS links.

```html
<head>
<!-- PageManager.js -->
<meta charset="UTF-8">
```

**Layer 2 — `\x3c` escaping in inline `<script>` content:**
A second, independent rewriter (the auth/session-renewal injector) scans the **entire `<body>`** for structural HTML tags — including inside `<script>` blocks. If inline JavaScript contains string literals like `'<head></head><body>'` (common in DOMPurify/Mermaid) or regexes like `/<script(?=\s|>)/` (Highlight.js), this rewriter finds those bytes and injects code in the middle of the JavaScript, breaking it.

Fix: replace `<` with the JS hex escape `\x3c` in any structural tag inside inline scripts:

```python
import re
safe = re.sub(r'<(/?(?:head|body|html|script))', r'\\x3c\1', content, flags=re.IGNORECASE)
```

This is safe because:
- **In JS strings and regexes:** `\x3c` === `<` (standard hex escape)
- **Overhead is negligible:** ~11 replacements, +33 bytes on an 18 MB file
- **Works identically on normal servers:** `\x3c` is standard JavaScript

### Server variants

| Server | `<!-- PageManager.js -->` | `\x3c` escaping | Notes |
|--------|:---:|:---:|---|
| `bingdataz1.corp.ms` | Suppresses `<head>` injection | Required (body scanner active) | Both layers needed |
| `bingdash.corp.ms` | Suppresses all injection | Not needed | Comment alone is sufficient |
| Normal web servers | Ignored (harmless comment) | Not needed | Both are no-ops |

### Deployment

- **UNC path for file upload:** `//bingdataz1-vm.corp.ms/Dashboards/DrShawn/<filename>`
- **Public URL:** `https://bingdataz1.corp.ms/Dashboards/DrShawn/<filename>`
- All three detective-textbook `build-reader.py` files apply both layers.
- When building **any** standalone HTML artifact that may be hosted on a bingdat server, apply both layers.

## Task Completion Notifications

After completing significant multi-step work (chapter writing, book translation, HTML/game builds, image prompt generation, consistency reviews — anything that took more than ~2 minutes of agent work), automatically invoke the `task-report` skill to send a brief summary to Telegram and schedule follow-up monitoring. Do not call it for trivial responses, small edits, or status checks.

## Artifact Delivery

After generating or rebuilding any **publishable artifact** — a file intended for the user to read, play, or review — follow this sequence:

1. **Sync to GPU** — invoke the `backup-artifacts` skill to copy the artifact to the GPU machine (`\\tsclient\F`). Note whether the sync succeeded or failed.
2. **Send to Telegram** — invoke the `telegram-send` skill to deliver the artifact to the artifacts chat (@Klod26Bot). Include the sync status in the caption:
   - Success: append `🟩 GPU sync OK` to the caption
   - Failure: append `🟥 GPU sync failed: <reason>` to the caption

This applies to all workflows in this workspace:

- **Books:** EPUB files, interactive HTML readers
- **Games:** `untangle.html` or other game HTML files (only after a meaningful rebuild, not after minor CSS tweaks)
- **Trainers:** German language trainer HTML files (TeKaMoLo, gender, plural, article, vocabulary)
- **Detective-textbook:** Interactive reader HTML, EPUB
- **Any other format** intended to be read by the user (not builder scripts, not intermediate JSON, not YAML source files)

Do NOT send/sync: brainstorm HTML files (`.superpowers/`), build scripts, config files, YAML scenarios, `game-data.json`, prompt JSON files, or any input/intermediate files.

## Unattended Mode

At the start of every session, check `~/.claude/channels/telegram/unattended.json`. If `enabled` is `true`, unattended mode is active. When it is active:

1. **Task completion** — After finishing significant work, send the completion report to Telegram via the MCP reply tool (`mcp__plugin_telegram_telegram__reply`, chat_id `399432517`). Include:
   - What was done (bullet points)
   - Files modified
   - Any decisions pending

2. **Questions** — When you need to ask the user something (AskUserQuestion, clarification, approval gates), ALSO send the question to Telegram with the options listed. Format:
   ```
   ❓ Question: <the question>
   Options:
   1. <option A>
   2. <option B>
   3. <option C>
   Reply with a number or your own answer.
   ```
   Then schedule a check at +5 minutes (CronCreate, one-shot) to look for a Telegram reply. If a reply arrives, use it as the answer and continue.

3. **Errors/blockers** — If something fails and you can't proceed, send the error to Telegram:
   ```
   🟥 Blocked: <what happened>
   Need: <what you need from the user>
   ```

4. **Do NOT spam** — Only send messages for the three cases above. Do not forward every intermediate step, debug output, or status update.

The `unattended` skill toggles this mode on/off and manages the state file. The Telegram MCP reply tool talks to @KlodMessengerbot (the messenger bot), NOT @Klod26Bot (the artifacts bot).
