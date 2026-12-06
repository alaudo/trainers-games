
/* ================= header, modes, settings ================= */
const MODE_BTNS = [['mix', 'Смешанный'], ['type', 'Ввод формы'], ['choice', 'Выбор формы']];
function dayStreak(h) {
  const d = new Date();
  if (!h[localDay(d.getTime())]) d.setDate(d.getDate() - 1);
  let s = 0;
  while (h[localDay(d.getTime())]) { s++; d.setDate(d.getDate() - 1); }
  return s;
}
function learnedCount() {
  const st = aggr().itemStats;
  return getPool().filter(e => st[e.id] && st[e.id].bucket >= 4).length;
}
function refreshHeader() {
  if (!esync || !esync.aggregate()) return;
  const a = aggr(), t = a.allTime, pool = getPool(), learned = learnedCount();
  $('st-correct').textContent = t.correct; $('st-total').textContent = t.total;
  $('st-acc').textContent = (t.total ? Math.round(t.correct / t.total * 100) : 0) + '%';
  $('st-streak').textContent = local.streak; $('st-best').textContent = local.best;
  $('st-today').textContent = a.history[localDay()] || 0;
  $('st-learned').textContent = learned + '/' + pool.length;
  $('progress').style.width = (pool.length ? Math.round(learned / pool.length * 100) : 0) + '%';
  const fc = $('focus-chip');
  if (focus.length) {
    const label = focus.length === 1 ? EXPR[focus[0]].es : focus.length + ' выражений';
    fc.classList.add('show');
    fc.innerHTML = '<span onclick="clearFocus()" title="Нажмите, чтобы снять фильтр">🎯 Только: ' + esc(label) + ' · ✕ снять</span>';
  } else { fc.classList.remove('show'); fc.innerHTML = ''; }
}
function renderModes() {
  $('mode-row').innerHTML = MODE_BTNS.map(m => '<button class="tool-btn' + (cfg.mode === m[0] ? ' active' : '') + '" onclick="setMode(\'' + m[0] + '\')">' + m[1] + '</button>').join('');
}
function setMode(m) { cfg.mode = m; saveSettings(); esync.touch(); renderModes(); nextQuestion(); }
function buildSettingsUI() {
  $('opt-rank').value = String(cfg.maxRank); $('opt-extras').checked = cfg.extras;
  $('opt-colloq').checked = cfg.colloq; $('opt-formal').checked = cfg.formal; $('opt-geo').value = cfg.geo;
  $('opt-ratio').value = cfg.ratio; $('ratio-val').textContent = cfg.ratio; $('opt-nopt').value = String(cfg.nopt);
  $('opt-base').checked = cfg.showBase; $('opt-strict').checked = cfg.strict; $('opt-accbar').checked = cfg.accbar; $('opt-tts').checked = cfg.tts;
  $('cat-chips').innerHTML = D.cats.map(c => '<span class="check-item' + (cfg.cats.indexOf(c.id) >= 0 ? ' active' : '') + '" onclick="toggleCat(\'' + c.id + '\')" title="' + esc(c.eg) + '">' + esc(c.name) + ' · ' + c.n + '</span>').join('');
}
function setOpt(k, v) {
  cfg[k] = v; poolCache = null; saveSettings(); esync.touch(); buildSettingsUI();
  if (k === 'showBase' || k === 'accbar' || k === 'tts' || k === 'strict') { if (cur) renderQuestion(); } else nextQuestion();
}
function toggleCat(id) {
  const i = cfg.cats.indexOf(id);
  if (i >= 0) { if (cfg.cats.length === 1) return; cfg.cats.splice(i, 1); } else cfg.cats.push(id);
  poolCache = null; saveSettings(); esync.touch(); buildSettingsUI(); nextQuestion();
}
function toggleTheme() { theme = theme === 'light' ? 'dark' : 'light'; document.documentElement.setAttribute('data-theme', theme); saveSettings(); }
function focusExpr(id) {
  if (!EXPR[id]) return;
  setFocus([id]); saveSettings(); closeOverlays(); nextQuestion();
}
function clearFocus() { setFocus([]); saveSettings(); nextQuestion(); }
function retrainFailed() {
  const ids = [], seen = {};
  aggr().protocol.slice().reverse().forEach(e => { if (!e.ok && EXPR[e.k] && !seen[e.k] && ids.length < 100) { seen[e.k] = 1; ids.push(e.k); } });
  if (!ids.length) { alert('В протоколе нет ошибок.'); return; }
  setFocus(ids); saveSettings(); closeOverlays(); nextQuestion();
}
function resetAll() {
  if (!confirm('Стереть весь прогресс, статистику и протокол (на всех устройствах)?')) return;
  esync.resetAll();
  local = { streak: 0, best: 0 }; setFocus([]); saveLocal(); saveSettings();
  recentKeys.length = 0; recentEx.length = 0;
  closeOverlays(); nextQuestion();
}

