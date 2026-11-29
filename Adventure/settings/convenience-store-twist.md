---
id: convenience-store-twist
title: The convenience store with a twist
level: A2+                          # key checks span A2 to B1+; for an A2+ player a `partial` on a B1/B1+ check is a good outcome
input_level: A2
length_turns: {short: 15, standard: 35}
genre: slice-of-life comedy
tone: "comic, warm, small-stakes panic"
content_notes: "Suggested rating: family-friendly. Mild comic mishaps only; no alcohol on the shopping list. Final rating is asked at game start."
leading_suggested: player
variety_sensitive: true
meters:
  - {id: patience, name: Paciencia, start: 4, on_zero: "Rosa calls the owner; Manuel takes over (patience resets to 2, +1.00 extra cost on the total, the player re-explains the problem once at a DC one notch lower). Never game over."}
  - {id: budget, name: Presupuesto, start: 3, on_zero: "known_total reaches 30.00 (the cap): the player must drop a non-essential item or accept a pricier route; the best possible ending becomes `costly`. Thresholds in Mechanics."}
functions: [polite request, ask for information, negotiate, complain, narrate past, express needs and preferences, clarify dietary needs]
variables:
  - {id: missing_item, description: "list item that is out of stock (cake: found in the fridge; candles and bread: found in aisle 1)", options: [cake, candles, bread]}
  - {id: guest_need, description: "Ana's dietary need (told to the player at the start); decides which list item needs a safe version at +1.00", options: [lactose, gluten, vegetarian]}
  - {id: cashier_mood, description: "Rosa's mood tonight", options: [tired, chatty, strict]}
  - {id: price_discrepancy, description: "hidden mismatch between shelf and till, revealed only when the player notices it", options: [wrong-price, promo-ignored, double-scan]}
  - {id: wrong_item, description: "what turns out wrong after paying (reason to return with the receipt)", options: [wrong-product, expired, broken]}
per_language:
  es:
    target_grammar: [ES-REG-REQ, ES-REG-REQ2, ES-REG-USTED, ES-QUES-ORDER, ES-QUES-INDIR, ES-NUM-CARD, ES-DET-QUANT, ES-PREP-PARA, ES-PREP-POR, ES-PERF-FORM, ES-PRET-IND, ES-PRET-IRR, ES-COND-SI1, ES-COND-IND]
    target_vocab: [el queso rallado, la salsa de tomate, el espagueti, la lechuga, los tomates, el pan, el refresco, el pastel, las velitas, el frasco, la bolsa, el paquete, el recibo, el cajero automático, la terminal, el efectivo, el cambio, el descuento, la oferta, la etiqueta, la fecha de vencimiento, la bodega, la lactosa, el kilo, agotado, vencido, llevar (contener), cobrar]
    varieties:
      default: latam-neutral
      currency_rule: "Currency follows the variety: euros (céntimos) for `spain`; for every other variety the GM renames the unit to a generic local currency (pesos, centavos) with the SAME numbers. This file writes prices as bare numbers."
      spain_to_latam_neutral:   # left = Spain form, right = latam-neutral default used by the GM and all NPCs (other regions in brackets)
        "euros / céntimos": "pesos / centavos (same numbers)"
        "tarta": "pastel (torta: AR, UY, CL, CO, PE; in MX `torta` = sandwich; avoid `tarta`, it can mean pie)"
        "bizcocho, magdalenas": "pastelitos (panqué: MX, CO; queque: CL, PE)"
        "tique, ticket": "recibo (boleta: CL; comprobante: AR)"
        "nevera": "refrigerador (heladera: AR, UY; nevera: CO, Caribbean; refrigeradora: PE)"
        "bote (de salsa)": "frasco"
        "datáfono, el terminal": "la terminal (de tarjetas)"
        "móvil": "celular"
        "zumo": "jugo"
        "cesta": "canasta"
        "almacén (back room)": "bodega (in AR `almacén` means a grocer)"
        "caducado, fecha de caducidad": "vencido, fecha de vencimiento"
        "cartel": "letrero"
        "velas (de cumpleaños)": "velitas"
        "barra de pan": "baguette (pan francés: MX)"
        "dependiente": "empleado"
        "¿me pone…?": "¿me da…? / ¿me podría dar…? (¿me regala…?: MX)"
        "en la etiqueta pone": "en la etiqueta dice"
        "me ha cobrado": "me cobró (the perfect is accepted: ES-PERF-USE, sev 0)"
        "vale": "claro / bueno / de acuerdo"
        "tío, hijo/hija": "oye / cariño (Pilar only) / joven"
      note: "Same in all varieties: refresco (gaseosa: AR, CO, PE; soda: CR, VE), bolsa (funda: EC, DO, VE), cambio (sencillo: MX; vuelto: AR, CL, PE), oferta/promoción, tomate (jitomate: MX), cajero automático = ATM. In `rioplatense` Dani and Pilar use vos (¿Buscás algo? Decime); Rosa and Manuel keep usted. The GM never says vosotros outside `spain`."
