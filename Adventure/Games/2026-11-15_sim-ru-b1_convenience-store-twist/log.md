# Game log — The convenience store with a twist (Autoservicio Aurora)

player: sim-ru-b1 · language: es · setting: convenience-store-twist · started: 2026-11-15 · model: unknown

## T00 · 2026-11-15T00:19

**Player:** (start — opening scene, no player message)

**GM:**
Son las nueve y diez de la noche y llueve sin parar. Estás frente al **autoservicio** «Aurora», bajo la luz verde del letrero. En la mano tienes tu celular, con la lista de Marta. La puerta de vidrio se atasca, y encima hay un **cartel** escrito a mano: «HOY SOLO EFECTIVO — terminal **averiado**».

A tu lado, una señora mayor sacude su **paraguas**. —¡Ay, qué lluvia! ¿Tú también tienes prisa, cariño? —te pregunta, sonriendo—. Adentro, detrás de la caja, una cajera se frota los ojos; en el pasillo uno, un chico empuja un carrito con cajas.

Tu celular vibra. Mensaje de Marta: «¡No te pases de 30 €! Y no olvides el pastel.»

¿Qué haces?
📖 el autoservicio = convenience (self-service) store (en) · магазин самообслуживания (ru) · Selbstbedienungsladen (de) | el cartel = sign, notice (en) · объявление, табличка (ru) · Schild (de) | averiado = out of order (en) · неисправный (ru) · defekt (de) | el paraguas = umbrella (en) · зонт (ru) · Regenschirm (de)

```yaml
turn: 0
game_time: "21:10"
new_words:
  - {lemma: autoservicio, pos: noun, gender: m, gloss: {en: "convenience (self-service) store", ru: "магазин самообслуживания", de: Selbstbedienungsladen}}
  - {lemma: cartel, pos: noun, gender: m, gloss: {en: "sign, notice", ru: "объявление, табличка", de: Schild}}
  - {lemma: averiado, pos: adj, gloss: {en: "out of order", ru: "неисправный", de: defekt}}
  - {lemma: paraguas, pos: noun, gender: m, gloss: {en: umbrella, ru: зонт, de: Regenschirm}}
difficulty: {input: 0, output: 0, change: null}
xp: 0
state:
  location: puerta
  inventory: [celular, efectivo-20]
  meters: {patience: 4, budget: 4}
  flags: {cash: 20.00, diet_swapped: false, label_checked: false, discrepancy_caught: false, payment_route: none, item_replaced: false}
  goals: {interim: [encontrar-productos, resolver-faltante], final: pending}
  bonus: {polite-x3: "0/3", past-3: "0/3"}
  streak: 0
  xp_total: 0
```

## T01 · 2026-11-15T00:21

**Player:** Si senora, tengo mucha prisa porque la fiesta es a las diez y el tienda cierra tambien. Voy a tomar una [basket] y buscar las cosas de la lista.

**GM:**
Pilar sonríe y te dice con voz amable: —Entonces tienes prisa de verdad, cariño. La tienda cierra a las diez, y Rosa nunca se queda ni un minuto más.

Empujas la puerta con el hombro y por fin se abre. Dentro huele a cartón mojado. Tomas una **cesta** de la pila junto a la entrada. Al fondo, en el pasillo uno, el chico del carrito mira su celular y no te ve.

Pilar entra detrás de ti y deja su paraguas en un rincón. —Ese es Dani —dice en voz baja—. Es buen chico, pero a veces contesta sin pensar.
📖 [basket] → la cesta = basket (en) · корзина (ru) · Korb (de)
📝 Notas
• el tienda → la tienda · género

```yaml
turn: 1
game_time: "21:11"
rating: {cefr: B1-, communicative: ok, note: "connected sentences with porque/ir a; one gender slip; [basket] gap"}
errors:
  - {span: "el tienda", fix: "la tienda", id: ES-GEN-NOUN, type: grammar, sev: 2, shown: true, l1: ru-S1a}
correct:
  - {id: ES-LEX-TENER, span: "tengo mucha prisa"}
  - {id: ES-PER-IR-A, span: "Voy a tomar"}
unknown:
  - {l1_text: "basket", lang: en, es: "la cesta", lemma: cesta, pos: noun, gender: f}
opportunities:
  - {item: ES-GEN-NOUN, kind: grammar, outcome: incorrect}
  - {item: cesta, kind: vocab, outcome: avoided, source: unknown_gap}
difficulty: {input: 0, output: 0, change: null}
xp: 1
state:
  location: puerta
  inventory: [celular, efectivo-20, cesta]
  meters: {patience: 4, budget: 4}
  flags: {cash: 20.00, diet_swapped: false, label_checked: false, discrepancy_caught: false, payment_route: none, item_replaced: false}
  goals: {interim: [encontrar-productos, resolver-faltante], final: pending}
  bonus: {polite-x3: "0/3", past-3: "0/3"}
  streak: 1
  xp_total: 1
```

## T02 · 2026-11-15T00:21

**Player:** Perdona Dani, donde esta la salsa de tomate? Tambien necesito espaguetis y pan.

**GM:**
—Claro, amigo, ahora mismo —dice Dani, y deja el carrito en medio del pasillo. Camina rápido, con las zapatillas mojadas, y se detiene delante de un **estante** lleno de cajas y botes.

—Aquí está la salsa de tomate: un **bote** cuesta un euro con ochenta. Los espaguetis están justo al lado, a un euro con veinte. Y el pan... —mira hacia el fondo— el pan está allá, junto a las servilletas.

En el mismo pasillo ves unas velas de cumpleaños colgadas de un gancho. Una luz del techo parpadea.
📖 el estante = shelf (en) · полка (ru) · Regal (de) | el bote = jar, tin (en) · банка (ru) · Dose, Glas (de)
🎲 Language check (A2): superado — ¿dónde está…? con el orden correcto y el artículo con el nombre del producto.
📝 Notas
• ✅ «¿Dónde está la salsa…?»: orden de la pregunta y género de «salsa» [ES-GEN-NOUN]

```yaml
turn: 2
game_time: "21:12"
rating: {cefr: A2, communicative: ok, note: "correct, simple; no articles with unspecified plural/mass nouns is right"}
correct:
  - {id: ES-GEN-NOUN, span: "la salsa"}
  - {id: ES-QUES-ORDER, span: "donde esta la salsa de tomate"}
  - {id: ES-ESTAR-LOC, span: "donde esta"}
new_words:
  - {lemma: estante, pos: noun, gender: m, gloss: {en: shelf, ru: полка, de: Regal}}
  - {lemma: bote, pos: noun, gender: m, gloss: {en: "jar, tin", ru: банка, de: "Dose, Glas"}}
check:
  {id: c1-ask-where, dc: A2, dc_eff: A2, result: pass, reason: "¿dónde está + artículo, orden correcto; sin extra idiomático", meters: {}}
opportunities:
  - {item: ES-GEN-NOUN, kind: grammar, outcome: correct}
  - {item: bote, kind: vocab, outcome: not_elicited, source: exposure}
difficulty: {input: 0, output: 0, change: null}
xp: 14
state:
  location: pasillo-1
  inventory: [celular, efectivo-20, cesta]
  meters: {patience: 4, budget: 4}
  flags: {cash: 20.00, diet_swapped: false, label_checked: false, discrepancy_caught: false, payment_route: none, item_replaced: false}
  goals: {interim: [encontrar-productos, resolver-faltante], final: pending}
  bonus: {polite-x3: "0/3", past-3: "0/3"}
  streak: 2
  xp_total: 15
```

