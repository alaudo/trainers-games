# Game log — Escape room: el estudio del relojero

player: sim-ru-b1 · language: es · setting: escape-room · started: 2026-11-15 · model: unknown

## T00 · opening

**Intro:**
**Escape room: el estudio del relojero** · Nivel B1 · el GM guía (`gm`) · ~15 turnos
1. Te despiertas en el estudio cerrado de un relojero excéntrico. Una voz en el intercomunicador, Don Aurelio, dirige su «juego».
2. **Objetivo:** salir por la puerta roja marcando un código de 4 números. El tiempo se mide en campanadas: empiezas con **5**; los errores y el tiempo perdido pueden costar una campanada y, si se acaban, el juego se pone más difícil (nunca termina por eso).
3. **Hay alguien más:** Lucía está encerrada en la habitación de al lado. Tú no ves su habitación y ella no ve la tuya: habla con ella.
4. **Pistas:** tienes **2 pistas**; se las pides a Don Aurelio (¡con educación!). Cada pista cuesta 1.
5. 🎯 **Misiones extra:** «Con educación» (pide algo a Don Aurelio con dos fórmulas educadas distintas) y «Pásamelo» (pide tres cosas a Lucía con imperativo + pronombre).
6. Escribe en español. `?palabra` = no entiendo · `[palabra]` = no sé decirlo (en cualquier idioma) · `!hint`, `!status`, `!pause`, `!set`… = comandos.

**GM:**
Te despiertas en un **sillón** de cuero, en un estudio oscuro. Hay un escritorio con una lámpara de latón, una estantería, un cuadro de noche y un **baúl** pesado. Un reloj de pie muy alto: su **péndulo** se mueve con un ruido fuerte. Al fondo, una puerta roja con teclado. De pronto, el intercomunicador hace «¡crac!» y una voz teatral dice:
—Buenas noches, estimado **huésped**. Soy Don Aurelio, el dueño de este estudio. Usted está encerrado. La puerta solo se abre con un código de cuatro números. Ese reloj es mi corazón: tiene cinco **campanadas**. Con la última, se acaba el juego. No está solo: en la habitación de al lado hay una persona más. Ella no ve este estudio, y usted no ve la habitación de ella. Hable con ella, mire todo, piense. Y si necesita una pista, pídamela con educación. Empecemos. Dígame: ¿qué ve a su alrededor?
📖 el sillón = armchair · кресло · Sessel | el baúl = trunk · сундук · Truhe | el péndulo = pendulum · маятник · Pendel | la campanada = chime · удар часов · Glockenschlag | el huésped = guest · гость · Gast

```yaml
turn: 0
state:
  location: desk
  inventory: []
  meters: {time: 5, hints: 2}
  flags: {hatch_open: false, lucia_contact: false, lucia_knows_order: false, drawer_open: false, watch_opened: false, player_half_known: false, lucia_half_known_to_player: false}
  goals: {interim_done: [], final: pending}
  bonus: {con-educacion: "0/2", pasamelo: "0/3"}
  streak: 0
  xp_total: 0
  recall_queue: []
dials: {input: 0, output: 0}
```

## T01

**Player:** Buenas noches Don Aurelio. Veo un estudio muy antiguo y oscuro. Hay un escritorio grande con una lampara de metal encima. La reloj esta en la esquina y es muy alto, y la puerta roja esta cerrada. No tengo mi celular.

**GM:**
—¡Excelente, estimado huésped! Se nota que usted sabe mirar. Y no busque su celular: en esta casa los celulares no **funcionan**.
La lámpara de latón **parpadea** y su luz cae sobre la pared del este, junto al reloj de pie. Sobre el escritorio ves una **tarjeta** con letras elegantes y un **reloj de bolsillo** cerrado. La tarjeta dice: «Las formas cuentan; los colores mienten. Dos habitaciones, una puerta, cinco campanadas.» De repente, alguien **golpea** la pared: toc, toc, toc…
—¿Oye ese ruido? —pregunta Don Aurelio—. Dígame: ¿de dónde viene?
📖 funcionar = to work (device) · работать (о технике) · funktionieren | la tarjeta = card · карточка · Karte | el reloj de bolsillo = pocket watch · карманные часы · Taschenuhr | parpadear = to flicker · мерцать · flackern | golpear = to knock · стучать · klopfen
🎲 Language check (A2+): superado — cuatro objetos con hay/está/es y adjetivos bien colocados después del sustantivo.
📝 Notas
- `La reloj` → `El reloj` · género [ES-GEN-NOUN]. *Reloj* es masculino, pero su final (-j) no te lo dice: hay que aprender el sustantivo con su artículo. Otro ejemplo: «el reloj roto, un reloj antiguo». Aprende «el reloj», no solo «reloj».
- ✅ `Hay un escritorio…` + `está en la esquina`: usas bien *hay* para algo nuevo (un/una…) y *estar* para la ubicación de algo conocido [ES-HAY-EST, ES-ESTAR-LOC].
- 💡 más natural: «Hay un reloj de pie muy alto en la esquina.»

```yaml
turn: 1
rating: {cefr: A2+, comm: ok, note: "simple descriptions with hay/está/es and post-nominal adjectives; one gender slip on reloj"}
errors:
  - {span: "La reloj", fix: "El reloj", id: ES-GEN-NOUN, type: grammar, sev: 2, shown: true}
correct:
  - {id: ES-HAY-EST, span: "Hay un escritorio grande"}
  - {id: ES-ESTAR-LOC, span: "esta en la esquina"}
  - {id: ES-ADJ-POS, span: "puerta roja"}
  - {id: ES-ESTAR-RESULT, span: "esta cerrada"}
new_words:
  - {lemma: funcionar, gloss: {en: "to work (device)", ru: "работать (о технике)", de: funktionieren}}
  - {lemma: la tarjeta, gloss: {en: card, ru: карточка, de: Karte}}
  - {lemma: el reloj de bolsillo, gloss: {en: pocket watch, ru: карманные часы, de: Taschenuhr}}
  - {lemma: parpadear, gloss: {en: to flicker, ru: мерцать, de: flackern}}
  - {lemma: golpear, gloss: {en: to knock, ru: стучать, de: klopfen}}
check:
  {id: describe-room, attempt: 1, dc: A2+, dc_eff: A2+, result: pass, reason: "4 objects with hay/está/es, adjectives after the noun; the sev-2 gender slip does not touch a requires item"}
difficulty: {input: 0, output: 0, change: null}
xp: 14                             # pass 10 + ESTAR-LOC target 3 + comm ok 1
state_delta:
  flags: {card_read: true, watch_seen: true, knocking_heard: true}
  streak: 1
  xp_total: 14
```

## T02

**Player:** El ruido viene de la pared del este. Voy en la pared y toco dos veces con la mano. Hola, hay alguien? No oigo bien.

**GM:**
Vas a la pared del este, junto al reloj de pie, y tocas dos veces. Alguien contesta con tres golpes más fuertes. Muy abajo, casi en el piso, hay una **compuerta** pequeña de madera con una **rueda** de latón. Detrás, una voz apagada:
—¿Hola…? ¿Hay… alguien? ¡Gira… la rueda… a la derecha… y **tira de** la compuerta!
Don Aurelio ríe por el intercomunicador:
—Le presento a la otra huésped. ¿Qué piensa hacer?
📖 la compuerta = hatch · люк · Luke | la rueda = wheel · колесо · Rad | girar = to turn · поворачивать · drehen
📝 Notas
- `Voy en la pared` → `Voy a la pared` · preposición [ES-PREP-A]. Con verbos de movimiento (ir, venir, llegar) la dirección se marca con **a**; **en** dice dónde estás. Pregunta de control: ¿adónde? → *a*; ¿dónde? → *en*. Otro ejemplo: «Voy a la puerta» (movimiento) / «Estoy en la puerta» (lugar).
- ✅ `con la mano`: femenino aunque termine en -o [ES-GEN-EXC]. ✅ `hay alguien` [ES-HAY-EST].

```yaml
turn: 2
rating: {cefr: A2+, comm: ok, note: "short action plus greeting; one a/en slip"}
errors:
  - {span: "Voy en la pared", fix: "Voy a la pared", id: ES-PREP-A, type: grammar, sev: 1, shown: true, l1: ru-S6a}
correct:
  - {id: ES-GEN-EXC, span: "con la mano"}
  - {id: ES-HAY-EST, span: "hay alguien"}
  - {id: ES-PRES-IRR, span: "viene, oigo"}
new_words:
  - {lemma: la compuerta, gloss: {en: hatch, ru: люк, de: Luke}}
  - {lemma: la rueda, gloss: {en: wheel, ru: колесо, de: Rad}}
  - {lemma: girar, gloss: {en: to turn, ru: поворачивать, de: drehen}}
  - {lemma: tirar de, gloss: {en: to pull, ru: тянуть, de: ziehen}, glossed: false}   # bold in narration, deliberately not in the 📖 line
difficulty: {input: 0, output: 0, change: null}
xp: 1
state_delta:
  location: hatch
  flags: {east_wall_visited: true, hatch_seen: true, lucia_voice_heard: true}
  streak: 2
  xp_total: 15
```

## E03.1 · lookup

**Player:** ?(tirar de)

**GM:**
📚 **tirar de** = to pull · тянуть, тащить (за что-то) · ziehen (an etwas)
- Verbo + preposición fija: *tirar **de** la compuerta / la cuerda / la puerta*. Sin *de* cambia el sentido: *tirar la basura* = to throw away [ES-PREP-VERB]. Lo contrario es *empujar* (to push).
- «Tira de la cuerda, no la empujes.» = Pull the rope, don't push it. · «Tienes que tirar de la puerta para abrirla.» = You have to pull the door to open it.
- 🌎 En México y los Andes también se dice *jalar*; en Centroamérica, *halar*.