---

# Premise
**[player-facing]** You are visiting the city. Tonight is a surprise birthday dinner for your friend Elena at Marta's flat; guests arrive at 22:00. Marta asked you to do the shopping. It is 21:10, it is raining, and the corner shop "Minimercado Aurora" closes at 22:00. You have 20 in cash and a firm limit of 30 (your own money; euros in `spain`, pesos elsewhere).

**[player-facing] Intro the GM must give (player knows this at the start): Marta's message with the list and Ana's need.** List: 1) espagueti 500 g, 2) salsa de tomate, 3) queso rallado, 4) lechuga, 5) tomates (1 kg), 6) pan (baguette), 7) agua (1.5 L), 8) refresco (2 L), 9) un pastel de cumpleaños pequeño, 10) velitas, 11) servilletas. Ana's need, by `guest_need`: `lactose` "Ana no puede tomar lactosa"; `gluten` "Ana es celíaca: no puede tomar gluten"; `vegetarian` "Ana es vegetariana". Marta adds "¡Ojo con eso! No te pases de 30." The player also sees the sign "HOY SOLO EFECTIVO" at the door. The player does NOT know: the missing item, the till mismatch, the wrong item, Rosa's mood, Manuel's QR. The list has no prices.

GM-only twist: a trivial shop becomes a chain of small problems. (1) One list item is out of stock. (2) Ana's safe version costs 1.00 more and one shelf label lies. (3) The card terminal is down and the basket costs more than the 20 in cash. (4) The till charges something that does not match the shelf. (5) After paying, one item proves wrong; the player must go back with the receipt and explain what happened in the past tense. Each problem has a language route and a fail-forward alternative. Marta (offstage, WhatsApp messages in tú) is not an NPC.

# Goals
- **Final goal:** **[player-facing]** leave the shop before 22:00 with every list item, Ana's safe version, nothing broken or vencido, and the total within 30.
- **Interim goals:** **[player-facing]** 1) find the items and respect Ana's need (c1, c4); 2) solve the missing item (c5); hidden until met: 3) get through the till with the dead terminal and the wrong price (c7, c6); 4) fix the wrong item with the receipt (c9).
- **Success tiers (endings):** after c9 resolves, test in this order. `lucky`: dinner complete and Ana-safe, and either ≥ 2 `critical` results with final patience ≥ 3, or c9 `critical` (Manuel adds a small gift). `clean`: dinner complete and Ana-safe, ≤ 1 failed check, final patience ≥ 3 and budget ≥ 2. `costly`: anything else (patience or budget hit 0, ≥ 2 failed checks, cut basket, substitute dessert only, overcharge never recovered); the dinner still happens. No tier depends on a bonus-quest reward (all are cosmetic); `clean` is reachable without any bonus quest.

# Locations (graph)
Prices are bare numbers (see `currency_rule`). The GM says an item's shelf price when the player takes it. Words below are latam-neutral (see `spain_to_latam_neutral`).

