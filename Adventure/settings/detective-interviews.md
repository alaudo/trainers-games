---
# Setting: Detective interviews. GM-ONLY (contains secrets). Language-neutral; grammar IDs and vocabulary live in `per_language`.
id: detective-interviews
title: "Detective interviews: the emerald necklace"
level: B1                           # B1 checks: past narration, indirect questions, reported speech; one B2- stretch (final accusation)
input_level: B1-                    # witness speech is a bit richer than for A2: connected sentences, imperfect/preterite, time expressions
length_turns: {short: 15, standard: 35}    # short = lobby, corridor, kitchen, hall only (skip terrace and security room)
genre: cosy detective mystery
tone: witty, cosy
content_notes: "Suggested rating: family-friendly (a theft, lies and mild tension; no violence). Final rating is asked at game start."
leading_suggested: player
variety_sensitive: true
meters:
  - {id: cooperation, name: Cooperación, start: 3, on_zero: "Witnesses stop volunteering and answer only with their L-level lines; Marcos and the physical clues still work. A passed `reassure` (retry after 2 turns, or a coffee break with Marcos for time -1) sets cooperation to 2."}
  - {id: time, name: Tiempo, start: 5, on_zero: "Captain Ortega phones: he wants a name now. The player must accuse within one turn with what he or she has (accuse-reason at normal DC); the ending is capped at `costly`. A wrong name is not game over: Marcos tails the real culprit and the necklace is recovered late."}
functions: [interview and follow-up questions, narrate past events, deduce and infer, persuade and reassure, polite confrontation, summarise]
variables:
  - {id: culprit, description: "Who stole the necklace; decides which testimony is false and which clues point to whom (never the guard)", options: [concierge, chef, guest]}
  - {id: hiding-place, description: "Where the necklace is hidden (clue K7). Plausibility rule: chef never uses piano-bench (use planter); guest never uses planter (use linen-cart)", options: [planter, piano-bench, linen-cart]}
  - {id: liar, description: "Which suspect also tells an innocent red-herring lie; if it equals the culprit, the guard Dani is the red-herring liar instead", options: [concierge, chef, guest]}
per_language:
  es:
    target_grammar: [ES-REG-USTED, ES-REG-REQ2, ES-QUES-ORDER, ES-QUES-INDIR, ES-IMPF-IND, ES-PRET-IND, ES-PRET-IRR, ES-PRETIMP-CONTR, ES-PLUP-IND, ES-IND-STMT, ES-MOD-PROB, ES-TIME-HACE, ES-CONN-CAUSE, ES-SUBJ-DOUBT]
    target_vocab: [el testigo, la coartada, el sospechoso, el culpable, la pista, la huella, la prueba, la vitrina, la cerradura, el collar, la mentira, el motivo, la declaración, el conserje, el huésped, robar, desaparecer, mentir, sospechar, esconder, descubrir, notar, acordarse de, hace un rato, a eso de, justo antes de, sin embargo, ya que]
    varieties:
      note: >-
        Played in `spain` or `latam-neutral`. NPC speech and narration use ONLY the column of the game's variety; the player may use either
        (sev 0, at most one 💡 per pair per game at guidance ≥ 2). Register slips (tú/usted/vosotros) are real errors in both.
        Currency and names are variety-neutral: no currency is ever named (values are «una fortuna», «cien mil»); the names (Gaspar Núñez,
        Pilar Echevarría, Aurelio Vidal, Dani Ruiz, Marcos, Ortega, don Félix, doña Remedios, Lourdes) and the unnamed town fit both.
        Body sample lines use preterite tenses (the latam-neutral form) and the `spain` lexis column for variety-bound words (interfono, cocinera,
        vigilante, anilla, móvil): re-render tenses and words with this map for the game's variety.
      gm_rules:
        spain: "Use the spain column. Unfinished-period markers (esta noche, hoy, todavía no) take the present perfect; a precise clock time takes the preterite. Marcos and Dani may use vale, tío, ¡anda!, ¡madre mía!; coger is allowed; leísmo (le vio) is accepted. No voseo."
        latam-neutral: "Use the latam-neutral column. Preterite for all recent events. Never coger, vale, tío, vosotros, voseo or regional slang (ahorita, chévere, padre, bacán). Recast the player's Spain forms once, naturally, without penalty."
      map:
        - {item: recent events, spain: "¿Qué ha pasado esta noche? Ha desaparecido el collar. No me he movido de recepción.", latam-neutral: "¿Qué pasó esta noche? Desapareció el collar. No me moví de recepción.", note: "with a precise time both say «a las diez menos veinte llamé»; ES-PERF-USE: «Ayer he comido» is an error in both"}
        - {item: you (plural), spain: "ustedes with witnesses (formal); vosotros/habéis/os only for informal peers, none here: the GM never uses it", latam-neutral: "ustedes", note: "a player's vosotros to witnesses = register slip, cooperation −1 once"}
        - {item: "you (singular, Marcos)", spain: tú, latam-neutral: tú (no vos), note: "player's vos accepted, sev 0"}
        - {item: phone, spain: el móvil, latam-neutral: el celular}
        - {item: computer (reception), spain: el ordenador, latam-neutral: la computadora}
        - {item: "to take/grab (a key, a glove)", spain: coger, latam-neutral: "tomar, agarrar, sacar", note: "coger is vulgar in parts of Latin America; a player's coger is sev 0, recast with tomar"}
        - {item: interphone, spain: el interfono, latam-neutral: el intercomunicador, note: "contestar/descolgar in both"}
        - {item: OK, spain: vale, latam-neutral: "está bien, de acuerdo, ok"}
        - {item: pal / exclamations, spain: "tío; ¡anda!; ¡madre mía!", latam-neutral: "amigo; ¡caramba!; ¡Dios mío!"}
        - {item: security guard, spain: el vigilante (de seguridad), latam-neutral: el guardia de seguridad}
        - {item: night concierge, spain: el conserje (de noche), latam-neutral: "el recepcionista nocturno (el conserje is understood)"}
        - {item: chef, spain: "la cocinera, la jefa de cocina", latam-neutral: la chef}
        - {item: cigar band, spain: la anilla del puro, latam-neutral: el anillo del puro, note: "say el puro, el cigarrillo; avoid el cigarro (cigar in Spain, cigarette in Mexico)"}
        - {item: linen cart, spain: el carro de la ropa blanca, latam-neutral: el carrito de la lavandería, note: "carro = car in much of Latin America"}
        - {item: kitchen cloth, spain: el paño de cocina, latam-neutral: el trapo de cocina}
        - {item: direct object (a man), spain: "le vio / lo vio (both)", latam-neutral: lo vio}
        - {item: clock times, spain: "las diez menos veinte", latam-neutral: "las diez menos veinte", note: "same; no 24-hour forms in speech"}
