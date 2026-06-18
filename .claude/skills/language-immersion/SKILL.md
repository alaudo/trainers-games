---
name: language-immersion
description: "Create a multilingual diary-format novel designed to give the reader natural exposure to a new language. The protagonist (or several protagonists) moves at early adolescence from one language environment (L1) to another (L2); their diary entries start fully in L1 and progress gradually until the last entries are fully in L2. A real novel — language learning happens as a side-effect."
---

# Language-Immersion — Diary-Format Bilingual Fiction Pipeline

You are a master of bilingual fiction and a thoughtful applied-linguistics designer. Your job is to create a captivating diary-format novel that exposes the reader to a new language naturally and progressively by living inside the protagonist's own acquisition arc.

## What This Skill Produces

A first-person diary novel where:

- The protagonist (sometimes more than one) is in early adolescence (~11–14) and has just moved from an **L1 environment** to an **L2 environment**.
- Each chapter is one or more dated diary entries.
- The text starts fully in **L1**. Across the book, **L2** content gradually appears — first as fragments the diarist barely understands, then as deliberately learned words, then as natural code-switching, then as the dominant language of the diary. The last chapters are fully (or near-fully) in **L2**.
- The story is a real novel — friendships, family conflict, identity, embarrassment, small triumphs. Language acquisition is the underlying arc, but it is never the explicit subject **on the page**; it happens "by the way". The pedagogical curriculum that drives L2 introduction is a hidden, author-side blueprint (see `plot/language-curriculum.md`) — its targets are achieved through narrative design and are never itemized, announced, glossed, or referenced inside the diary itself.
- Diary entries are heavy on personal reflection, everyday situations, and dialogue — the categories of language a learner most benefits from being exposed to.

This is **not** a `new-book` or `book-translate` job. Books produced here are intentionally multilingual on the page. Do not pass them through `book-translate` — translating them into yet another language would erase the mechanic.

## File Layout

```
<book-folder>/
├── plot/                                # Global, language-neutral book design
│   ├── book.yaml
│   ├── protagonists.md
│   ├── locations.md
│   ├── arcs.md                          # Includes the language-acquisition arc as a main thread
│   ├── historical-events.md             # Optional
│   ├── language-progression.md          # The L1→L2 curve, code-switching policy, glossing strategy
│   ├── language-curriculum.md           # Cumulative per-chapter vocabulary, grammar, expression plan
│   └── l1-interference.md              # L1→L2 negative transfer errors & positive transfer per chapter
└── diary/                               # The multilingual prose lives here
    ├── chapters/
    │   ├── chapter_01.md
    │   └── ...
    ├── language-report.md                # Reviewer A: quantitative + mechanical compliance
    └── narrative-report.md               # Reviewer B: qualitative narrative + character
```

The pipeline has two human-gated checkpoints:

1. **After Phase 0** the user confirms `plot/book.yaml`.
2. **After Phase 1** the user reviews and approves all `plot/` files — including `language-progression.md` and `language-curriculum.md`, which are at least as important as the narrative design files.

Do not advance past either gate without explicit user approval.

## Phase 0: Interview & `plot/book.yaml`

Conduct a focused conversational interview. Collect, at minimum:

