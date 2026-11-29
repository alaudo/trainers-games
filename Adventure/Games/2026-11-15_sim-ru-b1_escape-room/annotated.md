# Annotated session — Escape room: el estudio del relojero (2026-11-15, sim-ru-b1, es)
Outcome: `costly` · Turns: 15 (+ opening T00) · Checks: 11 resoluciones / 9 pruebas distintas (resultado final: 5 superadas, 3 parciales, 1 fallada) · Session level (est.): B1 (confidence: medium) · Ajustes: guía 3, `gm`, scaffold `choices` (desde T05), accents `lenient` (estricto solo en T11–T12)

> Notas del pipeline: las entradas T01–T08 vienen de la primera parte de la partida (otra sesión del GM, antes de `!pause`); T09–T15 después de `resume` (E09.2). Aquí se escriben **todas** las notas, también las que no se mostraron durante el juego (`shown: false`). Los errores de tilde de T11–T12 (modo estricto) se listan completos.

### T01 · A2+ · communicative: ok
**You wrote:** Buenas noches Don Aurelio. Veo un estudio muy antiguo y oscuro. Hay un escritorio grande con una lampara de metal encima. La reloj esta en la esquina y es muy alto, y la puerta roja esta cerrada. No tengo mi celular.
**Corrected:** Buenas noches, Don Aurelio. Veo un estudio muy antiguo y oscuro. Hay un escritorio grande con una lámpara de metal encima. **El** reloj **está** en la esquina y es muy alto, y la puerta roja **está** cerrada. No tengo mi celular.
**Notes:**
- ✗ `La reloj → El reloj` — [ES-GEN-NOUN] (sev 2). *Reloj* es masculino aunque termine en consonante: hay que aprenderlo con su artículo («el reloj, un reloj antiguo»).
- ✅ `Hay un escritorio…` + `está en la esquina` [ES-HAY-EST, ES-ESTAR-LOC] · ✅ `puerta roja` (adjetivo después del nombre) [ES-ADJ-POS] · ✅ `está cerrada` [ES-ESTAR-RESULT].
- 💡 más natural: «Hay un reloj de pie muy alto en la esquina.»
**Check:** describe-room (A2+): superado — 4 objetos con hay/está/es y adjetivos bien colocados.

### T02 · A2+ · communicative: ok
**You wrote:** El ruido viene de la pared del este. Voy en la pared y toco dos veces con la mano. Hola, hay alguien? No oigo bien.
**Corrected:** El ruido viene de la pared del este. Voy **a** la pared y toco dos veces con la mano. ¿Hola, hay alguien? No oigo bien.
**Notes:**
- ✗ `Voy en la pared → Voy a la pared` — [ES-PREP-A] (sev 1) · ru-S6a. Con verbos de movimiento la dirección lleva **a**; *en* dice dónde estás («Voy a la puerta» / «Estoy en la puerta»).
- ✅ `con la mano` (femenino aunque termine en -o) [ES-GEN-EXC] · ✅ `hay alguien` [ES-HAY-EST] · ✅ `viene, oigo` [ES-PRES-IRR].
- 🔎 lookup después de este turno: `?(tirar de)` = to pull · тянуть · ziehen (E03.1).

### T03 · B1- · communicative: ok
**You wrote:** ?(tirar de) / Giro la rueda a la derecha y tiro de la compuerta. Hola Lucia, soy yo! Quiero que me dices que hay en tu habitacion. Que ves en la pared? Hay algo raro?
**Corrected:** Giro la rueda a la derecha y tiro de la compuerta. ¡Hola, Lucía, soy yo! Quiero que me **digas** **qué** hay en tu habitación. ¿**Qué** ves en la pared? ¿Hay algo raro?
**Notes:**
- ✗ `Quiero que me dices → Quiero que me digas` — [ES-SUBJ-PRES] (sev 2) · ru-E8a. Dos sujetos (yo quiero / tú dices) + deseo → *que* + subjuntivo («хочу, чтобы ты сказала…»). Con un solo sujeto: infinitivo («Quiero saber»).
- ✅ `¿Qué ves en la pared?` [ES-QUES-BASIC], `hay algo raro` [ES-HAY-EST].
- 🔎 `tiro de la compuerta` justo después del lookup `?(tirar de)`: copia en la misma frase, no cuenta como recuerdo.
- 💡 más natural: «Cuéntame qué hay en tu habitación.»
**Check:** ask-lucia (B1-): superado — pregunta completa con interrogativo y orden correcto; tuteo.