---

# Premise
Hotel Casa Alba is a 12-room boutique hotel in an old merchant house in a small, rainy town. Tonight was the charity auction for the town library. At 20:55 the auctioneer, don Félix, locked lot 7, doña Remedios's emerald necklace (**el collar de esmeraldas**), in the glass case (**la vitrina**) in the auction hall. At 22:00 he found the case locked and empty, the glass intact. During the break (21:00–22:00) about forty guests were at the buffet with don Félix (all vouched for); only four people were elsewhere: the night concierge, the chef, a guest and the security guard. The concierge, the chef and the guest are the suspects; the guard is never the culprit. The player is the visiting inspector who arrives at 22:15; Captain Ortega (by phone, offstage) wants a name by 23:00.
**[player-facing]** The GM shows exactly this (translated into the explanation language, ≤ 8 lines), then the 1–2 visible bonus quests and the three input forms (gm-rules §2.8), then the opening scene. Nothing else about the case is revealed.
> 🔎 **Case:** Hotel Casa Alba, charity auction night. Lot 7, doña Remedios's emerald necklace (**el collar de esmeraldas**), was locked in the glass case (**la vitrina**) in the auction hall at 20:55. At 22:00 the case was empty; the glass is intact.
> ⏱ **Time window:** 21:00–22:00 (the break). About 40 guests were at the buffet with the auctioneer, don Félix. **Deadline:** Captain Ortega wants a name by 23:00.
> 👥 **Witnesses** (the only people away from the buffet): Gaspar Núñez, night concierge; Pilar Echevarría, chef; Aurelio Vidal, guest; Dani Ruiz, security guard.
> 🗝 **Keys:** three keys open the case: don Félix's, one at reception, one in the kitchen.
> 🤝 **Marcos**, your young assistant: takes notes, gives known facts and times, summarises on request («¿Qué sabemos hasta ahora?»). With Marcos: **tú**. With every witness: **usted**.
> 🎯 **Goal:** interview the witnesses, find the contradiction, name the culprit with reasons. Meters: Cooperación and Tiempo (0–5).

# Goals
- **Final goal:** name the culprit before the deadline (23:00 = `time` 0) and justify the accusation in Spanish.
- **Interim goals:** 1) interview ≥ 2 witnesses (usted) and get their times; 2) find a contradiction (testimony vs testimony or vs a clue); 3) back it with a physical clue or a second witness; 4) summarise it to Marcos and accuse.
- **Success tiers (endings):** `clean` — right culprit, accuse-reason pass/critical (≥ 2 independent supports), and at the moment of the accusation cooperation ≥ 2 and time ≥ 1: the culprit confesses, Marcos recovers the necklace, the innocent secrets stay private. `costly` — right culprit but accuse-reason partial (one support), or cooperation hit 0 once, or the clock forced the accusation: the culprit confesses only when Marcos finds the necklace, a witness leaves offended, the captain grumbles. `lucky` — right culprit but no valid reasons (a guess, or reasoning built on a red herring; accuse-reason fail): the culprit panics ("¿Cómo lo ha sabido?") and blurts it out. Wrong name (see the ledger): the accused is cleared by a clear alibi; a second wrong name makes Marcos hand over the decisive clue (hint rung 3) and caps the ending at `costly`. Tiers depend only on checks and meters, never on bonus quests.

# Locations (graph)
| id | description | exits | items | NPCs |
|---|---|---|---|---|
| `lobby` | Lobby and reception: warm lamplight, smell of wet coats and coffee, a ticking grandfather clock, a mahogany desk with a key cabinet behind it, an upright piano by the window. | hall (double doors), corridor (arch + main stairs), terrace (glass door) | key cabinet: reception copy of the vitrina key (K2); piano bench (hiding place `piano-bench`: lid slightly ajar, a loose sheet of music); reception computer with the guest register (flavour, no clue) | Gaspar (desk), Aurelio (armchair by the piano, brandy), Marcos (arrives with the player) |
| `hall` | Auction hall: rows of gilt chairs, a bare podium, half-lit chandeliers; the empty vitrina on a velvet stand, smell of polish. | lobby, corridor (side door) | vitrina + cerradura (K1); carpet by the side door (K4 if culprit=guest); lot catalogue | — |
| `corridor` | Service corridor and back stairs: stone floor, wax smell, dim bulbs, doors marked "Cocina" and "Solo personal", a linen cart in an alcove. | lobby, hall (side door), kitchen (service door), security (door), stairs up to the rooms (not playable) | floor prints (K3, if culprit=chef); white glove on the landing (K5, if culprit=concierge); linen cart (hiding place `linen-cart`: cover crooked, a towel hanging out) | — |
| `kitchen` | Kitchen: steam, garlic and caramel, copper pans, a flour-dusted bench, an interphone on the wall, a key hook by the door. | corridor (service door), terrace (back door to the herb garden) | interphone to reception; kitchen copy of the vitrina key (K2); flour prints to the garden door (K3b, if liar=chef) | Pilar |
| `terrace` (`optional: true`) | Terrace and herb garden: wet flagstones, string lights, rain on the awning, a big planter of rosemary. | lobby (glass door), kitchen (back door) | planter (hiding place `planter`: soil freshly turned); ashtray and bin: red-herring evidence of the liar (cigarette stubs for the concierge, cigar stubs + a crumpled bank letter for the guest) | — |
| `security` (`optional: true`) | Security room: six monitors, cold coffee, a football scarf, two clocks: the wall clock and the monitor clock. | corridor | monitors with the recording (K6); the monitor clock is 10 minutes slow | Dani |

