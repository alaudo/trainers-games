'use strict';
/* ================= data & settings ================= */
const D = window.EDATA;
const EXPR = {}, EXOF = {}, ANSIDX = {}, CATS = {};
D.cats.forEach(c => { CATS[c.id] = c; });
const stripAcc = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const normAns = s => String(s).toLowerCase().replace(/[¡!¿?.,;:"«»()…—–]/g, ' ').replace(/\s+/g, ' ').trim();
const normLoose = s => stripAcc(normAns(s));
D.exprs.forEach(e => {
  EXPR[e.id] = e;
  e.ex.forEach(x => {
    EXOF[x.id] = e;
    x.a.forEach(a => { const k = normLoose(a); (ANSIDX[k] = ANSIDX[k] || {})[e.id] = 1; });
  });
});
const BANDS = [['b1', 'ядро (ранг ≤ 1500)', 1500], ['b2', 'частые (≤ 3000)', 3000], ['b3', 'ТОП-5000 (≤ 5000)', 5000], ['b4', 'реже (≤ 8000 и выше)', 1e9]];
const bandOf = e => (BANDS.find(b => e.rank <= b[2]) || BANDS[3])[0];
const BAND_NAME = {};
BANDS.forEach(b => { BAND_NAME[b[0]] = b[1]; });
const MODE_NAME = { type: 'Ввод формы', choice: 'Выбор формы' };
const REG_NAME = { 'кол': 'разговорное', 'фор': 'официальное' };
const GEO_NAME = { ES: 'Испания', AM: 'Латинская Америка' };
const SETTINGS_KEY = 'expresiones-trainer-settings', LOCAL_KEY = 'expresiones-trainer-local';
const DEFAULTS = { cats: D.cats.map(c => c.id), maxRank: 8000, extras: false, colloq: true, formal: true, geo: 'all', mode: 'mix', ratio: 60, nopt: 4, showBase: false, strict: false, accbar: true, tts: false };
let cfg = Object.assign({}, DEFAULTS, { cats: DEFAULTS.cats.slice() });
let focus = [], focusMap = {}, theme = 'dark', local = { streak: 0, best: 0 };
let esync = null, poolCache = null;
let cur = null, checked = false, hintUsed = false, chosenIdx = -1, lastRes = null;
const recentKeys = [], recentEx = [];

const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad2 = n => (n < 10 ? '0' : '') + n;
function localDay(ts) { const d = ts ? new Date(ts) : new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

function mergeCfg(c) {
  if (!c || typeof c !== 'object') return;
  if (Array.isArray(c.cats)) { const k = c.cats.filter(x => CATS[x]); if (k.length) cfg.cats = k; }
  if ([1500, 3000, 5000, 8000].indexOf(+c.maxRank) >= 0) cfg.maxRank = +c.maxRank;
  ['extras', 'colloq', 'formal', 'showBase', 'strict', 'accbar', 'tts'].forEach(k => { if (typeof c[k] === 'boolean') cfg[k] = c[k]; });
  if (['all', 'ES', 'AM'].indexOf(c.geo) >= 0) cfg.geo = c.geo;
  if (['mix', 'type', 'choice'].indexOf(c.mode) >= 0) cfg.mode = c.mode;
  if (typeof c.ratio === 'number' && c.ratio >= 0 && c.ratio <= 100) cfg.ratio = Math.round(c.ratio);
  if ([4, 6].indexOf(+c.nopt) >= 0) cfg.nopt = +c.nopt;
}
function setFocus(ids) {
  focus = (ids || []).filter(id => EXPR[id]).slice(0, 300);
  focusMap = {};
  focus.forEach(id => { focusMap[id] = 1; });
  poolCache = null;
}
function loadSettings() {
  try {
    const s = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null');
    if (s) { mergeCfg(s.cfg); setFocus(s.focus); theme = s.theme === 'light' ? 'light' : 'dark'; }
  } catch (e) { /* defaults */ }
  try { const l = JSON.parse(localStorage.getItem(LOCAL_KEY) || 'null'); if (l) { local.streak = l.streak | 0; local.best = l.best | 0; } } catch (e) { /* defaults */ }
}
function saveSettings() { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify({ cfg, focus, theme })); } catch (e) { /* storage full */ } }
function saveLocal() { try { localStorage.setItem(LOCAL_KEY, JSON.stringify(local)); } catch (e) { /* storage full */ } }
function getCfg() { return Object.assign({}, cfg, { cats: cfg.cats.slice() }); }
function applyCfg(c) {
  mergeCfg(c); poolCache = null; saveSettings();
  buildSettingsUI(); renderModes(); refreshHeader();
}

/* ================= pools & selection ================= */
function exprOk(e) {
  if (focus.length) return !!focusMap[e.id];
  if (cfg.cats.indexOf(e.cat) < 0) return false;
  if (e.x) { if (!cfg.extras) return false; } else if (e.rank > cfg.maxRank) return false;
  if (e.reg === 'кол' && !cfg.colloq) return false;
  if (e.reg === 'фор' && !cfg.formal) return false;
  if ((cfg.geo === 'ES' && e.geo === 'AM') || (cfg.geo === 'AM' && e.geo === 'ES')) return false;
  return true;
}
function getPool() { return poolCache || (poolCache = D.exprs.filter(exprOk)); }
const aggr = () => esync.aggregate();
function bucketOf(key) { const s = aggr().itemStats[key]; return s ? s.bucket : -1; }
const BW = [4, 3, 2, 1.2, 0.6, 0.3];
function pickWeighted(list, weight) {
  let tot = 0;
  const w = list.map(x => { const v = weight(x); tot += v; return v; });
  let r = Math.random() * tot;
  for (let i = 0; i < list.length; i++) { r -= w[i]; if (r <= 0) return list[i]; }
  return list[list.length - 1];
}
function pickItem(list) {
  const keep = Math.min(12, Math.floor(list.length / 2));
  const skip = keep > 0 ? recentKeys.slice(-keep) : [];
  let c = list.filter(x => skip.indexOf(x.id) < 0);
  if (!c.length) c = list;
  return pickWeighted(c, x => { const b = bucketOf(x.id); return b < 0 ? 3 : BW[Math.min(5, b)]; });
}
function pickExample(e) {
  const fresh = e.ex.filter(x => recentEx.indexOf(x.id) < 0);
  const list = fresh.length ? fresh : e.ex;
  return list[Math.floor(Math.random() * list.length)];
}
function chooseMode() {
  if (cfg.mode === 'type' || cfg.mode === 'choice') return cfg.mode;
  return Math.random() * 100 < cfg.ratio ? 'type' : 'choice';
}

/* ================= question builders ================= */
const wordList = s => normLoose(s).split(' ').filter(Boolean);
function buildOptions(e, ex, n) {
  const correct = ex.a[0], banned = {}, picked = [];
  ex.a.forEach(a => { banned[normLoose(a)] = 1; });
  const capital = /^[A-ZÁÉÍÓÚÑ]/.test(correct);
  const fitCase = s => {
    const c = s.charAt(0);
    if (capital) return c.toUpperCase() + s.slice(1);
    return c !== c.toLowerCase() && s.charAt(1) === s.charAt(1).toLowerCase() ? c.toLowerCase() + s.slice(1) : s;
  };
  const add = s => { const k = normLoose(s); if (banned[k]) return false; banned[k] = 1; picked.push(fitCase(s)); return true; };
  const cw = wordList(correct);
  const sibs = shuffle(e.ex.filter(x => x !== ex).map(x => x.a[0])).filter(s => !banned[normLoose(s)]);
  const nSib = Math.min(sibs.length, Math.floor(n / 2) - (Math.random() < 0.5 ? 1 : 0));
  sibs.slice(0, nSib).forEach(add);
  const fits = (s, strict) => {
    const w = wordList(s);
    if (strict && Math.abs(w.length - cw.length) > 1) return false;
    return w.filter(t => t.length > 3 && cw.indexOf(t) >= 0).length < 2;
  };
  const others = shuffle(D.exprs.filter(x => x !== e));
  [[true, true], [false, true], [false, false]].forEach(pass => {
    others.forEach(x => {
      if (picked.length >= n - 1) return;
      if (pass[1] && x.cat !== e.cat) return;
      const s = x.ex[Math.floor(Math.random() * x.ex.length)].a[0];
      if (!/^[a-záéíóúñü]/.test(s) && !capital) return;
      if (fits(s, pass[0])) add(s);
    });
  });
  const options = shuffle([correct].concat(picked));
  return { options, correct: options.indexOf(correct) };
}
function newQuestion() {
  const pool = getPool();
  if (!pool.length) return null;
  const e = pickItem(pool), ex = pickExample(e), mode = chooseMode();
  const q = { key: e.id, expr: e, ex, mode, cat: e.cat, band: bandOf(e) };
  if (mode === 'choice') Object.assign(q, buildOptions(e, ex, cfg.nopt));
  recentKeys.push(e.id); if (recentKeys.length > 40) recentKeys.shift();
  recentEx.push(ex.id); if (recentEx.length > 30) recentEx.shift();
  return q;
}
function blankText(q) { return (q.ex.p + '…' + q.ex.s).replace(/\s+/g, ' ').trim(); }
function filledText(q) { return (q.ex.p + q.ex.a[0] + q.ex.s).replace(/\s+/g, ' ').trim(); }

/* ================= question rendering ================= */
function tagsHtml(e) {
  let h = '<span class="badge cat">' + esc(CATS[e.cat].name) + '</span>';
  if (e.reg) h += ' <span class="badge reg">' + esc(REG_NAME[e.reg]) + '</span>';
  if (e.geo) h += ' <span class="badge geo">' + esc(GEO_NAME[e.geo]) + '</span>';
  return h;
}
function renderTags() {
  const q = cur, e = q.expr;
  let h = '<span class="drill-tag cat">' + esc(CATS[e.cat].name) + '</span><span class="drill-tag mode">' + esc(MODE_NAME[q.mode]) + '</span>';
  if (e.reg) h += '<span class="drill-tag reg">' + esc(REG_NAME[e.reg]) + '</span>';
  if (e.geo) h += '<span class="drill-tag geo">' + esc(GEO_NAME[e.geo]) + '</span>';
  if (hintUsed) h += '<span class="drill-tag hintd">💡 подсказка</span>';
  $('drill-tags').innerHTML = h;
}
const ruHtml = x => esc(x.r[0]) + '<b class="hl">' + esc(x.r[1]) + '</b>' + esc(x.r[2]);
function renderQuestion() {
  const q = cur, body = $('q-body');
  const typing = !!q && q.mode === 'type';
  $('input-row').style.display = typing ? '' : 'none';
  $('accent-bar').style.display = typing && cfg.accbar && !checked ? '' : 'none';
  $('choice-grid').style.display = q && q.mode === 'choice' ? '' : 'none';
  if (!q) {
    body.innerHTML = '<div class="q-empty">Нет выражений под выбранные фильтры. Измените настройки.</div>';
    $('choice-grid').innerHTML = ''; $('drill-tags').innerHTML = '';
    $('input-row').style.display = 'none'; $('accent-bar').style.display = 'none'; $('btn-hint').style.display = 'none';
    return;
  }
  renderTags();
  const x = q.ex;
  let h = '<div class="q-phrase">' + esc(x.p) + (checked ? '<b class="q-fill ok">' + esc(x.a[0]) + '</b>' : '<span class="q-blank">…</span>') + esc(x.s) + '</div>';
  h += '<div class="q-ru">' + ruHtml(x) + '</div>';
  if (!checked && (cfg.showBase || hintUsed)) h += '<div class="q-hint">💡 начальная форма: <b>' + esc(q.expr.es) + '</b></div>';
  body.innerHTML = h;
  if (typing) {
    const inp = $('drill-input');
    inp.readOnly = checked;
    inp.classList.toggle('correct', checked && !!lastRes && lastRes.ok && !lastRes.acc);
    inp.classList.toggle('warn', checked && !!lastRes && lastRes.ok && !!lastRes.acc);
    inp.classList.toggle('wrong', checked && !!lastRes && !lastRes.ok);
    $('btn-check').style.display = checked ? 'none' : '';
    $('btn-check').textContent = 'Проверить';
  } else {
    const grid = $('choice-grid');
    grid.innerHTML = '';
    q.options.forEach((txt, i) => {
      const b = document.createElement('button');
      b.className = 'choice-btn';
      b.innerHTML = '<span class="k">' + (i + 1) + '</span>' + esc(txt);
      b.onclick = () => answerChoice(i);
      if (checked) {
        b.disabled = true;
        if (i === q.correct) b.classList.add('correct'); else if (i === chosenIdx) b.classList.add('wrong');
      }
      grid.appendChild(b);
    });
  }
  $('btn-hint').style.display = checked ? 'none' : '';
  $('btn-hint').disabled = hintUsed || cfg.showBase;
}
function nextQuestion() {
  checked = false; hintUsed = false; chosenIdx = -1; lastRes = null;
  cur = newQuestion();
  const inp = $('drill-input');
  inp.value = ''; inp.readOnly = false; inp.classList.remove('correct', 'wrong', 'warn');
  $('feedback').className = 'feedback'; $('feedback').innerHTML = '';
  $('next-row').style.display = 'none';
  renderQuestion();
  refreshHeader();
  if (cur && cur.mode === 'type' && !document.querySelector('.overlay.show')) inp.focus();
}
function showHint() {
  if (!cur || checked || hintUsed || cfg.showBase) return;
  hintUsed = true;
  renderQuestion();
}
function insertChar(ch) {
  const inp = $('drill-input');
  if (!inp || inp.readOnly) return;
  const s = inp.selectionStart == null ? inp.value.length : inp.selectionStart, t = inp.selectionEnd == null ? s : inp.selectionEnd;
  inp.value = inp.value.slice(0, s) + ch + inp.value.slice(t);
  inp.focus(); inp.setSelectionRange(s + ch.length, s + ch.length);
}

/* ================= speech ================= */
let esVoice = null;
function speak(text) {
  if (!window.speechSynthesis || !text) return;
  try {
    if (!esVoice) { const vs = speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang)); esVoice = vs.find(v => /es-ES/i.test(v.lang)) || vs[0] || null; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/^[—–-]\s*/, '').replace(/\s*[—–]\s*/g, '. '));
    u.lang = 'es-ES'; u.rate = 0.95;
    if (esVoice) u.voice = esVoice;
    speechSynthesis.speak(u);
  } catch (e) { /* speech is optional */ }
}
function speakCurrent() { if (cur) speak(filledText(cur)); }