| id | description (sensory, 2–3 lines) | exits | items (where, price) | NPCs |
|---|---|---|---|---|
| door | Wet pavement, buzzing neon "Aurora", sliding door that sticks. A handwritten letrero: "HOY SOLO EFECTIVO — la terminal no funciona". Stack of canastas. | aisle1, till; atm (optional, across the street, 2 turns round trip) | canastas; the letrero | Pilar (T0–T1) |
| aisle1 | Narrow aisle, flickering fluorescent light, smell of cardboard and floor cleaner; a pallet blocks half the way. Dry goods. | door, fridge, till (in sight); storage via the "Solo personal" door (optional) | espagueti 500 g 1.20 (sin gluten 2.20); salsa de tomate 1.80 (con carne) / con verduras 2.80; baguette 1.10 (pan de molde 1.60); servilletas 0.80; velitas de cumpleaños 1.50; pastelitos (caja) 4.90 | Dani (T1–T4) |
| fridge | "Pasillo 2 y refrigeradores": cold hum, fogged glass doors, crates of vegetables with a hanging scale, drinks at floor level. | aisle1, till | queso rallado 2.40 (sin lactosa 3.40); lechuga 1.30; tomates 2.40/kg (a 1 kg bag is already weighed in the short path); agua 1.5 L 0.80; refresco 2 L 2.20; jugo 1 L 1.60; pastel de cumpleaños pequeño 9.50; helado 500 ml 4.50 | Dani (from T5, restocking drinks) |
| till | Counter behind a plastic screen, lottery tickets, chewing-gum rack, a card terminal with a blinking red light, clattering receipt printer. Handwritten QR card under the counter (Manuel only). | door, aisle1, fridge; storage door behind the counter (optional) | bolsa 0.20; velas aromáticas 3.50 (joke substitute); recibo; QR card | Rosa; Pilar from T8; Manuel when summoned |
| storage (`optional: true`) | Boxes to the ceiling, a draught, a desk with a calculator and a phone on a charger. | till, aisle1 | dented pastel 9.50 (7.50 after c8); loose velitas 1.50; crate of refrescos; Manuel's phone | Manuel (default), Dani passes |
| atm (`optional: true`) | A bright cash machine in an alcove 60 m away; rain on the screen. Menu in Spanish. | door | withdraw 20, fee 1.50 | — |

Nothing on the short path needs the optional rooms: Dani fetches things from the bodega himself, and Manuel comes to the till.

# NPCs
Registers are fixed for the whole file: Rosa and Manuel address the player with usted; Pilar and Dani with tú; the player should use usted with Rosa, Pilar and Manuel, tú with Dani. Never mix inside one NPC.

| id | role | voice and register | goal | secret | reacts to checks |
|---|---|---|---|---|---|
| Rosa | cashier, 50s; at the till | usted, short tired sentences ("¿Sí, dígame?", "Solo efectivo, lo siento.") | close up by 22:00 | knows the terminal has failed for hours and the till misprices; fears the owner | polite request/usted: patience +1 on a critical; bare imperative ("Dame…"): P-1; see `cashier_mood` |
| Pilar | chatty regular, 70s; door T0–T1, then roams; in the till queue from T8 and lingers | tú to the player, "cariño" / "joven", long warm sentences, gossip, personal questions; expects usted back | tell her story, help | knows Manuel takes phone payments, that "ese frasco siempre lo cobran mal", and carries spare velitas | c3 pass: one tip (QR, bodega, or the price); fail: monologue, P-1 in the queue |
| Dani | stock clerk, 17; aisle 1 T1–T4, fridge T5–T7 | tú, casual ("oye", "claro", "ni idea", "ahora mismo"), fast, answers "sí, sí, seguro" without checking | finish the shift | put the regular pack on the diet shelf row (cause of `wrong-product`); knows the bodega has a dented pastel and loose velitas | c1/c5: helpful but unreliable; a vague question gets a vague or wrong answer |
| Manuel | owner, 60s; in the bodega, comes to the till when called | formal usted, slow, courteous | happy customers, no fuss | accepts phone payment, approves exchanges, rewards clear explanations | summoned by patience 0, a c6 pass, or a strict-mood return; c9 pass+: waives costs |

Sample lines (latam-neutral; A2 input, scale with the dial). Rosa `tired`: "¿Sí, dígame?" / "Son veintiséis con veinte." `chatty`: "¿Es para una fiesta? ¡Qué bien! El sábado yo también…" `strict`: "Sin recibo no puedo, son las reglas." Pilar: "¡Ay, qué lluvia! ¿Tú también compras para una fiesta, joven? Yo, para mi nieto, siempre un pastel, cariño." Dani: "Claro, ahora mismo. Oye, la salsa está en el pasillo uno." / "Sí, sí, seguro, es sin lactosa." Manuel: "Buenas noches. Cuénteme qué pasó, con calma." `spain` swaps: claro → vale, oye → tío (Dani), "¿me da?" → "¿me pone?", recibo → tique, me cobró → me ha cobrado.