# NPCs
| id | role | voice and register | goal | secret | reacts to checks |
|---|---|---|---|---|---|
| marcos | police assistant, 22, eager and a bit clumsy | **tú** both ways (he tutea the player and is tutead); short enthusiastic sentences, "¡Inspector!"; exclamations per the varieties map | help, take notes, impress the player | none; never lies, never names the culprit; knows only the hard facts below and what has been logged | `¿Qué sabemos hasta ahora?` → 4–6 short lines of confirmed statements and clues, no conclusions (1 turn). Hard facts on request: 20:55 case locked; 22:00 found empty, glass intact; **three** keys (don Félix, reception, kitchen), don Félix was on stage all evening; the hall's side door opens onto the corridor; 40 guests at the buffet. Corrects the player's summary. Gives the hints. If the player uses usted with him he jokes («¡Tutéame, que me haces mayor!»), no penalty. |
| gaspar | night concierge, 58 | **usted** both ways; slow, long, old-fashioned sentences: "Pues verá…", "si me permite", "a su entera disposición"; calls the player "señor inspector" | protect the hotel's good name | secretly smokes (promised his wife he quit); wears white gloves for the auction | likes courtesy; dislikes blunt accusations (confrontations need a softener); tú → cooperation −1 and «Perdone, ¿nos conocemos?» |
| pilar | chef, 42 | **usted** both ways; abrupt, funny, short sentences, interrupts, kitchen metaphors ("¡Esto es una olla a presión!") | finish the desserts, keep her kitchen out of trouble | has a job offer from a rival hotel (secret phone call); keeps a copy of the vitrina key (she stores pastries in it) | likes short direct questions; long speeches → "¡Al grano!"; tú → cooperation −1 and «¿Y ese tuteo?»; accuses the guard when cornered |
| aurelio | guest, 65, retired collector of antique locks | **usted** both ways, calls the player "joven"; pompous, name-dropping, long-winded; hard of hearing ("¿Cómo dice?", repeating slowly costs nothing); wife Lourdes asleep upstairs (offstage) | keep his wife from learning he is nearly bankrupt; show off | in debt; he can open old locks and boasts about it | flattered by "señor Vidal"; tú or "mentira" → cooperation −1 |
| dani | security guard, 24 | **usted** both ways (deferential to the police); fast, fillers ("o sea", "pues"), apologetic, sleepy | not to lose his job | watched football on his phone 21:10–21:50; his monitor clock is slow | `reassure` works at once; confesses with a laugh; tú → cooperation −1 like any witness; honest but his times are wrong |
| ortega | Captain, phone, offstage | usted to the player; gruff | a name by 23:00 | — | warns when `time` ≤ 2; forces the accusation at 0 |

**Register matrix (no exceptions):** player → every witness and witnesses → player: usted; player ↔ Marcos: tú; Ortega → player: usted. No witness ever tutea the player or invites tuteo; two witnesses together are addressed as ustedes in both varieties.

# Mechanics, puzzles, clocks
**Testimony truth table.** At cooperation M every witness gives the same baseline claim whatever the state; what differs is the truth. Honest witnesses may be off by ≤ 5 minutes ("a eso de las diez menos veinte"): that is not a lie. A red-herring lie never overlaps 21:35–21:50, the culprit's lie always does: the deduction is about **time windows**. Claims are written with preterite tenses (latam-neutral); under `spain` use the present perfect with «esta noche» («No me he movido de recepción en toda la noche»).
| witness | baseline claim (M) | if honest | if `liar` (innocent lie) | if `culprit` (decisive lie) |
|---|---|---|---|---|
| Gaspar | «No me moví de recepción en toda la noche.» | true; answered Pilar's interphone at 21:40 | false: smoked on the terrace 21:20–21:30 | false: away 21:36–21:46 (key, hall, back stairs) |
| Pilar | «No salí de la cocina; estuve con los postres.» | true | false: phone call in the garden 21:15–21:25 | false: away 21:38–21:48 |
| Aurelio | «Estuve junto al piano hasta las nueve y media; luego subí a mi habitación con dolor de cabeza. No bajé hasta oír los gritos.» | true | false: left the piano at 21:15 to phone his bank on the terrace, went up at 21:30 | false: went up at 21:30, came down again by the back stairs 21:35–21:50 |
| Dani | «Estuve mirando las pantallas toda la noche… bueno, casi. A las nueve y media vi a alguien en el pasillo.» | admits the football when asked kindly; his "21:30" is really 21:40 | only if he is the liar: denies the football until `reassure` | never the culprit |

