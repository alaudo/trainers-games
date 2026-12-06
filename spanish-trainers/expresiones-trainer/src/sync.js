/* ESync - optional sync of the trainer's progress with the private artefact site's Azure Table (REST + SAS token).
   Local-first: everything keeps working from localStorage; the table is only a sync target and backup, used when the page is served from the
   site and the shared settings file (../../style-large.js -> window.ARTEFACT_STORE = {table, sas, expires}) loads.

   Table readerdata, partition "trainer.expresiones" (no "meta" row, so the flashcard hub ignores it).  Counters are additive, so every device writes
   only its own contribution (a "ledger") and the statistics are the sum over all devices; the other devices' rows are read-only copies.
     d|<device>|<YYYY-MM-DD>|<part>   one day of answers: n, ok, v{expression id:[ok,wrong,last,bucket]}, r{category:[ok,wrong,last]},
                                      c{frequency band:[ok,wrong,last]}, t{answer mode:[ok,wrong,last]}
     l|<device>|<chunk>               protocol (answer log) entries, 50 per row
     cfg                              settings (filters, modes): newest change wins
     reset                            {e: reset epoch, lf: "protocol cleared at" ms}; rows of an older epoch are ignored
   Row engine adapted from the bilingual-reader skill (sync.js): per row the base (table) and last local content hashes, newest "u" wins, tombstones. */
