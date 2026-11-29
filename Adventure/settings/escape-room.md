---
# GM-ONLY template (contains secrets). The player only sees the instance's setting.md written from it. Schema: _template.md
id: escape-room
title: "Escape room: the clockmaker's study"
level: B1                           # output level
input_level: A2+
length_turns: {short: 15, standard: 35}
genre: puzzle, mystery
tone: playful-tense
content_notes: "Suggested rating: family-friendly. Mild time pressure and a theatrical (never threatening) host; no violence. Final rating is asked at game start."
leading_suggested: gm               # works with guided (adds scaffold: choices)
variety_sensitive: true
meters:
  - {id: time, name: Campanadas, start: 5, on_zero: "Don Aurelio 'adds minutes' (time -> 2) with a penalty: the hatch jams (voice only, Lucía must read objects aloud) and the keypad allows only 2 more attempts. A second zero -> Lucía decodes and says the code herself (ending costly), unless check plea-relent passes."}
  - {id: hints, name: Pistas, start: 2, on_zero: "No tokens left: Don Aurelio sells a hint rung (or a !hint nudge) for 1 campanada instead; Lucía still gives a free observation from her room after 2 stalled turns."}
hint_cost: {bang_hint: "1 token", in_fiction_request: "polite-hint check, 1 token on pass"}
functions: [describe, give instructions, polite request, deduce, hypothesise, narrate past, ask for information]
variables:
  - {id: code, description: "Order of the 4 symbols on Lucía's wall panel (left to right); fixes the 4-digit code via the cipher (triángulo=3, círculo=1, cuadrado=7, estrella=4)", options: [A-3174, B-4731, C-1437]}
  - {id: key-place, description: "Where the small brass key is hidden in the study", options: [book-in-bookcase, desk-lamp-base, behind-painting]}
  - {id: cipher-carrier, description: "Object in the trunk that carries the player's half of the cipher", options: [music-box, pocket-watch, notebook]}
per_language:
  es:
    target_grammar: [ES-HAY-EST, ES-ADJ-POS, ES-ESTAR-LOC, ES-PREP-DE, ES-QUES-ORDER, ES-IMP-TU, ES-CONN-SEQ, ES-IMP-CLIT, ES-REG-REQ2, ES-MOD-PROB, ES-COND-SI1, ES-PRET-IND, ES-PRETIMP-CONTR, ES-COND-SI2]
    target_vocab: [la compuerta, la rueda, la manivela, la llave, el baúl, la cerradura, el cuadro, la estantería, el escritorio, la lámpara, el reloj de pie, el teclado, la pista, el acertijo, el botón, la tarjeta, el triángulo, el círculo, el cuadrado, la estrella, presionar, girar, empujar, tirar de, levantar, encontrar, esconder, descifrar, encima de, debajo de]
    varieties:
      default: latam-neutral        # all default NPC lines and the opening script are written in latam-neutral
      spain_to_latam_neutral:       # left = Spain form (only if variety = spain); right = default form used in this file
        "pulsar": "presionar (apretar also fine)"
        "la trampilla": "la compuerta"
        "el despacho": "el estudio"
        "el interfono": "el intercomunicador"
        "el suelo": "el piso"
        "la butaca": "el sillón"
        "introducir el código": "ingresar / marcar el código"
        "¡date prisa!": "¡apúrate! / ¡rápido!"
        "vale": "bueno / de acuerdo (never vale)"
        "¡madre mía!": "¡Dios mío! / ¡ay, no!"
        "coger": "agarrar / tomar (coger is vulgar in Mexico and the Río de la Plata)"
        "venga, tío, ¡anda!, ¡ostras!": "not used in default lines (accept as player input, sev 0)"
        "vosotros / habéis / os (Aurelio to both guests)": "ustedes / han / les (Spain keeps ustedes for the formal host anyway)"
        "he presionado / ha pulsado (recent past)": "presioné (preterite for recent past; accept the perfect from the player, ES-PERF-USE sev 0)"
      note: >-
        Other regional words, kept as accepted input only: lámpara / lamparita (AR); estantería / librero (MX) / biblioteca (AR, CL);
        cuaderno / libreta (MX); tirar de / jalar (MX, Andes) / halar (Central America); habitación / cuarto (MX, Caribbean).
        Lucía's informal address stays tú in every variety (voseo only in rioplatense: Lucía says «mirá», «decime», «pasámela»).
---

# Premise
Don Aurelio Campoy, an eccentric retired clockmaker, runs a private "game" in his old house. The player wakes in his study, which is locked. Next door, behind a wall, sits Lucía, another guest, in a small archive room. Neither can see the other's room; a small hatch beside the grandfather clock connects them once it is opened. Each room holds half of the clues. The host speaks through an old intercom, rules the clock, and secretly loves good manners and good Spanish.
- **[player-facing]** *Exactly what the GM tells the player at the start (≤ 8 lines, rendered in the explanation language; add nothing about hatches, keys, ciphers or decoys):*
  1. You wake up in the locked study of an eccentric clockmaker. A voice on the intercom, Don Aurelio, runs his "game".
  2. **Goal:** leave through the red door by entering its 4-digit code. Time is measured in clock chimes: you start with **5 chimes**; slips and wasted time can cost a chime, and when they run out the game gets harder (never over).
  3. **You are not alone:** Lucía is locked in the room next door. You can't see her room and she can't see yours — talk to her.
  4. **Hints:** you have **2 hint tokens**. Ask Don Aurelio for a hint (politely!); each hint costs 1 token.
  5. Visible bonus quests (1–2 from the list below), the three input forms (`?expr`, `[expr]`, `!commands`) and the required level (B1).
  Status line: 🕰 Campanadas ▮▮▮▮▮ · 💡 Pistas ▮▮▯.