/* ================= overlays ================= */
function closeOverlays() { document.querySelectorAll('.overlay.show').forEach(o => o.classList.remove('show')); }
function overlayOpen(name) { return $('overlay-' + name).classList.contains('show'); }
function showOverlay(name) {
  closeOverlays();
  if (name === 'settings') buildSettingsUI();
  if (name === 'dict') { buildDictFilters(); renderDict(); }
  if (name === 'stats') renderStats();
  if (name === 'protocol') { protoFilter = 'all'; renderProtocol(); }
  $('overlay-' + name).classList.add('show');
}
function toggleOverlay(name) { if (overlayOpen(name)) closeOverlays(); else showOverlay(name); }

/* ================= dictionary ================= */
let dictFilter = 'all';
const DICT_EXTRA = [['err', 'С ошибками'], ['new', 'Не встречались'], ['done', 'Выучено']];
function buildDictFilters() {
  const items = [['all', 'Все']].concat(D.cats.map(c => [c.id, c.name])).concat(DICT_EXTRA);
  $('dict-filters').innerHTML = items.map(f => '<button class="check-item' + (dictFilter === f[0] ? ' active' : '') + '" onclick="setDictFilter(\'' + f[0] + '\')">' + esc(f[1]) + '</button>').join('');
}
function setDictFilter(f) { dictFilter = f; buildDictFilters(); renderDict(); }
function lvlBadge(e) {
  const s = aggr().itemStats[e.id];
  return s ? '<span class="badge lvl" title="Уровень освоения 0–5">ур. ' + s.bucket + '/5</span>' : '';
}
function exSearchText(e) {
  if (!e._s) e._s = normLoose(e.es + ' ' + e.ru + ' ' + e.ex.map(x => x.p + x.a.join(' ') + x.s + x.r.join('')).join(' '));
  return e._s;
}
function renderDict() {
  const q = normLoose($('dict-search').value.trim()), st = aggr().itemStats;
  const list = D.exprs.filter(e => {
    if (q && exSearchText(e).indexOf(q) < 0) return false;
    if (CATS[dictFilter]) return e.cat === dictFilter;
    if (dictFilter === 'err') return !!(st[e.id] && st[e.id].wrong > 0);
    if (dictFilter === 'new') return !st[e.id];
    if (dictFilter === 'done') return !!(st[e.id] && st[e.id].bucket >= 4);
    return true;
  });
  const shown = list.slice(0, 200);
  $('dict-info').textContent = 'Выражений в словаре: ' + D.exprs.length + ' · в текущем наборе для тренировки: ' + getPool().length + '. Нажмите на выражение, чтобы увидеть примеры.';
  $('dict-list').innerHTML = shown.map(e =>
    '<div class="ex-item" data-id="' + esc(e.id) + '"><div class="xi-top"><span class="xi-w">' + esc(e.es) + '</span><span class="xi-ru">' + esc(e.ru) + '</span>' +
    '<span class="badge cat">' + esc(CATS[e.cat].name) + '</span>' + (e.reg ? '<span class="badge reg">' + esc(REG_NAME[e.reg]) + '</span>' : '') +
    (e.geo ? '<span class="badge geo">' + esc(GEO_NAME[e.geo]) + '</span>' : '') + lvlBadge(e) + '</div><div class="xi-more"></div></div>'
  ).join('') + (list.length > 200 ? '<div class="grp-hint" style="padding:8px">Показано 200 из ' + list.length + ' — уточните поиск.</div>' : '') + (list.length ? '' : '<div class="grp-hint" style="padding:8px">Ничего не найдено.</div>');
}
function exprDetail(e) {
  const s = aggr().itemStats[e.id];
  let h = '';
  if (e.note) h += '<div class="rule-note">' + esc(e.note) + '</div>';
  e.ex.forEach(x => { h += '<div class="xi-ex">' + esc(x.p) + '<b>' + esc(x.a.join(' / ')) + '</b>' + esc(x.s) + '<span class="ru">' + ruHtml(x) + '</span></div>'; });
  h += '<div>' + (e.x ? 'Редкое слово вне ТОП-5000' : 'Ранг самого редкого слова: ' + e.rank + ' (' + esc(BAND_NAME[bandOf(e)]) + ')') +
    (s ? ' · ваши ответы: ✓' + s.correct + ' ✗' + s.wrong + ' · уровень ' + s.bucket + '/5' : ' · пока не встречалось') + '</div>';
  h += '<div class="btn-row" style="justify-content:flex-start;margin:8px 0 0"><button class="btn btn-secondary btn-sm" onclick="focusExpr(\'' + e.id + '\')">🎯 Тренировать это выражение</button></div>';
  return h;
}
function openExpr(id) {
  const e = EXPR[id];
  if (!e) return;
  dictFilter = 'all';
  showOverlay('dict');
  $('dict-search').value = e.es; renderDict();
  const it = $('dict-list').querySelector('.ex-item[data-id="' + id + '"]');
  if (it) { it.querySelector('.xi-more').innerHTML = exprDetail(e); it.classList.add('open'); it.scrollIntoView({ block: 'nearest' }); }
}