```yaml
event: lookup
kind: phrase
expr: tirar de
gloss: {en: to pull, ru: "тянуть, тащить (за что-то)", de: "ziehen (an etwas)"}
id: null              # related pattern: ES-PREP-VERB (verb + preposition)
```

## T03

**Player:** ?(tirar de)
Giro la rueda a la derecha y tiro de la compuerta. Hola Lucia, soy yo! Quiero que me dices que hay en tu habitacion. Que ves en la pared? Hay algo raro?

**GM:**
La rueda gira con un «clic» y la compuerta se abre con un chirrido. Al otro lado solo ves una repisa de madera, vacía, y oyes una voz clara.
—¡Qué alivio, me oyes! Soy Lucía. ¿Quieres que te diga qué hay aquí? ¡Claro! Es una habitación pequeña que huele a papel viejo. Hay una mesa con una **cesta** de papeles, un **panel** en la pared con cuatro símbolos de colores y tres **botones** enormes con dibujos: una luna, un barco y un gato. ¡Y mucho miedo!
—Quedan cinco campanadas —interrumpe Don Aurelio—. El tiempo, estimado huésped, no espera a nadie.
—Don Aurelio me da escalofríos… —susurra Lucía—. ¿Y tú? ¿Ves una luna, un barco o un gato en tu estudio?
📖 la cesta = basket · корзина · Korb | el botón = button · кнопка · Knopf | el panel = panel · панель · Schalttafel
🎲 Language check (B1-): superado — pregunta completa con «qué» y orden correcto, y tuteo con Lucía.
📝 Notas
- `Quiero que me dices` → `Quiero que me digas` · subjuntivo [ES-SUBJ-PRES]. Cuando quieres que *otra persona* haga algo (dos sujetos: yo quiero / tú dices), el segundo verbo va en subjuntivo: *que me digas* (como «хочу, чтобы ты сказала…»). Con un solo sujeto se usa el infinitivo: «Quiero saber». Otro ejemplo: «Quiero que vengas».
- ✅ `tiro de la compuerta` (vocabulario del juego) · ✅ `¿Qué ves en la pared?` [ES-QUES-BASIC].
- 💡 más natural: «Cuéntame qué hay en tu habitación.»

```yaml
turn: 3
rating: {cefr: B1-, comm: ok, note: "connected sentences, wish + que attempt (indicative), clear question; lookup + action in one message"}
errors:
  - {span: "Quiero que me dices", fix: "Quiero que me digas", id: ES-SUBJ-PRES, type: grammar, sev: 2, shown: true, l1: ru-E8a}
correct:
  - {id: ES-QUES-BASIC, span: "Que ves en la pared?"}
  - {id: ES-HAY-EST, span: "que hay en tu habitacion"}
new_words:
  - {lemma: la cesta, gloss: {en: basket, ru: корзина, de: Korb}}
  - {lemma: el botón, gloss: {en: button, ru: кнопка, de: Knopf}}
  - {lemma: el panel, gloss: {en: panel, ru: панель, de: Schalttafel}}
check:
  {id: ask-lucia, attempt: 1, dc: B1-, dc_eff: B1-, result: pass, reason: "complete question with interrogative and correct order; tú forms; the SUBJ slip is in another sentence"}
opps:
  - {item: tirar de, kind: vocab, outcome: correct, source: target, note: "same-message copy after the ?lookup; not recall"}
difficulty: {input: 0, output: 0, change: null}
xp: 14                             # pass 10 + target vocab (tirar de) 3 + comm ok 1
state_delta:
  flags: {hatch_open: true, lucia_contact: true, lucia_described_room: true}
  goals: {interim_done: [P1-hatch-open]}
  streak: 3
  xp_total: 29
  recall_add: [{item: tirar de, due_turn: 9, source: lookup}]
```

## T04

**Player:** Si, hay un cuadro de noche en la pared. Espera Lucia, voy a mirar lo con cuidado.

**GM:**
Te acercas al cuadro y lo miras con cuidado. Es una escena de noche: arriba, una luna amarilla; en el centro, un barco rojo sobre un mar oscuro; abajo, un gato negro sentado en unas **rocas**. Debajo del **marco** hay una **placa** de latón: «El cielo antes que el mar».
—¿Hola? ¿Sigues ahí? —pregunta Lucía por la compuerta—. ¡No me dejes sola! **El problema** es que estoy muy nerviosa… Pero si tu cuadro tiene una luna, un barco y un gato, **debe de** ser una pista, ¿no?
—Muy interesante —dice Don Aurelio—. Cuéntele a Lucía cómo es el cuadro. ¡Con detalles, por favor!
📖 la placa = plaque · табличка · Schild | el marco = frame · рама · Rahmen | la roca = rock · скала · Fels
📝 Notas
- `voy a mirar lo` → `voy a mirarlo` · pronombre [ES-PRON-CLIT-POS]. Con un infinitivo, el pronombre va **pegado al final** (*mirarlo*) o **delante** del verbo conjugado (*lo voy a mirar*); nunca separado. Otro ejemplo: «Quiero comprarlo» / «Lo quiero comprar».
- ✅ `Espera, Lucía`: imperativo de tú correcto [ES-IMP-TU]. ✅ `el cuadro`, `hay un cuadro` [ES-HAY-EST].
- 💡 más natural: «Sí, aquí hay un cuadro de noche. Voy a mirarlo de cerca.»

```yaml
turn: 4
rating: {cefr: A2+, comm: ok, note: "short reply, correct tú imperative, clitic split from the infinitive"}
errors:
  - {span: "voy a mirar lo", fix: "voy a mirarlo", id: ES-PRON-CLIT-POS, type: grammar, sev: 2, shown: true, l1: ru-E13a}
correct:
  - {id: ES-IMP-TU, span: "Espera"}
  - {id: ES-HAY-EST, span: "hay un cuadro"}
  - {id: ES-PER-IR-A, span: "voy a mirar"}
new_words:
  - {lemma: la placa, gloss: {en: plaque, ru: табличка, de: Schild}}
  - {lemma: el marco, gloss: {en: frame, ru: рама, de: Rahmen}}
  - {lemma: la roca, gloss: {en: rock, ru: скала, de: Fels}}
opps:
  - {item: el cuadro, kind: vocab, outcome: correct, source: target}
difficulty: {input: 0, output: 0, change: null}
xp: 4                              # target vocab (el cuadro) 3 + comm ok 1
state_delta:
  location: painting
  flags: {painting_seen: true, plaque_read: true}
  streak: 4
  xp_total: 33
```

## E05.1 · settings_change

**Player:** !set scaffold=choices

**GM:**
⚙️ Hecho: `scaffold = choices` (solo para esta partida; usa `!set --profile scaffold=choices` si quieres guardarlo en tu perfil). Desde el próximo turno (T05) te sugeriré 2–3 respuestas completas al final de cada narración; puedes usarlas, cambiarlas o ignorarlas.

```yaml
event: settings_change
changes: {scaffold: choices}
profile: false
from_turn: 5            # takes effect with the reply to T05 (the first reply that carries suggestions)
```

## E05.2 · lookup

**Player:** ?(por que "debe de" y no "debe"?)

**GM:**
📚 **deber de + infinitivo** frente a **deber + infinitivo** [ES-MOD-PROB]
- **deber** + infinitivo = obligación: «Debes descansar.» = You must rest.
- **deber de** + infinitivo = suposición, probabilidad: «Debe de estar cansada.» = She must be tired (I guess). En el juego: «Si tu cuadro tiene una luna, un barco y un gato, **debe de** ser una pista» = it must be a clue (probably).
- En la conversación diaria también se oye «debe ser» con el sentido de suposición, pero con *de* la idea es más clara. Otras formas de suponer: «Tiene que ser una pista.» / «Seguramente es una pista.»

```yaml
event: lookup
kind: grammar
expr: "debe de vs debe"
gloss: null
id: ES-MOD-PROB
opp: looked_up        # receptive gap on ES-MOD-PROB (first exposure: T04, Lucía)
```

## T05

**Player:** ?(por que "debe de" y no "debe"?)
En el cuadro hay la luna amarilla arriba, el barco rojo esta en el centro y el gato negro es abajo. La luna esta encima del barco. Tambien dice la placa: el cielo antes que el mar.

**GM:**
Lucía tarda un momento en contestar. Luego su voz suena por la compuerta:
—Espera… ¿la luna arriba de todo, el barco en el centro y el gato **está** abajo, en las rocas? Entonces el orden es de arriba abajo: luna, barco, gato. ¡Ya lo entiendo, creo!
¡Dong! El reloj de pie da una campanada profunda y el péndulo se detiene un segundo.
—Los detalles importan, estimado huésped —dice Don Aurelio—. **En realidad**, casi todo en este juego es cuestión de detalles. Quedan cuatro campanadas.
—Yo todavía no me **atrevo** a presionar nada —susurra Lucía—. ¿Hay algo en tu escritorio que sirva para los números?
➡️ Sugerencias para responder:
1. «Lucía, ya tengo el orden. Voy a mirar con calma el reloj de bolsillo del escritorio.»
2. «Sí, hay un reloj de bolsillo en mi escritorio. ¿Lo abro?»
3. «Don Aurelio, quisiera pedirle una pista sobre el reloj, por favor.»
📖 en realidad = actually, in fact · на самом деле · eigentlich | atreverse (a) = to dare · осмелиться · sich trauen
🎲 Language check (B1-): parcial — posiciones bien expresadas (arriba, en el centro, encima del, abajo), pero `hay la luna` y `es abajo` fallan con hay/estar; Lucía pide confirmar. Campanadas −1.
📝 Notas
- `hay la luna` → `la luna está arriba` / `hay una luna arriba` · hay vs estar [ES-HAY-EST]. *Hay* presenta algo nuevo o indefinido (un, una, unos, sin artículo); *estar* sitúa algo conocido (el, la, este, mi). Ejemplos: «Hay una luna en el cuadro» / «La luna está arriba».
- `el gato negro es abajo` → `el gato negro está abajo` · ubicación [ES-ESTAR-LOC]. Para decir **dónde** está algo se usa siempre *estar* (*ser* solo para eventos: «La fiesta es en mi casa»). Otro ejemplo: «El baúl está cerca de la puerta».
- ✅ `el barco rojo está en el centro`, colores después del sustantivo [ES-ADJ-POS].
- 💡 más natural: «En el cuadro hay una luna amarilla arriba, un barco rojo en el centro y un gato negro abajo.»

