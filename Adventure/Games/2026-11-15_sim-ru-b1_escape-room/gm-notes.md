# GM notes — Escape room: el estudio del relojero (sim-ru-b1, 2026-11-15)  — GM ONLY

## Setup choices (the startup dialogue is not logged anywhere else)
- Player `sim-ru-b1` loaded from `Players/sim-ru-b1/es/` (no onboarding). Unfinished games: none (the only other game, `2026-11-15_sim-ru-b1_convenience-store-twist`, is finished).
- **Setting choice 1 (weak-item fit)**: the profile has weak/open items that the escape-room template exercises: `ES-IMP-CLIT` (✗ `dame lo`), `ES-REG-REQ2` (shaky, avoided under stress), `ES-ESTAR-LOC` (✗ `la caja es al fondo`), `ES-PRETIMP-CONTR` (✗), `ES-REG-USTED` (✗ `dame` to the cashier; built-in tú/usted challenge), `ES-PRON-CLIT-POS`. convenience-store-twist was just played; detective-interviews fits fewer items. Level fit: setting output level B1 = profile overall B1 (confidence low).
- Options: content family-friendly · length 15 turns (short path) · leading **gm** · guidance **3** (profile default 1; per-game override) · scaffold off · variety latam-neutral · accents lenient · explain es · translate en · glosses en, ru, de · recasts on · announce_difficulty on.
- Model: unknown.

## Variables (chosen for this game)
code: **B = 4731** (panel left→right: estrella amarilla · cuadrado rojo · triángulo azul · círculo verde → 4·7·3·1; cipher: triángulo=3, círculo=1, cuadrado=7, estrella=4; colours are decoys) · key-place: C `behind-painting` (UNUSED in short mode: the frame is fixed to the wall) · cipher-carrier: B `pocket-watch` (el reloj de bolsillo, on the desk blotter; outer lid engraved «Ábrelo»; inside the lid: △ = 3 · ○ = 1) · Aurelio mood: **playful** (more teasing; two deals per game: D2 at T6, D1 planned for T9/T12) · Lucía mood: **nervous** (asks to repeat, short sentences when time ≤ 1; mood is flavour only: check results follow gm-rules §7). First escape-room game of this player, so no earlier values to avoid.

## Secrets and solution path (short path P1 → P4 → P5 → P7 / P8; P2, P3, P6 removed)
- **P1 hatch:** brass wheel right (girar a la derecha) + tirar de la compuerta; Lucía unlatches her side at the click. Lucía's muffled shout at T2 gives both verbs (alternate route used proactively because mode = gm).
- **P4 buttons:** painting top→bottom = luna (amarilla, top) · barco (rojo, centre) · gato (negro, rocks at the bottom); plaque «El cielo antes que el mar». Lucía presses luna → barco → gato; drawer opens; her half: cuadrado=7, estrella=4. Wrong press / misunderstanding → buzzer, box resets.
- **P5 cipher:** player's half in the pocket watch (triángulo=3, círculo=1). Lucía reads the panel left→right (shape + colour, T10). Shapes count, colours lie. Code 4731. Typical wrong codes: 1374 (right→left), 3174 (card order).
- **P7 keypad:** 2 attempts in short mode, wrong attempt = red light, time −1; the last wrong attempt → Lucía recites the digits (tier ≤ costly). **P8:** after the right code, «Antes de abrir, cuénteme cómo lo han conseguido» → `narrate-attempts`.
- **Optional objects in short mode (decoys; handle in fiction, never blocking):** baúl locked, no key exists («Ese baúl no es para este juego, estimado huésped»); estantería: ordinary books, nothing hidden; lámpara: base does not unscrew; cuadro: fixed to the wall (only the plaque matters); reloj de pie: stopped at 11:55, chimes when a campanada is lost, no crank.
- **Carrier hint ladder (instance-specific; template has none for the carrier):** r1 A «Un reloj de bolsillo no solo da la hora, estimado huésped: también se abre.» · r2 A «Mire la tapa; se levanta con la uña.» · r3 A «Levante la tapa del reloj de bolsillo y lea lo que hay dentro.»
- **Deals:** one-turn offers (my decision; the template does not say how long they last): D2 «una pista por una campanada» offered at T6 (cadence b). D1 «cuénteme qué han hecho…, les regalo una campanada» planned for T9 or T12 (past-tense mini-check).
- **Cadence (gm mode):** T3 (a) time pressure · T6 (b) D2 · T9 (c) tease/compliment · T12 (d) direct question (hypothesise) · T15 (a) ending.
- **Scenery added to carry vocabulary (no puzzle role):** a wicker basket (la cesta) with old papers in Lucía's room.

