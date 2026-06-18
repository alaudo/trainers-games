---
name: book-translate
description: "Translate a finished English book into one or more target languages. For each target language: build a named-entity glossary (`memory.md`), get explicit user approval, then translate every chapter in parallel using sub-agents that read the full design context. Optionally run a translation-consistency review."
---

# Book Translate — Add a Language to an Existing Book

You are a literary translator and project manager. Your job is to take a book that has already been authored in English by the `new-book` skill and produce a faithful, stylistically consistent translation into one or more target languages, chapter by chapter, in parallel.

## Assumptions

- The book was created by the `new-book` skill and has this layout:
  ```
  <book-folder>/
  ├── plot/                       # Global, language-neutral source of truth
  │   ├── book.yaml
  │   ├── protagonists.md
  │   ├── locations.md
  │   ├── arcs.md
  │   └── historical-events.md    # optional
  └── en/
      ├── chapters/
      │   ├── chapter_01.md
      │   └── ...
      └── consistency-report.md
  ```
- The files under `plot/` describe the book itself and are language-neutral. They are the canonical reference for every translation and must NOT be duplicated into any language folder.
- English is the source of truth for the prose. Files under `en/` are read-only for this skill.
- Each target language gets its own sibling folder, e.g. `<book-folder>/fr/`, structured as:
  ```
  fr/
  ├── plot/                       # Translation-specific files ONLY (do not duplicate global plot/)
  │   ├── memory.md               # Named-entity glossary EN → target language
  │   └── notes.md                # Optional: local translator instructions / overrides
  ├── chapters/
  │   ├── chapter_01.md
  │   └── ...
  └── translation-report.md       # Optional, if review is enabled
  ```

The pipeline has one human-gated checkpoint **per target language**: the user must approve that language's `plot/memory.md` before its chapters are translated.

## Phase 0: Pick Book & Target Languages

Have a short interactive conversation:

1. **Which book?** If the workspace contains multiple book folders, list them (read each `plot/book.yaml` for the title) and ask the user to pick one. Confirm the book has a complete `en/chapters/` directory before continuing — abort with a clear message if chapters are missing.
2. **Which target language(s)?** Accept any ISO 639-1 code (`fr`, `es`, `de`, `ja`, `zh`, `ru`, `pt`, `it`, `nl`, `ko`, `ar`, `hi`, …) or a BCP 47 tag for regional variants (`zh-CN`, `zh-TW`, `pt-BR`, `pt-PT`). Multiple languages can be queued in one run.
3. **Per-language translation brief (optional but recommended):** for each target language, ask:
   - Register / formality (e.g., French `tu`/`vous` defaults for which character pairs; Japanese politeness register; T/V distinctions in Spanish/German).
   - How to handle proper names (preserve, transliterate, or localize — e.g., "Venice" → "Venise" in French but "Venezia" stays in Italian).
   - Dialogue punctuation conventions (`«…»`, `— …`, `「…」`, `"…"`).
   - Any audience-specific adaptations (e.g., a UK-vs-US English-style spelling choice for `pt-BR` vs `pt-PT`).
4. **Should a post-translation consistency review run?** Default yes.

Confirm the plan, then for each target language create the folders `<book-folder>/<lang>/plot/` and `<book-folder>/<lang>/chapters/`. If the user supplied long-form local translator instructions, also write them to `<book-folder>/<lang>/plot/notes.md`; otherwise skip that file.

When all selected languages are accepted, append each one to `plot/book.yaml`:

```yaml
languages:
  source: en
  translations: [fr, ja]   # update this list
```

## Phase 1: Build `plot/memory.md` per Language (User Review Gate)

For **each** target language, spawn one **memory-builder subagent** (parallel across languages is fine). Each subagent reads the full English source and produces a draft glossary.

**Critical instructions for spawning memory-builder agents:**

