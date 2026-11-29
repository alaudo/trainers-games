# Russian L1 → Spanish: interference catalogue

**Relation to the master catalogue.** The generic taxonomy is `.claude\russian-l1-interference.md` (categories S1–S18). This file is a **Spanish-targeted view**; it does not duplicate the master.

- Codes `ru-S…` keep **exactly** the meaning they have in the master (S1a gender transfer, S1b morphological overgeneralisation, S1c gender visibility, S4 *hacer* overuse, S6a/S6b preposition calques, S7 anglicisms, S8a/S8b false friends, S9 paronyms, S10 register flatness, S11 pronoun gender for non-human referents, S14a zero-change plurals, S16 calques).
- Codes `ru-E…` (E = "extension") are **Spanish-specific additions** defined only here, for categories the master has no Spanish version of (articles, ser/estar, por/para, personal *a*, gustar, reflexives, tenses, subjunctive, clitics, pronunciation…).
- **German-specific master categories are not used:** S2 (umlaut), S3a–e (V2/TeKaMoLo), S5, S6c, S12, S13, S14b/c, S15, S17, S18 (its Spanish analogue is `ru-E8`).
- `(+)` after a code = **positive transfer** (a strength the GM can lean on). Never log a `(+)` code as an error `l1`.
- In logs: `l1: ru-S1a` (see `core/log-format.md`). Set `l1` only when transfer is plausible. Grammar IDs refer to `languages/es/syllabus.md`.
- Each entry: **code · error pattern (wrong → right) · syllabus IDs · tip**.

## 1. Noun gender (master S1, S11, S14)

Russian has m/f/n; Spanish only m/f, and **no neuter noun** exists. Russian neuter nouns end up masculine *or* feminine in Spanish.

| Code | Pattern | IDs | Tip |
|---|---|---|---|
| ru-S1a | Gender copied from the Russian word (tables below). `la problema`, `un leche blanco` → el problema, una leche blanca | ES-GEN-NOUN, ES-GEN-EXC | Learn noun + article as one chunk (`la leche`); drill the high-value list; show the article in every `📖` gloss |
| ru-S1b | Ending heuristic over-applied: `-o` = m, `-a` = f, `-e` = ? → `el mano`, `la día`, `la problema`, `la agua`, `el foto` → la mano, el día, el problema, el agua, la foto | ES-GEN-EXC, ES-GEN-NOUN | Name the families: Greek `-ma` (el tema, el sistema, el programa, el idioma, el clima); `-ción/-sión/-dad/-tad/-tud` = f; `-aje` = m; short forms (la foto, la moto, la radio); `el agua` is feminine (`el agua fría`, `las aguas`) |
| ru-S1c | Gender is visible only in some places; learner errors hide in adjectives in `-e/-l/-z` (`grande, fácil, feliz`) and in plural articles. Make them visible: article + `-o/-a` adjective or a pronoun (`la`, `lo`) | ES-GEN-NOUN | Construct test sentences with `un/una + noun + adjective in -o/-a` (`una casa blanca`) to see the assignment |
| ru-E27 (+) | **Positive:** Russian already has gender and adjective–noun agreement (`красный дом / красная книга`) | ES-GEN-NOUN | "Same system, fewer genders": no neuter; adjective agrees in gender **and** number |
| ru-S11 | Pronoun/clitic follows the Russian gender: `El coche está roto, hay que repararla` (машина f) → repararlo; `La ciudad… lo visité` (город m) → la visité | ES-PRON-DO, ES-PRON-SUBJ | Subject pronouns for things are normally dropped (`Es nuevo`); check clitics against the Spanish noun |
| ru-S14a | Zero-change plurals get an ending: `los luneses`, `las crisises`, `los paraguases` → los lunes, las crisis, los paraguas | ES-GEN-PLUR2 | Rule: nouns ending in an unstressed `-s` keep the same form (el lunes → los lunes; la crisis → las crisis) |

### RU → ES gender mismatches (verified; all Spanish genders per RAE)