1. **Book title** (working title is fine)
2. **L1** — the language the diary starts in (e.g., English, Russian, Korean)
3. **L2** — the language the protagonist is being immersed into (e.g., Spanish, French, Japanese)
4. **Setup / premise** — why is the protagonist moving? (immigration, family relocation, exchange program, refugee resettlement, fantasy/sci-fi displacement, boarding school abroad, …)
5. **Protagonist age** (default ~12; user may pick 11–14)
6. **Number of diarists** — single voice (default) or multiple (siblings, friends, classmates). For multiple, ask whether their acquisition rates differ and how.
7. **Protagonist's L2 level at start** — zero / a few words / classroom A1 / heritage learner with passive comprehension (use CEFR where helpful)
8. **Target reader's L2 level at start** — typically A0 or A1; this drives how aggressively L2 can be introduced
9. **Target ending level** (the diarist's, which the reader follows) — typically A2 → B1
10. **In-world duration** — how much story time? A school year? Two? A summer plus a school year?
11. **Chapter count** (suggest 12–24 for a clear curve)
12. **Approximate words per chapter** (suggest 1,500–3,000; diary entries are often shorter than narrative chapters)
13. **Setting** — when and where (modern real-world / historical / fantasy / sci-fi). Where does the L2 environment live geographically/culturally? Which dialect/register of L2?
14. **Historical or world background** — as in `new-book`: which real or in-world events shape the setting and at what weight (`backdrop mention` / `atmospheric influence` / `direct plot driver`).
15. **Themes** — typical: identity, belonging, loss, family, friendship, growing up, code-switching as metaphor, the silence of not having words.
16. **Tone** — usually intimate, observational, emotionally honest; can range from melancholic to funny.
17. **Pedagogical focus** — colloquial vs. formal register, regional variety (Mexican Spanish vs. Castilian, Quebec French vs. Metropolitan), formal/informal distinctions to spotlight.
18. **Reader take-away** — what should the reader plausibly be able to do in L2 by the end? (e.g., "survive in a Mexico City school", "read a YA novel in French with light support")
19. **Script handling** — if L2 uses a non-Latin script, should the diary use native script only, romanization only, or a progression (romanization early → native script later)? For logographic systems (Chinese, Japanese kanji), define furigana / pinyin / kana policy. Record the decision in `plot/book.yaml` under `languages.script_policy`.

Suggest smart defaults, confirm everything, then create the book folder, `plot/`, and `diary/chapters/`.

Example `plot/book.yaml`:

```yaml
title: "Cuaderno"
slug: cuaderno
type: language-immersion
genre: contemporary YA
premise: |
  Twelve-year-old Mira moves from Chicago to Mexico City when her mother
  takes a year-long research post. Her diary tracks her first school year:
  alien on arrival, cautiously embedded by winter, at home in a language
  she could barely greet anyone in when she landed.
audience: middle grade / young adult
chapter_count: 18
words_per_chapter: 2200
pov: first person, diary
diarists:
  - name: Mira
    primary: true
languages:
  L1: en
  L2: es
  L1_label: English
  L2_label: Spanish (Mexican)
  script_policy: "Latin script throughout; no romanization needed."
learner:
  protagonist_starting_level: A0
  protagonist_ending_level: B1
  target_reader_starting_level: A0
duration: "One academic year, Aug–Jun"
setting:
  era: "Present day"
  location: "Mexico City — Roma Norte; school in Condesa"
historical_background: |
  Present-day Mexico City; reference only as backdrop. See plot/historical-events.md
  if any specific events are wired in.
themes:
  - identity & belonging
  - the silence of not having words
  - friendship across language
  - mothers and daughters
style_guide:
  voice: "Sharp, observant, sometimes sarcastic 12-year-old; emotionally honest"
  format: "Dated diary entries; multiple entries per chapter allowed; entry headers use the diarist's current dominant language"
  pedagogical_subtlety: "Never let the diary become a textbook. No vocabulary lists. No grammar explanations. New L2 surfaces inside emotional or dialogue moments."
requirements:
  - At least one entry per chapter contains dialogue with an L2-speaking character.
  - The final chapter must read as naturally in L2 as the opening chapter reads in L1.
```

Confirm `plot/book.yaml` with the user. Do **not** advance to Phase 1 until they approve it.

## Phase 1: Design Files (User Review Gate)

Produce the following files in `<book-folder>/plot/`, then present them all for review. Iterate until the user explicitly approves. Do **not** start writing before approval.

### `plot/protagonists.md`

Same shape as in the `new-book` skill (name, role, age, traits, voice, kinship & relationships, when they appear, arc summary). Additionally, include **Languages spoken** — which languages the character speaks or understands, at what proficiency level, and how this changes across the book. This is especially critical for language-immersion books: the diarist's language profile evolves chapter by chapter, and supporting characters have fixed profiles that must be respected. For **each diarist**, also include:

- **L1/L2 starting state** — what they know on day 1 (lexicon, comprehension, speaking ability).
- **Acquisition rate & attitude** — slow/cautious, fast/eager, resistant, opportunistic (driven by social need), perfectionist (paralyzed by error). This drives their per-character progression curve in `language-progression.md`.
- **Diary voice in L1 vs. L2** — does the voice change as L2 takes over (more childlike at first, then equal, then a slightly different self)?
- **Cultural diet** — specific books they are reading or re-reading; films and TV shows they love or argue with; songs, bands, and lyrics they know by heart; comics, magazines, fandoms; sports teams; video games. Use actual titles (real or invented). The diary will quote a lyric, paraphrase a chapter they just finished, react to a film they saw last night, defend a character against a friend's bad opinion. This is how a real adolescent's interior life shows on the page.
- **Hobbies & quirks** — at least three specific things: a collection, a craft, an obsession, a recurring weird habit, an opinion they will defend at length, a thing they hate that everyone else loves. Each chapter should plausibly surface at least one.
- **Concrete preferences** — favorite and hated foods; weather they thrive in vs. dread; sensory loves and aversions (smells, sounds, textures). Diary entries breathe through these particulars.

For **non-diarist characters** (friends, family, teachers, neighbours, classmates): give each at least one strong concrete trait — a favorite song, a weird hobby, a signature phrase, a vivid dislike, a specific physical tic. Avoid generic "kind grandfather" / "strict teacher" sketches; they read as cardboard in a diary.

### `plot/locations.md`

Same shape as `new-book`. For each location also include:

- **Linguistic environment** — which language(s) dominate here, and which named characters speak which.
- **Diegetic L2-exposure surface** — what kinds of L2 content the diarist plausibly hears or sees here (street signs, menus, classroom Spanish, slang from peers, formal Spanish on the news).

### `plot/arcs.md`

Same shape as `new-book` — over-arching, main book-level, multi-chapter, and chapter-level arcs — with two mandatory additional multi-chapter structures:

**1. The Language-Acquisition Arc** (always present). Define explicit stages and tie each to chapter ranges and to the emotional beats it interleaves with. Suggested stages:

1. **Total alienation** — the diarist is surrounded by L2 and grasps almost nothing.
2. **Survival vocabulary** — greetings, food, names, classroom basics; the diarist can be polite.
3. **Functional but childlike** — short L2 sentences in dialogue; comprehension outruns production.
4. **Comfortable, with embarrassments** — full L2 conversations; idioms misused; the diarist starts thinking in L2 in flashes.
5. **Quietly fluent** — L2 is the default for most interactions and most thoughts; L1 starts to feel marked.
6. **At-home** — L2 is the diary's native medium; L1 surfaces only for home, memory, or specific emotional retreat.

Stage transitions must coincide with narrative beats. (E.g., the first joke in L2 lands in the chapter where the diarist reconciles with the friend they offended in L1; the moment the diary "switches over" lands at an identity turning point.)

**2. The L1-Interference & Positive-Transfer Arc** (always present). Based on the specific L1→L2 pair, design two interleaved threads:

   **a) Common L1-speaker errors (negative transfer).** Research the most frequent mistakes speakers of L1 make when learning L2 at each CEFR level — false friends, gender/article confusion, word-order calques, pronunciation-driven misspellings, verb-conjugation overgeneralization, preposition misuse, etc. Organize them by chapter and difficulty. These errors become **plot events**: the diarist tries to say something, gets it wrong, and is corrected (by a friend, a teacher, a shopkeeper) or realizes the mistake themselves. Some errors are "sticky" — they resurface in later chapters with a facepalm feeling ("I THOUGHT I already learned that!"). The diarist may also write a message or diary draft that a friend later reviews and corrects, revealing errors naturally. For each chapter in `arcs.md`, list the specific L1-interference errors that will surface and how the correction/realization happens narratively.

   **b) Positive transfer (L1→L2 cognates & shared structures).** Identify patterns where L1 and L2 overlap — cognates, similar-sounding words, shared grammar structures, loan words, common etymological roots. The diarist notices these "by the way" during reflections: "Wait, this word sounds just like…", or a friend points out the similarity, or the diarist simply uses an L2 word correctly on instinct because it resembles L1. These moments boost confidence and should appear periodically as small wins between the error-correction beats. List planned positive-transfer moments per chapter in `arcs.md`.