### T04 · A2+ · communicative: ok
**You wrote:** Si, hay un cuadro de noche en la pared. Espera Lucia, voy a mirar lo con cuidado.
**Corrected:** **Sí**, hay un cuadro de noche en la pared. Espera, Lucía, voy a **mirarlo** con cuidado.
**Notes:**
- ✗ `voy a mirar lo → voy a mirarlo / lo voy a mirar` — [ES-PRON-CLIT-POS] (sev 2) · ru-E13a. Con *voy a* + infinitivo el pronombre va delante del primer verbo o pegado al final del infinitivo, nunca en medio.
- ✅ `Espera` [ES-IMP-TU] · ✅ `hay un cuadro` [ES-HAY-EST] · ✅ `voy a mirar` [ES-PER-IR-A].
- 💡 más natural: «Sí, aquí hay un cuadro de noche. Voy a mirarlo de cerca.»

### T05 · B1- · communicative: ok
**You wrote:** ?(por que "debe de" y no "debe"?) / En el cuadro hay la luna amarilla arriba, el barco rojo esta en el centro y el gato negro es abajo. La luna esta encima del barco. Tambien dice la placa: el cielo antes que el mar.
**Corrected:** En el cuadro **hay una luna amarilla arriba** (o: **la luna amarilla está arriba**), el barco rojo está en el centro y el gato negro **está** abajo. La luna está encima del barco. También dice la placa: «El cielo antes que el mar».
**Notes:**
- ✗ `hay la luna amarilla arriba → hay una luna… / la luna está arriba` — [ES-HAY-EST] (sev 2) · ru-E21. *Hay* + algo indefinido (un/una/sin artículo); *estar* + algo conocido (el/la).
- ✗ `el gato negro es abajo → está abajo` — [ES-ESTAR-LOC] (sev 2) · ru-E2b. Para decir **dónde** está algo: *estar*; *ser* es para eventos («la fiesta es en mi casa»).
- ✅ colores después del nombre [ES-ADJ-POS] · ✅ `en el centro, encima del barco, arriba, abajo` (expresiones de posición).
- 🔎 lookup (gramática, E05.2): `debe de` vs `debe` = suposición vs obligación [ES-MOD-PROB] · deber de + infinitivo.
- 💡 más natural: «En el cuadro hay una luna amarilla arriba, un barco rojo en el centro y un gato negro abajo.»
**Check:** describe-painting (B1-): parcial — posiciones bien expresadas, pero 2 de 4 enunciados de ubicación con hay/estar mal; −1 campanada.

### T06 · B1- · communicative: ok
**You wrote:** Voy al escritorio. Don Aurelio, podria darme una pista, por favor? No se como abrir la [крышка] del reloj de bolsillo.
**Corrected:** Voy al escritorio. Don Aurelio, **¿podría** darme una pista, por favor? No **sé cómo** abrir la **tapa** del reloj de bolsillo.
**Notes:**
- ✅ `¿Podría darme una pista, por favor?` — fórmula cortés + usted con Don Aurelio [ES-REG-REQ2, ES-REG-USTED] · ✅ `Voy al escritorio` [ES-PREP-A].
- 🔎 `[крышка]` → **la tapa** (f.) = lid · крышка · Deckel: laguna productiva.
- 💡 otra fórmula: «Quisiera pedirle una pista, por favor.»
**Check:** polite-hint (B1): superado — «¿podría…?», usted y objeto concreto.

