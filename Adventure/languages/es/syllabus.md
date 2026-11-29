# Spanish grammar syllabus (stable IDs)

Single source of grammar IDs for the whole Adventure system (log `id`, `opportunities.item`, `grammar.md`, trainers). Modelled on the logic of the Instituto Cervantes *Plan Curricular* (PCIC), simplified for a game master.

## How to use

- **ID scheme:** `ES-<AREA>-<ELEMENT>`, uppercase, hyphens. **One ID = one element = one CEFR level.** Tiered topics are split into separate IDs (`ES-PRET-IND` regular/common use at A2, `ES-PRET-IRR2` further irregulars at B1). IDs are **never renamed or re-levelled** once used in a log; add new IDs instead.
- **CEFR** = the *intrinsic* level of the element (when it is typically mastered). The profile derives the player's *estimated* level per element from it (`solid` = intrinsic, `shaky` = one below, `gap` = two below; see `core/assessment-rubric.md` §4).
- **Typical learner error** column: frequent error patterns, esp. for Russian speakers. `wrong → right`. Accent/tilde omissions are **not** errors in lenient mode (see `typing.md`).
- **l1 code** = `ru-…` code from `languages/l1/ru-interference.md` (the catalogue is the source of truth). `(+)` marks **positive transfer** (a strength to exploit, never an error code). `—` = no specific L1 cause.
- Use a descriptive `ES-X-…` ID (and report a "syllabus gap") only if nothing here fits.
- Sections: tables per AREA → **Level index** → **Communicative functions → IDs**.

## GEN — Gender and number

| ID | Element | CEFR | Typical learner error (esp. Russian speakers) | l1 code |
|---|---|---|---|---|
| ES-GEN-NOUN | Noun gender; article and adjective agreement (el/la, un/una, -o/-a, -e, -ción/-dad) | A1 | `un leche blanco` → una leche blanca (gender copied from RU молоко n) | ru-S1a, ru-S1b, ru-S1c, ru-E27 (+) |
| ES-GEN-EXC | Gender vs ending: -ma masculine (el problema, el tema, el idioma), el mapa/día/planeta, la mano/foto/moto, el agua/las aguas; el/la estudiante, la médica | A2 | `la problema`, `el mano`, `la agua` → el problema, la mano, el agua | ru-S1a, ru-S1b |
| ES-GEN-PLUR | Regular plural: -s/-es, z → c (lápiz → lápices), -ión → -iones | A1 | `los lápizes` → los lápices; `cancións` → canciones | ru-E15d |
| ES-GEN-PLUR2 | Invariable and special plurals: los lunes, las crisis, el paraguas; stress shifts (carácter → caracteres, joven → jóvenes) | B1 | `los luneses` → los lunes; `los carácteres` → los caracteres | ru-S14a |

## ART — Articles

| ID | Element | CEFR | Typical learner error (esp. Russian speakers) | l1 code |
|---|---|---|---|---|
| ES-ART-FORM | Definite and indefinite articles (el/la/los/las, un/una/unos/unas) and contractions al/del | A1 | `voy a el cine` → al cine; `de el` → del; article missing: `Quiero libro` → un libro | ru-E1a |
| ES-ART-USE | Article vs no article: generic/abstract nouns take the article (me gusta la música); none after `ser` + unmodified profession, with unspecified nouns (tengo coche), in `en/a casa` | A2 | `me gusta música` → la música; `soy un profesor` → soy profesor; `voy a la casa` → a casa | ru-E1a, ru-E1b |

## DET — Determiners

| ID | Element | CEFR | Typical learner error (esp. Russian speakers) | l1 code |
|---|---|---|---|---|
| ES-DET-DEM | Demonstratives este/ese/aquel (+ esto/eso/aquello) agreeing with the noun | A1 | `esta libro` → este libro; `este` vs `esto` (noun vs neuter) | ru-S1a |
| ES-DET-POSS | Unstressed possessives mi/tu/su/nuestro/vuestro (agree with the possessed, not the owner) | A1 | `sus casa` → su casa; `la casa mi hermano` → la casa de mi hermano (RU genitive) | — |
| ES-DET-POSS2 | Stressed possessives mío/tuyo/suyo, el mío; un amigo mío; ¿es tuyo? | A2 | `Es mi` → Es mío; `el mi libro` → el mío / mi libro | — |
| ES-DET-QUANT | mucho/poco/bastante/demasiado, todo (todo el día, todos los días), cada, otro, mismo | A2 | `mucho gente` → mucha gente; `todo día` → todos los días; `un otro libro` → otro libro | ru-S1a |

## NUM — Numbers, time and dates

| ID | Element | CEFR | Typical learner error (esp. Russian speakers) | l1 code |
|---|---|---|---|---|
| ES-NUM-CARD | Cardinal numbers 0–100; un/uno/una; veintiuno, treinta y uno | A1 | `veinte y uno` → veintiuno; `uno libro` → un libro | — |
| ES-NUM-LARGE | Hundreds, thousands, millions, ordinals: cien/ciento, doscientas casas, mil (invariable), un millón **de** + noun, primer/tercer | A2 | `ciento personas` → cien; `dos miles` → dos mil; `un millón euros` → un millón de euros; `billón` for 10⁹ → mil millones | ru-E25 |
| ES-TIME-CLOCK | Telling time and days/dates: es la una / son las tres y media; a las tres; el lunes; el 5 de mayo; en mayo | A1 | `es las tres` → son las tres; `en las tres` → a las tres; `en lunes` → el lunes | ru-E11 |
| ES-TIME-HACE | hace + time (ago), hace … que, dentro de + time (in) | A2 | `a través de una semana` → dentro de una semana; `tres días` (for ago) → hace tres días | ru-E11 |
| ES-TIME-DESDE | desde / desde hace / llevar + time (duration up to now) | B1 | `Vivo aquí tres años` → Vivo aquí desde hace tres años; `desde tres años` → desde hace tres años | ru-E7c |

## ADJ — Adjectives, adverbs, comparison

| ID | Element | CEFR | Typical learner error (esp. Russian speakers) | l1 code |
|---|---|---|---|---|
| ES-ADJ-POS | Adjective position (after the noun; before for quantity/limiting) and apocope (buen, mal, gran, primer, tercer, algún, ningún) | A2 | `una roja casa` → una casa roja; `un grande problema` → un gran problema; `un bueno libro` → un buen libro | ru-E9a |
| ES-ADJ-COMP | Comparatives: más/menos … que, tan … como, tanto … como, mejor/peor/mayor/menor, más de + number | A2 | `más bueno` → mejor; `muy mejor` → mucho mejor; `más que diez` → más de diez; `tan alto que yo` → como yo | ru-E14b |
| ES-ADJ-SUP | Superlatives: el más … de, -ísimo, lo más … posible | B1 | `el más alto en la clase` → de la clase; `muy buenísimo` → buenísimo | ru-E14a |
| ES-ADJ-PROG | Progressive comparison: cuanto más … (más/menos), cada vez más/menos | B2 | `El más estudio, el más aprendo` → Cuanto más estudio, más aprendo (calque of RU чем … тем) | ru-S16 |
| ES-ADV-INT | muy vs mucho; poco, bastante, demasiado as adverbs | A1 | `mucho bonito` → muy bonito; `me gusta muy` → me gusta mucho; `mucho hambre` → mucha hambre | ru-E9b |
| ES-ADV-YA | ya, todavía/aún, ya no, todavía no | A2 | `Todavía he comido` → Ya he comido; `No ya vive aquí` → Ya no vive aquí | — |