```yaml
turn: 5
rating: {cefr: B1-, comm: ok, note: "three-part description with post-nominal colours and position words; hay/estar/ser mix-ups on two of four location statements"}
errors:
  - {span: "hay la luna amarilla arriba", fix: "la luna amarilla esta arriba / hay una luna amarilla arriba", id: ES-HAY-EST, type: grammar, sev: 2, shown: true, l1: ru-E21}
  - {span: "el gato negro es abajo", fix: "el gato negro esta abajo", id: ES-ESTAR-LOC, type: grammar, sev: 2, shown: true, l1: ru-E2b}
correct:
  - {id: ES-ADJ-POS, span: "luna amarilla, barco rojo, gato negro"}
new_words:
  - {lemma: en realidad, gloss: {en: "actually, in fact", ru: "на самом деле", de: eigentlich}}
  - {lemma: atreverse (a), gloss: {en: to dare, ru: осмелиться, de: "sich trauen"}}
check:
  {id: describe-painting, attempt: 1, dc: B1-, dc_eff: B1-, result: partial, reason: "req1 met (arriba, en el centro, encima del, abajo); req2 not met: 2 of 4 location statements wrong (hay la luna, es abajo)"}
opps:
  - {item: el cuadro, kind: vocab, outcome: correct, source: target}
difficulty: {input: 0, output: 0, change: null}
xp: 9                              # partial 5 + target vocab (el cuadro) 3 + comm ok 1
meters_delta: {time: -1}
state_delta:
  flags: {lucia_knows_order: true}
  streak: 5
  xp_total: 42
  recall_add: [{item: debe de, due_turn: 11, source: lookup}]
state:
  location: painting
  inventory: []
  meters: {time: 4, hints: 2}
  flags: {hatch_open: true, lucia_contact: true, lucia_described_room: true, painting_seen: true, plaque_read: true, card_read: true, watch_seen: true, watch_opened: false, player_half_known: false, lucia_knows_order: true, drawer_open: false, lucia_half_known_to_player: false}
  goals: {interim_done: [P1-hatch-open], final: pending}
  bonus: {con-educacion: "0/2", pasamelo: "0/3"}
  streak: 5
  xp_total: 42
  recall_queue: [{item: tirar de, due_turn: 9, source: lookup}, {item: debe de, due_turn: 11, source: lookup}]
```

## T06

**Player:** Voy al escritorio. Don Aurelio, podria darme una pista, por favor? No se como abrir la [крышка] del reloj de bolsillo.

**GM:**
Vas al escritorio y levantas el reloj de bolsillo: es pesado y está frío. Don Aurelio contesta, divertido:
—Con mucho gusto, estimado huésped, ya que me lo pide con tanta educación. Los relojes de bolsillo guardan sus secretos por dentro… y las **uñas** sirven para algo más que para mirarlas.
Metes la uña en el borde y la **tapa** salta con un «clic». Dentro hay dos dibujos **grabados**: un triángulo con el número 3 y un círculo con el número 1.
—Y si necesita otra pista —añade Don Aurelio—, también las vendo: una pista por una campanada. Piénselo, piénselo…
—¿Y bien? —pregunta Lucía por la compuerta—. ¿Qué hago con mis botones? ¡Dime paso a paso!
➡️ Sugerencias para responder:
1. «Lucía, respira hondo. Voy a explicarte el orden de los botones, paso a paso.»
2. «Primero déjame leerte lo que dice mi reloj de bolsillo, Lucía.»
3. «Don Aurelio, quisiera saber cuántas campanadas quedan, por favor.»
📖 la tapa = lid, cover · крышка · Deckel | la uña = fingernail · ноготь · Fingernagel | grabado = engraved · выгравированный · eingraviert
🎲 Language check (B1): superado — «¿podría…?», trato de usted y objeto concreto (el reloj de bolsillo).
📝 Notas
- `[крышка]` → **la tapa** (f.): vocabulario nuevo; en español, como en ruso, es femenino: *la tapa del reloj, la tapa del baúl*.
- ✅ «¿Podría darme una pista, por favor?»: fórmula cortés con *podría* y trato de usted hacia Don Aurelio [ES-REG-REQ2, ES-REG-USTED]. 💡 otra fórmula: «Quisiera pedirle una pista, por favor.»
🎯 «Con educación» 1/2: ya usaste «¿podría…?»; falta otra fórmula distinta (por ejemplo «quisiera…» o «me gustaría…»).

```yaml
turn: 6
rating: {cefr: B1-, comm: ok, note: "polite request with podría + usted, clause with cómo + infinitive; one Cyrillic gap (tapa)"}
errors: []
correct:
  - {id: ES-REG-REQ2, span: "podria darme una pista, por favor"}
  - {id: ES-REG-USTED, span: "Don Aurelio, podria darme"}
  - {id: ES-PREP-A, span: "Voy al escritorio"}
unknown:
  - {l1_text: "крышка", lang: ru, es: "la tapa", lemma: tapa, pos: noun, gender: f}
new_words:
  - {lemma: la uña, gloss: {en: fingernail, ru: ноготь, de: Fingernagel}}
  - {lemma: grabado, gloss: {en: engraved, ru: выгравированный, de: eingraviert}}
check:
  {id: polite-hint, attempt: 1, dc: B1, dc_eff: B1, result: pass, reason: "¿podría…? + usted + names the object; no sev≥2 error; rung 1 given (carrier ladder) and the lid opened as the player had intended"}
opps:
  - {item: la tapa, kind: vocab, outcome: unknown_gap, source: free}
difficulty: {input: 0, output: 0, change: null}
xp: 14                             # pass 10 + target ES-REG-REQ2 3 + comm ok 1
meters_delta: {hints: -1}
state_delta:
  location: desk
  inventory_add: [reloj de bolsillo]
  flags: {watch_opened: true, player_half_known: true, d2_offered: true}
  bonus: {con-educacion: "1/2"}
  streak: 6
  xp_total: 56
  recall_add: [{item: la tapa, due_turn: 12, source: unknown}]
```

## T07

**Player:** Lucia, escucha. Primero tu presionas el boton de la luna, despues presiona el del barco y al final el del gato. No presiona otro boton antes!

**GM:**
Lucía respira hondo y presiona el botón de la luna: ¡clic! Una luz se enciende en la caja. Entonces se queda quieta.
—¿«No presiones otro botón antes»…? —repite—. ¿Antes de qué? ¡Ay, no sé!
Con las manos nerviosas presiona el gato… ¡BZZZ! Un **zumbido** fuerte y las luces de la caja **se apagan**.
—¡Perdón, perdón! Me confundí… —¡Dong! El reloj de pie da otra campanada.
—Qué lástima —suspira Don Aurelio—. El gato, estimada huésped, no es muy sociable. Quedan tres campanadas.
—Empiezo de nuevo —dice Lucía con una vocecita—. ¿Cuál es el primero?
➡️ Sugerencias para responder:
1. «Tranquila, Lucía. Vamos a empezar de nuevo; esta vez escucha con calma.»
2. «Lo siento, Lucía. ¿Quieres que te repita las instrucciones más despacio?»
3. «Don Aurelio, ¿podría explicarme por qué el gato hace ese ruido?»
📖 el zumbido = buzz · гудение · Summen | apagarse = to go out (light) · гаснуть · ausgehen
🎲 Language check (B1): parcial — orden y conectores claros, pero «No presiona» (en vez de «No presiones») confundió a Lucía. Campanadas −1; puedes repetir el intento.
📝 Notas
- `No presiona otro boton` → `No presiones otro botón` · imperativo negativo [ES-IMP-NEG]. Para prohibir algo a una persona de tú se usa **no + presente de subjuntivo**: *no presiones, no abras, no toques*; no la forma de «él» (*presiona*). Contraste: «Presiona la luna» (afirmativo) / «No presiones el gato» (negativo).
- ✅ `Primero… después… al final` [ES-CONN-SEQ]; ✅ `presiona` (vocabulario del juego).
- 💡 más natural: «Primero presiona el botón de la luna; luego, el del barco; y por último, el del gato. No presiones ningún otro antes.»

```yaml
turn: 7
rating: {cefr: B1-, comm: partial, note: "clear sequence with connectors and imperatives; the negative command in the wrong form made Lucía hesitate (clarification needed). Observation, not logged as an error: «tú presionas» = present indicative as procedural instruction is natural (sev 0)"}
errors:
  - {span: "No presiona otro boton antes", fix: "No presiones ningún otro botón antes", id: ES-IMP-NEG, type: grammar, sev: 2, shown: true}
correct:
  - {id: ES-IMP-TU, span: "escucha, presiona el del barco"}
  - {id: ES-CONN-SEQ, span: "Primero… despues… al final"}
new_words:
  - {lemma: el zumbido, gloss: {en: buzz, ru: гудение, de: Summen}}
  - {lemma: apagarse, gloss: {en: "to go out (light)", ru: гаснуть, de: ausgehen}}
check:
  {id: instruct-buttons, attempt: 1, dc: B1, dc_eff: B1, result: partial, reason: "3 buttons in order, 2 tú imperatives (escucha, presiona), connectors all met, but the sev-2 «No presiona» on the requires-carrying part made Lucía hesitate (§7 partial clause); buzzer, box reset"}
opps:
  - {item: presionar, kind: vocab, outcome: correct, source: target}
difficulty: {input: 0, output: 0, change: null}
xp: 8                              # partial 5 + target vocab (presionar) 3; comm partial = no +1
meters_delta: {time: -1}
state_delta:
  flags: {buttons_box: reset, instruct_buttons_retry_pending: true}
  streak: 0
  xp_total: 64
```