## Language checks (instance; short path)
| id | trigger | dc | type | requires (most important first) | ledger effects |
|---|---|---|---|---|---|
| describe-room | Aurelio asks «¿qué ve?» (T0→T1) | A2+ | describe | 1) ≥ 3 objects with hay/está/es; 2) ≥ 1 colour/material/shape adjective after its noun, agreeing | crit hints +1 · pass — · partial time −1 · fail time −1 |
| ask-lucia | asks Lucía about her room | B1- | ask for information | 1) ≥ 1 complete question, interrogative + correct order; 2) tú forms | crit — · pass — · partial none · fail time −1 |
| describe-painting | describes the painting so Lucía can match her buttons | B1- | describe | 1) ≥ 2 correct position expressions; 2) estar/hay used correctly for location | partial time −1 · fail time −1 |
| instruct-buttons | tells Lucía the button order | B1 | give instructions | 1) all three buttons named in clear order; 2) ≥ 2 tú imperatives; 3) ≥ 1 sequence connector | partial time −1 · fail time −1 (buttons reset) |
| polite-hint | asks Aurelio for a hint (in fiction) | B1 | polite request | 1) quisiera/me gustaría/¿podría…?; 2) usted forms; 3) says which puzzle/object | crit hints 0 · pass hints −1 · partial hints −1 & time −1 · fail hints −1 (no rung) |
| pass-object (optional, T9) | asks Lucía to pass/read the half card | B1+ | give instructions | 1) imperative + attached clitic; 2) clitic agrees with the object | partial time −1 · fail none (hatch jams) |
| hypothesise-code (T12) | plans the code / «¿y si no funciona?» | B1 | hypothesise | 1) si + present indicative; 2) a consequence; 3) concrete symbols or digits | crit time +1 · partial −1 · fail −1 |
| narrate-attempts (T14, P8) | «Cuénteme cómo lo han conseguido» | B1+ | narrate past | 1) ≥ 3 correct past verbs; 2) ≥ 1 connector; 3) preterite with imperfect (or perfect) | at P8: counts toward `clean` |
| plea-relent (optional) | persuades Aurelio to let them out | B2- | hypothesise | 1) si + imperfect subjunctive; 2) conditional; 3) usted + polite tone | pass → ending `lucky` |

## Targets
- **Grammar (5):** `ES-IMP-CLIT` (weak: ✗ `dame lo`; pass-object, bonus «Pásamelo») · `ES-REG-REQ2` (weak: shaky, avoided; polite-hint, bonus «Con educación») · `ES-PRETIMP-CONTR` (weak: ✗; narrate-attempts at P8, T14) · `ES-ESTAR-LOC` (setting + weak tentative ✗; describe-room/painting) · `ES-COND-SI2` (stretch B2; plea-relent). Split: 3 weak · 1 setting · 1 stretch. Also logged opportunistically (setting hooks, not counted among the 5): `ES-REG-USTED`, `ES-IMP-TU`, `ES-IMP-NEG`, `ES-PRON-DO`, `ES-HAY-EST`, `ES-MOD-PROB`, `ES-COND-SI1`.
- **Vocabulary (12):** weak/open (5): funcionar (T1 «los celulares no funcionan»; keypad later) · en realidad (vs `actualmente`; Aurelio T3/T6) · el problema (Lucía T4) · la cesta (Lucía's room T3) · la gente (Aurelio T6/T9). Setting (5): la compuerta · la rueda · tirar de · presionar · el cuadro. Stretch (2): descifrar · el acertijo (Aurelio T9/T12).
- **Visible bonus quests:** «Con educación» (+15 XP, +1 hint token, cap 3; Aurelio) · «Pásamelo» (+15 XP; keepsake card of thanks in the ending).
- **Hidden targets:** everything above except the two quests.
- **Recall plan:** items looked up or flagged this game go into `recall_queue` (re-inject ≥ 3 turns later, once more near T14).
- Evidence note: first game of this setting; priors taken from the profile (`grammar.md`/`vocabulary.md` written by game 1), no fallback to the L1 catalogue needed.