## PRON — Pronouns

| ID | Element | CEFR | Typical learner error (esp. Russian speakers) | l1 code |
|---|---|---|---|---|
| ES-PRON-SUBJ | Subject pronouns; dropping them; tú/usted choice | A1 | `Yo voy, yo tengo, yo quiero…` in every clause (not wrong: sev 0–1, unnatural) | ru-E13c |
| ES-PRON-TONIC | Prepositional pronouns: para mí, conmigo, contigo, entre tú y yo, según tú | A2 | `para yo` → para mí; `con yo` → conmigo | — |
| ES-PRON-DO | Direct object pronouns lo/la/los/las; agree with the noun's Spanish gender | A2 | `El coche está roto, hay que repararla` → repararlo (RU машина f); `Veo a él` → Lo veo | ru-S11, ru-E13a |
| ES-PRON-IO | Indirect object pronouns me/te/le/nos/os/les (+ a + noun) | A2 | `Doy a ella el libro` → Le doy el libro; `Les dije a Ana` → Le dije | ru-E13a |
| ES-PRON-CLIT-POS | Clitic position: before the conjugated verb or attached to infinitive/gerund | A2 | `Quiero ver lo` → Quiero verlo / Lo quiero ver; `¿Puedes me ayudar?` → ¿Puedes ayudarme? | ru-E13a |
| ES-PRON-CLIT-ORD | Clitic order (se/te/me + lo/la) and le/les → se before lo/la | B1 | `Le lo di` → Se lo di; `Lo me dijo` → Me lo dijo | ru-E13b |
| ES-PRON-LO | Neuter `lo`: lo + adjective (lo bueno, lo difícil), predicate `lo` (¿Es médico? — Sí, lo es) | B2 | `el bueno de la ciudad` → lo bueno de la ciudad | — |
| ES-REFL-BASIC | Reflexive verbs/pronouns: me llamo, levantarse, lavarse las manos, ponerse la ropa | A1 | `Yo levanto a las siete` → me levanto; `Lavo las manos` → Me lavo las manos; `Pongo la chaqueta` → Me pongo | ru-E6a, ru-E6b (+) |
| ES-REFL-MEAN | Pronominal verbs and meaning shifts: irse, dormirse, quedarse, acordarse de, darse cuenta de, olvidarse de; reciprocal (se quieren) | B1 | `Yo acuerdo de ti` → Me acuerdo de ti; `Voy` (= leave) → Me voy | ru-E6a |

## COP — ser, estar, hay, tener

| ID | Element | CEFR | Typical learner error (esp. Russian speakers) | l1 code |
|---|---|---|---|---|
| ES-SER-ID | `ser`: identity, origin, nationality, profession, material, possession, time/date, inherent description | A1 | `Yo estudiante` (RU has no present copula) → Soy estudiante; `Estoy médico` → Soy médico | ru-E2a, ru-E2b |
| ES-ESTAR-LOC | `estar`: location of people and things | A1 | `Madrid es en España` → está en España; `Mi casa es cerca` → está cerca | ru-E2b |
| ES-ESTAR-STATE | `estar`: temporary states and moods (cansado, contento, enfermo, casado) | A1 | `Soy cansado` → Estoy cansado; `Soy enfermo` → Estoy enfermo | ru-E2b |
| ES-SER-ADJ | Adjectives that change meaning with ser/estar: aburrido, listo, malo, rico, vivo, seguro, atento, verde | B1 | `Estoy muy listo` (meant clever) → Soy muy listo; `Mi hijo es malo` (meant ill) → está malo | ru-E2b |
| ES-SER-EVENT | `ser` for where/when an event takes place: La fiesta es en mi casa | B1 | `La fiesta está en mi casa` → es en mi casa | ru-E2b |
| ES-ESTAR-RESULT | `estar` + participle (resulting state): está cerrado, estaba escrito | B1 | `La puerta es cerrada` → La puerta está cerrada | ru-E2b |
| ES-SER-PASS | Passive voice `ser` + participle (+ por); contrast with se-passive | B2 | `La casa estuvo construida en 1900` → fue construida; `fue escrito de Cervantes` → por | ru-E2b |
| ES-HAY-EST | `hay` (indefinite existence) vs `estar` (definite, located) | A1 | `En la mesa está un libro` → hay un libro; `Hay el libro en la mesa` → El libro está en la mesa | ru-E21 |
| ES-HAY-TENER | `tener` (possession, age) vs `haber` (hay; auxiliary only) | A1 | `Tengo comido` → He comido; `Hay un perro en mi casa` (meant I have) → Tengo un perro | — |
| ES-LEX-TENER | `tener` + noun for states and age (hambre, sed, frío, calor, sueño, miedo, razón, X años); weather with `hacer` (hace frío) | A1 | `Estoy frío`, `Soy 20 años` → Tengo frío, Tengo 20 años; `Es frío hoy` → Hace frío; careful: `estoy caliente` is sexual → tengo calor | ru-E18 |

## GUST — gustar-type verbs

| ID | Element | CEFR | Typical learner error (esp. Russian speakers) | l1 code |
|---|---|---|---|---|
| ES-GUST-BASIC | me gusta/gustan + noun or infinitive; a mí me gusta; querer a (people) vs gustar (things) | A1 | `Yo gusto el chocolate` → Me gusta el chocolate; `Me gusta los libros` → Me gustan los libros; `Me gusta mi madre` → Quiero a mi madre | ru-E5 |
| ES-GUST-VERBS | Verbs like gustar: encantar, interesar, doler, molestar, parecer, apetecer, faltar, importar | A2 | `Yo encanto la música` → Me encanta la música; `Mi cabeza duele` → Me duele la cabeza | ru-E5 |

## PREP — Prepositions