### T07 · B1- · communicative: partial
**You wrote:** Lucia, escucha. Primero tu presionas el boton de la luna, despues presiona el del barco y al final el del gato. No presiona otro boton antes!
**Corrected:** Lucía, escucha. Primero **tú** presionas el botón de la luna; después presiona el del barco y, al final, el del gato. **¡No presiones ningún otro botón antes!**
**Notes:**
- ✗ `No presiona otro boton → No presiones ningún otro botón` — [ES-IMP-NEG] (sev 2). Para prohibir a un tú: **no + presente de subjuntivo** (no abras, no toques, no presiones), no la forma de «él».
- ✅ `Primero… después… al final` [ES-CONN-SEQ] · ✅ `escucha, presiona` [ES-IMP-TU]. Observación (sev 0): «tú presionas» como instrucción en presente es natural.
- 💡 más natural: «Primero presiona el botón de la luna; luego, el del barco; y por último, el del gato. No presiones ningún otro antes.»
**Check:** instruct-buttons (B1), intento 1: parcial — el `No presiona` sev 2 en la parte que lleva los `requires` hizo dudar a Lucía; zumbido y reinicio; −1 campanada.
- 🔎 `!hint` después de este turno (E08.1): −1 pista; ayuda: «no + presente de subjuntivo»; palabras: por último, ningún otro, tranquila.

### T08 · B1- · communicative: ok
**You wrote:** Si Lucia, tranquila. Primero presiona el boton de la luna, luego presiona el del barco y por ultimo el boton de gato. No presiones otro, por favor!
**Corrected:** **Sí**, Lucía, tranquila. Primero presiona el botón de la luna, luego presiona el del barco y, por último, el botón **del** gato. ¡No presiones otro, por favor!
**Notes:**
- ✗ `el boton de gato → el botón del gato` — [ES-ART-FORM] (sev 1). Un nombre concreto y conocido lleva artículo; **de + el = del**.
- ✅ `No presiones otro`: negativo con subjuntivo, ¡tras la recapitulación y el `!hint`! [ES-IMP-NEG] · ✅ `presiona` [ES-IMP-TU] · ✅ `primero… luego… por último` [ES-CONN-SEQ].
**Check:** instruct-buttons (B1), intento 2: superado — tres botones en orden, tres imperativos correctos, conectores; sev 1 solo.

### — pausa y reanudación (E09.1 `!pause` · E09.2 `resume` · E09.3 `!games`) — sin tiempo de juego

### T09 · B1- · communicative: ok
**You wrote:** Lucia, en mi reloj hay un triangulo con el tres y un circulo con el uno. Quiero ver la tarjeta tambien: dame lo por la compuerta, por favor. Mi celular no funciona aqui, entonces no puedo tomar una foto.
**Corrected:** Lucía, en mi reloj hay un triángulo con el tres y un círculo con el uno. Quiero ver la tarjeta también: **dámela** por la compuerta, por favor. Mi celular no funciona aquí, entonces no puedo tomar una foto.
**Notes:**
- ✗ `dame lo → dámela` — [ES-IMP-CLIT] (sev 2) · ru-E13a. En el imperativo afirmativo los pronombres se **pegan** al verbo y se escriben juntos (dame + la → *dámela*; la tilde mantiene el acento).
- ✗ `lo → la` (la tarjeta) — [ES-PRON-DO] (sev 1). El pronombre concuerda con el nombre al que sustituye: *la tarjeta* → *la*.
- ✅ `en mi reloj hay un triángulo…` [ES-HAY-EST] · ✅ `no puedo tomar una foto` [ES-MOD-PODER] · ✅ `no funciona` (vocabulario objetivo; producción propia 8 turnos después del modelo del T1). `celular` es la variedad del juego (latam-neutral): no es error.
- 💡 más natural: «Pásame la tarjeta por la compuerta, por favor.»
**Check:** pass-object (B1+): fallado — pronombre no pegado y sin concordancia; la compuerta se atasca, sin pérdida de tiempo; Lucía lee la tarjeta en voz alta. (No hubo segundo intento: la tarjeta ya se conocía.)

### T10 · B1- · communicative: ok
**You wrote:** ?(repisa) / Si Lucia, leelo [from left to right], por favor. Yo tiro de la compuerta con las dos manos, pero no se mueve.
**Corrected:** **Sí**, Lucía, **léelo** [**de izquierda a derecha**], por favor. Yo tiro de la compuerta con las dos manos, pero no se mueve.
**Notes:**
- ✅ `léelo`: imperativo + pronombre pegado, justo lo que falló en T9 [ES-IMP-CLIT] · ✅ `tiro de la compuerta` [ES-PREP-VERB] (recuerdo propio de `tirar de`, 7 turnos después del lookup E03.1).
- 🔎 lookup antes del turno: `?(repisa)` = la repisa (f.) shelf · полка · Regal (E10.1). `[from left to right]` → **de izquierda a derecha**: laguna productiva.
- 💡 más natural: «Sí, Lucía, léemelo de izquierda a derecha, por favor.»

