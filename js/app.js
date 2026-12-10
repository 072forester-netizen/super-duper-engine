/* TOCFL Band B — web học mỗi ngày.
   Web tĩnh: đọc nội dung trong data/*.json, lưu tiến độ trong localStorage. */
(function () {
  'use strict';

  const STORE_KEY = 'tocfl.v1';
  const START_DATE = '2026-12-14';
  const EXAM_DATE = '2027-06-26';
  const DATA = {};
  let S = null; // trạng thái đã lưu
  const app = document.getElementById('app');
  // localStorage có thể bị chặn (chế độ ẩn danh, trang data:) → dùng bộ nhớ tạm
  const mem = {};
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return mem[k] || null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { mem[k] = v; } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { delete mem[k]; } }
  };

  /* ---------- tiện ích ---------- */
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = (n) => String(n).padStart(2, '0');
  const ymd = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const parseYmd = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (s, n) => { const d = parseYmd(s); d.setDate(d.getDate() + n); return ymd(d); };
  const diffDays = (a, b) => Math.round((parseYmd(b) - parseYmd(a)) / 86400000);
  const today = () => (S && S.settings.debugDate) || ymd(new Date());
  const WD = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const fmtDate = (s) => { const d = parseYmd(s); return WD[d.getDay()] + ', ' + d.getDate() + '/' + (d.getMonth() + 1); };
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function toast(msg) {
    const t = document.createElement('div');
    t.className = 'toast'; t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2200);
  }

  /* ---------- tải dữ liệu ---------- */
  async function loadJSON(name) {
    const r = await fetch('data/' + name + '.json', { cache: 'no-cache' });
    if (!r.ok) throw new Error('Không tải được ' + name + '.json');
    return r.json();
  }

  async function init() {
    try {
      const names = ['vocab', 'writing', 'listening', 'schedule', 'tracker', 'extra_words'];
      let res;
      try {
        res = await Promise.all(names.map(loadJSON));
      } catch (fetchErr) {
        // mở thẳng file (file://): dùng bản gộp data/bundle.js
        if (!window.TOCFL_DATA) throw fetchErr;
        res = names.map((n) => window.TOCFL_DATA[n]);
      }
      names.forEach((n, i) => { DATA[n] = res[i]; });
    } catch (e) {
      app.innerHTML = '<div class="empty"><div class="big">⚠️</div><p>' + esc(e.message) +
        '</p><p class="note">Trang cần chạy qua máy chủ web (GitHub Pages hoặc <code>python -m http.server</code>), không mở trực tiếp file index.html.</p></div>';
      return;
    }
    DATA.wordById = {};
    DATA.vocab.words.forEach((w) => { DATA.wordById[w.id] = w; });
    DATA.themeById = {};
    DATA.vocab.themes.forEach((t) => { DATA.themeById[t.id] = t; });
    DATA.setById = {};
    DATA.writing.sets.forEach((s) => { DATA.setById[s.id] = s; });
    DATA.scriptById = {};
    DATA.listening.scripts.forEach((s) => { DATA.scriptById[s.id] = s; });

    loadState();
    applySettings();
    $('#btn-pinyin').addEventListener('click', () => { S.settings.pinyin = !S.settings.pinyin; save(); applySettings(); });
    $('#btn-theme').addEventListener('click', () => {
      const order = ['auto', 'light', 'dark'];
      S.settings.theme = order[(order.indexOf(S.settings.theme) + 1) % 3];
      save(); applySettings();
      toast('Giao diện: ' + ({ auto: 'theo máy', light: 'sáng', dark: 'tối' })[S.settings.theme]);
    });
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applySettings);
    window.addEventListener('hashchange', route);
    route();
  }

  /* ---------- trạng thái ---------- */
  function seedItems() {
    const items = {};
    DATA.tracker.vocab.concat(DATA.tracker.grammar).forEach((it) => { items[it.id] = JSON.parse(JSON.stringify(it)); });
    return items;
  }

  function loadState() {
    let raw = null;
    try { raw = JSON.parse(store.get(STORE_KEY)); } catch (e) { raw = null; }
    S = raw || {};
    S.items = S.items || seedItems();
    // thêm mục mới có trong file nhưng chưa có trong bộ nhớ
    DATA.tracker.vocab.concat(DATA.tracker.grammar).forEach((it) => {
      if (!S.items[it.id]) S.items[it.id] = JSON.parse(JSON.stringify(it));
    });
    S.settings = Object.assign({ pinyin: true, theme: 'auto', rate: 0.85 }, S.settings || {});
    S.days = S.days || {};
    S.writing = S.writing || {};
    S.listening = S.listening || {};
    S.custom = S.custom || {};
    save();
  }

  function save() { store.set(STORE_KEY, JSON.stringify(S)); }

  function applySettings() {
    const dark = S.settings.theme === 'dark' || (S.settings.theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.documentElement.classList.toggle('no-pinyin', !S.settings.pinyin);
    $('#btn-pinyin').setAttribute('aria-pressed', String(S.settings.pinyin));
  }

  const stLabel = (st) => String(DATA.tracker.status_values[st] || st).split(' (')[0];

  /* ---------- thông tin từ ---------- */
  function wordInfo(id) {
    const w = DATA.wordById[id];
    if (w) return { hanzi: w.hanzi, pinyin: w.pinyin, hanviet: w.hanviet, pos: w.pos, meaning: w.meaning_vi, ex: w.example };
    const x = DATA.extra_words.words[id] || S.custom[id];
    const it = S.items[id];
    if (x) return { hanzi: x.hanzi, pinyin: x.pinyin, meaning: x.meaning_vi, ex: x.example_zh ? { zh: x.example_zh } : null };
    return { hanzi: it ? it.label : id, pinyin: '', meaning: '' };
  }

  /* ---------- ôn ngắt quãng (theo srs_rules) ---------- */
  const INTERVALS = () => DATA.tracker.srs_rules.intervals_days;

  function touch(it) {
    const t = today();
    if (!it.first_seen) it.first_seen = t;
    it.last_seen = t;
    it.times_seen = (it.times_seen || 0) + 1;
  }

  function firstLearn(it) {
    if (it.status !== 'chua_hoc') return false;
    touch(it);
    it.status = 'moi';
    it.srs_stage = 0;
    it.next_review = addDays(today(), 1);
    return true;
  }

  function gradeCorrect(it) {
    touch(it);
    if (it.status === 'chua_hoc') it.status = 'moi';
    it.srs_stage = Math.min((it.srs_stage || 0) + 1, 5);
    it.correct_streak = (it.correct_streak || 0) + 1;
    it.next_review = addDays(today(), INTERVALS()[it.srs_stage]);
    if (it.srs_stage >= 4 && it.correct_streak >= 3) it.status = 'da_vung';
  }

  function gradeWrong(it, source, issue) {
    touch(it);
    it.srs_stage = 0;
    it.correct_streak = 0;
    it.wrong_count = (it.wrong_count || 0) + 1;
    it.status = 'chua_vung';
    it.next_review = addDays(today(), 1);
    it.notes = it.notes || [];
    it.notes.push({ date: today(), source: source || 'lesson', issue_vi: issue || 'Quên khi ôn thẻ' });
  }

  function dueItems() {
    const t = today();
    return Object.values(S.items)
      .filter((it) => it.next_review && it.next_review <= t)
      .sort((a, b) => (a.status === 'chua_vung' ? 0 : 1) - (b.status === 'chua_vung' ? 0 : 1) || (b.wrong_count || 0) - (a.wrong_count || 0));
  }

  /* ---------- lịch học ---------- */
  function studyIndex(dateStr) {
    // số ngày học (T2–T7) từ START_DATE tới dateStr, tính từ 0
    let n = -1;
    for (let d = START_DATE; d <= dateStr; d = addDays(d, 1)) if (parseYmd(d).getDay() !== 0) n++;
    return n;
  }
  const tid = (n) => 't' + pad((n % 12) + 1);

  function planFor(dateStr) {
    const sch = DATA.schedule;
    const phase = sch.phases.find((p) => dateStr >= p.from && dateStr <= p.to) || null;
    if (dateStr < START_DATE) return { type: 'pre', date: dateStr, phase, note: sch.note_vi };
    const fixed = sch.first_two_weeks.find((d) => d.date === dateStr);
    const isSun = parseYmd(dateStr).getDay() === 0;
    if (isSun) {
      const last = studyIndex(addDays(dateStr, -1));
      const themes = [];
      for (let i = Math.max(0, last - 5); i <= last; i++) themes.push(tid(i));
      return {
        type: 'mock', date: dateStr, phase,
        themes, listens: themes.map((t) => 'l' + t.slice(1)),
        prompt: (fixed && fixed.writing_prompt_vi) || 'Viết 100–150 chữ về một việc trong tuần của bạn. Dùng ít nhất 5 từ của tuần.'
      };
    }
    const n = studyIndex(dateStr);
    const th = fixed ? fixed.vocab_theme_id : tid(n);
    return {
      type: 'study', date: dateStr, phase, theme: th,
      set: fixed ? fixed.writing_set_id : 'w' + th.slice(1),
      listen: fixed ? fixed.listening_id : 'l' + th.slice(1)
    };
  }

  function tasksFor(plan) {
    const tpl = DATA.schedule.weekly_template;
    if (plan.type === 'pre') {
      return [{ key: 'review', title_vi: 'Ôn thẻ đến hạn', detail_vi: plan.note, minutes: 20, href: '#/review' }];
    }
    if (plan.type === 'mock') {
      const href = {
        mock_listening: '#/listen?ids=' + plan.listens.join(','),
        mock_reading: '#/listen?ids=' + plan.listens.join(',') + '&mode=2',
        mock_vocab: '#/quiz/' + plan.themes.join(','),
        mock_writing: null
      };
      return tpl.sun.map((t) => Object.assign({}, t, {
        href: href[t.key],
        detail_vi: t.key === 'mock_writing' ? 'Đề: ' + plan.prompt + ' Viết xong gửi Claude sửa.' : t.detail_vi
      }));
    }
    const th = DATA.themeById[plan.theme];
    const set = DATA.setById[plan.set];
    const sc = DATA.scriptById[plan.listen];
    const href = {
      review: '#/review',
      new_vocab: '#/vocab/' + plan.theme,
      reading: '#/listen/' + plan.listen + '?mode=2',
      listening: '#/listen/' + plan.listen,
      writing: '#/write/' + plan.set
    };
    const extra = {
      new_vocab: th ? th.title_zh + ' · ' + th.title_vi : '',
      reading: sc ? 'Kịch bản: ' + sc.title_vi : '',
      listening: sc ? sc.title_vi : '',
      writing: set ? set.title_vi : ''
    };
    return tpl.mon_sat.map((t) => Object.assign({}, t, { href: href[t.key], extra: extra[t.key] }));
  }

  function dayRec(d) { return (S.days[d] = S.days[d] || { tasks: {} }); }
  function markTask(key, on) {
    const rec = dayRec(today());
    rec.tasks[key] = on === undefined ? true : on;
    save();
  }
  function dayLevel(d) {
    const rec = S.days[d];
    if (!rec) return 0;
    const total = tasksFor(planFor(d)).length;
    const done = Object.values(rec.tasks).filter(Boolean).length;
    return done === 0 ? 0 : done >= total ? 2 : 1;
  }
  function streak() {
    let n = 0;
    let d = today();
    if (dayLevel(d) === 0) d = addDays(d, -1);
    while (dayLevel(d) > 0) { n++; d = addDays(d, -1); }
    return n;
  }

  /* ---------- đọc TTS ---------- */
  let voices = [];
  function loadVoices() { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; }
  if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  function pickVoice() {
    const norm = (v) => v.lang.replace('_', '-').toLowerCase();
    return voices.find((v) => norm(v) === 'zh-tw') || voices.find((v) => norm(v).startsWith('zh-hant')) ||
      voices.find((v) => norm(v) === 'zh-hk') || voices.find((v) => norm(v).startsWith('zh')) || null;
  }
  function speak(lines, onLine) {
    if (!window.speechSynthesis) { toast('Máy không hỗ trợ đọc giọng nói'); return; }
    speechSynthesis.cancel();
    const v = pickVoice();
    lines.forEach((ln, i) => {
      const u = new SpeechSynthesisUtterance(ln.text);
      u.lang = 'zh-TW';
      if (v) u.voice = v;
      u.rate = S.settings.rate;
      u.pitch = ln.speaker === '男' ? 0.75 : ln.speaker === '女' ? 1.25 : 1;
      if (onLine) { u.onstart = () => onLine(i); u.onend = () => { if (i === lines.length - 1) onLine(-1); }; }
      speechSynthesis.speak(u);
    });
  }
  function stopSpeak() { if (window.speechSynthesis) speechSynthesis.cancel(); }

  /* ---------- định tuyến ---------- */
  function route() {
    stopSpeak();
    const h = location.hash.replace(/^#/, '') || '/';
    const [path, qs] = h.split('?');
    const q = new URLSearchParams(qs || '');
    const parts = path.split('/').filter(Boolean);
    const tab = parts[0] || 'home';
    // thử ngày khác: #/?date=2026-12-20 (bỏ bằng #/?date=)
    if (q.has('date')) { S.settings.debugDate = /^\d{4}-\d\d-\d\d$/.test(q.get('date')) ? q.get('date') : null; save(); }
    $$('.tabbar a').forEach((a) => a.classList.toggle('active', a.dataset.tab === (tab === 'quiz' ? 'review' : tab)));
    const views = { home: viewHome, review: viewReview, vocab: viewVocab, write: viewWrite, listen: viewListen, progress: viewProgress, quiz: viewQuiz };
    (views[tab] || viewHome)(parts.slice(1), q);
    window.scrollTo(0, 0);
  }

  /* ---------- Hôm nay ---------- */
  function viewHome() {
    const t = today();
    const plan = planFor(t);
    const tasks = tasksFor(plan);
    const rec = dayRec(t);
    const due = dueItems();
    const weak = Object.values(S.items).filter((i) => i.status === 'chua_vung').length;
    const toExam = diffDays(t, EXAM_DATE);
    const done = tasks.filter((x) => rec.tasks[x.key]).length;

    let head = '';
    if (plan.type === 'pre') head = 'Trước khi vào lịch chính (bắt đầu ' + fmtDate(START_DATE) + ')';
    else if (plan.type === 'mock') head = 'Chủ nhật: thi thử tuần';
    else head = (DATA.themeById[plan.theme] || {}).title_vi || '';

    app.innerHTML = `
      <h1>${esc(fmtDate(t))}</h1>
      <p class="sub">${esc(head)}${plan.phase ? ' · Giai đoạn: ' + esc(plan.phase.name_vi) : ''}</p>
      <div class="stats">
        <a class="stat ${due.length ? 'hot' : ''}" href="#/review" style="text-decoration:none;color:inherit"><b>${due.length}</b><span>cần ôn hôm nay</span></a>
        <div class="stat"><b>${streak()}</b><span>ngày liên tiếp</span></div>
        <div class="stat"><b>${toExam > 0 ? toExam : '—'}</b><span>ngày tới kỳ thi</span></div>
      </div>
      ${weak ? `<a class="card row" href="#/progress" style="text-decoration:none;color:inherit;border-color:var(--bad)">
        <span class="badge chua_vung">Chưa vững</span><span class="grow">${weak} mục cần chú ý. Xem ghi chú lỗi</span><span class="go">›</span></a>` : ''}
      <h2>Việc hôm nay · ${done}/${tasks.length}</h2>
      <div class="progress-line"><i style="width:${tasks.length ? (done / tasks.length) * 100 : 0}%"></i></div>
      ${tasks.map((x) => `
        <div class="card task ${rec.tasks[x.key] ? 'done' : ''}">
          <button class="check" data-key="${esc(x.key)}" aria-label="Đánh dấu xong">${rec.tasks[x.key] ? '✓' : ''}</button>
          <div class="grow">
            <div class="t-title">${esc(x.title_vi)}</div>
            ${x.extra ? `<div class="t-detail"><b>${esc(x.extra)}</b></div>` : ''}
            <div class="t-detail">${esc(x.detail_vi)}</div>
          </div>
          <span class="mins">${x.minutes}′</span>
          ${x.href ? `<a class="go" href="${x.href}" aria-label="Mở">›</a>` : ''}
        </div>`).join('')}
      ${plan.phase ? `<h2>Mục tiêu giai đoạn</h2><div class="card"><ul class="notes">${plan.phase.goals_vi.map((g) => '<li>' + esc(g) + '</li>').join('')}</ul></div>` : ''}
    `;
    $$('.check', app).forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.key;
      markTask(k, !rec.tasks[k]);
      viewHome();
    }));
  }

  /* ---------- bộ thẻ dùng chung ---------- */
  function cardFace(it) {
    if (it.kind === 'grammar') {
      const set = it.writing_set_id && DATA.setById[it.writing_set_id];
      const last = (it.notes || []).slice(-3);
      return {
        front: `<div class="glabel">${esc(it.label)}</div><div class="hint">Nhớ lại quy tắc, tự đặt 1 câu đúng rồi chạm để xem ghi chú</div>`,
        back: `<div class="glabel">${esc(it.label)}</div>
          ${set ? `<p class="note">${esc(set.why_vi || '')}</p>` : ''}
          ${last.length ? `<ul class="notes" style="text-align:left">${last.map((n) => `<li>${esc(n.date)}: ${esc(n.issue_vi)}</li>`).join('')}</ul>` : ''}
          ${set ? `<p><a href="#/write/${set.id}">Làm bộ bài viết ${esc(set.id)} ›</a></p>` : ''}`
      };
    }
    const w = wordInfo(it.id);
    return {
      front: `<div class="big">${esc(w.hanzi)}</div><div class="hint">Đoán pinyin và nghĩa, rồi chạm để lật</div>`,
      back: `<div class="big">${esc(w.hanzi)}</div>
        <div class="py">${esc(w.pinyin)}</div>
        <div class="mean">${esc(w.meaning)}</div>
        ${w.hanviet ? `<div class="hv">Hán Việt: ${esc(w.hanviet)}${w.pos ? ' · ' + esc(w.pos) : ''}</div>` : ''}
        ${w.ex && w.ex.zh ? `<div class="ex"><div class="zh">${esc(w.ex.zh)}</div>${w.ex.pinyin ? `<div class="py-line">${esc(w.ex.pinyin)}</div>` : ''}${w.ex.vi ? `<div class="note">${esc(w.ex.vi)}</div>` : ''}</div>` : ''}
        <div class="row" style="justify-content:center;margin-top:12px"><button class="btn small" data-say="${esc(w.hanzi)}">🔊 Nghe</button>${w.ex && w.ex.zh ? `<button class="btn small" data-say="${esc(w.ex.zh)}">🔊 Câu ví dụ</button>` : ''}</div>`
    };
  }

  /* mode: 'review' (chấm SRS), 'learn' (học mới), 'quiz' (kiểm tra Chủ nhật) */
  function runDeck(title, sub, ids, mode, onFinish) {
    let i = 0;
    let flipped = false;
    let right = 0;
    const wrongList = [];
    function draw() {
      if (i >= ids.length) {
        app.innerHTML = `<h1>${esc(title)}</h1>
          <div class="empty"><div class="big">🎉</div><p>Xong ${ids.length} thẻ${mode !== 'learn' ? ` · nhớ ${right}/${ids.length}` : ''}.</p>
          ${wrongList.length ? `<p class="note">Cần ôn lại ngày mai: <span class="zh">${wrongList.map(esc).join('、')}</span></p>` : ''}
          <div class="btns"><a class="btn primary" href="#/">Về Hôm nay</a></div></div>`;
        if (onFinish) onFinish(right, ids.length);
        return;
      }
      const it = S.items[ids[i]];
      const face = cardFace(it);
      app.innerHTML = `
        <div class="row space"><h1>${esc(title)}</h1><span class="badge ${esc(it.status)}">${esc(stLabel(it.status))}</span></div>
        <p class="sub">${esc(sub)} · thẻ ${i + 1}/${ids.length}</p>
        <div class="progress-line"><i style="width:${(i / ids.length) * 100}%"></i></div>
        <div class="flash" id="flash">${flipped ? face.back : face.front}</div>
        <div class="btns">${flipped
          ? (mode === 'learn' && it.status === 'chua_hoc'
            ? `<button class="btn primary" id="b-next">Đã học, thẻ tiếp ›</button>`
            : `<button class="btn bad" id="b-wrong">✗ Quên</button><button class="btn ok" id="b-right">✓ Nhớ</button>`)
          : `<button class="btn primary" id="b-flip">Lật thẻ</button>`}</div>`;
      $('#flash').addEventListener('click', (e) => {
        const say = e.target.closest('[data-say]');
        if (say) { e.stopPropagation(); speak([{ text: say.dataset.say }]); return; }
        if (e.target.closest('a')) return;
        if (!flipped) { flipped = true; draw(); }
      });
      const f = $('#b-flip'); if (f) f.addEventListener('click', () => { flipped = true; draw(); });
      const n = $('#b-next'); if (n) n.addEventListener('click', () => { firstLearn(it); save(); next(); });
      const r = $('#b-right'); if (r) r.addEventListener('click', () => { if (!firstLearn(it)) gradeCorrect(it); right++; save(); next(); });
      const w = $('#b-wrong'); if (w) w.addEventListener('click', () => {
        firstLearn(it);
        gradeWrong(it, mode === 'quiz' ? 'test' : 'lesson', mode === 'quiz' ? 'Sai khi kiểm tra từ Chủ nhật' : 'Quên khi ôn thẻ');
        wrongList.push(it.kind === 'grammar' ? it.label : wordInfo(it.id).hanzi);
        save(); next();
      });
    }
    function next() { i++; flipped = false; draw(); }
    draw();
  }

  /* ---------- Ôn tập ---------- */
  function viewReview() {
    const due = dueItems();
    if (!due.length) {
      app.innerHTML = `<h1>Ôn tập</h1><div class="empty"><div class="big">✅</div><p>Hôm nay không còn thẻ nào đến hạn.</p>
        <p class="note">Thẻ mới sẽ đến hạn sau khi bạn học từ mới ở mục Từ vựng.</p>
        <div class="btns"><a class="btn" href="#/vocab">Học từ mới</a></div></div>`;
      if (dayRec(today()).tasks.review !== true && Object.values(S.items).some((x) => x.last_seen === today())) markTask('review');
      return;
    }
    runDeck('Ôn tập', 'Mục "chưa vững" lên trước', due.map((x) => x.id), 'review', () => markTask('review'));
  }

  function viewQuiz(parts) {
    const themes = (parts[0] || '').split(',').filter((t) => DATA.themeById[t]);
    const ids = [];
    themes.forEach((t) => DATA.themeById[t].word_ids.forEach((id) => ids.push(id)));
    if (!ids.length) { viewReview(); return; }
    runDeck('Kiểm tra từ của tuần', ids.length + ' từ', ids, 'quiz', () => markTask('mock_vocab'));
  }

  /* ---------- Từ vựng ---------- */
  function viewVocab(parts, q) {
    if (parts[0] && DATA.themeById[parts[0]]) return viewTheme(DATA.themeById[parts[0]], q);
    const plan = planFor(today());
    const special = Object.values(S.items).filter((x) => x.kind === 'vocab' && !DATA.wordById[x.id]);
    app.innerHTML = `
      <h1>Từ vựng</h1>
      <p class="sub">${DATA.vocab.words.length} từ theo 12 chủ đề · ${esc(DATA.vocab.script)}. ${esc(DATA.vocab.pinyin_note)}</p>
      <div class="list">
        ${DATA.vocab.themes.map((t) => {
          const its = t.word_ids.map((id) => S.items[id]).filter(Boolean);
          const learned = its.filter((x) => x.status !== 'chua_hoc').length;
          const weak = its.filter((x) => x.status === 'chua_vung').length;
          return `<a class="card" href="#/vocab/${t.id}">
            <div class="row space"><span class="zh">${esc(t.title_zh)}</span>${plan.theme === t.id ? '<span class="badge moi">Hôm nay</span>' : ''}</div>
            <div class="row space"><span class="note">${esc(t.id)} · ${esc(t.title_vi)}</span><span class="note">${learned}/${its.length}${weak ? ' · <b style="color:var(--bad)">' + weak + ' chưa vững</b>' : ''}</span></div>
          </a>`;
        }).join('')}
      </div>
      <h2>Từ ngoài chủ đề (ngày 1, bài test, chat)</h2>
      <div class="card">${special.map((x) => {
        const w = wordInfo(x.id);
        return `<div class="row space" style="padding:6px 0;border-bottom:1px solid var(--line)"><span><span class="zh" style="font-size:19px">${esc(w.hanzi)}</span> <span class="py">${esc(w.pinyin)}</span> <span class="note">${esc(w.meaning)}</span></span><span class="badge ${esc(x.status)}">${esc(stLabel(x.status))}</span></div>`;
      }).join('')}</div>`;
  }

  function viewTheme(t, q) {
    if (q.get('cards') === '1') {
      runDeck(t.title_zh, t.title_vi, t.word_ids, 'learn', () => {
        if (planFor(today()).theme === t.id) markTask('new_vocab');
      });
      return;
    }
    app.innerHTML = `
      <p><a href="#/vocab">‹ Từ vựng</a></p>
      <h1 class="zh">${esc(t.title_zh)}</h1>
      <p class="sub"><span class="py">${esc(t.title_pinyin)} · </span>${esc(t.title_vi)}</p>
      <div class="btns"><a class="btn primary" href="#/vocab/${t.id}?cards=1">Học bằng thẻ lật</a></div>
      ${t.word_ids.map((id) => {
        const w = DATA.wordById[id];
        const it = S.items[id];
        return `<div class="card">
          <div class="row space"><span><span class="zh" style="font-size:26px">${esc(w.hanzi)}</span> <span class="py">${esc(w.pinyin)}</span></span>
          <span class="badge ${esc(it.status)}">${esc(stLabel(it.status))}</span></div>
          <div>${esc(w.meaning_vi)} <span class="note">· ${esc(w.hanviet)} · ${esc(w.pos)}</span></div>
          <div class="zh" style="margin-top:6px">${esc(w.example.zh)} <button class="btn small" data-say="${esc(w.example.zh)}" aria-label="Nghe">🔊</button></div>
          <div class="py-line">${esc(w.example.pinyin)}</div>
          <div class="note">${esc(w.example.vi)}</div>
        </div>`;
      }).join('')}`;
    $$('[data-say]', app).forEach((b) => b.addEventListener('click', () => speak([{ text: b.dataset.say }])));
  }

  /* ---------- Viết ---------- */
  const norm = (s) => String(s || '').replace(/[\s，。、！？,.!?；;：:「」『』“”"'（）()…—\-]/g, '');

  function viewWrite(parts) {
    if (parts[0] && DATA.setById[parts[0]]) return viewSet(DATA.setById[parts[0]]);
    const plan = planFor(today());
    app.innerHTML = `
      <h1>Luyện viết</h1>
      <p class="sub">12 bộ, mỗi bộ 4 câu: ${Object.values(DATA.writing.types).map(esc).join(' · ')}</p>
      <div class="list">${DATA.writing.sets.map((s) => {
        const r = S.writing[s.id];
        const g = S.items[s.grammar_id];
        return `<a class="card" href="#/write/${s.id}">
          <div class="row space"><b>${esc(s.id)}</b>${plan.set === s.id ? '<span class="badge moi">Hôm nay</span>' : g ? `<span class="badge ${esc(g.status)}">${esc(stLabel(g.status))}</span>` : ''}</div>
          <div>${esc(s.title_vi)}</div>
          ${r ? `<div class="note">Lần gần nhất ${esc(r.date)}: đúng ${r.correct}/${r.total}</div>` : ''}
        </a>`;
      }).join('')}</div>`;
  }

  function viewSet(set) {
    const state = set.items.map(() => ({ checked: false, ok: false }));
    let graded = false;
    app.innerHTML = `
      <p><a href="#/write">‹ Luyện viết</a></p>
      <h1>${esc(set.id)} · ${esc(set.title_vi)}</h1>
      <p class="sub">${esc(set.why_vi)}</p>
      ${set.items.map((it, i) => `
        <div class="card" data-i="${i}">
          <div class="note">Câu ${i + 1} · ${esc(DATA.writing.types[it.type] || it.type)}</div>
          <div class="prompt ${it.type === 'translate' ? 'vi' : ''}">${esc(it.prompt)}</div>
          <textarea class="answer" rows="${it.type === 'fill' ? 1 : 2}" placeholder="${it.type === 'fill' ? 'Từ cần điền' : 'Viết câu tiếng Trung'}" lang="zh-Hant"></textarea>
          <div class="btns"><button class="btn primary b-check">Kiểm tra</button><button class="btn b-show">Xem đáp án</button></div>
          <div class="res"></div>
        </div>`).join('')}
      <div class="card" id="sum" hidden></div>`;

    function finish() {
      if (!state.every((s) => s.checked)) return;
      const correct = state.filter((s) => s.ok).length;
      S.writing[set.id] = { date: today(), correct, total: state.length };
      const g = S.items[set.grammar_id];
      const firstTime = !graded;
      graded = true;
      if (g && firstTime) {
        if (correct === state.length) gradeCorrect(g);
        else gradeWrong(g, 'lesson', 'Bộ ' + set.id + ': sai ' + set.items.filter((_, i) => !state[i].ok).map((x) => x.prompt).join(' | '));
      }
      if (planFor(today()).set === set.id) markTask('writing');
      save();
      const sum = $('#sum');
      sum.hidden = false;
      sum.innerHTML = `<b>Kết quả: ${correct}/${state.length}</b>
        <p class="note">${correct === state.length ? 'Tốt lắm! Điểm ngữ pháp này được dời lịch ôn xa hơn.' : 'Điểm ngữ pháp này được ghi "chưa vững" và sẽ nhắc ôn ngày mai.'}</p>
        <p class="note">Bước cuối: nhắn cho Claude 3–5 câu tiếng Trung tự viết để được sửa.</p>
        <div class="btns"><a class="btn" href="#/">Về Hôm nay</a></div>`;
      sum.scrollIntoView({ behavior: 'smooth' });
    }

    function show(card, i, ok, gaveUp) {
      const it = set.items[i];
      state[i] = { checked: true, ok };
      $('.res', card).innerHTML = `<div class="result ${ok ? 'ok' : 'bad'}">
        <div><b>${ok ? '✓ Đúng' : gaveUp ? 'Đáp án' : '✗ Chưa đúng'}</b></div>
        <div class="ans">${esc(it.answer)}</div>
        <div class="py-line">${esc(it.answer_pinyin)}</div>
        <div>${esc(it.explain_vi)}</div>
        ${!ok && !gaveUp ? '<div class="btns"><button class="btn small b-override">Câu của tôi cũng đúng nghĩa</button></div>' : ''}
      </div>`;
      $$('button.b-check, button.b-show', card).forEach((b) => { b.disabled = true; });
      const ov = $('.b-override', card);
      if (ov) ov.addEventListener('click', () => { show(card, i, true, false); });
      finish();
    }

    $$('.card[data-i]', app).forEach((card) => {
      const i = Number(card.dataset.i);
      const it = set.items[i];
      $('.b-check', card).addEventListener('click', () => {
        const v = $('textarea', card).value;
        if (!norm(v)) { toast('Bạn viết câu trả lời trước nhé'); return; }
        show(card, i, norm(v) === norm(it.answer), false);
      });
      $('.b-show', card).addEventListener('click', () => show(card, i, false, true));
    });
  }

  /* ---------- Nghe ---------- */
  function viewListen(parts, q) {
    if (parts[0] && DATA.scriptById[parts[0]]) return viewScript(DATA.scriptById[parts[0]], q);
    const ids = (q.get('ids') || '').split(',').filter((x) => DATA.scriptById[x]);
    const list = ids.length ? ids.map((x) => DATA.scriptById[x]) : DATA.listening.scripts;
    const mode = q.get('mode');
    const plan = planFor(today());
    app.innerHTML = `
      <h1>${ids.length ? (mode === '2' ? 'Thi thử đọc' : 'Thi thử nghe') : 'Luyện nghe'}</h1>
      <p class="sub">${esc(DATA.listening.how_to_use_vi)}</p>
      ${ids.length && mode === '2' ? '<p class="note">Có thể dùng thêm đề mẫu chính thức: <a href="https://tocfl.edu.tw" target="_blank" rel="noopener">tocfl.edu.tw</a></p>' : ''}
      <div class="list">${list.map((s) => {
        const r = S.listening[s.id];
        return `<a class="card" href="#/listen/${s.id}${mode ? '?mode=' + mode : ''}">
          <div class="row space"><b>${esc(s.id)} · ${esc(s.title_vi)}</b>${plan.listen === s.id ? '<span class="badge moi">Hôm nay</span>' : ''}</div>
          <div class="note">${esc(({ dialogue: 'Hội thoại', announcement: 'Thông báo', news: 'Bản tin' })[s.type] || s.type)} · ${s.lines.length} câu · ${s.questions.length} câu hỏi${r ? ` · lần gần nhất ${r.score}/${r.total}` : ''}</div>
        </a>`;
      }).join('')}</div>
      ${ids.length && !mode ? '<div class="btns"><button class="btn" id="b-mockdone">Đánh dấu đã thi thử nghe</button></div>' : ''}
      ${ids.length && mode === '2' ? '<div class="btns"><button class="btn" id="b-mockdone">Đánh dấu đã thi thử đọc</button></div>' : ''}`;
    const b = $('#b-mockdone');
    if (b) b.addEventListener('click', () => { markTask(mode === '2' ? 'mock_reading' : 'mock_listening'); toast('Đã ghi vào Hôm nay'); });
  }

  function viewScript(sc, q) {
    let mode = q.get('mode') || '1';
    const answers = sc.questions.map(() => null);
    let submitted = false;
    let playing = -1;

    function draw() {
      app.innerHTML = `
        <p><a href="#/listen">‹ Luyện nghe</a></p>
        <h1>${esc(sc.id)} · ${esc(sc.title_vi)}</h1>
        <div class="row space" style="flex-wrap:wrap;gap:8px">
          <div class="seg" role="group" aria-label="Chế độ">
            <button data-m="1" class="${mode === '1' ? 'on' : ''}">1 · Chỉ nghe</button>
            <button data-m="2" class="${mode === '2' ? 'on' : ''}">2 · Chữ Hán</button>
            <button data-m="3" class="${mode === '3' ? 'on' : ''}">3 · Đầy đủ</button>
          </div>
          <div class="seg" role="group" aria-label="Tốc độ">
            ${[0.7, 0.85, 1].map((r) => `<button data-r="${r}" class="${S.settings.rate === r ? 'on' : ''}">${r === 1 ? 'Thường' : r === 0.85 ? 'Hơi chậm' : 'Chậm'}</button>`).join('')}
          </div>
        </div>
        <div class="btns"><button class="btn primary" id="b-play">▶ Nghe cả bài</button><button class="btn" id="b-stop">■ Dừng</button></div>
        ${voices.length && !pickVoice() ? '<p class="note" style="color:var(--bad)">Máy chưa có giọng đọc tiếng Trung. Vào Cài đặt → Chuyển văn bản thành giọng nói, tải giọng Tiếng Trung (Đài Loan).</p>' : ''}
        ${mode === '1' ? '<p class="note">Lần 1: chỉ nghe, không xem chữ. Trả lời mỗi câu trong 10 giây.</p>' : `
        <div class="card">${sc.lines.map((ln, i) => `
          <div style="padding:6px 0;${i ? 'border-top:1px solid var(--line)' : ''};${playing === i ? 'background:var(--accent-soft)' : ''}" data-line="${i}">
            <div class="line-zh">${ln.speaker ? `<span class="spk">${esc(ln.speaker)}</span>` : ''}${esc(ln.zh)}</div>
            ${mode === '3' ? `<div class="py-line">${esc(ln.pinyin)}</div><div class="note">${esc(ln.vi)}</div>` : ''}
          </div>`).join('')}</div>`}
        <h2>Câu hỏi</h2>
        ${sc.questions.map((qq, qi) => `
          <div class="card" data-q="${qi}">
            <div class="row space"><div class="line-zh grow">${qi + 1}. ${esc(qq.q)}</div><button class="btn small" data-sayq="${qi}" aria-label="Nghe câu hỏi">🔊</button></div>
            <div class="py-line">${esc(qq.q_pinyin)}</div>
            <div class="opts">${qq.options.map((o, oi) => {
              let cls = '';
              if (submitted) cls = oi === qq.answer ? 'right' : answers[qi] === oi ? 'wrong' : '';
              else if (answers[qi] === oi) cls = 'sel';
              return `<button class="opt ${cls}" data-o="${oi}">${'ABC'[oi]}. ${esc(o)}</button>`;
            }).join('')}</div>
            ${submitted ? `<p class="note">${esc(qq.explain_vi)}</p>` : ''}
          </div>`).join('')}
        ${submitted
          ? `<div class="card"><b>Đúng ${answers.filter((a, i) => a === sc.questions[i].answer).length}/${sc.questions.length}</b><p class="note">Nghe lại ở chế độ 2 rồi 3 để bắt từ bị lỡ.</p><div class="btns"><button class="btn" id="b-again">Làm lại</button><a class="btn" href="#/">Về Hôm nay</a></div></div>`
          : '<div class="btns"><button class="btn primary" id="b-submit">Nộp bài</button></div>'}`;

      $$('[data-m]', app).forEach((b) => b.addEventListener('click', () => { mode = b.dataset.m; draw(); }));
      $$('[data-r]', app).forEach((b) => b.addEventListener('click', () => { S.settings.rate = Number(b.dataset.r); save(); draw(); }));
      $('#b-play').addEventListener('click', () => speak(sc.lines.map((l) => ({ text: l.zh, speaker: l.speaker })), (i) => { playing = i; highlight(); }));
      $('#b-stop').addEventListener('click', () => { stopSpeak(); playing = -1; highlight(); });
      $$('[data-line]', app).forEach((el) => el.addEventListener('click', () => { const l = sc.lines[Number(el.dataset.line)]; speak([{ text: l.zh, speaker: l.speaker }]); }));
      $$('[data-sayq]', app).forEach((b) => b.addEventListener('click', () => {
        const qq = sc.questions[Number(b.dataset.sayq)];
        speak([{ text: qq.q }].concat(qq.options.map((o) => ({ text: o }))));
      }));
      if (!submitted) $$('[data-q]', app).forEach((card) => $$('.opt', card).forEach((o) => o.addEventListener('click', () => {
        answers[Number(card.dataset.q)] = Number(o.dataset.o); draw();
      })));
      const sb = $('#b-submit');
      if (sb) sb.addEventListener('click', () => {
        if (answers.some((a) => a === null)) { toast('Bạn chọn đáp án cho mọi câu nhé'); return; }
        submitted = true;
        stopSpeak();
        const score = answers.filter((a, i) => a === sc.questions[i].answer).length;
        S.listening[sc.id] = { date: today(), score, total: sc.questions.length };
        const plan = planFor(today());
        if (plan.listen === sc.id) markTask(mode === '1' ? 'listening' : 'reading');
        save();
        draw();
      });
      const ag = $('#b-again');
      if (ag) ag.addEventListener('click', () => { submitted = false; answers.fill(null); draw(); });
    }
    function highlight() {
      $$('[data-line]', app).forEach((el) => { el.style.background = Number(el.dataset.line) === playing ? 'var(--accent-soft)' : ''; });
    }
    draw();
  }

  /* ---------- Tiến độ ---------- */
  function viewProgress() {
    const items = Object.values(S.items);
    const count = (kind, st) => items.filter((x) => x.kind === kind && x.status === st).length;
    const sts = ['chua_hoc', 'moi', 'chua_vung', 'da_vung'];
    const weak = items.filter((x) => x.status === 'chua_vung').sort((a, b) => (b.wrong_count || 0) - (a.wrong_count || 0));
    const lv = DATA.tracker.level_estimate;
    const t = today();
    // lịch 5 tuần gần nhất, bắt đầu từ thứ Hai
    let start = addDays(t, -34);
    while (parseYmd(start).getDay() !== 1) start = addDays(start, -1);
    const days = [];
    for (let d = start; d <= addDays(t, 6 - ((parseYmd(t).getDay() + 6) % 7)); d = addDays(d, 1)) days.push(d);

    app.innerHTML = `
      <h1>Tiến độ</h1>
      <p class="sub">Đã học ${Object.keys(S.days).filter((d) => dayLevel(d) > 0).length} ngày · chuỗi ${streak()} ngày · còn ${Math.max(0, diffDays(t, EXAM_DATE))} ngày tới kỳ thi cấp 3</p>
      <div class="card"><div class="cal">${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((x) => `<div style="background:none">${x}</div>`).join('')}
        ${days.map((d) => `<div class="d${d <= t ? dayLevel(d) : 0} ${d === t ? 'today' : ''}">${parseYmd(d).getDate()}</div>`).join('')}</div>
        <p class="note" style="margin:8px 0 0">Xanh: xong cả ngày · Vàng: làm một phần</p></div>

      <h2>Trình độ ước lượng <span class="note">(${esc(lv.updated)})</span></h2>
      <div class="card">
        <div>Ngữ pháp: <b>${esc(lv.grammar)}</b> · Đọc chữ Hán: <b>${esc(lv.reading_characters)}</b></div>
        <div>Viết: <b>${esc(lv.writing)}</b> · Nghe: <b>${esc(lv.listening)}</b></div>
        <p class="note">${esc(lv.next_check_vi)}</p>
      </div>

      <h2>Sổ theo dõi</h2>
      <div class="card">
        <table style="width:100%;font-size:14px;border-collapse:collapse">
          <tr><td></td>${sts.map((s) => `<td style="text-align:center"><span class="badge ${s}">${esc(stLabel(s))}</span></td>`).join('')}</tr>
          <tr><td>Từ vựng</td>${sts.map((s) => `<td style="text-align:center"><b>${count('vocab', s)}</b></td>`).join('')}</tr>
          <tr><td>Ngữ pháp</td>${sts.map((s) => `<td style="text-align:center"><b>${count('grammar', s)}</b></td>`).join('')}</tr>
        </table>
      </div>

      <h2>Chưa vững · ghi chú lỗi (${weak.length})</h2>
      ${weak.length ? weak.map((x) => {
        const w = x.kind === 'vocab' ? wordInfo(x.id) : null;
        return `<div class="card">
          <div class="row space"><span>${w ? `<span class="zh" style="font-size:22px">${esc(w.hanzi)}</span> <span class="py">${esc(w.pinyin)}</span> <span class="note">${esc(w.meaning)}</span>` : `<b>${esc(x.label)}</b>`}</span>
          <span class="badge chua_vung">sai ${x.wrong_count || 0}</span></div>
          <div class="note">Nguồn: ${esc(DATA.tracker.sources[x.source] || x.source)} · ôn lại: ${esc(x.next_review || '—')}</div>
          ${(x.notes || []).length ? `<ul class="notes">${x.notes.slice(-3).map((n) => `<li>${esc(n.date)} (${esc(DATA.tracker.sources[n.source] || n.source)}): ${esc(n.issue_vi)}</li>`).join('')}</ul>` : ''}
          ${x.writing_set_id ? `<a href="#/write/${x.writing_set_id}" class="note">Luyện bộ ${esc(x.writing_set_id)} ›</a>` : ''}
        </div>`;
      }).join('') : '<p class="note">Chưa có mục nào. Tuyệt!</p>'}

      <h2>Ghi lỗi từ tin nhắn với Claude</h2>
      <div class="card">
        <p class="note" style="margin-top:0">Khi Claude sửa câu của bạn, ghi lại từ hoặc lỗi ở đây để được nhắc ôn từ ngày mai.</p>
        <label class="f" for="f-hz">Chữ Hán (hoặc tên lỗi ngữ pháp)</label><input type="text" id="f-hz" lang="zh-Hant">
        <label class="f" for="f-py">Pinyin (bỏ trống nếu là lỗi ngữ pháp)</label><input type="text" id="f-py">
        <label class="f" for="f-mn">Nghĩa / câu đúng</label><input type="text" id="f-mn">
        <label class="f" for="f-nt">Bạn đã sai gì?</label><input type="text" id="f-nt">
        <div class="btns"><button class="btn primary" id="f-add">Thêm vào sổ</button></div>
      </div>

      <h2>Cài đặt & sao lưu</h2>
      <div class="card">
        <p class="note" style="margin-top:0">Tiến độ chỉ lưu trên trình duyệt của máy này. Thỉnh thoảng hãy tải bản sao lưu.</p>
        <div class="btns">
          <button class="btn" id="b-export">⬇ Tải bản sao lưu</button>
          <label class="btn" for="f-import">⬆ Nhập bản sao lưu</label>
        </div>
        <input type="file" id="f-import" accept="application/json,.json" hidden>
        <div class="btns"><button class="btn small" id="b-reset" style="color:var(--bad)">Xóa toàn bộ tiến độ</button></div>
      </div>`;

    $('#f-add').addEventListener('click', () => {
      const hz = $('#f-hz').value.trim();
      if (!hz) { toast('Nhập chữ Hán hoặc tên lỗi'); return; }
      const py = $('#f-py').value.trim();
      const mn = $('#f-mn').value.trim();
      const nt = $('#f-nt').value.trim();
      const isGrammar = !py;
      const id = (isGrammar ? 'cg-' : 'c-') + hz;
      if (!isGrammar) S.custom[id] = { hanzi: hz, pinyin: py, meaning_vi: mn, example_zh: '' };
      const it = S.items[id] || (S.items[id] = {
        id, kind: isGrammar ? 'grammar' : 'vocab', label: isGrammar ? hz + (mn ? ' → ' + mn : '') : hz,
        status: 'chua_hoc', source: 'chat', first_seen: null, last_seen: null, times_seen: 0,
        wrong_count: 0, correct_streak: 0, srs_stage: 0, next_review: null, notes: []
      });
      gradeWrong(it, 'chat', nt || mn || 'Ghi từ tin nhắn với Claude');
      save();
      toast('Đã thêm, sẽ nhắc ôn ngày mai');
      viewProgress();
    });
    $('#b-export').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'tocfl-tien-do-' + today() + '.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    $('#f-import').addEventListener('change', async (e) => {
      const f = e.target.files[0];
      if (!f) return;
      try {
        const data = JSON.parse(await f.text());
        if (!data.items) throw new Error('bad');
        if (!confirm('Thay tiến độ hiện tại bằng bản sao lưu này?')) return;
        store.set(STORE_KEY, JSON.stringify(data));
        loadState(); applySettings(); toast('Đã nhập bản sao lưu'); viewProgress();
      } catch (err) { toast('File không đúng định dạng'); }
    });
    $('#b-reset').addEventListener('click', () => {
      if (!confirm('Xóa toàn bộ tiến độ trên máy này? Nên tải bản sao lưu trước.')) return;
      store.del(STORE_KEY);
      loadState(); applySettings(); toast('Đã xóa'); viewProgress();
    });
  }

  init().catch((e) => {
    app.innerHTML = '<div class="empty"><div class="big">⚠️</div><p>Lỗi: ' + esc(e.message) + '</p></div>';
  });
})();