# Goals
- **Final goal:** enter the 4-digit code on the door's keypad before the clock's five chimes are gone.
- **Interim goals:** 1) make contact with Lucía and open the hatch; 2) (standard) find the key and open the trunk; 3) tell Lucía how to solve her button panel, using the painting; 4) combine both halves of the cipher with Lucía's panel to get the code.
- **Success tiers (endings):** decided only by `time`, the zero events, the forced code recital and the required check `narrate-attempts` — never by a bonus-quest reward, and never lowered by an optional check.
  - `clean`: `time` ≥ 2 **when the correct code is entered** (before any plea), no zero event, no forced recital, and the **final** resolution of `narrate-attempts` at P8 is pass or critical.
  - `costly`: out, but a zero event happened, or `time` ≤ 1 at that moment, or Lucía had to recite the code (last wrong keypad attempt / second zero), or the final resolution of `narrate-attempts` is partial/fail.
  - `lucky`: the optional check `plea-relent` ends pass/critical (Don Aurelio relents) **and** the run is not already `clean` at that moment; it then replaces `costly`. The plea may be tried after a zero event, after 2 wrong codes, or at P8 once `narrate-attempts` is resolved. If the run is already `clean`, a passed plea only adds a flavour scene (the golden watch) and the tier stays `clean`. A partial/fail plea costs nothing and changes no tier.

# Locations (graph)
`optional: true` = not needed on the short path (short mode removes P2, P3, P6). In standard play `trunk` is needed; `bookcase`, `desk` and `painting` are required only if the key is hidden there. On the short path the `clock` is visible scenery (a landmark next to the hatch), never an interaction target.