## T03 · 2026-11-15T00:22

**Player:** Gracias Dani! Pongo la salsa, los espaguetis, el pan y las servilletas en la cesta. Veo las velas de cumpleanos, quiero las comprar tambien. Despues busco el queso y la lechuga.

**GM:**
Pones en la cesta la salsa (1,80 €), los espaguetis (1,20 €), el pan (1,10 €) y las servilletas (0,80 €). Cuando miras las velas, Dani sonríe: —Sí, puedes comprarlas: son las últimas del **gancho**. Una caja cuesta un euro con cincuenta. Las pones también.

—¿Queso y lechuga? —Dani se rasca la cabeza—. Eso está en el pasillo dos, en los **refrigeradores**. Yo también voy para allá.

Caminas detrás de él. El pasillo dos es más frío y más silencioso; solo se oye el zumbido de las puertas de vidrio, llenas de vapor. Dani abre una caja de yogures y empieza a llenar un estante.
📖 el gancho = hook (en) · крючок (ru) · Haken (de) | el refrigerador = fridge, refrigerated cabinet (en) · холодильник (ru) · Kühlschrank (de)
📝 Notas
• quiero las comprar → quiero comprarlas / las quiero comprar · posición del pronombre
• ✅ «la cesta» (¡recordaste la palabra!) y el género correcto en «la salsa, el pan, las servilletas, las velas» [ES-GEN-NOUN]

```yaml
turn: 3
game_time: "21:14"
rating: {cefr: A2+, communicative: ok, note: "list of actions, correct genders; one clitic-position error"}
errors:
  - {span: "quiero las comprar", fix: "quiero comprarlas / las quiero comprar", id: ES-PRON-CLIT-POS, type: grammar, sev: 2, shown: true, l1: ru-E13a}
correct:
  - {id: ES-GEN-NOUN, span: "la salsa, el pan, las servilletas, las velas"}
  - {id: ES-ART-FORM, span: "la cesta, los espaguetis"}
new_words:
  - {lemma: gancho, pos: noun, gender: m, gloss: {en: hook, ru: крючок, de: Haken}}
  - {lemma: refrigerador, pos: noun, gender: m, gloss: {en: "fridge, refrigerated cabinet", ru: холодильник, de: Kühlschrank}}
opportunities:
  - {item: ES-GEN-NOUN, kind: grammar, outcome: correct}
  - {item: cesta, kind: vocab, outcome: correct, source: unknown_reuse_immediate}
  - {item: ES-PRON-CLIT-POS, kind: grammar, outcome: incorrect}
difficulty: {input: 0, output: 0, change: null}
xp: 7
state:
  location: pasillo-2
  inventory: [celular, efectivo-20, cesta, salsa, espaguetis, pan, servilletas, velas]
  meters: {patience: 4, budget: 4}
  flags: {cash: 20.00, diet_swapped: false, label_checked: false, discrepancy_caught: false, payment_route: none, item_replaced: false}
  goals: {interim: [encontrar-productos, resolver-faltante], final: pending}
  bonus: {polite-x3: "0/3", past-3: "0/3"}
  streak: 3
  xp_total: 22
```

## T04 · 2026-11-15T00:23

**Player:** Perdona Dani, una amiga no puede comer lactosa. Tienen queso rallado sin lactosa? Lo necesito por la pasta de la fiesta.

**GM:**
—Para la pasta, claro —dice Dani, y deja la caja de yogures—. Mira, este **paquete** es el normal: dos euros con cuarenta. Si quieres uno que no tenga lactosa, es el de abajo, el de la **etiqueta** verde: tres con cuarenta. Sí, sí, seguro, ese es sin lactosa.

Se agacha, saca un paquete verde de la fila de abajo y te lo da. Pesa poco y tiene dibujos de pasta y de queso. Detrás de ti, una puerta de vidrio hace «clic» y se llena de vapor.

Al fondo del pasillo ves las lechugas, unos tomates en bolsa, botellas de agua y refrescos.
📖 la etiqueta = label (en) · этикетка (ru) · Etikett (de) | el paquete = pack, packet (en) · пачка, упаковка (ru) · Packung (de)
🎲 Language check (B1-): superado — dijiste quién no puede comer qué, pediste una versión sin lactosa y fuiste cortés.
📝 Notas
• por la pasta → para la pasta · por/para (finalidad)
• ✅ «queso rallado» (palabra de la lista) y «Lo necesito» (pronombre bien colocado)

```yaml
turn: 4
game_time: "21:16"
rating: {cefr: B1-, communicative: ok, note: "three connected sentences; clear explanation of the diet need; one por/para slip"}
errors:
  - {span: "por la pasta", fix: "para la pasta", id: ES-PREP-PARA, type: grammar, sev: 2, shown: true, l1: ru-E3}
correct:
  - {id: ES-MOD-PODER, span: "no puede comer lactosa"}
  - {id: ES-PRON-DO, span: "Lo necesito"}
new_words:
  - {lemma: etiqueta, pos: noun, gender: f, gloss: {en: label, ru: этикетка, de: Etikett}}
  - {lemma: paquete, pos: noun, gender: m, gloss: {en: "pack, packet", ru: "пачка, упаковка", de: Packung}}
check:
  {id: c4-diet-need, dc: B1-, dc_eff: B1-, result: pass, reason: "named who cannot eat what, asked for a version without lactose, polite; por/para slip does not touch the requires", meters: {}}
opportunities:
  - {item: ES-PREP-PARA, kind: grammar, outcome: incorrect}
  - {item: queso rallado, kind: vocab, outcome: correct}
  - {item: ES-SUBJ-REL, kind: grammar, outcome: not_elicited, source: exposure}
  - {item: etiqueta, kind: vocab, outcome: not_elicited, source: exposure}
difficulty: {input: 0, output: 0, change: null}
xp: 14
state:
  location: pasillo-2
  inventory: [celular, efectivo-20, cesta, salsa, espaguetis, pan, servilletas, velas, queso-en-la-mano]
  meters: {patience: 4, budget: 4}
  flags: {cash: 20.00, diet_swapped: pending, cheese_in_hand: "verde, fila sin lactosa, 3.40", label_checked: false, discrepancy_caught: false, payment_route: none, item_replaced: false}
  goals: {interim: [encontrar-productos, resolver-faltante], final: pending}
  bonus: {polite-x3: "0/3", past-3: "0/3"}
  streak: 4
  xp_total: 36
```

## L04.1 · 2026-11-15T00:24 · lookup (after T04)

**Player:** ?(sin lactosa)   _(first line of the T05 message; the action on the next line is logged as T05)_