| ID | Element | CEFR | Typical learner error (esp. Russian speakers) | l1 code |
|---|---|---|---|---|
| ES-PREP-A | `a`: direction/destination, time (a las tres), manner (a pie); a + el = al | A1 | `Voy en la escuela` → a la escuela; `Llegué en Madrid` → a Madrid | ru-S6a |
| ES-PREP-DE | `de`: origin, possession, material, topic; de + el = del | A1 | `la casa mi hermano` → la casa de mi hermano; `Soy en Rusia` → Soy de Rusia | ru-S6a |
| ES-PREP-EN | `en`: location, transport, month/year, language | A1 | `Estoy a la oficina` → en la oficina; `Viajo con tren` → en tren; `en el año pasado` → el año pasado | ru-S6a, ru-E11 |
| ES-PREP-PARA | `para`: purpose, recipient, destination, deadline, opinion | A2 | `Es un regalo por ti` → para ti; `Estudio por trabajar` → para trabajar | ru-E3 |
| ES-PREP-POR | `por`: cause, exchange, route, duration, per, agent | A2 | `Gracias para todo` → por todo; `Pagué 5 euros para el libro` → por el libro; `Llegué tarde para el tráfico` → por el tráfico | ru-E3 |
| ES-PREP-PORPARA | `por` vs `para` contrast and fixed phrases (por eso, para siempre, estar por/para) | B1 | `Trabajo por una empresa` → para una empresa; `Lo hice para ti` (meant because of you) → por ti | ru-E3 |
| ES-PREP-PERS | Personal `a` before definite human direct objects (veo a Ana; busco a mi hijo vs busco un coche) | A2 | `Veo mi hermano` → Veo a mi hermano; `Visito a Madrid` → Visito Madrid | ru-E4 |
| ES-PREP-VERB | Frequent verb + preposition: ir a, venir de, hablar de/con, pensar en, vivir en, ayudar a; no preposition: esperar, buscar, escuchar, mirar | A2 | `Espero para el autobús` → Espero el autobús; `Pienso de ti` → en ti; `Busco para mis llaves` → Busco mis llaves | ru-S6b |
| ES-PREP-VERB2 | Verb/adjective + preposition: soñar con, depender de, casarse con, enamorarse de, preocuparse por, acordarse de, contar con, harto de | B1 | `Sueño de ti` → Sueño contigo; `Me casé en ella` → con ella; `Me enamoré en ella` → de ella | ru-S6b |

## QUES — Questions

| ID | Element | CEFR | Typical learner error (esp. Russian speakers) | l1 code |
|---|---|---|---|---|
| ES-QUES-BASIC | Question words (qué, quién, dónde, cuándo, cómo, cuánto, cuál, por qué), yes/no questions with ¿ ? | A1 | `¿Cuánto personas?` → ¿Cuántas personas?; `¿Qué es tu teléfono?` → ¿Cuál es tu teléfono? (RU какой) | — |
| ES-QUES-ORDER | Word order in questions: verb before subject after the question word | A2 | `¿Dónde tu hermano vive?` → ¿Dónde vive tu hermano? (pronoun subject is normal in the Caribbean: sev 0) | ru-E13d |
| ES-QUES-INDIR | Indirect questions: no sé qué/dónde/si…; me pregunto si; ¿sabes si…? | B1 | `No sé si ¿viene?` → No sé si viene; `Preguntó a él dónde vive` → Le preguntó dónde vivía | ru-E20 |

## NEG — Negation

| ID | Element | CEFR | Typical learner error (esp. Russian speakers) | l1 code |
|---|---|---|---|---|
| ES-NEG-BASIC | `no` + verb; nunca, nada, nadie, ningún | A1 | `Quiero no ir` → No quiero ir | — |
| ES-NEG-DOUBLE | Negative words: no … nada/nadie/nunca; a preverbal negative word drops `no` | A2 | `Nadie no vino` → Nadie vino / No vino nadie; `Nunca no voy` → Nunca voy (RU needs не: positive for no … nada) | ru-E10a (+), ru-E10b |
| ES-NEG-TAMPOCO | también / tampoco (yo también, yo tampoco, a mí tampoco) | A2 | `Yo también no` → Yo tampoco; `A mí también no` → A mí tampoco | ru-E23 |
| ES-NEG-NI | `ni … ni`, `no … sino`, `ni siquiera` | B1 | `No es rojo pero azul` → No es rojo sino azul; `No tengo ni tiempo ni dinero` ✔ (RU ни … ни) | ru-E10a (+) |

## PRES — Present indicative

| ID | Element | CEFR | Typical learner error (esp. Russian speakers) | l1 code |
|---|---|---|---|---|
| ES-PRES-REG | Regular present (-ar/-er/-ir), person endings | A1 | `tú habla` → hablas; `yo comer` → como | — |
| ES-PRES-STEM | Stem-changing verbs e>ie, o>ue, e>i, u>ue (querer, poder, pedir, jugar) | A1 | `Yo quero` → quiero; `ellos pedan` → piden; `puedemos` → podemos | — |
| ES-PRES-IRR | Very irregular present: ser, estar, ir, tener, venir, decir, hacer, oír | A1 | `yo vo` → voy; `él tene` → tiene; `nosotros sonmos` → somos | — |
| ES-PRES-YO | Irregular yo forms: -go (salgo, pongo, hago, traigo), -zco (conozco), sé, doy, veo; spelling (escojo, sigo) | A2 | `yo hacio` → hago; `conoco` → conozco; `salo` → salgo | — |

## PER — Modal verbs and verbal periphrases

| ID | Element | CEFR | Typical learner error (esp. Russian speakers) | l1 code |
|---|---|---|---|---|
| ES-PER-IR-A | `ir a` + infinitive (near future); vamos a + inf | A1 | `Voy comer` → Voy a comer; `Voy a ir en Madrid` → a Madrid | ru-S6a |
| ES-MOD-OBLIG | tener que / hay que / deber / necesitar + infinitive | A1 | `Tengo ir` → Tengo que ir; `Debo de ir` (obligation) → Debo ir | — |
| ES-MOD-PODER | poder / saber + infinitive (ability, permission, request) | A1 | `Puedo me ir?` → ¿Puedo irme?; `Yo puedo español` → Hablo español / Sé español | ru-E13a |
| ES-PER-ESTAR-GER | `estar` + gerund (action in progress); gerund forms (-ando/-iendo/-yendo) | A2 | `Estoy comer` → Estoy comiendo; `leiendo` → leyendo (RU has no progressive: underuse is normal) | — |
| ES-PER-EMPEZAR | empezar a / ponerse a / dejar de / acabar de / volver a + infinitive | A2 | `Empiezo estudiar` → Empiezo a estudiar; `Dejé fumar` → Dejé de fumar; `Vuelvo hacerlo` → Vuelvo a hacerlo | ru-S6b |
| ES-PER-SEGUIR | seguir/continuar + gerund; llevar + time + gerund | B1 | `Sigo estudio` → Sigo estudiando; `Llevo tres años vivir aquí` → viviendo aquí | ru-E7c |
| ES-MOD-PROB | Probability/deduction: debe de + inf, tener que (deduction), a lo mejor + indicative, future/conditional of conjecture (estará en casa) | B1 | `A lo mejor venga` → A lo mejor viene; `Debe ir` (deduction) → Debe de ir | — |

## PAST — Past tenses

