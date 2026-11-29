# Game log — Detective interviews: the emerald necklace

player: sim-ru-b1 · language: es · setting: detective-interviews · started: 2026-11-15 · model: unknown

## T00 · opening

**Intro:**
🔎 **Caso:** Hotel Casa Alba, noche de subasta benéfica. El lote 7, el collar de esmeraldas de doña Remedios, estaba guardado bajo llave en **la vitrina** del salón de subastas a las 20:55. A las 22:00 la vitrina estaba vacía; el cristal está intacto.
⏱ **Ventana de tiempo:** 21:00–22:00 (el descanso). Unos 40 invitados estaban en el bufé con el subastador, don Félix. **Plazo:** el capitán Ortega quiere un nombre antes de las 23:00.
👥 **Testigos** (los únicos que estaban fuera del bufé): Gaspar Núñez, conserje de noche; Pilar Echevarría, cocinera; Aurelio Vidal, huésped; Dani Ruiz, vigilante.
🗝 **Llaves:** tres llaves abren la vitrina: la de don Félix, una en recepción y otra en la cocina.
🤝 **Marcos**, tu joven ayudante, toma notas, te da los hechos y los horarios y resume cuando se lo pides («¿Qué sabemos hasta ahora?»). Con Marcos: **tú**. Con todos los testigos: **usted**.
🎯 **Objetivo:** interrogar a los testigos, encontrar la contradicción y nombrar al culpable razonando tu acusación. Medidores: Cooperación y Tiempo (0–5).
⭐ **Misiones opcionales:** «Cronista de la noche» (cuéntale a Marcos la noche en orden con ≥ 3 expresiones de tiempo: *justo antes de, a eso de, mientras*) · «“Usted dijo que…”» (pilla a un testigo citando bien, con el cambio de tiempo verbal, lo que dijo antes).
⌨️ **Cómo se juega:** escribe lo que haces o dices, en español. `?expresión` = no entiendo · `[expresión]` = no sé decirlo en español · `!hint` `!status` `!pause` `!end` `!set …` = comandos. Nivel del caso: **B1**.

**GM:**
Son las diez y cuarto de la noche y llueve sobre el Hotel Casa Alba. Entras en el **vestíbulo** con el abrigo empapado: huele a café y a ropa mojada, y el reloj de pie hace tic-tac más fuerte que nunca.
Marcos, tu ayudante, corre hacia ti.
—¡Inspector! Menos mal que has llegado. A las nueve menos cinco, don Félix guardó el **collar de esmeraldas** en **la vitrina**; a las diez la encontró vacía, ¡y el cristal estaba intacto! Unos cuarenta invitados estaban en el **bufé** con él. Solo cuatro personas estaban fuera: Gaspar, el **conserje**, en el mostrador; el señor Vidal, ese huésped del sillón, con su coñac; Pilar, la cocinera; y Dani, el **vigilante**. ¡Tres llaves abren la vitrina y el capitán Ortega quiere un nombre antes de las once! Tenemos menos de una hora.
—Recuerda: con los testigos, de usted; conmigo, de tú. ¿Por dónde quieres empezar, inspector?
📖 el vestíbulo = lobby · холл · Eingangshalle | el bufé = buffet · шведский стол · Büfett | el conserje = night concierge · консьерж · Pförtner | el vigilante = security guard · охранник · Wachmann | el collar de esmeraldas = emerald necklace · изумрудное колье · Smaragdkette
🎯 Bonus: Cronista de la noche (0/3 expresiones de tiempo) · «Usted dijo que…» (pendiente)

```yaml
turn: 0
new_words:
  - {lemma: el vestíbulo, gloss: {en: lobby, ru: холл, de: Eingangshalle}}
  - {lemma: el bufé, gloss: {en: buffet, ru: шведский стол, de: Büfett}}
  - {lemma: el conserje, gloss: {en: night concierge, ru: консьерж, de: Pförtner}}
  - {lemma: el vigilante, gloss: {en: security guard, ru: охранник, de: Wachmann}}
  - {lemma: el collar de esmeraldas, gloss: {en: emerald necklace, ru: изумрудное колье, de: Smaragdkette}}
  - {lemma: la vitrina, glossed: false}
state:
  location: vestibulo
  inventory: []
  meters: {cooperation: 3, time: 5}
  flags: {}
  goals: {interim_done: [], final: pending}
  bonus: {cronista-de-la-noche: pending, usted-dijo-que: pending}
  streak: 0
  xp_total: 0
  recall_queue: []
```

## T01

**Player:** Buenas noches, senor Nunez. Soy el inspector y vengo por lo del collar. Podria hacerle unas preguntas, por favor?

**GM:**
Gaspar se levanta tras el mostrador y se ajusta la corbata con las dos manos.
—Buenas noches, señor inspector. ¡Qué cortesía, preguntar así en una noche como esta! Pregunte, pregunte, si me permite, todo lo que quiera: estoy a su **entera disposición**. Aunque, la verdad, no sé qué puede contarle un pobre conserje que solo vigila las llaves, los abrigos y el **libro de registro**.
En el sillón, junto al piano, el señor Vidal levanta su copa hacia ti y sonríe.
📖 estar a su entera disposición = to be at your complete disposal · быть в полном вашем распоряжении · voll zur Verfügung stehen | el libro de registro = guest register · журнал регистрации · Gästebuch
🎲 Language check (A2+): ¡crítico! — usted y saludo claros, y «¿Podría hacerle…?» añade una cortesía natural.

```yaml
turn: 1
rating: {cefr: B1, comm: ok, note: "usted + polite conditional + clitic on the infinitive, error-free"}
correct:
  - {id: ES-REG-USTED, span: "Podria hacerle unas preguntas"}
  - {id: ES-REG-REQ2, span: "Podria hacerle unas preguntas, por favor"}
  - {id: ES-PRON-CLIT-POS, span: "hacerle"}
new_words:
  - {lemma: estar a su entera disposición, gloss: {en: to be at your complete disposal, ru: быть в полном вашем распоряжении, de: voll zur Verfügung stehen}}
  - {lemma: el libro de registro, gloss: {en: guest register, ru: журнал регистрации, de: Gästebuch}}
check:
  - {id: greet-usted, attempt: 1, dc: A2+, dc_eff: A2+, result: critical, reason: "usted forms + greeting + who/why met; no error; «Podría hacerle…» idiomatic extra"}
difficulty: {input: 0, output: 0, change: null}
xp: 21
meters_delta: {cooperation: 1}
state_delta:
  flags: {gaspar_greeted: true}
  streak: 1
  xp_total: 21
```

## E02.1 · lookup

**Player:** ?(la vitrina)