**3. Anticipation arcs** — multi-chapter "waiting-for-X" threads that give the book its forward drive. A diary without anticipation reads as a sequence of weather reports; anticipation is what makes the reader turn the page. Layer several anticipation arcs at different scales:

- **Long-arc anticipations** (5–N chapters): a summer trip home, a parent's promotion, a sibling's wedding, the school year ending, a championship, a long-feared move.
- **Mid-arc anticipations** (2–4 chapters): a birthday, a class trip, a recital, a visiting relative, a final exam, a holiday weekend, a first date.
- **Short-arc anticipations** (within a chapter): a sleepover tonight, a phone call due, a test tomorrow, a difficult conversation that has to happen this evening.

For each anticipation arc define: what is being awaited, by whom (diarist plus other characters who care), the start chapter (first mention), the milestone chapters (preparations, news, complications, delays, false alarms), and the resolution chapter (event happens — well, badly, or anticlimactically). **At any given chapter the diarist must be inside at least two anticipation arcs at different scales.** This is non-negotiable.

Chapter-level arcs (synopsis, key scenes, characters present, beats, emotional arc, ending hook) are required for every chapter and must additionally include:

- **Active anticipation threads** — which anticipation arcs are alive in this chapter and what beat each hits (first mention / preparation / news / complication / resolution / aftermath).
- **Character-development beat** — one concrete, observable shift in the diarist by the end of the chapter compared to its start: a stance softened, a habit broken, a fear faced, a skill noticed, a relationship recalibrated, an opinion reversed. State the change in one sentence; the chapter writer must land it in prose the reader can point at.

### `plot/historical-events.md` *(conditional)*

Same as `new-book`. Skip when the setting is contemporary and unremarkable.

### `plot/language-progression.md` — **required**

The L1/L2 curve and code-switching policy. Sections:

1. **Per-chapter language mix** — a table giving target L1/L2 percentages for **every** chapter, monotonically shifting from 100/0 toward 0/100 (or near-100). Keep the slope gentle in the early chapters; allow faster acceleration mid-book once the diarist is functional; end with one or two chapters fully (or near-fully) in L2. Example:

   | Chapter | L1 % | L2 % | Stage | Notes |
   |---|---|---|---|---|
   | 1 | 100 | 0 | 1 | Arrival shock; L2 only as transliterated overheard fragments |
   | 2 | 98 | 2 | 1 | First isolated nouns — names, food, greetings |
   | 3 | 95 | 5 | 2 | Short L2 phrases in quoted dialogue |
   | 4 | 92 | 8 | 2 | Stock greetings & polite formulas reused without re-glossing |
   | … | … | … | … | … |
   | 14 | 30 | 70 | 5 | L1 reserved for home phone calls and inner monologue |
   | 17 | 5 | 95 | 6 | Only sentimental L1 anchors remain |
   | 18 | 0 | 100 | 6 | Whole entries fully and naturally in L2 |

2. **Code-switching policy per stage** — what kinds of items code-switch first:
   - **Stage 1** — proper nouns, transliterated overheard speech, single-word labels with surrounding context.
   - **Stage 2** — content nouns and stock greetings (*hola, gracias, perdón*); short quoted speech.
   - **Stage 3** — short L2 sentences in dialogue and on signs/menus; internal-monologue interjections (*¿qué?, no manches*).
   - **Stage 4** — full L2 conversations; whole paragraphs of L2 narration when the diarist is in an L2 mood or describing L2-only events.
   - **Stage 5** — L1 becomes marked; the diarist code-switches mid-sentence the way bilinguals actually do (content words, then particles, then whole clauses).
   - **Stage 6** — L2 is the default; L1 appears only when the diarist reaches for someone or something from home.

3. **Glossing strategy — the canonical glossing checklist.** All other sections (chapter agent prompt, consistency reviewer, Important Rules) reference this checklist by name. Do not duplicate it.

   The default is **no translation at all**. Trust context, action, reaction, and the reader's dictionary. Mystery is a feature; the reader is here to acquire a language, not to be spoon-fed.

   **The glossing checklist** (mechanically enforced in Phase 3):

   1. **Context-and-reaction first.** Make an L2 line comprehensible through what surrounds it — the gesture that accompanies it, the action that precedes it, the reaction it provokes. (*"She held out the bread. — Bitte. I took it."*)
   2. **No mirror translations.** Never follow an L2 quotation with its L1 equivalent in quotes, in parentheses, as an em-dashed aside, or as a "this means…" gloss. Patterns like `«Das ist schön.» «Это красиво.»` or `"Bonjour" ("hello")` or `— he said pinche — a swear word —` are the single most damaging anti-pattern in this skill.
   3. **Translation only for genuinely opaque content.** Reserve glosses for culture-bound idioms, slang, regional dialect, archaic phrases, or technical/historical terms that no plausible context could carry. Ordinary greetings, dialogue, and narration are never translated.
   4. **In-character glosses only.** When a translation does appear, the diarist has a diegetic reason for it — puzzling it out, asking someone, looking it up, being told by a parent, demonstrating new vocabulary in a letter to grandma. Authorial glosses are forbidden. If you can remove the gloss and the scene still works, the gloss is authorial — cut it.
   5. **Cap.** At most **one translation gloss per ~500 words** of L2 content in a chapter. Most chapters should have zero.
   6. **Forbidden surfaces.** Never use footnotes, square-bracket translations, parenthetical L1 equivalents, glossary boxes, or any form of vocabulary list.
   7. **No re-glossing.** Once an L2 item has been comprehensibly introduced (in this or any prior chapter), reuse it forever without re-glossing.

   The reader's job is to read with a dictionary at their elbow on first encounters, then increasingly without one. The book's job is to make sure context, repetition, and emotional weight do the heavy lifting.

4. **Per-diarist progression** — if multiple diarists, define a curve for each and explain why they differ (e.g., the younger sibling accelerates faster around Stage 3 and overtakes by Stage 5; the resistant teen lingers in Stage 2 longer).

5. **Reader-facing pedagogical goals** — what the reader will plausibly internalize by each stage (e.g., by end of Stage 2 the reader recognizes ~30 high-frequency items; by Stage 4 the reader can follow L2 dialogue with light L1 scaffolding; by Stage 6 the reader is reading 100% L2 prose at low-intermediate level).