| ID | Element | CEFR | Typical learner error (esp. Russian speakers) | l1 code |
|---|---|---|---|---|
| ES-PRET-IND | Preterite: regular forms, spelling changes (busqué, llegué, empecé), use for completed past actions | A2 | `buscé`, `llegé` → busqué, llegué; `Ayer leía un libro` (finished) → leí | ru-E7a, ru-E7b (+) |
| ES-PRET-IRR | Frequent irregular preterites: ser/ir (fui), hacer, tener, estar, venir, decir, poder, poner, dar, ver | A2 | `hací` → hice; `tenió` → tuvo; `dició` → dijo; `fui` (ir/ser) mix-ups | — |
| ES-PRET-IRR2 | Further irregular preterites: -j- (dijeron, trajeron, condujeron), saber/querer/caber/andar (supe, quise, cupe, anduve); 3rd-person stem changes (pidió, durmió, sintió, leyó, oyó, construyó) | B1 | `pedió` → pidió; `dijieron` → dijeron; `leió` → leyó | — |
| ES-IMPF-IND | Imperfect: forms (-aba/-ía; irregular ser, ir, ver) and uses (habit, description, background, age/time in the past) | A2 | `Cuando era niño, fui al parque cada día` → iba; `eramos` → éramos | ru-E7b (+) |
| ES-PRETIMP-CONTR | Preterite vs imperfect in narration: event vs background; interruption; completed duration | B1 | `Vivía tres años en Madrid` → Viví tres años; `Mientras comí, sonó el teléfono` → comía | ru-E7a |
| ES-PRETIMP-MEAN | Verbs whose meaning changes with the tense: saber (supe/sabía), conocer, querer, poder, tener | B2 | `Ayer sabía la noticia` (found out) → supe; `No quería ir` (refused) → No quise ir | ru-E7b (+), ru-E19 |
| ES-PERF-FORM | Present perfect: he/has/ha + participle; irregular participles (hecho, dicho, escrito, visto, puesto, vuelto, abierto, roto, muerto) | A2 | `He hacido` → He hecho; `Ha abrido` → Ha abierto; `has escribido` → escrito | — |
| ES-PERF-USE | Perfect vs preterite with time markers (hoy, esta semana, alguna vez, ya vs ayer) and regional use (Spain vs Latin America) | B1 | `Ayer he comido` → Ayer comí (error in every variety); `Hoy comí` is normal in Latin America: sev 0 | — |
| ES-PLUP-IND | Pluperfect: había + participle (anteriority in the past) | B1 | `Cuando llegué, ya salió` → ya había salido; `Dijo que ya lo hizo` → lo había hecho | ru-E20 |

## FUT — Future, conditional and si-clauses

| ID | Element | CEFR | Typical learner error (esp. Russian speakers) | l1 code |
|---|---|---|---|---|
| ES-FUT-REG | Future simple, regular (-é, -ás, -á, -emos, -éis, -án) | A2 | `Voy a trabajaré` → trabajaré / voy a trabajar; `comeré` ✔ (RU буду + inf is analytic) | — |
| ES-FUT-IRR | Irregular future stems: tendr-, podr-, har-, dir-, sabr-, saldr-, pondr-, vendr-, querr-, habr- | B1 | `tenderé` → tendré; `haceré` → haré; `poderé` → podré | — |
| ES-COND-IND | Conditional: forms and uses (me gustaría, podría, yo en tu lugar iría; dijo que vendría) | B1 | `Yo gustaría` → Me gustaría; `tenería` → tendría | — |
| ES-COND-PERF | Conditional perfect: habría + participle (unrealised past) | B2 | `habría vienido` → habría venido; `Habría ir` → Habría ido | — |
| ES-COND-SI1 | si + present → present/future/imperative (real condition) | A2 | `Si mañana lloverá, me quedaré` → Si llueve, me quedo/quedaré (RU если будет) | ru-E8d |
| ES-COND-SI2 | si + imperfect subjunctive → conditional (hypothetical present/future) | B2 | `Si tendría dinero, compraría` → Si tuviera dinero | ru-E8b |
| ES-COND-SI3 | si + pluperfect subjunctive → conditional perfect (unreal past) | B2 | `Si habría sabido, habría venido` → Si hubiera sabido | ru-E8b |
| ES-COND-MIX | Mixed conditionals: Si hubiera estudiado, ahora tendría trabajo | C1 | `Si habría estudiado, ahora trabajaría` → hubiera estudiado | ru-E8b |

## IMP — Imperative

| ID | Element | CEFR | Typical learner error (esp. Russian speakers) | l1 code |
|---|---|---|---|---|
| ES-IMP-TU | Affirmative tú imperative: regular (habla, come, escribe) + irregular (di, haz, ve, pon, sal, sé, ten, ven) | A2 | `Dice la verdad` → Di la verdad; `Hace esto` → Haz esto | — |
| ES-IMP-USTED | Formal imperative usted/ustedes (present-subjunctive forms: hable, coma, venga) | A2 | `Abre la puerta, señor` → Abra la puerta | ru-E16a |
| ES-IMP-NEG | Negative imperative (present-subjunctive forms): no hables, no comas, no vayas | A2 | `No habla` → No hables; `No ve` → No vayas; `no di` → no digas | — |
| ES-IMP-CLIT | Imperative with clitics: dímelo, dámelo, siéntate, no me lo digas | B1 | `Dame lo` → Dámelo; `No lo me digas` → No me lo digas | ru-E13a, ru-E13b |

## SUBJ — Subjunctive

| ID | Element | CEFR | Typical learner error (esp. Russian speakers) | l1 code |
|---|---|---|---|---|
| ES-SUBJ-PRES | Present subjunctive: forms (regular, stem-changing, irregular: sea, vaya, haya, esté, dé, sepa) and wish/influence triggers: querer que, esperar que, pedir que, preferir que, ojalá | B1 | `Quiero que vienes` → vengas; `Quiero tú venir` → Quiero que vengas; `Ojalá viene` → venga | ru-E8a, ru-E8c (+) |
| ES-SUBJ-IMPERS | Impersonal expressions: es importante/necesario/mejor/posible que + subj (vs es verdad/evidente que + ind) | B1 | `Es necesario que hablas` → hables; `Es verdad que sea` → es | ru-E8a |
| ES-SUBJ-ADV | Subjunctive for future time and purpose: cuando/en cuanto/hasta que/después de que + subj; para que + subj | B1 | `Cuando llegaré, te llamo` → Cuando llegue; `para que sabes` → para que sepas | ru-E8d |
| ES-SUBJ-EMOT | Emotion and evaluation: me alegra/molesta/sorprende que, es una pena que, tengo miedo de que, siento que | B2 | `Me alegro que vienes` → de que vengas; `Es una pena que no puedes` → puedas | ru-E8a |
| ES-SUBJ-DOUBT | Doubt, denial, probability: no creo que, dudo que, es posible que, quizás/tal vez + subj vs creo que + indicative | B2 | `No creo que es verdad` → sea; `Creo que sea` → que es | ru-E8a |
| ES-SUBJ-REL | Subjunctive in relative clauses with unknown/non-existent antecedent: busco a alguien que hable, no hay nadie que sepa | B2 | `Busco un secretario que habla ruso` → hable; `No conozco a nadie que sabe` → sepa | ru-E8a |
| ES-SUBJ-CONJ | Conjunctions with subjunctive: antes de que, sin que, a menos que, con tal de que, a no ser que, aunque (hypothetical) | B2 | `antes de que llega` → llegue; `sin que lo sé` → sepa | ru-E8a |
| ES-SUBJ-IMPF | Imperfect subjunctive (-ra/-se) and sequence of tenses: quería que vinieras, no creía que fuera, quisiera; reported requests (me pidió que viniera) | B2 | `Quería que vienes` → viniera; `Me dijo que vengo` (a request) → que viniera; `vinieran`/`vinieras` mix | ru-E8a |
| ES-SUBJ-FUT | Future subjunctive (si hubiere, quienquiera que fuere) in legal/literary texts | C2 | recognition only | — |

