/* Tests of the trainer's table sync (the <script id="esync"> block of expresiones-trainer.html) against an in-memory fake of the Azure Table REST API.
   Run:  node tests/sync.test.js        (no dependencies; exit code 1 when anything fails) */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const html = fs.readFileSync(path.join(__dirname, '..', 'expresiones-trainer.html'), 'utf8');
const code = /<script id="esync">([\s\S]*?)<\/script>/.exec(html)[1];
const sandbox = { console, setTimeout, clearTimeout, setInterval, clearInterval, Math, Date, JSON };
vm.createContext(sandbox);
vm.runInContext(code, sandbox);
const ESync = sandbox.ESync;
const T = ESync._t;
const PKEY = 'trainer.expresiones';

let clockMs = Date.now();
const clock = { now: () => new Date(clockMs).toISOString(), tick: s => { clockMs += s * 1000; } };
const eq = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);   // the code runs in a vm context: compare plain copies
const pause = () => new Promise(r => setTimeout(r, 5));   // real time must advance: log entries and "protocol cleared at" use Date.now()

/* ---- fake Azure Table ---- */
function fakeTable(sas) {
  const rows = new Map();
  let ts = Date.now();
  const log = { puts: 0, gets: 0, deletes: 0, maxJ: 0, down: false };
  const res = (status, body, headers) => ({
    ok: status >= 200 && status < 300, status, headers: { get: k => (headers || {})[k] || null },
    json: async () => body, text: async () => JSON.stringify(body || '')
  });
  const fetch = async (url, init) => {
    if (log.down) throw new TypeError('Failed to fetch');
    const u = new URL(url);
    if (u.searchParams.get('sig') !== sas.value) return res(403, { error: 'bad sas' });
    if (init.method === 'GET') {
      log.gets++;
      const f = u.searchParams.get('$filter') || '';
      const pk = /PartitionKey eq '([^']*)'/.exec(f)[1];
      const from = /Timestamp ge datetime'([^']*)'/.exec(f);
      const list = [...rows.values()].filter(e => e.PartitionKey === pk && (!from || Date.parse(e.Timestamp) >= Date.parse(from[1])));
      list.sort((a, b) => (a.RowKey < b.RowKey ? -1 : 1));
      return res(200, { value: list.map(e => Object.assign({}, e)) }, {});
    }
    const m = /\(PartitionKey='([^']*)',RowKey='([^']*)'\)/.exec(decodeURIComponent(u.pathname));
    const key = m[1] + '|' + m[2];
    if (init.method === 'PUT') {
      log.puts++;
      const e = JSON.parse(init.body);
      assert.strictEqual(e.PartitionKey, m[1]); assert.strictEqual(e.RowKey, m[2]);
      log.maxJ = Math.max(log.maxJ, (e.j || '').length);
      ts += 1000;
      rows.set(key, Object.assign({}, e, { Timestamp: new Date(ts).toISOString().replace('Z', '0000Z') }));
      return res(204, null);
    }
    if (init.method === 'DELETE') { log.deletes++; rows.delete(key); return res(204, null); }
    return res(400, {});
  };
  return { fetch, rows, log };
}

function device(name, table, sas, opts) {
  const mem = {};
  const storage = { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: k => { delete mem[k]; } };
  const d = { name, mem, storage, tok: sas.value, cfg: { cats: ['v', 'a'], maxRank: 8000, mode: 'mix' }, cfgApplied: 0, views: 0, statuses: [], storeLoads: 0 };
  const store = () => ({ table: 'https://x.table.core.windows.net/readerdata', sas: 'sig=' + d.tok });
  d.make = () => {
    d.sync = ESync.create({
      storage, getCfg: () => d.cfg, applyCfg: c => { d.cfg = c; d.cfgApplied++; }, onView: () => { d.views++; }, onStatus: s => d.statuses.push(s),
      loadStore: async () => { d.storeLoads++; d.tok = sas.value; return opts && opts.noStore ? null : store(); },
      store, fetch: table.fetch, now: clock.now, firstDelay: 1e9, delay: 1e9
    });
  };
  d.make();
  d.agg = () => d.sync.aggregate();
  d.answer = o => {   // what resolve() in the trainer does: tell the ledger about one answer
    o = Object.assign({ ok: true, key: 'tener-prisa', cat: 'v', band: 'b3', mode: 'type', day: '2026-12-06', bucket: 1, q: 'Perdona, … y no puedo quedarme.', a: 'tengo prisa' }, o);
    const ts = o.ts || Date.now();
    d.sync.record({ day: o.day, ts, key: o.key, cat: o.cat, band: o.band, mode: o.mode, ok: o.ok, bucket: o.bucket,
      entry: { ts, mode: o.mode, k: o.key, q: o.q, a: o.a, userAnswer: o.user || o.a, ok: o.ok ? 1 : 0, cat: o.cat, h: 0 } });
  };
  d.go = async full => { clock.tick(10); await d.sync.syncNow(full); clock.tick(10); };
  return d;
}
async function started(d) { await d.sync.start(); return d; }