| Pattern | Russian (gender) → Spanish (gender) |
|---|---|
| RU f → ES **m** | проблема → **el** problema · тема → el tema · система → el sistema · программа → el programa · карта → el mapa · страна → el país · книга → el libro · любовь → el amor · боль → el dolor · жара → el calor · дорога → el camino · цена → el precio · работа → el trabajo · река → el río · зима → el invierno · осень → el otoño · вилка → el tenedor · машина → el auto/coche/carro |
| RU m → ES **f** | город → **la** ciudad · стол → la mesa · дом → la casa · ключ → la llave · вопрос → la pregunta · ответ → la respuesta · цветок → la flor · остров → la isla · пляж → la playa · свет → la luz · нос → la nariz · голос → la voz · мир (peace) → la paz · вечер → la tarde / la noche |
| RU n → ES **f** | молоко → **la** leche · слово → la palabra · окно → la ventana · яблоко → la manzana · письмо → la carta · пиво → la cerveza · мясо → la carne · утро → la mañana · облако → la nube · одеяло → la manta · полотенце → la toalla · решение → la decisión · мнение → la opinión |
| RU n → ES **m** | имя → **el** nombre · сердце → el corazón · время → el tiempo · море → el mar · вино → el vino · лето → el verano · кино → el cine · платье → el vestido · пальто → el abrigo · зеркало → el espejo · небо → el cielo · солнце → el sol · дерево → el árbol · озеро → el lago · сообщение → el mensaje · здание → el edificio · тело → el cuerpo · метро → el metro · такси → el taxi |
| Same gender, but the Spanish ending misleads (S1b) | рука (f) → la **mano** (f) · день (m) → el **día** (m) · вода (f) → el **agua** (f, takes `el`) · фотография (f) → la **foto** (f) |
| No trap | соль (f) → la sal (f) · ночь → la noche · жизнь → la vida · улица → la calle · дверь → la puerta · семья → la familia |

## 2. Articles, ser/estar, existence, states

| Code | Pattern | IDs | Tip |
|---|---|---|---|
| ru-E1a | **Article omitted** (Russian has none): `Quiero libro`, `Me gusta música`, `Tengo problema` → un libro, la música, un problema | ES-ART-FORM, ES-ART-USE | Spanish nouns almost always come with a determiner; generic/abstract nouns take `el/la` (`Me gusta la música`) |
| ru-E1b | **Article overused** where Spanish has none: `Soy un médico`, `Voy a la casa`, `Tengo un hambre` → Soy médico, Voy a casa, Tengo hambre | ES-ART-USE | No article: ser + bare profession, `a/en casa`, `tener + hambre/frío`, plural/mass indefinites (`Hay turistas`) |
| ru-E2a | **Zero copula:** RU omits "to be" in the present (`Я студент`, `Мама дома`) → `Yo estudiante`, `Mi madre en casa` → Soy estudiante, Mi madre está en casa | ES-SER-ID, ES-ESTAR-LOC | Spanish needs a verb in every clause: ask "ser or estar?" |
| ru-E2b | **Ser/estar choice:** one Russian default (`я устал / я врач / он дома / женат` all without verb) → `Soy cansado`, `Estoy médico`, `Madrid es en España`, `La fiesta está en mi casa`, `La puerta es cerrada` | ES-ESTAR-STATE, ES-ESTAR-LOC, ES-SER-ID, ES-SER-ADJ, ES-SER-EVENT, ES-ESTAR-RESULT, ES-SER-PASS | Mnemonics: ser = what it **is** (identity, origin, profession, event location); estar = where it **is** / how it **is now**; contrast `es aburrido / está aburrido`, `es listo / está listo` |
| ru-E18 | **States with be:** RU dative `мне холодно / мне 20 лет / мне стыдно` → `Estoy frío`, `Soy 20 años`, `Es frío hoy` → Tengo frío, Tengo 20 años, Hace frío; ⚠ `Estoy caliente` = sexual | ES-LEX-TENER | `tener + noun` for body states and age; `hacer + noun` for weather; `tener calor` ≠ `estar caliente` |
| ru-E21 | **Existence:** RU `есть` / bare location does not separate indefinite (`hay`) from located (`estar`): `En la mesa está un libro`, `Hay el libro en la mesa` → Hay un libro en la mesa / El libro está en la mesa | ES-HAY-EST, ES-HAY-TENER | `hay` + indefinite (un, dos, muchos, ∅); `estar` + definite (el, mi, este); `У меня есть` = `tengo` |

## 3. Prepositions (master S6, plus E3, E4, E11)