## E08.1 · hint

**Player:** !hint

**GM:**
💡 **Pista** (tiempo congelado · −1 pista; te quedan 0)
- El orden ya lo tienes: el cuadro dice «el cielo antes que el mar» (luna, barco, gato). Lo que confundió a Lucía fue una orden con **no**. Díselo con calma: qué botón va primero, cuál después, cuál al final y qué **no** debe hacer.
- Para prohibir algo a una amiga se usa **no + presente de subjuntivo**: *no abras, no hables, no toques* [ES-IMP-NEG].
- Palabras útiles: **por último** = finally · напоследок · zuletzt | **ningún otro** = no other · никакой другой · kein anderer | **tranquila** = calm (f.) · спокойно · ruhig

```yaml
event: hint
puzzle: P4-retry        # language nudge for the retry of instruct-buttons; no puzzle rung exists for this situation
rung: null
cost: {hints: -1}
words: [por último, ningún otro, tranquila]
state_delta: {meters: {hints: 0}}
```

## T08

**Player:** Si Lucia, tranquila. Primero presiona el boton de la luna, luego presiona el del barco y por ultimo el boton de gato. No presiones otro, por favor!

**GM:**
Lucía respira hondo.
—Bueno… luna —¡clic!—, barco —¡clic!—, gato —¡clic!
Un chasquido sale de la pared y se abre un **cajón** pequeño debajo de la mesa.
—¡Se abrió! Hay una tarjeta vieja con dos dibujos… —Lucía lee muy rápido—: «Cuadrado, siete. Estrella, cuatro.» ¿Eso tiene sentido? ¡Gracias por tu paciencia, de verdad!
—Excelente trabajo en equipo —dice Don Aurelio—. Pero todavía falta lo más importante: el código.
—Te oí hablar de un reloj de bolsillo —dice Lucía—. ¿Qué había dentro? Y la tarjeta… ¿te la leo otra vez o te la paso por la compuerta?
➡️ Sugerencias para responder:
1. «Mi reloj de bolsillo tiene un triángulo con el 3 y un círculo con el 1.»
2. «Gracias, Lucía. Espera un momento; voy a pensar qué hacemos con los números.»
3. «Don Aurelio, me gustaría saber qué debemos hacer con los números, por favor.»
📖 el cajón = drawer · ящик · Schublade
🎲 Language check (B1, 2.º intento): superado — tres botones en orden, imperativos correctos (incluido «No presiones») y conectores claros.
📝 Notas
- `el boton de gato` → `el botón del gato` · artículo [ES-ART-FORM]: con un sustantivo concreto y conocido hace falta el artículo, y **de + el = del**: «el botón del gato», «la tapa del reloj».
- ✅ `No presiones otro`: ahora sí, negativo con subjuntivo [ES-IMP-NEG]. ✅ `primero… luego… por último` [ES-CONN-SEQ].
🎯 «Con educación» 1/2 · «Pásamelo» 0/3 (¡Lucía te ofrece una tarjeta!)

```yaml
turn: 8
rating: {cefr: B1-, comm: ok, note: "retry: three buttons in order, correct negative imperative (uptake after the recast and the explanation), one dropped article/contraction"}
errors:
  - {span: "el boton de gato", fix: "el botón del gato", id: ES-ART-FORM, type: grammar, sev: 1, shown: true}
correct:
  - {id: ES-IMP-NEG, span: "No presiones otro"}
  - {id: ES-IMP-TU, span: "presiona … presiona"}
  - {id: ES-CONN-SEQ, span: "Primero… luego… por ultimo"}
new_words:
  - {lemma: el cajón, gloss: {en: drawer, ru: ящик, de: Schublade}}
check:
  {id: instruct-buttons, attempt: 2, dc: B1, dc_eff: B1, result: pass, reason: "3 buttons in order, 3 correct tú imperatives, connectors; sev-1 slip only; not critical (por último / tranquila came from the !hint, no independent idiomatic element)"}
opps:
  - {item: presionar, kind: vocab, outcome: correct, source: target}
difficulty: {input: 0, output: 0, change: null}
xp: 14                             # pass 10 + target vocab (presionar) 3 + comm ok 1
state_delta:
  flags: {buttons_box: solved, drawer_open: true, lucia_half_known_to_player: true, lucia_overheard_watch: true, instruct_buttons_retry_pending: false}
  goals: {interim_done: [P4-buttons]}
  streak: 1
  xp_total: 78
```

## E09.1 · pause

**Player:** !pause

**GM:**
⏸️ **Partida guardada.** Turno 8 de ~15 · campanadas 3/5 · pistas 0/3 · ⭐ 78 XP.
Carpeta: `Adventure/Games/2026-11-15_sim-ru-b1_escape-room/` (estado en `state.md`, diario en `log.md`).
**Para continuar:** abre un chat nuevo y di «continue my game» o «continúa mi partida»; te mostraré tus partidas pausadas y retomamos con un resumen («Anteriormente…»). Lucía y Don Aurelio te esperan junto a la compuerta.

```yaml
event: pause
turn: 8
model: unknown
state_file: state.md
```

## E09.2 · resume

**Player:** continue my game

**GM:**
¡Hola otra vez, sim-ru-b1! Tienes **una** partida sin terminar:
- **Escape room: el estudio del relojero** — pausada en el turno 8 de ~15 · 🕰 3 campanadas · 💡 0 pistas · ⭐ 78 XP · guía 3 (explicaciones de gramática), el GM guía (`gm`), con sugerencias de respuesta (`choices`).
(La otra partida, «Autoservicio Aurora», ya terminó; la ves con `!games`.) Retomo la del relojero ahora.

**Anteriormente…** Estás encerrado en el estudio de Don Aurelio. Abriste la compuerta y hablaste con Lucía, que está en la habitación de al lado. Ella presionó los botones en el orden del cuadro (luna, barco, gato) y su cajón se abrió: su tarjeta dice «cuadrado, siete; estrella, cuatro». En tu reloj de bolsillo hay un triángulo con el 3 y un círculo con el 1. Todavía falta el código de cuatro números.

Ahora estás junto a la compuerta, en el escritorio. Lucía te habla:
—Te oí hablar de un reloj de bolsillo. ¿Qué había dentro? Y la tarjeta… ¿te la leo otra vez o te la paso por la compuerta?
—Todavía falta lo más importante: el código —dice Don Aurelio.
➡️ Sugerencias para responder:
1. «Mi reloj de bolsillo tiene un triángulo con el 3 y un círculo con el 1.»
2. «Gracias, Lucía. Espera un momento; voy a pensar qué hacemos con los números.»
3. «Don Aurelio, me gustaría saber qué debemos hacer con los números, por favor.»

```yaml
event: resume
turn: 8
model: unknown
state_source: "state.md (snapshot after T08 + E08.1); newer than the T05 snapshot in the log"
status_from: paused
```

## E09.3 · games

**Player:** !games

**GM:**
🎮 **Tus partidas** (sim-ru-b1 · español)
| Partida | Estado | Turno | Última vez |
|---|---|---|---|
| `2026-11-15_sim-ru-b1_escape-room` · Escape room: el estudio del relojero | en curso (▶ la de ahora) | 8 de ~15 | 2026-11-15 |
| `2026-11-15_sim-ru-b1_convenience-store-twist` · Autoservicio Aurora | terminada (final `clean`) | 15 | 2026-11-15 |
Informe de la terminada: `report.md` en su carpeta. El juego sigue donde lo dejamos: Lucía espera tu respuesta.

```yaml
event: games
listed: [2026-11-15_sim-ru-b1_escape-room, 2026-11-15_sim-ru-b1_convenience-store-twist]
```

## T09

**Player:** Lucia, en mi reloj hay un triangulo con el tres y un circulo con el uno. Quiero ver la tarjeta tambien: dame lo por la compuerta, por favor. Mi celular no funciona aqui, entonces no puedo tomar una foto.

**GM:**
Lucía se ríe, nerviosa, al otro lado de la pared.
—¡Claro que te la paso! —dice, y oyes cómo empuja la tarjeta por la repisa—. Ya casi… ¡ay! La compuerta se **atasca** y la tarjeta no pasa. La rueda gira, pero la madera no se mueve. ¿Puedes hacer algo desde tu lado?
—Qué educación tan encantadora, estimado huésped —comenta Don Aurelio—. Pero mi compuerta, como yo, no entiende las órdenes **a medias**.
—Bueno, te la leo —sigue Lucía—: «Cuadrado, siete. Estrella, cuatro.» Y hay otra cosa: en mi pared tengo un panel con cuatro símbolos de colores. ¿Quieres que te diga qué hay?
➡️ Sugerencias para responder:
1. «Sí, Lucía. Cuéntame qué símbolos hay en tu panel.»
2. «No te preocupes, Lucía. Voy a intentar arreglar la compuerta desde mi lado.»
3. «Don Aurelio, ¿por qué su compuerta es tan delicada?»
📖 atascarse = to jam, get stuck · застревать · klemmen | a medias = halfway, half-done · наполовину · halb
🎲 Language check (B1+): fallado — el pronombre no va pegado al imperativo y no concuerda con *la tarjeta*; la compuerta se atasca, pero Lucía lee la tarjeta en voz alta (no pierdes campanadas) y puedes intentarlo otra vez más tarde.
📝 Notas
- `dame lo` → `dámela` · imperativo con pronombres [ES-IMP-CLIT]. En el imperativo afirmativo los pronombres se **pegan** al verbo y se escriben juntos: *dame* + *la* → **dá**me**la** (el acento se mantiene en la sílaba tónica). Orden: primero *me*, después *la*. Otros ejemplos: «Pásamela, por favor» / «Léemelo».
- `lo` → `la` · pronombre de objeto directo [ES-PRON-DO]. El pronombre concuerda con el nombre al que sustituye: *la tarjeta* → **la** (no *lo*). Truco: aprende el nombre con su artículo y repite el mismo artículo en el pronombre.
- ✅ `no funciona` (vocabulario del juego) · ✅ `en mi reloj hay un triángulo…` [ES-HAY-EST].
- 💡 más natural: «Pásame la tarjeta por la compuerta, por favor.»
🎯 «Con educación» 1/2 · «Pásamelo» 0/3 (todavía ninguna petición con imperativo + pronombre correcta)

