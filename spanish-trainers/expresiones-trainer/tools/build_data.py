#!/usr/bin/env python3
"""Validate data/*.jsonl (curated expressions) and compile build/data.json.

    python tools\\build_data.py                    # validate everything, write build/data.json
    python tools\\build_data.py --check FILE...    # validate only these files (nothing is written)

One JSON object per line; see README.md ("Формат данных") for the fields. Errors stop the build, warnings are only printed.
"""
import json, pathlib, re, sys, unicodedata

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA, BUILD = ROOT / 'data', ROOT / 'build'

CATS = [
    ('v', 'Глагольные выражения', 'tener prisa, darse cuenta de, echar de menos'),
    ('f', 'Перифразы и конструкции', 'acabar de, ponerse a, estar a punto de'),
    ('a', 'Наречные обороты', 'de repente, a menudo, por fin'),
    ('p', 'Предлоги и союзы-обороты', 'a pesar de, con tal de que, en cuanto a'),
    ('m', 'Вводные слова и связки', 'o sea, por cierto, sin embargo'),
    ('c', 'Разговорное и идиомы', 'por las nubes, estar hecho polvo, ni idea'),
    ('s', 'Речевые формулы', '¡qué va!, no pasa nada, de nada'),
]
CAT_IDS = {c[0] for c in CATS}
REGS = {'', 'кол', 'фор'}
GEOS = {'', 'ES', 'AM'}
RANK_LIMIT = 8000      # wordfreq counts word forms: ~ the top-5000 lemmas
RANK_NONE = 99999
FIELDS = {'es', 'cat', 'ru', 'reg', 'geo', 'note', 'x', 'ex'}
EX_FIELDS = {'es', 'ru'}

STOP = set('''a ante bajo con contra de desde en entre hacia hasta para por segun sin sobre tras al del
el la los las un una unos unas lo le les me te se nos os mi tu su mis tus sus mio mia
y e o u ni que si no ya muy mas pero como cuando donde cual quien quienes cuyo
algo alguien alguno alguna algun algunos algunas nada nadie ninguno ninguna ningun
este esta esto estos estas ese esa eso esos esas aquel aquella aquello
yo tu el ella ello nosotros vosotros ellos ellas usted ustedes mismo misma
ser estar haber hay hacer tener ir dar poner decir ver
cada todo toda todos todas tan tanto tanta inf ger part subj gerundio infinitivo participio'''.split())

_RANKS = None


def ranks():
    global _RANKS
    if _RANKS is None:
        try:
            from wordfreq import top_n_list
        except ImportError:
            sys.exit('wordfreq is required (pip install wordfreq)')
        _RANKS = {}
        for i, w in enumerate(top_n_list('es', 100000)):
            _RANKS.setdefault(norm_keep_enye(w), i + 1)
    return _RANKS


def strip_accents(s):
    return ''.join(c for c in unicodedata.normalize('NFD', s) if unicodedata.category(c) != 'Mn')


def norm_keep_enye(s):
    s = s.lower().replace('ñ', '\0')
    return strip_accents(s).replace('\0', 'ñ')


def key(s):
    return re.sub(r'\s+', ' ', re.sub(r'[¡!¿?.,;:"«»()]', ' ', strip_accents(s.lower()))).strip()


def tokens(s):
    return re.findall(r"[a-záéíóúüñ]+", s.lower())


def content_words(es):
    out = []
    for t in tokens(es):
        m = re.fullmatch(r'(.+?)([aeiouáéíóú])r(se|me|te|nos)(l[aoe]s?)?', t)    # darse -> dar, pensárselo -> pensar
        if m and (m.group(3) == 'se' or m.group(4)):
            t = m.group(1) + strip_accents(m.group(2)) + 'r'
        if strip_accents(t) in STOP or len(t) < 3:
            continue
        out.append(t)
    return out


def word_rank(w):
    r = ranks()
    n = norm_keep_enye(w)
    return r.get(n, RANK_NONE)


def expr_rank(es):
    cw = content_words(es)
    return max((word_rank(w) for w in cw), default=0), cw


SPAN = re.compile(r'\[\[([^\[\]]*)\]\]')
HL = re.compile(r'\*([^*]+)\*')