| Code | Pattern | IDs | Tip |
|---|---|---|---|
| ru-S6a | **Direction vs location:** RU `в/на` + accusative = *where to*, + prepositional = *where*; Spanish `a` vs `en`: `Voy en la escuela`, `Llegué en Madrid`, `Estoy a casa` → voy a la escuela, llegué a Madrid, estoy en casa | ES-PREP-A, ES-PREP-DE, ES-PREP-EN, ES-PER-IR-A | `a` = movement toward; `en` = being in/on; `ir/llegar a`, `estar/vivir en`; `entrar en` (Spain) / `entrar a` (Latin America) both accepted |
| ru-S6b | **Verb + preposition calques:** `Pienso de ti`, `Sueño de ti`, `Me casé en ella`, `Me enamoré en ella`, `Espero para el autobús`, `Busco para mis llaves` → pienso en ti, sueño contigo, me casé con ella, me enamoré de ella, espero el autobús, busco mis llaves | ES-PREP-VERB, ES-PREP-VERB2, ES-PER-EMPEZAR | Learn the verb **with** its preposition as one chunk; list: `pensar en, soñar con, casarse con, enamorarse de, acordarse de, preocuparse por, depender de` (✔ same as RU), `esperar/buscar/escuchar/mirar + ∅` |
| ru-E3 | **por/para:** RU splits the meanings across `для, за, из-за, по, ради`; Spanish `para` = purpose/recipient/deadline, `por` = cause/exchange/route/duration: `Gracias para todo`, `Pagué 5 euros para el libro`, `Es un regalo por ti`, `Llegué tarde porque el tráfico` → por todo, por el libro, para ti, por el tráfico | ES-PREP-PARA, ES-PREP-POR, ES-PREP-PORPARA, ES-CONN-CAUSE | `для` → `para`; `из-за / за / по` → `por`; test: "for the purpose of?" = para, "because of / in exchange for?" = por |
| ru-E4 | **Personal `a`:** RU marks animate accusative (`вижу брата`, genitive form) — a **positive** awareness hook — but Spanish needs `a`: `Veo mi hermano`, `Quiero mi madre`, `Visito a Madrid` → veo a mi hermano, quiero a mi madre, visito Madrid | ES-PREP-PERS | "Animate direct object = `a`": RU animate accusative is the same idea; no `a` after `tener` (`Tengo dos hermanos`) or with things/places |
| ru-E11 | **Time and instrument phrases:** `en lunes`, `en las cinco`, `en el año pasado`, `a través de una semana`, `jugar en el fútbol`, `tocar a la guitarra` → el lunes, a las cinco, el año pasado, dentro de una semana, jugar al fútbol, tocar la guitarra | ES-TIME-CLOCK, ES-TIME-HACE, ES-PREP-EN | `в понедельник` → `el lunes` (no preposition); `в 5` → `a las 5`; `через неделю` → `dentro de una semana`; `играть в/на` → `jugar a / tocar` |

## 4. Verb system