### T11 · B1- · communicative: ok · (modo estricto: `!set accents=strict` en E11.1)
**You wrote:** Espera Lucia, no hablas un momento. Es probablemente cuatro, siete, tres, uno: la estrella es el cuatro, el cuadrado es el siete, el triangulo es el tres y el circulo es el uno.
**Corrected:** Espera, **Lucía**, no **hables** un momento. **Debe de ser** cuatro, siete, tres, uno: la estrella es el cuatro, el cuadrado es el siete, el **triángulo** es el tres y el **círculo** es el uno.
**Notes:**
- ✗ `no hablas → no hables` — [ES-IMP-NEG] (sev 2). No + presente de subjuntivo (no hables, no abras); tras acertar «No presiones» en T8, vuelve el error con otro verbo.
- ✗ `Es probablemente cuatro… → Debe de ser cuatro… / Probablemente es cuatro…` — [ES-MOD-PROB] (sev 1). Para suponer: *debe de + infinitivo*, *tiene que ser*; con adverbio, al principio. (Fallo del recuerdo de `debe de`, consulta T5.)
- ✗ ortografía (estricto): `Lucia → Lucía`, `triangulo → triángulo`, `circulo → círculo` — [ES-ORTH-ACC] (sev 1 cada una; mostrada solo la primera por el límite de 3 correcciones).
- ✅ `Espera` [ES-IMP-TU]; asignación completa de la cifra (ser de identidad).
- 💡 más natural: «Espera, Lucía, no hables un momento. Debe de ser el 4-7-3-1: la estrella es el cuatro, el cuadrado, el siete…»

### T12 · B1 · communicative: ok · (modo estricto)
**You wrote:** Pienso que el codigo es cuatro, siete, tres, uno, Lucia. Si tendremos razon, la puerta se abre. Ya he ponido los numeros en orden: el tercero debe de ser un triangulo, no un cuadrado.
**Corrected:** Pienso que el **código** es cuatro, siete, tres, uno, **Lucía**. Si **tenemos razón**, la puerta se abre. Ya he **puesto** los **números** en orden: el tercero debe de ser un **triángulo**, no un cuadrado.
**Notes:**
- ✗ `Si tendremos razon → Si tenemos razón` — [ES-COND-SI1] (sev 2) · ru-E8d. Después de *si* (condición real) va el presente, nunca el futuro («если будет…» ≠ *si tendremos*).
- ✗ `he ponido → he puesto` — [ES-PERF-FORM] (sev 1). poner → puesto (como hecho, dicho, escrito, visto, abierto).
- ✗ ortografía (estricto), [ES-ORTH-ACC] sev 1: `codigo → código` (esdrújula; mostrada), `Lucia → Lucía` (hiato), `razon → razón` (aguda en -n), `numeros → números` (esdrújula), `triangulo → triángulo` (esdrújula).
- ✅ `el tercero debe de ser un triángulo` [ES-MOD-PROB] (corrección aplicada un turno después del recast; no cuenta como recuerdo diferido) · ✅ `Pienso que…` [ES-DISC-OPINION].
**Check:** hypothesise-code (B1): parcial — consecuencia y cifras concretas bien, falta «si + presente» (si + futuro); −1 campanada.

### — `!set accents=lenient` (E13.1) · `!checks` (E13.2) — sin tiempo de juego

