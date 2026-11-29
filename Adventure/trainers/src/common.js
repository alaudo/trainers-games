'use strict';
window.A = (function () {
  const A = {};

  A.add = function (el, c) {
    if (c === null || c === undefined || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { A.add(el, x); }); return; }
    el.appendChild(c.nodeType ? c : document.createTextNode(String(c)));
  };

  // Tiny DOM builder. Never uses innerHTML, so deck content cannot inject markup.
  A.h = function (tag, attrs) {
    const el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        const v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === 'class') el.className = v;
        else if (k === 'text') el.textContent = v;
        else if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (k === 'value') el.value = v;
        else if (k === 'checked' || k === 'disabled' || k === 'selected') el[k] = true;
        else el.setAttribute(k, v === true ? '' : v);
      });
    }
    for (let i = 2; i < arguments.length; i++) A.add(el, arguments[i]);
    return el;
  };

  A.clear = function (el) { while (el.firstChild) el.removeChild(el.firstChild); return el; };

  A.chip = function (text, cls) { return A.h('span', { class: 'chip ' + (cls || '') }, text); };

  A.shuffle = function (arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  };

  A.today = function () {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  A.addDays = function (iso, n) {
    const p = iso.split('-').map(Number);
    const d = new Date(p[0], p[1] - 1, p[2] + n);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };

  // Normalisation for answer checking. Lenient (default): accents, n-tilde, umlauts, inverted marks and punctuation are ignored.
  A.norm = function (s, strict) {
    s = String(s === null || s === undefined ? '' : s).normalize('NFC').toLowerCase();
    s = s.replace(/[¿¡?!.,;:"“”'’«»()…\[\]]/g, ' ');
    if (!strict) s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return s.replace(/\s+/g, ' ').trim();
  };

  A.lev = function (a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    let prev = [], cur = [];
    for (let j = 0; j <= b.length; j++) prev[j] = j;
    for (let i = 1; i <= a.length; i++) {
      cur = [i];
      for (let j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[b.length];
  };

  // status: ok | near (typo tolerated) | bad | empty ; accentOnly=true when only accents/n-tilde differ (strict mode)
  A.check = function (answer, accepted, o) {
    o = o || {};
    const strict = !!o.strict;
    const typo = o.typo !== false;
    const a = A.norm(answer, strict);
    if (!a) return { status: 'empty' };
    const acc = accepted.map(function (x) { return A.norm(x, strict); });
    const i = acc.indexOf(a);
    if (i >= 0) return { status: 'ok', matched: accepted[i] };
    const la = A.norm(answer, false);
    const lacc = accepted.map(function (x) { return A.norm(x, false); });
    if (strict && lacc.indexOf(la) >= 0) return { status: 'bad', accentOnly: true, matched: accepted[lacc.indexOf(la)] };
    if (typo) {
      let best = 1e9, bi = 0;
      lacc.forEach(function (x, k) { const d = A.lev(la, x); if (d < best) { best = d; bi = k; } });
      const len = lacc[bi].length;
      const allow = len <= 4 ? 0 : (len <= 9 ? 1 : 2);
      if (best <= allow) return { status: 'near', matched: accepted[bi] };
    }
    return { status: 'bad', matched: accepted[0] };
  };

  // Returns [textBefore, control, textAfter] for a sentence that contains ___
  A.cloze = function (text, ctl) {
    const i = text.indexOf('___');
    if (i < 0) return [text, ' ', ctl];
    return [text.slice(0, i), ctl, text.slice(i + 3)];
  };

  A.store = function (key) {
    return {
      get: function () { try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; } },
      set: function (v) { try { localStorage.setItem(key, JSON.stringify(v)); return true; } catch (e) { return false; } },
      del: function () { try { localStorage.removeItem(key); } catch (e) { /* ignore */ } }
    };
  };

  A.download = function (name, obj) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = A.h('a', { href: url, download: name });
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 500);
  };

  A.copy = function (text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
    } else {
      const t = A.h('textarea', { value: text });
      document.body.appendChild(t); t.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(t); done(ok);
    }
  };

  A.speak = function (text, lang) {
    if (!('speechSynthesis' in window)) return false;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    const want = lang.toLowerCase();
    const voices = speechSynthesis.getVoices().filter(function (v) { return v.lang && v.lang.replace('_', '-').toLowerCase().indexOf(want.slice(0, 2)) === 0; });
    const exact = voices.filter(function (v) { return v.lang.replace('_', '-').toLowerCase() === want; })[0];
    if (exact || voices[0]) u.voice = exact || voices[0];
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
    return true;
  };
  A.ttsLang = function (variety) { return variety === 'spain' ? 'es-ES' : 'es-MX'; };

  A.pickFile = function (cb) {
    const inp = A.h('input', { type: 'file', accept: '.json,application/json' });
    inp.addEventListener('change', function () {
      const f = inp.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = function () { let d; try { d = JSON.parse(r.result); } catch (e) { cb(e); return; } cb(null, d); };
      r.readAsText(f);
    });
    inp.click();
  };

  A.dropFiles = function (cb) {
    window.addEventListener('dragover', function (e) { e.preventDefault(); });
    window.addEventListener('drop', function (e) {
      e.preventDefault();
      const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = function () { let d; try { d = JSON.parse(r.result); } catch (err) { cb(err); return; } cb(null, d); };
      r.readAsText(f);
    });
  };

  A.tabs = function (items, current, onSelect) {
    return A.h('div', { class: 'tabs', role: 'tablist' }, items.map(function (t) {
      return A.h('button', { class: 'tab', role: 'tab', 'aria-selected': String(t.id === current), onclick: function () { onSelect(t.id); } }, t.label);
    }));
  };

  A.progressBar = function (done, total) {
    const pct = total ? Math.round(100 * done / total) : 0;
    return A.h('div', { class: 'progress', role: 'progressbar', 'aria-valuenow': String(pct), 'aria-valuemin': '0', 'aria-valuemax': '100' },
      A.h('div', { style: 'width:' + pct + '%' }));
  };

  A.exportObj = function (deck, kind, session, results) {
    return {
      schema: 'adventure-trainer-results/1',
      player: deck.player, lang: deck.lang, deck: kind, deck_built: deck.built, sample: !!deck.sample,
      exported: new Date().toISOString(), session: session, results: results
    };
  };

  A.escapeRe = function (s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); };

  return A;
})();