| Code | Pattern | IDs | Tip |
|---|---|---|---|
| ru-E5 | **gustar structure:** RU `мне нравится` has the same dative experiencer (✔ positive: `Мне нравятся книги` = `Me gustan los libros`). Errors come from English "I like"/from `люблю`: `Yo gusto el chocolate`, `Me gusta los libros`, `Amo el chocolate`, `Me gusta mi madre` → Me gusta el chocolate, Me gustan los libros, Me encanta el chocolate, Quiero a mi madre | ES-GUST-BASIC, ES-GUST-VERBS | `мне нравится` = `me gusta` (same structure); `люблю` + thing = `me gusta mucho/me encanta`; `люблю` + person = `quiero a`; `amar` is strong/literary |
| ru-E6a | **Reflexive omitted:** RU `вставать, мыть руки, надевать, помнить, уходить` have no `-ся` → `Yo levanto`, `Lavo las manos`, `Pongo la chaqueta`, `Yo acuerdo de ti`, `Voy` (= leave) → me levanto, me lavo las manos, me pongo la chaqueta, me acuerdo de ti, me voy | ES-REFL-BASIC, ES-REFL-MEAN | Make a list of Spanish pronominal verbs (`levantarse, ducharse, ponerse, irse, acordarse, darse cuenta, quedarse`); do not map them to RU `-ся` |
| ru-E6b (+) | **Positive:** Russian has reflexive `-ся` verbs (`мыться`, `одеваться`) and says `Я мою руки` without a possessive, as Spanish does (`Me lavo las manos`, not `mis manos`) | ES-REFL-BASIC | Use the RU `-ся` idea as an anchor, then list the verbs that differ |
| ru-E7a | **Imperfective ≠ imperfecto:** RU imperfective past also reports **completed** events, experience and bounded durations; mapping it to the imperfect gives `Ayer leía el libro` (finished), `Vivía tres años en Madrid`, `¿Veías esa película?` → leí el libro, Viví tres años en Madrid, ¿Viste/Has visto esa película? | ES-PRET-IND, ES-PRETIMP-CONTR | Ask: "is the action seen as finished/bounded (time limit, count, result)?" → preterite, even when RU is imperfective (`Я три года жил там`) |
| ru-E7b (+) | **Positive:** Russian aspect gives a ready sense of "event vs background/habit": perfective `прочитал` ≈ preterite; imperfective habit/background `читал каждый день / было холодно` ≈ imperfect (`leía cada día`, `hacía frío`) | ES-PRET-IND, ES-IMPF-IND, ES-PRETIMP-MEAN | Start from aspect awareness, then teach the exceptions (E7a); `узнал/знал` = `supe/sabía` |
| ru-E7c | **Durative present:** RU present for "since/for" (`Я живу здесь три года`) → `Vivo aquí tres años`, `desde tres años` → vivo aquí desde hace tres años, llevo tres años (viviendo) aquí | ES-TIME-DESDE, ES-PER-SEGUIR | Formula `desde hace + time` / `llevar + time (+ gerund)`; `hace + time` alone = "ago" |
| ru-E8a | **Subjunctive avoided or replaced by indicative/infinitive:** `Quiero que vienes`, `Quiero tú venir`, `Espero que tienes`, `No creo que es verdad`, `Es necesario que hablas` → vengas, que vengas, tengas, sea, hables | ES-SUBJ-PRES, ES-SUBJ-IMPERS, ES-SUBJ-EMOT, ES-SUBJ-DOUBT, ES-SUBJ-REL, ES-SUBJ-CONJ, ES-SUBJ-IMPF, ES-REG-REQ3 | Two subjects + wish/doubt/emotion = `que` + subjunctive; one subject = infinitive (`quiero venir`) |
| ru-E8b | **Russian `бы` in both clauses:** `Если бы у меня были деньги, я бы купил` → `Si tendría dinero, compraría` → Si tuviera dinero, compraría; `Si habría sabido` → hubiera/hubiese sabido | ES-COND-SI2, ES-COND-SI3, ES-COND-MIX | The `si` clause never takes conditional: `si + imperfect subjunctive` (not `-ría`) |
| ru-E8c (+) | **Positive:** `чтобы` + past form (`Я хочу, чтобы ты пришёл`) already shows a separate clause with a special verb form after wish/purpose = `que vengas`, `para que vengas` | ES-SUBJ-PRES, ES-SUBJ-ADV | Parallel: `хочу, чтобы…` = `quiero que…`; `чтобы` = `para que` |
| ru-E8d | **Future in `si/cuando` clauses:** RU `Если будет дождь, я останусь`, `Когда я приеду` → `Si lloverá…`, `Cuando llegaré…` → Si llueve…, Cuando llegue | ES-COND-SI1, ES-SUBJ-ADV | `si` + present (never future); `cuando` + present **subjunctive** for the future |
| ru-E20 | **No backshift in reported speech:** RU keeps the speaker's tense (`Он сказал, что придёт`) → `Dijo que vendrá`, `Preguntó dónde vivo`; Spanish normally shifts (`vendría/iba a venir`, `vivía`) unless still true (then sev 0) | ES-IND-STMT, ES-PLUP-IND, ES-QUES-INDIR | Sequence of tenses is a tendency, not a trap: record `sev 0–1` when the content is still valid |

## 5. Syntax, pronouns, comparison