# Mechanics, puzzles, clocks
- **Notation:** P±n = patience. Money effects of checks are stated in money (+1.20), never as budget points; the budget meter follows the table below. Turn ≈ 1–2 minutes; Rosa says "cerramos a las diez" around T8–T10.
- **Money (GM keeps three numbers):** `shelf_total` = labelled prices of what is in the canasta (a promo letrero price counts as the shelf price) + bolsa 0.20 if taken + extras the player accepts (ATM fee 1.50). `till_total` = the line-by-line sum of the prices the till will charge (equal to the shelf price except where `price_discrepancy` or `wrong-product` changes a line). `known_total` = what the player can know: `shelf_total`, plus planned prices for list items not yet taken; it becomes `till_total` only when the player sees the screen lines or reads the printed receipt (T12). **Never move the meter for a hidden till effect.** **Always recompute `till_total` from line prices, never from the previous total:** a `wrong-product` line (charged at the regular price, −1.00) and a `wrong-price` line (+1.00) can cancel, so the total looks right while two lines are wrong (only the screen/receipt lines show it; c7 is then played on the line).
- **Budget meter from `known_total`:** ≤ 22.00 → 5; ≤ 24.00 → 4; ≤ 26.00 → 3; ≤ 28.00 → 2; < 30.00 → 1; ≥ 30.00 → 0. Core list (11 items) = 25.00; with bolsa 25.20 → budget 3 at the start (promo-ignored: refresco labelled 1.40 → 24.40 → still 3). The player has 20.00 in cash; the card is useless while the terminal is down.
- **Worked examples** (all prices are bare numbers):
  1. `lactose` + `wrong-price`: shelf 25.20 + 1.00 (queso sin lactosa) = 26.20 → budget 2. Till: salsa 2.80 → 27.20 (hidden). c7 pass → 26.20. Pay 20.00 cash + 6.20 by phone.
  2. `lactose` + `wrong-product` + `wrong-price` (cancelling): shelf 26.20 → budget 2. Till: queso 2.40 (−1.00) + salsa 2.80 (+1.00) = 26.20, so the total looks fine; the receipt line "QUESO RALLADO 2.40" is the clue. c7 on the salsa line, then the free exchange: final 25.20 → budget 3.
  3. `gluten` + `promo-ignored` + `cake` missing → pastelitos 4.90: shelf 25.20 − 0.80 − 9.50 + 4.90 + 1.00 = 20.80 → budget 5 (a saved dessert, not a leak). Till: refresco 2.20 (+0.80) = 21.60 → still 5. Pay 20.00 + 1.60 by phone.
  4. `vegetarian` + `double-scan` + `bread` missing → pan de molde 1.60: shelf 25.20 + 0.50 + 1.00 = 26.70 → budget 2. Double-scan on the pan line: +1.60 → 28.30 (budget 1 once seen); c7 pass → 26.70.
- **Paying with 20.00 cash (c6):** (A) phone: Rosa calls Manuel, who comes to the till (+1 turn); pay 20.00 in cash + the rest with the QR; (B) ATM: Rosa holds the canasta (P-1), 2 turns, withdraw 20, fee 1.50 added to `known_total`; (C) cut the canasta to ≤ 20.00 (pastel → pastelitos −4.60, no bolsa −0.20, no servilletas −0.80 = 19.60; with a swap also no velitas −1.50; `costly`). A and C never need optional rooms. If the canasta is already ≤ 20.00, Rosa has no change for a 20 note (¿tiene cambio?) and c6 fires on that (same `requires`).
- **Variables → effects**
  - `missing_item`: `cake` = the fridge row is empty ("AGOTADO"); alternatives: helado 4.50 (fridge), pastelitos 4.90 (aisle 1), or Dani fetches the dented pastel 9.50 from the bodega (back next turn; c8 → 7.50). `candles` = the aisle-1 hook is empty; alternatives: Dani fetches loose velitas 1.50 (next turn), Pilar's spare velitas (free, at the till queue), velas aromáticas 3.50 at the till (joke). `bread` = no baguettes; alternatives: pan de molde 1.60 (+0.50), or Dani says new bread arrives in the bodega (+1 turn).
  - `guest_need`: `lactose` = queso rallado normal 2.40 vs sin lactosa 3.40 (fridge); `gluten` = espagueti 1.20 vs sin gluten 2.20 (aisle 1); `vegetarian` = salsa con carne 1.80 vs con verduras 2.80 (aisle 1). The safe version is +1.00 on `shelf_total`. Skipping c4 puts the unsafe product in the canasta; it surfaces in c9 or at the door.
  - `cashier_mood`: `tired` = every bare imperative P-1, thanks and usted give P+1 once; `chatty` = Rosa asks 2 small-talk questions (¿Para quién es? ¿Es su cumpleaños?); ignoring them P-1, answering with `para` gives a hint; `strict` = no discounts or favours, needs the recibo and the original item at the return, sends hard cases to Manuel.
  - `price_discrepancy` (till, after scanning; Pilar mutters the hint): `wrong-price` = salsa labelled 1.80, till 2.80 (+1.00); `promo-ignored` = letrero "refresco 2 L: oferta de hoy 1.40", till 2.20 (+0.80); `double-scan` = the pan (or its substitute) scanned twice (+1.10, or +1.60 for pan de molde). If the player misses it, the receipt shows it and it can still be claimed in c9.
  - `wrong_item` (discovered at T13 at the door: Marta's text "¿has revisado la etiqueta/la fecha?", the leaking bag, or the player reading the receipt): `wrong-product` = the pack on the "sin lactosa / sin gluten / con verduras" row is the regular one. Its front label has no diet seal: queso "Queso rallado 200 g · sabor intenso" without the green SIN LACTOSA seal; espagueti "Espagueti n.º 5 · trigo duro" without the SIN GLUTEN seal; salsa "Salsa de tomate con carne de res"; the back allergen box says "Contiene: leche / trigo / carne". The player can notice by reading the pack (asks to read the label: the GM gives the text), by comparing it with the shelf tag, or by the receipt line (regular name and price); the exchange is free (store's fault, the +1.00 is not charged). `expired` = the refresco 2 L label says "Vence: [yesterday]" (the replacement costs the same). `broken` = the frasco de salsa is cracked and leaks into the bolsa. If the player proves the pack's label before leaving, re-roll `wrong-product` to `expired`.