def check_example(es_expr, i, ex, errs, warns):
    tag = '%s #%d' % (es_expr, i + 1)
    if not isinstance(ex, dict) or set(ex) - EX_FIELDS or not EX_FIELDS <= set(ex):
        errs.append('%s: example needs exactly the fields es, ru' % tag)
        return None
    es, ru = ex['es'], ex['ru']
    if not isinstance(es, str) or not isinstance(ru, str):
        errs.append('%s: es/ru must be strings' % tag)
        return None
    spans = SPAN.findall(es)
    if len(spans) != 1 or es.count('[[') != 1 or es.count(']]') != 1:
        errs.append('%s: es must contain exactly one [[answer]] span' % tag)
        return None
    hls = HL.findall(ru)
    if len(hls) != 1 or ru.count('*') != 2:
        errs.append('%s: ru must contain exactly one *highlighted* span' % tag)
        return None
    ans = [a.strip() for a in spans[0].split('|')]
    if not all(ans) or len(set(map(key, ans))) != len(ans):
        errs.append('%s: empty or duplicate alternative in [[..]]' % tag)
        return None
    m = SPAN.search(es)
    pre, post = es[:m.start()], es[m.end():]
    if '  ' in es or es != es.strip() or '  ' in ru or ru != ru.strip():
        errs.append('%s: stray spaces' % tag)
    if len(tokens(pre + ' ' + post)) > 22 or len(tokens(pre + ' ' + post)) < 2:
        warns.append('%s: sentence length %d words outside 2..22' % (tag, len(tokens(pre + ' ' + post))))
    if not re.search(r'[а-яё]', ru, re.I):
        errs.append('%s: ru has no Cyrillic' % tag)
    if re.search(r'[а-яё]', es, re.I):
        errs.append('%s: es contains Cyrillic' % tag)
    if len(hls[0]) >= 0.75 * len(ru.replace('*', '')) and len(ru) > 25:
        warns.append('%s: highlighted span covers most of the translation' % tag)
    if not pre.strip() and not post.strip():
        errs.append('%s: sentence is only the blank' % tag)
    if len(tokens(ans[0])) > 8:
        warns.append('%s: answer is very long (%d words)' % (tag, len(tokens(ans[0]))))
    # words of the sentence outside the blank should be common
    odd = []
    for m2 in re.finditer(r"[A-Za-záéíóúüñÁÉÍÓÚÜÑ]+", pre + ' ' + post):
        w = m2.group(0)
        if w[0].isupper() and m2.start() > 0:    # proper names
            continue
        if word_rank(w) > 40000:
            odd.append(w.lower())
    if len(odd) > 1:
        warns.append('%s: rare words outside the blank: %s' % (tag, ', '.join(sorted(set(odd))[:5])))
    return {'p': pre, 'a': ans, 's': post, 'r': [ru[:ru.index('*')], hls[0], ru[ru.rindex('*') + 1:]]}


def load(paths):
    errs, warns, rows = [], [], []
    for p in paths:
        for ln, raw in enumerate(p.read_text(encoding='utf-8').splitlines(), 1):
            raw = raw.strip()
            if not raw or raw.startswith('#'):
                continue
            where = '%s:%d' % (p.name, ln)
            try:
                o = json.loads(raw)
            except ValueError as e:
                errs.append('%s: invalid JSON (%s)' % (where, e))
                continue
            if not isinstance(o, dict) or set(o) - FIELDS or not {'es', 'cat', 'ru', 'ex'} <= set(o):
                errs.append('%s: needs es, cat, ru, ex (optional reg, geo, note, x); got %s' % (where, sorted(o) if isinstance(o, dict) else type(o).__name__))
                continue
            o['_where'] = where
            rows.append(o)
    return rows, errs, warns