| Code | Pattern | IDs | Tip |
|---|---|---|---|
| ru-E9a | **Adjective before noun** (RU default): `una roja casa`, `el español libro`, `un grande problema` → una casa roja, el libro español, un gran problema | ES-ADJ-POS | Descriptive adjectives (colour, nationality, shape) go **after**; quantity/limiting and `buen/mal/gran` go before (apocope before a singular noun) |
| ru-E9b | **muy/mucho:** RU `очень` (invariable, before adj./adv./verb) vs `много`: `mucho bonito`, `Me gusta muy`, `Tengo mucho hambre` → muy bonito, me gusta mucho, mucha hambre | ES-ADV-INT, ES-DET-QUANT | `muy` + adjective/adverb only; `mucho` after verbs and before nouns (and agrees: `mucha hambre`) |
| ru-E10a (+) | **Positive:** Russian also uses double negation (`Я ничего не вижу`, `ни … ни`) = `No veo nada`, `ni … ni` | ES-NEG-DOUBLE, ES-NEG-NI | Reuse the RU habit for `no … nada/nadie/nunca` after the verb |
| ru-E10b | **`no` kept before a preverbal negative word** (RU always keeps `не`: `Никто не пришёл`) → `Nadie no vino`, `Nunca no voy` → Nadie vino, Nunca voy | ES-NEG-DOUBLE | Rule: negative word **before** the verb = no `no`; **after** the verb = `no` first (`No vino nadie`) |
| ru-E12a | **Infinitive after prepositions** (RU uses nouns/`после того как`): `después de comiendo`, `antes de que como`, `sin dicir` → después de comer, antes de comer, sin decir | ES-VERB-INF | Preposition + infinitive (never gerund); `al + inf` = "on/when doing" |
| ru-E12b | **Gerund = RU деепричастие (partly positive):** simultaneous manner is the same (`Читая, он ел` ≈ `Leyendo, comía`); errors: adjectival gerund and later actions: `una caja conteniendo libros`, `Salió, llegando a las ocho` → una caja que contiene libros, Salió y llegó a las ocho | ES-VERB-GER | Gerund only for an action simultaneous with the main verb (manner/cause); never to describe a noun or a later event |
| ru-E13a | **Clitic position:** RU pronouns follow/precede freely; learner puts them after: `Quiero ver lo`, `¿Puedes me ayudar?`, `Veo a él`, `Dame lo` → Lo quiero ver / Quiero verlo, ¿Me puedes ayudar?, Lo veo, Dámelo | ES-PRON-CLIT-POS, ES-PRON-DO, ES-PRON-IO, ES-IMP-CLIT, ES-MOD-PODER | Clitics go **before** a conjugated verb, **after and attached** to infinitive/gerund/affirmative imperative; `a él` only for emphasis |
| ru-E13b | **Clitic order / le→se:** `Le lo di`, `Lo me dijo` → Se lo di, Me lo dijo | ES-PRON-CLIT-ORD, ES-IMP-CLIT | Order: se/te/me/nos + lo/la/los/las (`se` is always first; `le/les` + `lo` becomes `se lo`) |
| ru-E13c | **Subject pronoun overuse:** RU needs `я/ты/он`; learner writes `Yo voy, yo tengo, yo quiero…` in every clause | ES-PRON-SUBJ | Not wrong: `sev 0–1`, unnatural. Verb endings carry the person; keep `yo/tú` only for contrast (`Yo, no; tú, sí`) |
| ru-E13d | **Question order** (RU free): `¿Dónde tu hermano vive?`, `¿Qué tu amigo quiere?` → ¿Dónde vive tu hermano?, ¿Qué quiere tu amigo? ⚠ `¿Qué tú quieres?` is normal Caribbean Spanish | ES-QUES-ORDER | Question word + verb + subject; in the Caribbean accept pronoun + verb |
| ru-E14a | **Superlative scope:** RU `самый … в/из` → `el más grande en el mundo`, `el mejor en la clase` → del mundo, de la clase | ES-ADJ-SUP | `el más … **de** + group/place`, never `en` |
| ru-E14b | **Comparatives:** `más bueno`, `muy mejor`, `más que diez`, `tan alto que yo` → mejor, mucho mejor, más de diez, tan alto como yo | ES-ADJ-COMP | `bueno/malo/grande/pequeño` → `mejor/peor/mayor/menor`; `más de` + number; `tan … como` (RU `такой же … как`) |
| ru-E22 | **Relatives:** RU `который / то, что` → `No entiendo que dices`, `Todo que sé`, `El libro que lo leí`, `La chica quien vive aquí`, `el hombre que su hijo` → lo que dices, todo lo que sé, que leí, que vive, cuyo hijo | ES-REL-QUE, ES-REL-LOQUE, ES-REL-CUYO | `lo que` = то, что; no resumptive pronoun; `quien` only after a preposition/in explicative clauses; `cuyo` = чей |
| ru-E23 | **también/tampoco:** RU `я тоже не` → `Yo también no`, `A mí también no` → Yo tampoco, A mí tampoco | ES-NEG-TAMPOCO | `también` = affirmative agreement, `tampoco` = negative; `ни я` = `yo tampoco` |

## 6. Lexis