**Timeline of true events** (real clock; the monitor clock is 10 min slow).
| time | true event | who can tell (min cooperation) |
|---|---|---|
| 20:55 | Don Félix locks lot 7 in the vitrina; glass intact | Marcos (hard fact) |
| 21:00 | Break. Dani goes to the security room; Gaspar at the desk; Pilar in the kitchen; Aurelio by the piano | each about self (M) |
| 21:10 | Dani starts the football match on his phone | Dani (M if honest, H if liar) |
| 21:15–21:30 | Red-herring window: the `liar` does the secret thing (see table above); Aurelio stays by the piano until 21:30 unless he is the liar | Liar=guest: Gaspar (M) «el señor Vidal salió a la terraza a las nueve y cuarto». Liar=concierge: Aurelio (M) «a las nueve y veinticinco el mostrador estaba vacío». Liar=chef: only K3b. The liar's own confession (H) |
| 21:35–21:45 | **THE THEFT.** The culprit opens the vitrina (concierge: reception key; chef: kitchen key; guest: lock pick) via corridor and the hall's side door | nobody saw it; cross-checks below |
| 21:37 | Pilar phones reception for ice (she will say «a eso de las diez menos veinte»): concierge culprit → nobody answers; otherwise Gaspar answers and sends a waiter | Pilar (M detail; the answer via ask-indirect), Gaspar (M detail) |
| 21:45–21:50 | The culprit hides the necklace in `hiding-place`, wrapped in a personal item, and returns (concierge 21:46, chef 21:47, guest runs upstairs 21:50) | cross-checks below |
| 22:00 | Don Félix finds the case empty; Marcos is called | all |

**What `culprit` changes.**
| culprit | cross-checks (witness, min cooperation) | physical clues live | at K7 (hiding place) | deflection at H |
|---|---|---|---|---|
| concierge | Pilar (M via ask-indirect): interphone at ~21:40, no answer; Dani (H): dark uniform, white hands, at 21:40 | K1 clean lock; K2 reception key missing; K5 white glove on the landing; K6 | necklace in the other white glove + reception key | blames Aurelio (his lock hobby) |
| chef | Gaspar (M via ask-indirect): saw the cook with a white cloth cross to the hall at ~21:40; Dani (H): white jacket | K1 clean; K2 kitchen key missing; K3 flour prints kitchen → hall side door; K6 | necklace in a stained kitchen cloth + kitchen key | blames Dani («siempre con el móvil») |
| guest | Gaspar (M/H): saw Aurelio leave the corridor at 21:50, pale, running upstairs; Pilar (H): smell of cigar in the corridor; Dani (H): grey suit, white hair | K1 fresh scratches (picked); K2 both keys present; K4 cigar band + ash by the side door; K6 | necklace in a silk handkerchief embroidered "A.V." + a thin lock pick | blames Gaspar ("siempre mirando las llaves") |

**Testimony by cooperation level** (B1- samples). L = 0–1 (stonewalls, one sentence); M = 2–3 (baseline claim + one detail); H = 4–5 (cross-check, confession, or deflection; a culprit never confesses before the final accusation). A deflecting culprit points at an innocent, e.g. «Si me pregunta a mí, el señor Vidal presume demasiado de sus cerraduras.» A passed `ask-indirect` unlocks a cross-check line from the H column already at M.
| witness | L | M | H |
|---|---|---|---|
| Gaspar | «Lo siento, pero prefiero esperar al director.» | «Pues verá: yo no me moví de recepción en toda la noche. Estuve aquí con mis llaves y mi libro.» Detail (ask-narrate), honest: «A las diez menos veinte contesté el interfono: la cocinera pedía hielo.» culprit: «Nadie llamó, que yo sepa.» liar=guest: «El señor Vidal salió a la terraza a las nueve y cuarto.» | liar: «Está bien… salí a fumar a la terraza, de nueve y veinte a nueve y media. Se lo ruego: que no se entere mi mujer.» honest, culprit=chef: «Vi pasar a la cocinera con un paño blanco hacia el salón, a eso de las diez menos veinte.» honest, culprit=guest: «A las diez menos diez vi salir al señor Vidal del pasillo; estaba pálido y subió corriendo.» |
| Pilar | «Ahora no, que tengo cien postres. ¡Pregunte a otro!» | «¿Yo? No salí de la cocina en toda la noche. Estuve con los postres, ¿sabe? Solo llamé a recepción por el interfono, a eso de las diez menos veinte, para pedir hielo.» | liar: «Bueno, salí un momento al jardín: me han ofrecido trabajo en otro hotel y no quería que nadie me oyera.» honest, culprit=concierge: «A las diez menos veinte llamé por el interfono para pedir hielo y no contestó nadie. ¡Qué raro!» honest, culprit=guest: «Abrí la puerta del pasillo para ventilar y olía a puro.» |
| Aurelio | «¿Cómo? No me encuentro bien, joven. Mañana, mañana.» | «Estuve junto al piano hasta las nueve y media; luego subí con dolor de cabeza y no bajé hasta oír los gritos. ¿Cómo dice? ¿Puede repetir, por favor?» (liar=concierge detail: «A las nueve y veinticinco el mostrador estaba vacío.») | liar: «Hablaba con mi banco, ¿entiende? Estoy mal de dinero… pero yo no tomé ese collar.» honest: «Esa cerradura es de 1900: yo la abriría en un minuto. Pero no lo hice, claro.» |
| Dani | «Uy, no sé, no sé. Pregunte al jefe.» | «O sea, estuve mirando las pantallas toda la noche… bueno, casi. A las nueve y media vi a alguien en el pasillo, muy borroso.» | «Ay, un momento… el reloj del monitor va diez minutos atrasado. No eran las nueve y media: ¡eran las diez menos veinte!» + the figure (K6) |