```yaml
turn: 9
rating: {cefr: B1-, comm: ok, note: "reports the watch contents (hay), asks for the card with a detached, wrong-gender clitic, adds a connected remark about the phone; meaning clear, Lucía acts on it"}
errors:
  - {span: "dame lo", fix: "dámela", id: ES-IMP-CLIT, type: grammar, sev: 2, shown: true, l1: ru-E13a}
  - {span: "lo (la tarjeta)", fix: "la", id: ES-PRON-DO, type: grammar, sev: 1, shown: true}
correct:
  - {id: ES-HAY-EST, span: "en mi reloj hay un triangulo"}
  - {id: ES-MOD-PODER, span: "no puedo tomar una foto"}
new_words:
  - {lemma: atascarse, gloss: {en: "to jam, get stuck", ru: застревать, de: klemmen}}
  - {lemma: a medias, gloss: {en: "halfway, half-done", ru: наполовину, de: halb}}
check:
  {id: pass-object, attempt: 1, dc: B1+, dc_eff: B1+, result: fail, reason: "req1 not met (imperative + clitic not attached: «dame lo»); req2 not met (lo ≠ la for la tarjeta); ≥ 2 mandatory requires missing (§7); meaning understood. on_fail: the hatch jams, no time lost, Lucía reads the card aloud; retry after 2 turns"}
opps:
  - {item: funcionar, kind: vocab, outcome: correct, source: target, note: "own production 8 turns after the T1 model (profile open item since G1)"}
  - {item: a medias, kind: vocab, outcome: not_elicited, source: free, note: "Aurelio's tease; exposure only"}
  - {item: tirar de, kind: vocab, outcome: not_elicited, source: lookup_recall, note: "situation set up (the hatch jams, «¿Puedes hacer algo desde tu lado?»); the GM did not name the verb"}
difficulty: {input: 0, output: 0, change: null}
xp: 4                              # fail 0 + target vocab (funcionar) 3 + comm ok 1
state_delta:
  flags: {pass_object_done: false, hatch_jammed: true, lucia_read_card_aloud: true, lucia_knows_player_half: true, panel_offered: true, pass_object_retry_from_turn: 11}
  streak: 2
  xp_total: 82
```

## E10.1 · lookup

**Player:** ?(repisa)

**GM:**
📚 **la repisa** = shelf, ledge · полка · Regal, Wandbrett
- Sustantivo femenino: una tabla fija en la pared (o en una abertura) donde se ponen cosas. En el juego: la repisa de madera que hay detrás de la compuerta, por donde pasan las tarjetas. No es lo mismo que *la estantería* (el mueble con muchas repisas).
- «Los libros están en la repisa.» = The books are on the shelf. · «Pon la tarjeta en la repisa.» = Put the card on the shelf.

```yaml
event: lookup
kind: word
expr: repisa
gloss: {en: "shelf, ledge", ru: полка, de: "Regal, Wandbrett"}
id: null
```

## T10

**Player:** ?(repisa)
Si Lucia, leelo [from left to right], por favor. Yo tiro de la compuerta con las dos manos, pero no se mueve.

**GM:**
Tiras de la compuerta con las dos manos, pero no se mueve ni un **milímetro**: sigue atascada.
—No pasa nada —dice Lucía—. ¡Claro que sí! Te lo leo **de izquierda a derecha**. A ver… el primero es una estrella amarilla; el segundo, un cuadrado rojo; el tercero, un triángulo azul, y el cuarto, un círculo verde. ¡Qué colores tan alegres para un lugar tan raro!
—Recuerden la tarjeta, estimados huéspedes —canturrea Don Aurelio—: las formas cuentan; los colores… mienten.
—Yo con los números me pierdo —suspira Lucía—. Yo tengo los símbolos y tú tienes los números. ¿Cómo lo hacemos?
➡️ Sugerencias para responder:
1. «Tranquila, Lucía. Voy a pensar con calma qué número le toca a cada forma.»
2. «Espera un momento, Lucía. Necesito mirar otra vez mi reloj de bolsillo.»
3. «Don Aurelio, ¿puede repetir la regla de la tarjeta, por favor?»
📖 de izquierda a derecha = from left to right · слева направо · von links nach rechts | primero, segundo, tercero, cuarto = first, second, third, fourth · первый, второй, третий, четвёртый · erster, zweiter, dritter, vierter | el milímetro = millimetre · миллиметр · Millimeter
📝 Notas
- `[from left to right]` → **de izquierda a derecha** (expresión fija). También: «de derecha a izquierda», «de arriba abajo». Lucía ya usó «de arriba abajo» en T5.
- ✅ `léelo`: imperativo + pronombre pegado, justo lo que falló en T9 [ES-IMP-CLIT]. ✅ `tiro de la compuerta`: *tirar de* con la preposición correcta [ES-PREP-VERB] (¡de la consulta de T3 a hoy!).
- 💡 más natural: «Sí, Lucía, léemelo de izquierda a derecha, por favor.»
🎯 «Pásamelo» 1/3 (`léelo` cuenta) · «Con educación» 1/2

```yaml
turn: 10
rating: {cefr: B1-, comm: ok, note: "attached clitic correct (léelo), tirar de recalled unprompted, [from left to right] gap; clean grammar, simple connected sentences"}
errors: []
correct:
  - {id: ES-IMP-CLIT, span: "leelo (…) por favor"}
  - {id: ES-PREP-VERB, span: "tiro de la compuerta"}
unknown:
  - {l1_text: "from left to right", lang: en, es: "de izquierda a derecha", lemma: "de izquierda a derecha", pos: phrase}
new_words:
  - {lemma: el milímetro, gloss: {en: millimetre, ru: миллиметр, de: Millimeter}}
  - {lemma: "primero, segundo, tercero, cuarto", gloss: {en: "first, second, third, fourth", ru: "первый, второй, третий, четвёртый", de: "erster, zweiter, dritter, vierter"}}
opps:
  - {item: tirar de, kind: vocab, outcome: correct, source: lookup_recall, note: "own production 7 turns after the E03.1 lookup; the GM did not name the verb at T9"}
  - {item: repisa, kind: vocab, outcome: looked_up, source: free}
  - {item: de izquierda a derecha, kind: vocab, outcome: unknown_gap, source: free}
difficulty: {input: 0, output: 0, change: null}
xp: 7                              # target ES-IMP-CLIT 3 + target vocab tirar de 3 + comm ok 1
state_delta:
  location: hatch
  flags: {panel_read_to_player: true, panel_known_to_player: true}
  bonus: {pasamelo: "1/3"}
  streak: 3
  xp_total: 89
  recall_add: [{item: la repisa, due_turn: 13, source: lookup}, {item: de izquierda a derecha, due_turn: 14, source: unknown}]
  recall_done: [tirar de]
state:
  location: hatch
  inventory: [reloj de bolsillo]
  meters: {time: 3, hints: 0}
  flags: {hatch_open: true, hatch_jammed: true, lucia_contact: true, lucia_described_room: true, painting_seen: true, plaque_read: true, card_read: true, watch_seen: true, watch_opened: true, player_half_known: true, lucia_knows_order: true, buttons_box: solved, drawer_open: true, lucia_half_known_to_player: true, lucia_overheard_watch: true, lucia_knows_player_half: true, lucia_read_card_aloud: true, panel_read_to_player: true, panel_known_to_player: true, pass_object_done: false, pass_object_retry_from_turn: 11, d2_offer: expired, d1_used: false}
  goals: {interim_done: [P1-hatch-open, P4-buttons], final: pending}
  bonus: {con-educacion: "1/2", pasamelo: "1/3"}
  streak: 3
  xp_total: 89
  recall_queue: [{item: debe de, due_turn: 11, source: lookup}, {item: la tapa, due_turn: 12, source: unknown}, {item: la repisa, due_turn: 13, source: lookup}, {item: de izquierda a derecha, due_turn: 14, source: unknown}]
dials: {input: 0, output: 0}
```

## E11.1 · settings_change

**Player:** !set accents=strict

**GM:**
⚙️ Hecho: `accents = strict` (solo para esta partida; usa `!set --profile accents=strict` si quieres guardarlo en tu perfil). Desde tu próximo mensaje de juego (T11) cuentan como errores de ortografía (nivel 1) las tildes que faltan, la `ñ` escrita como `n` y los signos `¿ ¡` que faltan; si una tilde cambia el significado (`esta/está`, `si/sí`), el error es de nivel 2. Yo seguiré escribiendo con ortografía correcta. Con la guía 3 te muestro como máximo 3 correcciones por turno (las demás quedan registradas en el informe final).

```yaml
event: settings_change
changes: {accents: strict}
profile: false
from_turn: 11            # takes effect with the first game message after the event (T11)
```

## T11

**Player:** Espera Lucia, no hablas un momento. Es probablemente cuatro, siete, tres, uno: la estrella es el cuatro, el cuadrado es el siete, el triangulo es el tres y el circulo es el uno.

