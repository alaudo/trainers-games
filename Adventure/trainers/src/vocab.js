'use strict';
(function () {
  const h = A.h;
  const root = document.getElementById('app');
  const INTERVALS = [0, 1, 3, 7, 14, 30];
  const LANG_NAME = { en: 'EN', ru: 'RU', de: 'DE' };

  let deck, S, P, HIST, store, view, session, filters;

  function validDeck(d) {
    return d && typeof d.schema === 'string' && d.schema.indexOf('adventure-vocab-deck') === 0 && Array.isArray(d.items);
  }

  function loadDeck(d) {
    deck = d;
    deck.glosses = deck.glosses || ['en'];
    store = A.store('adv-vocab:' + (d.player || 'x') + ':' + (d.lang || 'es'));
    const saved = store.get() || {};
    S = Object.assign({ gloss: 'en', strict: false, typo: true, tts: false, size: 12, mode: 'cards', due: false }, saved.settings || {});
    P = saved.progress || {};
    HIST = saved.history || [];
    filters = { game: 'all', status: 'all', gap: 'all' };
    view = 'practice';
    endSession();
    render();
  }

  function save() { store.set({ settings: S, progress: P, history: HIST.slice(-500) }); }

  function getp(it) { return P[it.id] || { box: 0, due: null, ok: 0, bad: 0, seen: 0 }; }
  function isDue(it) { const p = getp(it); return !p.due || p.due <= A.today(); }

  function stripArt(s) { return s.replace(/^(el|la|los|las|un|una)\s+/i, ''); }

  function filterItems() {
    return deck.items.filter(function (it) {
      return (filters.game === 'all' || (it.first_seen && it.first_seen.game === filters.game)) &&
        (filters.status === 'all' || it.status === filters.status) &&
        (filters.gap === 'all' || it.gap === filters.gap);
    });
  }

  function glossEls(it, all) {
    const langs = (all || S.gloss === 'all') ? deck.glosses : [S.gloss];
    if (langs.length === 1) return h('div', { class: 'gloss' }, it.gloss[langs[0]] || it.gloss.en || '');
    return h('div', { class: 'gloss' }, langs.map(function (l) {
      return h('div', {}, A.chip(LANG_NAME[l] || l), it.gloss[l] || '');
    }));
  }

  function glossShort(it) {
    return (S.gloss === 'all' ? deck.glosses : [S.gloss]).map(function (l) { return it.gloss[l]; }).filter(Boolean).join(' · ');
  }

  function blankIn(ctx, it) {
    const forms = [stripArt(it.lemma).replace(/\s*\(.*\)$/, '')].concat(it.cloze_forms || []);
    for (let i = 0; i < forms.length; i++) {
      const re = new RegExp('(^|[^\\p{L}])(' + A.escapeRe(forms[i]) + ')(?![\\p{L}])', 'iu');
      if (re.test(ctx)) return ctx.replace(re, '$1___');
    }
    return null;
  }

  function speakBtn(text) {
    return h('button', { class: 'link', title: 'Listen', 'aria-label': 'Listen', onclick: function () { A.speak(text, A.ttsLang(deck.variety)); } }, '🔊');
  }

  function gameName(key) { return (deck.games && deck.games[key]) || key; }

  // ---------- main render ----------
  function render() {
    A.clear(root);
    root.appendChild(h('div', { class: 'top' },
      h('div', {}, h('h1', {}, 'Vocabulary trainer'),
        h('div', { class: 'sub' }, [deck.player, deck.lang, deck.variety, deck.items.length + ' words', 'deck built ' + (deck.built || '?')].filter(Boolean).join(' · '))),
      h('div', { class: 'row' },
        h('button', { onclick: pickDeck }, 'Load deck…'))));
    if (deck.sample) root.appendChild(h('div', { class: 'banner' }, h('b', {}, 'Sample deck. '), deck.note || 'Design-review sample.'));
    root.appendChild(A.tabs([
      { id: 'practice', label: 'Practice' }, { id: 'list', label: 'Word list' }, { id: 'settings', label: 'Settings & data' }
    ], view, function (id) { view = id; render(); }));
    const main = h('div');
    root.appendChild(main);
    if (view === 'practice') { session ? sessionView(main) : startPanel(main); }
    else if (view === 'list') listView(main);
    else settingsView(main);
    root.appendChild(h('div', { class: 'footer' }, 'Adventure vocabulary trainer · progress is stored only in this browser (localStorage). Export your results and drop the JSON into your player folder.'));
  }

  function pickDeck() {
    A.pickFile(function (err, d) {
      if (err || !validDeck(d)) { alert('Not a valid vocabulary deck (expected schema adventure-vocab-deck/1).'); return; }
      loadDeck(d);
    });
  }

  function select(opts, val, onchange) {
    return h('select', { onchange: function (e) { onchange(e.target.value); } },
      opts.map(function (o) { return h('option', { value: o[0], selected: String(o[0]) === String(val) }, o[1]); }));
  }

  function filterRow(rerender) {
    const games = [['all', 'All games']].concat(Object.keys(deck.games || {}).map(function (k) { return [k, k + ' · ' + deck.games[k]]; }));
    return h('div', { class: 'grid' },
      h('div', {}, h('label', {}, 'Game'), h('br'), select(games, filters.game, function (v) { filters.game = v; rerender(); })),
      h('div', {}, h('label', {}, 'Status'), h('br'), select([['all', 'All'], ['open', 'open'], ['learning', 'learning'], ['known', 'known']], filters.status, function (v) { filters.status = v; rerender(); })),
      h('div', {}, h('label', {}, 'Gap type'), h('br'), select([['all', 'All'], ['productive', 'productive (I could not say it)'], ['receptive', 'receptive (I did not understand it)']], filters.gap, function (v) { filters.gap = v; rerender(); })));
  }

  // ---------- start panel ----------
  function startPanel(main) {
    const items = filterItems();
    const due = items.filter(isDue).length;
    const modes = [['cards', 'Flashcards'], ['dropdown', 'Gap-fill: choose'], ['typing', 'Gap-fill: type'], ['mixed', 'Mixed']];
    main.appendChild(h('div', { class: 'card' },
      h('h2', {}, 'Start a session'),
      h('div', { class: 'row' }, modes.map(function (m) {
        return h('label', { class: 'row' }, h('input', { type: 'radio', name: 'mode', checked: S.mode === m[0], onchange: function () { S.mode = m[0]; save(); } }), m[1]);
      })),
      h('p', { class: 'small muted' }, 'Flashcards: words you could not say are shown as a meaning → you produce the Spanish; words you did not understand are shown in Spanish → you give the meaning. Gap-fill uses sentences with the word blanked out.'),
      filterRow(render),
      h('div', { class: 'row', style: 'margin-top:10px' },
        h('label', { class: 'row' }, h('input', { type: 'checkbox', checked: S.due, onchange: function (e) { S.due = e.target.checked; save(); render(); } }), 'Due words only'),
        h('label', {}, 'Session size ', select([[6, '6'], [12, '12'], [20, '20'], [0, 'all']], S.size, function (v) { S.size = Number(v); save(); }))),
      h('p', {}, items.length + ' words match · ' + due + ' due today'),
      h('button', { class: 'primary', onclick: function () { startSession(); } }, 'Start')));
    main.appendChild(h('div', { class: 'card small muted' },
      h('b', {}, 'How progress works: '), 'each word sits in a Leitner box (1 = new/missed … 5). Correct → one box up and the next review is pushed out (1, 3, 7, 14, 30 days); wrong → back to box 1. ',
      'This is a separate evidence channel from the game: it never marks a word “known” in your profile by itself.'));
  }

  // ---------- session ----------
  function endSession() { if (session && session.kh) document.removeEventListener('keydown', session.kh); session = null; }

  function buildTasks(items, mode) {
    const tasks = [];
    items.forEach(function (it) {
      const dd = (it.exercises || []).filter(function (e) { return e.type === 'cloze-dropdown'; });
      const ty = (it.exercises || []).filter(function (e) { return e.type === 'cloze-type'; });
      const p = getp(it);
      const kinds = [];
      if (mode === 'cards') kinds.push('card');
      else if (mode === 'dropdown') { if (dd.length) kinds.push('dropdown'); }
      else if (mode === 'typing') { if (ty.length) kinds.push('typing'); }
      else {
        const pool = ['card'].concat(dd.length ? ['dropdown'] : [], ty.length ? ['typing'] : []);
        kinds.push(pool[p.seen % pool.length]);
      }
      kinds.forEach(function (k) {
        if (k === 'card') tasks.push({ item: it, kind: 'card' });
        else if (k === 'dropdown') tasks.push({ item: it, kind: 'dropdown', ex: dd[p.seen % dd.length] });
        else tasks.push({ item: it, kind: 'typing', ex: ty[p.seen % ty.length] });
      });
    });
    return tasks;
  }

  function startSession(only) {
    let items = only || filterItems();
    if (!only && S.due) items = items.filter(isDue);
    items = items.slice().sort(function (a, b) {
      const pa = getp(a), pb = getp(b);
      return (isDue(b) - isDue(a)) || (pa.box - pb.box) || ((b.times_missed || 0) - (a.times_missed || 0)) || a.lemma.localeCompare(b.lemma);
    });
    if (!only && S.size) items = items.slice(0, S.size);
    const tasks = A.shuffle(buildTasks(items, S.mode));
    if (!tasks.length) { alert('No matching words (or no exercises of this type). Change the filters or the mode.'); return; }
    session = { tasks: tasks, i: 0, results: [], started: new Date().toISOString(), mode: S.mode, kh: null };
    render();
  }

  function setKeys(fn) {
    if (session.kh) document.removeEventListener('keydown', session.kh);
    session.kh = function (e) { if (view === 'practice') fn(e); };
    document.addEventListener('keydown', session.kh);
  }
  function inField(e) { return /^(INPUT|SELECT|TEXTAREA)$/.test((e.target && e.target.tagName) || ''); }

  function record(it, kind, status, answer, t0) {
    const p = P[it.id] || (P[it.id] = { box: 0, due: null, ok: 0, bad: 0, seen: 0 });
    p.seen++; p.last = A.today();
    if (status === 'ok') { p.ok++; p.box = Math.min(5, p.box + 1); p.due = A.addDays(A.today(), INTERVALS[p.box]); }
    else if (status === 'near') { p.ok++; p.box = Math.max(1, p.box); p.due = A.addDays(A.today(), 1); }
    else { p.bad++; p.box = 1; p.due = A.today(); }
    const row = { item: it.id, lemma: it.lemma, mode: kind, correct: status !== 'bad', near: status === 'near', answer: answer, ms: Date.now() - t0 };
    session.results.push(row);
    HIST.push(Object.assign({ t: new Date().toISOString() }, row));
    save();
  }

  function sessionView(main) {
    if (session.i >= session.tasks.length) { summaryView(main); return; }
    const t = session.tasks[session.i];
    main.appendChild(h('div', { class: 'row', style: 'justify-content:space-between' },
      h('div', { class: 'small muted' }, 'Task ' + (session.i + 1) + ' / ' + session.tasks.length),
      h('button', { class: 'link', onclick: function () { endSession(); render(); } }, 'Quit session')));
    main.appendChild(A.progressBar(session.i, session.tasks.length));
    if (t.kind === 'card') cardTask(main, t);
    else clozeTask(main, t, t.kind === 'typing');
  }

  function nextTask() { session.i++; render(); }

  function metaChips(it) {
    const p = getp(it);
    return h('div', { class: 'small' },
      A.chip(it.gap, it.gap), A.chip(it.status, it.status), A.chip('box ' + p.box),
      it.gender ? A.chip(it.pos + ' · ' + it.gender) : A.chip(it.pos));
  }

  function detailsBlock(it) {
    const fs = it.first_seen || {};
    return h('div', { class: 'small muted' },
      (it.contexts || []).map(function (c) { return h('div', {}, '“' + c.es + '”', c.src ? ' (' + c.src + ')' : ''); }),
      fs.game ? h('div', {}, 'First missed: ' + fs.game + ' · ' + gameName(fs.game) + ' · turn ' + fs.turn + ' · ' + fs.how + (fs.you_wrote ? ' · you wrote: ' + fs.you_wrote : '')) : null,
      it.variety_note ? h('div', {}, 'Variety: ' + it.variety_note) : null,
      it.false_friend ? h('div', {}, 'False friend: ' + it.false_friend) : null,
      it.note ? h('div', {}, it.note) : null);
  }

  // ---------- flashcard ----------
  function cardTask(main, t) {
    const it = t.item, receptive = it.gap === 'receptive', t0 = Date.now();
    let revealed = false, typed = '';
    const ctx0 = (it.contexts && it.contexts[0]) ? it.contexts[0].es : null;
    const input = receptive ? null : h('input', { type: 'text', placeholder: 'Type it in Spanish (optional)', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', style: 'margin-top:8px;width:100%' });
    const back = h('div', { style: 'display:none' });
    const grades = h('div', { class: 'row', style: 'display:none;margin-top:10px' });
    const revealBtn = h('button', { class: 'primary', onclick: reveal }, 'Reveal (space)');
    const front = h('div', {});

    if (receptive) {
      front.appendChild(h('div', { class: 'small muted' }, 'What does this mean?'));
      front.appendChild(h('div', { class: 'big' }, it.lemma, ' ', speakBtn(it.lemma)));
      if (ctx0) front.appendChild(h('div', { class: 'muted', style: 'margin-top:6px' }, '“' + ctx0 + '”'));
    } else {
      front.appendChild(h('div', { class: 'small muted' }, 'How do you say this in Spanish?'));
      front.appendChild(glossEls(it));
      const blanked = ctx0 ? blankIn(ctx0, it) : null;
      if (blanked) front.appendChild(h('div', { class: 'muted', style: 'margin-top:6px' }, '“' + blanked + '”'));
      front.appendChild(input);
    }

    function grade(status) {
      record(it, 'card', status, receptive ? '' : typed, t0);
      nextTask();
    }

    function reveal() {
      if (revealed) return;
      revealed = true;
      typed = input ? input.value : '';
      revealBtn.style.display = 'none';
      if (input) input.disabled = true;
      let verdict = null;
      if (input && typed.trim()) {
        const r = A.check(typed, [it.lemma, stripArt(it.lemma).replace(/\s*\(.*\)$/, '')].concat(it.cloze_forms || []), { strict: S.strict, typo: S.typo });
        verdict = h('div', { class: 'fb ' + (r.status === 'ok' ? 'ok' : r.status === 'near' ? 'near' : 'bad') },
          r.status === 'ok' ? '✓ Your answer matches.' : r.status === 'near' ? '≈ Almost: check the spelling.' : (r.accentOnly ? '✗ Accent marks missing (strict accents is on).' : '✗ Not the same as the stored answer.'));
      }
      back.appendChild(h('div', { class: 'big' }, it.lemma, ' ', speakBtn(it.lemma)));
      back.appendChild(metaChips(it));
      if (verdict) back.appendChild(verdict);
      back.appendChild(h('div', { style: 'margin:8px 0' }, glossEls(it, true)));
      back.appendChild(detailsBlock(it));
      back.style.display = '';
      grades.style.display = '';
      grades.appendChild(h('button', { class: 'bad', onclick: function () { grade('bad'); } }, '✗ Didn’t know (1)'));
      grades.appendChild(h('button', { class: 'near', onclick: function () { grade('near'); } }, '≈ Almost (2)'));
      grades.appendChild(h('button', { class: 'ok', onclick: function () { grade('ok'); } }, '✓ Knew it (3)'));
      if (S.tts) A.speak(it.lemma, A.ttsLang(deck.variety));
    }

    if (input) input.addEventListener('keydown', function (e) { if (e.key === 'Enter') reveal(); });
    setKeys(function (e) {
      if (!revealed) { if (!inField(e) && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); reveal(); } }
      else if (!inField(e)) {
        if (e.key === '1') grade('bad'); else if (e.key === '2') grade('near'); else if (e.key === '3') grade('ok');
      }
    });
    main.appendChild(h('div', { class: 'card' }, metaChips(it), front, h('div', { style: 'margin-top:10px' }, revealBtn), back, grades));
    if (input) input.focus();
  }

  // ---------- gap-fill ----------
  function clozeTask(main, t, typing) {
    const it = t.item, ex = t.ex, t0 = Date.now();
    let done = false;
    const answers = typing ? (ex.accepted || [ex.answer]) : [ex.answer];
    let ctl;
    if (typing) ctl = h('input', { type: 'text', size: Math.max(7, answers[0].length + 2), autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' });
    else ctl = h('select', {}, h('option', { value: '' }, '…'), A.shuffle(ex.options.slice()).map(function (o) { return h('option', { value: o }, o); }));
    const fb = h('div');
    const checkBtn = h('button', { class: 'primary', onclick: check }, 'Check');

    function check() {
      if (done) return;
      const v = ctl.value;
      if (!String(v).trim()) return;
      done = true; ctl.disabled = true; checkBtn.style.display = 'none';
      let status, extra = null;
      if (typing) {
        const r = A.check(v, answers, { strict: S.strict, typo: S.typo });
        status = r.status === 'empty' ? 'bad' : r.status;
        if (r.accentOnly) extra = 'Accent marks missing (strict accents is on).';
        else if (status === 'ok' && !S.strict && A.norm(v, true) !== A.norm(r.matched, true)) extra = 'With accents: ' + r.matched;
        if (status === 'near') extra = 'Check the spelling: ' + r.matched;
      } else status = v === ex.answer ? 'ok' : 'bad';
      record(it, typing ? 'cloze-type' : 'cloze-dropdown', status, v, t0);
      const full = ex.text.replace('___', answers[0]);
      fb.appendChild(h('div', { class: 'fb ' + status },
        h('b', {}, status === 'ok' ? '✓ Correct' : status === 'near' ? '≈ Almost' : '✗ Not quite'),
        status === 'bad' ? h('div', {}, 'Answer: ' + (answers.length > 1 ? answers.join(' / ') : answers[0])) : null,
        extra ? h('div', { class: 'small' }, extra) : null,
        h('div', { style: 'margin-top:6px' }, full, ' ', speakBtn(full)),
        h('div', { class: 'small', style: 'margin-top:6px' }, h('b', {}, it.lemma), ' = ', glossShort(it))));
      fb.appendChild(h('div', { style: 'margin-top:10px' }, h('button', { class: 'primary', onclick: nextTask }, 'Next (Enter)')));
      if (S.tts) A.speak(full, A.ttsLang(deck.variety));
    }

    ctl.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); check(); } });
    setKeys(function (e) { if (done && !inField(e) && e.key === 'Enter') { e.preventDefault(); nextTask(); } });
    main.appendChild(h('div', { class: 'card' },
      metaChips(it),
      h('div', { class: 'small muted' }, typing ? 'Type the missing word or phrase.' : 'Choose the word or phrase that fits.'),
      h('div', { class: 'sentence' }, A.cloze(ex.text, ctl)),
      h('div', { class: 'small muted' }, 'Meaning: ' + glossShort(it) + (ex.hint ? ' · hint: ' + ex.hint : '')),
      h('div', { style: 'margin-top:8px' }, checkBtn), fb));
    ctl.focus();
  }

  // ---------- summary ----------
  function summaryView(main) {
    const r = session.results;
    const ok = r.filter(function (x) { return x.correct && !x.near; }).length;
    const near = r.filter(function (x) { return x.near; }).length;
    const bad = r.filter(function (x) { return !x.correct; });
    const sessionInfo = { mode: session.mode, started: session.started, ended: new Date().toISOString(), size: r.length };
    main.appendChild(h('div', { class: 'card' },
      h('h2', {}, 'Session complete'),
      h('p', { class: 'big' }, (ok + near) + ' / ' + r.length + ' correct'),
      h('p', { class: 'muted' }, ok + ' correct · ' + near + ' almost · ' + bad.length + ' missed'),
      bad.length ? h('div', {}, h('h3', {}, 'To review'), bad.map(function (x) {
        const it = deck.items.filter(function (i) { return i.id === x.item; })[0];
        return h('div', {}, h('b', {}, x.lemma), ' — ', it ? glossShort(it) : '');
      })) : h('p', {}, 'Nothing missed. 🎉'),
      h('div', { class: 'row', style: 'margin-top:12px' },
        h('button', { class: 'primary', onclick: function () { A.download('vocab-results-' + A.today() + '.json', A.exportObj(deck, 'vocab', sessionInfo, r)); } }, 'Export results (JSON)'),
        h('button', { onclick: function (e) { const b = e.target; A.copy(JSON.stringify(A.exportObj(deck, 'vocab', sessionInfo, r), null, 2), function (okc) { b.textContent = okc ? 'Copied ✓' : 'Copy failed'; }); } }, 'Copy JSON'),
        bad.length ? h('button', { onclick: function () {
          const ids = {}; bad.forEach(function (x) { ids[x.item] = true; });
          const keep = deck.items.filter(function (i) { return ids[i.id]; });
          endSession(); startSession(keep);
        } }, 'Practice the misses') : null,
        h('button', { onclick: function () { endSession(); render(); } }, 'Back'))));
  }

  // ---------- word list ----------
  function listView(main) {
    const items = filterItems();
    main.appendChild(h('div', { class: 'card' }, filterRow(render)));
    main.appendChild(h('div', { class: 'card', style: 'overflow-x:auto' },
      h('table', {},
        h('thead', {}, h('tr', {}, ['Word', 'Meaning', 'Gap', 'Status', 'Box', 'Due', '✓/✗'].map(function (c) { return h('th', {}, c); }))),
        h('tbody', {}, items.map(function (it) {
          const p = getp(it);
          return h('tr', {},
            h('td', {}, h('details', {}, h('summary', {}, h('b', {}, it.lemma)), detailsBlock(it)), speakBtn(it.lemma)),
            h('td', {}, glossShort(it)), h('td', {}, A.chip(it.gap, it.gap)), h('td', {}, A.chip(it.status, it.status)),
            h('td', {}, String(p.box)), h('td', {}, p.due ? (p.due <= A.today() ? 'due' : p.due) : 'new'), h('td', {}, p.ok + '/' + p.bad));
        })))));
  }

  // ---------- settings ----------
  function settingsView(main) {
    main.appendChild(h('div', { class: 'card' },
      h('h2', {}, 'Settings'),
      h('div', { class: 'grid' },
        h('div', {}, h('label', {}, 'Meaning language'), h('br'),
          select([['en', 'English'], ['ru', 'Русский'], ['de', 'Deutsch'], ['all', 'All three']], S.gloss, function (v) { S.gloss = v; save(); })),
        h('div', {}, h('label', {}, 'Session size'), h('br'), select([[6, '6'], [12, '12'], [20, '20'], [0, 'all']], S.size, function (v) { S.size = Number(v); save(); }))),
      h('p', {}, h('label', { class: 'row' }, h('input', { type: 'checkbox', checked: S.strict, onchange: function (e) { S.strict = e.target.checked; save(); } }), 'Strict accents (missing accents, ñ and ¿¡ count as mistakes in typed answers)')),
      h('p', {}, h('label', { class: 'row' }, h('input', { type: 'checkbox', checked: S.typo, onchange: function (e) { S.typo = e.target.checked; save(); } }), 'Typo tolerance (one wrong letter in words of 5+ letters is “almost”)')),
      h('p', {}, h('label', { class: 'row' }, h('input', { type: 'checkbox', checked: S.tts, onchange: function (e) { S.tts = e.target.checked; save(); } }), 'Read answers aloud (browser speech, voice: ' + A.ttsLang(deck.variety) + ')'))));
    main.appendChild(h('div', { class: 'card' },
      h('h2', {}, 'Data'),
      h('div', { class: 'row' },
        h('button', { onclick: pickDeck }, 'Load deck file…'),
        h('button', { onclick: function () { loadDeck(EMBEDDED_DECK); } }, 'Reload embedded sample deck'),
        h('button', { onclick: function () { A.download('vocab-results-all-' + A.today() + '.json', A.exportObj(deck, 'vocab', { mode: 'history', size: HIST.length }, HIST)); } }, 'Export all stored results'),
        h('button', { class: 'bad', onclick: function () { if (confirm('Delete all progress for this deck in this browser?')) { store.del(); loadDeck(deck); } } }, 'Reset progress')),
      h('p', { class: 'small muted' }, 'You can also drag a deck .json file onto this page. Decks are produced from your player folder after a game; this one is a hand-built sample.')));
  }

  A.dropFiles(function (err, d) {
    if (err || !validDeck(d)) { alert('Not a valid vocabulary deck.'); return; }
    loadDeck(d);
  });
  loadDeck(EMBEDDED_DECK);
})();
