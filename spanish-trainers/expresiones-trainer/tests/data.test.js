/* Data invariants of build/data.json (run `python tools/build_data.py` first).   Run:  node tests/data.test.js */
'use strict';
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const D = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'build', 'data.json'), 'utf8'));
const strip = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const norm = s => strip(s).replace(/[¡!¿?.,;:"«»()…—–]/g, ' ').replace(/\s+/g, ' ').trim();
const tests = [];
const test = (name, fn) => tests.push({ name, fn });

test('categories: all seven exist and every expression belongs to one', () => {
  assert.strictEqual(D.cats.length, 7);
  const ids = new Set(D.cats.map(c => c.id));
  D.exprs.forEach(e => assert.ok(ids.has(e.cat), e.id));
  D.cats.forEach(c => assert.ok(D.exprs.filter(e => e.cat === c.id).length >= 25, 'too few expressions in ' + c.id));
  D.cats.forEach(c => assert.strictEqual(c.n, D.exprs.filter(e => e.cat === c.id).length));
});

test('size: hundreds of expressions, 2-3 examples each', () => {
  assert.ok(D.exprs.length >= 450, 'expressions: ' + D.exprs.length);
  D.exprs.forEach(e => assert.ok(e.ex.length >= 2 && e.ex.length <= 3, e.id + ' has ' + e.ex.length + ' examples'));
});

test('ids are unique and stable-looking', () => {
  const ids = new Set(), exIds = new Set();
  D.exprs.forEach(e => {
    assert.ok(/^[a-z0-9-]+$/.test(e.id), e.id); assert.ok(!ids.has(e.id), 'dup ' + e.id); ids.add(e.id);
    e.ex.forEach((x, i) => { assert.strictEqual(x.id, e.id + '.' + (i + 1)); assert.ok(!exIds.has(x.id)); exIds.add(x.id); });
  });
});

test('every example: one blank, no answer leak, highlight inside the translation, answer without outer punctuation', () => {
  D.exprs.forEach(e => e.ex.forEach(x => {
    const w = x.id;
    assert.ok(Array.isArray(x.a) && x.a.length >= 1, w);
    x.a.forEach(a => {
      assert.ok(a === a.trim() && a.length > 1, w + ' answer ' + a);
      assert.ok(!/^[¡¿—-]|[!?.,;:…—]$/.test(a), w + ' punctuation inside the blank: ' + a);
      assert.ok(!/[\[\]*|]/.test(a), w);
    });
    assert.ok(new Set(x.a.map(norm)).size === x.a.length, w + ' duplicate variants');
    assert.ok(!/\[\[|\]\]/.test(x.p + x.s), w + ' second blank');
    assert.ok(x.r.length === 3 && x.r[1].length > 0, w + ' ru parts');
    assert.ok(/[а-яё]/i.test(x.r.join('')), w + ' ru is not Russian');
    const around = norm(x.p + ' ' + x.s);
    assert.ok(!(' ' + around + ' ').includes(' ' + norm(x.a[0]) + ' '), w + ' the answer is visible outside the blank');
  }));
});

test('capitalisation: the blank starts a sentence exactly when it is capitalised', () => {
  const bad = [];
  D.exprs.forEach(e => e.ex.forEach(x => {
    const startsSentence = /^[\s¡¿—–-]*$/.test(x.p) || /[.!?]\s*[—–-]?\s*[¡¿]?\s*$/.test(x.p) || /:\s*([—–-]\s*[¡¿]?|[¡¿])\s*$/.test(x.p);   // a quote after a colon starts with a capital letter
    const up = /^[A-ZÁÉÍÓÚÑ]/.test(x.a[0]);
    if (startsSentence !== up && !/^(Dios|Madre|Santo|Virgen|Jesús|España)\b/.test(x.a[0])) bad.push(x.id + ': ' + (x.p + '[[' + x.a[0] + ']]' + x.s).slice(0, 70));
  }));
  assert.ok(bad.length <= 3, bad.length + ' mismatches: ' + bad.slice(0, 8).join(' | '));
});

test('expressions: Russian meaning present, reg/geo values valid, notes short, ranks consistent', () => {
  D.exprs.forEach(e => {
    assert.ok(/[а-яё]/i.test(e.ru) && e.ru.length <= 90, e.id);
    assert.ok(['', 'кол', 'фор'].includes(e.reg) && ['', 'ES', 'AM'].includes(e.geo), e.id);
    assert.ok(e.note.length <= 260, e.id);
    assert.ok(e.x ? e.rank > 8000 : e.rank <= 8000, e.id + ' rank ' + e.rank);
  });
  const x = D.exprs.filter(e => e.x).length;
  assert.ok(x <= D.exprs.length * 0.15, 'too many extras outside the top-5000: ' + x);
});

test('examples of a conjugable expression are not all the same form (variety)', () => {
  let same = 0;
  D.exprs.filter(e => e.cat === 'v' || e.cat === 'f').forEach(e => { if (new Set(e.ex.map(x => norm(x.a[0]))).size < 2) same++; });
  const n = D.exprs.filter(e => e.cat === 'v' || e.cat === 'f').length;
  assert.ok(same <= n * 0.35, same + ' of ' + n + ' verb expressions have identical answers in all examples');
});

test('no duplicate sentences and no duplicate expressions', () => {
  const s = new Set(), es = new Set();
  D.exprs.forEach(e => {
    assert.ok(!es.has(norm(e.es)), 'dup expression ' + e.es); es.add(norm(e.es));
    e.ex.forEach(x => { const k = norm(x.p + x.a[0] + x.s); assert.ok(!s.has(k), 'dup sentence ' + x.id); s.add(k); });
  });
});

(async () => {
  let failed = 0;
  for (const t of tests) {
    try { t.fn(); console.log('PASS  ' + t.name); } catch (e) { failed++; console.log('FAIL  ' + t.name + '\n      ' + String(e && e.message || e).split('\n').slice(0, 4).join('\n      ')); }
  }
  console.log(failed ? '\n' + failed + ' of ' + tests.length + ' tests failed' : '\nall ' + tests.length + ' tests passed');
  process.exit(failed ? 1 : 0);
})();
