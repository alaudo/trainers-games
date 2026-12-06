/* End-to-end sync test in headless Edge: three browser profiles (devices A, B and a page without table access) talk to a mock Azure Table through a mock
   artefact site that serves the trainer and the shared settings file the way the real site does. Answers go through the real UI code path.
   Run:  node tests/e2e.test.js     (needs Microsoft Edge; EDGE_PATH overrides the location; SHOT_DIR=<dir> saves screenshots) */
'use strict';
const fs = require('fs');
const path = require('path');
const { EDGE, FAILS, check, startTable, startSite, Browser } = require('./edge');

const SYNCED = "(()=>{const s=esync&&esync.status();return !!s&&s.connected&&s.state==='idle'&&!!s.last})()";
const IDLE = "esync.status().state==='idle' && esync.status().pending===0";
/* answer n questions the way a user does (typing or choosing): the first `wrong` of them wrongly */
const ANSWER = (n, wrong) => `(()=>{window.confirm=()=>true;for(let i=0;i<${n};i++){
  if(cur.mode==='type'){document.getElementById('drill-input').value=i<${wrong}?'xyz qwerty':cur.ex.a[0];submitTyped();}
  else answerChoice(i<${wrong}?(cur.correct+1)%cur.options.length:cur.correct);
  nextQuestion();}return aggr().allTime.total})()`;

