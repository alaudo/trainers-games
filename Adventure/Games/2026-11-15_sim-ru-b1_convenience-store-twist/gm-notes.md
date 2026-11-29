# GM notes — The convenience store with a twist (Autoservicio Aurora)

GM ONLY. Never print to the player.

## Variables (randomised for this game)
(rolled by GM judgement; no RNG tool available with create/edit/view)
- missing_item: **cake** (fridge row "AGOTADO"; Dani fetches the last dented pastel from storage, 9.50 — c8 discount not offered on the short path)
- guest_need: **lactose** (Ana) → queso rallado normal 2.40 vs "sin lactosa" 3.40 (fridge)
- cashier_mood: **tired** (Rosa: bare imperative P-1; thanks/usted P+1 once)
- price_discrepancy: **wrong-price** (salsa de tomate: shelf 1.80, till 2.80, +1.00; Pilar mutters "ese bote siempre lo cobran mal")
- wrong_item: **wrong-product** (the "sin lactosa" shelf row holds regular queso rallado; the till charges 2.40 = the clue on the receipt; the back label lists leche/lactosa; Marta's text at the door prompts the check; the exchange is free, store's fault, budget +1)
- Pilar's tip: Manuel takes phone payments (QR card under the till) + the bote misprice.

## Variety decisions (latam-neutral)
pastel (not tarta), recibo (not tique), celular (not móvil), refresco, terminal, cambio, bolsa, refrigerador/pasillo dos (not nevera), currency kept as € from the template. Dani speaks tú with neutral fillers (claro, listo, ni idea, amigo) — no `tío`/`vale`. Rosa, Pilar (to the player she uses tú, "cariño"), Manuel: Rosa and Manuel say usted; Pilar says tú to everyone. The player's gender is unknown → "cariño" (neutral).

## Secrets and solution path
- Money: cash 20.00 only; terminal dead. Planned basket (11 items, with pastel 9.50 + bag 0.20) = 25.20 → budget 4 at start. Lactose swap +1.00 (shelf 3.40) → 26.20 → budget 3. Till overcharge on salsa (+1.00) is hidden; the till also charges the queso at 2.40 (wrong-product), so the till total = 26.20 ("Son veintiséis con veinte"). After c7 correction: 25.20 → pay 20.00 cash + 5.20 by phone (route A via Manuel's QR).
- Budget formula: clamp(⌊30 − (shelf basket + bag + uncorrected overcharges)⌋, 0, 5): 4 → 3 (swap) → 2 when the scan reveals the overcharge (27.20) → 3 after c7 → 4 after the free exchange at c9.
- c4 trap: Dani says "sí, sí, seguro" and points to the "sin lactosa" row; the product there is the regular one. A c4 pass does not reveal it; reading the back label does. The receipt shows queso 2.40 (shelf said 3.40).
- Short path with these variables: T1 door/Pilar · T2 aisle 1 (c1) · T3 aisle 1 items → fridge · T4 fridge (c4) · T5 pastel AGOTADO · T6 c5 (Dani fetches the dented pastel) · T7 → till · T8 queue/scan/total · T9–10 c6 · T11 c7 + pay · T12 pay/leave · T13 door, label · T14 return c9 · T15 ending.
- Return (c9): Rosa needs the recibo. Pass/critical: replaced at once (Dani brings the truly sin-lactosa cheese from the storage side). Partial: Manuel called. Fail: refused once, Manuel, retry works.
- Hint ladder per the setting (3 rungs). Patience on_zero: Rosa calls Manuel (patience resets to 2, one worse deal). Budget on_zero: drop an item / costly ending.
- Endings: `lucky` (≥2 critical + final patience ≥3, or c9 critical), `clean` (≤1 failed check, patience ≥3, budget ≥2), else `costly`.

## Language checks (instance; short path)
| id | trigger | dc | type | requires | on_pass | on_partial | on_fail |
|---|---|---|---|---|---|---|---|
| c1-ask-where | asks Dani where an item is | A2 | ask information | ¿Dónde está/están…? with correct order; names item with article | Dani walks to it, says the price | vague pointing | wrong aisle (+1 turn) |
| c4-diet-need | explains the guest's need, asks if safe | B1- | clarify allergies | who cannot eat what; asks if it has it / for a version without; polite register | Dani points to the "sin lactosa" row; swap B-1 | unsafe product after unclear answer | "sí, seguro" about the wrong item |
| c5-missing-alternative | says what is missing, asks alternative | B1- | negotiate | need + purpose; asks alternative or someone to check; polite form | good alternative / storage route | alternative costs B-1 | poor alternative; storage stays open |
| c6-cash-only | total > 20.00, terminal dead | B1 | polite request | polite formula (¿podría…?/¿sería posible…?); names an alternative; states the problem | Rosa calls Manuel, phone payment (A) | Rosa sighs, P-1, route A or B | "solo efectivo", P-1; Pilar hints |
| c7-price-error | notices till ≠ shelf | B1+ | complain | attention + polite; states mismatch; asks to check | corrected, budget +1 | corrected after repeating, P-1 | "precio del sistema"; claim in c9 |
| c9-explain-return | goes back with recibo, explains | B1 | narrate past | ≥2 correct past verbs; names item and problem; asks politely | replaced; Manuel may add a gift | replaced after a wait, P-1 | refused once; Manuel; retry works |
Ad hoc checks: (none yet)

## Targets
(first game: no profile evidence → "weak" slot filled from the Russian-L1 catalogue priors)
- grammar: ES-REG-REQ2 (setting; bonus quest 1), ES-PRET-IRR (setting; c9; bonus quest 2), ES-GEN-NOUN (L1 prior: ru-S1a), ES-PREP-PARA (setting; L1 prior ru-E3), ES-SUBJ-REL (stretch B2: "busco algo que no lleve…")
- vocabulary (10): la cesta (prior), el queso rallado (setting), el bote (setting), la etiqueta (setting), agotado (setting), el recibo/tique (setting), el efectivo (setting), cobrar (setting), el cambio (setting), la bolsa (setting)
- visible bonus quests: (1) three polite requests → ES-REG-REQ2; (2) three past-tense sentences → ES-PRET-IND/IRR
- hidden targets: ES-GEN-NOUN, ES-PREP-PARA, ES-SUBJ-REL, vocabulary list above
- recall queue: [{item: la cesta, due_turn: done-exposure T08; final recall T13-14, source: unknown_gap (T01)}, {item: sin lactosa, due_turn: 12-13, source: lookup (L04.1; confirmation)}, {item: efectivo, due_turn: 11-12, source: avoided T09/T10}, {item: ES-REG-REQ2, due_turn: 11, source: avoided T09/T10}]  # re-inject once mid-game, once near the end
- check log so far: c1 pass (T02) · c4 pass (T04) · c5 critical (T06) · c6 fail (T09, English) → retry partial (T10). Dial changes: +1 auto at T06, -1 auto at T10.

## Flags and engine data
cash 20.00 · basket (shelf) 0 · diet_swapped false · label_checked false · discrepancy_caught false · payment_route none · item_replaced false
