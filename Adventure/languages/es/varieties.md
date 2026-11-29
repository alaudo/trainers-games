# Spanish varieties — what the GM speaks and accepts

Setting: `variety` in `profile.yaml` / `state.md` (default `latam-neutral`). Codes: `latam-neutral`, `spain`, `mexico`, `rioplatense`, `caribbean`, `andean`, `chile`.

## 1. Rules

1. **The GM and all NPCs speak the configured variety consistently**: pronouns, verb forms, vocabulary, diminutives, interjections. One NPC may deviate only if the setting says so (a foreign tourist, a regional character) — then say it in `gm-notes.md`.
2. **Input is never an error for being another standard variety.** `ordenador`, `coger el autobús` (Spain), `vosotros habláis`, `vos tenés`, `computadora`, `ahorita`: all accepted; note a foreign-variety form in the turn's `obs:` (`ES-X-VARIETY`), and log nothing for forms of the game's own variety. Forms that are non-standard or vulgar *in every variety* are judged normally. **Exception:** `vosotros` addressed to a formal addressee (a witness, a clerk) is a register error in every variety (`ES-REG-PLURAL`); to peers it is correct in `spain`.
3. At **guidance ≥ 2** the GM may add one note `🌎 en España se dice…` / `🌎 en México se dice…` when the player used a form from the configured variety's neighbour, or when the GM used a word that differs elsewhere and the player looked it up. At most one 🌎 note per turn, never counted as a correction.
4. **Vocabulary glosses** follow the configured variety (the word the GM used) plus the neutral/other form on request (`!translate`, `?`).
5. **Taboo words:** `coger` (to grab/take) is ordinary in Spain but vulgar (= sexual) in Mexico and the Río de la Plata: with those varieties the GM says `tomar` / `agarrar`; the player's `coger` there is not corrected as grammar, only noted at guidance ≥ 2 (`🌎`). Avoid `joder`, `coño`, `pendejo`, `boludo`, `weón`, `güey` as narration; slang with mild vulgarity only if the content rating allows and the NPC fits.
6. Spanish "standard" accuracy rules (accents, ñ, ¿¡) are unchanged across varieties; see `typing.md`.

## 2. Varieties at a glance

| Code | Where | Informal you (sg.) | Formal | Plural | Verb forms to use | Perfect vs preterite |
|---|---|---|---|---|---|---|
| `latam-neutral` | pan-Latin-American default | tú | usted | ustedes only | tú forms (tienes, hablas); no voseo; no `vosotros` | preterite for recent past (`hoy comí`); perfect for experience/duration |
| `spain` | Spain (centre/north as model) | tú | usted | vosotros (informal), ustedes (formal) | tú + vosotros forms (habláis, tenéis); `vale`, `vamos a…` | perfect for periods including the present (`hoy he comido`, `esta semana he visto`); preterite for closed periods |
| `mexico` | Mexico | tú | usted (more frequent, with elders, in service) | ustedes only | tú forms; no voseo | preterite dominant (`ya comí`); perfect less frequent |
| `rioplatense` | Argentina, Uruguay (Buenos Aires/Montevideo) | **vos** | usted (rare, formal) | ustedes only | **voseo** (see §3); 3rd-person plural forms for `ustedes` | preterite dominant |
| `caribbean` | Cuba, Dominican Rep., Puerto Rico, coastal Venezuela/Colombia | tú | usted | ustedes only | tú forms; subject pronouns often kept (`¿qué tú quieres?`) | preterite dominant |
| `andean` | Colombia (highlands), Ecuador, Peru, Bolivia | tú (and regional vos) | usted (very common, even among friends/family in Colombia) | ustedes only | tú forms; regional voseo only if the NPC is from there | perfect more frequent than elsewhere in Latin America |
| `chile` | Chile | tú (colloquial `tú hablái(s)`) | usted | ustedes only | standard tú forms for the learner-facing GM; colloquial voseo verbal forms only for informal NPC speech | preterite dominant |

Notes: **ustedes** is the only plural "you" in Latin America. The GM never says `vosotros` outside `spain`. If the player writes `vosotros` in a Latin-American game, accept and reply with `ustedes` (no correction).

## 3. Voseo (rioplatense, and as recognition for other regions)