## REL — Relative clauses

| ID | Element | CEFR | Typical learner error (esp. Russian speakers) | l1 code |
|---|---|---|---|---|
| ES-REL-QUE | Relative `que` (el hombre que vive aquí; el libro que leo) | A2 | `El libro que lo leí` → que leí; `La chica quien vive aquí` → que vive | ru-E22 |
| ES-REL-PREP | Relatives after prepositions: la chica con la que hablo / con quien; el sitio donde / en el que vivo | B1 | `La ciudad que vivo` → en la que vivo / donde vivo; `la chica que hablo con` → con la que hablo | — |
| ES-REL-LOQUE | `lo que`, `todo lo que`, `lo cual` (RU то, что) | B1 | `No entiendo que dices` → lo que dices; `Todo que sé` → Todo lo que sé | ru-E22 |
| ES-REL-CUYO | `cuyo/cuya/cuyos/cuyas` (agrees with the thing possessed) | B2 | `El hombre que su hijo vive aquí` → cuyo hijo; `el autor cuya libros` → cuyos libros | ru-E22 |

## IND — Reported speech

| ID | Element | CEFR | Typical learner error (esp. Russian speakers) | l1 code |
|---|---|---|---|---|
| ES-IND-STMT | Reported statements and questions: dijo que…, preguntó si/qué; tense and deixis shifts (mañana → al día siguiente, aquí → allí) | B1 | `Dijo que mañana llegará` (past report, no longer true) → que al día siguiente llegaría; `Preguntó que dónde vivo` → dónde vivía (sev 0–1 if still valid) | ru-E20 |

## PASS — Se-passive and impersonal constructions

| ID | Element | CEFR | Typical learner error (esp. Russian speakers) | l1 code |
|---|---|---|---|---|
| ES-PASS-SE | Se-passive: se + 3rd person agreeing with the subject (se venden pisos, se habla español) | B1 | `Se vende pisos` → Se venden pisos; `Es hablado español aquí` → Se habla español | — |
| ES-PASS-IMPERS | Impersonal: se + 3rd singular (se vive bien aquí; se busca a un chico), 3rd plural (dicen que), uno/tú generic | B1 | `Se buscan a los ladrones` → Se busca a los ladrones; `Dicen que…` ✔ (RU говорят) | ru-E29 (+) |
| ES-PASS-ACCID | Accidental or unplanned `se`: se me cayó, se me olvidó, se le rompieron (agrees with the thing) | B2 | `Se me cayó los platos` → Se me cayeron los platos; `Caí el vaso` → Se me cayó el vaso | — |

## VERB — Non-finite forms and change verbs

| ID | Element | CEFR | Typical learner error (esp. Russian speakers) | l1 code |
|---|---|---|---|---|
| ES-VERB-INF | Infinitive as noun and after prepositions: antes de/después de/para/sin/al + infinitive | A2 | `después de comiendo` → después de comer; `sin dicir` → sin decir | ru-E12a |
| ES-VERB-GER | Adverbial gerund (manner, simultaneity, cause); not as adjective, not for later actions | B2 | `Hay una caja conteniendo libros` → que contiene; `Salió de casa, llegando a las ocho` → y llegó | ru-E12b |
| ES-VERB-CHANGE | Verbs of change: ponerse (temporary: nervioso), volverse (loco), hacerse (profession, religion), quedarse (calvo), convertirse en | B2 | `Me hice nervioso` → Me puse nervioso; `Se puso médico` → Se hizo médico (RU стать covers all) | ru-E30 |

## CONN — Connectors and discourse

| ID | Element | CEFR | Typical learner error (esp. Russian speakers) | l1 code |
|---|---|---|---|---|
| ES-CONN-BASIC | y/e, o/u, pero, porque, también, entonces, cuando | A1 | `Ana y Isabel` → Ana e Isabel; `siete o ocho` → siete u ocho | — |
| ES-CONN-SEQ | Sequencing: primero, luego, después, entonces, al final, por último | A2 | `Después que comer` → Después de comer | — |
| ES-CONN-CAUSE | Cause and consequence: porque, como, ya que, por eso, así que, por lo tanto, tan … que | B1 | `Llegué tarde porque el tráfico` → por el tráfico (porque + clause only) | ru-E3 |
| ES-CONN-CONTR | Contrast and concession: sin embargo, en cambio, aunque + indicative, a pesar de (que), mientras que | B1 | `A pesar que llovía` → a pesar de que; `Sin embargo, pero…` → Sin embargo, | — |
| ES-CONN-FORMAL | Formal connectors and text structure: no obstante, por consiguiente, dado que, en cuanto a, en primer lugar … en segundo lugar, en definitiva | B2 | flat chains of `pero`/`y`/`porque`; `en conclusión de` → en conclusión | ru-S10 |
| ES-DISC-FILLER | Fillers and reactions: bueno, pues, a ver, o sea, vale, ¿en serio?, ¡no me digas!, ¡qué bien! | B1 | RU fillers kept (`ну`, `значит`) or none → bueno, pues, o sea | — |
| ES-DISC-OPINION | Opinion, agreement, disagreement: creo que, me parece que, en mi opinión, para mí, (no) estoy de acuerdo, tienes razón | B1 | `Yo soy de acuerdo` → Estoy de acuerdo; `Pienso de que` → Pienso que; `Para mi opinión` → En mi opinión | ru-S16 |
| ES-DISC-HEDGE | Hedging and nuance: parece que, al parecer, según dicen, en principio, más bien, todo apunta a que | C1 | flat assertion `Es así.` → Todo apunta a que sí; over-direct tone | ru-S10 |

## REG — Register and politeness

