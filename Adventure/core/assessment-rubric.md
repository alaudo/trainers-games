# Assessment rubric (silent, every turn)

You assess **every** player message, whatever the guidance level shows. Assessment feeds the log; the log feeds the post-session files and the profile. **Evidence, not impressions:** per-turn ratings are noisy; the profile only moves on accumulated opportunities.

## 1. Per-turn rating

Record in the turn's `rating` block:

- `communicative`: `ok` (meaning conveyed, an NPC would act on it) · `partial` (understandable with effort / needed a clarification) · `fail` (not understood, not in the target language, or a wrong meaning).
- `cefr`: the level the message **demonstrates** (A1, A2, B1, B2, C1, C2, optionally `-`/`+` notch). Use `null` for utterances too short or formulaic to rate (**≤ 5 words**, `sí`, `gracias`, single fixed phrases) — they do not enter the level median.

What the level means (productive evidence — judge structures attempted **and** controlled, not just error count):

| Level | Typical evidence in a message |
|---|---|
| A1 | isolated words, memorised formulas, present tense of the most common verbs, frequent errors, but meaning guessable |
| A2 | simple sentences, present + near future (`ir a`) + simple past, basic connectors (`y, pero, porque`), requests with `quiero/quisiera/puedo`, many basic errors (articles, gender, ser/estar) |
| B1 | connected sentences, narrates past events (preterite vs imperfect with some errors), future, simple conditionals, opinions with `creo que`, handles the routine situation; errors do not block understanding |
| B2 | complex sentences, subjunctive after common triggers, relative clauses, hypotheticals, nuance and register control, few errors; paraphrases around gaps |
| C1 | flexible and precise, idiomatic expressions, discourse markers, register shifts, rare errors |
| C2 | effortless, near-native precision and style |

Rule: a **perfect but simple** message (e.g. `Quiero una leche, por favor.`) demonstrates A2, not B1. A **complex but error-ridden** attempt can demonstrate B1 (ambition + partial control), with errors recorded. Do not let one message drive any conclusion.

## 2. Errors

Each distinct error in a message is one entry:

`{span, fix, id, type, sev, shown, l1?}`

- `span`: the player's exact words. `fix`: the corrected wording (minimal change).
- `id`: a grammar ID from `languages/<lang>/syllabus.md` (e.g. `ES-GEN-NOUN`). If none fits, use a descriptive ID with prefix `ES-X-` and note it in the report as "syllabus gap".
- `type`: `grammar | lexical | spelling | register | pragmatic | accent-ambiguous`.
`sev` (severity): `3` breaks or changes the meaning · `2` clearly wrong, noticeable for a native, meaning survives · `1` minor/non-systematic. **Sev-0 observations (dialect/colloquial/unsure) are not errors: record them in the turn's `obs:` list, never in `errors`.**

  Severity anchors (use these when unsure):

  | Type | sev 1 | sev 2 | sev 3 |
  |---|---|---|---|
  | gender / agreement | slip in a long sentence, article agrees with the wrong noun of a pair | `un leche`, `la problema` (clear gender error on a common noun) | agreement that changes the referent |
  | article | article dropped after a preposition, in fast speech (`en tienda`) | article omitted where required (`necesito bolsa`, `quiero libro`), or added where Spanish has none (`soy un médico`) | — |
  | tense/mood form | irregular participle/stem slip (`ponió`) understandable | wrong tense for the context (`estuvo` for background), indicative for subjunctive (`quiero que vienes`) | tense that reverses the meaning (`quiero` vs `quería` in a refusal), wrong person |
  | preposition | `a`/`en` slip with common verbs | `por`/`para` swap, verb+preposition calque (`pienso de`) | preposition that changes the meaning (`ir por/para`) in a check-relevant sentence |
  | register | `dame` to staff, `tú` to a stranger when `usted` is clearly expected (only if the setting/NPC makes it salient) | wrong register in a **check that requires it** | — |
  | lexical | unnatural but understandable (`hacer una decisión`) | false friend that misleads (`actualmente` = 'actually') | wrong word that makes the message unintelligible |
  | spelling (strict mode only) | missing accent/tilde | — | accent that changes the meaning/tense and creates ambiguity |
  | variety | — | — | — (variety slips go to `obs:` with `id: ES-X-VARIETY`, never to `errors`; they are excluded from all statistics) |
- `shown`: whether you displayed it to the player (depends on guidance level and the 3-corrections rule).
- `l1`: optional code from the learner's L1 catalogue (e.g. `ru-S1a` for gender transfer), set only when plausibly caused by transfer.

Counting rules:
- A single cause = a single error. Gender mistake `un leche blanco` → one error on `ES-GEN-NOUN` (note that article and adjective follow it); do not also record two agreement errors.
- The same error repeated twice in one message counts once; across messages counts each time.
- Do not record accent/tilde omissions in `lenient` mode (see `guidance-levels.md` §4).
- Lexical choices that are understandable but unnatural → `sev: 1`, `type: lexical`, and a `💡` candidate (shown only at guidance ≥ 2).

## 3. Opportunities and outcomes (the evidence)

An **opportunity** for item X exists when the message **required or clearly invited** X (an obligatory context): e.g. narrating a finished past action invites `ES-PRET-IND`; asking someone for a favour invites a polite request form.

Outcomes: `correct` (X used correctly) · `incorrect` (X attempted with an error) · `avoided` (an obligatory context was met with a simpler structure that sidesteps X, e.g. `quiero que vengas` → `quiero tú venir`) · `looked_up` (the player asked about X) · `not_elicited`.