- **Return (c9):** exchange only at the till; Rosa needs the recibo. Pass/critical: replaced at once. Partial: Manuel is called, replacement after a short wait (P-1). Fail: Rosa refuses ("sin recibo / sin explicación no puedo"); a clear retry or Manuel works.
- **Flags in gm-notes/state:** cash 20.00, shelf_total, till_total, known_total, budget, patience, diet_swapped, label_checked, discrepancy_caught, payment_route (A/B/C), item_replaced.
- **Meters at 0:** see front matter. Patience also drops from the queue (Pilar's monologue, a failed c6).
- **Hint ladder** (after 2 turns without progress, use the next rung; never skip to rung 3 unless the player asks):

| obstacle | rung 1 nudge (in fiction) | rung 2 clearer (an NPC says it) | rung 3 explicit (📝 note) |
|---|---|---|---|
| find an item | Dani wheels a pallet past, glances at the player | Dani: "¿Buscas algo? Dime qué es." | Try: "¿Dónde está/están…?" |
| diet need | the shelf shows two versions, Dani shrugs | Dani: "Ese es el normal; hay otro de otra marca." | Say who cannot eat what and ask "¿lleva…?" |
| missing item | Rosa: "Ahí no queda nada, ya ve." | Dani: "En la bodega hay uno, voy a ver." / Pilar: "Yo tengo unas velitas, cariño." | Ask politely what the shop can offer instead |
| cash only | the red light on the terminal blinks | Pilar: "Pregúntale a don Manuel, él acepta el celular." | Try "¿Podría pagar con el celular?" |
| price mismatch | Pilar frowns at the screen | Pilar: "Ese frasco (el pan, el refresco) costaba menos, ¿no?" | Say what the label says and what was charged |
| return | the bag leaks, Marta's text | Pilar: "Con el recibo te lo cambian, cariño." | Tell what happened, in the past tense |

- **Short path (15 turns), turn by turn.** Only non-optional locations. "First applicable" means: if two checks fall in the same place, the first goes at the earlier turn.

| turn | location | NPC present | what happens / check | what the player can find or do |
|---|---|---|---|---|
| T0 | door | Pilar | Intro + opening scene (narration only) | letrero; canastas |
| T1 | door | Pilar | Pilar chats (no check on the short path); the player enters | read the letrero; take a canasta |
| T2 | aisle1 | Dani | **c1-ask-where** (asks where something is) | all aisle-1 items and prices |
| T3 | aisle1 | Dani | `gluten`/`vegetarian`: **c4-diet-need** (espagueti / salsa row); otherwise `candles`/`bread`: **c5-missing-alternative**; otherwise free picking | Dani can fetch velitas from the bodega; pan de molde; pastelitos |
| T4 | aisle1 | Dani | **c5** if `candles`/`bread` and c4 took T3, else free picking; Dani then moves to the fridge | finish dry goods; Marta ping in `gm`/`guided` |
| T5 | fridge | Dani | `lactose`: **c4-diet-need** (queso row) | queso, lechuga, 1 kg tomates, agua, refresco, jugo, helado, pastel |
| T6 | fridge | Dani | `cake`: **c5-missing-alternative** (helado here; Dani can fetch the dented pastel) | pastelitos are back in aisle 1 |
| T7 | fridge | Dani | free: check the canasta against Marta's list; the unsafe pack, if c4 was skipped, is in it | re-read the list; go to the till |
| T8 | till | Rosa, Pilar (queue) | Rosa: "cerramos a las diez"; the red light; Pilar chats | velas aromáticas (joke); bolsa |
| T9 | till | Rosa, Pilar | Rosa scans and reads the total; **c7-price-error** if the player notices | screen lines; Pilar's hint (rung 1–2) |
| T10 | till | Rosa, Pilar | **c6-cash-only**: the total exceeds 20.00 | Rosa calls Manuel (he comes from the bodega) |
| T11 | till | Rosa, Manuel | payment route A (cash 20.00 + QR for the rest), or C | no check; narration and amounts |
| T12 | till | Rosa | receipt printed (`known_total := till_total`); the player leaves | the receipt; the bolsa |
| T13 | door | Pilar lingers inside | discovery of the wrong item (Marta's text / leak / receipt) | the bolsa, the label, the recibo |
| T14 | till | Rosa (+ Manuel if strict/partial) | **c9-explain-return** | replacement from the shelf |
| T15 | till | Rosa, Manuel, Pilar | ending scene (clean / costly / lucky), then the post-session | — |

- **Short-path summary (6 checks):** c1-ask-where T2 · c4-diet-need T3–T5 · c5-missing-alternative T3–T6 · c7-price-error T9 · c6-cash-only T10 · c9-explain-return T14. If c7 is missed, five checks remain and the mismatch is claimed in c9.
- **Standard path (35 turns):** the same skeleton plus c2 (Dani weighs tomatoes at the crates), c3 (Pilar follows the player and chats), c8, Pilar's story, the bodega and ATM detours, a second ad-hoc check if patience hits 0 or the label proves wrong (adhoc-N), and `gm`/`guided` Marta pings at about T12 and T24.
- **Dials:** at higher input dial Rosa speaks faster and uses idioms ("no me da la vida", "qué le vamos a hacer"); at lower dial she uses single short clauses and gestures.

# Language checks
(S) = used on the short path. Short codes c1…c9 are the id prefixes (the log uses the full id). `requires` are ordered by importance, most important FIRST; the last items may become optional at a low output dial. Money effects are in the same bare numbers as above. For every check allow one retry at a cost.

| id | trigger (what the player tries) | dc | type | requires | on_pass | on_partial | on_fail (fail-forward) |
|---|---|---|---|---|---|---|---|
| c1-ask-where | (S) asks Dani where an item is | A2 | ask information | 1) ¿Dónde está/están…? or ¿Dónde hay…? with correct word order; 2) names the item with its article | Dani walks to it and says the price | Dani points vaguely; one extra question | Dani mishears and leads to the wrong aisle (+1 turn); retry works |
| c2-weigh-tomatoes | asks Dani for tomatoes by weight at the crates | A2+ | polite request | 1) quantity + item (un kilo de / medio kilo de tomates); 2) ¿me da…? / quisiera / quiero + por favor | exact kilo, picked firm | 1.5 kg bagged (+1.20); he weighs again if asked | 2 kg bagged (+2.40) unless the player asks him to take half back |
| c3-pilar-chat | answers Pilar's questions about the party | A2+ | express needs | 1) says the purpose or recipient with para; 2) usted with her (¿usted sabe…?, su, le) | one useful tip (QR, bodega or the price) and P+1 | tip arrives after a long story (+1 turn) | monologue, P-1; the tip still comes on rung 2 |
| c4-diet-need | (S) tells Ana's need and asks whether the product is safe | B1- | clarify allergies | 1) asks if the product has it (¿lleva…?) or for a version without it; 2) names who cannot eat what; 3) polite register | Dani/Rosa points to the safe version (shelf tag and Dani agree); the swap costs +1.00 as planned | unsafe product chosen after an unclear answer; fixed in c9 | Dani says "sí, seguro" about the wrong item; it goes in the bolsa (c9) |
| c5-missing-alternative | (S) says what is missing and asks for an alternative | B1- | negotiate | 1) asks for an alternative or for someone to check; 2) states the need and purpose (para un cumpleaños); 3) polite form (¿podría…? / ¿qué me recomienda?) | a good alternative within budget, or Dani fetches it | a pricier alternative (+1.00 over the best one) | only the poor one (velas aromáticas 3.50, helado instead of a cake); the bodega route stays open |
| c6-cash-only | (S) at the till (or earlier if the player asks): the total exceeds 20.00 and the terminal is dead | B1 | polite request | 1) names an alternative (celular/QR, cajero, dejar la canasta); 2) polite formula (¿podría…? / ¿sería posible…?); 3) states the problem (solo tengo veinte) | Rosa calls Manuel, phone payment (A) | Rosa sighs, P-1, then route A or B | "Solo efectivo", P-1; Pilar hints; route B or C remains |
| c7-price-error | (S) notices the screen/receipt differs from the label | B1+ | complain | 1) states the mismatch (en la etiqueta dice… pero me cobró…); 2) asks to check or correct (¿podría revisarlo?); 3) attention + polite (perdone/disculpe) | corrected; `known_total` drops by the overcharge | corrected after repeating, P-1 | "es el precio del sistema"; the overcharge stays, claim it in c9 |
| c8-discount | asks for a discount (dented pastel from the bodega; otherwise closing time or being short of cash, Rosa may round down 1.00) | B1+ | negotiate | 1) asks for a lower price or offers one (¿me haría un descuento? / si me lo deja en…, me lo llevo); 2) gives a reason (abollada, cierre); 3) names the item and price | −2.00 on the dented pastel (7.50) or a small gift | −1.00 (8.50), P-1 | "precio fijo"; no discount, goal unaffected |
| c9-explain-return | (S) goes back, shows the recibo and explains what happened | B1 | narrate past | 1) at least two correct past verbs (compré, vi, me dijo, decía…); 2) names the item and the problem; 3) asks for a change politely | item replaced; on a critical Manuel adds a small gift | replaced after a short wait, P-1 | refused once; Manuel is called, the retry works |

