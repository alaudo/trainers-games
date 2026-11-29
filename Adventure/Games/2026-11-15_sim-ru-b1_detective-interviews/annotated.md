# Annotated session — Detective interviews: the emerald necklace (2026-11-15, sim-ru-b1, es)
Outcome: **clean** · Turns: 15 (+ opening T00) · Checks: 15 resolutions / 14 distinct checks (final resolutions: 4 critical, 9 pass, 1 partial, 0 fail; one `fail` at T03 was retried at T04) · Variety: spain · Guidance 0 (T01–T06) → 2 (T07–T15) · Dials: −1/−1 auto after T05, −2/−2 after `!easier` (T09) · Session level (est.): **B1** (confidence: medium) — see `report.md` for the calculation.

Notes are written here in full whatever the guidance level was during play (T01–T06 showed no corrections in the game). Accents, `ñ` and `¿ ¡` are not errors (`accents: lenient`). The forms `ordenador`, `coger`, `vale` are the game's own variety (`spain`) and are not logged.

### T01 · B1 · communicative: ok
**You wrote:** Buenas noches, senor Nunez. Soy el inspector y vengo por lo del collar. Podria hacerle unas preguntas, por favor?
**Corrected:** Buenas noches, señor Núñez. Soy el inspector y vengo por lo del collar. ¿Podría hacerle unas preguntas, por favor? (only accent/¿ differences)
**Notes:**
- ✅ `Podría hacerle unas preguntas` — polite conditional [ES-REG-REQ2] with *usted* [ES-REG-USTED]; the clitic stays attached to the infinitive (`hacerle`) [ES-PRON-CLIT-POS: a gap area of G2, here correct].
**Check:** greet-usted (A2+): **¡crítico!** — usted forms, greeting and reason, plus a natural courtesy extra. Cooperación +1.

### T02 · B1- · communicative: ok
*(before this turn: `?(la vitrina)` — receptive gap, the word was bold but unglossed in the opening.)*
**You wrote:** Gracias, Gaspar. Donde estabas tu entre las nueve y las diez? Pregunto porque el collar desaparecio durante ese tiempo.
**Corrected:** Gracias, señor Núñez. ¿Dónde estaba usted entre las nueve y las diez? Pregunto porque el collar desapareció durante ese tiempo.
**Notes:**
- ✗ `estabas tú → estaba usted` — [ES-REG-USTED] (sev 1, register) *tú* and the bare first name to a 58-year-old night concierge; the setting's rule is *usted* with every witness (ru-E16a: RU «вы» ≠ «ты»). Gaspar's reaction («¿nos conocemos?») cost Cooperación −1.
- ✅ verb before the subject pronoun [ES-QUES-ORDER], `porque` clause [ES-CONN-CAUSE], `desapareció` [ES-PRET-IND].
**Check:** ask-where (B1-): pass — question word + verb before subject and a time window; the register slip is not a `requires` item (it was charged by the ledger instead).

### T03 · — · communicative: fail
**You wrote:** Что вы делали после половины десятого? Вы видели что-нибудь странное? *(whole message in Russian)*
**Model (gap chunks only):** *después de las nueve y media* · *¿qué hizo…?* · *algo raro*
**Notes:**
- Whole-L1 message: the action happened in the fiction, Gaspar could not answer. Gaps logged: `después de las nueve y media`, `¿qué hizo usted…?` (hacer → hizo), `algo raro`.
- Opportunity for [ES-PRET-IRR] (`hizo`, `vio`) → *avoided* (the message invited an irregular preterite question).
**Check:** ask-narrate (B1-): **fallado** — not in Spanish. Cooperación −1; Marcos pointed at the corridor. Tiempo −1 (scheduled tick after T03).

### T04 · A2 · communicative: ok
*(before this turn: `?(coartada)` = alibi · `?(hace un rato)` = a while ago [ES-TIME-HACE]; two receptive gaps in one message with the action.)*
**You wrote:** Si, claro, Marcos. Perdone, senor Nunez. Y despues, que hizo usted?
**Corrected:** Sí, claro, Marcos. Perdone, señor Núñez. Y después, ¿qué hizo usted?
**Notes:**
- ✅ `perdone` [ES-IMP-USTED], `usted` [ES-REG-USTED], `qué hizo` [ES-PRET-IRR] — but `hizo` was the model chunk from the T03 reply (copy within 2 turns: correct outcome, not recall, no XP).
- `Si, claro` = «Sí, claro» (the context decides: not an error in lenient mode).
**Check:** ask-narrate, **attempt 2** (B1-): pass — past-tense question + usted + «después». Final resolution of the check: pass.

