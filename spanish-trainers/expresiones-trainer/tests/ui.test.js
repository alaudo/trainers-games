/* UI test in headless Edge (file:// page, no sync): both answer modes are exercised many times and every question and feedback is checked for internal
   consistency; then judging rules, settings filters, the dictionary, focus, protocol and keyboard handling.
   Run:  node tests/ui.test.js      (needs Microsoft Edge; EDGE_PATH overrides the location; SHOT_DIR=<dir> saves screenshots; exit code 1 when anything fails) */
'use strict';
const fs = require('fs');
const path = require('path');
const { DIR, EDGE, FAILS, check, sleep, Browser } = require('./edge');

/* runs inside the page: N questions in the given mode, answered right, wrong and with hints */
function drive(mode, N) {
  window.confirm = () => true;
  const issues = [], seen = { type: 0, choice: 0, hint: 0, good: 0, bad: 0, warn: 0, form: 0, other: 0 };
  const push = m => { if (issues.length < 30) issues.push(m); };
  const bad = s => /undefined|NaN|\bnull\b|\[object/.test(s);
  setMode(mode);
  for (let i = 0; i < N; i++) {
    const q = cur;
    if (!q) { push('no question in ' + mode); break; }
    seen[q.mode]++;
    const tag = q.mode + ':' + q.ex.id;
    const x = q.ex, body = document.getElementById('q-body');
    if (mode !== 'mix' && q.mode !== mode) push(tag + ' wrong mode');
    if (!x.a.length || !x.a.every(a => a && a === a.trim())) push(tag + ' answers ' + JSON.stringify(x.a));
    if (body.querySelector('.q-fill')) push(tag + ' answer visible before checking');
    if (!body.querySelector('.q-blank') || !body.querySelector('.q-ru .hl')) push(tag + ' blank/highlight missing');
    if (document.getElementById('drill-tags').textContent.indexOf(CATS[q.cat].name) < 0) push(tag + ' category tag');
    if (i % 7 === 3) { showHint(); seen.hint++; if (!document.getElementById('q-body').textContent.includes(q.expr.es) || !document.getElementById('drill-tags').textContent.includes('подсказка')) push(tag + ' hint'); }
    let ok;
    if (q.mode === 'choice') {
      if (q.options.length !== cfg.nopt || new Set(q.options.map(normLoose)).size !== q.options.length || q.options.some(o => !o)) push(tag + ' options ' + JSON.stringify(q.options));
      if (q.options[q.correct] !== x.a[0]) push(tag + ' correct index');
      if (document.querySelectorAll('#choice-grid .choice-btn').length !== q.options.length) push(tag + ' buttons');
      const pick = i % 3 === 0 ? (q.correct + 1 + (i % (q.options.length - 1))) % q.options.length : q.correct;
      ok = pick === q.correct;
      answerChoice(pick);
      if (!document.querySelector('#choice-grid .choice-btn.correct') || (!ok && !document.querySelector('#choice-grid .choice-btn.wrong'))) push(tag + ' choice marks');
    } else {
      const inp = document.getElementById('drill-input');
      const wrongKind = i % 5;
      let text;
      if (wrongKind === 0) text = 'xyz qwerty';
      else if (wrongKind === 1) { text = x.a[x.a.length - 1].replace(/[áéíóú]/g, c => 'aeiou'['áéíóú'.indexOf(c)]); }
      else text = x.a[0];
      inp.value = text;
      ok = wrongKind !== 0;
      submitTyped();
      if (!document.getElementById('drill-input').readOnly) push(tag + ' input not locked');
    }
    const fb = document.getElementById('feedback'), ft = fb.textContent;
    const cls = ['good', 'bad', 'warn'].find(c => fb.classList.contains(c));
    if (cls) seen[cls]++;
    if (ok && cls !== 'good' && cls !== 'warn') push(tag + ' feedback class ' + cls);
    if (!ok && cls !== 'bad') push(tag + ' feedback class ' + cls + ' for a wrong answer');
    if (bad(ft) || bad(document.getElementById('q-body').textContent)) push(tag + ' bad text: ' + ft.slice(0, 120));
    if (!ft.includes(q.expr.es) || !ft.includes(x.a[0])) push(tag + ' feedback lacks expression/answer');
    if (!document.querySelector('#q-body .q-fill') || document.querySelector('#q-body .q-blank')) push(tag + ' not filled after checking');
    if (document.getElementById('next-row').style.display === 'none') push(tag + ' next button hidden');
    if (/Правильно пишется/.test(ft)) seen.warn += 0;
    nextQuestion();
  }
  return { issues, seen, total: aggr().allTime.total };
}

(async () => {
  if (!EDGE) { console.log('Microsoft Edge not found (set EDGE_PATH)'); process.exit(2); }
  const base = 9500 + Math.floor(Math.random() * 300);
  const shots = process.env.SHOT_DIR;
  const url = 'file:///' + path.join(DIR, 'expresiones-trainer.html').replace(/\\/g, '/');
  let B;
  try {
    B = await Browser.launch(base, 900, 1000);
    await B.goto(url, 1800);
    check('the page loads without errors and exposes the debug handle', B.errors.length === 0 && (await B.js('typeof ExpDebug')) === 'object', B.errors);
    check('a question is shown with a pool of expressions', (await B.js('getPool().length')) > 100 && !!(await B.js('cur && cur.ex && cur.expr')), await B.js('getPool().length'));
    check('sync is local only on file://', (await B.js('esync.status().connected')) === false && (await B.js("document.getElementById('btn-sync').style.display")) === 'none');

    for (const mode of ['type', 'choice', 'mix']) {
      const r = await B.js('(' + drive.toString() + ')(' + JSON.stringify(mode) + ', 120)');
      check('mode ' + mode + ': 120 questions answered, every question and feedback consistent', r && Array.isArray(r.issues) && r.issues.length === 0, r);
      if (mode === 'mix') check('mixed mode produces both kinds of questions, right and wrong answers', r.seen.type > 20 && r.seen.choice > 10 && r.seen.good > 20 && r.seen.bad > 10, r.seen);
    }
    check('answers are counted', (await B.js('aggr().allTime.total')) === 360);

    /* judging rules on a prepared question */
    const J = await B.js(`(() => {
      const e = D.exprs.find(x => x.ex.length >= 2 && x.ex[0].a.length === 1 && /a/.test(x.ex[0].a[0]) && /[áéíóúñ]/.test(x.ex.map(y => y.a[0]).join('')) === false && normLoose(x.ex[0].a[0]) !== normLoose(x.ex[1].a[0]));
      cfg.mode = 'type'; cfg.strict = false; setFocus([e.id]); poolCache = null; nextQuestion();
      const q = cur, a = q.ex.a[0], sib = q.expr.ex.map(y => y.a[0]).find(s => normLoose(s) !== normLoose(a));
      const r = {};
      r.exact = judge(q, a).ok; r.caps = judge(q, '  ' + a.toUpperCase() + '!! ').ok; r.empty = judge(q, '   ');
      r.wrong = judge(q, 'zzz zzz').ok; r.sibling = diagnose(q, sib).type;
      const acc = a.replace(/a/g, 'á'); r.accent = judge(q, acc);
      cfg.strict = true; r.accentStrict = judge(q, acc).ok; cfg.strict = false;
      const other = D.exprs.find(o => o.id !== e.id && o.cat === e.cat && normLoose(o.ex[0].a[0]) !== normLoose(a));
      r.other = diagnose(q, other.ex[0].a[0]) && diagnose(q, other.ex[0].a[0]).type;
      setFocus([]); cfg.mode = 'mix'; poolCache = null;
      return { r, e: e.es };
    })()`);
    check('judging: exact, case/punctuation tolerant, wrong, empty', J.r.exact === true && J.r.caps === true && J.r.empty === null && J.r.wrong === false, J);
    check('judging: accent-only error is accepted with a warning (and rejected in strict mode)', J.r.accent && J.r.accent.ok === true && J.r.accent.acc === true && J.r.accentStrict === false, J.r);
    check('diagnosis: another form of the same expression / a different expression are recognised', J.r.sibling === 'form' && J.r.other === 'other', J.r);

    /* synonyms listed in [[a|b]] are accepted */
    const S = await B.js(`(() => {
      const e = D.exprs.find(x => x.ex.some(y => y.a.length > 1));
      if (!e) return { none: true };
      const ex = e.ex.find(y => y.a.length > 1);
      cfg.mode = 'type'; setFocus([e.id]); poolCache = null; nextQuestion();
      cur.ex = ex;
      const ok = ex.a.map(a => judge(cur, a).ok);
      setFocus([]); cfg.mode = 'mix'; poolCache = null;
      return { ok };
    })()`);
    check('every listed synonym variant is accepted', S.none || S.ok.every(Boolean), S);

    /* settings: categories, frequency, register, region, extras */
    const F = await B.js(`(() => {
      const all = getPool().length, out = { all };
      cfg.cats = ['v']; poolCache = null; out.v = getPool().length; out.vOnly = getPool().every(e => e.cat === 'v');
      cfg.cats = D.cats.map(c => c.id); cfg.maxRank = 1500; poolCache = null; out.rank = getPool().length; out.rankOk = getPool().every(e => e.rank <= 1500);
      cfg.maxRank = 8000; cfg.colloq = false; poolCache = null; out.noColl = getPool().every(e => e.reg !== 'кол'); cfg.colloq = true;
      cfg.geo = 'ES'; poolCache = null; out.es = getPool().every(e => e.geo !== 'AM'); cfg.geo = 'AM'; poolCache = null; out.am = getPool().every(e => e.geo !== 'ES'); cfg.geo = 'all';
      poolCache = null; out.restored = getPool().length === all;
      cfg.extras = true; poolCache = null; out.extras = getPool().length >= all; cfg.extras = false; poolCache = null;
      return out;
    })()`);
    check('settings filters narrow the pool as expected', F.v > 0 && F.v < F.all && F.vOnly && F.rank < F.all && F.rankOk && F.noColl && F.es && F.am && F.restored && F.extras, F);

    /* hint, skip and keyboard */
    const K = await B.js(`(() => {
      window.confirm = () => true;
      cfg.mode = 'type'; poolCache = null; nextQuestion();
      const r = {};
      showHint(); r.hint = document.getElementById('q-body').textContent.includes(cur.expr.es) && document.getElementById('btn-hint').disabled;
      const before = cur.ex.id; document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab' })); r.tabInInput = true;
      const q = cur; const inp = document.getElementById('drill-input'); inp.value = q.ex.a[0];
      inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); r.enterChecks = checked && lastRes.ok;
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' })); r.enterNext = !checked && cur !== q;
      cfg.mode = 'choice'; nextQuestion();
      const c = cur; document.dispatchEvent(new KeyboardEvent('keydown', { key: String(c.correct + 1) })); r.digit = checked && lastRes.ok;
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab' })); r.tabSkip = !checked && cur !== c;
      cfg.mode = 'mix'; return r;
    })()`);
    check('hint shows the base form; Enter checks and advances; digits choose; Tab skips', K.hint && K.enterChecks && K.enterNext && K.digit && K.tabSkip, K);

    /* dictionary, focus, stats, protocol */
    const O = await B.js(`(() => {
      const r = {};
      showOverlay('dict'); r.dictCount = document.querySelectorAll('#dict-list .ex-item').length;
      const e = D.exprs[40];
      document.getElementById('dict-search').value = e.es; renderDict();
      r.found = !!document.querySelector('#dict-list .ex-item[data-id="' + e.id + '"]');
      document.getElementById('dict-search').value = e.ru.split(/[ ,;]+/)[0]; renderDict(); r.ruSearch = document.querySelectorAll('#dict-list .ex-item').length > 0;
      document.getElementById('dict-search').value = ''; renderDict();
      document.querySelector('#dict-list .ex-item .xi-top').click(); r.detail = document.querySelector('#dict-list .ex-item.open .xi-more').innerHTML.includes('xi-ex');
      setDictFilter('c'); r.catFilter = [...document.querySelectorAll('#dict-list .ex-item')].length > 0;
      setDictFilter('all'); closeOverlays();
      focusExpr(e.id); r.focus = getPool().length === 1 && cur.expr.id === e.id && document.getElementById('focus-chip').classList.contains('show');
      clearFocus(); r.unfocus = getPool().length > 100 && !document.getElementById('focus-chip').classList.contains('show');
      showOverlay('stats'); r.stats = /ответов/.test(document.getElementById('stats-body').textContent) && /По типам выражений/.test(document.getElementById('stats-body').textContent);
      r.weak = document.querySelectorAll('#stats-body .weak-item').length > 0;
      showOverlay('protocol'); r.proto = document.querySelectorAll('#proto-list .proto-item').length > 0;
      setProtoFilter('err'); r.protoErr = document.querySelectorAll('#proto-list .proto-item.ok').length === 0 && document.querySelectorAll('#proto-list .proto-item.bad').length > 0;
      retrainFailed(); r.retrain = focus.length > 0 && getPool().length === focus.length;
      clearFocus(); closeOverlays();
      return r;
    })()`);
    check('dictionary: list, search by Spanish and Russian, details, category filter', O.dictCount > 0 && O.found && O.ruSearch && O.detail && O.catFilter, O);
    check('focus on one expression and on the failed ones; stats and protocol overlays render', O.focus && O.unfocus && O.stats && O.weak && O.proto && O.protoErr && O.retrain, O);

    if (shots) {
      fs.mkdirSync(shots, { recursive: true });
      await B.js("cfg.mode='type';nextQuestion();1"); await sleep(300); await B.shot(path.join(shots, 'question-type.png'));
      await B.js("(()=>{const q=cur;document.getElementById('drill-input').value=q.ex.a[0]+'x';submitTyped();return 1})()"); await sleep(300); await B.shot(path.join(shots, 'feedback-wrong.png'));
      await B.js("cfg.mode='choice';nextQuestion();1"); await sleep(300); await B.shot(path.join(shots, 'question-choice.png'));
    }
    check('no uncaught JavaScript errors', B.errors.length === 0, B.errors);
  } catch (e) {
    console.log('FAIL  test run aborted: ' + (e && e.stack || e));
    FAILS.push('run');
  } finally {
    if (B) await B.close();
  }
  console.log(FAILS.length ? '\n' + FAILS.length + ' check(s) failed' : '\nall checks passed');
  process.exit(FAILS.length ? 1 : 0);
})();