### T13 · B1- · communicative: ok
**You wrote:** Don Aurelio, quisiera probar el codigo, por favor. Voy a la puerta roja y voy a lo marcar ahora: cuatro, siete, tres, uno.
**Corrected:** Don Aurelio, quisiera probar el código, por favor. Voy a la puerta roja y **voy a marcarlo** ahora: cuatro, siete, tres, uno. *(o: y lo voy a marcar ahora)*
**Notes:**
- ✗ `voy a lo marcar → voy a marcarlo / lo voy a marcar` — [ES-PRON-CLIT-POS] (sev 2) · ru-E13a (segunda vez en esta partida, tras `voy a mirar lo` en T4).
- ✅ `quisiera probar el código, por favor` con usted [ES-REG-REQ2]: segunda fórmula distinta (¿podría…? en T6) → bonus «Con educación» completado · ✅ `voy a la puerta… voy a marcar` [ES-PER-IR-A]. (Accents lenient: sin errores de tilde.)
- 💡 más natural: «Voy a la puerta roja y lo marco: cuatro, siete, tres, uno.»

### T14 · B1 · communicative: ok
**You wrote:** Primero abrimos la compuerta y hablamos con Lucia. Despues yo abri la tapa del reloj y vi los dibujos, pero Lucia ponio la tarjeta en el estante y la compuerta se atasco. Mientras Lucia presiono los botones, yo le explique el orden y al final ella leyo el panel de izquierda a derecha.
**Corrected:** Primero abrimos la compuerta y hablamos con Lucía. Después abrí la tapa del reloj y vi los dibujos, pero Lucía **puso** la tarjeta en **la repisa** y la compuerta se atascó. Mientras Lucía **presionaba** los botones, yo le expliqué el orden y, al final, ella leyó el panel de izquierda a derecha.
**Notes:**
- ✗ `Mientras Lucia presiono los botones → Mientras Lucía presionaba los botones` — [ES-PRETIMP-CONTR] (sev 2) · ru-E7a. *Mientras* presenta una acción de fondo que dura (imperfecto); la acción puntual va en pretérito («Mientras ella presionaba, yo expliqué»).
- ✗ `ponio → puso` — [ES-PRET-IRR] (sev 1). poner → puse, pusiste, **puso**, pusimos, pusieron.
- ✅ `abrimos, hablamos, abrí, vi, expliqué, leyó` [ES-PRET-IND] · ✅ `Primero… Después… al final` [ES-CONN-SEQ] · ✅ `le expliqué` [ES-PRON-IO].
- ✅ recuerdos propios: `la tapa` (laguna [крышка] del T6, 8 turnos después), `de izquierda a derecha` (laguna del T10, 4 turnos), `se atascó` (palabra del T9). `el estante` en vez de `la repisa` (lookup del T10): sinónimo aceptable, ítem evitado.
**Check:** narrate-attempts (B1+), intento 1: parcial — 6 pasados correctos y conectores, pero sin imperfecto para la acción de fondo. Don Aurelio cuenta mal la historia: segundo intento.

### T15 · B1 · communicative: ok
**You wrote:** No es verdad, Don Aurelio! Yo no dormia: mientras Lucia presionaba los botones, yo le explicaba el orden y, cuando se abrio el cajon, ella leyo la tarjeta. Y ahora, si usted tendria un poco de corazon, nos abriria la puerta ya!
**Corrected:** ¡No es verdad, Don Aurelio! Yo no dormía: mientras Lucía presionaba los botones, yo le explicaba el orden y, cuando se abrió el cajón, ella leyó la tarjeta. Y ahora, si usted **tuviera** un poco de corazón, nos **abriría** la puerta ya.
**Notes:**
- ✗ `si usted tendria… nos abriria → si usted tuviera… nos abriría` — [ES-COND-SI2] (sev 2) · ru-E8b. Hipótesis irreal: *si* + imperfecto de subjuntivo (tuviera) y condicional solo en la principal; «бы» en ruso va en las dos partes, en español en una.
- ✅ pretérito con imperfecto bien combinados [ES-PRETIMP-CONTR] (¡lo que faltó en T14!), `no dormía, presionaba, explicaba` [ES-IMPF-IND], `se abrió, leyó` [ES-PRET-IND], usted con Don Aurelio [ES-REG-USTED].
- 💡 más natural: «Yo no dormía: mientras Lucía presionaba los botones, yo le explicaba el orden, y cuando se abrió el cajón, ella leyó la tarjeta.»
**Check:** narrate-attempts (B1+), intento 2: superado · plea-relent (B2-), intento 1: parcial (condicional y usted bien; falta imperfecto de subjuntivo; −1 campanada).