/* ================= stats ================= */
function barRow(label, c, w, title) {
  const t = c + w, p = t ? Math.round(c / t * 100) : 0;
  const col = p >= 85 ? 'var(--green)' : p >= 60 ? 'var(--gold)' : 'var(--red)';
  return '<div class="bar-row"><span class="bar-label" title="' + esc(title || label) + '">' + esc(label) + '</span><div class="bar-track"><div class="bar-fill" style="width:' + p + '%;background:' + col + '"></div></div><span class="bar-val">' + c + '/' + t + ' · ' + p + '%</span></div>';
}
function weakList() {
  const st = aggr().itemStats;
  return Object.keys(st).filter(k => EXPR[k] && st[k].wrong > 0)
    .sort((a, b) => st[b].wrong / (st[b].correct + st[b].wrong) - st[a].wrong / (st[a].correct + st[a].wrong) || st[b].wrong - st[a].wrong).slice(0, 12)
    .map(k => '<div class="weak-item" data-id="' + esc(k) + '"><span class="wi-n">' + esc(EXPR[k].es) + ' — ' + esc(EXPR[k].ru) + '</span><span class="wi-s">✗ ' + st[k].wrong + ' / ' + (st[k].correct + st[k].wrong) + '</span></div>').join('') || '<div class="grp-hint">Пока нет ошибок.</div>';
}
function renderStats() {
  const a = aggr(), t = a.allTime, today = a.history[localDay()] || 0;
  let h = '<div class="stat-grid">' +
    [[t.total, 'ответов'], [(t.total ? Math.round(t.correct / t.total * 100) : 0) + '%', 'точность'], [today, 'сегодня'],
      [dayStreak(a.history), 'дней подряд'], [local.best, 'лучшая серия'], [learnedCount() + '/' + getPool().length, 'выучено']]
      .map(x => '<div class="stat-box"><div class="val">' + x[0] + '</div><div class="lbl">' + x[1] + '</div></div>').join('') + '</div>';
  const rows = (map, labelOf, order) => Object.keys(map).sort(order || ((x, y) => (map[y].wrong + map[y].correct) - (map[x].wrong + map[x].correct)))
    .map(k => barRow(labelOf(k), map[k].correct, map[k].wrong, labelOf(k))).join('') || '<div class="grp-hint">Пока нет данных.</div>';
  h += '<h3>По режимам</h3>' + rows(a.modeStats, k => MODE_NAME[k] || k);
  h += '<h3>По типам выражений</h3>' + rows(a.catStats, k => CATS[k] ? CATS[k].name : k);
  h += '<h3>По частотности</h3>' + rows(a.bandStats, k => BAND_NAME[k] || k, (x, y) => x < y ? -1 : 1);
  const days = [], now = new Date();
  for (let i = 13; i >= 0; i--) { const d = new Date(now); d.setDate(d.getDate() - i); days.push(localDay(d.getTime())); }
  const mx = Math.max(1, Math.max.apply(null, days.map(d => a.history[d] || 0)));
  h += '<h3>14 дней</h3>' + days.map(d => '<div class="bar-row"><span class="bar-label">' + d.slice(5) + '</span><div class="bar-track"><div class="bar-fill" style="width:' + Math.round((a.history[d] || 0) / mx * 100) + '%;background:var(--blue)"></div></div><span class="bar-val">' + (a.history[d] || 0) + '</span></div>').join('');
  h += '<h3>Слабые выражения</h3>' + weakList();
  $('stats-body').innerHTML = h;
  renderSyncStatus();
}