| Code | Pattern | IDs | Tip |
|---|---|---|---|
| ru-S4 | **hacer overuse** (RU `делать` is broad): `hacer una decisión`, `hacer un error`, `hacer atención`, `hacer un paseo` → tomar una decisión, cometer un error, prestar atención, dar un paseo. ✔ correct: `hacer una pregunta`, `hacer deporte`, `hacer una foto`, `hacer la tarea` | ES-LEX-COLLOC | Teach collocations as chunks (`tomar/cometer/prestar/dar`), not by translating `принять/совершить` word by word |
| ru-S7 | **Anglicisms** (learners who know English): `hacer sentido`, `chequear`, `meeting`, `date`, `aplicar a un trabajo` → tener sentido, comprobar/revisar, reunión, cita, solicitar un trabajo (`chequear`, `aplicar` are common in Latin American media: `sev 0`) | ES-LEX-COLLOC, ES-LEX-FALSEF | Offer the native verb; do not penalise established regional loans |
| ru-S8a | **RU→ES false friends** (table below) | ES-LEX-FALSEF | Add the correct Spanish word to the `📖` gloss when the player asks about these |
| ru-S8b | **EN→ES false friends** (via English): `Estoy embarazada` (embarrassed), `actualmente` (actually), `éxito` (exit), `librería` (library), `asistir` (assist), `realizar` (realise), `carpeta` (carpet), `largo` (large), `soportar` (support), `introducir` (introduce someone), `sensible` (sensible), `sopa` (soap), `ropa` (rope), `constipado` (constipated; in Spain it means "with a cold"), `argumento` (quarrel) | ES-LEX-FALSEF | `embarazada` = pregnant (→ tener vergüenza); `actualmente` = currently (→ en realidad); `éxito` = success (→ salida); `librería` = bookshop (→ biblioteca); `asistir` = attend (→ ayudar); `realizar` = carry out (→ darse cuenta); `carpeta` = folder (→ alfombra); `largo` = long (→ grande); `soportar` = tolerate (→ apoyar); `introducir` = insert (→ presentar a); `sensible` = sensitive (→ sensato); `sopa` = soup (→ jabón); `ropa` = clothes (→ cuerda); `constipado` = with a cold (Spain) (→ estreñido); `argumento` = plot/reasoning (→ discusión) |
| ru-S9 | **Paronyms / near-homophones:** `pero/perro`, `caro/carro`, `cazar/casar/cansar`, `coser/cocer`, `hola/ola`, `a ver/haber`, `hecho/echo`, `tubo/tuvo` | ES-LEX-FALSEF (nearest); `ES-X-PARONYM` for pure sound-alikes (syllabus gap) | Minimal-pair drills in context; `caro` = expensive, `carro` = cart/car (Latin America) |
| ru-S10 | **Register flatness:** `muy bueno`, `muy bonito`, `cosa`, `pero` for everything → estupendo/fenomenal, precioso/hermoso, asunto/tema, sin embargo/en cambio | ES-CONN-FORMAL, ES-DISC-HEDGE, ES-LEX-NUANCE | At guidance ≥ 2 offer one stronger adjective per turn (💡), not a list |
| ru-S16 | **Calques of Russian phrases:** `Yo soy de acuerdo`, `Buen apetito`, `Me aburro por ti` (скучаю по тебе), `Tengo todo bien` (у меня всё хорошо), `Trabajo profesor` (работаю учителем), `Para mi opinión` → Estoy de acuerdo, Buen provecho / Que aproveche, Te echo de menos / Te extraño, Todo bien / Me va bien, Trabajo de profesor / Soy profesor, En mi opinión; also `colgar fideos en las orejas` (вешать лапшу на уши) → tomar el pelo | ES-DISC-OPINION, ES-LEX-IDIOM, ES-ADJ-PROG | Collect calques in the vocabulary profile; calques that **work**: `Me parece que` = `мне кажется`, `Depende de` = `зависит от`, `Tengo hambre`-type states are taught under E18 |
| ru-E19 | **знать = saber + conocer:** `Sé a María`, `Sé Madrid`, `Conozco hablar inglés` → Conozco a María, Conozco Madrid, Sé hablar inglés | ES-LEX-SABER, ES-PRETIMP-MEAN | `saber` = facts/skills (+ inf, + que); `conocer` = people, places, acquaintance |
| ru-E25 | **Large numbers:** `ciento personas`, `doscientos casas`, `dos miles`, `un millón euros`, `un billón` (миллиард) → cien personas, doscientas casas, dos mil, un millón de euros, mil millones. **⚠ `billón` = 10¹² (триллион)** | ES-NUM-LARGE | `mil` never plural; hundreds agree in gender (`doscientas casas`); `millón/millones` take `de`; миллиард = `mil millones` |
| ru-E26 (+) | **Positive:** Russian distinguishes what English merges: `видеть/смотреть` = `ver/mirar`; `слышать/слушать` = `oír/escuchar`; `просить/спрашивать` = `pedir/preguntar`; `принести/отнести` = `traer/llevar`; `идти/приходить` = `ir/venir` | ES-LEX-COLLOC, ES-PREP-VERB | Anchor Spanish pairs to RU pairs (and warn English-bridge errors `ask → *preguntar un café*`) |
| ru-E29 (+) | **Positive:** impersonal 3rd person plural `Говорят, что…` = `Dicen que…`; generic `ты`/`one` = `uno`, `tú` | ES-PASS-IMPERS | Reuse the RU habit for `dicen que`, `llaman a la puerta` |
| ru-E30 | **стать = ponerse / hacerse / volverse / quedarse / convertirse en:** `Me hice nervioso`, `Se puso médico` → Me puse nervioso, Se hizo médico | ES-VERB-CHANGE | `ponerse` = temporary mood/colour; `hacerse` = profession/religion/voluntary; `volverse` = lasting change; `quedarse` = result (calvo, ciego) |
| ru-E17 (+) | **Positive:** Russian has productive diminutives (`чашечка, домик`) = `-ito/-ita` (`tacita, casita`); spelling shifts before `-ito` (`amigo → amiguito`, `poco → poquito`, `chico → chiquito`) | ES-MORPH-DIM | Use the RU affective sense; drill the `c→qu`, `g→gu` changes |