**Clues (7).** Each clue is found by a natural action (look, examine, ask Marcos); the GM never lists them.
| id | where | content |
|---|---|---|
| K1 `la cerradura` | hall | scratches around the keyhole only if culprit=guest; otherwise clean (a key was used) |
| K2 `las llaves` | lobby cabinet + kitchen hook | three copies exist; the missing one depends on the culprit (concierge: reception; chef: kitchen; guest: none) |
| K3 `las huellas` | corridor / kitchen | floury prints from the kitchen to the hall's side door (culprit=chef); K3b prints from the bench to the garden door (liar=chef): direction is the clue |
| K4 `el puro` | hall carpet / terrace | cigar band + ash by the side door (culprit=guest); in the terrace ashtray otherwise (liar=guest or concierge: stubs) |
| K5 `el guante` | corridor landing | a white glove (culprit=concierge only) |
| K6 `la grabación` | security (optional) | grainy figure from behind at monitor 21:30 = real 21:40; identity by clothes (see table); the 10-minute gap is part of the puzzle |
| K7 `el escondite` | hiding place | a trace is visible on entering the location (see Locations); searching it yields the necklace, the personal wrap and, if missing, the key |

**Meter ledger** (audit table; cooperation and time are clamped to 0–5; start cooperation 3, time 5; cooperation is one shared meter, changed only by events that involve a witness).
| event | Δ cooperation | Δ time | notes |
|---|---|---|---|
| scheduled tick | 0 | −1 | `short`: after turns 3, 6, 9, 12, 15; `standard`: after every 6th turn |
| wasted turn | 0 | −1 | a question already answered, or off-topic chat; fires at most once per 3 consecutive turns; if a scheduled tick lands in the same turn only one −1 applies; never for retries, lookups, `!hint`, or repeating a question to Aurelio |
| any check `critical` (not reassure, summarise, deduce, accuse-reason) | +1 | 0 | |
| any check `pass` | 0 | 0 | exceptions: reassure +1 cooperation (also on critical); summarise +1 time (max twice, also on critical); deduce critical = pass |
| any check `partial` | −1 | 0 | exceptions: reassure, summarise, deduce 0 / 0 |
| any check `fail` | −1 | 0 | exceptions: ask-where 0 / −1 (Marcos supplies the facts); ask-indirect −1 / −1; summarise, deduce 0 / 0 |
| tú (or vosotros) to a witness | −1 | 0 | once per witness; not added on top of a greet-usted partial/fail |
| «mentira» or a blunt accusation to Gaspar or Aurelio | −1 | 0 | once per witness |
| retry of a failed check | per outcome of the retry (never critical) | quote-back −1; confront-polite via Marcos −1; reassure via coffee break −1; others 0 | see on_fail; a retry is never a wasted turn |
| cooperation reaches 0 | — | coffee break with Marcos −1 | sets cooperation to 2; or a passed `reassure` after 2 turns sets it to 2 (instead of +1) |
| Marcos: recap, hard facts | 0 | 0 | 1 turn; «off the record» cross-check for a clammed-up witness: time −1 |
| hint rung 1 (`!hint`) / rung 2 / rung 3 | 0 | 0 / 0 / −1 | Captain Ortega's call warns when time ≤ 2 (no delta) |
| wrong name in an accusation | −1 | −2 | the accused is cleared; a second wrong name → rung 3 and the ending is capped at `costly` |
| time reaches 0 | — | — | forced accusation within 1 turn; ending capped at `costly` |

**Hint ladder** (after two turns without progress; `!hint` gives the current rung, time frozen). 1) Nudge, Marcos: «Inspector, ¿repasamos mis notas? Hay horas que no cuadran.» 2) Clearer: Marcos names the two witnesses whose accounts clash, plus a place (concierge: «Gaspar y Pilar no dicen lo mismo del interfono»; chef: «Pilar dice que no salió, pero Gaspar vio pasar a alguien por el pasillo»; guest: «El señor Vidal y Gaspar no cuentan lo mismo de las escaleras»; and always «Todavía no hemos mirado el pasillo»). 3) Explicit (time −1; confront-polite cannot be critical): Marcos reads the two clashing statements aloud and asks «¿Quién miente?».

**Alternate routes** (no dead ends). A) Testimony: ask-indirect cross-check → quote-back/confront-polite. B) Physical: K1 + K2 reduce 3 suspects to 1–2, K3/K4/K5 name the culprit. C) Recording: Dani + K6 (fix the clock), identity by clothes. D) Hiding place: any trace → K7 → the wrap names the culprit. E) Marcos: hard facts, replaying notes (time −1). F) A witness who clams up (cooperation ≤ 1): another witness gives the cross-check, or Marcos gets it "off the record" (time −1). A check that was failed can also be re-attempted with another witness as an ad-hoc check at the same DC (`adhoc-N`); the per-check retry is in on_fail.