const tests = [];
const test = (name, fn) => tests.push({ name, fn });
const setup = () => { const sas = { value: 'ok' }, table = fakeTable(sas); return { sas, table }; };
const keys = table => [...table.rows.values()].map(e => e.RowKey).sort();

function seedA(A) {
  A.answer({ key: 'tener-prisa', ok: true, ts: 1000, bucket: 3, day: '2026-12-01' });
  A.answer({ key: 'tener-prisa', ok: false, ts: 1050, bucket: 0, day: '2026-12-01' });
  A.answer({ key: 'de-repente', ok: true, ts: 900, bucket: 1, day: '2026-12-02', cat: 'a', band: 'b2', mode: 'choice' });
}

test('first sync uploads day, protocol and settings rows (and no meta / reset row)', async () => {
  const { sas, table } = setup();
  const A = await started(device('A', table, sas));
  seedA(A);
  await A.go();
  const dev = A.sync.dev;
  eq(keys(table), ['cfg', 'd|' + dev + '|2026-12-01|0', 'd|' + dev + '|2026-12-02|0', 'l|' + dev + '|000000']);
  const e = table.rows.get(PKEY + '|d|' + dev + '|2026-12-01|0');
  assert.strictEqual(e.deleted, false); assert.strictEqual(e.n, 2); assert.strictEqual(e.ok, 1); assert.strictEqual(e.day, '2026-12-01');
  const j = JSON.parse(e.j);
  eq(j.v['tener-prisa'], [1, 1, 1050, 0]); eq(j.r.v, [1, 1, 1050]); eq(j.c.b3, [1, 1, 1050]); eq(j.t.type, [1, 1, 1050]);
  eq(JSON.parse(table.rows.get(PKEY + '|cfg').j), A.cfg);
  assert.ok(![...table.rows.values()].some(r => r.RowKey === 'meta'), 'no meta row: the flashcard hub must not see a book');
  assert.strictEqual(A.sync.status().state, 'idle'); assert.strictEqual(A.sync.status().pending, 0);
  const puts = table.log.puts; await A.go();
  assert.strictEqual(table.log.puts, puts, 'an unchanged second run uploads nothing');
  A.sync.stop();
});

test('two devices converge: counters add, the newest level wins, protocols merge', async () => {
  const { sas, table } = setup();
  const A = await started(device('A', table, sas));
  const B = await started(device('B', table, sas));
  seedA(A);
  await A.go();
  B.answer({ key: 'tener-prisa', ok: true, ts: 5000, bucket: 1, day: '2026-12-02' });   // newer than A's lastSeen 1050: B's level (1) wins
  B.answer({ key: 'dar-igual', ok: false, ts: 5100, bucket: 0, day: '2026-12-02' });
  await B.go(); await A.go(); await B.go();
  for (const d of [A, B]) {
    const a = d.agg();
    eq(a.allTime, { correct: 3, total: 5 }, d.name);
    eq(a.itemStats['tener-prisa'], { bucket: 1, correct: 2, wrong: 1, lastSeen: 5000 }, d.name);
    eq(a.itemStats['de-repente'], { bucket: 1, correct: 1, wrong: 0, lastSeen: 900 }, d.name);
    eq(a.itemStats['dar-igual'], { bucket: 0, correct: 0, wrong: 1, lastSeen: 5100 }, d.name);
    eq(a.catStats.v, { correct: 2, wrong: 2, lastSeen: 5100 }, d.name);
    eq(a.bandStats.b2, { correct: 1, wrong: 0, lastSeen: 900 }, d.name);
    eq(a.modeStats.choice, { correct: 1, wrong: 0, lastSeen: 900 }, d.name);
    eq(a.history, { '2026-12-01': 2, '2026-12-02': 3 }, d.name);
    eq(a.protocol.map(e => e.ts), [900, 1000, 1050, 5000, 5100], d.name);
    assert.strictEqual(a.deviceCount, 2, d.name);
  }
  assert.ok(A.views > 0 && B.views > 0, 'the view is refreshed after a pull');
  A.sync.stop(); B.sync.stop();
});

test('a busy day is split into parts that fit a table row and add up on another device', async () => {
  const { sas, table } = setup();
  const A = await started(device('A', table, sas));
  const B = await started(device('B', table, sas));
  for (let i = 0; i < 1200; i++) A.answer({ key: 'expresion-n\u00FAmero-' + i, cat: 'cat' + (i % 7), band: 'b' + (1 + i % 4), mode: ['type', 'choice'][i % 2], ok: i % 3 !== 0, ts: 1000 + i, q: 'Una frase bastante larga para el caso n\u00FAmero ' + i });
  await A.go(); await B.go();
  const L = T.loadLedger(A.storage);
  assert.ok(L.days['2026-12-06'].k > 1, 'k=' + L.days['2026-12-06'].k);
  assert.ok(table.log.maxJ <= 30000, 'largest j = ' + table.log.maxJ);
  const a = B.agg();
  assert.strictEqual(a.allTime.total, 1200);
  assert.strictEqual(Object.keys(a.itemStats).length, 1200);
  assert.strictEqual(a.protocol.length, 500, 'the protocol keeps the newest 500');
  eq(a.itemStats, A.agg().itemStats); eq(a.catStats, A.agg().catStats); eq(a.allTime, A.agg().allTime);
  A.sync.stop(); B.sync.stop();
});