/* ================= protocol ================= */
let protoFilter = 'all';
function setProtoFilter(f) { protoFilter = f; renderProtocol(); }
function renderProtocol() {
  const all = aggr().protocol.slice().reverse();
  const list = protoFilter === 'err' ? all.filter(e => !e.ok) : all;
  $('pf-all').classList.toggle('active', protoFilter === 'all'); $('pf-err').classList.toggle('active', protoFilter === 'err');
  $('proto-info').textContent = 'Записей: ' + all.length + ' (хранятся последние 500). Показано: ' + Math.min(list.length, 150) + '.';
  $('proto-list').innerHTML = list.slice(0, 150).map(e => {
    const ex = EXPR[e.k];
    return '<div class="proto-item ' + (e.ok ? 'ok' : 'bad') + '"><div class="pi-t">' + esc(new Date(e.ts).toLocaleString('ru-RU')) + ' · ' + esc(MODE_NAME[e.mode] || e.mode) + (ex ? ' · ' + esc(ex.es) : '') + (e.h ? ' · 💡' : '') + (e.w ? ' · ударения' : '') + '</div>' +
      '<div class="pi-q">' + esc(e.q) + '</div><div class="pi-a">' + (e.ok ? '✓ ' + esc(e.userAnswer && e.userAnswer !== e.a ? e.userAnswer + ' (' + e.a + ')' : e.a) : '✗ ' + esc(e.userAnswer) + ' → ' + esc(e.a)) + '</div></div>';
  }).join('') || '<div class="grp-hint" style="padding:8px">Протокол пуст.</div>';
}
function download(name, mime, text) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: mime })); a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
function exportProtocol(fmt) {
  const list = aggr().protocol, stamp = localDay();
  if (fmt === 'json') { download('expresiones-protocol-' + stamp + '.json', 'application/json', JSON.stringify(list, null, 1)); return; }
  const cols = ['time', 'mode', 'expression', 'example', 'question', 'answer', 'correct', 'ok', 'category', 'hint', 'accent_warning'];
  const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
  const rows = list.map(e => [new Date(e.ts).toISOString(), e.mode, e.k, e.x, e.q, e.userAnswer, e.a, e.ok ? 1 : 0, e.cat, e.h ? 1 : 0, e.w ? 1 : 0].map(q).join(','));
  download('expresiones-protocol-' + stamp + '.csv', 'text/csv;charset=utf-8', '\ufeff' + [cols.join(',')].concat(rows).join('\r\n'));
}
function clearProtocol() {
  if (!confirm('Очистить протокол ответов? Статистика и уровни выражений сохранятся.')) return;
  esync.clearLog(); renderProtocol();
}