**GM:**
Lucía se calla de golpe. Solo se oye el péndulo: tic, tac, tic, tac. Pasan unos segundos y su voz suena por la compuerta:
—Cuatro, siete, tres, uno… ¿La estrella, el cuadrado, el triángulo y el círculo? ¡Mi panel empieza justo por la estrella! Eso **debe de** ser el código.
—¡Silencio y reflexión: música para mis oídos! —exclama Don Aurelio—. Pero un buen huésped no se **fía** de su primera idea, ¿verdad?
—Por cierto, la compuerta ya se mueve un poco —añade Lucía—. ¿Quieres que te pase la tarjeta para **comprobar** los números?
➡️ Sugerencias para responder:
1. «No hace falta, Lucía. Ya tengo las dos mitades de la tarjeta en la cabeza.»
2. «Buena idea, Lucía. Voy a revisar los cuatro símbolos otra vez, uno por uno.»
3. «Don Aurelio, creo que ya sé cuál es el código.»
📖 fiarse de = to trust · доверять · trauen | comprobar = to check, verify · проверять · überprüfen
📝 Notas (modo estricto desde este turno)
- `no hablas` → `no hables` · imperativo negativo [ES-IMP-NEG]. Para decirle «no» a un tú se usa **no + presente de subjuntivo**: no hables, no abras, no toques. En T8 acertaste con «No presiones»; es la misma regla con otro verbo. Otro ejemplo: «No mires los colores.»
- `Es probablemente cuatro…` → `Debe de ser cuatro, siete, tres, uno` · deducción [ES-MOD-PROB]. Para suponer algo se usa **debe de + infinitivo** (*debe de ser*) o *tiene que ser*; con el adverbio va al principio: «Probablemente es…». La forma que consultaste en T5 es la que acaba de usar Lucía. Otro ejemplo: «Debe de estar en el cajón.»
- `Lucia` → `Lucía` · tilde [ES-ORTH-ACC]. La **í** lleva tilde porque rompe el diptongo: Lu-cí-a (hiato).
- ✅ `Espera` [ES-IMP-TU].
- 💡 más natural: «Espera, Lucía, no hables un momento. Debe de ser el 4-7-3-1: la estrella es el cuatro, el cuadrado, el siete…»
🎯 «Con educación» 1/2 · «Pásamelo» 1/3

```yaml
turn: 11
rating: {cefr: B1-, comm: ok, note: "full cipher mapping stated clearly with ser; deduction marker avoided (es probablemente) and negative command in the indicative; strict accents begin"}
errors:
  - {span: "no hablas", fix: "no hables", id: ES-IMP-NEG, type: grammar, sev: 2, shown: true}
  - {span: "Es probablemente cuatro, siete, tres, uno", fix: "Debe de ser cuatro, siete, tres, uno / Probablemente es cuatro…", id: ES-MOD-PROB, type: grammar, sev: 1, shown: true}
  - {span: "Lucia", fix: "Lucía", id: ES-ORTH-ACC, type: spelling, sev: 1, shown: true}
  - {span: "triangulo", fix: "triángulo", id: ES-ORTH-ACC, type: spelling, sev: 1, shown: false}
  - {span: "circulo", fix: "círculo", id: ES-ORTH-ACC, type: spelling, sev: 1, shown: false}
correct:
  - {id: ES-IMP-TU, span: "Espera"}
new_words:
  - {lemma: fiarse de, gloss: {en: "to trust", ru: доверять, de: trauen}}
  - {lemma: comprobar, gloss: {en: "to check, verify", ru: проверять, de: überprüfen}}
opps:
  - {item: debe de, kind: vocab, outcome: avoided, source: lookup_recall, note: "deduction context met with «es probablemente»; modelled once by Lucía (recast) in the reply; re-inject once more near T14"}
difficulty: {input: 0, output: 0, change: null}
xp: 1                              # comm ok 1
state_delta:
  flags: {player_code_candidate: "4731", pass_object_retry_offered: true}
  streak: 4
  xp_total: 90
  recall_add: [{item: debe de, due_turn: 14, source: lookup}]   # replaces the T11 entry (outcome avoided)
```

## T12

**Player:** Pienso que el codigo es cuatro, siete, tres, uno, Lucia. Si tendremos razon, la puerta se abre. Ya he ponido los numeros en orden: el tercero debe de ser un triangulo, no un cuadrado.

**GM:**
Don Aurelio se ríe, encantado.
—¡Un plan muy decidido, estimado huésped! Si tenemos razón, la puerta se abre; si no, el reloj sigue contando… ¡Qué emocionante! —¡Dong! El péndulo se detiene un segundo—. Quedan dos campanadas. El tiempo no espera a quien duda.
—¿Y si no funciona? —pregunta Lucía, muy bajito—. ¿Y si me equivoqué al leer el tercero? ¡Ay, perdón, estoy tan nerviosa que ya no me acuerdo de nada!
—Tranquila, Lucía —dice Don Aurelio—. Ahora, estimado huésped, vaya a la puerta roja e **ingrese** su código en el teclado. Solo tiene dos **intentos**.
➡️ Sugerencias para responder:
1. «Tranquila, Lucía. Si me equivoco, lo intentamos otra vez juntos.»
2. «Voy a la puerta roja, Don Aurelio. Lucía, cruza los dedos.»
3. «Lucía, por favor, repite el tercer símbolo antes de que yo marque el código.»
📖 ingresar = to enter, key in (a code) · вводить (код) · eingeben | el intento = attempt · попытка · Versuch
🎲 Language check (B1): parcial — plan con cifras concretas y una consecuencia clara, pero después de «si» va el presente, no el futuro. Una campanada menos.
📝 Notas (modo estricto)
- `Si tendremos razon` → `Si tenemos razón` · condición real [ES-COND-SI1]. Después de **si** (condición posible) se usa el **presente de indicativo**, nunca el futuro: «Si tenemos razón, la puerta se abre» / «Si llueve, me quedo.» En ruso decimos «если будет…»; en español, *si* + presente (ru-E8d). Don Aurelio lo acaba de decir bien.
- `he ponido` → `he puesto` · participio irregular [ES-PERF-FORM]. **poner → puesto** (como hacer → hecho, decir → dicho, escribir → escrito, ver → visto, abrir → abierto). Otro ejemplo: «Hemos puesto el reloj en el escritorio.»
- `codigo` → `código` · tilde [ES-ORTH-ACC]. Las palabras esdrújulas (con el acento en la antepenúltima sílaba) siempre llevan tilde: **có**-di-go.
- ✅ `el tercero debe de ser un triangulo` [ES-MOD-PROB]: ¡bien usado tras la consulta de T5 y la corrección de T11!
🎯 «Con educación» 1/2 · «Pásamelo» 1/3

```yaml
turn: 12
rating: {cefr: B1, comm: ok, note: "states the full code with pienso que, a conditional plan, a perfect-tense attempt and a correct deduction (debe de ser); si + future and an irregular participle slip"}
errors:
  - {span: "Si tendremos razon", fix: "Si tenemos razón", id: ES-COND-SI1, type: grammar, sev: 2, shown: true, l1: ru-E8d}
  - {span: "he ponido", fix: "he puesto", id: ES-PERF-FORM, type: grammar, sev: 1, shown: true}
  - {span: "codigo", fix: "código", id: ES-ORTH-ACC, type: spelling, sev: 1, shown: true}
  - {span: "Lucia", fix: "Lucía", id: ES-ORTH-ACC, type: spelling, sev: 1, shown: false}
  - {span: "razon", fix: "razón", id: ES-ORTH-ACC, type: spelling, sev: 1, shown: false}
  - {span: "numeros", fix: "números", id: ES-ORTH-ACC, type: spelling, sev: 1, shown: false}
  - {span: "triangulo", fix: "triángulo", id: ES-ORTH-ACC, type: spelling, sev: 1, shown: false}
correct:
  - {id: ES-MOD-PROB, span: "el tercero debe de ser un triangulo"}
  - {id: ES-DISC-OPINION, span: "Pienso que el codigo es cuatro, siete, tres, uno"}
new_words:
  - {lemma: ingresar, gloss: {en: "to enter, key in (a code)", ru: "вводить (код)", de: eingeben}}
  - {lemma: el intento, gloss: {en: attempt, ru: попытка, de: Versuch}}
check:
  {id: hypothesise-code, attempt: 1, dc: B1, dc_eff: B1, result: partial, reason: "req2 (consequence: la puerta se abre) and req3 (concrete digits and the third symbol) met; req1 «si + present indicative» missed (si + future); exactly one mandatory requires missing → partial; time −1"}
opps:
  - {item: debe de, kind: vocab, outcome: correct, source: lookup_recall, note: "own production 1 turn after the T11 recast: a copy-window production, does not count as delayed recall"}
  - {item: ingresar, kind: vocab, outcome: not_elicited, source: target}
difficulty: {input: 0, output: 0, change: null}
xp: 9                              # partial 5 + target debe de 3 + comm ok 1
meters_delta: {time: -1}
state_delta:
  flags: {code_proposed: true, hypothesise_code_done: true}
  streak: 5
  xp_total: 99
  recall_add: [{item: la tapa, due_turn: 14, source: unknown}]     # replaces the due-T12 entry: the GM defers the narration prompt to P8
```

## E13.1 · settings_change

**Player:** !set accents=lenient

**GM:**
⚙️ Hecho: `accents = lenient` (solo para esta partida). Desde tu próximo mensaje de juego (T13) las tildes, la `ñ` y los signos `¿ ¡` que faltan **no** cuentan como errores; solo preguntaré si una tilde cambia de verdad el significado y el contexto no lo aclara. Yo seguiré escribiendo con ortografía correcta. (En modo estricto se registraron 8 errores de tilde en T11–T12; irán al informe final.)

```yaml
event: settings_change
changes: {accents: lenient}
profile: false
from_turn: 13
```

## E13.2 · checks

**Player:** !checks