def compile_rows(rows, errs, warns):
    out, seen_es, seen_ex, seen_ans = [], {}, {}, {}
    for o in rows:
        es = o['es']
        w = o['_where']
        if not isinstance(es, str) or not es.strip() or es != es.strip() or '  ' in es or re.search(r'[\[\]*|]', es):
            errs.append('%s: bad es %r' % (w, es))
            continue
        if len(tokens(es)) > 6:
            warns.append('%s: %s: expression has %d words' % (w, es, len(tokens(es))))
        if o['cat'] not in CAT_IDS:
            errs.append('%s: %s: unknown cat %r (use %s)' % (w, es, o['cat'], '/'.join(sorted(CAT_IDS))))
            continue
        reg, geo, note = o.get('reg', ''), o.get('geo', ''), o.get('note', '')
        if reg not in REGS:
            errs.append('%s: %s: reg must be one of "", "кол", "фор"' % (w, es))
        if geo not in GEOS:
            errs.append('%s: %s: geo must be one of "", "ES", "AM"' % (w, es))
        if not isinstance(note, str) or len(note) > 260:
            errs.append('%s: %s: note must be a string of at most 260 characters' % (w, es))
        if not isinstance(o['ru'], str) or not re.search(r'[а-яё]', o['ru'], re.I) or len(o['ru']) > 90:
            errs.append('%s: %s: ru must be a Russian string of at most 90 characters' % (w, es))
        k = key(es)
        if k in seen_es:
            errs.append('%s: %s: duplicate expression (also %s)' % (w, es, seen_es[k]))
            continue
        seen_es[k] = w
        exs = o['ex']
        if not isinstance(exs, list) or not 2 <= len(exs) <= 3:
            errs.append('%s: %s: needs 2 or 3 examples' % (w, es))
            continue
        cexs = []
        for i, ex in enumerate(exs):
            c = check_example(es, i, ex, errs, warns)
            if not c:
                continue
            sk = key(c['p'] + c['a'][0] + c['s'])
            if sk in seen_ex:
                errs.append('%s: %s #%d: duplicate sentence (also %s)' % (w, es, i + 1, seen_ex[sk]))
            seen_ex[sk] = w
            cexs.append(c)
        if len(cexs) != len(exs):
            continue
        answers = [key(a) for c in cexs for a in c['a']]
        cw = content_words(es)
        if len(cw) >= 2:
            stems = [x[:4] for x in cw[1:]]
            for i, c in enumerate(cexs):
                low = key(' '.join(c['a']))
                if not any(s in low for s in map(strip_accents, stems)):
                    warns.append('%s: %s #%d: answer %r does not contain %s' % (w, es, i + 1, c['a'][0], '/'.join(cw[1:])))
        rank, cw = expr_rank(es)
        x = 1 if o.get('x') else 0
        if rank > RANK_LIMIT and not x:
            errs.append('%s: %s: rarest word is outside the vocabulary limit (rank %d > %d); simplify or set "x":1 if it is a genuinely common expression' % (w, es, rank, RANK_LIMIT))
        if rank <= RANK_LIMIT and x:
            warns.append('%s: %s: "x":1 is not needed (rank %d)' % (w, es, rank))
        out.append({'es': es, 'cat': o['cat'], 'ru': o['ru'].strip(), 'reg': reg, 'geo': geo, 'note': note.strip(), 'rank': rank, 'x': x, 'ex': cexs,
                    '_w': w})
    return out


def finish(exprs):
    exprs.sort(key=lambda e: (e['cat'], key(e['es'])))
    used = set()
    for n, e in enumerate(exprs):
        base = re.sub(r'[^a-z0-9]+', '-', strip_accents(e['es'].lower())).strip('-') or 'x'
        eid, i = base, 2
        while eid in used:
            eid = '%s-%d' % (base, i)
            i += 1
        used.add(eid)
        e['id'] = eid
        for j, ex in enumerate(e['ex']):
            ex['id'] = '%s.%d' % (eid, j + 1)
        e.pop('_w', None)
    return exprs


def main(argv):
    only = '--check' in argv
    files = [pathlib.Path(a) for a in argv if not a.startswith('--')]
    if only and not files:
        sys.exit('--check needs files')
    if not only:
        files = sorted(p for p in DATA.glob('*.jsonl') if not p.name.startswith('_'))
    rows, errs, warns = load(files)
    exprs = compile_rows(rows, errs, warns)
    for w in warns:
        print('WARN  ' + w)
    for e in errs:
        print('ERROR ' + e)
    by = {}
    for e in exprs:
        by[e['cat']] = by.get(e['cat'], 0) + 1
    print('%d expressions, %d examples, %d errors, %d warnings; by category %s' % (
        len(exprs), sum(len(e['ex']) for e in exprs), len(errs), len(warns), dict(sorted(by.items()))))
    if errs:
        sys.exit(1)
    if only:
        return
    finish(exprs)
    BUILD.mkdir(exist_ok=True)
    data = {'cats': [{'id': c[0], 'name': c[1], 'eg': c[2], 'n': by.get(c[0], 0)} for c in CATS], 'exprs': exprs}
    (BUILD / 'data.json').write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')), encoding='utf-8', newline='\n')
    print('wrote %s (%d bytes)' % (BUILD / 'data.json', (BUILD / 'data.json').stat().st_size))


if __name__ == '__main__':
    main(sys.argv[1:])