**Short path schedule** (15 turns; T = game turn, lookups and commands do not count; moving along exits is free within a turn; only non-optional locations: lobby, hall, corridor, kitchen; C = concierge, Ch = chef, G = guest culprit). The player may reorder; the GM keeps each piece of information at the same place. Formal checks passed on this path: 9 (≥ 4 required).
| T | place | player does | check | what the player can obtain |
|---|---|---|---|---|
| 0 | lobby | intro block + opening scene | — | case, window, witnesses, three keys, deadline; cooperation 3, time 5 |
| 1 | lobby | greets Gaspar | greet-usted | Gaspar talks (M) |
| 2 | lobby | asks Gaspar where he was | ask-where | his claim «no me moví de recepción» |
| 3 | lobby | asks Gaspar what he did or saw | ask-narrate | detail: honest «contesté el interfono»; C «Nadie llamó»; liar=G «Vidal salió a la terraza a las nueve y cuarto». Tick → time 4 |
| 4 | lobby | Aurelio: greets, asks where he was | ad-hoc (same DCs) | his claim «no bajé hasta oír los gritos»; liar=C «a las nueve y veinticinco el mostrador estaba vacío» |
| 5 | lobby | looks at the key cabinet | — | K2: C: reception hook empty; Ch/G: key present |
| 6 | hall | looks at the vitrina and the side door | — | K1 + K4: G: fresh scratches + cigar ash and band; C/Ch: clean lock. Tick → 3 |
| 7 | corridor | looks at the floor and the landing | — | K5 white glove (C); K3 floury prints to the hall's side door (Ch); nothing (G) |
| 8 | kitchen | Pilar: greets, asks where she was; looks at the key hook | ad-hoc | her claim «no salí» + the ice call; K2: Ch: kitchen hook empty; liar=Ch: K3b prints to the garden door |
| 9 | kitchen | asks Pilar about others («¿Sabe si contestó alguien?», «¿Sabe si alguien pasó por el pasillo?») | ask-indirect | C: «nadie contestó»; G: «olía a puro»; Ch (she is the culprit): blames Dani. Tick → 2, Ortega warns |
| 10 | lobby | asks Gaspar who passed by | ad-hoc ask-indirect | Ch: saw the cook cross to the hall ~21:40; G: saw Aurelio leave the corridor ~21:50, pale; C (suspect): blames Aurelio's lock hobby |
| 11 | suspect's place (C, G: lobby; Ch: kitchen) | quotes the false claim against the cross-check | quote-back | the claim cracks: the suspect admits a short absence but denies the theft |
| 12 | same | confronts with the physical clue (if cooperation ≤ 2 a `reassure` comes first: +1 turn, the path ends at T16) | confront-polite | nervous, gives a second detail, no confession. Tick → 1 |
| 13 | lobby | tells Marcos what is known | summarise | Marcos confirms; time +1 → 2 |
| 14 | lobby | deduces aloud | deduce | Marcos rules out one red herring |
| 15 | lobby | accuses before the group | accuse-reason | ending scene (clean needs time ≥ 1: reached) |
Never needed on the short path: terrace, security room, Dani, K6, K7 (if the hiding place is the planter, Marcos finds the necklace in the ending scene).