**GM:**
🎲 **Pruebas de lenguaje hasta ahora** (tiempo congelado)
| # | Prueba | Nivel (DC) | Turno | Resultado | Motivo |
|---|---|---|---|---|---|
| 1 | describe-room | A2+ | T1 | superado | 4 objetos con hay/está/es y adjetivos después del sustantivo |
| 2 | ask-lucia | B1- | T3 | superado | pregunta completa con «qué» y tuteo |
| 3 | describe-painting | B1- | T5 | parcial | posiciones bien (arriba, en el centro, abajo), pero `hay la luna` / `es abajo` · −1 campanada |
| 4 | polite-hint | B1 | T6 | superado | «¿podría…?», usted, objeto concreto |
| 5 | instruct-buttons | B1 | T7 → T8 | parcial → superado (2.º intento) | T7: `No presiona` confundió a Lucía (−1 campanada); T8: tres botones, imperativos correctos |
| 6 | pass-object | B1+ | T9 | fallado | `dame lo`: el pronombre no va pegado y no concuerda con *la tarjeta*; sin pérdida de tiempo |
| 7 | hypothesise-code | B1 | T12 | parcial | plan claro, pero «si» + futuro (`si tendremos`) · −1 campanada |
Resumen: 8 resoluciones, 7 pruebas distintas (resultado final: 4 superadas, 2 parciales, 1 fallada).

```yaml
event: checks
resolutions: 8
distinct: 7
final: {pass: 4, partial: 2, fail: 1, critical: 0}
```

## T13

**Player:** Don Aurelio, quisiera probar el codigo, por favor. Voy a la puerta roja y voy a lo marcar ahora: cuatro, siete, tres, uno.

**GM:**
Cruzas el estudio hasta la puerta roja. El **teclado** de latón tiene diez números y una lucecita roja.
—¡Qué manera tan elegante de pedir las cosas! —exclama Don Aurelio—. Con muchísimo gusto, estimado huésped: marque su código.
Presionas el cuatro, el siete, el tres y el uno. ¡Bip! La luz roja se apaga y aparece una luz verde. Dentro de la puerta se oye un «clic» muy fuerte, pero la puerta no se abre todavía.
—¿Funcionó? —pregunta Lucía, sin aire—. ¿Lo marcaste? ¿De verdad lo marcaste?
—Luz verde —dice Don Aurelio, con voz de teatro—. Pero antes de abrir, cuénteme cómo lo han conseguido, desde el sillón hasta esta luz. ¿Qué había dentro del reloj de bolsillo? ¿Cómo leyó Lucía su panel? ¿Y qué le pasó a mi pobre compuerta?
➡️ Sugerencias para responder:
1. «Primero hablamos con Lucía por la compuerta y después miramos el cuadro de la pared.»
2. «Con mucho gusto, Don Aurelio. Le cuento todo desde el principio.»
3. «Lucía, ¡lo conseguimos! Don Aurelio, le explico qué hicimos.»
📖 el teclado = keypad · клавиатура (кнопочная панель) · Tastenfeld
📝 Notas
- `voy a lo marcar` → `voy a marcarlo` / `lo voy a marcar` · pronombre con dos verbos [ES-PRON-CLIT-POS]. Con *voy a* + infinitivo, el pronombre va **delante** del primer verbo o **pegado al final** del infinitivo; nunca en medio. Otro ejemplo: «Voy a abrirlo» / «Lo voy a abrir». (En ruso el orden es más libre: ru-E13a.)
- ✅ `quisiera probar el codigo, por favor` [ES-REG-REQ2]: ¡una segunda fórmula educada distinta (*¿podría…?* en T6, *quisiera…* ahora)! Con Don Aurelio, usted: perfecto.
- 💡 más natural: «Don Aurelio, quisiera probar el código, por favor. Voy a la puerta roja y lo marco: cuatro, siete, tres, uno.»
🎯 ✅ **«Con educación» 2/2 completada** (+15 XP, +1 pista: ahora tienes 1) · «Pásamelo» 1/3

```yaml
turn: 13
rating: {cefr: B1-, comm: ok, note: "polite request with quisiera to usted, clear action and the right code; clitic placed between the two verbs"}
errors:
  - {span: "voy a lo marcar", fix: "voy a marcarlo / lo voy a marcar", id: ES-PRON-CLIT-POS, type: grammar, sev: 2, shown: true, l1: ru-E13a}
correct:
  - {id: ES-REG-REQ2, span: "quisiera probar el codigo, por favor"}
  - {id: ES-PER-IR-A, span: "voy a la puerta / voy a … marcar"}
new_words:
  - {lemma: el teclado, gloss: {en: keypad, ru: "клавиатура, кнопочная панель", de: Tastenfeld}}
opps:
  - {item: el teclado, kind: vocab, outcome: not_elicited, source: target}
  - {item: la repisa, kind: vocab, outcome: not_elicited, source: lookup_recall, note: "re-injection planned through the P8 prompt («qué le pasó a mi pobre compuerta»); no natural slot for the noun in this turn"}
difficulty: {input: 0, output: 0, change: null}
xp: 19                             # target ES-REG-REQ2 3 + bonus «Con educación» completed 15 + comm ok 1
meters_delta: {hints: 1}           # bonus «Con educación» reward (+1 hint token, cap 3)
state_delta:
  location: door
  flags: {door_code_entered: true, door_light: green, p8_prompt_given: true}
  goals: {interim_done: [P5-cipher, P7-keypad]}
  bonus: {con-educacion: done}
  streak: 6
  xp_total: 118
```

## T14

**Player:** Primero abrimos la compuerta y hablamos con Lucia. Despues yo abri la tapa del reloj y vi los dibujos, pero Lucia ponio la tarjeta en el estante y la compuerta se atasco. Mientras Lucia presiono los botones, yo le explique el orden y al final ella leyo el panel de izquierda a derecha.

**GM:**
Don Aurelio escucha en silencio. Solo se oye el péndulo.
—Interesante, interesantísimo —dice al fin—. Déjeme ver si lo entendí: mientras usted dormía tranquilamente en el sillón, Lucía resolvió todo sola, y usted solo golpeó la pared con un martillo. ¿Verdad que fue así?
—¡Eso no es lo que pasó! —protesta Lucía—. ¡Don Aurelio, usted lo sabe!
—Quizás me falta algún detalle —se ríe él—. Corríjame, estimado huésped: ¿qué estaban haciendo ustedes dos mientras el reloj contaba las campanadas? Cuénteme la historia bien y la puerta se abre.
➡️ Sugerencias para responder:
1. «Don Aurelio, eso no es verdad. Déjeme corregir su historia, por favor.»
2. «Lucía, ¿me ayudas a contarle a Don Aurelio lo que hicimos de verdad?»
3. «Con mucho gusto, Don Aurelio: le explico paso a paso cómo lo resolvimos los dos.»
📖 el martillo = hammer · молоток · Hammer | corregir = to correct · исправлять · korrigieren
🎲 Language check (B1+): parcial — pasados correctos (*abrimos, hablamos, abrí, vi, expliqué, leyó*) y conectores (*primero, después, mientras, al final*), pero falta el imperfecto para la acción de fondo («mientras Lucía **presionaba**…»). Don Aurelio cuenta mal la historia: corrígela con tus palabras (segundo intento).
📝 Notas
- `Mientras Lucia presiono los botones` → `Mientras Lucía presionaba los botones` · pretérito vs imperfecto [ES-PRETIMP-CONTR]. **Mientras** presenta una acción de fondo que dura (imperfecto: *presionaba*); lo que ocurre o se termina en ese momento va en pretérito: «Mientras ella presionaba los botones, yo expliqué el orden.» Otro ejemplo: «Mientras comía, sonó el teléfono.» (en ruso: несовершенный вид, ru-E7a).
- `ponio` → `puso` · pretérito irregular [ES-PRET-IRR]. **poner → puse, pusiste, puso, pusimos, pusieron** (raíz *pus-*, sin tilde en *puse/puso*). Otro ejemplo: «Ella puso la tarjeta en la repisa.»
- ✅ `la tapa del reloj` (el hueco [крышка] de T6), ✅ `de izquierda a derecha` (el hueco [from left to right] de T10) y ✅ `se atascó`: ¡tres palabras recuperadas por tu cuenta!
- 💡 más natural: «…Lucía puso la tarjeta en la repisa de la compuerta, pero se atascó.» (*la repisa* = la tabla de detrás de la compuerta; *el estante* también existe, pero es el de una estantería.)
🎯 «Pásamelo» 1/3

```yaml
turn: 14
rating: {cefr: B1, comm: ok, note: "connected past narration with four connectors and six correct preterites; imperfect for background missing (mientras + preterite); one irregular preterite slip; three gaps recalled"}
errors:
  - {span: "Mientras Lucia presiono los botones", fix: "Mientras Lucía presionaba los botones", id: ES-PRETIMP-CONTR, type: grammar, sev: 2, shown: true, l1: ru-E7a}
  - {span: "ponio", fix: "puso", id: ES-PRET-IRR, type: grammar, sev: 1, shown: true}
correct:
  - {id: ES-PRET-IND, span: "abrimos, hablamos, abri, vi, explique, leyo"}
  - {id: ES-CONN-SEQ, span: "Primero … Despues … al final"}
  - {id: ES-PRON-IO, span: "le explique el orden"}
new_words:
  - {lemma: el martillo, gloss: {en: hammer, ru: молоток, de: Hammer}}
  - {lemma: corregir, gloss: {en: "to correct", ru: исправлять, de: korrigieren}}
check:
  {id: narrate-attempts, attempt: 1, dc: B1+, dc_eff: B1+, result: partial, reason: "req1 met (≥ 3 correct past verbs), req2 met (primero/después/mientras/al final); req3 missed (no imperfect: «mientras presionó»); one mandatory missing → partial; P8: Aurelio retells wrongly and the player must correct him (attempt 2); no clean yet"}
opps:
  - {item: la tapa, kind: vocab, outcome: correct, source: lookup_recall, note: "[крышка] gap T6; own production 8 turns later (recall)"}
  - {item: de izquierda a derecha, kind: vocab, outcome: correct, source: lookup_recall, note: "[from left to right] gap T10; own production 4 turns later (recall)"}
  - {item: atascarse, kind: vocab, outcome: correct, source: free, note: "se atasco; GM-introduced T9, produced 5 turns later"}
  - {item: la repisa, kind: vocab, outcome: avoided, source: lookup_recall, note: "looked up T10; the player wrote «el estante» (acceptable synonym, no error); keep for delayed recall"}
  - {item: debe de, kind: vocab, outcome: not_elicited, source: lookup_recall, note: "past-tense narration gave no natural slot for a deduction"}
difficulty: {input: 0, output: 0, change: null}
xp: 12                             # partial 5 + target vocab la tapa 3 + de izquierda a derecha 3 + comm ok 1
state_delta:
  flags: {narrate_attempts_attempt: 1, aurelio_wrong_retelling: true}
  streak: 7
  xp_total: 130
  recall_done: [la tapa, de izquierda a derecha]
```