Exemplary good (`critical`) formulations (latam-neutral; the bold part is the idiomatic extra; the unit is pesos, euros in `spain`):
- **c1:** "Perdona, **¿sabes** dónde está la salsa de tomate? La necesito para una cena."
- **c2:** "¿Me da un kilo de tomates, por favor? Son para una ensalada, **así que mejor si no están muy maduros**."
- **c3:** "Sí, señora, es para una amiga: hoy es su cumpleaños y es una sorpresa. **¿Usted sabe si todavía quedan pasteles?**"
- **c4 (lactose / gluten / vegetarian):** "Perdona, Ana no puede tomar lactosa. **¿Sabes si este queso la lleva?** ¿Tienen alguno sin lactosa?" / "Ana es celíaca. ¿Tienen espagueti sin gluten?" / "Ana es vegetariana. ¿Esta salsa lleva carne? ¿Hay otra con verduras?"
- **c5 (cake / candles / bread):** "Perdona, no queda ningún pastel y lo necesito para un cumpleaños sorpresa. ¿Qué me recomiendas en su lugar, **o puedes ver si queda alguno en la bodega**?" / "Necesito velitas para un pastel, pero no las encuentro. ¿Podrías ver si hay en la bodega?" / "Ya no hay baguettes. ¿Tienen otro pan para una cena?"
- **c6:** "Perdone, solo tengo veinte pesos en efectivo y la terminal no funciona. ¿Sería posible pagar con el celular? **Si no, voy al cajero y vuelvo enseguida.**"
- **c7 (wrong-price / promo-ignored / double-scan):** "Disculpe, creo que hay un error: en la etiqueta del frasco dice un peso con ochenta, pero me cobró dos con ochenta. ¿Podría revisarlo, por favor?" / "El letrero dice que el refresco cuesta uno con cuarenta, pero la caja marca dos con veinte." / "Me cobró el pan dos veces."
- **c8:** "La caja está un poco abollada. Si me lo deja en siete cincuenta, me lo llevo ahora mismo. **¿Qué le parece?**"
- **c9 (expired / broken / wrong-product):** "Buenas noches. Hace un cuarto de hora compré este refresco aquí. Cuando salí a la calle, **me fijé en la fecha** y estaba vencido desde ayer. Aquí tengo el recibo. ¿Podría cambiármelo, por favor?" / "…el frasco se rompió dentro de la bolsa y la salsa lo manchó todo." / "Compré este queso porque en el estante decía «sin lactosa», pero cuando leí la etiqueta vi que sí tiene lactosa."
- **Target map for recycling:** c1 ES-QUES-ORDER; c2 ES-REG-REQ, ES-NUM-CARD, ES-DET-QUANT; c3 ES-PREP-PARA, ES-REG-USTED; c4 ES-QUES-INDIR, ES-REG-REQ; c5 ES-REG-REQ2, ES-PREP-PARA; c6 ES-REG-REQ2, ES-COND-SI1; c7 ES-PERF-FORM (or the preterite `me cobró`, accepted), ES-PREP-POR, ES-NUM-CARD; c8 ES-COND-IND, ES-COND-SI1; c9 ES-PRET-IND, ES-PRET-IRR, ES-REG-REQ2.

