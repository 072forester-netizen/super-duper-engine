/* Trò Giao tiếp nhập vai (bản chơi thử). Truyện: story.js, sinh bởi tools/world/story.py. */
(() => {
  const $ = (q, r = document) => r.querySelector(q), app = $('#app'), bg = $('#bg');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const PPL = { lin: ['林阿姨', 'Cô Lâm, chủ nhà trọ', 1.12, .95], qing: ['小晴', 'Tiểu Tình, nhân viên quán', 1.3, .95], zhou: ['周老闆', 'Ông chủ Chu', .72, .88], he: ['何爺爺', 'Ông Hà, khách quen', .8, .78], an: ['明安', 'Minh An, du học sinh', 1.05, .92] };
  const ROLE = { an: { n: 'Du học sinh', z: '留學生 · 明安', d: 'Đêm đầu ở Đài Bắc: nhận phòng trọ, và một cuốn sổ của người lạ.', img: 'an', bg: 'hem' },
    hai: { n: 'Nhân viên quán', z: '店員 · 阿海', d: 'Ngày đầu đi làm: ông chủ khó tính, và vị khách gọi thêm tách không.', img: 'qing', bg: 'quan' } };
  const SPK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  let SV = { py: true, snd: true, ends: {}, run: null };
  try { Object.assign(SV, JSON.parse(localStorage.getItem('choi.world') || '{}')); } catch (e) { /* không lưu được thì chơi bình thường */ }
  const save = () => { try { localStorage.setItem('choi.world', JSON.stringify(SV)); } catch (e) { /* như trên */ } };
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---- giọng đọc: mỗi nhân vật một cao độ ---- */
  let voices = []; const SS = window.speechSynthesis;
  if (SS) { const f = () => { voices = SS.getVoices(); }; f(); SS.addEventListener && SS.addEventListener('voiceschanged', f); }
  function speak(t, who) {
    if (!SS) return;
    const busy = SS.speaking || SS.pending; if (busy) SS.cancel();
    const n = (v) => v.lang.replace('_', '-').toLowerCase(), u = new SpeechSynthesisUtterance(t.replace(/……/g, '，'));
    const v = voices.find((x) => n(x) === 'zh-tw') || voices.find((x) => n(x).startsWith('zh-hant')) || voices.find((x) => n(x).startsWith('zh'));
    u.lang = 'zh-TW'; if (v) u.voice = v; const p = PPL[who]; u.pitch = p ? p[2] : 1; u.rate = p ? p[3] : .88;
    setTimeout(() => SS.speak(u), busy ? 80 : 0);
  }
  const auto = (t, who) => { if (SV.snd) speak(t, who); };

  /* ---- cảnh nền và mưa ---- */
  function scene(k) {
    if (bg.dataset.k === k) return; bg.dataset.k = k;
    const i = document.createElement('i'); i.style.backgroundImage = `url(img/bg-${k}.webp)`; bg.append(i);
    requestAnimationFrame(() => requestAnimationFrame(() => i.classList.add('on')));
    [...bg.children].slice(0, -1).forEach((x) => setTimeout(() => x.remove(), 1000));
    rain(k === 'hem');
  }
  const cv = $('#rain'), cx = cv.getContext('2d'); let drops = [], raf = 0;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function rain(on) {
    cv.classList.toggle('on', on); cancelAnimationFrame(raf); if (!on || still) return;
    const w = cv.width = innerWidth, h = cv.height = innerHeight;
    drops = Array.from({ length: Math.min(150, w / 6) }, () => ({ x: Math.random() * w * 1.1, y: Math.random() * h, z: .4 + Math.random() * .6 }));
    let t0 = 0;
    const step = (t) => {
      const d = Math.min(40, t - t0 || 16); t0 = t; cx.clearRect(0, 0, w, h); cx.lineWidth = 1;
      for (const z of [.55, 1]) { cx.strokeStyle = `rgba(200,226,245,${z * .34})`; cx.beginPath(); for (const p of drops) { if ((p.z > .7) !== (z === 1)) continue; p.y += p.z * d * 1.1; p.x -= p.z * d * .12; if (p.y > h) { p.y = -30; p.x = Math.random() * w * 1.1; } cx.moveTo(p.x, p.y); cx.lineTo(p.x - 2.6 * p.z, p.y + 24 * p.z); } cx.stroke(); }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }
  addEventListener('resize', () => { if (cv.classList.contains('on')) rain(true); });

  const tools = () => `<button class="tool" id="t-py" aria-pressed="${SV.py}">拼音</button><button class="tool" id="t-snd" aria-pressed="${SV.snd}" aria-label="Tự đọc câu thoại">${SPK}</button>`;
  const sayB = (t, w) => `<button class="tool" data-say="${esc(t)}" data-w="${w || ''}" aria-label="Nghe">${SPK}</button>`;
  document.addEventListener('click', (e) => {
    const s = e.target.closest('[data-say]'); if (s) speak(s.dataset.say, s.dataset.w);
    if (e.target.closest('#t-py')) { SV.py = !SV.py; save(); setPy(); }
    if (e.target.closest('#t-snd')) { SV.snd = !SV.snd; save(); e.target.closest('#t-snd').setAttribute('aria-pressed', SV.snd); if (!SV.snd && SS) SS.cancel(); }
  });
  const setPy = () => { document.body.classList.toggle('nopy', !SV.py); const b = $('#t-py'); if (b) b.setAttribute('aria-pressed', SV.py); };
  let keyFn = null; document.addEventListener('keydown', (e) => { if (keyFn && !e.ctrlKey && !e.metaKey && !e.altKey) keyFn(e); });

  /* ---- chọn vai ---- */
  function home() {
    keyFn = null; scene('hem'); if (SS) SS.cancel();
    const r = SV.run, both = SV.ends.an && SV.ends.hai;
    app.innerHTML = `<div class="home"><header><h1>Đêm mưa ở phố Nguyệt Hà</h1>
      <p>Bạn sống trong một con phố ở Đài Bắc và nói tiếng Trung với mọi người ở đó. Chọn một vai. Câu bạn nói quyết định họ tin bạn tới đâu và truyện đi về đâu.</p></header>
      ${r && STORY[r.k] && STORY[r.k].nodes[r.id] ? `<div class="acts"><button class="btn go" id="cont">Chơi tiếp vai ${ROLE[r.k].n}</button></div>` : ''}
      <div class="roles">${Object.entries(ROLE).map(([k, o]) => `<button class="role" data-k="${k}" style="background-image:url(img/bg-${o.bg}.webp)"><img src="img/${o.img}-calm.webp" alt="">
        <span class="t"><b>${o.n}</b><span class="zh">${o.z}</span><small>${o.d}</small>${SV.ends[k] ? `<em>Đã xem ${SV.ends[k].length}/2 kết</em>` : ''}</span></button>`).join('')}</div>
      <section class="panel next"><h2>Truyện sẽ đi tiếp</h2>${both ? '<p class="vi">Bạn đã đi qua cả hai vai. Cả hai đều dẫn tới Đài Nam.</p>' : ''}<ul>
        <li><b>Chương 2 · A2</b><span>Tuần đầu đi học và đi làm. Lật cuốn sổ tìm manh mối về Tiểu Liên.</span></li>
        <li><b>Chương 3 · B1</b><span>Mở vai nhân viên văn phòng: một công ty muốn mua lại quán cà phê.</span></li>
        <li><b>Chương 4 · B1</b><span>Chuyến tàu đi Đài Nam, gặp người biết Tiểu Liên đang ở đâu.</span></li>
        <li><b>Chương 5 · B2</b><span>Thương lượng để giữ quán. Ai từng tin bạn sẽ đứng về phía bạn.</span></li></ul>
        <p class="vi">Các chương này mới là đề cương, chưa chơi được.</p></section></div>`;
    app.querySelectorAll('.role').forEach((b) => b.addEventListener('click', () => begin(b.dataset.k)));
    const c = $('#cont'); if (c) c.addEventListener('click', () => { const q = SV.run; play(q); });
    scrollTo(0, 0);
  }
  function begin(k) { play({ k, id: STORY[k].start, n: 0, flags: [], rel: {}, log: [] }); }

  /* ---- chơi ---- */
  const LEN = 10;
  function play(R) {
    const ND = STORY[R.k].nodes; let castKey = '';
    app.innerHTML = `<div class="play"><div class="bar"><button class="tool" id="quit">Thoát</button><div class="prog"><i></i></div>${tools()}</div><div class="stage" id="stage"></div><div class="talk" id="talk"></div></div>`;
    setPy(); $('#quit').addEventListener('click', home);
    const stage = $('#stage'), talk = $('#talk');
    const has = (f) => R.flags.includes(f);
    function cast(who, mood, hop) {
      if (!who) { stage.innerHTML = ''; castKey = ''; return; }
      if (castKey !== who) { stage.innerHTML = `<div class="cast">${['calm', 'happy', 'worry'].map((m) => `<img data-m="${m}" src="img/${who}-${m}.webp" alt="">`).join('')}</div>`; castKey = who; }
      stage.querySelectorAll('.cast img').forEach((i) => i.classList.toggle('on', i.dataset.m === mood));
      if (hop) { const c = $('.cast', stage); c.classList.remove('hop'); void c.offsetWidth; c.classList.add('hop'); }
    }
    function relShow(who, d) {
      if (!who || !d) return; R.rel[who] = (R.rel[who] || 0) + d;
      const old = $('.rel', stage); if (old) old.remove();
      stage.insertAdjacentHTML('beforeend', `<div class="rel ${d < 0 ? 'dn' : ''}" role="status">${esc(PPL[who][1].split(',')[0])} ${d < 0 ? 'hơi phật ý' : d > 2 ? 'rất cảm động' : 'thấy quý bạn hơn'}</div>`);
    }
    const lineH = (who, l) => `<div class="line"><div class="who">${who ? `<span class="zh">${PPL[who][0]}</span>` : 'Trong cuốn sổ'}</div><div class="tx"><div class="zh">${esc(l[0])}</div><div class="py">${esc(l[1])}</div><div class="vi" hidden>${esc(l[2])}</div></div>
      <div class="bt"><button class="tool" data-vi>Nghĩa</button>${sayB(l[0], who)}</div></div>`;
    const meH = (l, x) => `<div class="me ${x ? 'x' : ''}"><div class="zh">${esc(l[0])}</div></div>`;
    talk.addEventListener('click', (e) => { const b = e.target.closest('[data-vi]'); if (b) { const v = $('.vi', b.closest('.line')); v.hidden = !v.hidden; } });
    function put(h) { talk.innerHTML = h; talk.scrollTop = 0; }
    function goBtn(label, fn) {
      talk.insertAdjacentHTML('beforeend', `<button class="btn go" id="nx">${label}</button>`); $('#nx').addEventListener('click', fn);
      keyFn = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } };
    }
    function node(id, said) {
      const N = ND[id]; R.id = id; SV.run = N.end ? null : R; save();
      $('.prog i').style.width = Math.min(100, R.n / LEN * 100) + '%';
      scene(N.bg); cast(N.who, N.mood);
      const l = N.alt && has(N.alt.need) ? N.alt.l : N.l;
      if (!N.who) stage.innerHTML = `<div class="note3d">${esc(l[0])}</div>`;
      if (N.end) {
        const e = SV.ends[R.k] = SV.ends[R.k] || []; if (!e.includes(id)) e.push(id); save();
        put((said ? meH(said) : '') + lineH(N.who, l)); auto(l[0], N.who); goBtn('Xem kết chương', () => finish(R, N)); return;
      }
      const tried = [], opts = shuffle(N.o.filter((o) => !o.need || has(o.need)));
      const ask = (top) => {
        put(top + `<p class="goal">${esc(N.g)}</p><div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}" ${tried.includes(o) ? 'disabled' : ''}><kbd>${i + 1}</kbd>${o.by ? `<em>${esc(o.by)}</em>` : ''}<span class="zh">${esc(o.l[0])}</span><span class="py">${esc(o.l[1])}</span></button>`).join('')}</div>`);
        talk.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => pick(opts[+b.dataset.i])));
        keyFn = (e) => { const i = '1234'.indexOf(e.key); if (e.key && i >= 0 && opts[i] && !tried.includes(opts[i])) pick(opts[i]); if (e.key === ' ' && !e.target.closest('button')) { e.preventDefault(); speak(l[0], N.who); } };
      };
      const intro = (N.nar ? `<p class="nar">${esc(N.nar)}</p>` : '') + (said && !N.nar ? meH(said) : '') + lineH(N.who, l);
      ask(intro); auto(l[0], N.who);
      function pick(o) {
        keyFn = null;
        if (o.set && !has(o.set)) R.flags.push(o.set);
        const ok = o.t === 'ok';
        if (!ok) R.log.push({ id, me: o.l, why: o.why, better: (N.o.find((x) => x.t === 'ok' && !x.need)).l });
        else if (o.nat) R.log.push({ id, me: o.l, nat: o.nat });
        if (N.who) { cast(N.who, o.mood || (ok ? (o.r ? 'happy' : N.mood) : 'worry'), true); relShow(N.who, o.rel); }
        const next = () => { R.n++; node(o.go, o.r ? null : o.l); };
        if (o.go && !o.r) { next(); return; }
        const re = meH(o.l, !ok) + (N.who ? lineH(N.who, o.r) : `<p class="nar">${esc(o.r[2])}</p>`) + (o.why ? `<p class="why">${esc(o.why)}</p>` : '');
        if (N.who) auto(o.r[0], N.who);
        if (o.go) { put(re); goBtn('Tiếp', next); } else { tried.push(o); ask(re); }
      }
    }
    node(R.id);
  }

  /* ---- kết chương: xem lại ---- */
  function finish(R, N) {
    keyFn = null; if (SS) SS.cancel();
    const bad = R.log.filter((x) => x.why), nat = R.log.filter((x) => x.nat && x.me[0] !== x.nat[0]);
    const all = Object.keys(STORY[R.k].nodes).filter((i) => STORY[R.k].nodes[i].end);
    const mood = (v) => (v >= 4 ? 'Rất tin bạn' : v > 0 ? 'Có thiện cảm' : v === 0 ? 'Còn dè dặt' : 'Hơi phật ý');
    const met = Object.keys(R.rel);
    app.innerHTML = `<div class="done"><section class="panel"><h1>${esc(N.end[0])}</h1><p class="lead">${esc(N.end[1])}</p>
        <p class="vi" style="margin-top:10px">Đây là một trong ${all.length} kết của vai ${ROLE[R.k].n}. Bạn đã xem ${SV.ends[R.k].length}.${R.flags.includes('manh') ? ' Bạn đã tìm ra manh mối ẩn.' : ' Còn một manh mối ẩn bạn chưa gặp: thử hỏi han nhiều hơn.'}</p>
        <div class="ppl">${met.map((w) => `<div><i style="background-image:url(img/${w}-${R.rel[w] > 0 ? 'happy' : R.rel[w] < 0 ? 'worry' : 'calm'}.webp)"></i><span><b class="zh">${PPL[w][0]}</b><small>${mood(R.rel[w])}</small></span></div>`).join('')}</div></section>
      <section class="panel"><h2>Câu cần sửa</h2>${bad.length ? bad.map((x) => `<div class="it"><s class="zh">${esc(x.me[0])}</s><p class="vi">${esc(x.why)}</p><div class="row"><div><div class="lb">Nên nói</div><div class="zh">${esc(x.better[0])}</div><div class="py">${esc(x.better[1])}</div><div class="vi">${esc(x.better[2])}</div></div>${sayB(x.better[0])}</div></div>`).join('') : '<p class="vi">Không có câu nào lệch. Mọi người đều hiểu bạn ngay.</p>'}</section>
      ${nat.length ? `<section class="panel"><h2>Người Đài Loan hay nói</h2><p class="vi">Câu của bạn đã đúng. Đây là cách nói đời thường hơn.</p>${nat.map((x) => `<div class="it"><div class="vi">Bạn nói: <span class="zh" style="font-size:16px">${esc(x.me[0])}</span></div><div class="row"><div><div class="zh">${esc(x.nat[0])}</div><div class="py">${esc(x.nat[1])}</div><div class="vi">${esc(x.nat[2])}</div></div>${sayB(x.nat[0])}</div></div>`).join('')}</section>` : ''}
      <section class="panel"><h2>Từ trong chương</h2><div class="voc">${STORY[R.k].voc.map((v) => `<div class="it"><div class="row"><div><span class="zh">${v[0]}</span> <span class="lb">${v[3]}</span><div class="py">${v[1]}</div><div class="vi">${v[2]}</div></div>${sayB(v[0])}</div></div>`).join('')}</div></section>
      <div class="acts"><button class="btn go" id="again">Chơi lại, chọn khác đi</button><button class="btn" id="hm">Đổi vai</button></div></div>`;
    $('#again').addEventListener('click', () => begin(R.k)); $('#hm').addEventListener('click', home); scrollTo(0, 0);
  }
  setPy(); home();
})();