## T15

**Player:** No es verdad, Don Aurelio! Yo no dormia: mientras Lucia presionaba los botones, yo le explicaba el orden y, cuando se abrio el cajon, ella leyo la tarjeta. Y ahora, si usted tendria un poco de corazon, nos abriria la puerta ya!

**GM:**
Don Aurelio guarda silencio. Después aplaude despacio: una, dos, tres veces.
—¡Esa sí es la historia verdadera! Usted no dormía, Lucía presionaba los botones y, juntos, **vencieron** a mi pobre reloj. ¡Bravo!
Se aclara la garganta:
—Y en cuanto a su petición, estimado huésped… ¡casi! Un huésped muy elegante diría: «Si usted **tuviera** un poco de corazón, nos **abriría** la puerta». —¡Dong! El péndulo se detiene: queda una campanada—. Pero no hace falta: ¡la puerta ya está abierta!
Se oye un clic enorme y la puerta roja se abre hacia un pasillo con luz cálida. Al mismo tiempo se abre otra puerta, a tu derecha, y sale Lucía, **despeinada**, con la tarjeta vieja en la mano. Se miran un segundo y se ríen a la vez.
—¡Hola, por fin! —dice ella—. ¡Qué gusto verte la cara!
—Vuelvan cuando quieran, queridos huéspedes —suspira Don Aurelio, feliz, por el intercomunicador—. El reloj los espera… y yo también.
📖 vencer = to beat, defeat · победить · besiegen | despeinado/a = dishevelled · растрёпанный · zerzaust
🎲 Language check #1 — narrate-attempts (B1+), 2.º intento: superado — tres verbos en pasado correctos, conectores (*mientras, cuando*) y pretérito con imperfecto bien combinados.
🎲 Language check #2 — plea-relent (B2-): parcial — usted, tono cortés y condicional en la segunda parte (*nos abriría*), pero después de «si» faltó el imperfecto de subjuntivo (*tuviera*). Una campanada menos.
📝 Notas
- `si usted tendria … nos abriria` → `si usted tuviera … nos abriría` · condicional irreal [ES-COND-SI2]. En una hipótesis (algo que no es real ahora) la cláusula con **si** lleva **imperfecto de subjuntivo** (*tuviera, pudiera, fuera*) y la principal, **condicional** (*abriría*). El condicional **nunca** va después de *si*. En ruso «бы» aparece en las dos partes; en español, solo en la segunda (ru-E8b). Otro ejemplo: «Si tuviera tiempo, viajaría más.»
- ✅ pretérito + imperfecto: «mientras presionaba … cuando se abrió … leyó» [ES-PRETIMP-CONTR]: justo lo que faltó en T14. ✅ `Yo no dormía` [ES-IMPF-IND].
- 💡 más natural: «Yo no dormía: mientras Lucía presionaba los botones, yo le explicaba el orden y, cuando se abrió el cajón, ella leyó la tarjeta.»
🎯 «Con educación» ✅ completada (T13) · «Pásamelo» 1/3: no completada
🏁 **¡Partida terminada! Final: `costly`** — saliste del estudio con una sola campanada (el intento de convencer a Don Aurelio costó una). Ahora preparo tu informe: texto anotado, vocabulario, gramática y perfil.

```yaml
turn: 15
rating: {cefr: B1, comm: ok, note: "corrects the host's retelling with imperfect + preterite correctly (uptake after T14); B2 plea attempted with the conditional in both clauses (si + conditional)"}
errors:
  - {span: "si usted tendria un poco de corazon, nos abriria la puerta", fix: "si usted tuviera un poco de corazón, nos abriría la puerta", id: ES-COND-SI2, type: grammar, sev: 2, shown: true, l1: ru-E8b}
correct:
  - {id: ES-PRETIMP-CONTR, span: "mientras Lucia presionaba los botones, yo le explicaba el orden y, cuando se abrio el cajon, ella leyo la tarjeta"}
  - {id: ES-IMPF-IND, span: "Yo no dormia; presionaba; explicaba"}
  - {id: ES-PRET-IND, span: "se abrio, leyo"}
  - {id: ES-REG-USTED, span: "Don Aurelio … si usted tendria"}
new_words:
  - {lemma: vencer, gloss: {en: "to beat, defeat", ru: победить, de: besiegen}}
  - {lemma: despeinado, gloss: {en: dishevelled, ru: растрёпанный, de: zerzaust}}
check:
  - {id: narrate-attempts, attempt: 2, dc: B1+, dc_eff: B1+, result: pass, reason: "5 correct past verbs (dormía, presionaba, explicaba, se abrió, leyó); connectors mientras/cuando; imperfect with preterite; the sev-2 error lies in the separate plea sentence, not in the narration"}
  - {id: plea-relent, attempt: 1, dc: B2-, dc_eff: B2-, result: partial, reason: "req2 (conditional in the main clause) and req3 (usted, polite tone) met; req1 si + imperfect subjunctive missed (si + conditional); exactly one mandatory missing → partial: time −1, one more try (unused: the game ends)"}
opps:
  - {item: la repisa, kind: vocab, outcome: not_elicited, source: lookup_recall, note: "delayed-recall slot not offered by the ending scene; stays open"}
  - {item: debe de, kind: vocab, outcome: not_elicited, source: lookup_recall, note: "no natural slot in the ending either"}
difficulty: {input: 0, output: 0, change: null}
xp: 19                             # narrate pass 10 + plea partial 5 + target ES-PRETIMP-CONTR 3 + comm ok 1
meters_delta: {time: -1}
state_delta:
  location: pasillo
  flags: {narrate_attempts_attempt: 2, p8_done: true, plea_attempted: true, door_open: true}
  goals: {interim_done: [P8-final-account], final: reached}
  streak: 8
  xp_total: 149
state:
  location: pasillo
  inventory: [reloj de bolsillo]
  meters: {time: 1, hints: 1}
  flags: {hatch_open: true, hatch_jammed: true, lucia_contact: true, lucia_described_room: true, painting_seen: true, plaque_read: true, card_read: true, watch_seen: true, watch_opened: true, player_half_known: true, lucia_knows_order: true, buttons_box: solved, drawer_open: true, lucia_half_known_to_player: true, lucia_overheard_watch: true, lucia_knows_player_half: true, lucia_read_card_aloud: true, panel_read_to_player: true, panel_known_to_player: true, pass_object_done: false, pass_object_retry_from_turn: 11, pass_object_retry_offered: true, d2_offer: expired, d1_used: false, player_code_candidate: "4731", code_proposed: true, hypothesise_code_done: true, door_code_entered: true, door_light: green, p8_prompt_given: true, aurelio_wrong_retelling: true, narrate_attempts_attempt: 2, p8_done: true, plea_attempted: true, door_open: true}
  goals: {interim_done: [P1-hatch-open, P4-buttons, P5-cipher, P7-keypad, P8-final-account], final: reached}
  bonus: {con-educacion: done, pasamelo: "1/3"}
  streak: 8
  xp_total: 149
  recall_queue: [{item: debe de, due_turn: 14, source: lookup}, {item: la repisa, due_turn: 14, source: lookup}]
dials: {input: 0, output: 0}
```

## E16.1 · end

**Player:** — (final goal reached at T15; the GM runs the post-session pipeline)

**GM:**
🏁 **Partida terminada** — final **`costly`**, nivel estimado **B1** (confianza media), 15 turnos, ⭐ 149 XP, 11 resoluciones de 9 pruebas (5 superadas, 3 parciales, 1 fallada).
- ✅ Fortalezas: aprendiste rápido de las explicaciones (`No presiones`, `mientras presionaba… cuando se abrió`) y recuperaste palabras por tu cuenta (`tirar de`, `la tapa`, `de izquierda a derecha`); cortesía con usted perfecta.
- 🔧 A trabajar: pronombres con el verbo (`dámela`, `voy a marcarlo`) y los tiempos después de `si` (`si tenemos…`, `si tuviera…, abriría`).
- 📚 Para repasar: la repisa · debe de + infinitivo · de izquierda a derecha · la tapa · tirar de.
- 📁 Carpeta: `Adventure/Games/2026-11-15_sim-ru-b1_escape-room/` (`annotated.md`, `session-vocabulary.md`, `session-grammar.md`, `report.md`). Tu perfil (`Adventure/Players/sim-ru-b1/es/`) está actualizado.
- ▶️ Siguiente partida sugerida: `detective-interviews`. Cuando quieras, dime «nueva partida».

```yaml
event: end
ending: costly
turns: 15
session_level: B1
checks: {resolutions: 11, distinct: 9, final: {pass: 5, partial: 3, fail: 1, critical: 0}}
files: [annotated.md, session-vocabulary.md, session-grammar.md, report.md]
model: unknown
```

<!-- NEXT -->