# Bonus-quest candidates (visible, optional)
The engine always gives +15 XP per completed quest. The extra reward below is cosmetic or saves a turn: it never changes meters, checks or ending tiers.
1. "Use a polite formula (quisiera, ¿podría…?, ¿me da…?) in three separate requests" → ES-REG-REQ2; extra: Rosa serves you before Pilar (saves a turn at the till).
2. "Tell what happened at the shop in at least three past-tense sentences" → ES-PRET-IND, ES-PRET-IRR; extra: Manuel's voucher for a free coffee next time.
3. "Complain about a price with me cobró / me ha cobrado de más" → ES-PERF-FORM; extra: Rosa adds a handful of caramelos for the party.
4. "Propose a price with a si-clause (si me lo deja en…, me lo llevo)" → ES-COND-SI1; extra: Dani adds a small bag of confetti.
5. "Tell Pilar who the party is for and what the food is for, using para" → ES-PREP-PARA; extra: Pilar gives you a birthday card for Elena to sign.

# Opening scene
Brief for the GM (first the player-facing intro from the Premise, then render in Spanish at the input level, 120–150 words):
- 21:10, rain on the pavement; the player stands under the neon sign of "Minimercado Aurora" holding the phone with Marta's list. The door sticks.
- On the door, a handwritten letrero: "HOY SOLO EFECTIVO". Inside, Pilar is shaking her umbrella and speaks to the player at once ("¿Tú también tienes prisa, joven?").
- Through the glass: Rosa behind the till, rubbing her eyes; Dani pushing a pallet into aisle 1.
- Marta's message appears: "¡No te pases de 30! Y no olvides el pastel."
- End with an open prompt: the player can enter, answer Pilar or read the letrero.