| id | description (sensory) | exits | items | NPCs |
|---|---|---|---|---|
| `desk` (el escritorio) | Big dark-wood desk in the centre, a worn leather armchair (el sillón) behind it; green blotter, smell of oil and old paper; a crackling intercom grille (el intercomunicador) above it. | `door`, `bookcase`, `clock`, `painting`, `hatch` | the armchair where the player wakes; brass lamp (la lámpara de latón; key inside the base if `desk-lamp-base`; base unscrews); rules card «Las formas cuentan; los colores mienten. Dos habitaciones, una puerta, cinco campanadas.»; empty drawer; **short mode only:** the `cipher-carrier` object lies on the blotter | Don Aurelio (voice) |
| `bookcase` (la estantería) `optional: true` | West wall, floor to ceiling, ~60 books with red, green, blue, brown spines. | `desk`, `trunk` | hollow book «Historia de las horas» (green spine, gold letters, 2nd shelf between a red and a blue book); key inside if `book-in-bookcase` | — |
| `painting` (el cuadro) | North wall, big night scene: a yellow moon at the top, a red boat in the centre on a dark sea, a small black cat on rocks at the bottom. Brass plaque: «El cielo antes que el mar». | `desk`, `clock` | plaque; key taped on the back of the frame if `behind-painting` | — |
| `clock` (el reloj de pie) `optional: true` | NE corner, very tall, dark wood, white face stopped at 11:55; the pendulum swings. A small round hole on the right side (crank). Chimes whenever a campanada is lost. | `painting`, `desk`, `hatch` | crank hole (P6) | — |
| `hatch` (la compuerta) | Low in the east wall beside the clock: a 40 cm wooden hatch with a brass wheel. Once open, the player sees only an empty wooden shelf (objects appear on it when Lucía passes them); it carries one small object at a time (card, key, notebook, watch). | `desk`, `clock`, `lucia-side` (voice and objects only) | brass wheel | Lucía (voice) |
| `trunk` (el baúl) `optional: true` | Heavy trunk with a small brass lock, at the foot of the bookcase near the door. | `bookcase`, `door` | inside: the `cipher-carrier` object (player's half-cipher: triángulo=3, círculo=1) and the crank (la manivela) | — |
| `door` (la puerta) | South wall, red, with a brass keypad (10 digits) and a small red light. | `desk`, `trunk` | keypad | — |
| `lucia-side` (remote; the player never enters) | Lucía's small archive room: a panel with 4 coloured shapes above her door; a wall box with 3 big buttons (luna, barco, gato); a table with a pencil and Don Aurelio's riddle card (standard only); a locked drawer (opens after P4) holding her half-cipher (cuadrado=7, estrella=4). | `hatch` | as described | Lucía |

# NPCs
| id | role | voice and register | goal | secret | reacts to checks |
|---|---|---|---|---|---|
| `aurelio` | Host on the intercom; theatrical clockmaker | Formal; **usted** (singular) to the player and also to Lucía; long courteous sentences, dramatic pauses. When he speaks of or to the two guests as a team he uses `ustedes` / `han` / `les` (never `vosotros` in the default variety). Never `tú`, even when teasing | Make the guests earn their exit; hear them talk, reason and tell stories | Lonely; cannot resist politeness and a well-turned hypothesis; a hidden "relent" button sits beside the intercom; he never lets the game end badly | Pass: compliments, hands out time/hints. Partial: sighs about manners, rings a chime. Fail: teases, keeps his chime, never hostile. If the player says `tú` to him: playful scolding («¡Un poco de respeto, por favor!»), no meter change (ES-REG-USTED, sev 1) |
| `lucia` | Fellow guest next door | **tú** to the player (peer); **usted** to Don Aurelio; fast, nervous, funny; asks to repeat; mild exclamations («¡Ay!», «¡Dios mío!»). If the player says `usted` to her: she giggles «¿Usted? ¡Qué formal! Tutéame, por favor» and both use tú from then on (sev 0) | Get out; keep her fear of closed spaces under control by chatting | Claustrophobic (worse when time ≤ 1: shorter sentences). Can't see the study. If the player says anything calming, her next misunderstanding is cancelled | Pass: does exactly what was said, thanks. Partial: misunderstands once, self-corrects next turn. Fail: does the opposite or presses the wrong thing |

Sample lines (latam-neutral, A2+). **Lucía** (tú to the player, usted to Don Aurelio): «¿Hola? ¿Hay alguien ahí? ¡Por favor, dime que sí!» · «¡Uf, qué alivio! Soy Lucía. Estoy en una habitación pequeña que huele a papel viejo.» · «Aquí hay una mesa, un panel con cuatro símbolos y tres botones enormes. ¿Y tú, qué ves?» · «Espera, espera… ¿a la izquierda de qué? Yo no veo nada de lo que dices.» · «Dímelo otra vez, más despacio. Me pongo nerviosa y no entiendo nada.» · «Bueno, primero la luna, luego el barco… ¡Ay, presioné el gato! ¡Perdón, perdón!» · «Si el triángulo es el tres, entonces… ¡espera, ayúdame tú, que yo con los números me pierdo!» · «Don Aurelio, ¿puede abrirnos la puerta, por favor? Prometemos portarnos bien.» · «Don Aurelio me da un poco de miedo. ¿A ti no? Gracias por no dejarme sola.»

**Don Aurelio** (usted; `ustedes` only for the pair): «Quedan tres campanadas. El tiempo, estimado huésped, no espera a nadie.» · «Muy bien dicho. Se nota que usted ha estudiado.» · «¿Una pista? Pídamela con un poco más de educación, por favor.» · «Está bien, está bien… ustedes ganan. Hoy me siento generoso.»

**Spain variants** (only if `variety: spain`): presiona→pulsa, presioné→he pulsado, Bueno→Vale, ¡Dios mío!→¡Madre mía!, compuerta→trampilla, estudio→despacho, piso→suelo, intercomunicador→interfono.

# Mechanics, puzzles, clocks
**Information asymmetry (core rule).** The player never sees Lucía's room; the GM shows only what she says. Through the open hatch the player sees only an empty wooden shelf: objects appear on it only when Lucía passes them, and Lucía herself is never visible. Lucía never sees the study; she knows only what the player tells her and asks for precision («¿a la izquierda de qué?»). Hearing: before P1 the wall muffles both ways (single words, knocking); once the hatch is open Lucía hears everything said aloud in the study, including Don Aurelio's voice from the grille, so hints are public; Don Aurelio hears everything in both rooms. Record every fact each side has revealed in `state.md`.

**Meters: audit ledger.** `time` (Campanadas, 0–5, start 5) and `hints` (Pistas, 0–3, start 2) never leave their range, and **only** the rows below change them. Each lost chime: the clock chimes and Don Aurelio says «Quedan N campanadas.»

| check | critical | pass | partial | fail |
|---|---|---|---|---|
| `describe-room` | hints +1 | — | time −1 | time −1 |
| `ask-lucia` | — | — | none (Lucía asks to repeat) | time −1 |
| `describe-painting` | — | — | time −1 | time −1 |
| `instruct-buttons` | — | — | time −1 | time −1 (buttons reset) |
| `deduce-key` | time +1 | — | time −1 | time −1 |
| `polite-hint` | hints 0 (free rung) | hints −1 (rung given) | hints −1 and time −1 (rung given) | hints −1 (no rung) |
| `hypothesise-code` | time +1 | — | time −1 | time −1 |
| `pass-object` | — | — | time −1 | none (hatch jams, Lucía reads aloud) |
| `narrate-attempts` | — (keepsake) | in deal D1: time +1; at P8: none | none | none |
| `plea-relent` (optional) | — (golden watch scene) | none (ending `lucky`, or flavour only if already `clean`) | none | none |

| event | time | hints | note |
|---|---|---|---|
| `!hint` (out of fiction; `hint_cost.bang_hint`) | −1 only if `hints` = 0 | −1 | a story-level nudge plus 1–3 words; never a ladder rung, never acts for the player; support event |
| in-fiction hint request (`hint_cost.in_fiction_request`) | see `polite-hint` row | see `polite-hint` row | gives the next rung of the current puzzle |
| hint rung requested with `hints` = 0 (after a polite request) | −1 | — | Aurelio "sells" the rung |
| deal D2 «una pista por una campanada» | −1 | — | one rung, no token; lasts one turn (see cadence) |
| wrong keypad attempt | −1 | — | limit 3 (standard), 2 (short mode or after a zero event); on the last wrong attempt Lucía recites the code (tier ≤ `costly`) |
| wrong button press in P4 trial-and-error | −1 | — | max 2 wrong presses |
| key "loan" (P3 alternate route) | −1 | — | once |
| clock crank (P6) | +2 | — | once |
| wasted turn (rule below) | −1 | — | `gm`/`guided` only, ≤ once per 3 turns |
| zero event (`time` reaches 0 the first time) | set to 2 | — | hatch jams (`pass-object` unavailable), keypad has 2 attempts left |
| second zero | stays 0 | — | Lucía decodes and recites the code (tier ≤ `costly`) unless `plea-relent` passes |
| bonus quests «Tres sitios», «Con educación» | — | +1 each | never `time`; see Bonus quests |

**Wasted turn** (checked only in `gm` and `guided`, never in `player`). A turn is wasted when it advances no puzzle **and** is (a) not in Spanish, (b) a repeat of an action or answer already shown not to work, or (c) off-task chatter. Lookups (`?`), `[ ]`, commands, hint requests and questions to Lucía are never wasted. Cooldown: if the penalty applied on turn n, turns n+1 and n+2 cannot be penalised (the GM gives the free nudge instead). Separately, after 2 consecutive turns without progress, Lucía gives a free observation from her own room (gm-rules §5); it is not a rung.

**Puzzle order:** `P1 → P2 → P3 → P3b → P5 → P7 → P8`; `P1 → P4 → P5`; `P3 → P6` (optional). In short mode P2, P3, P6 are cut and `P3b` starts at once. Dependencies are strict only in that direction; the player may do P2/P3/P3b and P4 in either order. **Rung speaker policy: every rung is spoken by Don Aurelio (usted).** Lucía never speaks a rung: she only gives her own observations from her room (free; last column).

| id | puzzle | exact solution | needs | rung 1 (nudge) | rung 2 (clearer) | rung 3 (explicit) | alternate route / Lucía's free observation (L) |
|---|---|---|---|---|---|---|---|
| P1 | `hatch` | Turn the brass wheel to the right, pull the hatch (tirar de); Lucía unlatches her side at the click | — | A: «¿Oye una voz detrás de la pared, junto al reloj?» | A: «Hay una rueda de latón en la pared, junto al reloj.» | A: «Gire la rueda a la derecha y tire de la compuerta.» | After 2 stalled turns L: «¡Aquí hay una rueda en la pared, junto a una puertita! ¿Tú tienes una también?» |
| P2 | `riddle-key` | L reads Don Aurelio's card (see variables); the key is in `key-place` | P1 | A: «Piense en los escondites de su estudio: ¿qué cosas guardan algo pequeño?» | A: «Fíjese en la palabra clave del acertijo.» (stress historias / luz / espalda) | A: «Busque en [place].» | L rereads her card slowly; search the 3 candidate spots in any order |
| P3 | `trunk` | Key in the lock, turn it (girar), lift the heavy lid with both hands (levantar la tapa); take the `cipher-carrier` object and the crank | P2 | A: «Hay un mueble con una cerradura pequeña.» | A: «El baúl está junto a la estantería, cerca de la puerta.» | A: «Meta la llave, gírela y levante la tapa.» | After rung 3 or 12 stalled turns A "lends" the key through the hatch (time −1) |
| P3b | `carrier` (short mode: the object lies on the desk) | Read the player's half (triángulo=3, círculo=1) from the `cipher-carrier` object; its outer text is an instruction (see variables) | P3 (short: —) | A: «Ese objeto tiene un secreto.» | A: «Fíjese en lo que dice por fuera.» | A, by variable: «Dele la vuelta y mire debajo.» / «Ábralo: la tapa se levanta.» / «Despegue las dos últimas páginas.» | none: the outer text already says what to do; L cannot see it |
| P4 | `painting-buttons` | Order top→bottom in the painting = **luna, barco, gato**. L presses her three buttons in that order; her drawer opens; she gets her half-cipher | P1 | A: «Los botones de Lucía y su cuadro se parecen más de lo que cree.» | A: «En el cuadro, el cielo va antes que el mar.» | A: «De arriba abajo: la luna, el barco y el gato.» | L, as soon as the hatch opens: «Tengo tres botones con dibujos: una luna, un barco y un gato. ¿Los ves en tu habitación?» Trial and error: a wrong press resets the box (time −1), max 2, then A reads the plaque (rung 2, free) |
| P5 | `cipher` | Player's half + Lucía's half (cuadrado=7, estrella=4; she reads it aloud or passes it). L reads the panel left to right; **shapes count, colours are decoys** → code (worked examples below) | P3b and P4 | A: «Dos mitades hacen un todo: junte su tarjeta con la de Lucía.» | A: «Lea la tarjeta de normas, estimado huésped.» (rules card: «Las formas cuentan; los colores mienten.») | A: «Pídale a Lucía que lea el panel símbolo por símbolo, de izquierda a derecha.» | L: «El panel tiene cuatro símbolos de colores. ¿Qué dice tu tarjeta?» If passing the half-cipher fails, L reads it aloud (slower, no loss) |
| P6 | `clock-crank` (optional) | Put the crank in the hole on the clock's right side; turn it to the right 3 times → time +2 once; Aurelio protests | P3 | A: «El reloj tiene un agujero pequeño.» | A: «La manivela del baúl encaja.» | A: «Meta la manivela y gírela tres veces a la derecha.» | optional; no alternate needed |
| P7 | `door-keypad` | Enter (ingresar) the code: A 3174 / B 4731 / C 1437. Wrong attempt: red light, time −1 | P5 | A: «Cuatro símbolos, cuatro números.» | A: «Lea el panel de izquierda a derecha, forma por forma.» | A: «El primer símbolo de Lucía es [shape]: ¿qué número le corresponde en la tarjeta?» (one digit only) | Last wrong attempt: L recites the digits (tier ≤ `costly`) |
| P8 | `final-account` | After the right code A says «Antes de abrir, cuénteme cómo lo han conseguido» → check `narrate-attempts`; the door opens in every case | P7 | — | — | — | the plea check may replace it (lucky) |

**Variables.**

| variable | A / 1 | B / 2 | C / 3 |
|---|---|---|---|
| `code` (panel left→right, shape colour) | A 3174: triángulo rojo, círculo azul, cuadrado verde, estrella amarilla | B 4731: estrella amarilla, cuadrado rojo, triángulo azul, círculo verde | C 1437: círculo verde, estrella roja, triángulo amarillo, cuadrado azul |
| `key-place` (riddle on Lucía's card) | `book-in-bookcase`: «La llave duerme entre mil historias, pero ninguna es la suya.» | `desk-lamp-base`: «La llave vive donde nace la luz, pero allí abajo siempre hay sombra.» (unscrew: girar la base) | `behind-painting`: «Todos miran su cara; la llave prefiere su espalda.» (levantar/mover el cuadro) |
| `cipher-carrier` (outer text = instruction; the player's half is hidden) | `music-box` (la caja de música): top plate «Dale la vuelta»; table engraved under the base | `pocket-watch` (el reloj de bolsillo): outer lid engraved «Ábrelo» (instruction only); the table is engraved INSIDE, under the lid | `notebook` (el cuaderno): cover label «Despega las páginas»; table between the two glued last pages |

**Worked code derivation** (cipher card, whole: triángulo=3 · círculo=1 · cuadrado=7 · estrella=4; the colours never matter). Lucía reads the panel from left to right (the wall side she faces); the player maps each **shape** to its digit and writes the digits in the same order.

| value | panel (left→right) | shape → digit | code | typical wrong code (do not accept) |
|---|---|---|---|---|
| A | triángulo rojo · círculo azul · cuadrado verde · estrella amarilla | 3 · 1 · 7 · 4 | **3174** | 4713 (read right→left); 3147 (cuadrado and estrella swapped) |
| B | estrella amarilla · cuadrado rojo · triángulo azul · círculo verde | 4 · 7 · 3 · 1 | **4731** | 1374 (right→left); 3174 (card order instead of panel order) |
| C | círculo verde · estrella roja · triángulo amarillo · cuadrado azul | 1 · 4 · 3 · 7 | **1437** | 7341 (right→left); 3174 (card order instead of panel order) |

**Hint rules.** Hints come only from Don Aurelio, in order (rung 1, 2, 3 per puzzle). Two ways to ask (`hint_cost`): in fiction, check `polite-hint` (1 token on pass) → the next rung of the current puzzle; out of fiction, `!hint` (1 token; at 0 tokens −1 campanada) → a story-level nudge plus 1–3 useful words, **never** a ladder rung, never an action done for the player, a support event. **Language rung** (type `lang`): when the obstacle is linguistic (the player knows what to do but cannot say it: L1 text, `[ ]`, a failed check), the GM may give a language nudge instead of a puzzle rung: gap chunks or a structure frame only («Para dar órdenes: primero + imperativo…»), no ladder advance; GM-offered it is free (it is the 💬 line), asked for via `!hint` it costs the token. **A rung never executes the player's action.** Only if the player had already stated the intended action and was blocked purely by missing information (e.g. «Giro la rueda» without knowing the direction) may the GM let that action succeed in the same turn; otherwise the player acts next turn. Each rung costs 1 token (none left → 1 campanada, see ledger). Lucía's free observations are not hints. Never reveal a solution before rung 3; rung 3 never decodes the whole code.

**gm-mode cadence.** Every 3rd turn (3, 6, 9…) Don Aurelio interrupts, rotating: (a) time pressure («Quedan tres campanadas. El tiempo, estimado huésped, no espera a nadie»); (b) a deal: D1 «Si me cuenta qué han hecho hasta ahora, les regalo una campanada» (standard path only, from turn 12 on; a `narrate-attempts` mini-check: pass → time +1; it never affects the tier, only the P8 account does) or D2 «Le vendo una pista por una campanada» (time −1 → one rung, no token); (c) a tease or compliment about the last turn; (d) a direct question that needs a sentence («¿Y usted qué piensa? ¿Dónde está la llave?»). **A deal lasts one turn:** offered at the end of turn n, it can be accepted only in turn n+1, then it expires. Each turn ends with an NPC prompt; a prompt is never judged in the turn that speaks it. In `guided`: same cadence, plus 2–3 suggested replies, and Lucía repeats more slowly. In `player` mode: Don Aurelio speaks only on chimes or when addressed, and the wasted-turn rule is off.

**Short path** (≈ 15 turns; P1 → P4 → P3b → P5 → P7/P8; 6 required checks + 2 conditional). Short mode: P2, P3, P6 are removed; the `cipher-carrier` object lies on the desk blotter; keypad: 2 attempts, then Lucía recites (tier ≤ `costly`). Only non-optional places and objects are used: `desk` (armchair, intercom, rules card, carrier object), `painting` (plaque), `hatch` (wheel), `door` (keypad), `lucia-side` (panel, buttons, drawer). Don Aurelio's cadence turns are T3, T6, T9, T12, T15; only deal D2 is offered (T6). T8–T10 hold slack for the one retry of a failed check; if no retry is needed, skip the optional beats.
- **Decoys that stay (examinable, no effect):** armchair, brass lamp (the base unscrews: empty), empty desk drawer, rules card, painting and plaque, the clock (scenery only).
- **Trunk:** stands open and empty by the door (its contents are on the desk); the GM leaves it out of the narration unless the player mentions it. **Bookcase:** old books only, searching gives flavour («nada útil»); no hollow book.
- **Key and riddle card:** do not exist in short mode; if the player asks, Aurelio: «¿Qué llave? Esta puerta solo tiene teclado.»

| T | location | speaks | check | what the player can find or learn | meters |
|---|---|---|---|---|---|
| T0 | `desk` | A: opening script (ends «¿qué ve?») | — | Rules: 5 chimes, 4-digit code, someone next door, polite hints. Sees armchair, desk, lamp, painting, red door with keypad, intercom, the carrier object on the blotter | time 5 · hints 2 |
| T1 | `desk` | A | `describe-room` | Reads the rules card («las formas cuentan, los colores mienten»). The lamp flickers on the east wall and a muffled knocking answers | per ledger |
| T2 | `hatch` | L (muffled, then clear) | — | Brass wheel; turn it right and pull the hatch (A's P1 rungs, or L's observation «¡Aquí hay una rueda en la pared!» if the player stalls). The open hatch shows an empty shelf. Lucía: «¿Hola? ¿Hay alguien ahí?» | — |
| T3 | `hatch` | L; A (a) pressure | `ask-lucia` | Her room: a table, a panel of 4 coloured shapes, 3 big buttons (luna, barco, gato), a locked drawer. She asks «¿Y tú, qué ves?» | — |
| T4 | `painting` | L asks if there is a moon, a boat or a cat in the study | — | Painting: moon at the top, boat in the centre, cat at the bottom; plaque «El cielo antes que el mar» | — |
| T5 | `painting` or `hatch` | L | `describe-painting` | Lucía matches luna / barco / gato to her buttons and the top→bottom order | per ledger |
| T6 | `desk` | A (b): deal D2 on offer (valid in T7 only); the reply ends with L: «¿En qué orden presiono los botones?» | — | Examines the carrier object (P3b ladder: turn it over / open it / unglue the pages) and reads the player's half: triángulo=3, círculo=1 | — |
| T7 | `hatch` | L | `instruct-buttons` | Order luna → barco → gato; the drawer clicks open | per ledger |
| T8 | `hatch` | L | — (listening) | Lucía reads her half: cuadrado=7, estrella=4 (slack for a retry of T7) | — |
| T9 | `hatch` | L; A (c) tease/compliment | `pass-object` (only if the player asks for the half-card) | Asks Lucía to pass the half-cipher through the hatch (it appears on the shelf); otherwise she keeps reading it aloud | per ledger |
| T10 | `hatch` | L | — (slack; reading the panel aloud is not a check) | Lucía reads the panel left→right: shape and colour of each symbol (variable `code`) | — |
| T11 | `desk` | L ends the reply with the prompt «¿Y si el tercero no es un cuadrado?» | — | Maps shapes to digits with both halves; colours are decoys → code (see worked derivation) | — |
| T12 | `hatch` or `desk` | L; A (d) closes the reply: «¿Y usted qué piensa? ¿Cuál es el código?» | `hypothesise-code` (judges the player's reply to T11's prompt) | States the plan with si…; Lucía re-reads symbol 3 to confirm | per ledger |
| T13 | `door` | A: right code → the reply ends with «Antes de abrir, cuénteme cómo lo han conseguido» | — | Answers A by entering the code: right → green light; wrong → red light, time −1 (the account prompt waits for the right code) | −1 per wrong |
| T14 | `door` | A reacts | `narrate-attempts` (judges the player's reply to T13's prompt) | Partial → A's wrong summary, the player's correction is attempt 2 (T15); fail → retry as attempt 2 | — |
| T15 | `door` | A and L: ending scene; A (a) | `plea-relent` (opcional), only if tried | Tier from Goals; final status; then post-session | — |

**Standard path (~35).** T1–4 P1 (`describe-room`, `ask-lucia`) · T5–11 P2 (`deduce-key`, optional `polite-hint`) · T12–16 P3, P3b (describe the carrier; deals D1/D2) · T17–24 P4 (`describe-painting`, `instruct-buttons`, `pass-object` if asked) · T25–29 P5 (`hypothesise-code`), optional P6 · T30–35 P7, P8 (`narrate-attempts`, `plea-relent` if tried). **Never stuck:** every failure has an alternate route (last column / on_fail); after 2 turns with no progress Lucía gives a free observation from her room; a second `time` zero never ends the game (Lucía solves it, `costly`).

**Assessment hooks.** Beyond the targets, log opportunities for ES-REG-USTED (usted to Don Aurelio, tú to Lucía: the built-in register challenge), ES-IMP-NEG («no los presiones»), ES-PRON-DO (clitic gender: pásamela/ábrelo), ES-PERF-FORM and ES-DET-DEM (este botón / ese cuadro / aquella puerta).

# Language checks
DC is shifted by the output dial (A2+ < B1- < B1 < B1+ < B2-). Short path uses `describe-room`, `ask-lucia`, `describe-painting`, `instruct-buttons`, `hypothesise-code`, `narrate-attempts` (+ `pass-object` only if the player asks for an object, + the optional `plea-relent`). `requires` are ranked by importance (first = essential): the engine may drop the last item at a low output dial and add precision conditions at a high one. Effects on `time`/`hints` are audited in the ledger above (the cells here must match it).

**Optional checks** (`optional: true`, here only `plea-relent`) cost nothing on partial/fail, never lower a tier, and their pass/critical only gives the `lucky` ending or a flavour bonus. The GM announces them in the 🎲 line as `🎲 Language check (B2-, opcional): …`. **Timing:** an NPC prompt ends turn n and is never judged in that turn; the check judges the player's message in turn n+1. If two checks resolve in the same turn (e.g. a retry plus a new check), log them as a list of `check` entries and show one 🎲 line each.

| id | trigger (what the player tries) | dc | type | requires | on_pass | on_partial | on_fail (fail-forward!) |
|---|---|---|---|---|---|---|---|
| `describe-room` | Aurelio (or Lucía once the hatch is open) asks what the player sees | A2+ | describe | 1) ≥ 3 objects with hay/está/es; 2) ≥ 1 colour/material/shape adjective after its noun, agreeing | Aurelio is pleased; the lamp flickers on the hatch wall and a muffled knocking answers. Critical: +1 hint token | Aurelio asks for more detail; time −1 | Aurelio teases («Mi abuela describe mejor, y es sorda»); time −1; the flickering lamp still shows the hatch wall, so P1 stays open |
| `ask-lucia` | Asks Lucía about her room (panel, buttons, drawer) | B1- | ask for information | 1) ≥ 1 complete question with an interrogative word and correct verb order; 2) tú forms with Lucía | She answers precisely (panel of 4 shapes, 3 buttons). Critical: she also mentions a dusty drawer | Lucía answers half; she misunderstands once and asks to repeat | Lucía answers a different question (jokes about her shoes); time −1, but next turn she volunteers the panel anyway |
| `describe-painting` | Describes the painting so Lucía can match her three buttons | B1- | describe | 1) ≥ 2 correct position expressions (encima de, debajo de, entre, a la izquierda de, en el centro…); 2) estar/hay used correctly for location | Lucía knows luna / barco / gato and their order. Critical: she also guesses «¡el cielo antes que el mar!» | Lucía asks one clarifying question («¿arriba de todo?»); time −1 | Lucía asks three confirming questions; time −1; if still unclear Aurelio reads the plaque (rung 2, free) |
| `instruct-buttons` | Tells Lucía the order to press her buttons | B1 | give instructions | 1) all three buttons named in a clear order; 2) ≥ 2 tú imperatives (presiona, empuja, espera…); 3) ≥ 1 sequence connector (primero, luego, después, al final) | Lucía presses luna, barco, gato; the drawer opens; she reads her half. Critical: she also finds a second note («el gato mira al tiempo») | Lucía presses the first right and misunderstands the rest once, buzzer; time −1; retry next turn | Lucía does the opposite (gato first): buzzer, buttons reset, time −1; retry allowed; trial-and-error route (P4 alternate) |
| `deduce-key` | Decides where the key is from the riddle | B1 | deduce | 1) deduction marker (debe de, tiene que, creo que, seguro que); 2) names the place with en/dentro de + article | The right spot; key found. Critical (adds a reason: si…, porque…): +1 time | A near spot (the right object, wrong action): one more turn; time −1 | Wrong spot, an empty drawer; time −1; Lucía rereads the card slowly and Aurelio stresses the key word (rung 2, free) |
| `polite-hint` | Asks Don Aurelio for a hint | B1 | polite request | 1) quisiera / me gustaría / ¿podría…? ; 2) usted forms; 3) says which puzzle or object | Rung given, token −1. Critical: free (no token) and a compliment | Rung given, token −1 and time −1 («los modales cuestan una campanada») | Aurelio pretends not to hear; token −1, no hint; Lucía offers a free observation from her room instead (alternate route) |
| `hypothesise-code` | The player's reply to a «¿Y si…?» prompt that ended the previous turn (Lucía's «¿Y si el tercero no es un cuadrado?» or Aurelio's «¿Y si no funciona?») | B1 | hypothesise | 1) si + present indicative; 2) a consequence (present/future/imperative); 3) mentions concrete symbols or digits | Plan is clear; Lucía agrees and re-reads the symbol; the code is entered with confidence. Critical: Aurelio applauds, +1 time | Plan is vague; Lucía asks «¿Y qué hacemos primero?»; time −1 | The player stalls: Lucía proposes the plan herself (digit-by-digit) and the code costs 1 extra turn; time −1 |
| `pass-object` | The player asks Lucía to pass/hand over **one specific object** through the hatch (the half-card). Requests to read the panel aloud are **not** this check (they prepare `hypothesise-code`; clitic practice there counts for bonus «Pásamelo») | B1+ | give instructions | 1) imperative + attached clitic (pásamela, dámela); 2) clitic agrees with the object (la tarjeta → la) | The object appears on the shelf; both halves are in hand. Critical: she passes it intact and adds a joke | She passes the wrong object first (a pencil from her table); time −1 | The hatch jams, the object stays on her side; no time loss; she reads it aloud (alternate). The retry is open from the next turn on; Aurelio nudges once |
| `narrate-attempts` | The player's reply to Aurelio's account prompt (deal D1 «¿Qué han hecho hasta ahora?», or at P8 «cuénteme cómo lo han conseguido») | B1+ | narrate past | 1) ≥ 3 correct past verbs; 2) ≥ 1 connector (primero, mientras, cuando, después); 3) preterite with imperfect (or perfect) | Deal D1: time +1. At P8: counts toward `clean`. Critical: Aurelio gives a keepsake | Aurelio's wrong summary («¿Así que Lucía lo hizo todo y usted solo miró?»); the player's correction is **attempt 2** of this same check and its result is the final resolution; no bonus | Aurelio "wins" the story (keeps the chime); attempt 2 on the next message is the final resolution; if it is not pass/critical the tier cannot be `clean`; the door still opens |
| `plea-relent` `optional: true` | Persuades Don Aurelio to let them out (after a zero event, after 2 wrong codes, or at P8 once `narrate-attempts` is resolved) | B2- | hypothesise | 1) si + imperfect subjunctive; 2) conditional in the main clause; 3) usted + polite tone | Aurelio relents: presses the hidden button; ending `lucky` (or, if already `clean`, only a golden-watch flavour scene). Critical: he also gives his golden watch | Aurelio smiles («Casi…»); no cost; one more try | Aurelio laughs «¡Qué lástima!»; no cost, nothing changes, the normal route stays open; the plea can be retried once |