/* ================= judging ================= */
function judge(q, text) {
  const t = normAns(text), tl = stripAcc(t);
  if (!t) return null;
  for (const a of q.ex.a) if (normAns(a) === t) return { ok: true, acc: false, matched: a };
  for (const a of q.ex.a) if (stripAcc(normAns(a)) === tl) return { ok: !cfg.strict, acc: true, matched: a };
  return { ok: false, acc: false, matched: '' };
}
const STEMS_SKIP = new Set(['para', 'como', 'tener', 'estar', 'hacer', 'poner', 'ir', 'ser', 'haber', 'dar', 'que', 'con', 'por', 'sin']);
function diagnose(q, text) {   // why a wrong answer is wrong: another form of the same expression, a different expression, or a near miss
  const e = q.expr, t = normLoose(text);
  if (!t) return null;
  for (const x of e.ex) for (const a of x.a) if (normLoose(a) === t) return { type: 'form', form: a };
  const hit = ANSIDX[t];
  if (hit) {
    const other = Object.keys(hit).filter(id => id !== e.id).map(id => EXPR[id])[0];
    if (other) return { type: 'other', expr: other };
  }
  const stems = wordList(e.es).filter(w => w.length > 3 && !STEMS_SKIP.has(w)).map(w => w.slice(0, 4));
  const tw = wordList(text).map(w => w.slice(0, 4));
  if (stems.length && stems.some(s => tw.indexOf(s) >= 0)) return { type: 'close' };
  return null;
}
/* ================= feedback ================= */
function exprBlock(e) {
  return '<div class="fb-rule"><b>' + esc(e.es) + '</b> — ' + esc(e.ru) + ' ' + tagsHtml(e) + (e.note ? '<div class="fb-note">' + esc(e.note) + '</div>' : '') + '</div>';
}
function formsLine(q) {
  const seen = {}, items = [];
  q.expr.ex.forEach(x => { const k = normLoose(x.a[0]); if (!seen[k]) { seen[k] = 1; items.push(x.a[0]); } });
  return items.length > 1 ? '<div class="forms">' + items.map(a => '<span><b>' + esc(a) + '</b></span>').join('') + '</div>' : '';
}
function buildFeedback(q, res) {
  const e = q.expr, x = q.ex;
  let h = '';
  const sentence = '<div class="fb-p"><b>' + esc((x.p + x.a[0] + x.s).replace(/\s+/g, ' ').trim()) + '</b><br><span class="ru">' + ruHtml(x) + '</span></div>';
  if (res.ok) {
    h += '<div class="fb-head">' + (res.acc ? '✓ Верно, но с замечанием' : '✓ Верно!') + '</div>';
    if (res.acc) h += '<div class="fb-why">Правильно пишется: <b>' + esc(res.matched) + '</b> — следите за ударениями и ñ.</div>';
    else if (normLoose(res.matched) !== normLoose(x.a[0])) h += '<div class="fb-p dim">Синоним принят; основной вариант в базе: «' + esc(x.a[0]) + '».</div>';
    h += sentence;
    const more = x.a.filter(a => normLoose(a) !== normLoose(res.matched));
    if (more.length && !res.acc) h += '<div class="fb-p dim">Тоже подходит: ' + more.map(a => '«' + esc(a) + '»').join(', ') + '</div>';
    if (hintUsed) h += '<div class="fb-p dim">Ответ с подсказкой: уровень выражения не повышается.</div>';
  } else {
    h += '<div class="fb-head">✗ Правильно: ' + esc(x.a[0]) + '</div>';
    if (res.user) {
      const d = diagnose(q, res.user);
      if (res.accOnly) h += '<div class="fb-why">Слово написано без нужных ударений/ñ: «' + esc(res.user) + '» → <b>' + esc(res.matched) + '</b> (включены строгие ударения).</div>';
      else if (d && d.type === 'other') h += '<div class="fb-why">«' + esc(res.user) + '» — это выражение <b>' + esc(d.expr.es) + '</b> (' + esc(d.expr.ru) + '). В этом предложении нужно <b>' + esc(e.es) + '</b> — см. выделенное в переводе.</div>';
      else if (d && d.type === 'form') h += '<div class="fb-why">«' + esc(res.user) + '» — то же выражение, но другая форма. В этом предложении по контексту нужна форма <b>' + esc(x.a[0]) + '</b> (проверьте лицо, число, время, наклонение).</div>';
      else if (d && d.type === 'close') h += '<div class="fb-why">Выражение вы узнали, но форма неверна: проверьте лицо, время, местоимения и предлоги.</div>';
    }
    h += sentence;
  }
  h += exprBlock(e) + formsLine(q);
  h += '<div class="fb-p"><span class="rule-link" onclick="openExpr(\'' + e.id + '\')">📘 открыть в словаре</span> · <span class="rule-link" onclick="focusExpr(\'' + e.id + '\')">🎯 тренировать это выражение</span></div>';
  return h;
}