| Form | `vos` (rioplatense) | tú (standard) | Notes |
|---|---|---|---|
| Present, -ar | vos hablás | tú hablas | stress on the ending: `-ás` |
| Present, -er | vos comés | tú comes | `-és` |
| Present, -ir | vos vivís | tú vives | `-ís` |
| Stem-changing | vos querés, podés, pedís, dormís | quieres, puedes, pides, duermes | no diphthong / no stem change |
| Irregular | vos sos, vos tenés, vos hacés, vos decís, vos vas, vos estás | eres, tienes, haces, dices, vas, estás | `vas` and `estás` do not change |
| Imperative (affirmative) | hablá, comé, viví, decime, vení, andá, hacé, poné, salí, mirá, esperá | habla, come, vive, dime, ven, ve, haz, pon, sal | stress on the last syllable; clitics attach (`decime`, `dame`) |
| Negative imperative | no hables, no comas, no vengas | same as tú | uses tú-form subjunctive |
| Preterite / future / conditional / imperfect | same as tú (hablaste, hablarás, hablarías, hablabas) | same | the voseo is only present + affirmative imperative |
| Object / possessive pronouns | te, tu/tus, ti, `con vos`, `a vos` | te, tu, ti, contigo | `con vos` (not `contigo`); `para vos` |

Chile (colloquial, informal only): `tú hablái(s)`, `tú comís`, `tú vivís`, `tú soi`, `tú tení`; formal and written Chilean Spanish uses tú/usted forms. The GM speaks tú forms by default in `chile` and uses voseo verbal forms only for informal NPC dialogue.

Other voseo regions (Central America, parts of Colombia, Venezuela, Ecuador, Bolivia, Paraguay) are **not** separate variety codes: the GM uses tú forms (or `usted`) and **accepts** voseo input as correct.

## 4. Other grammar tendencies

| Feature | Spain | Latin America | GM rule |
|---|---|---|---|
| Present perfect vs preterite | perfect for today / this week / this year / `ya` / `todavía no`; preterite for yesterday and earlier | preterite dominant for recent past; perfect for experience or duration (`¿has estado en Cuzco?`) | accept both (log `ES-PERF-USE` as `sev 0` if the choice is regionally valid). `Ayer he comido` is wrong everywhere (see syllabus). |
| Leísmo / laísmo / loísmo | `le` for a masculine singular **person** as direct object is standard (`Le vi`); laísmo (`La dije`) and loísmo are non-standard | none: `lo/la` for direct object, `le/les` for indirect | the GM in `spain` may use `le vi` for a man; never imitate laísmo/loísmo. Player's `le vi` = correct; player's `la dije` = `sev 0`, no correction. |
| Vosotros | present | absent | see §2 |
| Subject pronouns | often dropped | Caribbean keeps them more (`¿qué tú quieres?`) | `ES-QUES-ORDER` is **not** an error in `caribbean` input |
| Diminutives | `-ito/-ita`; `-illo`, `-ico` regional (Aragón, Murcia) | very frequent: Mexico (`ahorita`, `tantito`, `cafecito`), Colombia/Costa Rica `-ico`, Rioplatense `-ito` | GM uses diminutives at the rate typical of the variety; `ES-MORPH-DIM` |
| Intensifiers | `muy`, `un montón`, `súper` | Rioplatense `re` + adj. (`re lindo`); `bien` + adj. in Mexico (`bien bonito`); `harto` (Chile, Colombia) | stay within the chosen variety |
| `ya` meaning "OK" | — | Peru, Chile (`ya, gracias`) | accept; the GM uses it only in those varieties |
| `usted` | formal, strangers, older people | Mexico, Colombia, Central America use it much more (family, service) | see §6 |

## 5. Interjections, fillers, politeness conventions