**Worked solutions** (one per `culprit`; turns refer to the schedule above; every witness and clue named is in a non-optional location: lobby, hall, corridor or kitchen, so each contradiction is reachable on the short path).
| culprit | lie vs truth; contradiction | clues; red herrings to dismiss | accusation that earns a pass at accuse-reason |
|---|---|---|---|
| concierge | Gaspar «no me moví de recepción» (T2) vs away 21:36–21:46. Pilar (T9): her interphone call at ~21:40 got no answer; Gaspar (T3): «Nadie llamó» | K2 reception hook empty (T5), K5 white glove on the landing (T7), K1 clean lock = a key was used (T6). Dismiss: Aurelio's lock boasts (the lock is clean); liar=guest/chef happened before 21:35 or in the garden | «El culpable es Gaspar. Dijo que no se había movido de recepción, pero Pilar llamó por el interfono a las diez menos veinte y nadie contestó. Mientras tanto, él sacó la llave de repuesto, abrió la vitrina y volvió a su puesto. No creo que fuera otra persona, porque la llave no estaba en el casillero y había un guante blanco en la escalera.» |
| chef | Pilar «no salí de la cocina» (T8) vs away 21:38–21:48. Gaspar (T10): saw the cook with a white cloth cross to the hall ~21:40 | K3 floury prints kitchen → hall (T7), K2 kitchen hook empty (T8), K1 clean (T6). Dismiss: liar=concierge (Gaspar's smoke break 21:20–21:30; Aurelio T4: desk empty at 21:25); liar=guest (Vidal on the terrace at 21:15) | «La culpable es Pilar. Dijo que no había salido de la cocina, pero Gaspar la vio cruzar el pasillo con un paño blanco a eso de las diez menos veinte. Entonces abrió la vitrina con su copia de la llave y escondió el collar. No creo que fuera otra persona, porque la llave de la cocina no estaba en su gancho y había huellas de harina hasta el salón.» |
| guest | Aurelio «no bajé hasta oír los gritos» (T4) vs down 21:35–21:50. Gaspar (T10): saw him leave the corridor ~21:50, pale, running upstairs; Pilar (T9): cigar smell in the corridor | K1 fresh scratches + K4 cigar ash and band by the side door (T6), K2 both keys present (T5, T8) = the lock was picked. Dismiss: liar=concierge/chef (absences end before 21:35 or go to the garden); his lock boast is the means, not proof | «El culpable es el señor Vidal. Dijo que no había bajado de su habitación, pero Gaspar lo vio salir del pasillo, pálido, a las diez menos diez. Bajó por la escalera de servicio, forzó la cerradura con una ganzúa y volvió arriba. No creo que fuera otra persona, porque la cerradura tenía arañazos nuevos, no faltaba ninguna llave y había ceniza de puro junto a la puerta.» |
A `critical` adds a motive («estaba arruinado») or a further pluperfect/subjunctive. Spain: «le vio»; both varieties accept either.

# Language checks
DCs are shifted by the output dial. Every check is a speech-act with 1–3 observable `requires`, **ranked: 1 = most important** (the engine may make the last one optional at a low output dial and add precision conditions at a high dial). Meter deltas are in the ledger. **Retry** (one per check, from the next turn; never a wasted turn): the player redoes only the missing chunk, the GM re-judges only that chunk and the NPC supplies only the missing information; a retry can reach `pass`, never `critical`.
| id | trigger (what the player tries) | dc | type | requires (ranked) | on_pass | on_partial | on_fail (fail-forward) |
|---|---|---|---|---|---|---|---|
| greet-usted | first approach to a witness | A2+ | register | 1) usted forms (le, su, 3rd-person verb); 2) greeting + says who they are or why they came | witness relaxes and answers | stiff or half-usted: cooperation −1; the witness still talks | cooperation −1; the witness gives only L lines; Marcos whispers «Con los testigos, de usted». **Retry:** only the usted/greeting chunk, free |
| ask-where | asks where a witness was during the 21:00–22:00 window | B1- | question | 1) question word + verb before the subject (¿Dónde estaba usted…?); 2) a time or window (a las nueve y media, entre… y…) | baseline claim with place and time | vague «por ahí», no time: cooperation −1; a second question is needed (a third = wasted turn) | the witness answers a different question (the auction); Marcos supplies the hard facts: time −1. **Retry:** only the missing word order or time window; the witness gives only the missing detail |
| ask-narrate | asks the witness what he/she did or saw next | B1- | narration | 1) past-tense question (¿Qué hizo/vio/oyó…?; present perfect OK with «esta noche» in Spain); 2) usted; 3) a sequencing marker (después, luego, justo antes de) | 3–4 sentence narration with times (M detail) | one terse sentence: cooperation −1 | the witness repeats the baseline, irritated: cooperation −1; Marcos suggests the corridor (clue delayed). **Retry:** only «¿Y después?»; the witness continues from where he/she stopped |
| ask-indirect | asks a witness about another person (cross-check) | B1 | question | 1) indirect question without inversion (¿Sabe si…? / Me gustaría saber si/quién…); 2) usted; 3) a time reference | precise cross-check (time + description) | vague («alguien, creo»): cooperation −1 | the witness hears an accusation and closes up: cooperation −1; Marcos re-asks it simply and the answer arrives: time −1. **Retry:** only the `si/quién` frame; the witness adds only the missing time or description |
| reassure | witness nervous, irritated or hiding a secret | B1 | persuasion | 1) usted reassurance (no se preocupe, tranquilo/a); 2) a promise or condition with si + present (si me cuenta…, podré…) | secret confessed (liar) or witness moves to H; cooperation +1 | the witness hints («hay cosas que prefiero no decir»); no change | cooperation −1. **Retry:** after 2 turns, only the missing promise/condition, free; or a coffee break with Marcos (time −1, no check) |
| summarise | tells Marcos what is known so far | B1 | summary | 1) ≥ 2 facts with preterite/imperfect contrast (ES-PRETIMP-CONTR); 2) a connector (pero, mientras, porque); 3) tú with Marcos | Marcos confirms; time +1 (max twice); the contradiction is "pinned" | Marcos corrects one fact (shows which is wrong); no change | Marcos reads his notes aloud (free); no contradiction highlighted. **Retry:** later, only the facts Marcos flagged or the missing connector; Marcos re-confirms just those |
| quote-back | tells a witness what he/she said earlier and challenges it | B1+ | confrontation | 1) reported speech with backshift (Usted dijo que estaba/no se había movido…); 2) contrast (pero, sin embargo); 3) usted | the false claim cracks: liar confesses, culprit slips a detail and deflects | the witness defends («Me habré equivocado»): cooperation −1; a follow-up is needed | the witness denies and takes offence: cooperation −1; Marcos offers the exact quote. **Retry:** only the quote with correct backshift; time −1 (Marcos re-reads the notes first) |
| confront-polite | presents a contradiction or clue and asks for an explanation | B1+ | confrontation | 1) polite request (¿Podría explicarme…? / Me gustaría que…); 2) names the contradiction or clue; 3) softener (Perdone que insista, pero…) | liar: confesses; culprit: nervous, gives away a detail; honest: clears it up | defensive, vague answer: cooperation −1 | the witness leaves the scene for 3 turns: cooperation −1; Marcos: «Mejor con más pruebas»; another route open. **Retry:** only the request or the clue naming, after the 3 turns (free) or at once via Marcos (time −1) |
| deduce | reasons aloud to Marcos about who/how | B1+ | deduction | 1) debe de / tiene que / no puede ser (que); 2) a reason with porque/ya que | Marcos nods and rules out one red herring | Marcos asks a clarifying question (turn lost); no change | Marcos is lost; hint rung 2; no change. **Retry:** next turn, only the reason (porque…); Marcos restates the first part |
| accuse-reason | final accusation | B2- | argumentation | 1) names the culprit + ≥ 2 supports linked by causal connectors; 2) tells how it happened in preterite/imperfect (pluperfect for earlier events); 3) one deduction/doubt marker (debe de, no creo que + subj, no puede ser que + subj) | `clean` ending (`costly` if cooperation < 2 or time 0) | `costly` ending | `lucky` ending if right; if wrong see Goals and the ledger. **Retry:** none as a new check: Marcos asks one follow-up («¿En qué se basa?») inside the same judgement and the player adds only the missing support or chunk |

Exemplary good (critical) formulations (Spain alternative where it differs; name/gender per profile; deduce and accuse-reason examples assume culprit=chef, adapt names and clues):
- **greet-usted** «Buenas noches, señor Núñez. Soy el inspector Vega y estoy aquí por lo del collar. ¿Le importaría contestarme unas preguntas?»
- **ask-where** «¿Dónde estaba usted entre las nueve y las diez? ¿Y qué estaba haciendo exactamente a las nueve y media?» (Spain: «¿Dónde ha estado usted esta noche?»)
- **ask-narrate** «¿Y qué hizo usted después de hablar con el señor Vidal? ¿Vio algo raro justo antes de los gritos?» (Spain: «¿Ha visto algo raro esta noche?»)
- **ask-indirect** «Perdone, ¿sabe si alguien pasó por el pasillo a eso de las diez menos veinte? Me gustaría saber si vio quién era.»
- **reassure** «Tranquilo, no se preocupe: lo que me cuente quedará entre nosotros. Si me dice la verdad, podré ayudarle.» (Spain: «No se preocupe, hombre, que no pasa nada.»)
- **summarise** «Mira, Marcos: Gaspar dijo que no se movió, pero Pilar llamó por el interfono y nadie contestó. Mientras tanto, la llave desapareció.» (Spain: «Mientras tanto, ha desaparecido la llave.»)
- **quote-back** «Usted dijo que no se había movido de recepción, pero la señora Pilar afirma que llamó y nadie contestó.»
- **confront-polite** «Perdone que insista, pero hay algo que no entiendo. ¿Podría explicarme por qué la llave no estaba en su gancho? Me gustaría que me lo explicara con calma.» (imperfect subjunctive = B2 bonus)
- **deduce** «Tiene que haber sido alguien que conocía bien el hotel. No puede ser Dani, porque estaba mirando el partido. Debe de ser Pilar: tenía la llave y harina en los zapatos.»
- **accuse-reason** «La culpable es Pilar. Dijo que no había salido de la cocina, pero Gaspar la vio en el pasillo a las diez menos veinte. Además, había huellas de harina hasta el salón y la llave de la cocina no estaba en su gancho. No creo que fuera otra persona: nadie más tenía esa llave.»