# Vocabulary field
- **Food and drinks:** el queso rallado, el espagueti, la salsa de tomate, la lechuga, los tomates, la baguette, el pan de molde, el refresco, el agua, el jugo, el pastel, los pastelitos, el helado, las velitas.
- **Containers and quantities:** el frasco, la botella, el paquete, la caja, la bolsa, la tarrina, el kilo, medio kilo, la unidad, la mitad.
- **Money and payment:** el efectivo, la tarjeta, el cajero automático, el precio, el total, el cambio, el recibo, el descuento, la oferta, el celular, el peso, el centavo, cobrar, pagar.
- **Store vocabulary:** el pasillo, el estante, el refrigerador, la caja (till / box), la terminal, la etiqueta, la fecha de vencimiento, la bodega, la canasta, el letrero, el cajero / la cajera, el empleado, el dueño, agotado, vencido, abollado, roto.
- **Diet:** la lactosa, el gluten, el vegetariano / la vegetariana, celíaco / celíaca, la alergia, llevar, sin lactosa, los ingredientes.
- **Politeness:** perdone / perdona, disculpe, por favor, gracias, quisiera, ¿podría…?, ¿me da…?, lo siento, no pasa nada, de nada, con permiso.

# Replay variation
5 variables × 3 options (243 combinations): the missing item changes the aisle and the alternatives; Ana's need changes the question the player must ask and where; the till error changes the complaint; the wrong item changes the final narration; Rosa's mood changes the tone of every till scene. Pilar's tip can be a different one each time (QR, bodega, price). In `gm` or `guided` mode Marta texts at set turns and Rosa asks "¿Algo más?" to keep the pressure on. The player practises usted with Rosa, Pilar and Manuel and tú with Dani. Swap vocabulary and currency by variety with `spain_to_latam_neutral`.
