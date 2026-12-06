# Expresiones — тренер устойчивых выражений испанского

Одностраничное приложение (русский интерфейс) в стиле `verbos-trainer` и `genero-trainer`: `expresiones-trainer.html` — единственный файл, который нужен для работы
(данные, CSS, JS встроены). Рядом лежат PWA-файлы `expresiones-sw.js`, `expresiones.webmanifest`, `favicon.svg`.

## Что внутри

Устойчивые выражения и разговорные формы из словаря ≈ТОП-5000 слов, у каждого выражения 2–3 живых примера с пропуском. По русскому переводу предложения
(в нём выделена часть, которой соответствует пропуск) нужно **понять, какое выражение подставить, и вписать его в правильной форме**
(лицо, время, наклонение, местоимения, предлоги).

| тип | примеры |
|---|---|
| Глагольные выражения | `tener prisa`, `darse cuenta de`, `echar de menos`, `hacer falta` |
| Перифразы и конструкции | `acabar de`, `ponerse a`, `estar a punto de`, `hay que` |
| Наречные обороты | `de repente`, `a menudo`, `por fin`, `en absoluto` |
| Предлоги и союзы-обороты | `a pesar de`, `con tal de que`, `en cuanto a`, `por lo tanto` |
| Вводные слова и связки | `o sea`, `por cierto`, `sin embargo`, `al fin y al cabo` |
| Разговорное и идиомы | `estar por las nubes`, `costar un ojo de la cara`, `un montón de` |
| Речевые формулы | `ni hablar`, `no pasa nada`, `de nada`, `¡qué va!` |

- **Режимы ответа**: *ввод формы* (клавиатура + кнопки с á é í ó ú ñ), *выбор формы* (4 или 6 готовых вариантов: другая форма того же выражения и формы
  похожих выражений), *смешанный* (доля ввода настраивается). Подсказка 💡 показывает начальную форму выражения; её можно включить насовсем (тогда тренируется только форма).
- **Разбор ошибок**: правильный ответ, объяснение, что вы ввели — *то же выражение в другой форме*, *другое выражение* (с его значением) или *почти верно*; карточка выражения
  (значение, регистр, регион, заметка с дословным переводом и управлением) и другие формы из соседних примеров. Ответ без ударений/ñ засчитывается с замечанием
  (можно включить строгий режим). Заранее перечисленные синонимы (`de repente|de pronto`) принимаются.
- **Словарь**: поиск по испанскому, русскому и примерам, фильтры по типам и по вашим результатам, «🎯 тренировать это выражение».
- **Фильтры**: типы выражений, частотность (ранг самого редкого слова), регистр (разговорное/официальное), вариант языка (Испания / Латинская Америка).
- **Уровни**: у каждого выражения уровень 0–5; ошибки возвращают его на 0 и повышают вес выражения при выборе, верный ввод поднимает на 1,
  верный выбор — не выше 3, ответ с подсказкой уровень не повышает. «Выучено» — уровень ≥ 4.
- **Протокол и статистика** — по режимам, типам, частотности, дням, слабым выражениям; «🎯 Повторить ошибки», экспорт CSV/JSON. Хранятся локально и синхронизируются через Azure Tables.

### Как понимать «ТОП-5000»

`rank` выражения — ранг его самого редкого слова по `wordfreq` (испанский список считает *формы* слов, поэтому ≈ ТОП-5000 лемм = ранг ≤ 8000; слова вроде
`prisa` или `nubes` из ядра разговорной речи имеют ранг около 5000–5700). Выражения с более редким словом отбрасываются сборкой, если у них нет флага `x`
(живые выражения вне ТОП-5000 — включаются отдельной настройкой).

## Структура

```
src/            template.html, style.css, sync.js, app-core.js (вопросы, проверка, разбор), app-ui.js (оверлеи, статистика, синхронизация)
data/           curated source: *.jsonl (+ README.md с форматом и правилами хороших примеров, _format-example.jsonl)
tools/          build_data.py (data/*.jsonl -> build/data.json, строгая проверка), build.py (-> expresiones-trainer.html)
tests/          data.test.js, sync.test.js, ui.test.js, e2e.test.js (+ edge.js helper)
build/          generated (data.json), not committed
```

## Сборка и тесты

```powershell
python tools\build_data.py   # strict validation of data/ -> build/data.json  (python tools\build_data.py --check FILE... — проверить отдельные файлы)
python tools\build.py        # -> expresiones-trainer.html
node tests\data.test.js      # data invariants (needs build/data.json)
node tests\sync.test.js      # sync engine against an in-memory Azure Table
node tests\ui.test.js        # UI/logic in headless Edge
node tests\e2e.test.js       # two devices + local-only page against a mock table and a mock site (headless Edge)
```

Нужны Python 3 с пакетом `wordfreq` (`pip install wordfreq`) и, для тестов в браузере, Microsoft Edge (`EDGE_PATH` переопределяет путь).
Как добавлять выражения — `data/README.md`.

## Синхронизация (Azure Tables)

Встроенный `<script id="esync">` (`src/sync.js`) — локальный-первый движок: всё пишется в `localStorage`, а при запуске со страницы сайта (http/https)
подтягивает `../../style-large.js` (`window.ARTEFACT_STORE = {table, sas, expires}`) и обменивается строками с таблицей `readerdata`, partition `trainer.expresiones`.
Строки: `d|<device>|<day>|<part>` (счётчики по дням/выражениям/типам), `l|<device>|<chunk>` (протокол ответов), `cfg` (настройки), `reset` (метка сброса).
Слияние — суммирование по устройствам; при `file://` приложение работает только локально.

## Публикация

Артефакт-сайт: `site.ps1 upload -Source <папка с index.html> -Section trainers -Name expresiones-trainer`, где `expresiones-trainer.html` кладётся как
`index.html` рядом с `expresiones-sw.js`, `expresiones.webmanifest`, `favicon.svg`, `artefact.json`.