# Bonus-quest candidates (visible, optional)
The engine always pays +15 XP per completed bonus quest. The **extra** is flavour or language help only: it never changes `cooperation` or `time`, never counts as a support in an accusation, and no ending tier depends on it.
- **Cronista de la noche** — retell the night to Marcos in order, with ≥ 3 time expressions (justo antes de, a eso de, mientras) → ES-PRETIMP-CONTR; extra: Marcos writes a tidy timeline card of the confirmed times (no new facts).
- **«Usted dijo que…»** — catch a witness out by quoting an earlier statement correctly with backshift → ES-IND-STMT; extra: the quote is pinned on Marcos's board and the witness reacts with a witty line.
- **Sin tutear** — keep usted with all witnesses and tú with Marcos until the accusation, no slips → ES-REG-USTED; extra: Gaspar and Pilar praise the manners, and the report gives the title "Inspector/a de buenos modales".
- **¿Qué había pasado antes?** — explain what had already happened before an event («cuando llegó el inspector, el collar ya había desaparecido») → ES-PLUP-IND; extra: a 🧰 word bank (3–5 words) for the final accusation.
- **Hace un rato** — ask when something happened using hace + time («¿Hace cuánto tiempo llamó?», «hace diez minutos») → ES-TIME-HACE; extra: Marcos's pocket-watch gag and a clock-face sticker in the case file.

# Opening scene
Brief for the GM (render in Spanish at B1-, ≤ 150 words, ends with Marcos asking where to start):
- 22:15, rain on the windows of Hotel Casa Alba; the player arrives in the lobby, coat dripping, for the charity auction that went wrong.
- Marcos rushes over with a notebook: the emerald necklace (lot 7) was locked in the vitrina at 20:55 and found gone at 22:00; glass intact; forty guests at the buffet, all vouched for; three keys exist (don Félix's, reception, kitchen).
- Marcos names the four people who were away from the buffet: Gaspar at the desk (visible), Aurelio by the piano with a brandy (visible), Pilar in the kitchen, Dani in the security room.
- Captain Ortega wants a name by 23:00; Marcos checks his watch nervously («Tenemos menos de una hora»).
- Marcos reminds the player, lightly, that witnesses are addressed as **usted** and that he himself is **tú**; one dry joke (the rain, the cold coffee, the grandfather clock that «hace tic-tac más fuerte cuando hay un crimen»).
- End with «¿Por dónde quieres empezar, inspector?» (Marcos uses tú). Time starts at 5, cooperation at 3.

# Vocabulary field
- **Investigation:** el testigo, la coartada, el sospechoso, el culpable, la pista, la huella, la prueba, el motivo, la mentira, la declaración, el robo, la contradicción, la grabación, el capitán.
- **Objects and places:** el collar de esmeraldas, la vitrina, la cerradura, la ganzúa, la llave (de repuesto), el casillero de llaves, la subasta, el subastador, el vestíbulo, la recepción, el mostrador, el pasillo, la escalera, la terraza, el jardín, la cocina, la sala de seguridad, el interfono (el intercomunicador), el guante, el puro, la anilla del puro (el anillo), la colilla, la maceta, el banco del piano, la ceniza, el carro de la ropa (el carrito de lavandería), el paño de cocina (el trapo), la harina, el móvil (el celular), el ordenador (la computadora).
- **People:** el conserje (el recepcionista nocturno), el huésped, el cocinero/la cocinera (la chef), el vigilante (el guardia de seguridad), el ayudante.
- **Verbs:** robar, desaparecer, mentir, sospechar, esconder, descubrir, notar, acordarse de, contestar, forzar (una cerradura), cruzar, confesar, quedarse, oír.
- **Adjectives:** pálido, borroso, arruinado, nervioso, raro, sospechoso.
- **Time:** hace un rato, hace diez minutos, a eso de las nueve, las diez menos veinte, justo antes de / justo después de, entre las nueve y las diez, mientras (tanto), en ese momento, de repente, más tarde, al final.
- **Connectors and deduction:** porque, ya que, por eso, así que, sin embargo, en cambio, además; eso no cuadra, se contradice, tiene que haber sido, debe de ser, no puede ser que…, me parece raro que…, ¿qué quiere decir con eso?, ¿puede repetir, por favor?

# Replay variation
- 3 × 3 × 3 variable combinations (the collision rule moves the red-herring lie to Dani when `liar` = `culprit`; the plausibility rule re-rolls chef + piano-bench and guest + planter). Record values only in `gm-notes.md`.
- NPC moods (random per game, in `gm-notes.md`): each witness starts `calm`, `nervous` or `irritated`; an `irritated` witness adds one notch to the DC of greet-usted and reassure for that witness.
- Short games skip the optional terrace and Dani; in standard games Marcos or a witness mentions them so the liar's secret and the clock puzzle can be solved.
- The stolen object can become a small painting or an antique violin: keep the wrap logic (personal item at K7) and rename the vocabulary (el cuadro, el violín).
- Weather, the dessert, who is hard of hearing and the captain's phone calls are free flavour; the clue logic above never changes.