test('"reset" on one device erases the progress on the others; clearing the protocol keeps statistics', async () => {
  const { sas, table } = setup();
  const A = await started(device('A', table, sas));
  const B = await started(device('B', table, sas));
  seedA(A);
  B.answer({ ts: 5000, key: 'dar-igual' });
  await A.go(); await B.go(); await A.go();
  assert.strictEqual(A.agg().allTime.total, 4);
  await pause();
  A.sync.clearLog();
  await A.go(); await B.go();
  assert.strictEqual(B.agg().protocol.length, 0); assert.strictEqual(B.agg().allTime.total, 4);
  clock.tick(30);
  A.sync.resetAll();
  assert.strictEqual(A.agg().allTime.total, 0);
  await A.go(); await B.go();
  const b = B.agg();
  assert.strictEqual(b.allTime.total, 0); eq(b.itemStats, {}); eq(b.protocol, []); eq(b.history, {});
  B.answer({ ts: 9000, key: 'nuevo' });
  await B.go(); await A.go();
  eq(Object.keys(A.agg().itemStats), ['nuevo']);
  A.sync.stop(); B.sync.stop();
});

test('settings: a new device takes the table, newer changes win, the switch isolates a device', async () => {
  const { sas, table } = setup();
  const A = await started(device('A', table, sas));
  A.cfg = { cats: ['c'], maxRank: 3000, mode: 'type' }; A.sync.touch();
  await A.go();
  const B = await started(device('B', table, sas));
  B.cfg = { cats: ['s'], maxRank: 1500, mode: 'choice' };
  await B.go();
  eq(B.cfg, { cats: ['c'], maxRank: 3000, mode: 'type' }, 'first contact: the table wins');
  B.cfg = { cats: ['c'], maxRank: 5000, mode: 'type' }; await B.go(); await A.go();
  assert.strictEqual(A.cfg.maxRank, 5000, 'a later change travels');
  A.sync.setCfgSync(false); await pause();
  A.cfg = { cats: ['v'], maxRank: 8000, mode: 'mix' };
  B.cfg = { cats: ['m'], maxRank: 1500, mode: 'choice' };
  await A.go(); await B.go(); await A.go();
  assert.strictEqual(A.cfg.maxRank, 8000, 'switched off: nothing applied');
  assert.strictEqual(JSON.parse(table.rows.get(PKEY + '|cfg').j).maxRank, 1500, 'switched off: nothing uploaded, nothing deleted');
  A.sync.setCfgSync(true); await pause(); await A.go(true);
  assert.strictEqual(A.cfg.maxRank, 1500, 'switched on again: the shared settings come back');
  A.sync.stop(); B.sync.stop();
});

test('an expired token is reloaded once; a network error keeps the local data and the next run recovers', async () => {
  const { sas, table } = setup();
  const A = await started(device('A', table, sas));
  A.answer({ ts: 1 });
  sas.value = 'renewed';
  const loads = A.storeLoads;
  await A.go();
  assert.strictEqual(A.sync.status().state, 'idle', JSON.stringify(A.sync.status()));
  assert.strictEqual(A.storeLoads, loads + 1);
  table.log.down = true;
  A.answer({ ts: 2 }); await A.go();
  assert.strictEqual(A.sync.status().state, 'error');
  assert.strictEqual(A.agg().allTime.total, 2, 'local data is intact');
  table.log.down = false; await A.go();
  assert.strictEqual(A.sync.status().state, 'idle'); assert.strictEqual(A.sync.status().pending, 0);
  A.sync.stop();
});

test('without a table configuration the trainer stays local and fully functional', async () => {
  const { sas, table } = setup();
  const A = device('A', table, sas, { noStore: true });
  await A.sync.start();
  A.answer({}); A.sync.touch();
  assert.strictEqual(A.sync.status().connected, false);
  assert.strictEqual(A.agg().allTime.total, 1);
  A.sync.resetAll();
  assert.strictEqual(A.agg().allTime.total, 0);
  assert.strictEqual(table.log.puts + table.log.gets, 0);
});

(async () => {
  let failed = 0;
  for (const t of tests) {
    try { await t.fn(); console.log('PASS  ' + t.name); } catch (e) { failed++; console.log('FAIL  ' + t.name + '\n      ' + (e && e.stack || e).toString().split('\n').slice(0, 6).join('\n      ')); }
  }
  console.log(failed ? '\n' + failed + ' of ' + tests.length + ' tests failed' : '\nall ' + tests.length + ' tests passed');
  process.exit(failed ? 1 : 0);
})();