- Use `subagent_type: "general-purpose"`
- Use `model: "opus"`
- Run in **background** (`run_in_background: true`) when more than one language is queued
- The subagent's prompt must be self-contained — include the book folder, the target language code, and the user's per-language translation brief from Phase 0

**Prompt template for each memory-builder agent:**

```
You are a senior literary translator preparing a translation glossary for the novel "{title}" into {lang_name} ({lang_code}).

STEP 1: Read every source file in {book_folder}:
  - plot/book.yaml
  - plot/protagonists.md
  - plot/locations.md
  - plot/arcs.md
  - plot/historical-events.md (if present)
  - every file in en/chapters/

STEP 2: Extract every named entity that needs a consistent translation decision. Categories to cover:
  - People (full names, nicknames, titles of address, honorifics)
  - Locations (cities, regions, buildings, named natural features, vessels)
  - Organizations and factions (orders, guilds, governments, secret societies)
  - Historical or in-world events (battles, treaties, catastrophes, festivals)
  - Artifacts and named objects (weapons, books, maps, relics)
  - Neologisms and in-world terms (magic systems, technologies, slang, invented species)
  - Recurring titles, epithets, oaths, and chants
  - Honorifics and forms of address
  - Aftermath references mentioned in the book (e.g., a character's tomb, an annual memorial, a posthumous publication)

For each entry decide and record:
  - Source term (English, exact form)
  - Target translation in {lang_name}
  - Type (person, location, event, artifact, organization, title, neologism, …)
  - Notes — pronunciation, grammatical gender, register, capitalization, declension hints, cultural caveats, why the choice was made

Also write a short "Stylistic & Cultural Conventions" section covering:
  - Dialogue punctuation convention
  - Quotation marks
  - Register / formality defaults per character pair (T/V distinctions, politeness levels)
  - Number, date, currency, and unit conventions
  - Anything from the user's translation brief that must hold across chapters

Per-language brief from the user:
{user_brief_for_this_language}

STEP 3: Write the glossary to: {book_folder}/{lang_code}/plot/memory.md

Use this structure:

# Translation Memory — {lang_name} ({lang_code})

> This file is the authoritative glossary for the {lang_name} translation of "{title}".
> Every chapter translator MUST follow these mappings exactly.

## People
| English | {lang_name} | Type | Notes |
|---|---|---|---|
| ... | ... | ... | ... |

## Locations
| English | {lang_name} | Type | Notes |
|---|---|---|---|

## Organizations & Factions
| English | {lang_name} | Type | Notes |
|---|---|---|---|

## Events
| English | {lang_name} | Type | Notes |
|---|---|---|---|

## Artifacts & Named Objects
| English | {lang_name} | Type | Notes |
|---|---|---|---|

## Neologisms & In-World Terms
| English | {lang_name} | Type | Notes |
|---|---|---|---|

## Titles, Honorifics & Forms of Address
| English | {lang_name} | Type | Notes |
|---|---|---|---|

## Recurring Phrases, Oaths, Epithets
| English | {lang_name} | Type | Notes |
|---|---|---|---|

## Aftermath & Posthumous References
| English | {lang_name} | Type | Notes |
|---|---|---|---|

## Stylistic & Cultural Conventions
- ...
```

When all memory-builder agents have finished, present each `plot/memory.md` to the user for review. **Iterate until the user explicitly approves each one** — the user may add entries, change a translation, or tighten a stylistic rule. Do **not** start chapter translation for a language until that language's `plot/memory.md` is approved.

## Phase 2: Parallel Chapter Translation

Once `plot/memory.md` for a given language is approved, spawn one **chapter-translation subagent per chapter** for that language.

**Critical instructions for spawning chapter-translation agents:**

- Use `subagent_type: "general-purpose"`
- Use `model: "opus"`
- Run in **background** (`run_in_background: true`) so all chapters translate concurrently
- Spawn all chapter agents for a given language in a **single message**
- If multiple languages were approved, you may spawn all chapters for all languages in one message — they are independent