/* ================= answering ================= */
function resolve(q, ok, userText, res) {
  checked = true; lastRes = res;
  const prev = bucketOf(q.key);
  let nb;
  if (!ok) nb = 0;
  else if (hintUsed) nb = Math.max(0, prev);
  else if (q.mode === 'type') nb = Math.min(5, Math.max(0, prev) + 1);
  else nb = Math.max(0, prev) < 3 ? Math.max(0, prev) + 1 : prev;
  const ts = Date.now();
  esync.record({
    day: localDay(ts), ts, key: q.key, cat: q.cat, band: q.band, mode: q.mode, ok: ok ? 1 : 0, bucket: nb,
    entry: { ts, mode: q.mode, k: q.key, x: q.ex.id, q: blankText(q).slice(0, 90), userAnswer: userText, a: q.ex.a[0], ok: ok ? 1 : 0, cat: q.cat, h: hintUsed ? 1 : 0, w: res.acc ? 1 : 0 }
  });
  if (ok) { local.streak++; if (local.streak > local.best) local.best = local.streak; } else local.streak = 0;
  saveLocal();
  renderQuestion();
  const fb = $('feedback');
  fb.className = 'feedback show ' + (ok ? (res.acc ? 'warn' : 'good') : 'bad');
  fb.innerHTML = buildFeedback(q, Object.assign({ user: userText }, res));
  $('next-row').style.display = '';
  refreshHeader();
  if (cfg.tts) speak(filledText(q));
}
function submitTyped() {
  if (!cur) return;
  if (checked) { nextQuestion(); return; }
  if (cur.mode !== 'type') return;
  const text = $('drill-input').value.trim();
  if (!text) { $('drill-input').focus(); return; }
  const r = judge(cur, text);
  resolve(cur, r.ok, text, { ok: r.ok, acc: r.acc, matched: r.matched, accOnly: r.acc && !r.ok });
}
function answerChoice(i) {
  if (!cur || checked || cur.mode !== 'choice') return;
  chosenIdx = i;
  const q = cur, ok = i === q.correct;
  resolve(q, ok, q.options[i], { ok, acc: false, matched: ok ? q.ex.a[0] : '' });
}