| ID | Element | CEFR | Typical learner error (esp. Russian speakers) | l1 code |
|---|---|---|---|---|
| ES-REG-GREET | Greetings, farewells, thanks, apologies: hola, buenos días/tardes/noches, hasta luego, gracias, de nada, perdón, lo siento | A1 | `Gracias — Por favor` → De nada; `buenos tardes` → buenas tardes | ru-E16b |
| ES-REG-USTED | tú vs usted: usted takes 3rd-person verb forms; when to use each | A1 | `Usted tienes` → Usted tiene; `¿Cómo estás?` to an older stranger → ¿Cómo está? | ru-E16a |
| ES-REG-PLURAL | Plural address: ustedes (Latin America; formal everywhere) vs vosotros (Spain, informal): habláis, coméis, vivís | A2 | `Ustedes tenéis` → Ustedes tienen; `Vosotros hablan` → habláis | ru-E16a |
| ES-REG-VOS | Voseo: vos + forms (vos tenés, sos, hablás, vení, decime) in rioplatense and parts of Central America | B1 | `Vos eres` → Vos sos (mixed paradigms) | — |
| ES-REG-REQ | Basic requests and offers: quiero, ¿me da/pone…?, ¿puedo…?, por favor, ¿tiene…? | A2 | `Dame un café` (to a waiter) → ¿Me pones/das un café, por favor?; `Quiero café` → Quiero un café | ru-E16c |
| ES-REG-REQ2 | Polite formulas: quisiera, me gustaría, ¿podría…?, ¿le importaría…?, ¿sería tan amable de…? | B1 | `¿Podrías usted ayudarme?` → ¿Podría ayudarme?; bare imperatives (Дайте…) | ru-E16c |
| ES-REG-REQ3 | Formal/written politeness: le agradecería que + imperfect subjunctive, le ruego que + subj, quedo a su disposición | B2 | `Le agradezco que me envía` → Le agradecería que me enviara | ru-E8a |
| ES-REG-COLLOQ | Colloquial register and interjections: vale, guay, tío, ¡anda!, ¡hombre!, chévere, padre, bacán (variety-bound) | B2 | mixing varieties or registers in one scene (sev 0 unless it confuses) | — |

## MORPH — Word formation

| ID | Element | CEFR | Typical learner error (esp. Russian speakers) | l1 code |
|---|---|---|---|---|
| ES-MORPH-DIM | Diminutives -ito/-ita, -cito, -illo; spelling c → qu, g → gu (chiquito, amiguito); affective and softening uses | B1 | `amigito` → amiguito; `poquito` ✔; overuse/under-use of softening (RU has rich diminutives) | ru-E17 (+) |

## LEX — Lexis at the grammar interface

| ID | Element | CEFR | Typical learner error (esp. Russian speakers) | l1 code |
|---|---|---|---|---|
| ES-LEX-SABER | saber vs conocer (RU знать covers both) | A2 | `Sé a María` → Conozco a María; `Conozco hablar inglés` → Sé hablar inglés | ru-E19 |
| ES-LEX-COLLOC | Verb–noun collocations: tomar una decisión, cometer un error, prestar atención, tener sentido, dar un paseo, hacer una pregunta | B1 | `hacer una decisión` → tomar; `hacer un error` → cometer; `hacer sentido` → tener sentido | ru-S4, ru-S7 |
| ES-LEX-FALSEF | False friends and cognate traps (RU→ES and EN→ES): apellido/familia, tienda/magacín, mapa·tarjeta/carta, novela/romance, embarazada, éxito, actualmente | B1 | `Mi familia es García` → apellido; `Estoy embarazada` (meant embarrassed) → Me da vergüenza | ru-S8a, ru-S8b |
| ES-LEX-IDIOM | Idioms and fixed expressions (costar un ojo de la cara, tomar el pelo, estar en las nubes) | C1 | literal calques of RU idioms (вешать лапшу на уши → `colgar fideos en las orejas`) → tomar el pelo | ru-S16 |
| ES-LEX-NUANCE | Near-native register: irony, wordplay, stylistic choice, regional idioms | C2 | flat, repetitive register | ru-S10 |

## ORTH — Orthography

| ID | Element | CEFR | Typical learner error (esp. Russian speakers) | l1 code |
|---|---|---|---|---|
| ES-ORTH-ACC | Written accent marks (agudas, llanas, esdrújulas; -ción, -és); see `typing.md` | A2 | `cancion` → canción; `telefono` → teléfono (lenient mode: not an error) | ru-E28 (+) |
| ES-ORTH-TILDE | `ñ`, `¿ ¡`, `ü` | A1 | `espanol` → español; `¿Como estas?` without ¿ (lenient mode: not an error) | ru-E15g (+) |
| ES-ORTH-DIAC | Diacritic accents: tú/tu, él/el, sí/si, más/mas, té/te, qué/que… | B1 | `Tu eres` → Tú eres; `el me dijo` → Él me dijo (meaning-changing cases only) | — |
| ES-ORTH-BV | b / v | A2 | `bamos` → vamos; `llebar` → llevar | ru-E15a |
| ES-ORTH-H | silent h; h vs no h (hacer, hay, ahora; ay) | A2 | `ablar` → hablar; `ora` → hora; `hugar` → jugar | ru-E15b |
| ES-ORTH-LLY | ll / y | A2 | `caye` → calle; `yave` → llave | ru-E15c |
| ES-ORTH-CZS | c/z/s/qu/k and g/j: ce/ci vs za/zo/zu; z → c before e/i; gue/gui, ge/gi/je/ji | A2 | `empezé` → empecé; `zero` → cero; `jente` → gente | ru-E15d, ru-E15b |
| ES-ORTH-DOUBLE | Double letters: only cc, nn, ll, rr (acción, innato) | B1 | `programma` → programa; `grupa` → grupo; `profession` → profesión; `immigración` → inmigración | ru-E15f |
| ES-ORTH-PUNCT | Punctuation: no comma before `que`; ¿ ¡; dialogue dashes | B1 | `Creo, que viene` → Creo que viene; `Dijo, que sí` | ru-E24 |

## Disambiguation rules (which ID to log when two overlap)

| Situation | Use | Not |
|---|---|---|
| article **missing** where Spanish needs one (`necesito bolsa`, `quiero libro`) | `ES-ART-FORM` | `ES-ART-USE` |
| article **added** where Spanish has none, or generic/abstract-noun use (`soy un médico`, `voy a la casa`, `me gusta música`) | `ES-ART-USE` | `ES-ART-FORM` |
| gender of an ordinary noun, article/adjective agreement (`un leche`, `el casa`) | `ES-GEN-NOUN` | `ES-GEN-EXC` |
| quantifier agreement (`mucho gente` → `mucha gente`, `todos las cosas`) | `ES-DET-QUANT` | `ES-GEN-NOUN` |
| `puede ser que es` / `es posible que está` (indicative after doubt/possibility) | `ES-SUBJ-DOUBT` | `ES-MOD-PROB` (that one is for deduction with `debe de`, `tiene que`, future of conjecture) |
| `vosotros`/`vuestro` addressed to a formal addressee (witnesses, staff) | `ES-REG-PLURAL` (register error in **every** variety) | `ES-X-VARIETY` |
| gender that contradicts the ending/pattern (`la problema`, `el mano`, `la día`, `el agua fría` mistakes) | `ES-GEN-EXC` | `ES-GEN-NOUN` |
| `por`/`para` swap with a **single** clear meaning (purpose written with `por`: `compro leche por el desayuno`; cause written with `para`: `llegué tarde para el tráfico`) | `ES-PREP-PARA` (purpose/recipient/deadline needed) or `ES-PREP-POR` (cause/exchange/route needed) | `ES-PREP-PORPARA` |
| `por`/`para` confusion where **both** are plausible, or fixed phrases (`por eso`, `para siempre`, `estar por/para`) | `ES-PREP-PORPARA` | the single IDs |
| clitic with an **imperative** (`dame lo`, `mira lo`, `no me lo digas`) | `ES-IMP-CLIT` | `ES-PRON-CLIT-POS` |
| clitic with finite verbs, infinitives, gerunds (`quiero lo comprar`, `lo estoy comprando`) | `ES-PRON-CLIT-POS` | `ES-IMP-CLIT` |
| basic request (`quiero`, `¿me da…?`, `¿tiene…?`) | `ES-REG-REQ` (A2) | `ES-REG-REQ2` |
| polite formula (`quisiera`, `me gustaría`, `¿podría…?`) | `ES-REG-REQ2` (B1) | `ES-REG-REQ` |
| tú/usted choice | `ES-REG-USTED` | `ES-REG-REQ*` |
| a form from another Spanish variety that is correct there (`coger`, `vale`, `móvil`, `ordenador`, `celular`) | `ES-X-VARIETY` (sev 0, excluded from statistics) | `ES-REG-COLLOQ` |
| genuinely colloquial/slang register choice (`guay`, `chévere`, `¡anda!`) | `ES-REG-COLLOQ` | `ES-X-VARIETY` |
| `ser`/`estar` with ordinary adjectives (`soy cansado`) | `ES-ESTAR-STATE` | `ES-SER-ADJ` |
| `ser`/`estar` pairs that change meaning (`es aburrido / está aburrido`, `es listo / está listo`) | `ES-SER-ADJ` | `ES-ESTAR-STATE` |
| regularised frequent irregular preterite (`ponió`, `dijé`, `hací`) | `ES-PRET-IRR` | `ES-PRET-IND` |
| rarer irregular preterites and 3rd-person stem changes (`supió`, `pedió`) | `ES-PRET-IRR2` | `ES-PRET-IRR` |

