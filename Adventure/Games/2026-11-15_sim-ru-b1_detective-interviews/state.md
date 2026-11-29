---
game: 2026-11-15_sim-ru-b1_detective-interviews
player: sim-ru-b1
language: es
setting: detective-interviews
status: finished
turn: 15
started: 2026-11-15
updated: 2026-11-15
model: unknown
settings:
  guidance: 2                  # game value (profile default stays 1); T01–T06 at 0
  scaffold: off
  leading: player
  variety: spain
  accents: lenient
  explain_lang: es
  translate_lang: en
  vocab_glosses: [en, ru, de]
  recasts: on
  announce_difficulty: on
  content: "family-friendly"
  length_turns: 15
dials: {input: -2, output: -2, last_auto_change_turn: 5, hold_auto_until_turn: 13}
snapshot:
  location: vestibulo
  inventory: [tarjeta-de-horarios]
  meters: {cooperation: 2, time: 1}
  flags: {gaspar_greeted: true, gaspar_tu_penalised: true, gaspar_claim_heard: true, marcos_hinted_corridor: true, gaspar_interphone_21_40_heard: true, aurelio_greeted: true, aurelio_claim_heard: true, aurelio_says_desk_empty_21_25: true, aurelio_vosotros_penalised: true, reception_key_in_cabinet: true, marcos_said_felix_key_in_waistcoat: true, k1_new_scratches_seen: true, k1_glass_clean: true, k4_cigar_band_and_ash_found: true, pilar_greeted: true, pilar_claim_heard: true, pilar_ice_call_21_40_heard: true, linen_cart_seen_crooked_lid: true, pilar_cigar_smell_in_corridor_heard: true, gaspar_answered_interphone_confirmed_by_pilar: true, ortega_warned: true, gaspar_saw_aurelio_leave_corridor_21_50: true, aurelio_defends_misremembered_time: true, aurelio_admits_coming_down_for_aspirin: true, aurelio_slipped_ganzua: true, marcos_timeline_card_given: true, marcos_ruled_out_gaspar_for_21_40: true, marcos_said_aurelio_collects_locks: true, culprit_named: aurelio, necklace_found_in_linen_cart: true}
  goals: {interim_done: [interview-two-witnesses, find-contradiction, back-it-up, summarise, accuse], final: done}
  bonus: {cronista-de-la-noche: done, usted-dijo-que: done}
  streak: 12
  xp_total: 252
  recall_queue:     # items that found no natural slot (reported in report.md)
    - {item: después de, type: phrase, due_turn: 8, source: unknown, first_context: "T03 whole-Russian question to Gaspar"}
    - {item: algo raro, type: phrase, due_turn: 9, source: unknown, first_context: "T03 whole-Russian question to Gaspar"}
    - {item: la huella, type: vocab, due_turn: 12, source: unknown, first_context: "T07 searching the case glass"}
    - {item: exactamente, type: vocab, due_turn: 14, source: unknown, first_context: "T09 asking Pilar about the ice call"}
    - {item: mentir, type: vocab, due_turn: 16, source: unknown, first_context: "T13 summary: [lied] about Aurelio"}
checks:
  - {id: greet-usted, attempts: [critical], final: critical}
  - {id: ask-where, attempts: [pass], final: pass}
  - {id: ask-narrate, attempts: [fail, pass], final: pass}
  - {id: adhoc-1, attempts: [pass], final: pass}      # greet-usted, Aurelio
  - {id: adhoc-2, attempts: [critical], final: critical}  # ask-where, Aurelio
  - {id: adhoc-3, attempts: [pass], final: pass}      # greet-usted, Pilar (irritated)
  - {id: adhoc-4, attempts: [pass], final: pass}      # ask-where, Pilar
  - {id: adhoc-5, attempts: [pass], final: pass}      # ask-indirect, Pilar
  - {id: adhoc-6, attempts: [critical], final: critical}  # ask-indirect, Gaspar
  - {id: quote-back, attempts: [partial], final: partial}
  - {id: confront-polite, attempts: [pass], final: pass}
  - {id: summarise, attempts: [pass], final: pass}
  - {id: deduce, attempts: [pass], final: pass}
  - {id: accuse-reason, attempts: [critical], final: critical}
adaptation: {support_events_last3: 1, last_auto_change_turn: 5}    # T13 [lied]; T14 and T15 none
ending: clean
session_level: B1              # avg(median turn CEFR 2.83 over 14 rated turns, highest effective DC passed 3.0 = B1) = 2.92 → B1
---

# Narrative summary
Noche de lluvia en el Hotel Casa Alba: el collar de esmeraldas del lote 7 desapareció de la vitrina cerrada. Interrogaste a Gaspar (conserje), Aurelio Vidal (huésped) y Pilar (cocinera), con Marcos al lado. Gaspar vio salir a Aurelio del pasillo a las 21:50, pálido, pero Aurelio había dicho que subió a las 21:30 y no bajó hasta los gritos; la cerradura tenía rayas nuevas, junto a la puerta lateral había una anilla de puro con ceniza, no faltaba ninguna llave y Pilar notó olor a puro en el pasillo. Aurelio se delató con «ni con una ganzúa». Acusaste a Aurelio en el vestíbulo (T15, crítico): confesó (estaba arruinado) y Marcos encontró el collar con un pañuelo «A.V.» y una ganzúa en el carro de la ropa blanca del pasillo. Final **clean**; los secretos inocentes de Gaspar (fumó en la terraza) y de Pilar (oferta de otro hotel) se quedaron en privado.

# Open threads / next hook
Ninguno: partida terminada. Pendientes de vocabulario abierto (ver `report.md`): la huella, exactamente, después de, algo raro, mentir (mintió).

# Knowledge ledger
- Player learned: Gaspar's and Pilar's times, Aurelio's false claim, K1/K2/K4, the cigar smell, the linen cart (found by Marcos in the ending scene).
- Never revealed to the player: Gaspar's terrace smoke break (innocent red herring, liar=concierge), Pilar's rival job offer, Dani and the 10-minute monitor clock (not met on the short path).

# Rulings
- Spain variety map applied; own-variety forms (ordenador, coger, vale) never logged; foreign-variety forms (celular) → obs + recast + 🌎 at guidance ≥ 2.
- Tú/vosotros ledger: Gaspar T2, Aurelio T6 (once per witness); not charged on top of a check partial/fail caused by the same slip.
- Whole-L1 message (T3): check = fail; `opps` ES-PRET-IRR = avoided; 💬 models chunks only; retry at T4 (never critical).
- Auto step-down after T5; `!easier` at E09.1 → dials −2/−2 from T9; accuse-reason at B2- nominal = B1 effective.
- Guidance 2 from T7; accent-ambiguous words resolved by context are not logged; ES-X-VARIETY only for foreign-variety forms.
- Ending tier `clean`: accuse-reason critical, cooperation 2 ≥ 2 and time 2 ≥ 1 at the accusation (time 1 after the final tick); no bonus-quest dependence.