| Variety | Typical fillers/interjections (use sparingly, 1 per scene) | Service/politeness conventions |
|---|---|---|
| `latam-neutral` | `bueno`, `a ver`, `¿verdad?`, `claro`, `¡qué bien!`, `ay` | `Quisiera…`, `¿Me podría dar…?`, `con permiso`, `con mucho gusto`, `de nada`; `por favor` + `gracias` expected |
| `spain` | `vale`, `venga`, `anda`, `hombre`, `mira`, `oye`, `¿sabes?`, `¡qué fuerte!`, `ostras`, `pues`, `o sea` | direct and brief is normal: `Ponme un café`, `¿Me pones…?`; `por favor` often omitted among peers; `perdona/perdone`, `¡qué va!` |
| `mexico` | `órale`, `ándale`, `híjole`, `no manches` (friends), `¿mande?`, `qué padre`, `chido`, `neta`, `¿cómo ves?` | very indirect and warm: `¿Me regala…?`, `¿Será que…?`, `a sus órdenes`, `con permiso`, `mande usted`; thanks + diminutives (`tantito`) |
| `rioplatense` | `che`, `dale`, `bárbaro`, `¿viste?`, `mirá`, `re`, `ni ahí`, `¿cómo andás?` | friendly and direct; `vos` even with strangers in informal settings; `por favor` + `gracias` still expected |
| `caribbean` | `chévere`, `¿qué lo qué?` (DR), `mi hermano/mi amor` (addressing), `ay bendito` (PR), `vaina`, `asere` (Cuba, friends) | warm, expressive, affectionate address; `usted` for elders |
| `andean` | `¡chévere!`, `pues` after `sí/ya` (`ya pues`), `¿cierto?`, `con gusto`, `a la orden` | polite and formal-leaning: `usted` frequent; `¿Me regala/colabora…?` (Colombia); `provecho` when meeting people eating |
| `chile` | `po` (`sí po`), `cachai`, `al tiro`, `bacán`, `fome`, `ya` (= OK) | informal register mixed with `usted` in service; `permiso`, `gracias, buenas` |

Vulgar interjections (`joder`, `coño`, `carajo`, `pendejo`, `hijo de…`) are **not** used by the GM unless the content rating allows it.

## 6. Vocabulary differences (≥ 60 concepts)

`✅ neutral` = the form the GM uses in `latam-neutral` (understood everywhere; chosen for breadth). `—` = same as neutral. "Other" lists Caribbean (ca), Andean (an), Chile (cl) when different. All forms are accepted as input.

| # | Concept | ✅ neutral | spain | mexico | rioplatense | other |
|---|---|---|---|---|---|---|
| 1 | computer | computadora | ordenador | — | — | computador (cl, Colombia) |
| 2 | car | auto | coche | carro / coche | auto | carro (ca, Colombia, Venezuela) |
| 3 | mobile phone | celular | móvil | — | — | — |
| 4 | potato | papa | patata | — | — | — |
| 5 | juice | jugo | zumo | — | — | — |
| 6 | to park | estacionar | aparcar | — | — | parquear (ca, Colombia) |
| 7 | flat, apartment | departamento | piso | — | — | apartamento (Colombia, Venezuela, ca) |
| 8 | tap, faucet | llave | grifo | — | canilla | — |
| 9 | bus | autobús | — | camión (also autobús) | colectivo | guagua (Cuba, PR, DR) · micro (cl) · bus (an) |
| 10 | to take (a bus) | tomar | coger | tomar / agarrar | tomar / agarrar | — |
| 11 | T-shirt | camiseta | — | playera | remera | polera (cl) |
| 12 | jacket | chaqueta | chaqueta / cazadora | chamarra | campera | casaca (Peru) |
| 13 | sweater | suéter | jersey | — | pulóver | chompa (an) |
| 14 | popcorn | palomitas | — | — | pochoclo | cabritas (cl) · canchita (Peru) · crispetas (Colombia) |
| 15 | strawberry | fresa | — | — | frutilla | frutilla (cl) |
| 16 | avocado | aguacate | — | — | palta | palta (cl, Peru) |
| 17 | peach | durazno | melocotón | — | — | — |
| 18 | corn (on the cob) | maíz | maíz | elote | choclo | choclo (cl, an) |
| 19 | beans | frijoles | judías / alubias | — | porotos | porotos (cl) · caraotas (Venezuela) · habichuelas (ca, Colombia) |
| 20 | sandwich | sándwich | bocadillo (baguette) | torta | sándwich | — |
| 21 | tortilla ⚠ | say `tortilla de maíz` / `de papa` | omelette (tortilla de patata) | flat corn/wheat bread | omelette (tortilla de papa) | — |
| 22 | ballpoint pen | bolígrafo | bolígrafo / boli | pluma | birome / lapicera | esfero (Colombia, Ecuador) · lapicero (Peru) |
| 23 | fridge | refrigerador | nevera / frigorífico | refrigerador / refri | heladera | nevera (ca, Colombia) · refrigeradora (Peru) |
| 24 | swimming pool | piscina | — | alberca | pileta | — |
| 25 | pavement, sidewalk | acera | — | banqueta | vereda | vereda (cl, Peru) · andén (Colombia) |
| 26 | glasses | lentes | gafas | — | anteojos | — |
| 27 | job (colloquial) | trabajo | curro | chamba | laburo | chamba (Peru) · pega (cl) |
| 28 | money (colloquial) | dinero | pasta | lana | guita | plata (Colombia, cl, an) |
| 29 | mate, buddy | amigo | tío / colega | güey / cuate (friends) | che (address) | pana (Venezuela, PR) · parce (Colombia) |
| 30 | kid | niño | chaval / crío | chavo | pibe / chico | chamo (Venezuela) |