(function (root) {
'use strict';
const PK = 'trainer.expresiones';
const KEYS = { ledger: 'expresiones-trainer-ledger', remote: 'expresiones-trainer-remote', meta: 'expresiones-trainer-sync' };
const OVERLAP_MS = 5 * 60 * 1000, FULL_EVERY_MS = 3 * 864e5, TOMB_MS = 90 * 864e5, MAX_J = 30000, POOL = 6;
const PART_CHARS = 18000, MAX_K = 64, LOG_KEEP = 500, LOG_CHUNK = 50, ANSWER_MAX = 100;
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const enc = encodeURIComponent;

function hashNum(s) {   // cyrb53: change detection and part assignment only, not security
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}
const hash = s => hashNum(s).toString(36);
function rnd(n) {
  const a = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let out = '';
  const c = root.crypto && root.crypto.getRandomValues ? root.crypto.getRandomValues(new Uint8Array(n)) : null;
  for (let i = 0; i < n; i++) out += a[(c ? c[i] : Math.floor(Math.random() * 256)) % a.length];
  return out;
}
function httpErr(r, text) { const e = new Error('HTTP ' + r.status + (text ? ': ' + String(text).slice(0, 160) : '')); e.status = r.status; return e; }
const normTs = s => String(s || '').replace(/(\.\d{3})\d*Z$/, '$1Z');

/* ================= ledger: this device's own contribution ================= */
function newLedger(dev) { return { v: 1, dev: dev || rnd(8), epoch: '', logFrom: 0, cfgSync: true, days: {}, log: { next: 0, items: [] } }; }
const SECS = ['v', 'r', 'c', 't'];
function newDay() { return { k: 1, n: 0, ok: 0, v: {}, r: {}, c: {}, t: {} }; }
function loadLedger(ls) {
  try { const L = JSON.parse(ls.getItem(KEYS.ledger) || 'null'); if (L && L.v === 1 && L.dev && L.days && L.log && Array.isArray(L.log.items)) return L; } catch (e) { /* no ledger yet */ }
  return null;
}
function saveLedger(ls, L) { try { ls.setItem(KEYS.ledger, JSON.stringify(L)); } catch (e) { /* storage full */ } }
function loadRemote(ls) {
  try { const r = JSON.parse(ls.getItem(KEYS.remote) || 'null'); if (r && typeof r === 'object') return r; } catch (e) { /* none */ }
  return {};
}
function saveRemote(ls, r) { try { ls.setItem(KEYS.remote, JSON.stringify(r)); } catch (e) { /* storage full: refilled by the next full pull */ } }

function fit(rec) {   // more parts (rows) for a day when its entries no longer fit into one table row; never fewer
  const size = SECS.reduce((s, sec) => s + JSON.stringify(rec[sec] || {}).length, 0);
  let k = rec.k || 1;
  while (size / k > PART_CHARS && k < MAX_K) k *= 2;
  rec.k = k;
}
function trimLog(L) { if (L.log.items.length > LOG_KEEP) L.log.items.splice(0, L.log.items.length - LOG_KEEP); }

/* ================= rows ================= */
function part(rec, i, k) {
  const o = {};
  if (i === 0) { o.n = rec.n || 0; o.ok = rec.ok || 0; }
  SECS.forEach(sec => {
    let out = null;
    Object.keys(rec[sec] || {}).forEach(key => { if (k > 1 && hashNum(key) % k !== i) return; (out || (out = {}))[key] = rec[sec][key]; });
    if (out) o[sec] = out;
  });
  return o;
}
function snapshotRows(L, cfg) {
  const rows = {}, e = L.epoch;
  Object.keys(L.days).forEach(day => {
    const rec = L.days[day], k = rec.k || 1;
    for (let i = 0; i < k; i++) {
      const o = part(rec, i, k);
      if (i === 0 ? !(o.n || o.v || o.r || o.c || o.t) : !(o.v || o.r || o.c || o.t)) continue;
      const cols = { dev: L.dev, day };
      if (i === 0) { cols.n = o.n; cols.ok = o.ok; }
      rows['d|' + L.dev + '|' + day + '|' + i] = { j: JSON.stringify(Object.assign({ e }, o)), cols };
    }
  });
  const chunks = {};
  L.log.items.forEach(it => { const c = Math.floor(it.s / LOG_CHUNK); (chunks[c] || (chunks[c] = [])).push(it); });
  Object.keys(chunks).forEach(c => { rows['l|' + L.dev + '|' + String(c).padStart(6, '0')] = { j: JSON.stringify({ e, a: chunks[c] }), cols: { dev: L.dev, cnt: chunks[c].length } }; });
  if (L.epoch || L.logFrom) rows.reset = { j: JSON.stringify({ e: L.epoch, lf: L.logFrom || 0 }) };
  if (cfg) rows.cfg = { j: JSON.stringify(cfg) };
  return rows;
}

/* ================= aggregate: own ledger + the other devices' rows = what the trainer shows ================= */
function mergeV(map, key, e) {
  const s = map[key];
  if (!s) { map[key] = { bucket: e[3] | 0, correct: e[0] | 0, wrong: e[1] | 0, lastSeen: e[2] || 0 }; return; }
  s.correct += e[0] | 0; s.wrong += e[1] | 0;
  if ((e[2] || 0) > s.lastSeen) { s.lastSeen = e[2]; s.bucket = e[3] | 0; }   // the level reached by the newest answer wins
}
function mergeC(map, key, e) {
  const s = map[key] || (map[key] = { correct: 0, wrong: 0, lastSeen: 0 });
  s.correct += e[0] | 0; s.wrong += e[1] | 0; if ((e[2] || 0) > s.lastSeen) s.lastSeen = e[2];
}
function aggregate(L, remote) {
  const out = { allTime: { correct: 0, total: 0 }, itemStats: {}, catStats: {}, bandStats: {}, modeStats: {}, history: {}, historyOk: {}, protocol: [], devices: {} };
  out.devices[L.dev] = 1;
  const eMin = L.epoch || '';
  function addRec(day, rec) {
    out.allTime.total += rec.n || 0; out.allTime.correct += rec.ok || 0;
    if (rec.n) { out.history[day] = (out.history[day] || 0) + rec.n; out.historyOk[day] = (out.historyOk[day] || 0) + (rec.ok || 0); }
    Object.keys(rec.v || {}).forEach(k => mergeV(out.itemStats, k, rec.v[k]));
    Object.keys(rec.r || {}).forEach(k => mergeC(out.catStats, k, rec.r[k]));
    Object.keys(rec.c || {}).forEach(k => mergeC(out.bandStats, k, rec.c[k]));
    Object.keys(rec.t || {}).forEach(k => mergeC(out.modeStats, k, rec.t[k]));
  }
  Object.keys(L.days).forEach(day => addRec(day, L.days[day]));
  const logs = L.log.items.slice();
  Object.keys(remote).forEach(rk => {
    const p = rk.split('|');
    if (p[1] === L.dev) return;
    let o;
    try { o = JSON.parse(remote[rk]); } catch (e) { return; }
    if (!o || (o.e || '') < eMin) return;
    out.devices[p[1]] = 1;
    if (p[0] === 'd') addRec(p[2], o);
    else if (p[0] === 'l' && Array.isArray(o.a)) o.a.forEach(it => logs.push(it));
  });
  const lf = L.logFrom || 0;
  out.protocol = logs.filter(it => it && it.ts >= lf).sort((a, b) => a.ts - b.ts).slice(-LOG_KEEP);
  out.deviceCount = Object.keys(out.devices).length;
  return out;
}

/* ================= row engine ================= */
function createEngine(o) {
  const ls = o.storage;
  const pk = PK;
  const doFetch = o.fetch || ((u, init) => root.fetch(u, init));
  const now = o.now || (() => new Date().toISOString());
  const isForeign = rk => !!(o.foreign && o.foreign(rk));
  const meta = loadMeta();
  const status = { state: 'idle', last: meta.lastSync || '', pending: 0, error: '' };
  let timer = null, retryT = null, firstT = null, running = null, again = false, started = false, lastRun = 0, failures = 0, reloaded = false;

  function loadMeta() {
    let m = null;
    try { m = JSON.parse(ls.getItem(KEYS.meta) || 'null'); } catch (e) { /* start clean */ }
    if (!m || typeof m !== 'object') m = {};
    m.rows = m.rows || {}; m.lastPull = m.lastPull || ''; m.lastFull = m.lastFull || '';
    return m;
  }
  function saveMeta() { try { ls.setItem(KEYS.meta, JSON.stringify(meta)); } catch (e) { /* rebuilt by a full pull */ } }
  function setStatus(state, error) {
    status.state = state; status.error = error || ''; status.last = meta.lastSync || '';
    if (o.onStatus) { try { o.onStatus(Object.assign({}, status)); } catch (e) { /* UI problems must not stop the sync */ } }
  }
  function store() { const s = o.store && o.store(); return s && s.table && s.sas ? { base: String(s.table).replace(/\/$/, ''), sas: String(s.sas).replace(/^\?/, '') } : null; }

  async function http(method, url, body, extra, keepalive) {
    const init = { method, headers: Object.assign({ 'Accept': 'application/json;odata=nometadata', 'x-ms-version': '2020-12-06' }, extra || {}) };
    if (body !== undefined) { init.body = body; init.headers['Content-Type'] = 'application/json'; }
    if (keepalive) init.keepalive = true;   // lets the last push finish while the page is being hidden
    return doFetch(url, init);
  }

  function detect(snap) {
    const t = now();
    Object.keys(snap).forEach(rk => {
      if (isForeign(rk)) return;
      const h = hash(snap[rk].j);
      const m = meta.rows[rk] || (meta.rows[rk] = { bh: '', bu: '', lh: '', lu: '' });
      if (m.lh !== h) { m.lh = h; m.lu = t; }
    });
    Object.keys(meta.rows).forEach(rk => {
      if (has(snap, rk) || isForeign(rk)) return;
      const m = meta.rows[rk];
      if (m.lh !== '') { m.lh = ''; m.lu = t; }
    });
  }
  function pendingCount() { return Object.keys(meta.rows).filter(rk => !isForeign(rk) && meta.rows[rk].lh !== meta.rows[rk].bh).length; }

  async function pull(full) {
    const s = store();
    const f = ["PartitionKey eq '" + pk + "'"];
    if (!full && meta.lastPull) f.push("Timestamp ge datetime'" + meta.lastPull + "'");
    const head = s.base + '()?' + s.sas + '&$filter=' + enc(f.join(' and ')) + '&$top=1000';
    let url = head, maxTs = 0;
    const rows = [];
    for (let guard = 0; guard < 500; guard++) {
      const r = await http('GET', url);
      if (!r.ok) throw httpErr(r, await r.text().catch(() => ''));
      const j = await r.json();
      (j.value || []).forEach(e => { rows.push(e); if (e.Timestamp) maxTs = Math.max(maxTs, Date.parse(normTs(e.Timestamp)) || 0); });
      const npk = r.headers.get('x-ms-continuation-NextPartitionKey'), nrk = r.headers.get('x-ms-continuation-NextRowKey');
      if (!npk && !nrk) break;
      url = head + '&NextPartitionKey=' + enc(npk || '') + '&NextRowKey=' + enc(nrk || '');
    }
    return { rows, maxTs };
  }

  function reconcile(rawRows, full, maxTs) {   // synchronous, so the data cannot change under it
    const remote = rawRows.filter(e => e && typeof e.RowKey === 'string' && e.u).map(e => ({ rk: e.RowKey, u: String(e.u), deleted: e.deleted === true || e.deleted === 'true', j: typeof e.j === 'string' ? e.j : '' }));
    const snap0 = o.snapshot();
    detect(snap0);
    const apply = [], accepted = [], merged = [], purge = [], seen = {};
    remote.forEach(R => {
      seen[R.rk] = true;
      if (R.deleted && Date.now() - Date.parse(R.u) > TOMB_MS) purge.push(R.rk);
      const m = meta.rows[R.rk] || (meta.rows[R.rk] = { bh: '', bu: '', lh: '', lu: '' });
      if (R.u <= m.bu) return;
      if (isForeign(R.rk)) { apply.push(R); m.bu = R.u; return; }
      const dirty = m.lh !== m.bh;
      if (dirty && !m.bu) {           // first contact: nobody knows which side is newer
        const mj = o.combine && !R.deleted && snap0[R.rk] ? o.combine(R.rk, snap0[R.rk].j, R.j) : null;
        if (mj != null) { apply.push({ rk: R.rk, deleted: false, j: mj }); merged.push(R.rk); m.bu = R.u; m.bh = hash(R.j); m.lu = now(); return; }
      } else if (dirty && m.lu > R.u) { m.bu = R.u; return; }   // ours is newer: keep it, the push overwrites the table
      if (R.deleted && m.lh === '') { m.bu = R.u; m.bh = ''; return; }
      apply.push(R); accepted.push(R.rk); m.bu = R.u;
    });
    if (full) {                       // rows the table does not have any more (wiped / purged): upload ours again
      Object.keys(meta.rows).forEach(rk => {
        const m = meta.rows[rk];
        if (seen[rk] || isForeign(rk) || !m.bu) return;
        if (m.bh !== '') { m.bu = ''; m.bh = ''; } else if (m.lh === '') delete meta.rows[rk];
      });
    }
    if (apply.length) o.apply(apply.map(R => ({ rk: R.rk, deleted: R.deleted, j: R.j })));
    const snap1 = o.snapshot();
    accepted.forEach(rk => { const m = meta.rows[rk], h = has(snap1, rk) ? hash(snap1[rk].j) : ''; m.bh = m.lh = h; });
    merged.forEach(rk => { const m = meta.rows[rk]; m.lh = has(snap1, rk) ? hash(snap1[rk].j) : ''; });
    purge.forEach(rk => { const m = meta.rows[rk]; if (m && m.lh === '' && m.bh === '') delete meta.rows[rk]; });
    if (maxTs) { const t = new Date(maxTs - OVERLAP_MS).toISOString(); if (t > meta.lastPull) meta.lastPull = t; }
    if (full) meta.lastFull = now();
    saveMeta();
    return { applied: apply.length, purge };
  }

  async function pool(jobs, fn) {
    const errs = [];
    let i = 0;
    async function worker() { while (i < jobs.length) { const job = jobs[i++]; try { await fn(job); } catch (e) { errs.push(e); } } }
    await Promise.all(Array.from({ length: Math.min(POOL, jobs.length) }, worker));
    return errs;
  }
  async function push(keepalive) {
    const s = store();
    const snap = o.snapshot();
    detect(snap);
    const jobs = [], tooBig = [];
    Object.keys(meta.rows).forEach(rk => {
      const m = meta.rows[rk];
      if (isForeign(rk)) return;
      if (m.lh === m.bh) { if (!m.lh && !m.bu) delete meta.rows[rk]; return; }
      let u = m.lu || now();
      if (m.bu && u <= m.bu) u = new Date(Date.parse(m.bu) + 1).toISOString();
      let body;
      if (m.lh) {
        const sr = snap[rk];
        if (sr.j.length > MAX_J) { tooBig.push(rk); return; }
        body = Object.assign({}, sr.cols || {}, { PartitionKey: pk, RowKey: rk, u, deleted: false, j: sr.j });
      } else body = { PartitionKey: pk, RowKey: rk, u, deleted: true, j: '' };
      jobs.push({ rk, u, h: m.lh, body: JSON.stringify(body) });
    });
    let done = 0;
    const errs = await pool(jobs, async job => {
      const url = s.base + "(PartitionKey='" + enc(pk) + "',RowKey='" + enc(job.rk) + "')?" + s.sas;
      const r = await http('PUT', url, job.body, null, keepalive);
      if (!r.ok) throw httpErr(r, await r.text().catch(() => ''));
      const m = meta.rows[job.rk];
      m.bu = job.u; m.bh = job.h; done++;
    });
    saveMeta();
    if (errs.length) throw errs.find(e => e.status === 401 || e.status === 403) || errs[0];
    if (tooBig.length) throw new Error('Запись слишком большая для таблицы: ' + tooBig[0]);
    return done;
  }
  async function purgeRows(rks) {
    const s = store();
    await pool(rks, async rk => {
      await http('DELETE', s.base + "(PartitionKey='" + enc(pk) + "',RowKey='" + enc(rk) + "')?" + s.sas, undefined, { 'If-Match': '*' });
    });
  }

  async function doRun(opts) {
    if (!store()) { setStatus('off', 'нет доступа к таблице'); return; }
    if (root.navigator && root.navigator.onLine === false) { setStatus('offline'); return; }
    setStatus('syncing');
    try {
      let purge = [];
      if (!opts.pushOnly) {
        const full = opts.full || !meta.lastPull || Date.now() - (Date.parse(meta.lastFull) || 0) > FULL_EVERY_MS;
        const { rows, maxTs } = await pull(full);
        purge = reconcile(rows, full, maxTs).purge;
      }
      await push(!!opts.pushOnly);
      if (purge.length) await purgeRows(purge).catch(() => {});
      if (!opts.pushOnly) meta.lastSync = now();
      detect(o.snapshot()); saveMeta();
      status.pending = pendingCount();
      failures = 0; reloaded = false;
      setStatus('idle');
    } catch (e) {
      if ((e.status === 401 || e.status === 403) && o.reloadStore && !reloaded) {
        reloaded = true;
        try { await o.reloadStore(); return doRun(opts); } catch (e2) { /* fall through to the error */ }
      }
      failures++;
      try { detect(o.snapshot()); saveMeta(); } catch (e2) { /* keep the previous count */ }
      status.pending = pendingCount();
      setStatus('error', e.status === 403 || e.status === 401 ? 'доступ закрыт (токен обновлён?)' : String(e && e.message || e));
      clearTimeout(retryT);
      if (started && e.status !== 403) retryT = setTimeout(() => run({}), Math.min(600, 30 * Math.pow(2, failures - 1)) * 1000);
    }
  }
  function run(opts) {
    opts = opts || {};
    clearTimeout(timer); timer = null;
    if (running) { again = true; return running; }
    running = doRun(opts).then(() => { lastRun = Date.now(); }).finally(() => {
      running = null;
      if (again) { again = false; timer = setTimeout(() => run({}), 2000); }
    });
    return running;
  }

  const api = {
    status: () => Object.assign({}, status),
    syncNow: full => run({ full: !!full }),
    flush: () => { if (!running) return run({ pushOnly: true }); },
    changed() { if (!timer && started) timer = setTimeout(() => run({}), o.delay == null ? 15000 : o.delay); },
    pendingNow() { detect(o.snapshot()); return pendingCount(); },
    refetchForeign() { Object.keys(meta.rows).forEach(rk => { if (isForeign(rk)) meta.rows[rk].bu = ''; }); saveMeta(); },
    start() {
      if (started) return;
      started = true;
      firstT = setTimeout(() => run({}), o.firstDelay == null ? 1500 : o.firstDelay);
      if (root.document && root.document.addEventListener) {
        root.document.addEventListener('visibilitychange', () => {
          if (root.document.hidden) api.flush();
          else if (Date.now() - lastRun > 60000) run({});
        });
        root.setInterval(() => { if (!root.document.hidden) run({}); }, 5 * 60 * 1000);
        if (root.addEventListener) root.addEventListener('online', () => run({}));
      }
    },
    stop() { started = false; clearTimeout(timer); clearTimeout(retryT); clearTimeout(firstT); timer = retryT = firstT = null; }
  };
  return api;
}

/* ================= controller: ties the ledger, the other devices' rows, the trainer's state and the engine together =================
   o: storage, getCfg(), applyCfg(c), onView(), onStatus(s), loadStore() -> Promise(store|null),
      optional: store() (default window.ARTEFACT_STORE), fetch, now, delay, firstDelay (tests) */
function create(o) {
  const ls = o.storage;
  const now = o.now || (() => new Date().toISOString());
  let L = loadLedger(ls);
  if (!L) { L = newLedger(); saveLedger(ls, L); }
  const devId = L.dev;
  let cfgOn = L.cfgSync !== false;
  let remote = loadRemote(ls);
  let eng = null, agg = null, lastCfgHash = '';
  const led = () => loadLedger(ls) || newLedger(devId);

  function rebuild(quiet) {   // the statistics the trainer shows are always aggregate(own ledger, other devices' rows)
    agg = aggregate(led(), remote);
    if (!quiet && o.onView) o.onView();
  }
  function status() {
    const s = eng ? eng.status() : { state: 'off', last: '', pending: 0, error: '' };
    return Object.assign({}, s, { connected: !!eng, cfgSync: cfgOn, devices: agg ? agg.deviceCount : 1, device: devId });
  }
  function emit() { if (o.onStatus) { try { o.onStatus(status()); } catch (e) { /* UI only */ } } }

  function applyRemote(list) {
    let Lx = led(), stats = false, cfgJ = null;
    const rs = list.find(x => x.rk === 'reset');
    if (rs && !rs.deleted) {
      try {
        const r = JSON.parse(rs.j);
        if ((r.e || '') > Lx.epoch) {   // someone erased all progress: drop our own contribution and the old rows
          Lx.epoch = r.e; Lx.days = {}; Lx.log.items = [];
          Object.keys(remote).forEach(rk => { try { if ((JSON.parse(remote[rk]).e || '') < Lx.epoch) delete remote[rk]; } catch (e) { delete remote[rk]; } });
          stats = true;
        }
        if ((r.lf || 0) > (Lx.logFrom || 0)) { Lx.logFrom = r.lf; Lx.log.items = Lx.log.items.filter(it => it.ts >= Lx.logFrom); stats = true; }
        saveLedger(ls, Lx);
      } catch (e) { /* ignore a malformed row */ }
    }
    list.forEach(x => {
      const p = x.rk.split('|');
      if ((p[0] === 'd' || p[0] === 'l') && p[1] !== devId) {
        if (x.deleted) delete remote[x.rk]; else remote[x.rk] = x.j;
        stats = true;
      } else if (x.rk === 'cfg' && cfgOn && !x.deleted) cfgJ = x.j;
    });
    saveRemote(ls, remote);
    if (stats) rebuild();
    if (cfgJ) { try { o.applyCfg(JSON.parse(cfgJ)); } catch (e) { /* ignore a malformed row */ } }
  }
  function combine(rk, lj, rj) {
    if (rk === 'reset') {
      try {
        const a = JSON.parse(lj), b = JSON.parse(rj);
        return JSON.stringify({ e: (a.e || '') > (b.e || '') ? a.e || '' : b.e || '', lf: Math.max(a.lf || 0, b.lf || 0) });
      } catch (e) { return null; }
    }
    return rk.charAt(0) === 'd' || rk.charAt(0) === 'l' ? lj : null;   // our own rows: ours are the truth
  }

  const api = {
    dev: devId,
    status,
    aggregate: () => agg,
    rebuild,
    record(ev) {   // ev: {day, ts, key (expression id), cat, band, mode, ok, bucket, entry}
      const Lx = led();
      const rec = Lx.days[ev.day] || (Lx.days[ev.day] = newDay());
      rec.n++; rec.ok = (rec.ok || 0) + (ev.ok ? 1 : 0);
      const v = rec.v[ev.key] || (rec.v[ev.key] = [0, 0, 0, 0]);
      v[ev.ok ? 0 : 1]++; v[2] = ev.ts; v[3] = ev.bucket | 0;
      [['r', ev.cat], ['c', ev.band], ['t', ev.mode]].forEach(p => {
        if (!p[1]) return;
        const e = rec[p[0]][p[1]] || (rec[p[0]][p[1]] = [0, 0, 0]);
        e[ev.ok ? 0 : 1]++; e[2] = ev.ts;
      });
      fit(rec);
      const it = Object.assign({}, ev.entry, { s: Lx.log.next++ });
      if (typeof it.userAnswer === 'string' && it.userAnswer.length > ANSWER_MAX) it.userAnswer = it.userAnswer.slice(0, ANSWER_MAX);
      Lx.log.items.push(it); trimLog(Lx);
      saveLedger(ls, Lx);
      rebuild(true);
      if (eng) eng.changed();
    },
    touch() {   // call after the settings may have changed
      if (!eng) return;
      const h = hash(JSON.stringify(o.getCfg()));
      if (h !== lastCfgHash) { lastCfgHash = h; eng.changed(); }
    },
    resetAll() {   // erases the progress on every device: a newer epoch makes the others drop their rows
      const Lx = led();
      let e = now();
      if (e <= Lx.epoch) e = new Date(Date.parse(Lx.epoch) + 1).toISOString();
      Lx.epoch = e; Lx.days = {}; Lx.log.items = [];
      saveLedger(ls, Lx);
      remote = {}; saveRemote(ls, remote);
      rebuild();
      if (eng) eng.syncNow();
    },
    clearLog() {
      const Lx = led();
      Lx.log.items = []; Lx.logFrom = Math.max(Date.now(), (Lx.logFrom || 0) + 1);
      saveLedger(ls, Lx);
      rebuild();
      if (eng) eng.changed();
    },
    setCfgSync(on) {
      on = !!on;
      if (on === cfgOn) return;
      if (on && eng) eng.refetchForeign();   // before the flag flips: the table's settings are fetched again (the table wins, as for a new device)
      cfgOn = on;
      const Lx = led(); Lx.cfgSync = on; saveLedger(ls, Lx);
      if (on && eng) eng.syncNow(true);
      emit();
    },
    syncNow(full) { return eng ? eng.syncNow(full) : Promise.resolve(); },
    flush() { return eng ? eng.flush() : undefined; },
    stop() { if (eng) eng.stop(); },
    async start() {
      let s = null;
      try { s = await o.loadStore(); } catch (e) { /* stay local */ }
      if (!s || !s.table || !s.sas) { emit(); return; }
      eng = createEngine({
        storage: ls, fetch: o.fetch, now: o.now, delay: o.delay, firstDelay: o.firstDelay,
        store: o.store || (() => root.ARTEFACT_STORE),
        reloadStore: async () => { await o.loadStore(); },
        foreign: rk => {
          if (rk === 'cfg') return !cfgOn;
          const p = rk.split('|');
          return (p[0] === 'd' || p[0] === 'l') && p[1] !== devId;
        },
        snapshot: () => snapshotRows(led(), o.getCfg()),
        apply: applyRemote,
        combine,
        onStatus: () => emit()
      });
      lastCfgHash = hash(JSON.stringify(o.getCfg()));
      eng.start();
      emit();
    }
  };
  rebuild(true);
  return api;
}

root.ESync = { create, _t: { aggregate, snapshotRows, newLedger, part, hash, hashNum, createEngine, loadLedger, loadRemote, KEYS, PK, LOG_KEEP, LOG_CHUNK } };
if (typeof module !== 'undefined' && module.exports) module.exports = root.ESync;
})(typeof window !== 'undefined' ? window : globalThis);