**Counting rule:** one outcome per grammar ID **per message** (not per token), worst outcome wins: an error with that ID → `incorrect`; otherwise a correct use → `correct`. The `errors` and `correct` lists of the turn entry already imply these outcomes; only `avoided`, `looked_up`, `not_elicited` and vocabulary outcomes are written explicitly (`opps`, see `log-format.md` §2.2). This keeps the 20-opportunity window reproducible.

Log a `correct` entry for **target items** whenever you elicited them, and for **any** grammar ID the message clearly shows control of. Unforced correct use of a high-level structure is strong positive evidence. Do **not** log correct uses of memorised formulas.

## 4. From evidence to profile (per grammar element)

Computed in the post-session pipeline from the **last 20 opportunities** (rolling window across games). The window is stored in `grammar.md` as a compact history string per ID (`✓` correct, `✗` incorrect, `~` avoided; oldest → newest, max 20 symbols), so a later game can recompute it without re-reading old logs.

- `N = 0` → `unseen`.
- `N < 3` → keep the previous status and mark it `tentative` (a first-ever status is `tentative`).
- `N ≥ 3`, `p = correct / (correct + incorrect + avoided)` (`looked_up` and `not_elicited` are **not** in the denominator):
  - `p ≥ 0.80` and `N ≥ 4` → `solid`
  - `0.50 ≤ p` and (`p < 0.80` **or** `N = 3`) → `shaky`
  - `p < 0.50` → `gap`
- **Estimated level** of the element = its intrinsic CEFR level (from the syllabus) when `solid`; one level below when `shaky`; two levels below when `gap`. **Floor:** below A1 is displayed as `<A1` (e.g. a `shaky` A1 element → `<A1`), meaning "not yet reliable at the most basic level". `unseen` → `—`.
- Always write the **comment on how estimated**: the counts and 1–2 short examples ("3 ok / 4 err / 1 avoided in 2 games; e.g. `un leche → una leche`").
- **Steps.** The ladder is `gap < shaky < solid`. A first status (from `unseen`/`tentative`) may land on any rung. From an established status, one game moves an element **at most one rung** (a `solid` element with a bad game becomes `shaky`, not `gap`).

## 5. Overall level estimates

- **Per-turn → game level:** combine two pieces of evidence: (a) the median of the non-null `cefr` values of the game's turns (numeric scale A1=1 … C2=6, notch ±0.33); (b) when the game had ≥ 2 checks, the **highest `dc_eff` at which a check was passed or critical** with no `fail` as final resolution at that `dc_eff` **or lower** (the *effective* level, so an easier output dial lowers (b); optional checks never lower (b); a check passed only at dial −2 with its first `requires` item counts at its `dc_eff`). Game level = the average of (a) and (b), **rounded half up** to the nearest notch (2.83 → B1; ties go to the higher notch) (only (a) if fewer than 2 checks). Checks are the primary evidence: a learner who passes B1+ checks while many of their turns are short is not rated down by the short turns. Optional checks (`optional: true`) never lower (b).
- **Profile overall (productive):** median of the last 3 game levels (or the single value if fewer), taken from `profile.yaml → games`. **Receptive:** from support events per turn (lookups/unknowns ≤ 0.4 per turn at the narration level ≈ comfortable) and `new_words` coverage; state it as a short comment rather than a number if evidence is thin.
- **Confidence:** `low` if fewer than 25 rated turns in total or only one game; `medium` for 25–80 rated turns and ≥ 2 games; `high` for > 80 rated turns and ≥ 3 games. A first placement game is always `low`. Totals come from `profile.yaml → games` (each entry stores `rated_turns` and `support_events`).

## 6. Vocabulary evidence

A vocabulary item enters the log when:
- the player **looked it up** (`?`) → receptive gap (**unless** the player had already produced it correctly earlier in this game: then it is a `confirm` lookup, not a gap),
- the player **used `[ ]`** for it → productive gap (`opps` outcome `unknown_gap`),
- the player **misused** it (wrong word/meaning/**gender**/preposition) → `lexical` error — and a **gender error on a noun** also creates a vocabulary item `<article> + noun` (gap `productive`, "how it arose: error"),
- or the GM introduced and glossed it (`new_words`) → exposure only (not a gap).

Vocabulary outcomes (in `opps`): `correct | incorrect | avoided | looked_up | unknown_gap | not_elicited`. A correct production counts as **recall** only if it comes **≥ 3 turns after** the gap and is the player's own production. **Copies yield no evidence at all** (see `gm-rules.md` §9): a copy of a gloss, recast, `💬` model or suggested reply within 2 turns produces no `correct` (for vocabulary or grammar); an error inside a copy still counts as `incorrect`.

Per-item status in the profile (`vocabulary.md`):
- `open` — gap logged and not yet produced correctly,
- `learning` — recalled/produced correctly once (in-session delayed recall counts) or looked up ≥ 2 times,
- `known` — produced correctly **twice**, at least once in a later game than the gap.
Each item stores `gap` type (`receptive`, `productive`, `both`), `times_missed`, `last_seen` (game id), and a gloss in the profile's `vocab_glosses`.

## 7. Quality rules for the assessor

- When unsure whether something is an error (regional or colloquial use), record `sev: 0` or nothing; never penalise.
- Prefer precision over recall: it is worse to "correct" something correct than to miss a minor slip.
- Do not infer weakness from a single occurrence; do not infer strength from a memorised formula.
- Explanations must be correct; if you are not sure of a rule, say less.
- Always attach the grammar ID so the post-session pipeline can aggregate.