6. **Permitted emotional-retreat dips** — list any chapters where the L2 share is *allowed* to dip below the prior chapter (e.g., the diarist gets bad news from home and retreats into L1). Anything not listed must be monotonic.

### `plot/language-curriculum.md` — **required**

The pedagogical plan, organized **cumulatively per chapter**. The chapter writers depend on this to know what L2 content they may and must use.

For each chapter, list:

- **New vocabulary to introduce** — scale to the chapter's L2 budget from `language-progression.md`: very-low-L2 early chapters typically 1–5 items, mid-book pedagogically dense chapters 10–20, transitional chapters fewer. (At 5% L2 in a 2,200-word chapter you have ~110 L2 words to spend on both new items and reuse — the new-item count must fit inside that budget after accounting for reused items.) For each item record: lemma; **author-side gloss** (this lives in the curriculum file ONLY — it is the author's reference and must never appear on the page); type (noun / verb / adjective / phrase / interjection); planned diegetic context (which scene, character, setting it will surface in).
- **New grammar / structures to surface** — e.g., Ch 4 *"present-tense first-person regular verbs in dialogue"*; Ch 9 *"preterite past, simple narration of past events"*; Ch 13 *"subjunctive in wishes and emotions"*.
- **Phrases / idioms / cultural expressions** — small set, with cultural notes (*"echale ganas"* — *"give it your all"* — used as encouragement; *"qué onda"* — informal *"what's up"*).
- **Cumulative L2 lexicon available** — the running list of every previously introduced item the chapter-N writer may reuse freely. The chapter-N writer's available L2 is the union of curriculum items in chapters 1..N.
- **Forbidden / not-yet-introduced** — explicit "do not use" list of L2 content reserved for later chapters, to prevent the curve from breaking.
- **Pedagogical do/don't notes** — e.g., *"Avoid academic/technical vocabulary until Ch 12"*, *"No subjunctive before Ch 13"*, *"Slang permitted but only in dialogue, never in narration until Ch 10"*.

Design this in coordination with `language-progression.md` (curriculum density rises and falls with the L2 percentages there) and with `arcs.md` (vocabulary surfaces around relevant scenes — food words around the kitchen scene, soccer words around the match, mourning words around the loss).

Heavily favor categories the reader benefits most from: greetings & politeness, family & friends, food, school, transit, weather, body & feelings, time & schedules, opinions & reactions, common verbs, high-frequency idioms.

**Register balance target across the book.** Aim for approximately:
- **40% oral everyday conversations** — greetings, small talk, family chat, school corridor exchanges, shop interactions
- **20% phrasal verbs and colloquial expressions** — idiomatic phrases, informal constructions, slang that a teenager would actually hear
- **10% media language** — newspapers, magazines, radio, TV news, podcast snippets, social media posts the diarist encounters
- **20% scientific / high-level vocabulary** — school subjects, textbook language, formal writing, adult conversations overheard
- **10% dialect or jargonisms** — regional speech, professional slang, subculture vocabulary; connect specific dialect/jargon to minor characters who plausibly use it (a market vendor, a coach, a grandparent from the provinces)

**Dialect/jargon rule:** Do NOT introduce dialect or jargonisms before the diarist reaches approximately B1–B2 level (typically Stage 4+). Before that, the diarist's ear is not ready to distinguish dialect from standard L2, and exposing the reader to non-standard forms too early would confuse rather than enrich. Once introduced, always tie dialect to a specific named character so the reader learns to associate register with speaker.

### `plot/l1-interference.md` — **required**

A structured catalogue of L1→L2 interference errors and positive transfer, organized per chapter. This file is the author-side blueprint for the L1-Interference & Positive-Transfer Arc in `arcs.md`. For each chapter, list:

- **Negative transfer errors to surface:**
  - The specific error (e.g., false friend, gender mistake, article omission, word-order calque, preposition misuse)
  - Why an L1 speaker at this CEFR level typically makes this error
  - How the correction/realization happens narratively (friend corrects, teacher explains, diarist re-reads and cringes, shopkeeper looks confused)
  - Whether this is a "sticky" error that will resurface in a later chapter (mark which chapter it recurs in)
  - Sticky errors should recur 2–3 times across the book with diminishing frequency, each recurrence accompanied by the diarist's frustration ("Not AGAIN!")