(async () => {
  if (!EDGE) { console.log('Microsoft Edge not found (set EDGE_PATH)'); process.exit(2); }
  const table = await startTable();
  const site = await startSite(table.port, true);
  const local = await startSite(table.port, false);
  const base = 9800 + Math.floor(Math.random() * 300);
  const shots = process.env.SHOT_DIR;
  let A, B, C;
  const rowKeys = () => [...table.rows.values()].map(e => e.RowKey).sort();
  try {
    /* ---- device A ---- */
    A = await Browser.launch(base, 1000, 1100);
    await A.goto(site.url, 2500);
    check('A: the trainer loads without errors', A.errors.length === 0 && (await A.js('typeof ExpDebug')) === 'object', A.errors);
    check('A: sync is connected and the toolbar button appears', await A.waitFor("esync.status().connected && document.getElementById('btn-sync').style.display===''", 10));
    check('A: first sync finishes', await A.waitFor(SYNCED, 15), await A.js('JSON.stringify(esync.status())'));
    check('A: 8 answers (3 wrong) through the real UI', (await A.js(ANSWER(8, 3))) === 8);
    await A.js("setOpt('maxRank',3000);document.getElementById('btn-sync').click();1");
    check('A: answers and settings are uploaded', await A.waitFor(IDLE, 15), await A.js('JSON.stringify(esync.status())'));
    const devA = await A.js('esync.dev');
    const day = rowKeys().find(k => k.startsWith('d|' + devA + '|'));
    check('table: cfg, day and protocol rows exist, no "meta" row', !!day && rowKeys().includes('cfg') && rowKeys().includes('l|' + devA + '|000000') && !rowKeys().includes('meta'), rowKeys());
    const dayRow = day && [...table.rows.values()].find(e => e.RowKey === day);
    const dj = dayRow && JSON.parse(dayRow.j);
    check('table: the day row holds the counters (n=8, ok=5) and per-expression / per-type statistics', !!dj && dayRow.PartitionKey === 'trainer.expresiones' && dayRow.n === 8 && dayRow.ok === 5 && Object.keys(dj.v).length > 0 && Object.keys(dj.r).length > 0 && Object.keys(dj.t).length > 0, dayRow);
    check('table: the settings row has the shared settings', JSON.parse([...table.rows.values()].find(e => e.RowKey === 'cfg').j).maxRank === 3000);
    const caches = await A.js("caches.keys().then(ks=>Promise.all(ks.map(k=>caches.open(k).then(c=>c.keys()))).then(a=>a.flat().map(r=>r.url)))");
    check('A: service worker active and it never cached the token file or table calls', Array.isArray(caches) && !caches.some(u => /style-large|readerdata/.test(u)) && (await A.js('!!navigator.serviceWorker.controller')), caches);

    /* ---- device B: a fresh profile pulls everything ---- */
    B = await Browser.launch(base + 1, 1000, 1100);
    await B.goto(site.url, 2500);
    check('B: fresh device pulls the progress of A', await B.waitFor('aggr().allTime.total===8', 15), await B.js('JSON.stringify([esync.status(), aggr().allTime])'));
    check('B: statistics and the protocol are merged', (await B.js('aggr().allTime.correct')) === 5 && (await B.js('aggr().protocol.length')) === 8);
    check('B: the settings of A arrived', (await B.js('cfg.maxRank')) === 3000);
    await B.js("showOverlay('stats');1");
    const info = await B.js("document.getElementById('sync-info').textContent");
    check('B: statistics overlay shows the merged total and the sync section', (await B.js("document.getElementById('overlay-stats').textContent.includes('8')")) && /Синхронизировано/.test(info), info);
    if (shots) { fs.mkdirSync(shots, { recursive: true }); await B.shot(path.join(shots, 'stats-B.png')); }
    await B.js('closeOverlays();1');

    /* ---- B answers, A receives ---- */
    check('B: 4 answers', (await B.js(ANSWER(4, 1))) === 12);
    await B.js("document.getElementById('btn-sync').click();1");
    check('B: uploaded', await B.waitFor(IDLE, 15));
    await A.js("document.getElementById('btn-sync').click();1");
    check('A: pulls the answers of B (counters add up)', await A.waitFor('aggr().allTime.total===12', 15), await A.js('JSON.stringify([esync.status(), aggr().allTime])'));
    check('A: two devices are reported and the protocol is merged', (await A.js('esync.status().devices')) === 2 && (await A.js('aggr().protocol.length')) === 12);

    /* ---- clearing the protocol on A empties it on B, statistics stay ---- */
    await A.js('esync.clearLog();1');
    check('A: protocol cleared locally, statistics kept', (await A.js('aggr().protocol.length')) === 0 && (await A.js('aggr().allTime.total')) === 12);
    await A.js("document.getElementById('btn-sync').click();1");
    await A.waitFor(IDLE, 15);
    await B.js("document.getElementById('btn-sync').click();1");
    check('B: the cleared protocol arrives, statistics stay', await B.waitFor('aggr().protocol.length===0 && aggr().allTime.total===12', 15), await B.js('JSON.stringify([esync.status(), aggr().allTime, aggr().protocol.length])'));

    /* ---- reset on A erases everything on B ---- */
    await A.js('resetAll();1');
    check('A: reset clears the local statistics', (await A.js('aggr().allTime.total')) === 0);
    check('A: reset reaches the table', await A.waitFor(IDLE, 15) && [...table.rows.values()].some(e => e.RowKey === 'reset' && JSON.parse(e.j).e));
    await B.js("document.getElementById('btn-sync').click();1");
    check('B: reset arrives, progress is zero', await B.waitFor('aggr().allTime.total===0 && Object.keys(aggr().itemStats).length===0', 15), await B.js('JSON.stringify([esync.status(), aggr().allTime])'));
    await B.goto(site.url, 3000);
    check('B: a reload keeps the empty progress (no old data comes back)', (await B.waitFor(SYNCED, 15)) && (await B.js('aggr().allTime.total')) === 0);
    check('B: answering after the reset works and reaches A', (await B.js(ANSWER(2, 0))) === 2 && (await B.js("document.getElementById('btn-sync').click();1")) === 1
      && await B.waitFor(IDLE, 15) && (await A.js("document.getElementById('btn-sync').click();1")) === 1 && await A.waitFor('aggr().allTime.total===2', 15), await A.js('JSON.stringify(aggr().allTime)'));

    /* ---- a page without the settings file stays local ---- */
    C = await Browser.launch(base + 2, 1000, 900);
    await C.goto(local.url, 2000);
    check('C: without the settings file the trainer works locally and hides the sync button', (await C.js('esync.status().connected')) === false && (await C.js("document.getElementById('btn-sync').style.display")) === 'none');
    check('C: answering works and is kept on the device', (await C.js(ANSWER(3, 0))) === 3 && (await C.js("Object.keys(JSON.parse(localStorage.getItem('expresiones-trainer-ledger')).days).length")) >= 1);
    await C.js("showOverlay('stats');1");
    check('C: the sync section says "local only"', /Только локально/.test(await C.js("document.getElementById('sync-info').textContent")));

    const errs = [].concat(A.errors, B.errors, C.errors);
    check('no uncaught JavaScript errors in any page', errs.length === 0, errs);
  } catch (e) {
    console.log('FAIL  test run aborted: ' + (e && e.stack || e));
    FAILS.push('run');
  } finally {
    for (const b of [A, B, C]) if (b) await b.close();
    table.srv.close(); site.srv.close(); local.srv.close();
  }
  console.log(FAILS.length ? '\n' + FAILS.length + ' check(s) failed' : '\nall checks passed');
  process.exit(FAILS.length ? 1 : 0);
})();