**GM:**
📚 **sin lactosa**
• = lactose-free (en) · без лактозы (ru) · laktosefrei (de)
• Expresión: preposición «sin» (= sin, without) + «la lactosa» (f.). Registro neutro; es el texto típico de las etiquetas. Lo contrario: «con lactosa».
• Aquí: un queso hecho sin lactosa, apto para quien no la tolera. En otros países también: «deslactosado» (México, Colombia), «libre de lactosa».
• Ejemplos: «Busco leche sin lactosa.» (I'm looking for lactose-free milk.) · «Este yogur es sin lactosa.» (This yoghurt is lactose-free.)

```yaml
event: lookup
kind: phrase
expr: "sin lactosa"
gloss: {en: lactose-free, ru: "без лактозы", de: laktosefrei}
id: null
note: "confirmation lookup — the player had produced the phrase correctly at T04"
```

## T05 · 2026-11-15T00:24

**Player:** ?(sin lactosa)
Ok, cojo este queso, un lechuga, los tomates, el agua y el refresco. Ahora busco el pastel, pero no lo veo.

**GM:**
Pones en la cesta el queso verde (3,40 €), una lechuga (1,30 €), los tomates en bolsa, un kilo por 2,40 €, el agua (0,80 €) y el refresco de dos litros (2,20 €). La cesta ya pesa bastante.

Entonces buscas el pastel. En el refrigerador de la esquina hay un estante grande con luz azul... pero está vacío. Solo ves un papel pegado en el vidrio: «**AGOTADO**». Debajo, alguien dibujó una cara triste.

—Uy... —dice Dani, mirando el estante.

En tu celular, otro mensaje de Marta: «¿Ya tienes el pastel? ¡Elena llega a las diez!»
📖 agotado = sold out, out of stock (en) · распродан, закончился (ru) · ausverkauft (de)
📝 Notas
• un lechuga → una lechuga · género (la lechuga)
• ✅ «el agua» (¡con «el»!) y «no lo veo» (pronombre bien colocado)

```yaml
turn: 5
game_time: "21:18"
rating: {cefr: A2+, communicative: ok, note: "list of actions; one gender slip; 'cojo' is Spain usage (sev 0)"}
errors:
  - {span: "un lechuga", fix: "una lechuga", id: ES-GEN-NOUN, type: grammar, sev: 2, shown: true, l1: ru-S1a}
  - {span: "cojo", fix: "tomo", id: ES-REG-COLLOQ, type: lexical, sev: 0, shown: false}
correct:
  - {id: ES-GEN-EXC, span: "el agua"}
  - {id: ES-PRON-DO, span: "no lo veo"}
new_words:
  - {lemma: agotado, pos: adj, gloss: {en: "sold out, out of stock", ru: "распродан, закончился", de: ausverkauft}}
opportunities:
  - {item: ES-GEN-NOUN, kind: grammar, outcome: incorrect}
  - {item: agotado, kind: vocab, outcome: not_elicited, source: exposure}
difficulty: {input: 0, output: 0, change: null}
xp: 1
state:
  location: pasillo-2
  inventory: [celular, efectivo-20, cesta, salsa, espaguetis, pan, servilletas, velas, queso-sin-lactosa, lechuga, tomates-1kg, agua, refresco]
  meters: {patience: 4, budget: 3}
  flags: {cash: 20.00, diet_swapped: true, label_checked: false, discrepancy_caught: false, payment_route: none, item_replaced: false, pastel: agotado}
  goals: {interim: [encontrar-productos, resolver-faltante], final: pending}
  bonus: {polite-x3: "0/3", past-3: "0/3"}
  streak: 5
  xp_total: 37
```

## T06 · 2026-11-15T00:25

**Player:** Dani, el pastel esta agotado y lo necesito para un cumpleanos sorpresa. Puedes mirar si queda alguno en el almacen, o que me recomiendas?

**GM:**
Dani te mira, sorprendido: —Tienes razón, aquí no queda ninguno. Ayer estuvo aquí el **repartidor**, pero no trajo pasteles. —Se queda pensando un momento—. Espera, creo que en el almacén hay uno. Voy a ver, no te muevas.

Desaparece por una puerta con un cartel: «Solo personal». Pasan dos minutos. Se oye caer una caja y una voz lenta y lejana: «¿Quién anda ahí?». Por fin Dani vuelve con un pastel pequeño de chocolate. La caja tiene una esquina **abollada**.

—Está un poco golpeado, pero por dentro está perfecto —dice—. Cuesta nueve con cincuenta. Y ojo: hoy en la caja es solo efectivo.
📖 el repartidor = delivery driver (en) · курьер, развозчик (ru) · Lieferant (de) | abollado = dented (en) · помятый (ru) · eingedellt (de)
🎲 Language check (B1-): ¡crítico! — dijiste la necesidad y la finalidad, pediste mirar en el almacén y pediste una recomendación; «si queda alguno» suena muy natural.
📝 Notas
• ✅ «para un cumpleaños sorpresa» (para = finalidad) [ES-PREP-PARA] · «si queda alguno en el almacén» (pregunta indirecta) · «agotado»
• Dificultad: +1 ↑ (desde el próximo turno: narración un poco más rápida)
🎯 Bonus: (1) tres peticiones con fórmula cortés (quisiera, ¿podría…?, ¿me pone…?) 0/3 · (2) cuenta lo que pasó, tres frases en pasado 0/3

```yaml
turn: 6
game_time: "21:21"
rating: {cefr: B1, communicative: ok, note: "error-free; indirect question with si, purpose with para, natural 'queda alguno'"}
correct:
  - {id: ES-PREP-PARA, span: "para un cumpleanos sorpresa"}
  - {id: ES-QUES-INDIR, span: "mirar si queda alguno en el almacen"}
  - {id: ES-ESTAR-STATE, span: "el pastel esta agotado"}
new_words:
  - {lemma: repartidor, pos: noun, gender: m, gloss: {en: "delivery driver", ru: "курьер, развозчик", de: Lieferant}}
  - {lemma: abollado, pos: adj, gloss: {en: dented, ru: помятый, de: eingedellt}}
check:
  {id: c5-missing-alternative, dc: B1-, dc_eff: B1-, result: critical, reason: "need + purpose, asks someone to check storage + asks recommendation, no error >=2, idiomatic 'si queda alguno'", meters: {}, bonus: "Dani fetches the dented pastel (9.50) and warns: cash only"}
opportunities:
  - {item: ES-PREP-PARA, kind: grammar, outcome: correct}
  - {item: agotado, kind: vocab, outcome: correct}
  - {item: ES-SUBJ-REL, kind: grammar, outcome: not_elicited}
difficulty: {input: 1, output: 1, change: "+1 auto"}   # effective from T07; T06 check used dial 0
xp: 27
state:
  location: pasillo-2
  inventory: [celular, efectivo-20, cesta, salsa, espaguetis, pan, servilletas, velas, queso-sin-lactosa, lechuga, tomates-1kg, agua, refresco]
  meters: {patience: 4, budget: 3}
  flags: {cash: 20.00, diet_swapped: true, label_checked: false, discrepancy_caught: false, payment_route: none, item_replaced: false, pastel: "abollado 9.50, in Dani's hands"}
  goals: {interim: [encontrar-productos, resolver-faltante], final: pending}
  bonus: {polite-x3: "0/3", past-3: "0/3"}
  streak: 6
  xp_total: 64
```

## L06.1 · 2026-11-15T00:26 · lookup (after T06)

**Player:** ?(por que "estuvo" y no "estaba"?)

**GM:**
📚 **«estuvo» y no «estaba»** [ES-PRETIMP-CONTR]
• La frase de Dani: «Ayer estuvo aquí el repartidor». «Estuvo» = pretérito; «estaba» = imperfecto.
• Regla corta: el **pretérito** cuenta un hecho terminado y limitado en el tiempo (aquí: una visita que ya acabó, con «ayer»). El **imperfecto** describe una situación de fondo, sin principio ni fin claros.
• Compara: «Ayer **estuvo** aquí el repartidor» (vino, se fue) · «Cuando llegué, el repartidor **estaba** aquí» (era la situación en ese momento).
• Truco para hablantes de ruso: en ruso «был» sirve para los dos casos; en español pregunta: ¿el hecho está terminado y limitado (ayer, una vez, dos horas)? → pretérito. ¿Es una descripción o un fondo? → imperfecto.
• (en) «estuvo» = was (a completed visit) · «estaba» = was (ongoing background).

```yaml
event: lookup
kind: grammar
expr: "estuvo vs estaba"
gloss: {en: "was (completed) vs was (ongoing)", ru: "был (завершённо) vs был (фон)", de: "war (abgeschlossen) vs war (andauernd)"}
id: ES-PRETIMP-CONTR
```

## T07 · 2026-11-15T00:27

**Player:** Vale, gracias Dani! Tomo el pastel aunque esta abollado, es para una sorpresa. Ahora voy a la caja, la caja es al fondo y quedan pocos minutos.

**GM:**
Dani te pone el pastel en las manos con mucho cuidado. —Suerte con la fiesta —dice, y vuelve a sus yogures.

Es verdad: la caja está al fondo de la tienda, detrás de un plástico transparente, entre revistas y chicles. Rosa, la cajera, escribe algo en un papel con cara de cansancio. Delante de ti hay solo una persona: la señora del paraguas, con una botella de leche y un paquete de galletas. Sobre el **mostrador**, una luz roja parpadea en el **terminal**. El reloj de la pared marca las 21:23.

La señora se da la vuelta y te mira con interés: —¿Es una fiesta, cariño? ¿Para quién es? ¿Van a ser muchos?
📖 el mostrador = counter (en) · прилавок (ru) · Theke, Ladentisch (de) | el terminal = (card) payment terminal (en) · платёжный терминал (ru) · Kartenterminal (de)
📝 Notas
• la caja es al fondo → la caja está al fondo · ser/estar (ubicación)
• ✅ «es para una sorpresa» (para = finalidad) [ES-PREP-PARA]

```yaml
turn: 7
game_time: "21:23"
rating: {cefr: B1, communicative: ok, note: "aunque + indicative, purpose with para; one ser/estar location slip"}
errors:
  - {span: "la caja es al fondo", fix: "la caja está al fondo", id: ES-ESTAR-LOC, type: grammar, sev: 2, shown: true, l1: ru-E2b}
  - {span: "Vale", fix: "De acuerdo / Bueno", id: ES-REG-COLLOQ, type: lexical, sev: 0, shown: false}
correct:
  - {id: ES-PREP-PARA, span: "es para una sorpresa"}
  - {id: ES-CONN-CONTR, span: "aunque esta abollado"}
  - {id: ES-DET-QUANT, span: "pocos minutos"}
new_words:
  - {lemma: mostrador, pos: noun, gender: m, gloss: {en: counter, ru: прилавок, de: "Theke, Ladentisch"}}
  - {lemma: terminal, pos: noun, gender: m, gloss: {en: "(card) payment terminal", ru: "платёжный терминал", de: Kartenterminal}}
opportunities:
  - {item: ES-PREP-PARA, kind: grammar, outcome: correct}
  - {item: ES-ESTAR-LOC, kind: grammar, outcome: incorrect}
difficulty: {input: 1, output: 1, change: null}
xp: 4
state:
  location: caja
  inventory: [celular, efectivo-20, cesta, salsa, espaguetis, pan, servilletas, velas, queso-sin-lactosa, lechuga, tomates-1kg, agua, refresco, pastel-abollado]
  meters: {patience: 4, budget: 3}
  flags: {cash: 20.00, diet_swapped: true, label_checked: false, discrepancy_caught: false, payment_route: none, item_replaced: false, basket_shelf: 26.00, rosa_closing_warning: false}
  goals: {interim: [encontrar-productos, resolver-faltante], final: pending}
  bonus: {polite-x3: "0/3", past-3: "0/3"}
  streak: 7
  xp_total: 68
```

## E07.1 · 2026-11-15T00:27 · status (after T07)

**Player:** !status

**GM:**
📊 **Estado** (después de T07 · 21:23)
• 📍 Lugar: la caja, al fondo del autoservicio.
• 🎒 En la cesta: salsa de tomate, espaguetis, pan, servilletas, velas, queso rallado sin lactosa, lechuga, tomates (1 kg), agua, refresco y el pastel abollado. En el bolsillo: tu celular y 20 € en efectivo.
• 😠 Paciencia ▮▮▮▮▯ (4/5) · 💶 Presupuesto ▮▮▮▯▯ (3/5)
• 🎯 Meta final: salir antes de las 22:00 con todo, sin nada roto ni caducado y sin pasar de 30 €.
• Metas intermedias: ✔ encontrar los productos de la lista (11/11) · ✔ resolver lo que faltaba (el pastel) · el resto: aún por descubrir.
• ⭐ Bonus visibles: (1) tres peticiones con fórmula cortés 0/3 · (2) tres frases en pasado sobre lo que pasó 0/3
• Dificultad: entrada +1 · salida +1 (ajuste automático desde T06) · ⭐ 68 XP · 🔥 racha 7
• Ajustes: guía 1 · scaffold off · modo player · variedad latam-neutral · acentos lenient · explicaciones en español · traducción en inglés · glosas en/ru/de · recasts on · longitud ~15 turnos.

```yaml
event: status
note: "time frozen; no secrets shown (hidden interim goals and targets omitted)"
```

## T08 · 2026-11-15T00:28

**Player:** Si senora, es una fiesta sorpresa para mi amiga Elena y vamos a ser mucho gente. Marta hablo con la cajera ayer y ella dijo que la tienda abre hasta las diez. Senora, necesito bolsa, por favor.

**GM:**
—¡Una fiesta sorpresa! ¡Qué bonito! —dice Pilar, con los ojos brillantes—. Yo hice una para mi nieto: veinte niños, un **payaso** perdido en el jardín y el pastel en el suelo antes de las velas. ¡Qué desastre!

Rosa cobra a Pilar y suspira. —Dígame. Ponga la cesta aquí, por favor. ¿Una bolsa? Son veinte céntimos. —Pasa tus productos por el lector, uno por uno—. Cerramos a las diez.

En la **pantalla** ves: «Salsa de tomate … 2,80 €». Pilar, a tu lado, **frunce el ceño**: —Ese bote costaba menos, ¿no? —Rosa levanta la vista—: Son veintiséis con veinte. Solo efectivo.
📖 el payaso = clown (en) · клоун (ru) · Clown (de) | la pantalla = screen (en) · экран (ru) · Bildschirm (de) | fruncir el ceño = to frown (en) · хмуриться (ru) · die Stirn runzeln (de)
📝 Notas
• mucho gente → mucha gente · concordancia («gente» es femenino)
• necesito bolsa → necesito una bolsa · artículo
• ✅ «ella dijo» (pretérito irregular) [ES-PRET-IRR] · «para mi amiga» [ES-PREP-PARA]

```yaml
turn: 8
game_time: "21:25"
rating: {cefr: B1-, communicative: ok, note: "answers Pilar, reports what Marta said (hablo = habló, context decides); two minor slips"}
errors:
  - {span: "mucho gente", fix: "mucha gente", id: ES-DET-QUANT, type: grammar, sev: 2, shown: true, l1: ru-S1a}
  - {span: "necesito bolsa", fix: "necesito una bolsa", id: ES-ART-FORM, type: grammar, sev: 1, shown: true, l1: ru-E1a}
  - {span: "ella dijo que la tienda abre", fix: "ella dijo que la tienda abre (still true: no backshift needed)", id: ES-IND-STMT, type: grammar, sev: 0, shown: false, l1: ru-E20}
correct:
  - {id: ES-PRET-IRR, span: "ella dijo"}
  - {id: ES-PREP-PARA, span: "para mi amiga Elena"}
  - {id: ES-PRET-IND, span: "Marta hablo [habló] con la cajera ayer"}
new_words:
  - {lemma: payaso, pos: noun, gender: m, gloss: {en: clown, ru: клоун, de: Clown}}
  - {lemma: pantalla, pos: noun, gender: f, gloss: {en: screen, ru: экран, de: Bildschirm}}
  - {lemma: fruncir el ceño, pos: phrase, gloss: {en: "to frown", ru: хмуриться, de: "die Stirn runzeln"}}
opportunities:
  - {item: ES-PRET-IRR, kind: grammar, outcome: correct}
  - {item: ES-PREP-PARA, kind: grammar, outcome: correct}
  - {item: ES-DET-QUANT, kind: grammar, outcome: incorrect}
  - {item: ES-ART-FORM, kind: grammar, outcome: incorrect}
  - {item: cesta, kind: vocab, outcome: not_elicited, source: lookup_recall_exposure}
  - {item: cobrar, kind: vocab, outcome: not_elicited, source: exposure}
  - {item: bolsa, kind: vocab, outcome: correct}
difficulty: {input: 1, output: 1, change: null}
xp: 7
state:
  location: caja
  inventory: [celular, efectivo-20, cesta, salsa, espaguetis, pan, servilletas, velas, queso-sin-lactosa, lechuga, tomates-1kg, agua, refresco, pastel-abollado, bolsa]
  meters: {patience: 5, budget: 2}
  flags: {cash: 20.00, diet_swapped: true, label_checked: false, discrepancy_caught: false, payment_route: none, item_replaced: false, till_total: 26.20, rosa_closing_warning: true, rosa_usted_bonus_used: true, pilar_hint_given: rung2}
  goals: {interim: [pagar], final: pending}
  bonus: {polite-x3: "0/3", past-3: "0/3"}
  streak: 8
  xp_total: 75
```

## L08.1 · 2026-11-15T00:28 · lookup (after T08)

**Player:** !translate

**GM:**
🌐 **Translation (en) of the last narration (T08):**
“A surprise party! How lovely!” says Pilar, her eyes shining. “I threw one for my grandson: twenty children, a clown lost in the garden and the cake on the floor before the candles. What a disaster!”

Rosa rings Pilar up and sighs. “Go ahead.” / “Put the basket here, please. A bag? That's twenty cents.” She runs your items through the scanner, one by one. “We close at ten.”

On the screen you see: “Tomato sauce … €2.80”. Pilar, next to you, frowns: “That jar was cheaper, wasn't it?” Rosa looks up: “That's twenty-six twenty. Cash only.”

```yaml
event: lookup
kind: translate
expr: "last narration (T08)"
gloss: null
id: null
```

## T09 · 2026-11-15T00:29

**Player:** Sorry, I only have twenty euros in cash and the terminal is not working. Can I pay with my phone somehow?

**GM:**
Rosa te mira sin entender y levanta una ceja. —¿Cómo? No le entiendo, ¿eh? —dice—. Solo efectivo, ya lo dice el cartel. —Golpea con un dedo la luz roja del terminal, que sigue parpadeando.

Detrás de ti, Pilar se inclina y baja la voz: —Cariño, don Manuel, el **dueño**, acepta el celular. Tiene un código QR debajo del mostrador. Dile a Rosa que llame a don Manuel.

El reloj de la pared marca las 21:26. Rosa no deja de mirarlo.
💬 En español: «Perdone, solo tengo veinte euros en efectivo y el terminal no funciona. ¿Podría pagar con el celular?»
📖 en efectivo = in cash (en) · наличными (ru) · bar (de) | no funciona = doesn't work (en) · не работает (ru) · funktioniert nicht (de) | pagar con el celular = to pay by phone (en) · платить телефоном (ru) · mit dem Handy bezahlen (de) | el dueño = owner (en) · владелец (ru) · Besitzer (de)
🎲 Language check (B1+): fallado — el mensaje estaba entero en inglés y no se cumple ningún requisito. Puedes intentarlo otra vez en español (un reintento).
📝 Notas
• Mensaje en inglés: la versión en español está arriba (💬); en el próximo turno inténtalo con tus propias palabras.

```yaml
turn: 9
game_time: "21:26"
rating: {cefr: null, communicative: fail, note: "whole message in English; the request itself was well formed"}
unknown:
  - {l1_text: "I only have twenty euros in cash", lang: en, es: "solo tengo veinte euros en efectivo", lemma: efectivo, pos: noun, gender: m}
  - {l1_text: "the terminal is not working", lang: en, es: "el terminal no funciona", lemma: funcionar, pos: verb}
  - {l1_text: "Can I pay with my phone", lang: en, es: "¿Podría pagar con el celular?", lemma: pagar, pos: verb}
new_words:
  - {lemma: dueño, pos: noun, gender: m, gloss: {en: owner, ru: владелец, de: Besitzer}}
check:
  {id: c6-cash-only, dc: B1, dc_eff: B1+, result: fail, reason: "message entirely in English: no polite formula, no alternative, no problem stated in Spanish", meters: {patience: -1}}
opportunities:
  - {item: ES-REG-REQ2, kind: grammar, outcome: avoided}
  - {item: efectivo, kind: vocab, outcome: avoided}
  - {item: ES-SUBJ-PRES, kind: grammar, outcome: not_elicited, source: exposure}
difficulty: {input: 1, output: 1, change: null}
xp: 0
state:
  location: caja
  inventory: [celular, efectivo-20, cesta, salsa, espaguetis, pan, servilletas, velas, queso-sin-lactosa, lechuga, tomates-1kg, agua, refresco, pastel-abollado, bolsa]
  meters: {patience: 4, budget: 2}
  flags: {cash: 20.00, diet_swapped: true, label_checked: false, discrepancy_caught: false, payment_route: none, item_replaced: false, till_total: 26.20, c6_retry_available: true, pilar_hint_given: "QR/Manuel"}
  goals: {interim: [pagar], final: pending}
  bonus: {polite-x3: "0/3", past-3: "0/3"}
  streak: 0
  xp_total: 75
```

## T10 · 2026-11-15T00:30

**Player:** Perdone senora, tengo la problema: solo tengo veinte euros y el terminal no funciona. Quiero que usted llama al dueno, creo que el acepta el movil.

**GM:**
Rosa **suspira** y asiente despacio. —Un momento, por favor. —Toma el teléfono de la pared y marca un número—. Don Manuel, necesito que venga a la caja. Otra vez el terminal... Sí, hay una persona con veinte euros... Sí, ahora mismo.

Pilar, a tu lado, sonríe como si lo supiera todo. Pasan dos minutos largos; el reloj marca las 21:28. Entonces la puerta de «Solo personal» se abre y sale un señor de unos sesenta años, con un **chaleco** de lana y una calculadora en la mano. Es don Manuel.

—Buenas noches —dice con voz lenta y amable—. Me dicen que hay un problema con el pago. ¿En qué puedo ayudarle?
📖 suspirar = to sigh (en) · вздыхать (ru) · seufzen (de) | el chaleco = waistcoat, vest (en) · жилет (ru) · Weste (de)
🎲 Language check (B1+): parcial — se entiende todo y propones una solución (el dueño, el celular), pero falta una fórmula cortés para pedir (¿podría…?, ¿sería posible…?). Paciencia −1.
📝 Notas
• tengo la problema → tengo un problema · género («el problema» es masculino)
• Quiero que usted llama → Quiero que usted llame · subjuntivo
• «Quiero que…» suena muy directo con una desconocida: mejor «¿Podría llamar a don Manuel, por favor?» · cortesía
• Dificultad: 0 ↓ (ajuste automático desde el próximo turno)

```yaml
turn: 10
game_time: "21:28"
rating: {cefr: B1-, communicative: ok, note: "retry after the English turn; subordinate attempt with que + subjunctive (wrong mood); blunt register"}
errors:
  - {span: "la problema", fix: "un problema", id: ES-GEN-EXC, type: grammar, sev: 2, shown: true, l1: ru-S1b}
  - {span: "Quiero que usted llama", fix: "Quiero que usted llame", id: ES-SUBJ-PRES, type: grammar, sev: 2, shown: true, l1: ru-E8a}
  - {span: "Quiero que usted llama al dueno", fix: "¿Podría llamar al dueño, por favor?", id: ES-REG-REQ2, type: register, sev: 1, shown: true, l1: ru-E16c}
  - {span: "movil", fix: "celular", id: ES-REG-COLLOQ, type: lexical, sev: 0, shown: false}
correct:
  - {id: ES-REG-USTED, span: "Perdone senora ... usted"}
  - {id: ES-PREP-PERS, span: "llama al dueno"}
  - {id: ES-DISC-OPINION, span: "creo que el acepta"}
  - {id: ES-NUM-CARD, span: "veinte euros"}
new_words:
  - {lemma: suspirar, pos: verb, gloss: {en: "to sigh", ru: вздыхать, de: seufzen}}
  - {lemma: chaleco, pos: noun, gender: m, gloss: {en: "waistcoat, vest", ru: жилет, de: Weste}}
check:
  {id: c6-cash-only, dc: B1, dc_eff: B1+, result: partial, reason: "named the alternative (dueño/celular) and stated the problem; polite formula missing", meters: {patience: -1}, retry_of: T09}
opportunities:
  - {item: ES-REG-REQ2, kind: grammar, outcome: avoided}
  - {item: ES-SUBJ-PRES, kind: grammar, outcome: incorrect, source: exposure_T09}
  - {item: ES-GEN-EXC, kind: grammar, outcome: incorrect}
  - {item: ES-PREP-PERS, kind: grammar, outcome: correct}
  - {item: efectivo, kind: vocab, outcome: avoided, source: recall_after_T09}
difficulty: {input: 0, output: 0, change: "-1 auto"}   # effective from T11; trigger: >=3 unknowns in the last 2 turns (T09 had 3)
xp: 6
state:
  location: caja
  inventory: [celular, efectivo-20, cesta, salsa, espaguetis, pan, servilletas, velas, queso-sin-lactosa, lechuga, tomates-1kg, agua, refresco, pastel-abollado, bolsa]
  meters: {patience: 3, budget: 2}
  flags: {cash: 20.00, diet_swapped: true, label_checked: false, discrepancy_caught: false, payment_route: A, item_replaced: false, till_total: 26.20, manuel_at_till: true}
  goals: {interim: [pagar], final: pending}
  bonus: {polite-x3: "0/3", past-3: "0/3"}
  streak: 1
  xp_total: 81
```

## T11 · 2026-11-15T00:31

**Player:** Buenas noches senor, gracias por venir. Quisiera pagar con el celular, pero antes: en la etiqueta pone uno ochenta y actualmente me ha cobrado dos ochenta. Podria revisarlo, por favor?

**GM:**
Don Manuel levanta las cejas y sonríe despacio. —Con mucho gusto. Vamos a ver ese precio. —Se acerca a la pantalla, se pone las gafas y busca el bote de salsa—. Tiene usted razón: en el estante dice uno con ochenta y aquí dos con ochenta. Perdone, el sistema cobra mal ese bote desde ayer. Rosa, **corrija** el precio, por favor.

Rosa toca la pantalla y el total cambia: «25,20 €». Don Manuel saca de debajo del mostrador una tarjeta con un código QR. —Veinte euros en efectivo, y los cinco con veinte con su celular. ¿Podría **escanear** este código?

Pilar aplaude despacio: —¡Bien dicho, cariño!
📖 corregir = to correct, fix (en) · исправлять (ru) · korrigieren (de) | escanear = to scan (en) · сканировать (ru) · scannen (de)
🎲 Language check (B1+): superado — cortesía, dijiste la diferencia (en la etiqueta pone… / me ha cobrado…) y pediste revisarlo. Presupuesto +1.
📝 Notas
• actualmente → en realidad · falso amigo («actualmente» = hoy en día, no «actually»)
• ✅ «Quisiera pagar…» y «¿Podría revisarlo…?» [ES-REG-REQ2] · «me ha cobrado» [ES-PERF-FORM]
🎯 Bonus: (1) peticiones con fórmula cortés 2/3 · (2) frases en pasado sobre lo que pasó 0/3

```yaml
turn: 11
game_time: "21:30"
rating: {cefr: B1+, communicative: ok, note: "formal register, two polite formulas, present perfect for the complaint; one false friend"}
errors:
  - {span: "actualmente", fix: "en realidad", id: ES-LEX-FALSEF, type: lexical, sev: 1, shown: true, l1: ru-S8b}
correct:
  - {id: ES-REG-REQ2, span: "Quisiera pagar con el celular"}
  - {id: ES-REG-REQ2, span: "Podria revisarlo, por favor"}
  - {id: ES-PERF-FORM, span: "me ha cobrado"}
  - {id: ES-PRON-CLIT-POS, span: "revisarlo"}
  - {id: ES-CONN-CONTR, span: "pero antes"}
new_words:
  - {lemma: corregir, pos: verb, gloss: {en: "to correct, fix", ru: исправлять, de: korrigieren}}
  - {lemma: escanear, pos: verb, gloss: {en: "to scan", ru: сканировать, de: scannen}}
check:
  {id: c7-price-error, dc: B1+, dc_eff: B1+, result: pass, reason: "polite attention, stated mismatch (pone / me ha cobrado), asked to check", meters: {budget: +1}}
opportunities:
  - {item: ES-REG-REQ2, kind: grammar, outcome: correct}
  - {item: ES-REG-REQ2, kind: grammar, outcome: correct}
  - {item: cobrar, kind: vocab, outcome: correct}
  - {item: etiqueta, kind: vocab, outcome: correct}
  - {item: efectivo, kind: vocab, outcome: not_elicited, source: recall_exposure_manuel}
difficulty: {input: 0, output: 0, change: null}
xp: 17
state:
  location: caja
  inventory: [celular, efectivo-20, cesta, salsa, espaguetis, pan, servilletas, velas, queso-sin-lactosa, lechuga, tomates-1kg, agua, refresco, pastel-abollado, bolsa]
  meters: {patience: 3, budget: 3}
  flags: {cash: 20.00, diet_swapped: true, label_checked: false, discrepancy_caught: true, payment_route: A, item_replaced: false, till_total: 25.20, manuel_at_till: true}
  goals: {interim: [pagar], final: pending}
  bonus: {polite-x3: "2/3", past-3: "0/3"}
  streak: 2
  xp_total: 98
```

## T12 · 2026-11-15T00:32

**Player:** Aqui tiene los veinte euros, y ahora escaneo el codigo con el celular. Rosa, el recibo, dame lo por favor. Muchas gracias a todos!

**GM:**
Das a Rosa los veinte euros. Con el celular escaneas el código QR de don Manuel, y la pantalla dice: «Pago recibido: 5,20 €». —Aquí lo tiene —dice Rosa, cansada, y te da el **recibo**. La impresora hace mucho ruido—. Cierre la bolsa, que llueve.

Don Manuel inclina la cabeza: —Que tenga buena noche. Y feliz cumpleaños a su amiga.

Sales con la bolsa. La puerta se atasca otra vez y por fin se abre. Afuera llueve menos, pero hace frío. Tu celular vibra: «¿Has mirado la etiqueta de atrás del queso? ¡Ana no puede tomar nada de lactosa!» —Marta.
📖 el recibo = receipt (en) · чек, квитанция (ru) · Quittung, Beleg (de)
📝 Notas
• dame lo → démelo (o mejor: «¿Me da el recibo, por favor?») · imperativo con pronombre
• dame → démelo / ¿me da…? · tú/usted (con la cajera: usted)
• ✅ «Aquí tiene los veinte euros» (usted ✔) [ES-REG-USTED]

```yaml
turn: 12
game_time: "21:33"
rating: {cefr: A2+, communicative: ok, note: "formulaic payment exchange; tú/usted slip with the cashier; clitic with imperative"}
errors:
  - {span: "dame lo", fix: "démelo", id: ES-IMP-CLIT, type: grammar, sev: 2, shown: true, l1: ru-E13a}
  - {span: "dame", fix: "¿me da…? / démelo", id: ES-REG-USTED, type: register, sev: 1, shown: true, l1: ru-E16a}
correct:
  - {id: ES-REG-USTED, span: "Aqui tiene los veinte euros"}
  - {id: ES-REG-GREET, span: "Muchas gracias a todos"}
new_words:
  - {lemma: recibo, pos: noun, gender: m, gloss: {en: receipt, ru: "чек, квитанция", de: "Quittung, Beleg"}}
opportunities:
  - {item: ES-IMP-CLIT, kind: grammar, outcome: incorrect}
  - {item: ES-REG-USTED, kind: grammar, outcome: incorrect}
  - {item: recibo, kind: vocab, outcome: correct}
  - {item: ES-SUBJ-PRES, kind: grammar, outcome: not_elicited, source: exposure_manuel}
difficulty: {input: 0, output: 0, change: null}
xp: 1
state:
  location: puerta
  inventory: [celular, bolsa-con-compras, recibo]
  meters: {patience: 2, budget: 3}
  flags: {cash: 0.00, diet_swapped: true, label_checked: false, discrepancy_caught: true, payment_route: A, paid: "20.00 cash + 5.20 QR", item_replaced: false, rosa_bare_imperative: "P-1"}
  goals: {interim: [revisar-compra], final: pending}
  bonus: {polite-x3: "2/3", past-3: "0/3"}
  streak: 3
  xp_total: 99
```

## T13 · 2026-11-15T00:33

**Player:** Marta tiene razon. Voy a leer la etiqueta de atras del queso y tambien el recibo.

**GM:**
Te metes bajo el techo de la entrada, lejos de la lluvia, y das la vuelta al paquete de queso. Detrás, en letras muy pequeñas, lees: «**Ingredientes**: leche de vaca, sal, fermentos. **Contiene** leche (lactosa).» En el frente no dice «sin lactosa» en ninguna parte; ese letrero estaba solo en la estantería.

Después miras el recibo. Está mojado en una esquina: «Espaguetis 1,20 · Salsa 1,80 · Pan 1,10 · Servilletas 0,80 · Velas 1,50 · Queso rallado 2,40 · Lechuga 1,30 · Tomates 2,40 · Agua 0,80 · Refresco 2,20 · Pastel 9,50 · Bolsa 0,20 · TOTAL 25,20 €».

Son las 21:35. La tienda cierra a las 22:00 y dentro la luz sigue encendida.
📖 los ingredientes = ingredients (en) · ингредиенты, состав (ru) · Zutaten (de) | contener = to contain (en) · содержать (ru) · enthalten (de)
📝 Notas
• ✅ «la etiqueta de atrás» (palabra de la lista) y «tiene razón» (expresión con tener)

```yaml
turn: 13
game_time: "21:35"
rating: {cefr: A2, communicative: ok, note: "short and correct; reads the label and the receipt"}
correct:
  - {id: ES-LEX-TENER, span: "Marta tiene razon"}
  - {id: ES-PER-IR-A, span: "Voy a leer"}
  - {id: ES-GEN-NOUN, span: "la etiqueta"}
new_words:
  - {lemma: ingredientes, pos: noun, gender: m, gloss: {en: ingredients, ru: "ингредиенты, состав", de: Zutaten}}
  - {lemma: contener, pos: verb, gloss: {en: "to contain", ru: содержать, de: enthalten}}
opportunities:
  - {item: etiqueta, kind: vocab, outcome: correct}
  - {item: ES-GEN-NOUN, kind: grammar, outcome: correct}
difficulty: {input: 0, output: 0, change: null}
xp: 7
state:
  location: puerta
  inventory: [celular, bolsa-con-compras, recibo]
  meters: {patience: 2, budget: 3}
  flags: {cash: 0.00, diet_swapped: true, label_checked: true, discrepancy_caught: true, payment_route: A, paid: "20.00 cash + 5.20 QR", item_replaced: false, receipt_clue_shown: "queso rallado 2,40"}
  goals: {interim: [cambiar-queso], final: pending}
  bonus: {polite-x3: "2/3", past-3: "0/3"}
  streak: 4
  xp_total: 106
```

## E13.1 · 2026-11-15T00:34 · hint (after T13)

**Player:** !hint

**GM:**
💡 **Pista** (el tiempo sigue parado)
• La etiqueta de atrás y el letrero de la estantería dicen cosas distintas, y Ana no puede tomar lactosa. Tienes el recibo en la mano y la tienda todavía está abierta: ¿quién puede arreglar esto, y dónde está?
• Cuando hables con esa persona, cuéntale **lo que pasó**: son hechos que ya terminaron, así que usa el pasado.
• Palabras útiles: **cambiar** = to exchange (en) · обменять (ru) · umtauschen (de) · **el recibo** (lo tienes) · **volver a** + lugar.

```yaml
event: hint
rung: 3
reason: "requested by the player (!hint)"
words: [cambiar, recibo, volver a]
note: "counts lightly against the clean-run streak; streak left at 4 (rule ambiguous)"
```

## T14 · 2026-11-15T00:35

**Player:** Buenas noches senora. Hace diez minutos compre este queso aqui. Cuando sali a la calle lei la etiqueta y vi que lleva lactosa, pero en el estante estuvo escrito sin lactosa. Yo haci una pregunta a Dani y el me dicio que era seguro. Podria cambiarmelo, por favor?

**GM:**
Entras otra vez. Rosa levanta la vista con cara de «¿ahora qué?», pero te escucha hasta el final. Dejas el paquete y el recibo sobre el mostrador.

—Vaya... —dice ella, y mira la etiqueta de atrás—. Tiene razón: este es el queso normal. Perdone, fue un error de la tienda. ¿Dani le dijo que era sin lactosa? ¡Dani!

Dani llega con las zapatillas mojadas, lee el paquete y se pone rojo. —Uy... Voy, voy. —Vuelve con otro paquete y lee la etiqueta del frente en voz alta—: «Queso rallado, sin lactosa». Esta vez sí, ¿ve? Se lo cambiamos **sin costo**.

Don Manuel sonríe desde el fondo: —Muy bien explicado. —Te da una cajita de caramelos—. Para los invitados.
📖 sin costo = free of charge (en) · бесплатно (ru) · kostenlos (de)
🎲 Language check (B1): superado — contaste lo que pasó en pasado (compré, salí, leí, vi), nombraste el queso y el problema y pediste el cambio con cortesía. Presupuesto +1.
📝 Notas
• haci → hice · pretérito irregular (hacer)
• dicio → dijo · pretérito irregular (decir)
• estuvo escrito → estaba escrito · pretérito/imperfecto (descripción de fondo)
• ✅ «¿Podría cambiármelo…?» [ES-REG-REQ2] · «compré, salí, leí, vi» [ES-PRET-IND, ES-PRET-IRR]
🎯 Bonus completados: (1) tres peticiones corteses 3/3 (+15 XP, paciencia +1) · (2) frases en pasado ≥3 (+15 XP, ¡y el detalle de don Manuel!)

```yaml
turn: 14
game_time: "21:38"
rating: {cefr: B1, communicative: ok, note: "clear narration of the problem in the past with connectors; two regularised irregular preterites and one preterite/imperfect slip"}
errors:
  - {span: "haci", fix: "hice", id: ES-PRET-IRR, type: grammar, sev: 2, shown: true}
  - {span: "dicio", fix: "dijo", id: ES-PRET-IRR, type: grammar, sev: 2, shown: true}
  - {span: "estuvo escrito", fix: "estaba escrito", id: ES-PRETIMP-CONTR, type: grammar, sev: 2, shown: true, l1: ru-E7a}
correct:
  - {id: ES-PRET-IND, span: "compre [compré], sali [salí], lei [leí]"}
  - {id: ES-PRET-IRR, span: "vi"}
  - {id: ES-TIME-HACE, span: "Hace diez minutos"}
  - {id: ES-REG-REQ2, span: "Podria cambiarmelo, por favor"}
  - {id: ES-PRON-CLIT-ORD, span: "cambiarmelo"}
new_words:
  - {lemma: sin costo, pos: phrase, gloss: {en: "free of charge", ru: бесплатно, de: kostenlos}}
check:
  {id: c9-explain-return, dc: B1, dc_eff: B1, result: pass, reason: ">=2 correct past verbs, item + problem named, polite request; sev-2 slips prevent a critical", meters: {budget: +1, patience: +1 (bonus quest 1)}}
opportunities:
  - {item: ES-PRET-IRR, kind: grammar, outcome: incorrect}
  - {item: ES-PRET-IRR, kind: grammar, outcome: incorrect}
  - {item: ES-PRET-IRR, kind: grammar, outcome: correct}
  - {item: ES-PRET-IND, kind: grammar, outcome: correct}
  - {item: ES-PRETIMP-CONTR, kind: grammar, outcome: incorrect}
  - {item: ES-REG-REQ2, kind: grammar, outcome: correct}
  - {item: etiqueta, kind: vocab, outcome: correct}
  - {item: queso rallado, kind: vocab, outcome: correct}
  - {item: sin lactosa, kind: vocab, outcome: correct, source: lookup_recall}
  - {item: cesta, kind: vocab, outcome: not_elicited, source: lookup_recall_final}
difficulty: {input: 0, output: 0, change: null}
xp: 50
state:
  location: caja
  inventory: [celular, bolsa-con-compras, recibo, queso-sin-lactosa-verdadero, caramelos]
  meters: {patience: 3, budget: 4}
  flags: {cash: 0.00, diet_swapped: true, label_checked: true, discrepancy_caught: true, payment_route: A, paid: "20.00 cash + 5.20 QR", item_replaced: true, manuel_gift: caramelos}
  goals: {interim: [], final: "ready: leave the shop before 22:00"}
  bonus: {polite-x3: done, past-3: done}
  streak: 5
  xp_total: 156
```

## T15 · 2026-11-15T00:36

**Player:** Muchas gracias a todos! Dejo la cesta con las otras, y ahora Ana puede comer la pasta sin problema. Hasta luego!

**GM:**
Rosa casi sonríe cuando dejas la cesta en la pila de la entrada. —Buenas noches y suerte con la fiesta —dice—. Y perdone otra vez por el queso.

Pilar, desde la puerta, te manda un beso con la mano: —¡Que sea una noche **inolvidable**, cariño!

Sales con la bolsa y con el paquete de queso correcto. Ya no llueve, y el letrero «Aurora» brilla en los **charcos**. Son las 21:41. Tu celular vibra por última vez: «¡Elena acaba de llegar! ¿Dónde estás? ¡Corre!» —Marta.

Caminas rápido hacia la casa. Tienes todo: los espaguetis, la salsa, el queso sin lactosa, el pastel un poco abollado, las velas... y una cajita de caramelos. Esta noche, Ana podrá comer sin problema.

🏁 **FIN — final «limpio» (clean).** Gastaste 25,20 € de 30; quedaron 3 de 5 puntos de paciencia.
📖 inolvidable = unforgettable (en) · незабываемый (ru) · unvergesslich (de) | el charco = puddle (en) · лужа (ru) · Pfütze (de)
📝 Notas
• ✅ «la cesta» (¡la palabra que preguntaste en el turno 1!) · «Ana puede comer…» [ES-MOD-PODER]
Ahora voy a preparar tu informe: la sesión anotada, el vocabulario, la gramática y la actualización de tu perfil.

```yaml
turn: 15
game_time: "21:41"
rating: {cefr: A2+, communicative: ok, note: "short closing; correct; delayed recall of 'cesta'"}
correct:
  - {id: ES-REG-GREET, span: "Muchas gracias a todos ... Hasta luego"}
  - {id: ES-MOD-PODER, span: "Ana puede comer la pasta"}
  - {id: ES-GEN-NOUN, span: "la cesta, las otras"}
new_words:
  - {lemma: inolvidable, pos: adj, gloss: {en: unforgettable, ru: незабываемый, de: unvergesslich}}
  - {lemma: charco, pos: noun, gender: m, gloss: {en: puddle, ru: лужа, de: Pfütze}}
opportunities:
  - {item: cesta, kind: vocab, outcome: correct, source: unknown_recall_final}
  - {item: ES-GEN-NOUN, kind: grammar, outcome: correct}
  - {item: ES-SUBJ-PRES, kind: grammar, outcome: not_elicited, source: exposure}
difficulty: {input: 0, output: 0, change: null}
xp: 4
ending: clean
state:
  location: calle
  inventory: [celular, bolsa-con-compras, queso-sin-lactosa-verdadero, caramelos]
  meters: {patience: 3, budget: 4}
  flags: {cash: 0.00, paid: "20.00 cash + 5.20 QR", item_replaced: true, ending: clean}
  goals: {interim: [], final: reached}
  bonus: {polite-x3: done, past-3: done}
  streak: 6
  xp_total: 160
```

## E15.1 · 2026-11-15T00:38 · end (after T15)

```yaml
event: end
ending: clean
turns: 15
session_level: B1-
confidence: medium
checks: {c1: pass, c4: pass, c5: critical, c6: "fail (T09) -> partial retry (T10)", c7: pass, c9: pass}
xp_total: 160
files: [annotated.md, session-vocabulary.md, session-grammar.md, report.md]
profile_updated: [profile.yaml, grammar.md, vocabulary.md]
model: unknown
```

<!-- NEXT -->