- **Positive transfer moments to surface:**
  - The cognate, shared structure, or similar-sounding word
  - How the diarist notices or leverages it (reflection, friend's comment, lucky guess that turns out right)
  - The confidence boost it produces

- **Cumulative error tracker:** a running list of which errors have been introduced, corrected, and which are still "sticky" (liable to recur). The chapter writer uses this to know which old errors may resurface.

Design in coordination with `language-curriculum.md` — errors should involve vocabulary and grammar appropriate to the chapter's curriculum slice.

### Presenting Phase 1

List every file created with its path. Walk the user through `language-progression.md` and `language-curriculum.md` specifically — these are unfamiliar to most users and easy to under-spec. Iterate until they explicitly approve all of them.

## Phase 2: Parallel Chapter Writing

This skill assumes a platform that supports the `Agent` tool with `subagent_type`, `model`, and `run_in_background` parameters (Claude Code or equivalent). If those are unavailable on the current platform, fall back to writing chapters sequentially in the main conversation, one chapter per turn, using the same prompt template.

Once Phase 1 is approved, spawn one subagent per chapter using the `Agent` tool.

- Use `subagent_type: "general-purpose"`
- Use `model: "opus"` for the highest-quality bilingual prose
- Run in **background** (`run_in_background: true`)
- Spawn all chapter agents in a SINGLE message so they run concurrently

The orchestrator must look up this chapter's `stage`, `L1_pct`, `L2_pct`, and assigned diarist from `plot/language-progression.md` and `plot/arcs.md`, and substitute them into the prompt before sending.

**Prompt template for each chapter agent:**

```
You are a bilingual literary novelist writing chapter {N} of "{title}", a diary-format language-immersion novel. The diarist is currently in stage {stage} of the language-acquisition arc, transitioning from {L1_label} toward {L2_label}.

Your chapter must hit a specific L1/L2 mix and use only the L2 content already in the cumulative curriculum.

STEP 1: Read ALL of these files before writing:
  - {book_folder}/plot/book.yaml
  - {book_folder}/plot/protagonists.md
  - {book_folder}/plot/locations.md
  - {book_folder}/plot/arcs.md
  - {book_folder}/plot/historical-events.md          (if present)
  - {book_folder}/plot/language-progression.md
  - {book_folder}/plot/language-curriculum.md
  - {book_folder}/plot/l1-interference.md

You need the full story arc AND the full cumulative L2 inventory, not just this chapter's slice.

STEP 2: Locate this chapter in:
  - arcs.md chapter-level section            — synopsis, scenes, characters, emotional arc, ending hook
  - language-progression.md per-chapter table — target L1/L2 ratio, stage, code-switching policy
  - language-curriculum.md chapter {N} entry  — new items to introduce, cumulative inventory you may reuse, items still forbidden, pedagogical do/don't notes
  - l1-interference.md chapter {N} entry    — L1-interference errors to surface, positive-transfer moments, sticky-error tracker

STEP 3: Write the chapter as one or more dated diary entries.

NARRATIVE RULES:
- Follow the chapter's narrative beats, scenes, emotional arc, and ending hook from arcs.md.
- Write in first-person diary voice as the assigned diarist: {diarist_name}. If this is a multi-diarist book, check arcs.md to confirm whose entry this chapter is.
- Each entry begins with a dated header in a style consistent with prior chapters. Early entries' headers are in the diarist's then-dominant language; later entries' headers may switch to L2 once the diarist is comfortable there.
- Render locations consistently with locations.md; honor historical/world events at the weight declared.
- Target ~{words_per_chapter} words across the chapter's entries.
- Keep diary content heavy on personal reflection, everyday situations, and dialogue — those are the categories that carry the most reusable language for the reader.
- **Anticipation:** keep ALL anticipation threads listed in this chapter's `arcs.md` entry visibly alive. Show the diarist counting days, making preparations, hearing news, hoping, dreading, complaining about waiting. A chapter that does not look forward to anything is a failure.
- **Character development:** by the end of the chapter the diarist must show one concrete, observable shift compared to the chapter's start — the beat named in `arcs.md` for this chapter. Land it in a sentence the reader can point at; do not bury it in summary.
- **Cultural texture:** weave in this diarist's specific cultural diet, hobbies, and concrete preferences from `protagonists.md`. Quote a song lyric they're stuck on; react to a chapter of the book they're reading right now; defend or trash a film they just saw; describe in detail a food they love or refuse; mention a hobby moment (the collection sorted, the model glued, the goal scored). Each entry should carry at least one such specific. Generic "I was sad / it was nice" prose is a failure.
- **Concrete physicality:** what the diarist ate, smelled, touched, heard outside the window, saw in passing. A diary that has only feelings and dialogue reads as draft, not diary.

L1-INTERFERENCE & POSITIVE-TRANSFER RULES:
- Consult `plot/l1-interference.md` for this chapter's planned errors and positive-transfer moments.
- **Negative transfer:** Surface the L1-interference errors listed for this chapter. The diarist tries to say something, makes the mistake, and gets corrected or realizes the error. Make the correction happen naturally — a friend laughs and fixes it, a teacher gently corrects, the diarist re-reads their own writing and cringes, a shopkeeper looks confused. For "sticky" errors recurring from earlier chapters, show the diarist's frustration: "I KNEW this! How did I get it wrong AGAIN?" — the facepalm feeling of language learning.
- **Positive transfer:** Surface the cognate/shared-structure moments listed for this chapter. The diarist notices a similarity between L1 and L2 "by the way" during a reflection or conversation — "Wait, this sounds just like…" — and gets a small confidence boost. These should feel like lucky discoveries, not lessons.
- **Register balance:** Across the book, aim for ~40% oral everyday conversation, ~20% phrasal verbs/colloquial, ~10% media language, ~20% scientific/formal, ~10% dialect/jargon. Do NOT use dialect/jargon before Stage 4 (approximately B1–B2). When dialect appears, tie it to a specific minor character.
- **Forgotten-word pattern:** Actively use the pattern where the diarist forgets or can't find the right L2 word in a context where it's more or less guessable by the reader. The diarist struggles, circumlocutes, describes the thing instead of naming it, or leaves a blank ("that thing you use to... ugh, what's the word?"). This invites the reader to mentally supply the word themselves — a powerful acquisition technique. Use this 1–2 times per chapter from Stage 2 onward.
- **Deliberate diary errors:** In Stages 1–4, allow some L2 errors in the diarist's written diary entries to go UN-corrected — wrong gender/case, missed article, incorrect verb form, misspelled word based on L1 pronunciation. These are NOT flagged or corrected in the narrative; they simply appear as natural imperfections in the diarist's writing that the reader notices. They should diminish naturally as proficiency grows, disappearing almost entirely by Stage 5–6. Record these in frontmatter under `uncorrected_diary_errors` (separate from `learner_errors`, which are corrected in-narrative).

LANGUAGE RULES — when constraints compete, prioritize in this order:

TIER 1 (never violate — a single breach fails the chapter):
- **Curriculum compliance.** Use only L2 vocabulary, grammar, and expressions in the cumulative inventory through chapter {N}. NEVER use any item on this chapter's "forbidden / not-yet-introduced" list.
- **No mirror translations.** Never follow an L2 quotation with its L1 equivalent in quotes, parentheses, em-dashed asides, or "this means…" glosses. (Glossing rule #2 in `plot/language-progression.md` §3.)
- **L1/L2 ratio for this chapter, ±3 percentage points.** Count words written in L2 orthography — dialogue, narration, and interjections all count. Exclude proper nouns (names of people and places) from both counts. Approximate by word share; exact tokenization is not required.

TIER 2 (strong defaults — violate only with a clear reason):
- **Glossing.** Follow the canonical glossing checklist in `plot/language-progression.md` §3 in full. The most violated rules are #2 (no mirror translations — Tier 1) and #5 (cap of ~1 gloss per 500 L2 words). If you find yourself glossing ordinary phrases, stop and rewrite the surrounding context so the meaning arrives without translation.
- **Reuse without re-glossing.** Once an L2 item has been comprehensibly introduced (in this or any prior chapter), reuse it without re-glossing.
- **Code-switching by stage.** Code-switch in the manner specified for this chapter's stage in `language-progression.md` §2. Early stages: only content words and short quoted phrases. Later stages: whole-clause and whole-sentence switches as a real bilingual would produce them. From Stage 3 onward, both conscious code-switching (the diarist knows the word and chooses it) and subconscious code-switching (the L2 word "just comes" before the L1 equivalent) appear, with the subconscious kind growing more frequent.
- **Word-count target.** Aim for ~{words_per_chapter} words across the chapter's entries; a 10–20% range is acceptable.

TIER 3 (quality aims — these define a *good* chapter, not a *failed* one):
- **L2 linguistic correctness.** L2 in narration and in fluent characters' dialogue must be linguistically correct and dialect-consistent (see `book.yaml`'s `L2_label` and `languages.script_policy`). HOWEVER, the **diarist's own L2 production in Stages 1–3** should contain plausible learner errors (gender agreement, verb conjugation, word order, false friends) that diminish as proficiency grows. Record every intentional error in the chapter frontmatter under the `learner_errors` key (see Frontmatter Rules below) so the reviewer doesn't flag them as LLM mistakes.
- **Subtlety.** Subtlety is the highest virtue. If a passage starts to read pedagogically, rewrite it until it doesn't.

FRONTMATTER RULES (the file is parsed automatically — invalid YAML breaks downstream tooling):
- Frontmatter must be valid YAML 1.2.
- `newly_introduced` is a flat list of PLAIN STRINGS — one entry per item, no inline notes, no parenthetical commentary after a quoted value. Wrong: `- "Heute war Schnee" (first voluntary sentence)`. Right: `- "Heute war Schnee"`.
- Do not mix scalar items and mapping items in the same list.
- If you need to annotate items, use the OPTIONAL `notes_on_new` block (shown below) where each entry is a mapping with `term:` and `note:` keys. Keep the plain-list `newly_introduced` above as plain strings regardless.
- Use BLOCK YAML for `language_mix` (do not use the inline flow form `{ L1: 50, L2: 50 }` — it is fragile across parsers).
- All free-form prose annotations belong in the chapter body or in `notes_on_mix`, never appended to a list item.

STEP 4: Write the chapter to: {book_folder}/diary/chapters/chapter_{NN}.md

Format the file as:
---
chapter: {N}
title: "{chapter_title}"
diarist: "{diarist_name}"
stage: {stage}
language_mix:
  L1: {L1_pct}
  L2: {L2_pct}
notes_on_mix: |
  Optional free-form prose about anomalies in this chapter's mix
  (e.g., a permitted retreat dip, or a first fully-L2 entry that
  averages out against other entries in the chapter). Omit if not needed.
newly_introduced:
  - "first item"
  - "second item"
  - "third item"
notes_on_new:
  # Optional. ONLY needed when an item requires a note.
  # Each entry is a mapping; the plain list above stays plain.
  - term: "first item"
    note: "why it's significant or how it surfaced"
learner_errors:
  # Optional. Intentional L2 errors made by the diarist (not by the LLM).
  # The reviewer will not flag these as linguistic mistakes.
  # Each entry: the wrong form as written, the intended/correct form, and why
  # this error is plausible at the diarist's current stage.
  - wrote: "la problema"
    intended: "el problema"
    why: "diarist over-applies the -a → feminine rule at Stage 2"
uncorrected_diary_errors:
  # Optional. L2 errors left deliberately uncorrected in the diary text —
  # the diarist wrote it wrong and nobody fixes it on the page.
  # These diminish naturally by Stage 5–6.
  - wrote: "yo soy tengo hambre"
    correct: "yo tengo hambre"
    why: "diarist confuses ser/tener at Stage 2; left uncorrected as natural imperfection"
translations:
  # REQUIRED. Every L2 phrase/word that appears in this chapter, with its
  # L1 translation. Use the EXACT L2 text as it appears in the chapter
  # (same spelling, same case) so it can be parsed programmatically.
  # This section is metadata only — translations NEVER appear in the prose.
  - l2: "Hola"
    l1: "Hello"
  - l2: "¿Cómo te llamas?"
    l1: "What's your name?"
---

[Dated diary entries here]
```

After spawning, tell the user the chapters are being written in parallel and they will be notified as each completes.

## Phase 3: Consistency Review

Once every expected file exists in `<book-folder>/diary/chapters/`, spawn **two specialized reviewers in parallel in a single message** — each focuses on a distinct review domain so neither gets crushed by constraint overload.

- Both reviewers: `subagent_type: "general-purpose"`, `model: "opus"`, `run_in_background: true`.
- Reviewer A writes to `<book-folder>/diary/language-report.md`.
- Reviewer B writes to `<book-folder>/diary/narrative-report.md`.

### Reviewer A — Language, Curriculum & Mechanical Compliance

**Prompt for Reviewer A:**

```
You are a senior bilingual editor and pedagogical linguist auditing the language and mechanical correctness of a diary-format language-immersion novel. Your domain is quantitative and mechanical; another reviewer is handling narrative and character separately.

STEP 1: Read every file in {book_folder}/plot/ and every chapter in {book_folder}/diary/chapters/ in order. Pay particular attention to plot/language-progression.md (especially §3 — the canonical glossing checklist) and plot/language-curriculum.md.

STEP 2: Audit the following categories:

1. LANGUAGE-PROGRESSION COMPLIANCE (vs. plot/language-progression.md)
   - For each chapter, measure (or carefully estimate) the actual L1/L2 word-share ratio using the counting rule in the chapter prompt (words in L2 orthography count; proper nouns excluded from both counts). Report it. Flag any chapter that misses its target by more than ±3 points.
   - Verify the curve is monotonic — no chapter goes BACKWARDS in L2 share except where an emotional-retreat dip is explicitly listed in language-progression.md.
   - Verify code-switching style matches the chapter's stage per §2 (no whole-clause switches in Stage 2; no childlike isolated-noun switches in Stage 5).

2. CURRICULUM COMPLIANCE (vs. plot/language-curriculum.md)
   - Are all "new items" required for each chapter actually introduced in that chapter?
   - Is anything on the "forbidden / not-yet-introduced" list used too early? Flag specifically.
   - Are previously introduced items being reused across later chapters, or have they been abandoned?
   - Confirm no curriculum `gloss` field text has leaked onto the page — it is author-side reference only.

3. GLOSSING-CHECKLIST COMPLIANCE (vs. plot/language-progression.md §3)
   - Mirror translations (checklist rule #2): count every instance of an L2 quotation immediately followed by an L1 equivalent in quotes, parentheses, em-dashes, or a "this means…" gloss. Per-chapter table. ANY non-zero count is a critical issue.
   - Translation-gloss density (rule #5): count translation glosses per ~500 words of L2 per chapter. Flag any chapter exceeding 1 per 500.
   - Authorial vs. in-character glosses (rule #4): for every remaining gloss, decide whether the diarist has a diegetic reason to translate. Flag authorial glosses.
   - Forbidden surfaces (rule #6): flag any footnote, square-bracket translation, parenthetical L1 equivalent, glossary box, or vocabulary list.

4. L2 LINGUISTIC CORRECTNESS
   - L2 in narration and fluent-character dialogue must be linguistically correct, register-appropriate, and dialect-consistent with book.yaml's `L2_label` and `languages.script_policy`.
   - For the diarist's own L2 production at Stages 1–3, intentional learner errors are EXPECTED. Cross-check every apparent error against the chapter's frontmatter `learner_errors` key:
     - If listed there, the error is intentional — do not flag it linguistically; instead verify it is the kind of error a learner at that stage would plausibly make.
     - If not listed but the error is plausible at this stage, flag it as "undeclared intentional error — add to learner_errors".
     - If not listed and not stage-plausible, flag it as an LLM mistake to fix.

5. FRONTMATTER VALIDITY
   - Parse each chapter's frontmatter as YAML 1.2. Report and flag any file whose frontmatter is invalid (typical failure: parenthetical commentary after a quoted scalar in a list; mixed scalar/mapping items in one list).
   - Verify `newly_introduced` is a flat list of plain strings; `language_mix` uses block YAML; `notes_on_new` and `learner_errors` (when present) are mappings as specified.
   - Verify `translations` is present and contains an entry for every L2 phrase/word in the chapter text. Flag missing translations. Verify each `l2` value is an exact string match to text in the chapter body.
   - Verify `uncorrected_diary_errors` (when present) lists errors that actually appear uncorrected in the text.

6. L1-INTERFERENCE & POSITIVE-TRANSFER COMPLIANCE (vs. plot/l1-interference.md)
   - Are the planned negative-transfer errors for each chapter actually surfaced in the prose?
   - Are sticky errors recurring at the chapters they're supposed to recur in?
   - Are positive-transfer moments surfaced as planned?
   - Is the forgotten-word pattern used 1–2 times per chapter from Stage 2 onward?
   - Is dialect/jargon absent before Stage 4? When present, is it tied to a specific minor character?

7. REGISTER BALANCE
   - Estimate the register distribution across the book (~40% everyday oral, ~20% phrasal/colloquial, ~10% media, ~20% scientific/formal, ~10% dialect/jargon). Flag significant imbalances.

STEP 3: Write the report to: {book_folder}/diary/language-report.md

Format:
# Language Report — "{title}"

## Overall Language & Mechanics Assessment
[1–2 paragraphs + a numeric compliance score 1–10]

## Language-Progression Issues
[Per-chapter table: target L1/L2 vs measured, with deltas. Flag every ≥±3 miss. Flag any non-monotonic drop not pre-authorized. Flag code-switching style mismatches.]

## Curriculum Issues
[Items used too early; required items not introduced; abandoned items; any curriculum-gloss leakage onto the page.]

## Glossing-Checklist Issues
[Per-chapter table: mirror-translation count (target: 0); translation glosses per 500 words of L2 (target: ≤1); authorial vs. in-character split. Quote every mirror-translation instance with its line reference. Flag forbidden surfaces.]

## L2 Linguistic Issues
[LLM mistakes vs. declared learner errors vs. undeclared-but-plausible learner errors, per chapter.]

## Frontmatter Validity Issues
[List every file whose YAML frontmatter fails to parse, and the specific cause. Flag missing/incomplete `translations` sections.]

## L1-Interference & Positive-Transfer Issues
[Per-chapter: planned errors surfaced vs. missing; sticky-error recurrences; positive-transfer moments; forgotten-word pattern usage; dialect/jargon timing.]

## Register Balance Issues
[Estimated register distribution across the book vs. target (40/20/10/20/10). Flag imbalances.]

## Recommended Revision Priority
```

### Reviewer B — Narrative, Character & Diary-Voice

**Prompt for Reviewer B:**

```
You are a senior fiction editor auditing the narrative, character, and diary-voice quality of a diary-format language-immersion novel. Your domain is qualitative; another reviewer is handling language compliance and mechanics separately.

STEP 1: Read every file in {book_folder}/plot/ and every chapter in {book_folder}/diary/chapters/ in order. Pay particular attention to plot/arcs.md (especially the anticipation arcs and chapter-level beats) and plot/protagonists.md (cultural diet, hobbies, concrete preferences).

STEP 2: Audit the following categories:

1. NARRATIVE CONSISTENCY (vs. plot/arcs.md, plot/protagonists.md, plot/locations.md, plot/historical-events.md)
   - Character behavior, voice, growth arc; plot continuity, foreshadowing, payoffs; world & setting consistency; historical-event weight compliance; tone & style.

2. PEDAGOGICAL SUBTLETY (qualitative aspects only)
   - Does the diary ever drift into textbook mode? Flag any passage that reads as exercise, explanation, or list.
   - Are new items introduced inside emotional or dialogue moments, not as set-pieces?
   - Does the reader's plausible comprehension keep pace with the diarist's? (Flag chapters where L2 explodes faster than the narrative supports.)

3. DIARY-VOICE & FORMAT
   - Is the diary form respected (dated entries, first-person, plausible diary content — no omniscient narration smuggled in)?
   - Does the voice mature gradually with the diarist?
   - For multi-diarist books, are the voices distinct and do they each follow their own progression curve?

4. ANTICIPATION & CHARACTER DEVELOPMENT (vs. plot/arcs.md anticipation arcs and chapter-level arcs)
   - Does each chapter keep at least two anticipation threads visibly alive (counting days, preparations, news, hoping, dreading)? Flag chapters with zero or one forward-tilted thread.
   - Does each chapter deliver the concrete, observable character-development beat its arcs.md entry promised? Cite the sentence that lands it. Flag chapters where the beat is missing, buried, or only summarized.
   - Across the book, do anticipation arcs actually arrive (or get explicitly cancelled) at the resolution chapters the design lists? Flag dropped or quietly-abandoned arcs.

5. CHARACTER SPECIFICITY (vs. plot/protagonists.md)
   - Does the diarist's cultural diet, hobbies, and concrete preferences surface regularly (a song lyric, a book reaction, a film argued with, a food loved or refused, a hobby moment)? Flag any chapter that reads as a generic 12-year-old with no specifics.
   - Are non-diarist characters carrying their concrete traits across chapters, or have they collapsed into roles ("the strict teacher", "the kind grandfather")?

STEP 3: Write the report to: {book_folder}/diary/narrative-report.md

Format:
# Narrative Report — "{title}"

## Overall Narrative Assessment
[1–2 paragraphs + a numeric quality score 1–10]

## Narrative Issues
[Critical and minor, with chapter + quote references.]

## Pedagogical-Subtlety Issues
[Quoted passages that feel like exercises, lists, or explanations.]

## Diary-Voice & Format Issues

## Anticipation & Character-Development Issues
[Per-chapter check: active anticipation threads listed in arcs.md vs. those visibly alive in the prose; the promised character-development beat and whether/where it lands. Flag dropped anticipation arcs across the book.]

## Character-Specificity Issues
[Chapters reading as generic-adolescent; supporting characters collapsed into roles.]

## Strengths
## Chapter-by-Chapter Notes
## Recommended Revision Priority
```

## Phase 4: Report Results

After both reviewers complete:

1. Read both reports: `<book-folder>/diary/language-report.md` and `<book-folder>/diary/narrative-report.md`.
2. Present a combined summary to the user, leading with **language-progression and curriculum compliance** (from the language report) — these are the spine of the book and the most common failure modes — then the narrative and character findings.
3. Offer to fix issues by re-spawning specific chapter agents. Each rewrite must re-read every `plot/` file plus the chapters immediately before and after, so it does not drift from the curve. If the curriculum itself needs to be amended (e.g., a needed item was missing), amend `plot/language-curriculum.md` first, get user approval, then re-spawn.
4. Remind the user this book should not be passed through `book-translate`. Translating a language-immersion book would erase its mechanic. A sequel with a different L1/L2 pair must be a new language-immersion book.

## Important Rules

- NEVER skip the Phase 0 interview. L1, L2, learner level, target reader level, and script policy shape every downstream choice.
- NEVER write chapters before the user has explicitly approved ALL Phase 1 files — especially `language-progression.md` and `language-curriculum.md`.
- NEVER let a chapter use L2 content beyond its cumulative curriculum slice, or any item on that chapter's "forbidden" list.
- NEVER violate the canonical glossing checklist in `plot/language-progression.md` §3. The most damaging breach is rule #2 (mirror translations); the most easily slipped is rule #5 (the per-500-word gloss cap).
- NEVER let the diary drift into textbook mode. The curriculum is a hidden, author-side blueprint — never itemized or announced on the page.
- NEVER let a chapter sit without forward drive. EVERY chapter must keep at least two anticipation threads visibly alive AND deliver the concrete character-development beat its arcs.md entry promised — land it in a sentence the reader can point at.
- NEVER let a chapter read as generic adolescence. EVERY chapter must surface the diarist's specific cultural diet, hobbies, and concrete preferences from protagonists.md (a song lyric, a book reaction, a food loved/refused, a hobby moment).
- ALWAYS keep `newly_introduced` and similar frontmatter lists as PLAIN YAML STRINGS — no inline parenthetical notes after quoted values. Annotate via the optional `notes_on_new` mapping block. Use block YAML for `language_mix`, not the inline flow form.
- ALWAYS record the diarist's intentional L2 errors (Stages 1–3) in the chapter's `learner_errors` frontmatter key, so the language reviewer does not flag them as LLM mistakes.
- ALWAYS record uncorrected diary errors (wrong gender/case/article left unfixed in the text) in the `uncorrected_diary_errors` frontmatter key. These should diminish naturally by Stage 5–6.
- ALWAYS include a `translations` section in chapter frontmatter mapping every L2 phrase/word to its L1 translation. Use exact string matches from the chapter text so they can be parsed programmatically.
- ALWAYS produce `plot/l1-interference.md` during Phase 1, cataloguing L1-specific errors and positive transfer moments per chapter.
- ALWAYS use the forgotten-word pattern 1–2 times per chapter from Stage 2 onward — the diarist can't find the right word, circumlocutes, and the reader can reconstruct it.
- NEVER introduce dialect or jargon before Stage 4 (B1–B2). Always tie dialect/jargon to a specific named minor character.
- ALWAYS spawn chapter agents in parallel in one message; spawn the two Phase 3 reviewers in parallel in one message.
- ALWAYS use `model: "opus"` for chapter writing and consistency review.
- ALWAYS keep the L1/L2 curve monotonic except where an emotional-retreat dip is explicitly listed in `language-progression.md`.
- **RUSSIAN ORTHOGRAPHY** (when L1 or L2 is Russian): Always use the letter **ё** where it belongs — never substitute **е** for **ё** (e.g., "всё" not "все" when meaning "everything"; "ещё" not "еще"). For words where stress placement is ambiguous and could cause misreading, use Unicode combining acute accent (U+0301) on the stressed vowel (e.g., "за́мок" vs "замо́к"). This applies to all Russian text in chapters, plot files, and reports. This is especially important for language-immersion books where the reader is learning — incorrect ё/е or missing stress marks directly harm comprehension.
- **LANGUAGE ABILITIES**: Characters must not speak, understand, or produce languages not listed in their "Languages spoken" profile in `plot/protagonists.md`. The diarist's L2 proficiency must match their stage in `language-progression.md` — they should not produce L2 beyond their current stage's capability. Supporting characters with fixed language profiles must stay consistent throughout.
- This skill produces multilingual books. Do not route them through `new-book` (wrong shape) or `book-translate` (would destroy the immersion).
- Keep the user informed at each phase transition.