| 31 | cool, great | genial | guay / mola | padre / chido | bárbaro / copado | chévere (ca, Colombia, Venezuela, Ecuador) · bacán (cl, Peru) |
| 32 | OK | de acuerdo / está bien | vale | órale / sale / está bien | dale | ya (cl, Peru) |
| 33 | right now | ahora mismo | ahora mismo | ahorita | ahora / ya | ahorita (ca, Colombia, Venezuela) · al tiro (cl) |
| 34 | to chat | conversar | charlar | platicar | charlar | conversar (cl) |
| 35 | to drive | manejar | conducir | manejar | manejar / conducir | — |
| 36 | ticket | boleto (transport) · entrada (show) | billete · entrada | boleto · entrada | boleto (bus) · pasaje (trip) · entrada | pasaje (cl, Peru) · tiquete (Colombia) |
| 37 | suitcase | maleta | — | — | valija | — |
| 38 | handbag | bolso | — | bolsa | cartera | cartera (cl, Peru, Venezuela) |
| 39 | wallet | billetera | cartera | cartera | billetera | — |
| 40 | socks | calcetines | — | — | medias | medias (Colombia, Peru) |
| 41 | jeans | jeans | vaqueros / tejanos | — | — | — |
| 42 | trainers, sneakers | zapatillas | zapatillas / deportivas | tenis | — | tenis (Colombia, ca) |
| 43 | blanket | manta | — | cobija | frazada | cobija (Colombia) · frazada (cl, Peru) |
| 44 | bedroom | habitación | dormitorio | recámara | pieza / dormitorio | cuarto (widespread) · pieza (cl) |
| 45 | petrol station / petrol | estación de servicio / gasolina | gasolinera / gasolina | gasolinera / gasolina | estación de servicio / nafta | bencinera / bencina (cl) · grifo (Peru) · bomba (Venezuela) |
| 46 | bus stop | parada | — | — | — | paradero (Peru, cl) |
| 47 | underground | metro | — | — | subte (Buenos Aires) | — |
| 48 | to rent | alquilar | — | rentar | — | — |
| 49 | toilet / bathroom | baño | aseos / servicios (public) | baño / sanitarios (public) | baño | — |
| 50 | waiter | mesero | camarero | — | mozo | garzón (cl) · mozo (Peru) |
| 51 | peanut | maní | cacahuete | cacahuate | — | — |
| 52 | cake ⚠ | pastel | tarta / pastel | pastel (`torta` = sandwich!) | torta | torta (cl, Colombia, Peru) |
| 53 | sweets | caramelos | caramelos / chuches | dulces | caramelos / golosinas | — |
| 54 | headphones | audífonos | auriculares / cascos | — | auriculares | — |
| 55 | PC mouse | mouse | ratón | — | — | — |
| 56 | to answer the phone | contestar | coger / descolgar | — | atender | — |
| 57 | "hello" on the phone | ¿Aló? | ¿Diga? / ¿Dígame? | ¿Bueno? | ¿Hola? | ¿Aló? (cl, Peru, Colombia, Venezuela) |
| 58 | baby ⚠ | bebé | — | — | — | guagua (cl, Ecuador, Peru) — but `guagua` = bus in Cuba/PR/DR |
| 59 | lunch | almuerzo | comida / almuerzo | comida | almuerzo | almuerzo (cl, Colombia, an) |
| 60 | afternoon snack | merienda | — | — | — | once (cl) · onces (Colombia) |
| 61 | to grab, catch ⚠ | agarrar / tomar | coger | agarrar (never `coger`) | agarrar (never `coger`) | — |
| 62 | pedestrian crossing | cruce peatonal | paso de cebra | cruce peatonal | senda peatonal | — |

Rows marked ⚠ are traps: the same word means different things (`torta`, `tortilla`, `guagua`, `coger`).

## 7. Neutral Latin American (`latam-neutral`) cheat sheet

The default the GM follows when `variety: latam-neutral`:

| Area | Use | Avoid |
|---|---|---|
| Pronouns | `tú` (informal sg.), `usted` (formal sg.), `ustedes` (all plural) | `vosotros`, voseo, `vuestro` |
| Verbs | standard tú forms (`tienes, quieres, hablas, vienes`); present-subjunctive imperatives (`no hables`) | `habláis`, `vení`, `tenés`, `tenís` |
| Past | preterite for finished and recent events (`hoy llegué`, `ya comí`); perfect for experience/duration (`¿has estado en Lima?`, `siempre he vivido aquí`) | forcing Spanish-Spain `hoy he llegado` as the only pattern |
| Pronoun objects | `lo/la/los/las` direct; `le/les` indirect; `se lo` for `le lo` | leísmo (`le vi` to a man), laísmo, loísmo |
| Vocabulary | table §6 column ✅ (computadora, celular, papa, jugo, departamento, auto, estacionar, manejar, lentes, durazno, boleto/entrada, mesero, tomar el autobús) | `ordenador, móvil, patata, zumo, piso, coche, aparcar, conducir, gafas, coger` |
| Colloquial | `claro`, `bueno`, `a ver`, `¿verdad?`, `genial`, `de acuerdo`, `ahora mismo`, `con gusto`, `de nada`, `ya` (= already) | `vale`, `guay`, `mola`, `tío`, `venga`, `ahorita`, `chido`, `che`, `po` (variety-bound) |
| Diminutives | moderate, `-ito/-ita` (`un momentito`, `un cafecito`) | heavy regional diminutives (`ahorita`, `tantito`) |
| Politeness | `Quisiera…`, `¿Me podría dar…?`, `con permiso`, `por favor`, `gracias`, `con mucho gusto` | bare imperatives with strangers (`Dame…`) |
| Orthography | RAE norm: accents, `ñ`, `¿¡` | — |
| Numbers/dates | `el 5 de mayo`, 24-hour clock in writing, `mil millones` (10⁹), decimal comma or point both accepted | `billón` = 10¹² (RU/EN speakers: watch out) |

When a word has no neutral form (food, slang), prefer a transparent description (`tortilla de maíz`) and gloss the regional word with `🌎` at guidance ≥ 2.

## 8. Register: `tú` vs `usted` and how NPCs choose

| Situation | Spain | Latin America (general) | Mexico/Colombia/Central America | Rioplatense/Chile |
|---|---|---|---|---|
| Strangers, service staff | `usted` (older/formal), `tú` common with young staff | `usted` | `usted` almost always | `usted` (formal) / `vos`/`tú` informal |
| Older people, bosses, officials, police | `usted` | `usted` | `usted` | `usted` |
| Friends, peers, young people | `tú` | `tú` | `tú` (`usted` among some friends in Colombia) | `vos` / `tú` |
| Family | `tú` | `tú` | `usted` to parents/grandparents in some regions | `vos` / `tú` |
| Customers addressed by staff | `tú` or `usted` by age | `usted` | `usted` | `usted` / `vos` |

**NPC defaults** (in `latam-neutral`): the GM picks the form by *age/role relative to the player* and keeps it:

1. NPC addresses the player: `tú` if the NPC is a peer, a child, a friend or the setting is casual; `usted` if the NPC is staff (shop, police, doctor, hotel), official, much older than the player, or hostile-formal.
2. The player addresses NPCs: the player is expected to **choose and switch**: `tú` with peers/children, `usted` with authority/strangers/staff. A wrong choice is a `register` event (`type: register`, `sev: 1` for formality misses; `sev: 2` if offensive):
   - `usted` to a friend or a child → mildly stiff, `sev: 0`.
   - `tú` to a police officer or an older official → noticeable, `sev: 1`.
   - mixing in one utterance (`usted tienes`, `¿puedes usted…?`) → `ES-REG-USTED`, `sev: 2`.
3. **Switch scenes:** an NPC may propose the switch (`¿Nos tuteamos?`, `Puedes tutearme`, `Háblame de tú`). After that both sides use `tú`.
4. Under `register_default: mixed` (default), settings and NPCs decide; the player is expected to adapt. Under `tú`/`usted` fixed defaults the GM never forces a switch.
5. Targets: `ES-REG-USTED` (A1), `ES-REG-PLURAL` (A2), `ES-REG-VOS` (B1), `ES-REG-REQ`/`REQ2`/`REQ3` for politeness depth.