### RU → ES false friends (S8a, verified)

| Russian | Learner writes (wrong) | Spanish meaning of that word | Correct Spanish |
|---|---|---|---|
| фамилия (surname) | `Mi familia es García` | familia = family | apellido |
| магазин (shop) | `Voy al magacín` | magacín = magazine / TV magazine | tienda |
| карта (map; bank/card) | `Voy a comprar una carta` | carta = letter, menu, playing card | mapa / tarjeta |
| роман (novel) | `Leo un romance` | romance = love affair, ballad | novela |
| лекция (lecture) | `Fui a una lectura` | lectura = reading; lección = lesson | clase / conferencia |
| интеллигентный (cultured, refined) | `Es una persona inteligente` (meaning cultured) | inteligente = smart (умный) | culto, educado, refinado |
| симпатичный (good-looking, nice) | `Es una chica simpática` (meaning attractive) | simpático = friendly, likeable | guapa, bonita |
| проспект (avenue) | `Vivo en el prospecto` | prospecto = leaflet / package insert | avenida |
| комплимент (compliment) | `Hizo un complemento` | complemento = accessory, complement | cumplido |
| миллиард | `un billón` | billón = 10¹² | mil millones |

## 7. Pronunciation, spelling and punctuation transfer

| Code | Pattern | IDs | Tip |
|---|---|---|---|
| ru-E15a | **b/v:** Spanish `b` and `v` are the same sound; RU speakers pronounce `v` as [v] (harmless) but cannot rely on sound for spelling: `bamos`, `llebar` → vamos, llevar | ES-ORTH-BV | Learn by word (visual memory/derivation: `llave → llevar`); pronounce both as `b` |
| ru-E15b | **h / j / g:** `h` is silent (RU speakers pronounce it [x]: `hola` → [xola]); `j`, and `g` before e/i, = RU `х` ✔. Spelling: `ablar`, `ora`, `hugar`, `jente` → hablar, hora, jugar, gente | ES-ORTH-H, ES-ORTH-CZS | `h` is never pronounced (except inside `ch` and a few loanwords); `ge/gi/je/ji` = [x] |
| ru-E15c | **ll / y:** RU `ль` or `й` replaces the Spanish palatal: `calle` → [kalje]; spelling `caye`, `yave` → calle, llave | ES-ORTH-LLY | `ll` and `y` sound alike; memorise per word (`pollo`, `playa`, `llave`, `yo`, `ya`) |
| ru-E15d | **c / z / s:** RU `ц` [ts] for `ce/ci` (`cena` → [tsena]); spelling where `c/z/s` sound alike (Latin America): `zero`, `sena`, `empezé`, `lapizes` → cero, cena, empecé, lápices | ES-ORTH-CZS, ES-GEN-PLUR | `z` before `e/i` changes to `c` (`empezar → empecé`, `lápiz → lápices`); `ce/ci` are never [ts] |
| ru-E15e | **Unstressed vowel reduction** (RU akanye `о→а`): `bueno` → [bwana]; Spanish keeps five clear vowels | — | Pronunciation only; not logged as an error in written play |
| ru-E15f | **Double consonants from RU loanwords:** `programma`, `grupa`, `profession`, `inmigración` written with `mm` (`immigración`), `terrasa` → programa, grupo, profesión, inmigración, terraza | ES-ORTH-DOUBLE, ES-ORTH-CZS | Spanish doubles only `cc`, `nn`, `ll`, `rr` (`acción`, `innato`, `calle`, `perro`); `группа/программа/профессия/коллега/эффект` → grupo, programa, profesión, colega, efecto |
| ru-E15g (+) | **Positive:** trilled `р` = `rr` ✔; `х` ≈ `j` ✔; `ч` ≈ `ch` ✔; `нь` ≈ `ñ` ✔; five vowels like Russian stressed vowels ✔ | ES-ORTH-TILDE | Use RU anchors: `ñ` = `нь` (`España` = `Эспанья`), `ch` = `ч` |
| ru-E24 | **Comma before `que`** (RU requires a comma before `что/который/чтобы`): `Creo, que viene`, `Dijo, que sí` → Creo que viene, Dijo que sí | ES-ORTH-PUNCT | No comma between a verb and its `que` clause; commas only for incidental/explicative clauses |
| ru-E28 (+) | **Positive:** Russian has lexical stress that shifts (`стол → столы`) and a stress mark in dictionaries; the accent mark in Spanish follows predictable rules | ES-ORTH-ACC | Teach stress first (say the word), then the rule: words stressed on the last syllable take a mark if they end in a vowel, `n` or `s` (`canción`, `café`); words stressed on the penultimate take a mark if they do **not** (`árbol`, `lápiz`); stress on the antepenultimate always takes one (`teléfono`) |

