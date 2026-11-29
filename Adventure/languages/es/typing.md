# Spanish accents, tildes and special characters

Spanish-specific rules behind `core/guidance-levels.md` §4. The GM **always writes correct spelling itself** (accents, `ñ`, `¿ ¡`). This file governs what the **player's** spelling counts as.

## 1. Characters

| Char | Name | Notes |
|---|---|---|
| `á é í ó ú` | acute accents (tilde) | stress marks and diacritic marks: `canción`, `él`, `qué`; also on capitals (`África`, `Álvaro`) |
| `ü` | diaeresis (diéresis) | only in `güe/güi`: `pingüino`, `vergüenza`, `averigüe` |
| `ñ` | eñe | a separate letter: `año`, `español`; capital `Ñ` |
| `¿ ?` | question marks | opening `¿` + closing `?` (the opening mark begins at the start of the question, not the sentence: `Si puedes, ¿me ayudas?`) |
| `¡ !` | exclamation marks | same logic as `¿ ?` |
| `« » —` | quotation marks, dialogue dash | `«…»` standard; the dash `—` marks dialogue lines (same as in Russian prose) |

Not Spanish: `ç`, `à è ì ò ù`, `â ê`, `ë`, `ï`. Their presence is a transfer slip (French/Portuguese/Catalan): sev 0, no correction needed in lenient mode.

## 2. Lenient mode (`accents: lenient`, default)

**NEVER counted as an error** (not logged, not shown):

- Missing accents on stress marks: `cancion`, `telefono`, `esta` for `está` when context is clear, `tambien`, `ademas`.
- Missing or wrong diacritic accents when the context decides: `tu eres` / `tú eres`, `el me dijo` / `él me dijo`.
- Extra accents (`sólo`, `éste`, `fué`, `guión`): old or hypercorrect forms, never penalised.
- `ñ` written as `n` (`espanol`, `manana`), `n~`, `ny`, `nn`; `ü` written as `u` (`pinguino`).
- Missing `¿` / `¡` (opening) or even all question/exclamation marks if the intent is clear.
- Capital letters without accents (`AFRICA`) and ALL-CAPS typing.

**Ambiguity exception** (see §4): only when a missing accent changes the *meaning or tense* **and** the context does not decide:

1. If the context decides → treat as correct, log nothing.
2. If an NPC could act on either reading → the GM asks in the fiction (a natural clarification such as «¿Quieres decir que ya lo hiciste?»); the check is `partial` until clarified.
3. Alternatively (guidance ≥ 1, GM's choice) show `ℹ️ hablo/habló — con tilde es pasado`.
4. Log as `type: accent-ambiguous`, `sev: 0`, `id: ES-ORTH-ACC` (or `ES-ORTH-DIAC` for pairs in the tables below). It is **not** a grammar error and does not enter the rolling window for `ES-ORTH-*`.

## 3. Strict mode (`accents: strict`)

Every missing or wrong mark is an error of `type: spelling` (except the pre-2010 accents in the last row):

| Case | ID | Default sev |
|---|---|---|
| Stress mark missing/wrong (`cancion`, `telefono`, `cafe`, `musica`…) | `ES-ORTH-ACC` | 1 |
| Diacritic pair wrong (`tu eres`, `el me dijo`, `si` for `sí`, `mas` for `más`; note `solo` needs no mark) | `ES-ORTH-DIAC` | 1 |
| `ñ` → `n`, missing `¿ ¡`, `ü` → `u` | `ES-ORTH-TILDE` | 1 |
| Missing accent on a capital (`Africa`) | `ES-ORTH-ACC` | 1 |
| Superfluous accents from the pre-2010 norm (`sólo`, `éste/ése/aquél` as pronouns, `guión`, `truhán`, `fué`, `dió`, `vió`) | — | 0 (💡 only at guidance ≥ 2); never an error |

Severity: **always 1** unless the missing mark changes meaning/tense (`hablo` for `habló`, `papa` for `papá`, `ano` for `año`): then **2** if context still decides, **3** if the NPC would have to guess. Count one error per distinct word per message and log them as **one entry per message** (`words:` list; a meaning-changing word gets its own sev-2/3 entry); a repeated mistake in the same message counts once. Display follows `guidance-levels.md` §4 (one correction line, lowest priority, counts as 1 of the 3), except a meaning-changing missing mark, which ranks as a meaning error.

## 4. Ambiguity table (missing accent changes meaning or tense)

Used only for the exception in §2. Read the typed form, pick the reading by the cues in §5.

### 4.1 Verb forms and nouns (stress position)

| # | Typed | Readings | Meaning | Usual cue |
|---|---|---|---|---|
| 1 | hablo | hablo / habló | I speak / he spoke | time word (ayer, ya), subject |
| 2 | canto | canto / cantó / canto (n.) | I sing / he sang / song | subject, article |
| 3 | termino | termino / terminó / término | I finish / he finished / term | subject, article |
| 4 | practico | practico / practicó / práctico | I practise / he practised / practical | subject, adjective position |
| 5 | publico | publico / publicó / público | I publish / he published / public, audience | article, subject |
| 6 | cambio | cambio / cambió | I change (also: change, n.) / he changed | time word, article |
| 7 | llego | llego / llegó | I arrive / he arrived | time word |
| 8 | paso | paso / pasó | I pass, step / he passed, happened | time word, article |
| 9 | compro | compro / compró | I buy / he bought | time word |
| 10 | miro | miro / miró | I look / he looked | time word |
| 11 | trabajo | trabajo / trabajó | I work, job / he worked | article before = noun |
| 12 | estudio | estudio / estudió | I study, study (n.) / he studied | article before = noun |
| 13 | llamo | llamo / llamó | I call / he called | time word |
| 14 | tomo | tomo / tomó | I take / he took (also: volume, n.) | time word |
| 15 | toco | toco / tocó | I touch, play / he touched, played | time word |
| 16 | ocupo | ocupo / ocupó | I occupy / he occupied | time word |
| 17 | cante | cante / canté | (that) I/he sing (subj.) / I sang | `que` before = subj.; `ayer` = pret. |
| 18 | hable | hable / hablé | (that) I/he speak (subj.) / I spoke | same as 17 |
| 19 | llegue | llegue / llegué | (that) I/he arrive (subj.) / I arrived | same as 17 |
| 20 | cantara | cantara / cantará | I/he sang (imperf. subj.) / he will sing | `si`, past main clause = subj.; `mañana` = future |
| 21 | hablara | hablara / hablará | imperf. subj. / he will speak | same as 20 |
| 22 | ira | ira / irá | anger / he will go | article before = noun |
| 23 | animo | animo / ánimo / animó | I encourage / spirit, cheer / he encouraged | article, subject |
| 24 | capitulo | capitulo / capítulo / capituló | I give in / chapter / he gave in | article before = noun |
| 25 | critico | critico / crítico / criticó | I criticise / critic, critical / he criticised | article, subject |
| 26 | numero | numero / número / numeró | I number / number / he numbered | article before = noun |
| 27 | deposito | deposito / depósito / depositó | I deposit / tank, deposit / he deposited | article, subject |
| 28 | limite | limite / límite / limité | (that) he limit / limit / I limited | article before = noun |
| 29 | dialogo | dialogo / diálogo / dialogó | I talk it through / dialogue / he talked it through | article before = noun |
| 30 | ultimo | ultimo / último / ultimó | I finalise / last / he finalised | `el ultimo` = último |
| 31 | liquido | liquido / líquido / liquidó | I liquidate / liquid / he liquidated | article, subject |
| 32 | transito | transito / tránsito / transitó | I travel through / traffic / he travelled through | article, subject |
| 33 | estimulo | estimulo / estímulo / estimuló | I stimulate / stimulus / he stimulated | article, subject |
| 34 | calculo | calculo / cálculo / calculó | I calculate / calculation / he calculated | article, subject |
| 35 | continuo | continuo / continúo / continuó | continuous / I continue / he continued | subject, time word |
| 36 | rio | río / rió | river, I laugh / he laughed | `el rio` = river; `ayer rio` = rió |
| 37 | sabia | sabia / sabía | wise (f.) / I/he knew | `una mujer sabia` vs `yo sabia` |
| 38 | seria | seria / sería | serious (f.) / would be | `una cara seria` vs `seria mejor` |
| 39 | hacia | hacia / hacía | towards / was doing, made | `hacia la casa` vs `hacia frio` |
| 40 | este | este / esté | this / (that) he be (subj. of estar) | noun after = este; `que … este` = esté |
| 41 | esta | esta / está | this (f.) / is | noun after = esta; adjective/place after = está |
| 42 | revolver | revolver / revólver | to stir, rummage / pistol | `un revolver` = revólver |
| 43 | sabana | sabana / sábana | savannah / bed sheet | `la cama`, `lavar` = sábana |
| 44 | bebe | bebe / bebé | he drinks / baby | `el bebe` = bebé; `bebe agua` = drinks |
| 45 | papa | papa / papá (also el Papa) | potato (LatAm) or Pope / dad | `mi papa` = papá; `papas fritas` = potatoes |
| 46 | mama | mama / mamá | breast / mum | `mi mama` = mamá |
| 47 | ano | ano / año | anus / year | numbers, `pasado`, `proximo` = año; never read as the first |

### 4.2 Diacritic monosyllables and pronouns

| # | Typed | Readings | Meaning | Usual cue |
|---|---|---|---|---|
| 48 | el | el / él | the / he | noun after = el; verb after = él |
| 49 | tu | tu / tú | your / you | noun after = tu; verb after = tú |
| 50 | mi | mi / mí | my / me (after a preposition) | `para mi`, `a mi` = mí; noun after = mi |
| 51 | si | si / sí | if / yes, himself | answer or `sí que` = sí; clause start = si |
| 52 | se | se / sé | (reflexive, `se` of le→se) / I know, be! | `no se` + que/clause = sé |
| 53 | te | te / té | you (clitic) / tea | `una taza de te` = té |
| 54 | de | de / dé | of, from / (that he) give, give! (usted) | `de` + noun = prep.; `que me de` = dé |
| 55 | mas | mas / más | but (archaic) / more | modern text: always más |
| 56 | aun | aun / aún | even (`aun asi`) / still, yet | `aun no`, `todavia` = aún; `aun asi`, `aun con` = aun |
| 57 | solo | solo / sólo | alone / only | **no mark needed** (RAE 2010); never an ambiguity error |

### 4.3 Interrogatives and exclamatives

| # | Typed | Readings | Meaning | Usual cue |
|---|---|---|---|---|
| 58 | que | que / qué | that, than / what | `¿`, `no se`, `dime`, `¡` = qué; otherwise que |
| 59 | quien | quien / quién | who (relative) / who | `¿`, indirect question = quién |
| 60 | cuando | cuando / cuándo | when (conj.) / when | `¿cuando…?`, `no se cuando` = cuándo |
| 61 | donde | donde / dónde | where (rel.) / where | `¿`, `no se donde` = dónde |
| 62 | adonde | adonde / adónde | to where (rel.) / to where | `¿adonde vas?` = adónde |
| 63 | como | como / cómo | as, I eat / how | `¿como…?`, `¡como…!`, `no se como` = cómo |
| 64 | cuanto | cuanto / cuánto | as much as / how much | `¿cuanto cuesta?` = cuánto |
| 65 | cual | cual / cuál | which (rel., `tal cual`) / which | `¿cual…?`, `no se cual` = cuál |
| 66 | porque | porque / por qué / porqué / por que | because / why / the reason (n.) / por + relative | `¿`, indirect question = por qué; `el porque` = porqué; rest: porque |
| 67 | sino | sino / si no | but (rather) / if not | `no X sino Y` = sino; `si no vienes` = si no |

### 4.4 Related pairs not caused by accents (same sound, different word)

Not accent errors; useful when a spelling slip changes the word:

| # | Pair | Meaning |
|---|---|---|
| 68 | a ver / haber | let's see / to have (aux.), `haber` |
| 69 | hay / ay / ahí | there is / ouch, alas / there |
| 70 | hecho / echo | made, fact / I throw |
| 71 | tubo / tuvo | tube / he had |
| 72 | vaya / valla / baya | go (subj.) / fence / berry |
| 73 | hola / ola | hello / wave |
| 74 | también / tan bien | also / so well (`tampoco` / `tan poco`) |
| 75 | con que / conque / con qué | with which / so then / with what |

## 5. Disambiguation heuristics

1. **Time words:** `ayer, anoche, ya, el año pasado, hace…` → preterite (`habló`); `siempre, todos los días, ahora, cada…` → present (`hablo`). `hoy`/`esta semana` → either (perfect/present): ask only if it matters.
2. **Subject and person:** `yo` / first-person context → `-o`; `él/ella/usted/name` → `-ó`. A future `-á` needs `mañana`, `luego`, or `cuando` + subj.
3. **Article before = noun:** `el termino`, `un cambio`, `mi trabajo` → noun reading (`término`); an article cannot precede a finite verb.
4. **Interrogative context:** `¿ ?`, `¡ !`, or after `no sé / dime / pregunto / me pregunto` → accented interrogative; otherwise unaccented relative/conjunction.
5. **Diacritic monosyllables:** noun/adjective after (`tu casa`, `mi libro`, `el coche`) → unaccented; verb or preposition around (`tú eres`, `para mí`, `él habla`) → accented.
6. **`este/esta`:** a noun follows → demonstrative; an adjective, gerund or place follows (`esta cansado`, `esta aqui`) → `está`; `que … este` → `esté`.
7. **Subjunctive vs future (`cantara/cantará`):** `si` + `-ra`, or a past-tense main clause → imperfect subjunctive; `mañana`, `cuando` + subj, future context → `-rá`.
8. **Rare readings lose:** pick the common, sentence-fitting reading; never choose the comic or taboo one (`ano`, `mama`).
9. **Still 50/50 and the NPC must act →** ask inside the fiction; otherwise accept and move on. Never lecture about accents when the game is not about them.

## 6. Log entries (examples)

```yaml
# lenient, context decides: nothing is logged
# lenient, genuinely ambiguous:
- {span: "ayer hablo con ella", fix: "ayer habló con ella", id: ES-ORTH-ACC, type: accent-ambiguous, sev: 0, shown: false}
# strict:
- {span: "cancion", fix: "canción", id: ES-ORTH-ACC, type: spelling, sev: 1, shown: true}
- {span: "espanol", fix: "español", id: ES-ORTH-TILDE, type: spelling, sev: 1, shown: true}
- {span: "tu eres", fix: "tú eres", id: ES-ORTH-DIAC, type: spelling, sev: 1, shown: true}
- {span: "papa llego", fix: "papá llegó", id: ES-ORTH-ACC, type: spelling, sev: 2, shown: true}   # meaning changes
```

## 7. Keyboard and input tips (share only on request, e.g. `?(cómo escribo ñ)`)

| Platform | How to type |
|---|---|
| Windows, **US-International** layout (add it via Settings → Language → Keyboard; switch with `Win+Space`) | accents: `'` then the vowel (`' a` → `á`); `~` then `n` → `ñ`; `"` then `u` → `ü`; `AltGr+1` → `¡`; `AltGr+/` → `¿` (`AltGr` = right Alt). For a plain apostrophe press `'` then `Space`. |
| Windows, alt codes (numeric keypad, with Num Lock) | `Alt+0225` á · `0233` é · `0237` í · `0243` ó · `0250` ú · `0241` ñ · `0252` ü · `0191` ¿ · `0161` ¡; capitals: `0193` Á · `0201` É · `0205` Í · `0211` Ó · `0218` Ú · `0209` Ñ |
| Windows, **Russian keyboard** (ЙЦУКЕН) | the Russian layout has no Latin accents: add *Spanish (Spain)* or *US-International* and switch with `Win+Space`, or `Alt+Shift`. Fastest fallback: type without marks (lenient mode accepts it) or copy the character from the GM's message. |
| macOS | hold the key, or `Option+e` then the vowel → `á`; `Option+n` then `n` → `ñ`; `Option+u` then `u` → `ü`; `Option+1` → `¡`; `Option+Shift+?` → `¿` |
| iOS / Android | long-press the letter (`a`, `e`, `i`, `o`, `u`, `n`, `?`, `!`) and slide to the variant; or add the Spanish keyboard |
| Anywhere | `Win+.` (emoji/symbol panel) on Windows; text-expansion shortcuts such as `n~` → `ñ` |

Reassure the player: in the default `accents: lenient` mode none of this affects the game; `!set accents=strict` is the only setting where it matters.