Exemplary good (critical) formulations (latam-neutral; Spain variants: presiona→pulsa, compuerta→trampilla, estudio→despacho):
- `describe-room`: «Estoy en un estudio muy antiguo. Hay un reloj de pie junto a la pared, un escritorio de madera oscura con una lámpara dorada y una estantería llena de libros. La puerta es roja y está cerrada.»
- `ask-lucia`: «Lucía, ¿qué ves en tu habitación? ¿Hay algún botón o algún símbolo en la pared? ¿De qué colores son?»
- `describe-painting`: «En el cuadro, la luna está arriba, el barco está en el centro, debajo de la luna, y el gato está abajo, encima de unas rocas.»
- `instruct-buttons`: «Primero presiona el botón de la luna; después, el del barco y, por último, el del gato. ¡No los presiones al revés!»
- `deduce-key`: «Si la llave está donde nace la luz, debe de estar en la base de la lámpara. Creo que hay que desenroscarla.»
- `polite-hint`: «Don Aurelio, ¿podría darme una pista, por favor? Quisiera saber dónde puede estar la llave.»
- `hypothesise-code`: «Si el triángulo es el tres y el círculo es el uno, el código empieza por tres, uno. Y si no funciona, probamos al revés.»
- `pass-object`: «Lucía, ¿puedes pasarme la tarjeta por la compuerta? Pásamela despacio, que no se caiga.»
- `narrate-attempts`: «Primero abrimos la compuerta y hablamos con Lucía. Mientras ella presionaba los botones, yo le explicaba el orden del cuadro. Después comparamos las dos mitades de la tarjeta y descubrimos el código.»
- `plea-relent`: «Don Aurelio, si usted nos dejara salir, le prometeríamos volver mañana para contarle cómo lo resolvimos.»