## 8. Politeness and register

| Code | Pattern | IDs | Tip |
|---|---|---|---|
| ru-E16a | **вы ↔ usted:** RU `вы` takes 2nd-person plural verbs and is also plural; Spanish `usted` takes **3rd singular** (`usted tiene`), plural `ustedes tienen`: `Usted tienes`, `¿Puedes usted ayudarme?`, `Ustedes tenéis` (in Latin America) → Usted tiene, ¿Podría usted ayudarme?, Ustedes tienen | ES-REG-USTED, ES-REG-PLURAL, ES-IMP-USTED | `usted` = `él/ella` verb; RU `вы` (formal sg.) ≠ `vosotros`; in Latin America plural is always `ustedes` |
| ru-E16b | **пожалуйста** covers `por favor`, `de nada`, `aquí tiene`, `adelante`: `Gracias` — `Por favor` → De nada | ES-REG-GREET | Gloss each use separately: please = por favor; you're welcome = de nada; here you are = tenga / aquí tiene |
| ru-E16c | **Bluntness:** RU `Дайте…`, `Хочу…` → `Dame un café`, `Quiero agua` to strangers → ¿Me pone/da un café, por favor?, Quisiera agua | ES-REG-REQ, ES-REG-REQ2 | Soften with `¿Me da…?`, `Quisiera…`, `¿Podría…?` and always `por favor`; `perdón` (small slip/passing), `disculpe` (attention), `lo siento` (regret) |

## 9. Positive transfer to exploit

| (+) code | Strength | Use |
|---|---|---|
| ru-E27 | gender + agreement concept | skip "what is gender"; teach only the mapping |
| ru-E7b | perfective/imperfective awareness | scaffold preterite vs imperfect; warn at E7a |
| ru-E8c | `чтобы` + past form | introduce `quiero que + subjunctive` as "хочу, чтобы" |
| ru-E10a | double negation | `no … nada/nadie`, `ni … ni` need no extra rule |
| ru-E5 | dative experiencer (`мне нравится`) | gustar-type verbs are *easier* than for English speakers |
| ru-E4 | animate accusative | personal `a` as "animate object marker" |
| ru-E6b | reflexive verbs; body parts without possessive | reflexive routine verbs |
| ru-E12b | simultaneous gerund = деепричастие | `estar + gerund`, `leyendo…` |
| ru-E17, ru-E26, ru-E29 | diminutives; ver/mirar, oír/escuchar, pedir/preguntar; `dicen que` | vocabulary and style |
| ru-E15g, ru-E28 | trilled `r`, `j`, `ch`, `ñ`; stress concept | pronunciation and accents |

**Persistence** (master hierarchy applied to Spanish): preposition calques (S6, E3, E4) and noun gender (S1a) are the most durable; article omission/overuse (E1) and ser/estar (E2b) resolve slowly and recur under pressure; clitic order (E13), `por/para` and subjunctive (E8) persist to B2; false friends and anglicisms (S8, S7) fade with exposure.
