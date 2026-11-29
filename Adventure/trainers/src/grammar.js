'use strict';
(function () {
  const h = A.h;
  const root = document.getElementById('app');
  const PRIORITY = { gap: 0, shaky: 1, tentative: 2, solid: 3 };
  const TYPE_LABEL = { 'fix': 'Fix the sentence', 'gap-dropdown': 'Gap-fill: choose', 'gap-type': 'Gap-fill: type', 'transform': 'Transform' };

  let deck, S, P, HIST, store, view, session, filters;

  function validDeck(d) {
    return d && typeof d.schema === 'string' && d.schema.indexOf('adventure-grammar-deck') === 0 && Array.isArray(d.items);
  }

  function loadDeck(d) {
    deck = d;
    store = A.store('adv-grammar:' + (d.player || 'x') + ':' + (d.lang || 'es'));
    const saved = store.get() || {};
    // Typo tolerance is OFF by default: a wrong ending is exactly the error being practised.
    S = Object.assign({ expl: 'es', strict: false, typo: false, tts: false, size: 10, type: 'all', own: false }, saved.settings || {});
    P = saved.progress || {};
    HIST = saved.history || [];
    filters = { status: 'all', level: 'all' };
    view = 'lessons';
    endSession();
    render();
  }

  function save() { store.set({ settings: S, progress: P, history: HIST.slice(-500) }); }

  function pickDeck() {
    A.pickFile(function (err, d) {
      if (err || !validDeck(d)) { alert('Not a valid grammar deck (expected schema adventure-grammar-deck/1).'); return; }
      loadDeck(d);
    });
  }

  function select(opts, val, onchange) {
    return h('select', { onchange: function (e) { onchange(e.target.value); } },
      opts.map(function (o) { return h('option', { value: o[0], selected: String(o[0]) === String(val) }, o[1]); }));
  }

  function filterItems() {
    return deck.items.filter(function (it) {
      return (filters.status === 'all' || it.status === filters.status) && (filters.level === 'all' || it.level === filters.level);
    });
  }

  function levels() {
    const set = {};
    deck.items.forEach(function (i) { set[i.level] = true; });
    return Object.keys(set).sort();
  }

  function filterRow(rerender) {
    return h('div', { class: 'grid' },
      h('div', {}, h('label', {}, 'Status'), h('br'), select([['all', 'All'], ['gap', 'gap'], ['shaky', 'shaky'], ['tentative', 'tentative'], ['solid', 'solid']], filters.status, function (v) { filters.status = v; rerender(); })),
      h('div', {}, h('label', {}, 'Level of the element'), h('br'), select([['all', 'All']].concat(levels().map(function (l) { return [l, l]; })), filters.level, function (v) { filters.level = v; rerender(); })));
  }

  function recentEls(s) {
    return h('span', { class: 'recent' }, (s || '').split('').map(function (c) {
      return h('span', { style: 'color:var(--' + (c === '✓' ? 'ok' : c === '✗' ? 'bad' : 'near') + ')' }, c);
    }));
  }

  function txt(o) { return typeof o === 'string' ? o : (o && (o[S.expl] || o.en || o.es)) || ''; }

  function render() {
    A.clear(root);
    root.appendChild(h('div', { class: 'top' },
      h('div', {}, h('h1', {}, 'Grammar trainer'),
        h('div', { class: 'sub' }, [deck.player, deck.lang, deck.variety, deck.items.length + ' grammar elements', 'deck built ' + (deck.built || '?')].filter(Boolean).join(' · '))),
      h('div', { class: 'row' }, h('button', { onclick: pickDeck }, 'Load deck…'))));
    if (deck.sample) root.appendChild(h('div', { class: 'banner' }, h('b', {}, 'Sample deck. '), deck.note || 'Design-review sample.'));
    root.appendChild(A.tabs([
      { id: 'lessons', label: 'Lessons' }, { id: 'practice', label: 'Practice' }, { id: 'settings', label: 'Settings & data' }
    ], view, function (id) { view = id; render(); }));
    const main = h('div');
    root.appendChild(main);
    if (view === 'lessons') lessonsView(main);
    else if (view === 'practice') { session ? sessionView(main) : startPanel(main); }
    else settingsView(main);
    root.appendChild(h('div', { class: 'footer' }, 'Adventure grammar trainer · progress is stored only in this browser (localStorage). Export your results and drop the JSON into your player folder.'));
  }

  // ---------- lessons ----------
  function lessonsView(main) {
    main.appendChild(h('div', { class: 'card' }, filterRow(render),
      h('p', { class: 'small muted' }, 'Explanations in: ', select([['es', 'Español'], ['en', 'English']], S.expl, function (v) { S.expl = v; save(); render(); }),
        ' · Elements are ordered by how much you need them (gap → shaky → tentative → solid). “Recent” = your last results in the game, oldest → newest (✓ correct, ✗ wrong, ~ avoided).')));
    filterItems().slice().sort(function (a, b) { return PRIORITY[a.status] - PRIORITY[b.status] || a.level.localeCompare(b.level); }).forEach(function (it) {
      const c = it.card || {};
      main.appendChild(h('div', { class: 'card' },
        h('div', { class: 'row', style: 'justify-content:space-between' },
          h('div', {}, h('b', {}, it.id), ' · ', it.element),
          h('div', {}, A.chip(it.level), A.chip(it.status, it.status), A.chip('est. ' + it.est_level))),
        h('div', { class: 'small muted' }, 'Recent: ', recentEls(it.recent), ' · in game ', (it.counts ? it.counts.ok + ' ok / ' + it.counts.err + ' wrong / ' + it.counts.avoided + ' avoided' : '')),
        h('p', {}, txt(c.rule)),
        h('div', {}, (c.examples || []).map(function (e) { return h('div', { class: 'ex' }, h('b', {}, e.es), h('span', { class: 'muted' }, '  —  ' + e.en), h('br')); })),
        c.l1 ? h('p', { class: 'small muted' }, 'Russian interference (' + c.l1.code + '): ' + txt(c.l1.note)) : null,
        (it.own_errors && it.own_errors.length) ? h('details', {}, h('summary', {}, 'Your mistakes (' + it.own_errors.length + ')'),
          h('table', {}, h('tbody', {}, it.own_errors.map(function (e) {
            return h('tr', {}, h('td', {}, '✗ ' + e.wrote), h('td', {}, '✓ ' + e.fix.join(' / ')), h('td', { class: 'muted' }, e.game + ' · T' + e.turn));
          })))) : null,
        h('div', { class: 'row', style: 'margin-top:8px' },
          h('button', { class: 'primary', onclick: function () { startSession([it], { type: 'all', own: false }); } }, 'Practice this (' + (it.exercises || []).length + ')'),
          h('button', { onclick: function () { startSession([it], { type: 'all', own: true }); } }, 'Fix my mistakes'))));
    });
  }

  // ---------- practice ----------
  function startPanel(main) {
    const items = filterItems();
    const n = items.reduce(function (s, it) { return s + (it.exercises || []).filter(typeOk).length; }, 0);
    main.appendChild(h('div', { class: 'card' },
      h('h2', {}, 'Start a session'),
      filterRow(render),
      h('div', { class: 'grid', style: 'margin-top:10px' },
        h('div', {}, h('label', {}, 'Exercise type'), h('br'),
          select([['all', 'All types']].concat(Object.keys(TYPE_LABEL).map(function (k) { return [k, TYPE_LABEL[k]]; })), S.type, function (v) { S.type = v; save(); render(); })),
        h('div', {}, h('label', {}, 'Session size'), h('br'), select([[5, '5'], [10, '10'], [20, '20'], [0, 'all']], S.size, function (v) { S.size = Number(v); save(); }))),
      h('p', {}, h('label', { class: 'row' }, h('input', { type: 'checkbox', checked: S.own, onchange: function (e) { S.own = e.target.checked; save(); render(); } }), 'Only my own mistakes from the games (“Fix the sentence” with your real wrong sentences)')),
      h('p', {}, n + ' exercises available'),
      h('button', { class: 'primary', onclick: function () { startSession(filterItems(), { type: S.type, own: S.own }); } }, 'Start')));
    main.appendChild(h('div', { class: 'card small muted' }, h('b', {}, 'Evidence channel: '),
      'results here are exported separately and count with half weight in your profile; only correct production in a later game moves an element up a status.'));
  }

  function typeOk(ex) { return (S.type === 'all' || ex.type === S.type) && (!S.own || ex.origin === 'own_error'); }

  function endSession() { if (session && session.kh) document.removeEventListener('keydown', session.kh); session = null; }

  function startSession(items, opts) {
    S.type = opts.type; S.own = opts.own; save();
    const queues = items.slice().sort(function (a, b) { return PRIORITY[a.status] - PRIORITY[b.status]; }).map(function (it) {
      return A.shuffle((it.exercises || []).filter(typeOk).map(function (ex) { return { item: it, ex: ex }; }));
    }).filter(function (q) { return q.length; });
    const tasks = [];
    while (queues.some(function (q) { return q.length; })) {
      queues.forEach(function (q) { if (q.length) tasks.push(q.shift()); });
    }
    const list = S.size ? tasks.slice(0, S.size) : tasks;
    if (!list.length) { alert('No exercises match these filters.'); return; }
    session = { tasks: list, i: 0, results: [], started: new Date().toISOString(), kh: null };
    view = 'practice';
    render();
  }

  function setKeys(fn) {
    if (session.kh) document.removeEventListener('keydown', session.kh);
    session.kh = function (e) { if (view === 'practice') fn(e); };
    document.addEventListener('keydown', session.kh);
  }
  function inField(e) { return /^(INPUT|SELECT|TEXTAREA)$/.test((e.target && e.target.tagName) || ''); }

  function record(t, status, answer, t0) {
    const p = P[t.item.id] || (P[t.item.id] = { seq: '', ok: 0, bad: 0 });
    const good = status !== 'bad';
    p.seq = (p.seq + (good ? '✓' : '✗')).slice(-20);
    if (good) p.ok++; else p.bad++;
    const row = { item: t.item.id, mode: t.ex.type, origin: t.ex.origin || 'authored', correct: good, near: status === 'near', answer: answer, ms: Date.now() - t0 };
    session.results.push(row);
    HIST.push(Object.assign({ t: new Date().toISOString() }, row));
    save();
  }

  function sessionView(main) {
    if (session.i >= session.tasks.length) { summaryView(main); return; }
    const t = session.tasks[session.i];
    main.appendChild(h('div', { class: 'row', style: 'justify-content:space-between' },
      h('div', { class: 'small muted' }, 'Exercise ' + (session.i + 1) + ' / ' + session.tasks.length),
      h('button', { class: 'link', onclick: function () { endSession(); render(); } }, 'Quit session')));
    main.appendChild(A.progressBar(session.i, session.tasks.length));
    exerciseView(main, t);
  }

  function nextTask() { session.i++; render(); }

  function exerciseView(main, t) {
    const ex = t.ex, it = t.item, t0 = Date.now();
    const sentenceType = ex.type === 'fix' || ex.type === 'transform';
    const gap = ex.type === 'gap-dropdown' || ex.type === 'gap-type';
    let ctl, done = false;
    if (ex.type === 'gap-dropdown') ctl = h('select', {}, h('option', { value: '' }, '…'), A.shuffle(ex.options.slice()).map(function (o) { return h('option', { value: o }, o); }));
    else if (ex.type === 'gap-type') ctl = h('input', { type: 'text', size: Math.max(7, ex.accepted[0].length + 2), autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' });
    else ctl = h('textarea', { rows: '2', spellcheck: 'false', autocapitalize: 'off', value: ex.type === 'fix' ? ex.prompt : '' });
    const fb = h('div');
    const checkBtn = h('button', { class: 'primary', onclick: check }, 'Check');

    function check() {
      if (done) return;
      const v = ctl.value;
      if (!String(v).trim()) return;
      done = true; ctl.disabled = true; checkBtn.style.display = 'none';
      let status, extra = null;
      const accepted = ex.accepted || [ex.answer];
      if (ex.type === 'gap-dropdown') status = v === ex.answer ? 'ok' : 'bad';
      else {
        const unchanged = ex.type === 'fix' && A.norm(v, false) === A.norm(ex.prompt, false);
        const r = unchanged ? { status: 'bad' } : A.check(v, accepted, { strict: S.strict, typo: S.typo && ex.type === 'gap-type' });
        status = r.status === 'empty' ? 'bad' : r.status;
        if (unchanged) extra = 'You did not change the sentence.';
        else if (r.accentOnly) extra = 'Accent marks missing (strict accents is on).';
        else if (status === 'ok' && !S.strict && A.norm(v, true) !== A.norm(r.matched, true)) extra = 'With accents: ' + r.matched;
        else if (status === 'near') extra = 'Check the spelling: ' + r.matched;
      }
      record(t, status, v, t0);
      const shown = gap ? ex.text.replace('___', accepted[0]) : accepted[0];
      fb.appendChild(h('div', { class: 'fb ' + status },
        h('b', {}, status === 'ok' ? '✓ Correct' : status === 'near' ? '≈ Almost' : '✗ Not quite'),
        status === 'bad' ? h('div', {}, (gap ? 'Answer: ' + accepted.join(' / ') : 'Possible answers: ' + accepted.join('  |  '))) : null,
        extra ? h('div', { class: 'small' }, extra) : null,
        h('div', { style: 'margin-top:6px' }, shown, ' ', h('button', { class: 'link', 'aria-label': 'Listen', onclick: function () { A.speak(shown, A.ttsLang(deck.variety)); } }, '🔊')),
        ex.note ? h('div', { style: 'margin-top:6px' }, txt(ex.note)) : null,
        h('details', {}, h('summary', {}, 'Show the rule (' + it.id + ')'), h('div', { class: 'small' }, txt((it.card || {}).rule)))));
      fb.appendChild(h('div', { style: 'margin-top:10px' }, h('button', { class: 'primary', onclick: nextTask }, 'Next (Enter)')));
      if (S.tts) A.speak(shown, A.ttsLang(deck.variety));
    }

    ctl.addEventListener('keydown', function (e) { if (e.key === 'Enter' && ex.type !== 'fix' && ex.type !== 'transform') { e.preventDefault(); check(); } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); check(); } });
    setKeys(function (e) { if (done && !inField(e) && e.key === 'Enter') { e.preventDefault(); nextTask(); } });

    let body;
    if (ex.type === 'fix') body = [h('div', { class: 'small muted' }, 'Edit the sentence so that it is correct' + (ex.origin === 'own_error' ? ' (this is one of your own mistakes)' : '') + ':'), ctl];
    else if (ex.type === 'transform') body = [h('div', { class: 'sentence' }, ex.prompt), ctl];
    else body = [h('div', { class: 'small muted' }, ex.type === 'gap-type' ? 'Type the missing word.' : 'Choose the form that fits.'), h('div', { class: 'sentence' }, A.cloze(ex.text, ctl))];
    main.appendChild(h('div', { class: 'card' },
      h('div', { class: 'small' }, A.chip(it.id), A.chip(it.level), A.chip(it.status, it.status), A.chip(TYPE_LABEL[ex.type] || ex.type)),
      h('div', { class: 'small muted' }, it.element), body,
      h('div', { style: 'margin-top:8px' }, checkBtn, sentenceType ? h('span', { class: 'small muted' }, '  (Ctrl+Enter)') : null), fb));
    ctl.focus();
  }

  function summaryView(main) {
    const r = session.results;
    const good = r.filter(function (x) { return x.correct; }).length;
    const byId = {};
    r.forEach(function (x) { const o = byId[x.item] || (byId[x.item] = { ok: 0, bad: 0 }); if (x.correct) o.ok++; else o.bad++; });
    const sessionInfo = { started: session.started, ended: new Date().toISOString(), size: r.length };
    const missedItems = deck.items.filter(function (i) { return byId[i.id] && byId[i.id].bad; });
    main.appendChild(h('div', { class: 'card' },
      h('h2', {}, 'Session complete'),
      h('p', { class: 'big' }, good + ' / ' + r.length + ' correct'),
      h('table', {}, h('thead', {}, h('tr', {}, ['Element', '✓', '✗', 'Trainer history'].map(function (c) { return h('th', {}, c); }))),
        h('tbody', {}, Object.keys(byId).map(function (id) {
          const it = deck.items.filter(function (i) { return i.id === id; })[0];
          return h('tr', {}, h('td', {}, id + ' · ' + (it ? it.element : '')), h('td', {}, String(byId[id].ok)), h('td', {}, String(byId[id].bad)), h('td', {}, recentEls((P[id] || {}).seq)));
        }))),
      h('div', { class: 'row', style: 'margin-top:12px' },
        h('button', { class: 'primary', onclick: function () { A.download('grammar-results-' + A.today() + '.json', A.exportObj(deck, 'grammar', sessionInfo, r)); } }, 'Export results (JSON)'),
        h('button', { onclick: function (e) { const b = e.target; A.copy(JSON.stringify(A.exportObj(deck, 'grammar', sessionInfo, r), null, 2), function (ok) { b.textContent = ok ? 'Copied ✓' : 'Copy failed'; }); } }, 'Copy JSON'),
        missedItems.length ? h('button', { onclick: function () { const keep = missedItems; endSession(); startSession(keep, { type: 'all', own: false }); } }, 'Practice the elements I missed') : null,
        h('button', { onclick: function () { endSession(); render(); } }, 'Back'))));
  }

  function settingsView(main) {
    main.appendChild(h('div', { class: 'card' },
      h('h2', {}, 'Settings'),
      h('div', { class: 'grid' },
        h('div', {}, h('label', {}, 'Explanation language'), h('br'), select([['es', 'Español'], ['en', 'English']], S.expl, function (v) { S.expl = v; save(); }))),
      h('p', {}, h('label', { class: 'row' }, h('input', { type: 'checkbox', checked: S.strict, onchange: function (e) { S.strict = e.target.checked; save(); } }), 'Strict accents (missing accents, ñ and ¿¡ count as mistakes in typed answers)')),
      h('p', {}, h('label', { class: 'row' }, h('input', { type: 'checkbox', checked: S.typo, onchange: function (e) { S.typo = e.target.checked; save(); } }), 'Typo tolerance for single-word answers (off by default: a wrong ending is usually the very mistake being practised)')),
      h('p', {}, h('label', { class: 'row' }, h('input', { type: 'checkbox', checked: S.tts, onchange: function (e) { S.tts = e.target.checked; save(); } }), 'Read answers aloud (browser speech, voice: ' + A.ttsLang(deck.variety) + ')'))));
    main.appendChild(h('div', { class: 'card' },
      h('h2', {}, 'Data'),
      h('div', { class: 'row' },
        h('button', { onclick: pickDeck }, 'Load deck file…'),
        h('button', { onclick: function () { loadDeck(EMBEDDED_DECK); } }, 'Reload embedded sample deck'),
        h('button', { onclick: function () { A.download('grammar-results-all-' + A.today() + '.json', A.exportObj(deck, 'grammar', { mode: 'history', size: HIST.length }, HIST)); } }, 'Export all stored results'),
        h('button', { class: 'bad', onclick: function () { if (confirm('Delete all progress for this deck in this browser?')) { store.del(); loadDeck(deck); } } }, 'Reset progress')),
      h('p', { class: 'small muted' }, 'You can also drag a deck .json file onto this page. Decks are produced from your player folder after a game; this one is a hand-built sample.')));
  }

  A.dropFiles(function (err, d) {
    if (err || !validDeck(d)) { alert('Not a valid grammar deck.'); return; }
    loadDeck(d);
  });
  loadDeck(EMBEDDED_DECK);
})();
