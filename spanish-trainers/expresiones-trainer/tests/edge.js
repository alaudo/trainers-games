/* Shared helpers for the browser tests: headless Microsoft Edge over CDP (Node's built-in WebSocket), a mock Azure Table and a mock site.
   The mock site serves the trainer the way the artefact site does: https://<account>.z1.web.core.windows.net/<folder>/trainers/expresiones-trainer/ with the
   shared settings file (style-large.js) one level above the trainer's folder. */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');
const { spawn } = require('child_process');

const DIR = path.join(__dirname, '..');
const EDGE = [process.env.EDGE_PATH, 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', 'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe']
  .find(p => p && fs.existsSync(p));
const SAS = 'sig=mocktoken';
const FAILS = [];
const check = (name, ok, info) => { console.log((ok ? 'PASS  ' : 'FAIL  ') + name + (!ok && info !== undefined ? '   ' + JSON.stringify(info).slice(0, 600) : '')); if (!ok) FAILS.push(name); };
const sleep = ms => new Promise(r => setTimeout(r, ms));

function startTable() {
  const rows = new Map();
  const srv = http.createServer((req, res) => {
    const u = new URL(req.url, 'http://x');
    const cors = { 'Access-Control-Allow-Origin': req.headers.origin || '*', 'Access-Control-Allow-Methods': 'GET, PUT, DELETE, OPTIONS', 'Access-Control-Allow-Headers': '*', 'Access-Control-Expose-Headers': '*', 'Access-Control-Max-Age': '60' };
    const reply = (status, body) => { const data = body === undefined ? '' : JSON.stringify(body); res.writeHead(status, Object.assign({ 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) }, cors)); res.end(data); };
    if (req.method === 'OPTIONS') { res.writeHead(204, cors); return res.end(); }
    if ('sig=' + u.searchParams.get('sig') !== SAS) return reply(403, { error: 'bad sas' });
    const pt = /\(PartitionKey='([^']*)',RowKey='([^']*)'\)/.exec(decodeURIComponent(u.pathname));
    if (req.method === 'GET') {
      const f = u.searchParams.get('$filter') || '';
      const pk = /PartitionKey eq '([^']*)'/.exec(f), frm = /Timestamp ge datetime'([^']*)'/.exec(f);
      const list = [...rows.values()].filter(e => (!pk || e.PartitionKey === pk[1]) && (!frm || Date.parse(e.Timestamp.replace(/(\.\d{3})\d*Z$/, '$1Z')) >= Date.parse(frm[1])));
      return reply(200, { value: list });
    }
    let body = '';
    req.on('data', c => { body += c; });
    req.on('end', () => {
      if (!pt) return reply(400, {});
      const key = pt[1] + '|' + pt[2];
      if (req.method === 'PUT') { const e = JSON.parse(body); e.Timestamp = new Date().toISOString().replace('Z', '0000Z'); rows.set(key, e); return reply(204); }
      if (req.method === 'DELETE') { rows.delete(key); return reply(204); }
      reply(400, {});
    });
  });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r({ srv, rows, port: srv.address().port })));
}

function startSite(tablePort, withStore) {
  const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
  const srv = http.createServer((req, res) => {
    const p = new URL(req.url, 'http://x').pathname;
    const base = '/f/trainers/expresiones-trainer/';
    let body = null, type = '';
    if (p === base || p === base + 'index.html') { body = fs.readFileSync(path.join(DIR, 'expresiones-trainer.html')); type = types['.html']; }
    else if (p.startsWith(base) && /^[\w.-]+$/.test(p.slice(base.length)) && fs.existsSync(path.join(DIR, p.slice(base.length)))) { body = fs.readFileSync(path.join(DIR, p.slice(base.length))); type = types[path.extname(p)] || 'application/octet-stream'; }
    else if (p === '/f/style-large.js' && withStore) { body = Buffer.from('window.ARTEFACT_STORE=' + JSON.stringify({ table: 'http://127.0.0.1:' + tablePort + '/readerdata', sas: SAS, expires: '2099-01-01T00:00Z' }) + ';'); type = types['.js']; }
    if (!body) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-cache', 'Content-Length': body.length });
    res.end(body);
  });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r({ srv, url: 'http://127.0.0.1:' + srv.address().port + '/f/trainers/expresiones-trainer/' })));
}

class Browser {
  static async launch(port, width, height) {
    const b = new Browser();
    b.dir = fs.mkdtempSync(path.join(os.tmpdir(), 'esync_e2e_'));
    b.proc = spawn(EDGE, ['--headless=new', '--disable-gpu', '--no-first-run', '--remote-debugging-port=' + port, '--remote-allow-origins=*', '--user-data-dir=' + b.dir,
      '--window-size=' + width + ',' + height, 'about:blank'], { stdio: 'ignore' });
    let wsUrl = null;
    for (let i = 0; i < 80 && !wsUrl; i++) {
      try { const tabs = await (await fetch('http://127.0.0.1:' + port + '/json')).json(); const t = tabs.find(x => x.type === 'page'); if (t) wsUrl = t.webSocketDebuggerUrl; } catch (e) { await sleep(250); }
    }
    if (!wsUrl) throw new Error('Edge did not start');
    b.ws = new WebSocket(wsUrl);
    await new Promise((res, rej) => { b.ws.onopen = res; b.ws.onerror = rej; });
    b.id = 0; b.pending = new Map(); b.errors = [];
    b.ws.onmessage = ev => {
      const m = JSON.parse(ev.data);
      if (m.id && b.pending.has(m.id)) { const { res, rej } = b.pending.get(m.id); b.pending.delete(m.id); m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); }
      else if (m.method === 'Runtime.exceptionThrown') b.errors.push((m.params.exceptionDetails.exception && m.params.exceptionDetails.exception.description) || m.params.exceptionDetails.text);
    };
    await b.cmd('Page.enable'); await b.cmd('Runtime.enable');
    await b.cmd('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
    return b;
  }
  cmd(method, params) {
    const id = ++this.id;
    this.ws.send(JSON.stringify({ id, method, params: params || {} }));
    return new Promise((res, rej) => { this.pending.set(id, { res, rej }); setTimeout(() => { if (this.pending.delete(id)) rej(new Error('timeout ' + method)); }, 60000); });
  }
  async goto(url, wait) { await this.cmd('Page.navigate', { url }); await sleep(wait || 1500); }
  async js(expr) {
    const r = await this.cmd('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) return 'EXC: ' + JSON.stringify(r.exceptionDetails).slice(0, 600);
    return r.result.value;
  }
  async waitFor(expr, timeout) {
    for (let i = 0; i < (timeout || 15) * 4; i++) { const v = await this.js(expr); if (v && !(typeof v === 'string' && v.startsWith('EXC'))) return v; await sleep(250); }
    return false;
  }
  async shot(file) { const r = await this.cmd('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(file, Buffer.from(r.data, 'base64')); }
  async inject(source) { await this.cmd('Page.addScriptToEvaluateOnNewDocument', { source }); }
  async close() { try { this.ws.close(); } catch (e) { /* closed */ } this.proc.kill(); await sleep(300); try { fs.rmSync(this.dir, { recursive: true, force: true }); } catch (e) { /* Edge still releasing files */ } }
}

module.exports = { DIR, EDGE, SAS, FAILS, check, sleep, startTable, startSite, Browser };