`ES-X-*` IDs (prefix reserved for observations that are not in the syllabus: `ES-X-VARIETY`, `ES-X-PARONYM`, …) are logged but excluded from level statistics.

## Level index

IDs only (pick targets quickly). Intrinsic levels; 141 IDs.

**A1 (32):** ES-GEN-NOUN, ES-GEN-PLUR, ES-ART-FORM, ES-DET-DEM, ES-DET-POSS, ES-NUM-CARD, ES-TIME-CLOCK, ES-ADV-INT, ES-PRON-SUBJ, ES-REFL-BASIC, ES-SER-ID, ES-ESTAR-LOC, ES-ESTAR-STATE, ES-HAY-EST, ES-HAY-TENER, ES-LEX-TENER, ES-GUST-BASIC, ES-PREP-A, ES-PREP-DE, ES-PREP-EN, ES-QUES-BASIC, ES-NEG-BASIC, ES-PRES-REG, ES-PRES-STEM, ES-PRES-IRR, ES-PER-IR-A, ES-MOD-OBLIG, ES-MOD-PODER, ES-CONN-BASIC, ES-REG-GREET, ES-REG-USTED, ES-ORTH-TILDE

**A2 (44):** ES-GEN-EXC, ES-ART-USE, ES-DET-POSS2, ES-DET-QUANT, ES-NUM-LARGE, ES-TIME-HACE, ES-ADJ-POS, ES-ADJ-COMP, ES-ADV-YA, ES-PRON-TONIC, ES-PRON-DO, ES-PRON-IO, ES-PRON-CLIT-POS, ES-GUST-VERBS, ES-PREP-PARA, ES-PREP-POR, ES-PREP-PERS, ES-PREP-VERB, ES-QUES-ORDER, ES-NEG-DOUBLE, ES-NEG-TAMPOCO, ES-PRES-YO, ES-PER-ESTAR-GER, ES-PER-EMPEZAR, ES-PRET-IND, ES-PRET-IRR, ES-IMPF-IND, ES-PERF-FORM, ES-FUT-REG, ES-COND-SI1, ES-IMP-TU, ES-IMP-USTED, ES-IMP-NEG, ES-REL-QUE, ES-VERB-INF, ES-CONN-SEQ, ES-REG-PLURAL, ES-REG-REQ, ES-LEX-SABER, ES-ORTH-ACC, ES-ORTH-BV, ES-ORTH-H, ES-ORTH-LLY, ES-ORTH-CZS

**B1 (41):** ES-GEN-PLUR2, ES-TIME-DESDE, ES-ADJ-SUP, ES-PRON-CLIT-ORD, ES-REFL-MEAN, ES-SER-ADJ, ES-SER-EVENT, ES-ESTAR-RESULT, ES-PREP-PORPARA, ES-PREP-VERB2, ES-QUES-INDIR, ES-NEG-NI, ES-PER-SEGUIR, ES-MOD-PROB, ES-PRET-IRR2, ES-PRETIMP-CONTR, ES-PERF-USE, ES-PLUP-IND, ES-FUT-IRR, ES-COND-IND, ES-IMP-CLIT, ES-SUBJ-PRES, ES-SUBJ-IMPERS, ES-SUBJ-ADV, ES-REL-PREP, ES-REL-LOQUE, ES-IND-STMT, ES-PASS-SE, ES-PASS-IMPERS, ES-CONN-CAUSE, ES-CONN-CONTR, ES-DISC-FILLER, ES-DISC-OPINION, ES-REG-VOS, ES-REG-REQ2, ES-MORPH-DIM, ES-LEX-COLLOC, ES-LEX-FALSEF, ES-ORTH-DIAC, ES-ORTH-DOUBLE, ES-ORTH-PUNCT

**B2 (19):** ES-ADJ-PROG, ES-PRON-LO, ES-SER-PASS, ES-PRETIMP-MEAN, ES-COND-PERF, ES-COND-SI2, ES-COND-SI3, ES-SUBJ-EMOT, ES-SUBJ-DOUBT, ES-SUBJ-REL, ES-SUBJ-CONJ, ES-SUBJ-IMPF, ES-REL-CUYO, ES-PASS-ACCID, ES-VERB-GER, ES-VERB-CHANGE, ES-CONN-FORMAL, ES-REG-REQ3, ES-REG-COLLOQ

**C1 (3):** ES-COND-MIX, ES-DISC-HEDGE, ES-LEX-IDIOM

**C2 (2):** ES-SUBJ-FUT, ES-LEX-NUANCE

## Communicative functions → IDs

Game settings request functions (language checks). Use the IDs as targets/opportunities; phrases are typical realisations (not exhaustive).