### T05 · B1 · communicative: ok
**You wrote:** Buenas noches, senor Vidal. Soy el inspector. Podria decirme donde estaba usted entre las nueve y las diez? Hay algun [witness] que lo vio?
**Corrected:** Buenas noches, señor Vidal. Soy el inspector. ¿Podría decirme dónde estaba usted entre las nueve y las diez? ¿Hay algún testigo que lo vio? (indicative is acceptable here; `haya visto` would be the subjunctive alternative)
**Notes:**
- ✅ `¿Podría decirme dónde estaba usted…?` — polite request + indirect question + verb before the subject [ES-REG-REQ2, ES-QUES-INDIR, ES-QUES-ORDER, ES-IMPF-IND]: unforced B1 structures, error-free.
- 🔎 `[witness]` = **el testigo** (gap logged, `unknown_gap`).
- 💡 more natural: `¿Podría decirme dónde estuvo durante el descanso?`
**Checks:** adhoc-1 greet-usted (A2+): pass · adhoc-2 ask-where (B1-): **¡crítico!** — polite indirect frame, window given, no error. Cooperación +1. Dificultad −1 ↓ (auto): 3 support messages in 3 turns (T03 whole-L1, T04 lookups, T05 `[witness]`).

### T06 · A2+ · communicative: ok
*(before this turn: `?(por qué "dijo que necesitaba" y no "dijo que necesita"?)` — grammar lookup [ES-IND-STMT], from Gaspar's T04 line «la cocinera dijo que necesitaba hielo».)*
**You wrote:** Senores, vosotros podeis esperar alli, por favor? Vale, Marcos. Voy a coger la llave de recepcion del casillero y despues miro el ordenador. Donde don Felix guardaba su llave?
**Corrected:** Señores, ¿ustedes pueden esperar allí, por favor? Vale, Marcos. Voy a coger la llave de recepción del casillero y después miro el ordenador. ¿Dónde guardaba don Félix su llave?
**Notes:**
- ✗ `vosotros podéis → ustedes pueden` — [ES-REG-PLURAL] (sev 1, register) *vosotros* is the informal plural in Spain; the witnesses are formal contacts, so the GM answers with *ustedes/usted* (ru-E16a). Cooperación −1 (once per witness; Gaspar had already paid at T02, Aurelio paid now). Aurelio's joke: «solo me llaman así mis nietos».
- ✗ `¿Dónde don Félix guardaba su llave? → ¿Dónde guardaba don Félix su llave?` — [ES-QUES-ORDER] (sev 2) after a question word the verb comes before the subject (ru-E13d). Marcos recast it.
- Not logged (own variety, `spain`): `vale`, `coger`, `ordenador`. ✅ `voy a coger…` [ES-PER-IR-A].
**Check:** none (no pending check; the ledger penalty was charged outside a check). Tiempo −1 (tick after T06).

### T07 · B1- · communicative: ok
*(from this turn on: `!set guidance=2`, sent after T06.)*
**You wrote:** Entro en el salon y miro la cerradura de la vitrina. Esta manana he visto fotos en el catalogo y no tenia aranazos. Saco una foto con mi celular y busco [fingerprints] en el cristal.
**Corrected:** Entro en el salón y miro la cerradura de la vitrina. Esta mañana he visto fotos en el catálogo y no tenía arañazos. Saco una foto con mi móvil y busco huellas en el cristal. (no grammar errors)
**Notes:**
- ✅ `la vitrina` — own production 5 turns after the lookup: **recall** ✔ (+3 XP). ✅ `Esta mañana he visto…` — present perfect with «esta mañana» is the normal choice in Spain [ES-PERF-USE, ES-PERF-FORM]; ✅ `no tenía` [ES-IMPF-IND].
- 🌎 `celular` is understood; in Spain it is `móvil` (observation `ES-X-VARIETY`, not an error; Marcos recast it).
- 🔎 `[fingerprints]` = **las huellas (dactilares)** (gap logged).
- 💡 more natural: `Echo un vistazo a la cerradura de la vitrina.` · `Hago una foto con el móvil y busco huellas en el cristal.`

### T08 · A2+ · communicative: ok
**You wrote:** Voy a la cocina por el pasillo. Buenas noches, senora Pilar. Soy el inspector. Donde estaba usted entre las nueve y las diez? Habia mucho gente en la cocina?
**Corrected:** Voy a la cocina por el pasillo. Buenas noches, señora Pilar. Soy el inspector. ¿Dónde estaba usted entre las nueve y las diez? ¿Había mucha gente en la cocina?
**Notes:**
- ✗ `mucho gente → mucha gente` — [ES-DET-QUANT] (sev 2): *gente* is feminine singular (RU «люди» is plural; ru-S1a). A repeat of the G1 slip (`mucho gente`, G1·T08): **vocabulary item `la gente` still open** (incorrect again; Pilar recast it).
- ✅ `¿Dónde estaba usted…?` [ES-QUES-ORDER, ES-REG-USTED] · ✅ `por el pasillo` = route with *por* [ES-PREP-POR] · ✅ `había` [ES-IMPF-IND].
- 💡 more natural: `Perdone la molestia, señora Pilar. ¿Dónde ha estado usted esta noche?`
**Checks:** adhoc-3 greet-usted (A2+, Pilar irritated: +1 notch, dial −1): pass · adhoc-4 ask-where (A2+): pass.

### T09 · B1- · communicative: ok
*(before this turn: `!easier` → dials −2/−2 from T09, no auto change until after T13.)*
**You wrote:** Perdone, senora Pilar. Sabe usted si alguien contesto cuando usted pedio hielo por el interfono? Fue [точно] a las diez menos veinte, hace una hora atras?
**Corrected:** Perdone, señora Pilar. ¿Sabe usted si alguien contestó cuando usted pidió hielo por el interfono? ¿Fue exactamente a las diez menos veinte, hace una hora?
**Notes:**
- ✗ `usted pedió → usted pidió` — [ES-PRET-IRR2] (sev 1) e → i in the 3rd person (pedir → pidió, like *sentir → sintió*). Marcos recast it («Pilar pidió hielo»).
- ✗ `hace una hora atrás → hace una hora` — [ES-TIME-HACE] (sev 1) «hace» already means *ago* (RU «час назад» → *hace una hora*, ru-E11).
- ✅ `¿Sabe usted si alguien contestó…?` — indirect question with *si*, no inversion [ES-QUES-INDIR]; ✅ `Fue…` [ES-PRET-IRR].
- 🔎 `[точно]` = **exactamente** (gap logged).
**Check:** adhoc-5 ask-indirect (B1 → A2+ at dial −2): pass. Pilar added the cigar smell in the corridor (cross-check). Tiempo −1 (tick after T09); Ortega warned.

### T10 · B1 · communicative: ok
*(before this turn: `?(a eso de)` = at about, around (time).)*
**You wrote:** Vuelvo al vestibulo. Perdone, senor Nunez. Ayer hablo con el guardia y me dijo que el pasillo estaba muy oscuro por la noche. Sabe usted si alguien paso por el pasillo a eso de las diez menos veinte?
**Corrected:** Vuelvo al vestíbulo. Perdone, señor Núñez. Ayer hablé con el guardia y me dijo que el pasillo estaba muy oscuro por la noche. ¿Sabe usted si alguien pasó por el pasillo a eso de las diez menos veinte? (accent differences only)
**Notes:**
- ✅ `me dijo que … estaba muy oscuro` — correct backshift after «dijo que» [ES-IND-STMT]: **first recall of the grammar lookup** (4 turns after E06.1). ✅ indirect question [ES-QUES-INDIR] · ✅ `a eso de las diez menos veinte` (copy of the lookup, 0 turns later: correct, not recall) · ✅ `estaba` [ES-IMPF-IND].
- `hablo`/`paso` without accent: the time word *ayer* and the context decide (hablé, pasó) — no error in lenient mode.
- 💡 more natural: `Ayer estuve hablando con el vigilante y me contó que el pasillo estaba muy oscuro de noche.`
**Check:** adhoc-6 ask-indirect (B1 → A2+): **¡crítico!** Cooperación +1. Gaspar: «vi salir al señor Vidal del pasillo a las diez menos diez, pálido» → contradiction with Aurelio's «no bajé hasta oír los gritos» (interim goal 2).

### T11 · B1- · communicative: ok
**You wrote:** Senor Vidal, usted dijo que esta en su habitacion hasta los gritos, pero Gaspar lo vio salir del pasillo a las diez menos diez. Eso es una contradiccion, no?
**Corrected:** Señor Vidal, usted dijo que estaba en su habitación hasta oír los gritos, pero Gaspar lo vio salir del pasillo a las diez menos diez. Eso es una contradicción, ¿no?
**Notes:**
- ✗ `dijo que está → dijo que estaba` — [ES-IND-STMT] (sev 2, ru-E20): the situation is over (Aurelio is no longer in his room), so the verb goes back one step. One turn earlier (T10) you did it right; in the longer quote it slipped.
- ✅ `lo vio` (direct object, Spain accepts *le/lo*) and the irregular preterites `dijo`, `vio` [ES-PRET-IRR]; ✅ `pero` [ES-CONN-CONTR].
- 💡 more natural: `Señor Vidal, usted me dijo que no había bajado hasta oír los gritos, pero Gaspar lo vio salir del pasillo a las diez menos diez.` (pluperfect: [ES-PLUP-IND])
**Check:** quote-back (B1+ → B1- at dial −2): **parcial** — requires 1 (backshift) missing; contrast and usted met. Cooperación −1. The bonus quest «Usted dijo que…» stayed open.

### T12 · B1 · communicative: ok
*(before this turn: `!checks` — the list of 11 resolutions so far.)*
**You wrote:** Perdone que insista, senor Vidal, pero hay algo que no entiendo. Gaspar me dijo hace un rato que lo vio salir del pasillo, y hay aranazos nuevos en la cerradura. Podria explicarme su coartada? Me gustaria que usted me lo explica con calma.
**Corrected:** Perdone que insista, señor Vidal, pero hay algo que no entiendo. Gaspar me dijo hace un rato que lo vio salir del pasillo, y hay arañazos nuevos en la cerradura. ¿Podría explicarme su coartada? Me gustaría que me lo explicara con calma.
**Notes:**
- ✗ `Me gustaría que usted me lo explica → Me gustaría que me lo explicara` — [ES-SUBJ-IMPF] (sev 2, ru-E8a): after *me gustaría que* the verb is in the imperfect subjunctive (the same «хотел бы, чтобы…» logic as ru-E8c). Aurelio recast it («Le gustaría que se lo explicara con calma»).
- ✅ `¿Podría explicarme su coartada?` — polite request [ES-REG-REQ2]; the clitic is attached to the infinitive [ES-PRON-CLIT-POS]; `me lo` order [ES-PRON-CLIT-ORD]; ✅ `Gaspar me dijo … que lo vio` [ES-IND-STMT]; ✅ `dijo … vio` [ES-PRET-IRR].
- ✅ Two recall items produced correctly: `coartada` (8 turns after the lookup) and `hace un rato` (8 turns after).
- 💡 more natural: `Perdone que insista, señor Vidal, pero hay algo que no me cuadra.`
**Check:** confront-polite (B1+ → B1-): pass — polite request, clue named, softener. Not `crítico` because of the mood slip in a polite formula. Aurelio slipped («ni con una ganzúa… ¡yo qué sé de ganzúas!»). Tiempo −1 (tick after T12).

### T13 · B1 · communicative: ok
**You wrote:** Marcos, te cuento lo que sabemos. Pilar llamo por el interfono a eso de las diez menos veinte y Gaspar contesto, mientras Aurelio estaba en su habitacion, pero Gaspar vio el senor Vidal salir del pasillo justo antes de las diez. Cuando llegamos al salon, el cristal estuvo intacto y la cerradura tenia aranazos, asi que Aurelio [lied].
**Corrected:** Marcos, te cuento lo que sabemos. Pilar llamó por el interfono a eso de las diez menos veinte y Gaspar contestó, mientras Aurelio estaba en su habitación, pero Gaspar vio **al** señor Vidal salir del pasillo justo antes de las diez. Cuando llegamos al salón, el cristal **estaba** intacto y la cerradura tenía arañazos, así que Aurelio **mintió**.
**Notes:**
- ✗ `el cristal estuvo intacto → el cristal estaba intacto` — [ES-PRETIMP-CONTR] (sev 2, ru-E7a): a state that was already there when you arrived = imperfect; the preterite is for the events (`llegamos`, `vio`, `contestó`).
- ✗ `vio el señor Vidal → vio al señor Vidal` — [ES-PREP-PERS] (sev 1, ru-E4): *a* personal before a definite person.
- ✅ `a eso de las diez menos veinte` — **recall** of the T10 lookup (3 turns later) · ✅ `mientras Aurelio estaba…`, `justo antes de` · ✅ `te cuento lo que sabemos` [ES-REL-LOQUE] · ✅ `así que` [ES-CONN-CAUSE].
- 🔎 `[lied]` = **mentir → mintió** (gap logged).
**Check:** summarise (B1 → A2+): pass — two facts with preterite/imperfect contrast, connectors, *tú* with Marcos. Tiempo +1. 🎯 **«Cronista de la noche» completed** (+15 XP): `a eso de`, `mientras`, `justo antes de`.

### T14 · B1 · communicative: ok
**You wrote:** Marcos, sabes alguien tiene una ganzua? Tiene que ser el senor Vidal porque sabe de cerraduras y hay aranazos nuevos. Cuando Gaspar lo vio, Aurelio ya escondio el collar. Puede ser que es Gaspar, porque el mostrador estaba vacio, pero no creo que es el, ya que contesto el interfono.
**Corrected:** Marcos, ¿sabes si alguien tiene una ganzúa? Tiene que ser el señor Vidal porque sabe de cerraduras y hay arañazos nuevos. Cuando Gaspar lo vio, Aurelio ya había escondido el collar. Puede ser que sea Gaspar, porque el mostrador estaba vacío, pero no creo que sea él, ya que contestó el interfono.
**Notes:**
- ✗ `¿sabes alguien tiene…? → ¿sabes si alguien tiene…?` — [ES-QUES-INDIR] (sev 2, ru-E20): an indirect yes/no question needs *si* (RU «ли»).
- ✗ `Aurelio ya escondió → Aurelio ya había escondido` — [ES-PLUP-IND] (sev 2): an action that came before another past action (`lo vio`).
- ✗ `Puede ser que es Gaspar / no creo que es él → puede ser que sea / no creo que sea él` — [ES-SUBJ-DOUBT] (sev 2, ru-E8a): doubt and possibility take the subjunctive (same slip twice in one message = one entry).
- ✅ `Tiene que ser el señor Vidal porque…` — deduction [ES-MOD-PROB] (you chose `tiene que`, not `debe de`: the open item `debe de + inf.` is **avoided** again) · ✅ `ya que` [ES-CONN-CAUSE] · ✅ `lo vio` [ES-PRET-IRR] · ✅ `el mostrador estaba vacío` [ES-PRETIMP-CONTR].
- 💡 more natural: `Tiene que haber sido el señor Vidal: sabe de cerraduras y los arañazos son nuevos.`
**Check:** deduce (B1+ → B1-): pass — «tiene que ser» + reason with *porque*; the three slips are outside the `requires` sentences.

### T15 · B1+ · communicative: ok
**You wrote:** El culpable es el senor Vidal. Dijo que no habia bajado de su habitacion, pero Gaspar, el testigo, lo vio salir del pasillo a las diez menos diez. Aurelio mentio: bajo por la escalera de servicio, forzo la cerradura con una ganzua y escondio el collar. Lo hizo para dinero. No creo que sea otra persona, porque la cerradura tenia aranazos nuevos y no faltaba ninguna llave.
**Corrected:** El culpable es el señor Vidal. Dijo que no había bajado de su habitación, pero Gaspar, el testigo, lo vio salir del pasillo a las diez menos diez. Aurelio **mintió**: bajó por la escalera de servicio, forzó la cerradura con una ganzúa y escondió el collar. Lo hizo **por** dinero. No creo que sea otra persona, porque la cerradura tenía arañazos nuevos y no faltaba ninguna llave.
**Notes:**
- ✗ `mentió → mintió` — [ES-PRET-IRR2] (sev 1): e → i in the 3rd person (two turns after Marcos's «mintió»: a near-copy, still wrong).
- ✗ `para dinero → por dinero` — [ES-PREP-POR] (sev 2, ru-E3): the reason/motive takes *por* (RU «из-за/ради денег»).
- ✅ `Dijo que no había bajado` — reported speech with the pluperfect [ES-IND-STMT, ES-PLUP-IND]: **second recall** of the grammar lookup, in a new context ✔ · ✅ `No creo que sea otra persona` — subjunctive after doubt, correct this time [ES-SUBJ-DOUBT] · ✅ `bajó, forzó, escondió // tenía, no faltaba` — event vs background [ES-PRETIMP-CONTR] · ✅ `el testigo` — **recall** of the T05 gap, 10 turns later · ✅ `una ganzúa` (stretch word, seen at T12 and T14).
- 💡 more natural: `Fue el señor Vidal. Dijo que no había bajado, pero Gaspar lo vio salir del pasillo. Lo hizo por dinero: estaba arruinado.`
**Check:** accuse-reason (B2- → B1 at dial −2): **¡crítico!** — culprit + three supports (witness, scratched lock, no key missing) with *pero/porque*, narration in preterite/imperfect/pluperfect, doubt marker. The sev-2 slip is in the extra motive sentence. 🎯 **«Usted dijo que…» completed** (+15 XP). Tiempo −1 (final tick). **Ending: clean** (Cooperación 2 ≥ 2, Tiempo 2 ≥ 1 when accusing).