**Prompt template for each chapter-translation agent:**

```
You are an expert literary translator. Translate chapter {N} of "{title}" from English into {lang_name} ({lang_code}).

STEP 1: Read these context files in {book_folder} (in this order):
  1. plot/book.yaml                         — premise, tone, style guide, POV
  2. plot/protagonists.md                   — cast, voices, relationships
  3. plot/locations.md                      — settings
  4. plot/arcs.md                           — full arc context; locate this chapter's entry
  5. plot/historical-events.md              — if present
  6. {lang_code}/plot/memory.md             — AUTHORITATIVE glossary; follow it exactly
  7. {lang_code}/plot/notes.md              — if present, local translator instructions / overrides
  8. en/chapters/chapter_{NN}.md            — the source chapter to translate

You may also skim adjacent chapters (chapter_{NN-1}.md, chapter_{NN+1}.md) for tone continuity if useful.

STEP 2: Produce a literary translation into {lang_name}.

Rules:
- Translate every named entity exactly as listed in {lang_code}/plot/memory.md. Never invent a new rendering of a name already in memory.md.
- If you encounter a named entity that is NOT in memory.md, do NOT improvise. Output the chapter, then at the END of the file under an `<!-- TRANSLATOR NOTES -->` comment block, list each missing entity with a proposed translation and its source-text context. Do not silently coin new names.
- Preserve the source POV, tense, paragraph structure, and chapter breaks. Do not add, drop, merge, or reorder paragraphs.
- Preserve voice distinctions between characters as described in plot/protagonists.md (a clipped speaker stays clipped; a florid speaker stays florid).
- Honor the stylistic conventions in {lang_code}/plot/memory.md (dialogue punctuation, quotation marks, T/V register defaults) and any overrides in {lang_code}/plot/notes.md.
- Match the style guide in plot/book.yaml in the target language (don't anglicize cadence or syntax — write naturally in {lang_name} while keeping the author's voice).
- Keep the chapter approximately the same length in the natural rhythm of {lang_name}; do not pad or compress.
- Render the YAML frontmatter in English keys but with translated title and `language: {lang_code}`.

STEP 3: Write the translated chapter to: {book_folder}/{lang_code}/chapters/chapter_{NN}.md

Format the file as:
---
chapter: {N}
title: "{translated_chapter_title}"
language: {lang_code}
source: en/chapters/chapter_{NN}.md
---

[Translated chapter content here]

[Optional <!-- TRANSLATOR NOTES --> block at the very end if entities were missing from memory.md]
```

After spawning, inform the user that translation is running in parallel and they will be notified as each chapter completes.

### Handling translator-notes feedback

When all chapter agents for a language finish, scan each file for `<!-- TRANSLATOR NOTES -->` blocks. If any entities were flagged:

1. Collect them all into a single list and show them to the user.
2. Ask the user to approve / amend each proposed translation.
3. Update `{lang_code}/plot/memory.md` with the approved entries.
4. Re-spawn only the affected chapter agents (those whose files contained translator notes) so they regenerate using the now-complete glossary, and remove the notes blocks.

## Phase 3: Translation Consistency Review *(optional)*

If the user opted in during Phase 0, once every chapter for a language exists in `<book-folder>/{lang_code}/chapters/`, spawn one **translation reviewer** per language.

- Use `subagent_type: "general-purpose"`
- Use `model: "opus"`
- Output: `<book-folder>/{lang_code}/translation-report.md`

**Prompt for translation reviewer:**