| Function | Grammar IDs | A2 | B1 | B2 |
|---|---|---|---|---|
| Polite request | ES-REG-REQ, ES-REG-REQ2, ES-REG-REQ3, ES-MOD-PODER, ES-COND-IND, ES-SUBJ-IMPF, ES-PRON-IO | `Quiero un café, por favor.` `¿Me da un vaso de agua?` `¿Puede ayudarme?` | `Quisiera una habitación doble.` `¿Podría decirme dónde está…?` `¿Le importaría cerrar la ventana?` | `Le agradecería que me enviara el presupuesto.` `¿Tendría la amabilidad de esperar un momento?` |
| Ask for information | ES-QUES-BASIC, ES-QUES-ORDER, ES-QUES-INDIR, ES-REG-REQ2 | `¿Dónde está la estación?` `¿A qué hora abre?` `¿Cuánto cuesta?` | `¿Sabe si hay un autobús a esta hora?` `Me gustaría saber cómo se llega.` | `Quería saber si sería posible cambiar la fecha.` |
| Describe | ES-SER-ID, ES-ESTAR-STATE, ES-SER-ADJ, ES-ADJ-POS, ES-ADJ-COMP, ES-HAY-EST, ES-IMPF-IND | `Es una casa grande y tiene un jardín.` `La habitación está sucia.` | `Era una casa antigua que tenía un patio muy bonito.` | `Es una zona tranquila, aunque algo ruidosa los fines de semana.` |
| Narrate past events | ES-PRET-IND, ES-PRET-IRR, ES-IMPF-IND, ES-PRETIMP-CONTR, ES-PERF-FORM, ES-PLUP-IND, ES-CONN-SEQ | `Ayer fui al mercado y compré pan.` `Primero llegué, luego comí.` | `Estaba lloviendo cuando salí y no tenía paraguas.` | `Cuando llegué, ya se habían ido, pero decidí esperar.` |
| Give instructions / directions | ES-IMP-TU, ES-IMP-USTED, ES-IMP-NEG, ES-IMP-CLIT, ES-PREP-A, ES-CONN-SEQ, ES-SUBJ-ADV | `Sigue todo recto y gira a la derecha.` `No toques eso.` | `Cruce la plaza y no se detenga hasta el semáforo.` `Primero abre…, luego…` | `Cuando llegues al semáforo, gira a la izquierda y pregunta por Ana.` |
| Opinion, agree, disagree | ES-DISC-OPINION, ES-SUBJ-DOUBT, ES-GUST-BASIC, ES-NEG-TAMPOCO, ES-CONN-CONTR | `Creo que sí.` `Estoy de acuerdo.` `Yo tampoco.` | `En mi opinión, es demasiado caro.` `Tienes razón, pero…` | `No creo que tengas razón; sin embargo, entiendo tu punto de vista.` |
| Hypothesise / speculate | ES-COND-SI1, ES-COND-SI2, ES-COND-IND, ES-FUT-IRR, ES-MOD-PROB, ES-SUBJ-DOUBT | `A lo mejor llueve.` `Seguro que está en casa.` | `Estará en casa.` `Debe de estar cansado.` `Si tengo tiempo, iré.` | `Si fuera rico, viajaría por todo el mundo.` `Quizá haya salido.` |
| Negotiate / bargain | ES-COND-SI1, ES-COND-IND, ES-NEG-BASIC, ES-ADJ-COMP, ES-NUM-LARGE, ES-REG-REQ2 | `¿Cuánto cuesta? Es muy caro.` `¿Me hace un descuento?` | `Si me lo deja en veinte euros, me lo llevo.` `¿No tiene nada más barato?` | `Le propongo lo siguiente: me lo quedo siempre que incluya el envío.` |
| Complain | ES-ESTAR-STATE, ES-SER-ADJ, ES-PERF-FORM, ES-SER-ID, ES-REG-REQ2, ES-SUBJ-EMOT | `No funciona.` `La sopa está fría.` `Hay un problema con mi habitación.` | `Llevo una hora esperando.` `Me han cobrado de más.` | `No es aceptable que tarden tanto; exijo que me devuelvan el dinero.` |
| Apologise / excuse | ES-REG-GREET, ES-PRET-IND, ES-SUBJ-ADV, ES-SUBJ-EMOT, ES-PRET-IRR | `Lo siento mucho.` `Perdón, es que no entendí.` | `Perdona que llegue tarde.` `No fue mi intención.` | `Le ruego que me disculpe; lamento que haya habido un malentendido.` |
| Give advice | ES-IMP-TU, ES-MOD-OBLIG, ES-COND-IND, ES-SUBJ-PRES, ES-SUBJ-IMPERS, ES-COND-SI2 | `Tienes que descansar.` `¿Por qué no vas al médico?` | `Deberías dormir más.` `Yo que tú, hablaría con ella.` | `Te aconsejo que lo pienses bien.` `Si yo fuera tú, no firmaría nada.` |
| Persuade | ES-SUBJ-PRES, ES-SUBJ-ADV, ES-COND-SI1, ES-FUT-REG, ES-DISC-FILLER | `¡Vamos, será divertido!` `¡Anímate!` | `Te va a encantar y, además, es barato.` `Si vienes, te invito.` | `Te pido que lo pienses antes de que sea tarde; así evitarás problemas.` |
| Reassure | ES-IMP-NEG, ES-FUT-REG, ES-PER-IR-A, ES-SUBJ-IMPERS, ES-ESTAR-STATE | `No te preocupes.` `Todo va a salir bien.` | `Tranquilo, no pasa nada.` `Ya verás como todo se arregla.` | `No hay motivo para que te angusties; yo me encargo.` |
| Threaten / warn | ES-IMP-NEG, ES-COND-SI1, ES-FUT-REG, ES-PER-IR-A, ES-SUBJ-ADV | `¡Cuidado! No toques eso.` `Voy a llamar a la policía.` | `Si no te vas, llamaré a la policía.` `Te lo advierto.` | `Como vuelvas a hacerlo, te arrepentirás.` `Más te vale que te vayas.` |
| Describe people / appearance | ES-SER-ID, ES-ADJ-POS, ES-GEN-NOUN, ES-LEX-TENER, ES-ADJ-COMP, ES-IMPF-IND | `Es alta, delgada y tiene el pelo largo.` `Lleva gafas.` | `Parece más joven de lo que es.` `Tiene aspecto de deportista.` | `Era un hombre de mediana edad, de aspecto cansado, que llevaba una gabardina.` |
| Interview / follow-up questions | ES-QUES-BASIC, ES-QUES-ORDER, ES-QUES-INDIR, ES-PERF-USE, ES-PRETIMP-CONTR, ES-IND-STMT | `¿Dónde trabajas?` `¿Por qué estudias español?` | `¿Y cómo lo supiste?` `¿Qué quieres decir con eso?` `¿Desde cuándo vives aquí?` | `¿Podría explicarme por qué dijo que no estaba allí?` |
| Deduce / infer | ES-MOD-PROB, ES-FUT-IRR, ES-COND-IND, ES-SUBJ-DOUBT, ES-DISC-HEDGE, ES-PERF-FORM | `Seguro que es él.` `Parece que no hay nadie.` | `Debe de ser el jardinero.` `Tiene que haber otra puerta.` | `No puede haber sido él: habría dejado huellas.` `Todo indica que mintió.` |
| Express surprise / emotion | ES-DISC-FILLER, ES-GUST-VERBS, ES-SUBJ-EMOT, ES-PERF-FORM | `¡Qué sorpresa!` `¡No me digas!` `¡Qué bien!` | `¡No me lo puedo creer!` `¡Qué pena que no puedas venir!` `Me encanta.` | `Me sorprende que no lo supieras.` `No esperaba que reaccionara así.` |