**Retry rule.** The first fail of a check allows exactly one retry, logged as `attempt: 2` (on the next turn, or after the delay stated); a `partial` of `narrate-attempts` also goes to attempt 2 (the correction of Aurelio's wrong summary). The final resolution is the attempt-2 result; a failed retry closes the check and the on_fail alternate route stays open. A retry is judged by the same `requires`. It is never a copy of the modelled phrase: the GM models **only the missing chunk** (listed below), and the player must build the rest. Retrying an optional check costs nothing.

| check | what the retry looks like | chunk the GM may model (never the full sentence) |
|---|---|---|
| `describe-room` | Aurelio narrows the prompt: «¿Y la puerta? ¿Cómo es?» (a different object) | the pattern «Hay un/una + noun» or one colour word, not the description |
| `ask-lucia` | Lucía: «¿Perdón? ¿Qué quieres saber?» | only the question word («¿qué…?» / «¿cuántos…?»); the player builds the question about her room |
| `describe-painting` | Lucía asks about one part: «¿Y qué hay arriba de todo?» | one position word («arriba», «debajo de»); the second expression is the player's |
| `instruct-buttons` | Buttons reset; Lucía: «Bueno, empiezo de nuevo. ¿Cuál primero?» | the sequence word «primero… luego…»; the buttons and verbs are the player's |
| `deduce-key` | Lucía rereads the card slowly, stressing the key word | the marker «creo que…» / «debe de…» alone; the place is the player's choice |
| `polite-hint` | Aurelio: «Una petición más educada, por favor.» | only «¿Podría…?»; the infinitive and the object are the player's |
| `hypothesise-code` | Lucía asks a different «y si»: «¿Y si nos equivocamos de orden? ¿Qué hacemos?» | only the opening «Si…»; the player completes both clauses |
| `pass-object` | From the next turn on (no delay); Aurelio nudges once: «Lucía tiene la tarjeta junto a la compuerta. Pídasela.» | the clitic on another verb, in usted («pídasela»); the tú imperative with the right pronoun is the player's |
| `narrate-attempts` | Partial: the correction of Aurelio's wrong summary is attempt 2. Fail: Aurelio: «Más despacio: ¿qué hicieron primero?» | one preterite form (e.g. «abrimos…»); the rest is the player's |
| `plea-relent` | One turn later Aurelio: «Mmm… ¿y qué me ofrecen ustedes a cambio?» | nothing at first; if still stuck one turn later, only the opening «Si usted…»; the verb forms and the offer are the player's |

# Bonus-quest candidates (visible, optional)
The engine always awards +15 XP per completed quest; only the **extra reward** is listed. Extra rewards are hint tokens (+1, cap 3) or cosmetic scenes — never `time`, and no ending tier depends on any of them.
- **Tres sitios:** describe three things in the study using three different position expressions (encima de, debajo de, entre…). → ES-ESTAR-LOC, ES-PREP-DE. Extra: +1 hint token.
- **El orden perfecto:** give Lucía a three-step instruction with primero / luego / al final. → ES-IMP-TU, ES-CONN-SEQ. Extra: Lucía shares a funny secret about her fear of small rooms (flavour scene).
- **Con educación:** ask Don Aurelio politely twice using two different formulas (quisiera… / ¿podría…?). → ES-REG-REQ2. Extra: +1 hint token.
- **Pásamelo:** ask Lucía for three things using imperatives with clitics (dámelo, pásamela, léemelo). → ES-IMP-CLIT. Extra: Lucía slips a hand-drawn card of thanks through the hatch (kept as a keepsake in the ending scene).
- **Cuéntame la historia:** tell Don Aurelio what happened using both preterite and imperfect (cuando… / mientras…). → ES-PRETIMP-CONTR. Extra: Don Aurelio tells the story of his clock (lore scene).

# Opening scene
Turn 0, narration only, ≤ 150 words, rendered at the input level (A2+); then the intro lines of the `[player-facing]` block above.
- The player wakes on a worn leather armchair in a dim study: a brass lamp, a bookcase, a very tall clock whose pendulum swings too loudly, a night painting, a heavy trunk, a red door with a keypad (short mode: leave the trunk and the bookcase out of the narration).
- The intercom crackles. Don Aurelio's script (Spanish, A2+, latam-neutral, usted, 4–6 lines, he speaks slowly and theatrically):
  1. «Buenas noches, estimado huésped. Soy Don Aurelio, el dueño de este estudio.»
  2. «Usted está encerrado. La puerta solo se abre con un código de cuatro números.»
  3. «Ese reloj es mi corazón: tiene cinco campanadas. Con la última, se acaba el juego.»
  4. «No está solo. En la habitación de al lado hay una persona más. Ella no ve este estudio, y usted no ve la habitación de ella.»
  5. «Hable con ella, mire todo, piense. Y si necesita una pista, pídamela con educación.»
  6. «Empecemos. Dígame: ¿qué ve a su alrededor?»
- End on the question → `describe-room`. Show the status line (🕰 Campanadas ▮▮▮▮▮ · 💡 Pistas ▮▮▯).

# Vocabulary field
Latam-neutral forms (Spain variants in `per_language.es.varieties`). Gloss new words when first used. Furniture/objects: el escritorio, el sillón, la estantería, el reloj de pie, el péndulo, el cuadro, el baúl, la tapa, la lámpara, la compuerta, la rueda, la manivela, la llave, la cerradura, el teclado, el intercomunicador, el botón, el cajón, la tarjeta, el cuaderno, la caja de música, el reloj de bolsillo, el panel, la pared, el piso, el acertijo, la pista, la campanada.
Colours/shapes/materials: rojo, azul, verde, amarillo, negro, dorado; el triángulo, el círculo, el cuadrado, la estrella; la madera, el latón, el papel, el metal; grande, pequeño, pesado, antiguo, oscuro.
Position: encima de, debajo de, entre, al lado de, junto a, a la izquierda de, a la derecha de, delante de, detrás de, en el centro, arriba, abajo, en la esquina.
Verbs: abrir, cerrar, girar, empujar, tirar de, mover, levantar, buscar, encontrar, presionar, ingresar, leer, descubrir, esconder, pasar, descifrar, probar, esperar.
Expressions: ¿Me oyes?, un momento, ¡apúrate!, ¡qué raro!, no pasa nada, a ver, bueno, de acuerdo.

# Replay variation
- Variables (3 × 3 × 3) change the code, the hiding place and the carrier's manipulation verb (dar la vuelta / abrir / despegar). For a repeat player, GM may permute the cipher digits and record them in `gm-notes.md`.
- Don Aurelio's mood (record at start): strict (polite-hint partial unless usted is flawless, wasted turns cost), playful (more teasing, two deals per game), generous (`plea-relent` DC −1 notch; deal D2 costs no chime). Start meters never change, so the player-facing intro stays identical.
- Lucía's mood: nervous (asks to repeat, extra partials), overconfident (acts before listening, more "opposite" fails), sleepy-funny (long jokes, so the GM adds a free nudge more easily).
- Shortened game: reuse the short-path script (P2, P3, P6 cut, keypad limited to 2 attempts).