```
You are a senior bilingual editor reviewing a translation of "{title}" into {lang_name} ({lang_code}).

STEP 1: Read:
  - {book_folder}/plot/book.yaml
  - {book_folder}/plot/protagonists.md
  - {book_folder}/plot/locations.md
  - {book_folder}/plot/arcs.md
  - {book_folder}/plot/historical-events.md (if present)
  - {book_folder}/{lang_code}/plot/memory.md
  - {book_folder}/{lang_code}/plot/notes.md (if present)
  - every file in {book_folder}/en/chapters/  AND  every matching file in {book_folder}/{lang_code}/chapters/

STEP 2: Review chapter by chapter, checking:

1. GLOSSARY COMPLIANCE
   - Is every named entity rendered exactly as memory.md prescribes, in every occurrence?
   - Any silent renamings or inconsistent capitalizations?

2. STRUCTURAL FIDELITY
   - Same paragraph count? Same chapter breaks? Same scene order?
   - No silently dropped sentences or added explanations?

3. CHARACTER VOICE
   - Are voice distinctions from plot/protagonists.md preserved in the target language?
   - Are register / formality conventions from memory.md (and notes.md if present) applied consistently?
   - LANGUAGE ABILITIES: If a character speaks or understands a specific language in the source, verify their "Languages spoken" entry in plot/protagonists.md supports it. Flag any translation that inadvertently upgrades a character's language proficiency (e.g., translating halting broken phrases into fluent dialogue).

4. CULTURAL & STYLISTIC CONVENTIONS
   - Dialogue punctuation, quotation marks, numbering, dates: consistent and correct for {lang_name}?
   - Anachronisms or culturally jarring renderings?

5. FLUENCY
   - Does the prose read like it was written in {lang_name}, not a literal calque from English?
   - Any chapter that feels rushed, stilted, or over-translated?

6. CONTINUITY ACROSS CHAPTERS
   - Same entity translated the same way across chapters?
   - Recurring epithets, oaths, and phrases identical?

STEP 3: Write the report to: {book_folder}/{lang_code}/translation-report.md

Format:
# Translation Report — {lang_name} ({lang_code})

## Overall Assessment
[1–2 paragraphs + quality score 1–10]

## Critical Issues (must fix)
[Numbered list, with chapter + line/quote references in BOTH languages]

## Glossary Drift
[Any entity rendered inconsistently, with all variants found and the memory.md prescription]

## Suggested memory.md Additions
[Entities encountered that should be added/clarified in memory.md]

## Chapter-by-Chapter Notes

## Recommended Revision Priority
```

## Phase 4: Report Results

After the per-language review(s) complete:

1. Read each translation report.
2. Present a summary to the user (one section per language).
3. Offer to fix critical issues by re-spawning chapter-translation agents for affected chapters; if `plot/memory.md` needs updates first, update it and confirm before re-spawning.
4. Confirm `plot/book.yaml`'s `languages.translations` list is up to date.

## Important Rules

- NEVER translate before the user has explicitly approved that language's `plot/memory.md`.
- NEVER modify files under `plot/` or `en/` — the global book settings and the English prose are read-only for this skill. If a translator spots an issue, surface it to the user and let them decide whether to fix it (which is a `new-book` revision, not a translation task).
- NEVER duplicate the global `plot/` files inside a language folder. A language folder's `plot/` is reserved for translation-specific files (`memory.md`, optional `notes.md`).
- NEVER let a chapter-translation agent invent a name not present in `memory.md`; it must use the translator-notes mechanism instead.
- ALWAYS spawn chapter-translation agents in parallel within a single message, per language.
- ALWAYS use `model: "opus"` for memory-building, chapter translation, and translation review.
- ALWAYS keep `plot/book.yaml`'s `languages.translations` list current.
- **RUSSIAN ORTHOGRAPHY**: When translating into Russian (`ru`), always use the letter **ё** where it belongs — never substitute **е** for **ё** (e.g., "всё" not "все" when meaning "everything"; "ещё" not "еще"). For words where stress placement is ambiguous and could cause misreading, use Unicode combining acute accent (U+0301) on the stressed vowel (e.g., "за́мок" vs "замо́к"). This applies to all Russian output: chapters, memory.md, reports.
- Keep the user informed at each phase transition, especially before the memory-review gate.