**GM:**
📚 **la vitrina** (sustantivo femenino) = display case · витрина · Vitrine
Es un mueble o una caja con cristal donde se guardan objetos valiosos para enseñarlos sin que nadie los toque. En este caso: el mueble de cristal del salón de subastas donde estaba el collar. Ejemplos: «El collar estaba en la vitrina del salón.» (The necklace was in the display case in the hall.) · «Las vitrinas del museo tienen alarma.» (The museum's display cases have an alarm.) Ojo: el cristal de una tienda hacia la calle es el *escaparate*.

```yaml
event: lookup
kind: word
expr: la vitrina
gloss: {en: display case, ru: витрина, de: Vitrine}
id: null
opp: la vitrina
state_delta:
  recall_add: [{item: la vitrina, type: vocab, due_turn: 7, source: lookup, first_context: "T00 opening: the case found empty"}]
```

## T02

**Player:** Gracias, Gaspar. Donde estabas tu entre las nueve y las diez? Pregunto porque el collar desaparecio durante ese tiempo.

**GM:**
Gaspar frunce el ceño y deja de ajustarse la corbata.
—Perdone, ¿nos conocemos? —pregunta, ofendido—. En fin… es una noche rara. Pues verá, señor inspector: entre las nueve y las diez, como usted comprenderá, estaba donde siempre. No me he movido de **recepción** en toda la noche. He estado aquí con mis llaves y mi libro, y de este **mostrador** no me ha sacado nadie.
Detrás de él, el reloj de pie marca las diez y veinte con un tic-tac solemne.
📖 fruncir el ceño = to frown · хмуриться · die Stirn runzeln | el mostrador = counter · стойка · Theke
🎲 Language check (B1-): superado — pregunta con el verbo antes del sujeto y una franja horaria clara.

```yaml
turn: 2
rating: {cefr: B1-, comm: ok, note: "question + porque clause, preterite; tú to a witness"}
errors:
  - {span: "estabas tu", fix: "estaba usted", id: ES-REG-USTED, type: register, sev: 1, shown: false, l1: ru-E16a}
correct:
  - {id: ES-QUES-ORDER, span: "Donde estabas tu entre las nueve y las diez"}
  - {id: ES-PRET-IND, span: "desaparecio"}
  - {id: ES-CONN-CAUSE, span: "Pregunto porque el collar desaparecio"}
new_words:
  - {lemma: fruncir el ceño, gloss: {en: to frown, ru: хмуриться, de: die Stirn runzeln}}
  - {lemma: el mostrador, gloss: {en: counter, ru: стойка, de: Theke}}
  - {lemma: la recepción, glossed: false}
check:
  - {id: ask-where, attempt: 1, dc: B1-, dc_eff: B1-, result: pass, reason: "verb before subject + time window met; the register slip is not a requires item"}
difficulty: {input: 0, output: 0, change: null}
xp: 11
meters_delta: {cooperation: -1}
state_delta:
  inventory_add: []
  flags: {gaspar_tu_penalised: true, gaspar_claim_heard: true}
  streak: 2
  xp_total: 32
```

## T03

**Player:** Что вы делали после половины десятого? Вы видели что-нибудь странное?

**GM:**
Gaspar entrecierra los ojos y se inclina sobre el mostrador.
—Perdone, señor inspector, pero no entiendo ni una palabra de ese idioma. —Suspira—. Y ya le he dicho lo que sé: no me he movido de recepción. **Hace un rato** ya se lo conté todo a su ayudante, y le repetí lo mismo: yo no necesito ninguna **coartada**.
Marcos te susurra al oído: «En español, inspector, o Gaspar se cierra del todo. Y ojo: nadie ha mirado todavía el pasillo de servicio».
El reloj de pie da las diez y veinticinco.
📖 después de = after · после · nach | algo raro = something strange · что-то странное · etwas Seltsames
💬 En español: *después de las nueve y media* · *¿qué hizo…?* · *algo raro*
🎲 Language check (B1-): fallado — el mensaje no está en español; Gaspar no puede responder a la pregunta (un reintento: solo el trozo que falta).

```yaml
turn: 3
rating: {cefr: null, comm: fail, note: "whole message in Russian (Cyrillic); not in the target language"}
unknown:
  - {l1_text: "после половины десятого", lang: ru, es: "después de las nueve y media", lemma: después de, pos: phrase}
  - {l1_text: "что вы делали", lang: ru, es: "¿qué hizo usted…?", lemma: hacer (hizo), pos: verb}
  - {l1_text: "что-нибудь странное", lang: ru, es: "algo raro", lemma: algo raro, pos: phrase}
new_words:
  - {lemma: hace un rato, glossed: false}
  - {lemma: la coartada, glossed: false}
check:
  - {id: ask-narrate, attempt: 1, dc: B1-, dc_eff: B1-, result: fail, reason: "message not in Spanish: no past-tense question, no usted, no sequencing marker"}
opps:
  - {item: ES-PRET-IRR, kind: grammar, outcome: avoided, source: target}
difficulty: {input: 0, output: 0, change: null}
xp: 0
meters_delta: {cooperation: -1, time: -1}
state_delta:
  flags: {marcos_hinted_corridor: true}
  streak: 0
  xp_total: 32
  recall_add:
    - {item: después de, type: phrase, due_turn: 8, source: unknown, first_context: "T03 whole-Russian question to Gaspar"}
    - {item: algo raro, type: phrase, due_turn: 9, source: unknown, first_context: "T03 whole-Russian question to Gaspar"}
```

## E04.1 · lookup

**Player:** ?(coartada)

**GM:**
📚 **la coartada** (sustantivo femenino) = alibi · алиби · Alibi
Es la prueba de que una persona estaba en otro sitio cuando ocurrió un delito. Ejemplos: «El sospechoso no tiene coartada para las diez.» (The suspect has no alibi for ten o'clock.) · «¿Tiene usted coartada para esa hora?» (Do you have an alibi for that time?) También se dice *álibi*, pero en España *coartada* es lo más natural.

```yaml
event: lookup
kind: word
expr: coartada
gloss: {en: alibi, ru: алиби, de: Alibi}
id: null
opp: la coartada
state_delta:
  recall_add: [{item: la coartada, type: vocab, due_turn: 9, source: lookup, first_context: "T03 Gaspar: «yo no necesito ninguna coartada»"}]
```

## E04.2 · lookup

**Player:** ?(hace un rato)

**GM:**
📚 **hace un rato** (expresión de tiempo) = a while ago · некоторое время назад · vor einer Weile
*Hace* + un periodo de tiempo dice cuánto ha pasado desde algo; *un rato* es un tiempo corto y poco preciso. Ejemplos: «Hace un rato llegó el inspector.» (The inspector arrived a while ago.) · «Hace diez minutos que no suena el teléfono.» (The phone hasn't rung for ten minutes.) [ES-TIME-HACE]

```yaml
event: lookup
kind: phrase
expr: hace un rato
gloss: {en: a while ago, ru: некоторое время назад, de: vor einer Weile}
id: ES-TIME-HACE
opp: hace un rato
state_delta:
  recall_add: [{item: hace un rato, type: vocab, due_turn: 9, source: lookup, first_context: "T03 Gaspar: «hace un rato ya se lo conté a su ayudante»"}]
```

## T04

**Player:** ?(coartada)
?(hace un rato)
Si, claro, Marcos. Perdone, senor Nunez. Y despues, que hizo usted?

**GM:**
Gaspar se relaja un poco, se aclara la garganta y coloca el libro de registro sobre el mostrador.
—Mucho mejor, señor inspector, mucho mejor… Pues verá: después de ver pasar a los invitados hacia el salón, me quedé aquí, leyendo. Hasta que, a las diez menos veinte, contesté el **interfono**: la cocinera dijo que necesitaba hielo y mandé a **un camarero**. Después, nada: silencio, lluvia y el tic-tac del reloj.
Marcos anota algo en su libreta y asiente en silencio.
📖 el interfono = intercom · переговорное устройство · Gegensprechanlage | el camarero = waiter · официант · Kellner
🎲 Language check (B1-) · reintento: superado — pregunta en pasado, con usted y con «después».

```yaml
turn: 4
rating: {cefr: A2, comm: ok, note: "short and formulaic but correct; retry of the failed question"}
correct:
  - {id: ES-PRET-IRR, span: "que hizo usted", note: "copy of the T03 model chunk (within 2 turns): outcome correct, not recall, no XP"}
  - {id: ES-REG-USTED, span: "Perdone, senor Nunez ... hizo usted"}
  - {id: ES-IMP-USTED, span: "Perdone"}
new_words:
  - {lemma: el interfono, gloss: {en: intercom, ru: переговорное устройство, de: Gegensprechanlage}}
  - {lemma: el camarero, gloss: {en: waiter, ru: официант, de: Kellner}}
check:
  - {id: ask-narrate, attempt: 2, dc: B1-, dc_eff: B1-, result: pass, reason: "retry: past-tense question + usted + «después» all present; the witness continues"}
difficulty: {input: 0, output: 0, change: null}
xp: 11
meters_delta: {}
state_delta:
  flags: {gaspar_interphone_21_40_heard: true}
  streak: 1
  xp_total: 43
```

## T05

**Player:** Buenas noches, senor Vidal. Soy el inspector. Podria decirme donde estaba usted entre las nueve y las diez? Hay algun [witness] que lo vio?

**GM:**
Aurelio Vidal, un hombre elegante de pelo blanco, deja la copa y se lleva una mano a la oreja.
—¿Cómo dice, joven? ¿Dónde estaba yo? ¡Ah, claro, claro! Qué amable. Estuve junto al piano hasta las nueve y media; luego subí a mi habitación con un **dolor de cabeza** terrible y no bajé hasta oír los gritos. ¿Un **testigo**? Bueno… el señor Núñez estuvo aquí casi toda la noche, aunque, ahora que lo pienso, a las nueve y veinticinco el mostrador estaba vacío.
Gaspar tose y hace como que ordena los papeles.
📖 el testigo = witness · свидетель · Zeuge | el dolor de cabeza = headache · головная боль · Kopfschmerzen
🎲 Language check (A2+): superado — usted y saludo claros; te presentas.
🎲 Language check (B1-): ¡crítico! — «¿Podría decirme dónde estaba usted…?» con ventana horaria clara, cortés y natural.
📝 Dificultad: −1 ↓ (tres mensajes seguidos con ayuda: el texto será un poco más sencillo y las pruebas, algo más flexibles).

```yaml
turn: 5
rating: {cefr: B1, comm: ok, note: "polite indirect question, correct; [witness] gap"}
correct:
  - {id: ES-REG-USTED, span: "Podria decirme donde estaba usted"}
  - {id: ES-REG-REQ2, span: "Podria decirme"}
  - {id: ES-QUES-ORDER, span: "donde estaba usted"}
  - {id: ES-QUES-INDIR, span: "Podria decirme donde estaba usted entre las nueve y las diez"}
  - {id: ES-IMPF-IND, span: "estaba"}
unknown:
  - {l1_text: "witness", lang: en, es: "el testigo", lemma: testigo, pos: noun, gender: m}
new_words:
  - {lemma: el dolor de cabeza, gloss: {en: headache, ru: головная боль, de: Kopfschmerzen}}
check:
  - {id: adhoc-1, based_on: greet-usted, witness: aurelio, attempt: 1, dc: A2+, dc_eff: A2+, result: pass, reason: "usted + greeting + who (Soy el inspector); minimal, no extra"}
  - {id: adhoc-2, based_on: ask-where, witness: aurelio, attempt: 1, dc: B1-, dc_eff: B1-, result: critical, reason: "question word + verb before subject, window given; polite indirect frame beyond the minimum; no error"}
opps:
  - {item: el testigo, kind: vocab, outcome: unknown_gap, source: free}
difficulty: {input: -1, output: -1, change: "-1 auto"}
xp: 31
meters_delta: {cooperation: 1}
state_delta:
  flags: {aurelio_greeted: true, aurelio_claim_heard: true, aurelio_says_desk_empty_21_25: true}
  goals: {interim_done: [interview-two-witnesses]}
  streak: 2
  xp_total: 74
  recall_add: [{item: el testigo, type: vocab, due_turn: 10, source: unknown, first_context: "T05 asking Aurelio for a witness"}]
state:
  location: vestibulo
  inventory: []
  meters: {cooperation: 3, time: 4}
  flags: {gaspar_greeted: true, gaspar_tu_penalised: true, gaspar_claim_heard: true, marcos_hinted_corridor: true, gaspar_interphone_21_40_heard: true, aurelio_greeted: true, aurelio_claim_heard: true, aurelio_says_desk_empty_21_25: true}
  goals: {interim_done: [interview-two-witnesses], final: pending}
  bonus: {cronista-de-la-noche: pending, usted-dijo-que: pending}
  streak: 2
  xp_total: 74
  recall_queue:
    - {item: la vitrina, type: vocab, due_turn: 7, source: lookup, first_context: "T00 opening: the case found empty"}
    - {item: después de, type: phrase, due_turn: 8, source: unknown, first_context: "T03 whole-Russian question to Gaspar"}
    - {item: algo raro, type: phrase, due_turn: 9, source: unknown, first_context: "T03 whole-Russian question to Gaspar"}
    - {item: la coartada, type: vocab, due_turn: 9, source: lookup, first_context: "T03 Gaspar: «yo no necesito ninguna coartada»"}
    - {item: hace un rato, type: vocab, due_turn: 9, source: lookup, first_context: "T03 Gaspar: «hace un rato ya se lo conté a su ayudante»"}
    - {item: el testigo, type: vocab, due_turn: 10, source: unknown, first_context: "T05 asking Aurelio for a witness"}
```

## E06.1 · lookup

**Player:** ?(por que "dijo que necesitaba" y no "dijo que necesita"?)

**GM:**
📚 **Estilo indirecto: «dijo que + verbo»** [ES-IND-STMT]
Cuando cuentas lo que alguien dijo en el pasado, el verbo de lo que dijo suele «retroceder» un paso: presente → imperfecto (*«Necesito hielo»* → *dijo que necesitaba hielo*), pretérito o perfecto → pluscuamperfecto (*«He llamado»* → *dijo que había llamado*), futuro → condicional (*«Iré»* → *dijo que iría*). Ejemplo: «No me he movido» → *Gaspar dijo que no se había movido* (Gaspar said he hadn't moved). Si lo dicho sigue siendo verdad ahora, el presente también es posible, pero al contar una historia pasada el retroceso es lo normal.

```yaml
event: lookup
kind: grammar
expr: "dijo que necesitaba / necesita"
gloss: {en: reported speech: tense backshift, ru: косвенная речь: согласование времён, de: indirekte Rede: Zeitverschiebung}
id: ES-IND-STMT
opp: ES-IND-STMT
state_delta:
  recall_add: [{item: ES-IND-STMT, type: grammar, due_turn: 11, source: lookup, first_context: "T04 Gaspar: «la cocinera dijo que necesitaba hielo»"}]
```

## T06

**Player:** Senores, vosotros podeis esperar alli, por favor? Vale, Marcos. Voy a coger la llave de recepcion del casillero y despues miro el ordenador. Donde don Felix guardaba su llave?

**GM:**
Aurelio sonríe y levanta una ceja.
—¿«Vosotros»? ¡Qué cosas, joven! Solo me llaman así mis nietos. Pero claro, inspector: esperamos aquí. Usted manda.
Gaspar asiente, serio, y no dice nada.
Te acercas al **casillero**. La llave de recepción está en su gancho. Marcos te toca el brazo:
—Mejor no cogerla, inspector: así no dejamos huellas. ¿Dónde guardaba don Félix su llave? En el bolsillo del **chaleco**, y no se separó de ella en toda la noche. El ordenador solo enseña el registro de huéspedes. Y la vitrina está en el salón de al lado.
El reloj de pie da las diez y media.
📖 el casillero = key rack · ячейки для ключей · Schlüsselfach | el chaleco = waistcoat · жилет · Weste

```yaml
turn: 6
rating: {cefr: A2+, comm: ok, note: "plan + sequence, simple structures; vosotros to witnesses; one wrong-order question to Marcos"}
errors:
  - {span: "vosotros podeis esperar", fix: "ustedes pueden esperar", id: ES-REG-PLURAL, type: register, sev: 1, shown: false, l1: ru-E16a}
  - {span: "Donde don Felix guardaba su llave", fix: "¿Dónde guardaba don Félix su llave?", id: ES-QUES-ORDER, type: grammar, sev: 2, shown: false, l1: ru-E13d}
new_words:
  - {lemma: el casillero, gloss: {en: key rack, ru: ячейки для ключей, de: Schlüsselfach}}
  - {lemma: el chaleco, gloss: {en: waistcoat, ru: жилет, de: Weste}}
difficulty: {input: -1, output: -1, change: null}
xp: 1
meters_delta: {cooperation: -1, time: -1}
state_delta:
  flags: {aurelio_vosotros_penalised: true, reception_key_in_cabinet: true, marcos_said_felix_key_in_waistcoat: true}
  streak: 3
  xp_total: 75
  recall_done: []
```

## E07.1 · settings_change

**Player:** !set guidance=2

**GM:**
✅ Ajuste guardado para esta partida: **guidance 2** (corrección + alternativas más naturales, también cuando no hay error). Se aplica desde tu próximo mensaje de juego (turno 7). Tu perfil sigue en guidance 1; con `!set --profile guidance=2` lo cambias también allí.

```yaml
event: settings_change
changes: {guidance: 2}
profile: false
from_turn: 7
```

## T07

**Player:** Entro en el salon y miro la cerradura de la vitrina. Esta manana he visto fotos en el catalogo y no tenia aranazos. Saco una foto con mi celular y busco [fingerprints] en el cristal.

**GM:**
El salón de subastas está casi a oscuras. Hay sillas doradas, un podio vacío y, sobre un pedestal de terciopelo, la vitrina. Huele a cera. Marcos enciende su linterna.
—Hace un rato estuve aquí con don Félix y la cerradura estaba limpia. Mira ahora: hay arañazos nuevos, muy finos. Y en el cristal no hay **huellas**: ¡está demasiado limpio! Haz la foto con el móvil, inspector.
Junto a la puerta lateral, en la alfombra, algo brilla: una **anilla** de puro, dorada, y un poco de **ceniza** gris.
—¡Madre mía! —susurra Marcos—. Por aquí ha pasado alguien que fuma puros.
📖 la huella (dactilar) = fingerprint · отпечаток пальца · Fingerabdruck | la anilla (del puro) = cigar band · кольцо сигары · Zigarrenbinde | la ceniza = ash · пепел · Asche
📝 Notas
✅ `la vitrina` (la palabra que consultaste: bien recordada) · ✅ `Esta mañana he visto…`: perfecto compuesto con «esta mañana», lo normal en España.
💡 más natural: `Echo un vistazo a la cerradura de la vitrina.` · `Hago una foto con el móvil y busco huellas en el cristal.`
🌎 *celular* se entiende, pero en España se dice «móvil».

```yaml
turn: 7
rating: {cefr: B1-, comm: ok, note: "present-tense plan + perfect with esta mañana + imperfect; error-free; one [ ] gap"}
obs:
  - {span: "celular", note: "Latin-American form; game variety is spain; accepted, recast as «móvil»", id: ES-X-VARIETY}
correct:
  - {id: ES-PERF-USE, span: "Esta manana he visto fotos"}
  - {id: ES-PERF-FORM, span: "he visto"}
  - {id: ES-IMPF-IND, span: "no tenia aranazos"}
unknown:
  - {l1_text: "fingerprints", lang: en, es: "las huellas (dactilares)", lemma: huella, pos: noun, gender: f}
new_words:
  - {lemma: la huella, gloss: {en: fingerprint, ru: отпечаток пальца, de: Fingerabdruck}}
  - {lemma: la anilla del puro, gloss: {en: cigar band, ru: кольцо сигары, de: Zigarrenbinde}}
  - {lemma: la ceniza, gloss: {en: ash, ru: пепел, de: Asche}}
opps:
  - {item: la vitrina, kind: vocab, outcome: correct, source: lookup_recall}
  - {item: la huella, kind: vocab, outcome: unknown_gap, source: free}
difficulty: {input: -1, output: -1, change: null}
xp: 4
meters_delta: {}
state_delta:
  location: salon-de-subastas
  flags: {k1_new_scratches_seen: true, k1_glass_clean: true, k4_cigar_band_and_ash_found: true}
  streak: 4
  xp_total: 79
  recall_done: [la vitrina]
  recall_add: [{item: la huella, type: vocab, due_turn: 12, source: unknown, first_context: "T07 searching the case glass"}]
```

## T08

**Player:** Voy a la cocina por el pasillo. Buenas noches, senora Pilar. Soy el inspector. Donde estaba usted entre las nueve y las diez? Habia mucho gente en la cocina?

**GM:**
Sales del salón por la puerta lateral y cruzas el pasillo de servicio: suelo de piedra, bombillas débiles y, en una alcoba, un carro de la ropa blanca con la tapa torcida. Sigues hasta la cocina. Huele a ajo y a caramelo. Pilar, de pie junto a la mesa de harina, ni levanta la vista.
—Buenas noches. Rápido, ¿eh? Se me quema el **flan**. ¿Mucha gente? ¡Qué va! Solo yo, cien postres y dos **pinches**. ¿Que dónde estaba? Aquí. No he salido de la cocina en toda la noche. Solo llamé a recepción por el interfono, a eso de las diez menos veinte, para pedir hielo.
📖 el pinche = kitchen helper · помощник повара · Küchenhilfe | el flan = crème caramel · флан · Karamellpudding
🎲 Language check (A2+): superado — usted y presentación claros (Pilar está irritada; la prueba pedía algo más y lo cumples).
🎲 Language check (A2+): superado — pregunta directa con el verbo antes del sujeto y una ventana horaria clara.
📝 Notas
✗ `Habia mucho gente → Había mucha gente` — «gente» es femenino singular y el cuantificador concuerda [ES-DET-QUANT]
✅ `¿Dónde estaba usted entre las nueve y las diez?` — orden correcto de la pregunta y usted · ✅ `por el pasillo` (ruta) con *por*
💡 más natural: `Perdone la molestia, señora Pilar. ¿Dónde ha estado usted esta noche?` · `Cruzo el pasillo y entro en la cocina.`

```yaml
turn: 8
rating: {cefr: A2+, comm: ok, note: "two direct questions, correct usted; one agreement slip (mucho gente)"}
errors:
  - {span: "mucho gente", fix: "mucha gente", id: ES-DET-QUANT, type: grammar, sev: 2, shown: true, l1: ru-S1a}
correct:
  - {id: ES-REG-USTED, span: "Donde estaba usted"}
  - {id: ES-QUES-ORDER, span: "Donde estaba usted entre las nueve y las diez"}
  - {id: ES-PREP-POR, span: "por el pasillo"}
  - {id: ES-IMPF-IND, span: "Habia"}
new_words:
  - {lemma: el pinche, gloss: {en: kitchen helper, ru: помощник повара, de: Küchenhilfe}}
  - {lemma: el flan, gloss: {en: crème caramel, ru: флан, de: Karamellpudding}}
check:
  - {id: adhoc-3, based_on: greet-usted, witness: pilar, attempt: 1, dc: A2+, dc_eff: A2+, result: pass, reason: "usted + greeting + who; template A2+ +1 notch (irritated) −1 notch (output dial) = A2+"}
  - {id: adhoc-4, based_on: ask-where, witness: pilar, attempt: 1, dc: B1-, dc_eff: A2+, result: pass, reason: "verb before subject + time window; dial −1: time window would have been optional"}
opps:
  - {item: la gente, kind: vocab, outcome: incorrect, source: target}
difficulty: {input: -1, output: -1, change: null}
xp: 21
meters_delta: {}
state_delta:
  location: cocina
  flags: {pilar_greeted: true, pilar_claim_heard: true, pilar_ice_call_21_40_heard: true, linen_cart_seen_crooked_lid: true}
  streak: 5
  xp_total: 100
```

## E09.1 · difficulty_manual

**Player:** !easier

**GM:**
✅ Un paso más fácil, desde tu próximo mensaje de juego (turno 9): el texto será más sencillo (entrada −2) y las pruebas, más flexibles (salida −2). No habrá cambios automáticos durante 5 turnos (hasta el turno 13).

```yaml
event: difficulty_manual
dir: easier
from_turn: 9
dials_before: {input: -1, output: -1}
dials_after: {input: -2, output: -2}
hold_auto_until_turn: 13
```

## T09

**Player:** Perdone, senora Pilar. Sabe usted si alguien contesto cuando usted pedio hielo por el interfono? Fue [точно] a las diez menos veinte, hace una hora atras?

**GM:**
Pilar deja de batir y te mira por primera vez.
—Sí, claro que contestó alguien: el señor Núñez, enseguida. ¿**Exactamente** a las diez menos veinte? Sí, justo esa hora: miré el reloj de la cocina. Hace una hora, más o menos.
Marcos mira sus notas.
—Lo tengo apuntado, inspector: Pilar pidió hielo y Gaspar contestó.
Pilar se limpia las manos en el **delantal**.
—Y ya que pregunta… cuando abrí la puerta del pasillo para **ventilar**, olía a puro. ¿Algo raro? Pues eso: aquí nadie fuma puros.
Suena el móvil de Marcos. Es el capitán Ortega.
—Dice que quedan menos de veinte minutos, inspector.
📖 exactamente = exactly · точно · genau | ventilar = to air out · проветривать · lüften | el delantal = apron · фартук · Schürze
🎲 Language check (A2+): superado — pregunta indirecta con *si*, usted y referencias de hora.
📝 Notas
✗ `usted pedio → usted pidió` — pretérito irregular: e → i en la 3.ª persona [ES-PRET-IRR2]
✗ `hace una hora atras → hace una hora` — con *hace* no se añade *atrás* [ES-TIME-HACE]
✅ `¿Sabe usted si alguien contestó…?` — pregunta indirecta con *si* · ✅ `Fue … a las diez menos veinte`
💡 más natural: `Perdone, señora Pilar: ¿sabe si alguien contestó cuando pidió el hielo? ¿Fue justo a las diez menos veinte?`

```yaml
turn: 9
rating: {cefr: B1-, comm: ok, note: "indirect question with si + temporal clause; two minor slips; one Cyrillic gap"}
errors:
  - {span: "usted pedio", fix: "usted pidió", id: ES-PRET-IRR2, type: grammar, sev: 1, shown: true}
  - {span: "hace una hora atras", fix: "hace una hora", id: ES-TIME-HACE, type: grammar, sev: 1, shown: true, l1: ru-E11}
correct:
  - {id: ES-QUES-INDIR, span: "Sabe usted si alguien contesto"}
  - {id: ES-REG-USTED, span: "Sabe usted ... cuando usted pedio"}
  - {id: ES-PRET-IRR, span: "Fue"}
unknown:
  - {l1_text: "точно", lang: ru, es: "exactamente", lemma: exactamente, pos: adverb}
new_words:
  - {lemma: ventilar, gloss: {en: to air out, ru: проветривать, de: lüften}}
  - {lemma: el delantal, gloss: {en: apron, ru: фартук, de: Schürze}}
check:
  - {id: adhoc-5, based_on: ask-indirect, witness: pilar, attempt: 1, dc: B1, dc_eff: A2+, result: pass, reason: "indirect question with si + usted + time references; the sev-1 slips do not touch the frame; dial −2 made items 2–3 optional"}
opps:
  - {item: exactamente, kind: vocab, outcome: unknown_gap, source: free}
difficulty: {input: -2, output: -2, change: null}
xp: 14
meters_delta: {time: -1}
state_delta:
  flags: {pilar_cigar_smell_in_corridor_heard: true, gaspar_answered_interphone_confirmed_by_pilar: true, ortega_warned: true}
  streak: 6
  xp_total: 114
  recall_add: [{item: exactamente, type: vocab, due_turn: 14, source: unknown, first_context: "T09 asking Pilar about the ice call"}]
```

## E10.1 · lookup

**Player:** ?(a eso de)

**GM:**
📚 **a eso de** (locución preposicional) = at about, around · около, примерно · gegen, ungefähr
Se usa con horas para decir «más o menos»: *a eso de las diez menos veinte* = hacia las diez menos veinte, no exactamente. Ejemplos: «Llegó a eso de las nueve.» (She arrived at around nine.) · «Nos vemos a eso de las ocho.» (See you around eight.) Con cantidades se dice *unos / unas* (*unos diez invitados*), no *a eso de*.

```yaml
event: lookup
kind: phrase
expr: a eso de
gloss: {en: at about / around (time), ru: около, примерно, de: gegen, ungefähr}
id: null
opp: a eso de
state_delta:
  recall_add: [{item: a eso de, type: vocab, due_turn: 13, source: lookup, first_context: "T08 Pilar: «a eso de las diez menos veinte»"}]
```

## T10

**Player:** Vuelvo al vestibulo. Perdone, senor Nunez. Ayer hablo con el guardia y me dijo que el pasillo estaba muy oscuro por la noche. Sabe usted si alguien paso por el pasillo a eso de las diez menos veinte?

**GM:**
Vuelves al vestíbulo. Gaspar está igual que antes: derecho como un poste detrás del mostrador. En el sillón, Aurelio finge dormir.
Gaspar escucha tu pregunta y se queda pensativo.
—Pues verá, señor inspector… A esa hora yo contestaba a la cocinera. Pero después de contestar, a las diez menos diez, vi salir al señor Vidal del pasillo. Estaba **pálido** y subió corriendo la escalera. Me acuerdo bien porque el reloj de pie daba las diez menos diez justo entonces.
En el sillón, Aurelio abre un ojo, cierra el otro y toma un buen trago de coñac.
Marcos escribe tan deprisa que casi rompe el lápiz.
📖 pálido = pale · бледный · blass | fingir = to pretend · притворяться · so tun, als ob
🎲 Language check (A2+): ¡crítico! — pregunta indirecta con *si*, usted y hora con «a eso de»; todo correcto y natural.
📝 Notas
✅ `me dijo que … estaba muy oscuro` — buen cambio de tiempo después de «dijo que» [ES-IND-STMT] · ✅ `a eso de las diez menos veinte` (la expresión que consultaste)
💡 más natural: `Ayer estuve hablando con el vigilante y me contó que el pasillo estaba muy oscuro de noche.`

```yaml
turn: 10
rating: {cefr: B1, comm: ok, note: "reported speech with correct backshift + indirect question; error-free; accents omitted (lenient)"}
correct:
  - {id: ES-IND-STMT, span: "me dijo que el pasillo estaba muy oscuro"}
  - {id: ES-QUES-INDIR, span: "Sabe usted si alguien paso por el pasillo"}
  - {id: ES-REG-USTED, span: "Perdone, senor Nunez ... Sabe usted"}
  - {id: ES-IMPF-IND, span: "estaba muy oscuro"}
new_words:
  - {lemma: pálido, gloss: {en: pale, ru: бледный, de: blass}}
  - {lemma: fingir, gloss: {en: to pretend, ru: притворяться, de: so tun, als ob}}
check:
  - {id: adhoc-6, based_on: ask-indirect, witness: gaspar, attempt: 1, dc: B1, dc_eff: A2+, result: critical, reason: "indirect question with si, usted, time reference with «a eso de»; no error; natural; extra info (the clock detail)"}
opps:
  - {item: ES-IND-STMT, kind: grammar, outcome: correct, source: lookup_recall}
  - {item: a eso de, kind: vocab, outcome: correct, source: lookup_recall}
difficulty: {input: -2, output: -2, change: null}
xp: 24
meters_delta: {cooperation: 1}
state_delta:
  flags: {gaspar_saw_aurelio_leave_corridor_21_50: true}
  goals: {interim_done: [find-contradiction]}
  streak: 7
  xp_total: 138
  recall_add: [{item: ES-IND-STMT, type: grammar, due_turn: 15, source: lookup, first_context: "T10 telling Gaspar what the guard said (first recall done)"}]
state:
  location: vestibulo
  inventory: []
  meters: {cooperation: 3, time: 2}
  flags: {gaspar_greeted: true, gaspar_tu_penalised: true, gaspar_claim_heard: true, marcos_hinted_corridor: true, gaspar_interphone_21_40_heard: true, aurelio_greeted: true, aurelio_claim_heard: true, aurelio_says_desk_empty_21_25: true, aurelio_vosotros_penalised: true, reception_key_in_cabinet: true, marcos_said_felix_key_in_waistcoat: true, k1_new_scratches_seen: true, k1_glass_clean: true, k4_cigar_band_and_ash_found: true, pilar_greeted: true, pilar_claim_heard: true, pilar_ice_call_21_40_heard: true, linen_cart_seen_crooked_lid: true, pilar_cigar_smell_in_corridor_heard: true, gaspar_answered_interphone_confirmed_by_pilar: true, ortega_warned: true, gaspar_saw_aurelio_leave_corridor_21_50: true}
  goals: {interim_done: [interview-two-witnesses, find-contradiction], final: pending}
  bonus: {cronista-de-la-noche: pending, usted-dijo-que: pending}
  streak: 7
  xp_total: 138
  recall_queue:
    - {item: después de, type: phrase, due_turn: 8, source: unknown, first_context: "T03 whole-Russian question to Gaspar"}
    - {item: algo raro, type: phrase, due_turn: 9, source: unknown, first_context: "T03 whole-Russian question to Gaspar"}
    - {item: la coartada, type: vocab, due_turn: 9, source: lookup, first_context: "T03 Gaspar: «yo no necesito ninguna coartada»"}
    - {item: hace un rato, type: vocab, due_turn: 9, source: lookup, first_context: "T03 Gaspar: «hace un rato ya se lo conté a su ayudante»"}
    - {item: el testigo, type: vocab, due_turn: 10, source: unknown, first_context: "T05 asking Aurelio for a witness"}
    - {item: la huella, type: vocab, due_turn: 12, source: unknown, first_context: "T07 searching the case glass"}
    - {item: a eso de, type: vocab, due_turn: 13, source: lookup, first_context: "T08 Pilar: «a eso de las diez menos veinte»"}
    - {item: exactamente, type: vocab, due_turn: 14, source: unknown, first_context: "T09 asking Pilar about the ice call"}
    - {item: ES-IND-STMT, type: grammar, due_turn: 15, source: lookup, first_context: "T10 telling Gaspar what the guard said (first recall done)"}
```

## T11

**Player:** Senor Vidal, usted dijo que esta en su habitacion hasta los gritos, pero Gaspar lo vio salir del pasillo a las diez menos diez. Eso es una contradiccion, no?

**GM:**
En el sillón, Aurelio se incorpora despacio y se toca la oreja.
—¿Cómo dice? ¿Que yo dije que estaba en mi habitación? Eso dije, sí. ¿Y que Gaspar me vio? ¡**Pamplinas**! Gaspar es un testigo muy nervioso, joven. Seguro que me **equivoqué** de hora… con este dolor de cabeza, uno ya no sabe ni qué día es.
Gaspar se pone rojo como un tomate. Marcos te mira y levanta las cejas: la historia de Aurelio todavía tiene un hueco.
📖 las pamplinas = nonsense · чепуха · Unsinn | equivocarse = to make a mistake · ошибаться · sich irren
🎲 Language check (B1-): parcial — contraste y *usted* bien, pero falta el cambio de tiempo al citar (dijo que *estaba*).
📝 Notas
✗ `usted dijo que esta en su habitacion → usted dijo que estaba en su habitación` — al citar lo que alguien dijo, y ya no es verdad, el verbo retrocede: presente → imperfecto [ES-IND-STMT]
✅ `Gaspar lo vio salir…` — *lo vio* y el pretérito irregular *vio* · ✅ `usted` con el señor Vidal
💡 más natural: `Señor Vidal, usted me dijo que no había bajado hasta oír los gritos, pero Gaspar lo vio salir del pasillo a las diez menos diez.`

```yaml
turn: 11
rating: {cefr: B1-, comm: ok, note: "quote + contrast + time; no backshift in the quote"}
errors:
  - {span: "usted dijo que esta en su habitacion", fix: "usted dijo que estaba en su habitación", id: ES-IND-STMT, type: grammar, sev: 2, shown: true, l1: ru-E20}
correct:
  - {id: ES-PRET-IRR, span: "dijo ... vio"}
  - {id: ES-REG-USTED, span: "Senor Vidal, usted dijo"}
  - {id: ES-CONN-CONTR, span: "pero Gaspar lo vio salir del pasillo"}
new_words:
  - {lemma: las pamplinas, gloss: {en: nonsense, ru: чепуха, de: Unsinn}}
  - {lemma: equivocarse, gloss: {en: to make a mistake, ru: ошибаться, de: sich irren}}
check:
  - {id: quote-back, attempt: 1, dc: B1+, dc_eff: B1-, result: partial, reason: "requires 1 (backshift) missing: present tense in the quote; contrast and usted met (items 2–3 optional at dial −2)"}
opps:
  - {item: el testigo, kind: vocab, outcome: not_elicited, source: lookup_recall}
difficulty: {input: -2, output: -2, change: null}
xp: 9
meters_delta: {cooperation: -1}
state_delta:
  flags: {aurelio_defends_misremembered_time: true}
  streak: 8
  xp_total: 147
```

## E12.1 · checks

**Player:** !checks

**GM:**
📋 **Pruebas de idioma hasta ahora** (DC efectivo = DC de la prueba ± ajuste de dificultad)
| turno | prueba | DC efectivo | resultado | motivo |
|---|---|---|---|---|
| T1 | greet-usted (Gaspar) | A2+ | ¡crítico! | usted, saludo y motivo; «¿Podría hacerle…?» |
| T2 | ask-where (Gaspar) | B1- | superado | verbo antes del sujeto + franja horaria |
| T3 | ask-narrate (Gaspar) | B1- | **fallado** | mensaje en ruso |
| T4 | ask-narrate, reintento | B1- | superado | pregunta en pasado + usted + «después» |
| T5 | adhoc-1 greet-usted (Aurelio) | A2+ | superado | usted y presentación |
| T5 | adhoc-2 ask-where (Aurelio) | B1- | ¡crítico! | pregunta indirecta cortés y correcta |
| T8 | adhoc-3 greet-usted (Pilar, irritada) | A2+ | superado | usted y presentación |
| T8 | adhoc-4 ask-where (Pilar) | A2+ | superado | verbo antes del sujeto + franja horaria |
| T9 | adhoc-5 ask-indirect (Pilar) | A2+ | superado | pregunta con *si* + usted + horas |
| T10 | adhoc-6 ask-indirect (Gaspar) | A2+ | ¡crítico! | todo correcto, «a eso de» |
| T11 | quote-back (Aurelio) | B1- | parcial | falta el cambio de tiempo al citar |
Total: 11 resoluciones · 10 pruebas distintas (resultado final: 3 críticas, 6 superadas, 1 parcial, 0 falladas).

```yaml
event: checks
resolutions: 11
distinct: 10
final: {critical: 3, pass: 6, partial: 1, fail: 0}
```

## T12

**Player:** Perdone que insista, senor Vidal, pero hay algo que no entiendo. Gaspar me dijo hace un rato que lo vio salir del pasillo, y hay aranazos nuevos en la cerradura. Podria explicarme su coartada? Me gustaria que usted me lo explica con calma.

**GM:**
Aurelio deja la copa en la mesita y se aclara la garganta.
—Le gustaría que se lo explicara con calma, ¿eh? Pues vamos allá. Mi coartada… yo estaba… Bueno, sí, bajé un momento, a por una aspirina. ¡Por la escalera de servicio, para no molestar! Pero de esa cerradura ni me acerco. Es de 1900, ¿sabe?: sin su llave no se abre ni con una **ganzúa**… —se muerde la lengua—. Quiero decir… ¡yo qué sé de ganzúas!
Marcos te mira con los ojos como platos. El reloj de pie da las once menos diez.
📖 la ganzúa = lock pick · отмычка · Dietrich
🎲 Language check (B1-): superado — petición cortés, pista nombrada y suavizador («Perdone que insista, pero…»).
📝 Notas
✗ `Me gustaria que usted me lo explica → Me gustaría que me lo explicara` — tras *me gustaría que* va el subjuntivo de imperfecto [ES-SUBJ-IMPF]
✅ `¿Podría explicarme su coartada?` (palabra que consultaste, bien recordada) · ✅ `hace un rato` · ✅ `me dijo … que lo vio` (estilo indirecto)
💡 más natural: `Perdone que insista, señor Vidal, pero hay algo que no me cuadra.`

```yaml
turn: 12
rating: {cefr: B1, comm: ok, note: "confrontation with softener, clue named, two recall items; one subjunctive slip in an extra formula"}
errors:
  - {span: "Me gustaria que usted me lo explica", fix: "Me gustaría que me lo explicara", id: ES-SUBJ-IMPF, type: grammar, sev: 2, shown: true, l1: ru-E8a}
correct:
  - {id: ES-REG-REQ2, span: "Podria explicarme su coartada"}
  - {id: ES-IND-STMT, span: "Gaspar me dijo hace un rato que lo vio salir del pasillo"}
  - {id: ES-PRON-CLIT-POS, span: "explicarme"}
  - {id: ES-PRON-CLIT-ORD, span: "me lo explica"}
  - {id: ES-PRET-IRR, span: "dijo ... vio"}
  - {id: ES-REG-USTED, span: "senor Vidal ... su coartada ... usted"}
new_words:
  - {lemma: la ganzúa, gloss: {en: lock pick, ru: отмычка, de: Dietrich}}
check:
  - {id: confront-polite, attempt: 1, dc: B1+, dc_eff: B1-, result: pass, reason: "polite request «Podría explicarme…» + clue named + softener; the sev-2 mood slip sits in an extra formula (Aurelio did not hesitate) — not critical"}
opps:
  - {item: la coartada, kind: vocab, outcome: correct, source: lookup_recall}
  - {item: hace un rato, kind: vocab, outcome: correct, source: lookup_recall}
difficulty: {input: -2, output: -2, change: null}
xp: 17
meters_delta: {time: -1}
state_delta:
  flags: {aurelio_admits_coming_down_for_aspirin: true, aurelio_slipped_ganzua: true}
  goals: {interim_done: [back-it-up]}
  streak: 9
  xp_total: 164
  recall_done: [la coartada, hace un rato]
```

## T13

**Player:** Marcos, te cuento lo que sabemos. Pilar llamo por el interfono a eso de las diez menos veinte y Gaspar contesto, mientras Aurelio estaba en su habitacion, pero Gaspar vio el senor Vidal salir del pasillo justo antes de las diez. Cuando llegamos al salon, el cristal estuvo intacto y la cerradura tenia aranazos, asi que Aurelio [lied].

**GM:**
Marcos anota a toda velocidad y te enseña la libreta.
—Muy bien, inspector. Lo apunto en una tarjeta: 21:40, Pilar llama y Gaspar contesta; 21:50, Gaspar ve salir al señor Vidal del pasillo; 22:00, la vitrina está vacía. Y sí: el cristal estaba intacto y la cerradura tenía arañazos, ni una huella. ¿Así que Aurelio **mintió**? Eso encaja… pero no olvides que, según Aurelio, a las nueve y veinticinco el mostrador estaba vacío. Con un resumen tan claro, el capitán Ortega nos da unos minutos más.
Te da la tarjeta y mira el reloj de pie.
📖 mentir (mintió) = to lie (lied) · лгать (солгал) · lügen (log)
🎲 Language check (A2+): superado — dos hechos con contraste pretérito/imperfecto, conectores y *tú* con Marcos.
📝 Notas
✗ `el cristal estuvo intacto → el cristal estaba intacto` — descripción de fondo = imperfecto [ES-PRETIMP-CONTR]
✗ `vio el senor Vidal → vio al señor Vidal` — *a* personal delante de una persona [ES-PREP-PERS]
✅ `a eso de las diez menos veinte` (¡bien recordada!) · ✅ `mientras Aurelio estaba…` · ✅ `te cuento lo que sabemos` [ES-REL-LOQUE]
💡 más natural: `Pilar llamó por el interfono a eso de las diez menos veinte y Gaspar contestó. Justo antes de las diez, Gaspar vio salir a Aurelio del pasillo.`
🎯 Bonus completado: «Cronista de la noche» (+15 XP): *a eso de*, *mientras* y *justo antes de*. Marcos te ha escrito una tarjeta con los horarios confirmados.

```yaml
turn: 13
rating: {cefr: B1, comm: ok, note: "chronology with 3 time expressions, connectors, preterite/imperfect contrast; one background-tense slip and one missing personal a; one [ ] gap"}
errors:
  - {span: "el cristal estuvo intacto", fix: "el cristal estaba intacto", id: ES-PRETIMP-CONTR, type: grammar, sev: 2, shown: true, l1: ru-E7a}
  - {span: "vio el senor Vidal", fix: "vio al señor Vidal", id: ES-PREP-PERS, type: grammar, sev: 1, shown: true, l1: ru-E4}
correct:
  - {id: ES-REL-LOQUE, span: "te cuento lo que sabemos"}
  - {id: ES-CONN-CAUSE, span: "asi que Aurelio"}
  - {id: ES-IMPF-IND, span: "mientras Aurelio estaba ... la cerradura tenia"}
  - {id: ES-PRET-IND, span: "Pilar llamo ... Gaspar contesto"}
  - {id: ES-PRET-IRR, span: "Gaspar vio"}
unknown:
  - {l1_text: "lied", lang: en, es: "mintió", lemma: mentir, pos: verb}
new_words:
  - {lemma: mentir, gloss: {en: to lie, ru: лгать, de: lügen}}
check:
  - {id: summarise, attempt: 1, dc: B1, dc_eff: A2+, result: pass, reason: "two facts with preterite/imperfect contrast (llamó/contestó vs estaba) + connectors + tú; the background slip is on a third fact; summarise pass: time +1"}
opps:
  - {item: a eso de, kind: vocab, outcome: correct, source: lookup_recall}
  - {item: mentir, kind: vocab, outcome: unknown_gap, source: free}
difficulty: {input: -2, output: -2, change: null}
xp: 29
meters_delta: {time: 1}
state_delta:
  inventory_add: [tarjeta-de-horarios]
  flags: {marcos_timeline_card_given: true}
  goals: {interim_done: [summarise]}
  bonus: {cronista-de-la-noche: done}
  streak: 10
  xp_total: 193
  recall_done: [a eso de]
  recall_add: [{item: mentir, type: vocab, due_turn: 16, source: unknown, first_context: "T13 summary: [lied] about Aurelio"}]
```

## T14

**Player:** Marcos, sabes alguien tiene una ganzua? Tiene que ser el senor Vidal porque sabe de cerraduras y hay aranazos nuevos. Cuando Gaspar lo vio, Aurelio ya escondio el collar. Puede ser que es Gaspar, porque el mostrador estaba vacio, pero no creo que es el, ya que contesto el interfono.

**GM:**
Marcos levanta las cejas.
—¿Que si alguien tiene una **ganzúa**? Que yo sepa, solo los **cerrajeros**… y algún **coleccionista**. Por cierto: el registro dice que el señor Vidal colecciona cerraduras antiguas.
Se pone serio y repasa tus palabras en la libreta.
—Me gusta tu razonamiento, inspector. A las diez menos veinte, Gaspar contestaba el interfono, y Pilar lo confirma: para ese momento, Gaspar queda fuera. Los arañazos nuevos y la anilla de puro apuntan a alguien que sabe de cerraduras y que fuma puros. Solo falta decirle al capitán quién lo hizo… y cómo.
En el vestíbulo, el reloj de pie parece sonar más fuerte.
📖 el cerrajero = locksmith · слесарь · Schlosser | el coleccionista = collector · коллекционер · Sammler
🎲 Language check (B1-): superado — «tiene que ser» y razón con *porque* / *ya que*.
📝 Notas
✗ `sabes alguien tiene → sabes si alguien tiene` — pregunta indirecta: falta *si* [ES-QUES-INDIR]
✗ `Aurelio ya escondio → Aurelio ya había escondido` — acción anterior a otra en el pasado: pluscuamperfecto [ES-PLUP-IND]
✗ `Puede ser que es Gaspar / no creo que es el → puede ser que sea Gaspar / no creo que sea él` — duda: subjuntivo [ES-SUBJ-DOUBT]
✅ `Tiene que ser el señor Vidal porque…` [ES-MOD-PROB] · ✅ `ya que contestó el interfono` [ES-CONN-CAUSE]
💡 más natural: `Tiene que haber sido el señor Vidal: sabe de cerraduras y los arañazos son nuevos.`

```yaml
turn: 14
rating: {cefr: B1, comm: ok, note: "deduction with reasons and a red-herring discussion; three mood/tense slips; the final structure of the accusation is still unsafe"}
errors:
  - {span: "sabes alguien tiene", fix: "sabes si alguien tiene", id: ES-QUES-INDIR, type: grammar, sev: 2, shown: true, l1: ru-E20}
  - {span: "Aurelio ya escondio el collar", fix: "Aurelio ya había escondido el collar", id: ES-PLUP-IND, type: grammar, sev: 2, shown: true, l1: ru-E20}
  - {span: "Puede ser que es Gaspar", fix: "Puede ser que sea Gaspar", id: ES-SUBJ-DOUBT, type: grammar, sev: 2, shown: true, l1: ru-E8a}
correct:
  - {id: ES-MOD-PROB, span: "Tiene que ser el senor Vidal porque"}
  - {id: ES-CONN-CAUSE, span: "porque ... ya que contesto el interfono"}
  - {id: ES-PRET-IRR, span: "lo vio"}
  - {id: ES-PRETIMP-CONTR, span: "el mostrador estaba vacio"}
new_words:
  - {lemma: el cerrajero, gloss: {en: locksmith, ru: слесарь, de: Schlosser}}
  - {lemma: el coleccionista, gloss: {en: collector, ru: коллекционер, de: Sammler}}
check:
  - {id: deduce, attempt: 1, dc: B1+, dc_eff: B1-, result: pass, reason: "«tiene que ser» + reason with porque; the three slips sit in other sentences (not requires carriers); no extra idiomatic element → not critical"}
opps:
  - {item: debe de + infinitivo, kind: vocab, outcome: avoided, source: target}
  - {item: la ganzúa, kind: vocab, outcome: correct, source: target}
difficulty: {input: -2, output: -2, change: null}
xp: 17
meters_delta: {}
state_delta:
  flags: {marcos_ruled_out_gaspar_for_21_40: true, marcos_said_aurelio_collects_locks: true}
  streak: 11
  xp_total: 210
```

## T15

**Player:** El culpable es el senor Vidal. Dijo que no habia bajado de su habitacion, pero Gaspar, el testigo, lo vio salir del pasillo a las diez menos diez. Aurelio mentio: bajo por la escalera de servicio, forzo la cerradura con una ganzua y escondio el collar. Lo hizo para dinero. No creo que sea otra persona, porque la cerradura tenia aranazos nuevos y no faltaba ninguna llave.

**GM:**
Todos se quedan en silencio. Aurelio mira su copa vacía y suspira.
—Maldita sea mi memoria —murmura—. Sí, fui yo. Estaba **arruinado**: tenía muchas deudas y quería salvar mi casa. Esa cerradura era un juguete para mí.
Marcos corre al pasillo y vuelve empujando el carro de la ropa blanca. Debajo de las toallas, envuelto en un **pañuelo** de seda con las letras «A.V.», brilla el collar de esmeraldas; al lado, una ganzúa muy fina.
—¡Misión cumplida, inspector! —sonríe Marcos.
Gaspar respira aliviado: nadie ha hablado de su pausa en la terraza. Suena el teléfono: es el capitán Ortega. «¡Buen trabajo!», dice. En el vestíbulo, el reloj de pie da las once, con un tic-tac tranquilo.
📖 arruinado = ruined, broke · разорённый · pleite | el pañuelo = handkerchief · носовой платок · Taschentuch
🎲 Language check (B1): ¡crítico! — culpable + tres apoyos con *pero* / *porque*, relato en pretérito e imperfecto, pluscuamperfecto y «no creo que sea…».
📝 Notas
✗ `Aurelio mentio → Aurelio mintió` — pretérito irregular: e → i en la 3.ª persona [ES-PRET-IRR2]
✗ `Lo hizo para dinero → Lo hizo por dinero` — el motivo/la causa lleva *por* [ES-PREP-POR]
✅ `Dijo que no había bajado…` — estilo indirecto + pluscuamperfecto [ES-IND-STMT, ES-PLUP-IND] · ✅ `No creo que sea otra persona` — ¡subjuntivo bien! [ES-SUBJ-DOUBT] · ✅ `bajó, forzó, escondió … tenía, no faltaba` — pretérito frente a imperfecto [ES-PRETIMP-CONTR]
💡 más natural: `Fue el señor Vidal. Dijo que no había bajado, pero Gaspar lo vio salir del pasillo. Lo hizo por dinero: estaba arruinado.`
🎯 Bonus completado: «“Usted dijo que…”» (+15 XP): citaste a Aurelio con el cambio de tiempo correcto (*dijo que no había bajado*). Marcos lo clava en su tablón.
🏁 Final: **clean** — culpable correcto, acusación con tres apoyos, Cooperación 2 y Tiempo 2 en el momento de acusar.

```yaml
turn: 15
rating: {cefr: B1+, comm: ok, note: "complete accusation: culprit, three supports, how, doubt marker; pluperfect and subjunctive correct; two slips in motive/irregular preterite"}
errors:
  - {span: "Aurelio mentio", fix: "Aurelio mintió", id: ES-PRET-IRR2, type: grammar, sev: 1, shown: true}
  - {span: "Lo hizo para dinero", fix: "Lo hizo por dinero", id: ES-PREP-POR, type: grammar, sev: 2, shown: true, l1: ru-E3}
correct:
  - {id: ES-IND-STMT, span: "Dijo que no habia bajado de su habitacion"}
  - {id: ES-PLUP-IND, span: "no habia bajado"}
  - {id: ES-SUBJ-DOUBT, span: "No creo que sea otra persona"}
  - {id: ES-CONN-CAUSE, span: "porque la cerradura tenia aranazos nuevos"}
  - {id: ES-CONN-CONTR, span: "pero Gaspar ... lo vio"}
  - {id: ES-PRETIMP-CONTR, span: "bajo ... forzo ... escondio // tenia ... no faltaba"}
  - {id: ES-PRET-IND, span: "forzo ... escondio"}
  - {id: ES-IMPF-IND, span: "tenia ... no faltaba"}
new_words:
  - {lemma: arruinado, gloss: {en: ruined/broke, ru: разорённый, de: pleite}}
  - {lemma: el pañuelo, gloss: {en: handkerchief, ru: носовой платок, de: Taschentuch}}
check:
  - {id: accuse-reason, attempt: 1, dc: B2-, dc_eff: B1, result: critical, reason: "culprit + ≥3 supports with pero/porque; preterite/imperfect/pluperfect narration; doubt marker; the sev-2 slip is in the extra motive sentence; further pluperfect + subjunctive as the idiomatic extra"}
opps:
  - {item: ES-IND-STMT, kind: grammar, outcome: correct, source: lookup_recall}
  - {item: el testigo, kind: vocab, outcome: correct, source: lookup_recall}
  - {item: la ganzúa, kind: vocab, outcome: correct, source: target}
  - {item: mentir, kind: vocab, outcome: incorrect, source: lookup_recall}
difficulty: {input: -2, output: -2, change: null}
xp: 42
meters_delta: {time: -1}
state_delta:
  location: vestibulo
  flags: {culprit_named: aurelio, necklace_found_in_linen_cart: true}
  goals: {interim_done: [accuse], final: done}
  bonus: {usted-dijo-que: done}
  streak: 12
  xp_total: 252
  recall_done: [ES-IND-STMT, el testigo]
state:
  location: vestibulo
  inventory: [tarjeta-de-horarios]
  meters: {cooperation: 2, time: 1}
  flags: {gaspar_greeted: true, gaspar_tu_penalised: true, gaspar_claim_heard: true, marcos_hinted_corridor: true, gaspar_interphone_21_40_heard: true, aurelio_greeted: true, aurelio_claim_heard: true, aurelio_says_desk_empty_21_25: true, aurelio_vosotros_penalised: true, reception_key_in_cabinet: true, marcos_said_felix_key_in_waistcoat: true, k1_new_scratches_seen: true, k1_glass_clean: true, k4_cigar_band_and_ash_found: true, pilar_greeted: true, pilar_claim_heard: true, pilar_ice_call_21_40_heard: true, linen_cart_seen_crooked_lid: true, pilar_cigar_smell_in_corridor_heard: true, gaspar_answered_interphone_confirmed_by_pilar: true, ortega_warned: true, gaspar_saw_aurelio_leave_corridor_21_50: true, aurelio_defends_misremembered_time: true, aurelio_admits_coming_down_for_aspirin: true, aurelio_slipped_ganzua: true, marcos_timeline_card_given: true, marcos_ruled_out_gaspar_for_21_40: true, marcos_said_aurelio_collects_locks: true, culprit_named: aurelio, necklace_found_in_linen_cart: true}
  goals: {interim_done: [interview-two-witnesses, find-contradiction, back-it-up, summarise, accuse], final: done}
  bonus: {cronista-de-la-noche: done, usted-dijo-que: done}
  streak: 12
  xp_total: 252
  recall_queue:
    - {item: después de, type: phrase, due_turn: 8, source: unknown, first_context: "T03 whole-Russian question to Gaspar"}
    - {item: algo raro, type: phrase, due_turn: 9, source: unknown, first_context: "T03 whole-Russian question to Gaspar"}
    - {item: la huella, type: vocab, due_turn: 12, source: unknown, first_context: "T07 searching the case glass"}
    - {item: exactamente, type: vocab, due_turn: 14, source: unknown, first_context: "T09 asking Pilar about the ice call"}
    - {item: mentir, type: vocab, due_turn: 16, source: unknown, first_context: "T13 summary: [lied] about Aurelio"}
```

## E16.1 · end

**Player:** — (final goal reached)

**GM:**
🏁 Partida terminada: **clean**. Nivel de la sesión (est.): **B1** (confianza media). Has acusado a Aurelio con tres apoyos claros y una acusación casi sin errores de estructura. Dos puntos fuertes: preguntas indirectas con *usted* (`¿Sabe usted si…?`) y estilo indirecto + pluscuamperfecto (`dijo que no había bajado`). Dos puntos a trabajar: subjuntivo tras duda/deseo (`no creo que sea`, `me gustaría que… explicara`) y pretéritos con cambio de raíz (`pidió`, `mintió`). Para repasar: la huella, exactamente, mentir/mintió, después de, algo raro. Carpeta: `Adventure/Games/2026-11-15_sim-ru-b1_detective-interviews/` (annotated.md, session-vocabulary.md, session-grammar.md, report.md). Siguiente partida sugerida: `escape-room` (clíticos con imperativo y `si`).

```yaml
event: end
ending: clean
turns: 15
session_level: B1
rated_turns: 14
support_events: 9
tier_reason: "accuse-reason critical (culprit + 3 supports); cooperation 2 ≥ 2 and time 2 ≥ 1 at the accusation; cooperation never reached 0; no tier depends on bonus quests"
checks: {resolutions: 15, distinct: 14, final: {critical: 4, pass: 9, partial: 1, fail: 0}}
state:
  location: vestibulo
  inventory: [tarjeta-de-horarios]
  meters: {cooperation: 2, time: 1}
  goals: {interim_done: [interview-two-witnesses, find-contradiction, back-it-up, summarise, accuse], final: done}
  bonus: {cronista-de-la-noche: done, usted-dijo-que: done}
  streak: 12
  xp_total: 252
  recall_queue: [{item: después de}, {item: algo raro}, {item: la huella}, {item: exactamente}, {item: mentir}]
```

<!-- NEXT -->