/* ================= sync ================= */
function syncAgo(iso) {
  if (!iso) return 'никогда';
  const s = Math.max(0, Math.round((Date.now() - Date.parse(iso)) / 1000));
  if (s < 60) return 'только что';
  if (s < 3600) return Math.round(s / 60) + ' мин назад';
  if (s < 86400) return Math.round(s / 3600) + ' ч назад';
  return Math.round(s / 86400) + ' дн назад';
}
function plural(n, a, b, c) { const m = n % 100, d = n % 10; return m > 10 && m < 15 ? c : d === 1 ? a : d > 1 && d < 5 ? b : c; }
function renderSyncStatus(s) {
  s = s || (esync ? esync.status() : null);
  const connected = !!(s && s.connected);
  let text, err = false;
  if (!connected) text = 'Только локально: синхронизация работает, когда страница открыта с приватного сайта.';
  else if (s.state === 'syncing') text = 'Синхронизация…';
  else if (s.state === 'error') { text = 'Ошибка синхронизации: ' + s.error; err = true; }
  else if (s.state === 'offline') text = 'Нет сети: синхронизируется при подключении.';
  else text = 'Синхронизировано ' + syncAgo(s.last) + ' · ' + s.devices + ' ' + plural(s.devices, 'устройство', 'устройства', 'устройств') + (s.pending ? ' · ожидают отправки: ' + s.pending : '');
  const btn = $('btn-sync');
  if (btn) {
    btn.style.display = connected ? '' : 'none';
    btn.classList.toggle('sync-busy', connected && s.state === 'syncing');
    btn.classList.toggle('sync-err', connected && s.state === 'error');
    btn.title = text;
  }
  const info = $('sync-info');
  if (info) { info.textContent = text; info.classList.toggle('err', err); }
  if ($('sync-cfg-row')) $('sync-cfg-row').style.display = connected ? '' : 'none';
  if ($('btn-sync-now')) $('btn-sync-now').style.display = connected ? '' : 'none';
  if (connected && $('opt-sync-cfg')) $('opt-sync-cfg').checked = s.cfgSync;
}
function esyncNow() { if (esync) esync.syncNow(false); }
function esyncToggleCfg() { if (esync) esync.setCfgSync($('opt-sync-cfg').checked); }
function onSyncView() {
  poolCache = null; refreshHeader();
  if (overlayOpen('stats')) renderStats();
  if (overlayOpen('protocol')) renderProtocol();
  if (overlayOpen('dict')) renderDict();
}
function loadSyncStore() {   // the table's access settings exist only on the private site; anywhere else the trainer stays local
  return new Promise(resolve => {
    if (location.protocol !== 'https:' && location.protocol !== 'http:') { resolve(null); return; }
    const s = document.createElement('script');
    s.src = '../../style-large.js';
    s.onload = () => resolve(window.ARTEFACT_STORE || null);
    s.onerror = () => resolve(null);
    document.head.appendChild(s);
  });
}
function initSync() {
  try {
    esync = ESync.create({ storage: localStorage, getCfg, applyCfg, onView: onSyncView, onStatus: renderSyncStatus, loadStore: loadSyncStore });
    esync.start().catch(() => { /* stay local */ });
  } catch (e) {
    const empty = { allTime: { correct: 0, total: 0 }, itemStats: {}, catStats: {}, bandStats: {}, modeStats: {}, history: {}, historyOk: {}, protocol: [], devices: {}, deviceCount: 1 };
    esync = {
      aggregate: () => empty, record() { }, touch() { }, resetAll() { }, clearLog() { }, setCfgSync() { }, flush() { },
      syncNow: () => Promise.resolve(), status: () => ({ state: 'off', connected: false, cfgSync: false, devices: 1, pending: 0 })
    };
  }
}

/* ================= events & init ================= */
document.addEventListener('click', e => {
  const t = e.target;
  const item = t.closest && t.closest('.ex-item');
  if (item) {
    if (t.closest('button')) return;
    const more = item.querySelector('.xi-more');
    if (!item.classList.contains('open') && !more.innerHTML) more.innerHTML = exprDetail(EXPR[item.dataset.id]);
    item.classList.toggle('open');
    return;
  }
  const weak = t.closest && t.closest('.weak-item');
  if (weak) { openExpr(weak.dataset.id); return; }
  if (t.classList && t.classList.contains('overlay')) closeOverlays();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeOverlays(); return; }
  if (document.querySelector('.overlay.show')) return;
  if (e.altKey && (e.key === 'h' || e.key === 'H')) { e.preventDefault(); showHint(); return; }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.target && e.target.id === 'drill-input') {
    if (e.key === 'Enter') { e.preventDefault(); submitTyped(); } else if (e.key === 'Tab') { e.preventDefault(); nextQuestion(); }
    return;
  }
  if (cur && cur.mode === 'choice' && e.key >= '1' && e.key <= '6') { if (!checked) answerChoice(+e.key - 1); return; }
  if (e.key === 'Enter') { e.preventDefault(); if (checked) nextQuestion(); else if (cur && cur.mode === 'type') $('drill-input').focus(); return; }
  if (e.key === 'Tab') { e.preventDefault(); nextQuestion(); return; }
  if (e.key === 'h' || e.key === 'H') showHint();
});

loadSettings();
document.documentElement.setAttribute('data-theme', theme);
initSync();
renderSyncStatus();
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('./expresiones-sw.js').catch(() => { /* offline cache is optional */ });
renderModes(); buildSettingsUI();
window.ExpDebug = { q: () => cur, next: nextQuestion, type: submitTyped, choose: answerChoice, sync: () => esync, cfg: () => cfg, pool: getPool, judge, diagnose };
nextQuestion();
refreshHeader();
