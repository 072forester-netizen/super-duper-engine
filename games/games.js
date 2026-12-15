/* 華語遊戲 v4.1.0 · Trang trò chơi tiếng Trung, đặt trong /games của web học.
   Dùng chung cài đặt (pinyin, sáng/tối, màu thanh, tốc độ đọc) với web học qua localStorage 'tocfl.v1' (chỉ đọc).
   Từ / điểm ngữ pháp chơi sai được xếp vào hàng đợi 'tocfl.gameMiss'; web học đọc hàng đợi này khi mở
   và đưa các mục đó vào Ôn tập (trạng thái "chưa vững"). Kỷ lục trò chơi lưu ở 'tocfl.games'. */
(function () {
  'use strict';
  const app = document.getElementById('app');
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const mem = {};
  const ls = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return mem[k] || null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { mem[k] = v; } }
  };
  const readJSON = (k, d) => { try { return JSON.parse(ls.get(k)) || d; } catch (e) { return d; } };

  /* ---------- cài đặt dùng chung với web học ---------- */
  const MAIN = readJSON('tocfl.v1', {});
  const SET = Object.assign({ pinyin: true, theme: 'auto', rate: 0.85, tones: true }, MAIN.settings || {});
  const G = readJSON('tocfl.games', {});
  G.pinyin = G.pinyin == null ? SET.pinyin : G.pinyin;
  G.tones = G.tones || { best: 0, lv: 2 };
  G.order = G.order || { best: 0, lv: 'all', done: 0 };
  G.taipei = G.taipei || { stars: {} };
  const saveG = () => ls.set('tocfl.games', JSON.stringify(G));
  function applySettings() {
    const h = document.documentElement;
    h.dataset.theme = 'dark'; // trang trò chơi luôn dùng bảng màu "Đêm hội đèn lồng" (v4.1.0)
    h.classList.toggle('no-pinyin', !G.pinyin);
    h.classList.toggle('tones', !!SET.tones);
    $('#btn-pinyin').setAttribute('aria-pressed', String(!!G.pinyin));
  }
  $('#btn-pinyin').addEventListener('click', () => { G.pinyin = !G.pinyin; saveG(); applySettings(); });

  /* Ghi lỗi để web học đưa vào Ôn tập. v = từ vựng (theo chữ Hán), g = điểm ngữ pháp (id gNN). */
  function miss(entry) {
    const q = readJSON('tocfl.gameMiss', []);
    q.push(Object.assign({ t: Date.now() }, entry));
    ls.set('tocfl.gameMiss', JSON.stringify(q.slice(-200)));
  }

  /* ---------- ký hiệu (cùng nét với bộ ký hiệu của web học) ---------- */
  const ICONS = {
    vol: '<path d="M3.5 10.2c0-.7.5-1.2 1.2-1.2H7l4.1-3.5c.6-.5 1.6-.1 1.6.7v11.6c0 .8-1 1.2-1.6.7L7 15H4.7c-.7 0-1.2-.5-1.2-1.2z"/><path d="M16 9.3a3.8 3.8 0 0 1 0 5.4M18.7 6.7a7.6 7.6 0 0 1 0 10.6"/>',
    back: '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
    next: '<path d="M9.5 5.5 16 12l-6.5 6.5"/>'
  };
  const ic = (n) => `<svg class="ic ic-${n}" viewBox="0 0 24 24" aria-hidden="true"><g class="f">${ICONS[n]}</g></svg>`;
  const sayBtn = (text) => `<button class="say" data-say="${esc(text)}" aria-label="Nghe">${ic('vol')}</button>`;
  const back = (href, label) => `<a class="back" href="${href}">${ic('back')}${esc(label)}</a>`;

  /* ---------- đọc TTS (giọng zh-TW nếu máy có) ---------- */
  let voices = [];
  const loadVoices = () => { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; };
  if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  function speak(text) {
    if (!window.speechSynthesis) return;
    speechSynthesis.cancel();
    const n = (v) => v.lang.replace('_', '-').toLowerCase();
    const v = voices.find((x) => n(x) === 'zh-tw') || voices.find((x) => n(x).startsWith('zh-hant')) || voices.find((x) => n(x).startsWith('zh')) || null;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'zh-TW'; if (v) u.voice = v; u.rate = SET.rate || 0.85;
    speechSynthesis.speak(u);
  }
  app.addEventListener('click', (e) => { const b = e.target.closest('[data-say]'); if (b) speak(b.dataset.say); });

  /* ---------- dữ liệu ---------- */
  const DATA = {};
  async function load() {
    const get = (u) => fetch(u, { cache: 'no-cache' }).then((r) => { if (!r.ok) throw new Error(u); return r.json(); });
    const [g, t] = await Promise.all([get('data/games.json'), get('data/taipei.json')]);
    DATA.tones = g.tones.map(([hz, py, tn, lv, vi]) => ({ hz, py, tn, lv, vi }));
    DATA.sents = g.sentences;
    DATA.scenes = t.scenes;
  }

  /* Màn chơi toàn màn hình (gm-full) bắt đầu ngay dưới thanh trên cùng. */
  function fitFull() { const t = $('.topbar'); document.body.style.setProperty('--tb', (t ? t.offsetHeight : 61) + 'px'); }
  window.addEventListener('resize', fitFull);

  /* ---------- điều hướng ---------- */
  let cleanup = null;
  function route() {
    if (cleanup) { cleanup(); cleanup = null; }
    if (window.speechSynthesis) speechSynthesis.cancel();
    const [name, arg] = location.hash.replace(/^#\/?/, '').split('/');
    const v = { tones: viewTones, order: viewOrder, taipei: viewTaipei }[name] || viewHome;
    v(arg);
    window.scrollTo(0, 0);
  }

  /* ---------- trang chủ ---------- */
  function viewHome() {
    const st = Object.values(G.taipei.stars).reduce((a, b) => a + b, 0);
    app.innerHTML = `
      <div class="gm-hero"><h1 class="gm-logo">華語遊戲</h1><p>Mỗi trò 2–3 phút. Từ và ngữ pháp chơi sai sẽ vào Ôn tập ở web học.</p></div>
      <div class="gm-list">
        ${card('#/tones', '聲', 'Bắt thanh điệu', 'Chữ rơi xuống, chạm đúng thanh trước khi chạm đáy', G.tones.best ? 'Kỷ lục ' + G.tones.best : '', 3)}
        ${card('#/order', '句', 'Xếp câu', 'Bắn gạch chữ lên, xếp thành câu đúng ngữ pháp', G.order.best ? 'Tốt nhất ' + G.order.best + '/8' : '', 1)}
        ${card('#/taipei', '台', 'Một ngày ở Đài Bắc', 'Chọn câu trả lời hợp trong 6 tình huống đời thường', st ? st + '/' + DATA.scenes.length * 3 + ' sao' : '', 0)}
      </div>
      <p class="note gm-foot">Kỷ lục lưu trên máy này. ${window.speechSynthesis ? '' : 'Máy chưa có giọng đọc tiếng Trung nên các nút nghe sẽ im.'}</p>`;
  }
  const card = (href, zh, name, desc, badge, c) => `<a class="card gm-card" href="${href}"><span class="gm-em c${c}">${zh}</span>
    <span class="gm-txt"><b>${esc(name)}</b><span class="note">${esc(desc)}</span></span>${badge ? `<span class="gm-badge">${esc(badge)}</span>` : ''}<span class="go">${ic('next')}</span></a>`;

  /* =====================================================================
     1 · 聲調 Bắt thanh điệu
     Một từ rơi từ trên xuống. Bấm thanh của từng chữ theo thứ tự (1 2 3 4, ˙ = thanh nhẹ).
     Đúng hết → nổ chữ, cộng điểm, chuỗi đúng nhân điểm. Sai hoặc chạm đáy → mất một mạng. Hết 3 mạng là xong.
     ===================================================================== */
  const TMARK = { 1: 'ˉ', 2: 'ˊ', 3: 'ˇ', 4: 'ˋ', 5: '˙' };
  /* Dấu thanh vẽ bằng nét đậm (v4.0.1, người dùng muốn dấu to rõ): 1 ngang, 2 lên, 3 chữ V, 4 xuống, nhẹ = chấm. */
  const TPATH = { 1: '<path d="M8 24H40"/>', 2: '<path d="M11 37L37 11"/>', 3: '<path d="M9 13L24 35L39 13"/>', 4: '<path d="M11 11L37 37"/>', 5: '<circle cx="24" cy="24" r="6.5" fill="currentColor" stroke="none"/>' };
  const tmark = (t) => `<svg class="tm t${t}" viewBox="0 0 48 48" aria-hidden="true">${TPATH[t]}</svg>`;
  const keyFace = (t) => (G.tones.keys === 'num' ? `<b class="${t === 5 ? 'zh' : ''}">${t === 5 ? '輕' : t}</b>` : tmark(t));
  const LV_NAME = { 1: 'Cấp 1', 2: 'Cấp 2', 3: 'Cấp 3', 4: 'Cấp 4' };
  function viewTones() {
    const lv = G.tones.lv || 2;
    app.innerHTML = `${back('#/', 'Trò chơi')}<h1><span class="gm-h">聲調</span> Bắt thanh điệu</h1>
      <p class="sub">Bấm thanh của từng chữ theo thứ tự trước khi chữ rơi chạm đáy.</p>
      <div class="card">
        <div class="gm-row"><span>Độ khó</span><div class="seg" id="tn-lv">${[1, 2, 3, 4].map((n) => `<button data-lv="${n}" class="${n === lv ? 'on' : ''}">${LV_NAME[n]}</button>`).join('')}</div></div>
        <div class="gm-row mt-2"><span>Phím hiện</span><div class="seg" id="tn-keys">${[['mark', 'Dấu thanh'], ['num', 'Số']].map(([k, l]) => `<button data-k="${k}" class="${(G.tones.keys || 'mark') === k ? 'on' : ''}">${l}</button>`).join('')}</div></div>
        <p class="note">Cấp theo danh sách từ chính thức TOCFL (cấp 1–2 ≈ A, cấp 3–4 ≈ B1). Phím: thanh 1 và 2 bên trái, thanh nhẹ ở giữa, thanh 3 và 4 bên phải. Trên máy tính bấm phím số 1–5.</p>
        <div class="btns"><button class="btn primary" id="tn-go">Bắt đầu</button></div>
        ${G.tones.best ? `<p class="note ta-c">Kỷ lục: <b>${G.tones.best}</b> điểm</p>` : ''}
      </div>`;
    $('#tn-lv').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      G.tones.lv = +b.dataset.lv; saveG();
      $$('#tn-lv button').forEach((x) => x.classList.toggle('on', x === b));
    });
    $('#tn-keys').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      G.tones.keys = b.dataset.k; saveG();
      $$('#tn-keys button').forEach((x) => x.classList.toggle('on', x === b));
    });
    $('#tn-go').addEventListener('click', () => playTones(G.tones.lv || 2));
  }

  function playTones(lv) {
    const pool = shuffle(DATA.tones.filter((w) => w.lv <= lv && w.hz.length <= 3 && (w.lv === lv || Math.random() < 0.35)));
    let i = 0, score = 0, combo = 0, lives = 3, done = 0, cur = null, pos = 0, last = 0, raf = 0, over = false, pause = 0;
    const missed = [];
    app.innerHTML = `<div class="gm-full tn-full">
      <div class="gm-hud"><span class="gm-lives" id="tn-lives"></span><span>Chuỗi <b id="tn-combo">0</b></span><span>Điểm <b id="tn-score">0</b></span><button class="btn small" id="tn-stop">Dừng</button></div>
      <div class="tn-stage" id="tn-stage"><div class="tn-floor3d"></div><div class="tn-line"></div>
        <div class="tn-word" id="tn-word"><div class="tn-hz" id="tn-hz"></div><div class="tn-slots" id="tn-slots"></div></div><div class="tn-flash" id="tn-flash"></div></div>
      <div class="tn-pad" id="tn-pad">${[1, 2, 5, 3, 4].map((t) => `<button class="tn-key k${t} t${t}" data-t="${t}" aria-label="${t === 5 ? 'Thanh nhẹ' : 'Thanh ' + t}">${keyFace(t)}</button>`).join('')}</div>
    </div>`;
    fitFull();
    const stage = $('#tn-stage'), word = $('#tn-word');
    const lifeHTML = () => { $('#tn-lives').innerHTML = [0, 1, 2].map((k) => `<i class="${k < lives ? 'on' : ''}"></i>`).join(''); };
    lifeHTML();
    const speed = () => 0.012 + Math.min(done, 40) * 0.0003 + (lv - 1) * 0.001; // % chiều cao mỗi ms: lúc đầu ~8 giây mới chạm đáy, sau 40 từ còn ~4 giây
    function next() {
      if (i >= pool.length) i = 0;
      cur = { w: pool[i++], k: 0 };
      pos = 0; word.style.transform = 'translateY(0)';
      $('#tn-hz').textContent = cur.w.hz;
      $('#tn-slots').innerHTML = cur.w.hz.split('').map(() => '<i></i>').join('');
      word.classList.remove('pop', 'hit');
      word.style.setProperty('--x', (6 + Math.random() * 40).toFixed(1) + '%');
    }
    function flash(html) { const f = $('#tn-flash'); f.className = 'tn-flash show'; f.innerHTML = html; }
    // chữ và dấu tô màu theo thanh đúng của từng chữ
    const toneHz = (w) => w.hz.split('').map((c, k) => `<span class="t${w.tn[k]}">${esc(c)}</span>`).join('');
    const toneMarks = (w) => w.tn.split('').map((t) => tmark(+t)).join('');
    function reveal() { $('#tn-hz').innerHTML = toneHz(cur.w); }
    const TN = { 1: 'thanh 1', 2: 'thanh 2', 3: 'thanh 3', 4: 'thanh 4', 5: 'thanh nhẹ' };
    const why = (t, want) => 'Bạn chọn ' + TN[t] + ', đúng là ' + TN[want] + '.';
    function loseLife(why) {
      lives--; combo = 0; lifeHTML(); $('#tn-combo').textContent = 0;
      const w = cur.w;
      if (!missed.find((m) => m.hz === w.hz)) { missed.push(w); miss({ k: 'v', hz: w.hz, py: w.py, vi: w.vi, issue: 'Sai thanh điệu (trò Bắt thanh điệu)' }); }
      reveal();
      flash(`<span class="tn-fl"><span class="zh">${toneHz(w)}</span><span class="tn-ms">${toneMarks(w)}</span></span><span class="tn-py">${esc(w.py)}</span><span class="note">${esc(why)}</span>`);
      word.classList.add('hit');
      pause = 1100;
      if (lives <= 0) { over = true; setTimeout(finish, 900); }
    }
    function press(t) {
      if (!cur || pause > 0 || over) return;
      const k = $(`#tn-pad [data-t="${t}"]`); k.classList.add('down'); setTimeout(() => k.classList.remove('down'), 120);
      const want = +cur.w.tn[cur.k];
      const slot = $$('#tn-slots i')[cur.k];
      slot.innerHTML = tmark(t); slot.className = 'on';
      if (t !== want) { slot.classList.add('x'); loseLife(why(t, want)); return; }
      cur.k++;
      if (cur.k >= cur.w.hz.length) {
        combo++; done++;
        const gain = 10 * cur.w.hz.length * Math.min(1 + Math.floor(combo / 5), 4);
        score += gain;
        $('#tn-score').textContent = score; $('#tn-combo').textContent = combo;
        reveal(); word.classList.add('pop');
        flash(`<span class="tn-fl"><span class="zh">${toneHz(cur.w)}</span><span class="tn-ms">${toneMarks(cur.w)}</span></span><span class="tn-py">${esc(cur.w.py)}</span><span class="note">${esc(cur.w.vi || '')} · +${gain}</span>`);
        if (combo % 5 === 0 && combo) stage.classList.add('fire'); else stage.classList.remove('fire');
        pause = 520;
      }
    }
    function loop(ts) {
      if (over) return;
      const dt = last ? Math.min(ts - last, 50) : 0; last = ts;
      if (pause > 0) {
        pause -= dt;
        if (pause <= 0) { $('#tn-flash').className = 'tn-flash'; if (!over) next(); }
      } else if (cur) {
        pos += speed() * dt;
        word.style.transform = `translateY(${(pos / 100 * Math.max(0, stage.clientHeight - word.offsetHeight - 8)).toFixed(1)}px)`;
        if (pos >= 100) loseLife('Chữ chạm đáy.');
      }
      raf = requestAnimationFrame(loop);
    }
    const onKey = (e) => { if (/^[1-5]$/.test(e.key)) press(+e.key); };
    $('#tn-pad').addEventListener('pointerdown', (e) => { const b = e.target.closest('[data-t]'); if (b) { e.preventDefault(); press(+b.dataset.t); } });
    document.addEventListener('keydown', onKey);
    $('#tn-stop').addEventListener('click', () => { over = true; finish(); });
    cleanup = () => { over = true; cancelAnimationFrame(raf); document.removeEventListener('keydown', onKey); };
    next(); raf = requestAnimationFrame(loop);

    function finish() {
      if (cleanup) { cleanup(); cleanup = null; }
      const prev = G.tones.best || 0, rec = score > prev;
      if (rec) G.tones.best = score;
      G.tones.runs = (G.tones.runs || 0) + 1; saveG();
      app.innerHTML = `${back('#/', 'Trò chơi')}<h1><span class="gm-h">聲調</span> Kết quả</h1>
        <div class="card ta-c"><div class="gm-big">${score}</div><p class="note">${done} từ đúng · ${rec ? (prev ? 'Phá kỷ lục cũ ' + prev + '!' : 'Kỷ lục đầu tiên!') : 'Kỷ lục: ' + G.tones.best}</p>
          <div class="btns"><button class="btn primary" id="tn-again">Chơi lại</button><a class="btn" href="#/">Trò khác</a></div></div>
        ${missed.length ? `<h2>Từ cần ôn</h2><div class="card">${missed.map((w) => `<div class="exr"><div class="exr-t"><div class="zh exr-zh">${esc(w.hz)}</div><div class="py-line">${esc(w.py)}</div>${w.vi ? `<div class="note">${esc(w.vi)}</div>` : ''}</div>${sayBtn(w.hz)}</div>`).join('')}
          <p class="note">Đã gửi ${missed.length} từ này sang Ôn tập của web học.</p></div>` : ''}`;
      $('#tn-again').addEventListener('click', () => playTones(lv));
      if (rec && window.RW) RW.celebrate(done, Math.max(done, 1), 'Kỷ lục mới!', score + ' điểm thanh điệu.');
    }
  }

  /* =====================================================================
     3 · 排句 Xếp câu
     8 câu mỗi lượt, lấy từ câu ví dụ của các điểm ngữ pháp. Bấm mảnh để đưa lên dòng trả lời, bấm lại để gỡ.
     Sai → hiện câu đúng và ghi điểm ngữ pháp đó vào Ôn tập.
     ===================================================================== */
  const LVS = ['A1', 'A2', 'B1', 'B2'];
  function viewOrder() {
    const lv = G.order.lv || 'all';
    app.innerHTML = `${back('#/', 'Trò chơi')}<h1><span class="gm-h">排句</span> Xếp câu</h1>
      <p class="sub">Sắp các mảnh từ thành câu đúng. Mỗi lượt 8 câu.</p>
      <div class="card">
        <div class="gm-row"><span>Cấp ngữ pháp</span><div class="seg" id="or-lv">${['all'].concat(LVS).map((n) => `<button data-lv="${n}" class="${n === lv ? 'on' : ''}">${n === 'all' ? 'Tất cả' : n}</button>`).join('')}</div></div>
        <p class="note">${DATA.sents.length} câu từ ${new Set(DATA.sents.map((s) => s.g)).size} điểm ngữ pháp. Câu nào sai, điểm ngữ pháp đó sẽ vào Ôn tập.</p>
        <div class="btns"><button class="btn primary" id="or-go">Bắt đầu</button></div>
        ${G.order.best ? `<p class="note ta-c">Tốt nhất: <b>${G.order.best}</b>/8 câu</p>` : ''}
      </div>`;
    $('#or-lv').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      G.order.lv = b.dataset.lv; saveG();
      $$('#or-lv button').forEach((x) => x.classList.toggle('on', x === b));
    });
    $('#or-go').addEventListener('click', () => playOrder(G.order.lv || 'all'));
  }

  function playOrder(lv) {
    let pool = DATA.sents.filter((s) => lv === 'all' || s.lv === lv);
    // mỗi điểm ngữ pháp tối đa 1 câu mỗi lượt cho đa dạng
    const seen = new Set();
    const qs = shuffle(pool).filter((s) => (seen.has(s.g) ? false : seen.add(s.g))).slice(0, 8);
    let n = 0, right = 0;
    const wrong = [];
    function show() {
      const s = qs[n];
      let bag = shuffle(s.tiles.map((t, k) => ({ k, zh: t[0], py: k ? t[1] : t[1].charAt(0).toLowerCase() + t[1].slice(1) }))); // mảnh đầu câu không lộ chữ hoa
      // tránh trường hợp xáo xong vẫn đúng thứ tự
      if (bag.map((t) => t.zh).join('') === s.tiles.map((t) => t[0]).join('') && bag.length > 1) bag.push(bag.shift());
      const ans = [];
      let done = false;
      app.innerHTML = `<div class="gm-full or-full">
        <div class="gm-hud"><span>Câu <b>${n + 1}</b>/${qs.length}</span><span>Đúng <b>${right}</b></span><button class="btn small" id="or-stop">Dừng</button></div>
        <div class="card or-q" id="or-q"><p class="or-vi">${esc(s.vi)}</p><p class="note">${esc(s.lv)} · ${esc(s.pat)}</p></div>
        <div class="or-well" id="or-well"></div>
        <div class="or-bag" id="or-bag"></div>
        <div class="or-acts" id="or-acts"><button class="btn" id="or-clear">Xóa hết</button><button class="btn primary" id="or-check" disabled>Kiểm tra</button></div>
      </div>`;
      fitFull();
      $('#or-stop').addEventListener('click', viewOrder);
      // màu gạch cố định theo mảnh (không theo chỗ đứng) để gạch giữ màu khi bay lên/rơi xuống
      const tile = (t, where) => `<button class="or-tile c${t.k % 4}" data-i="${t.k}" data-w="${where}"><span class="zh">${esc(t.zh)}</span><span class="py-line">${esc(t.py)}</span></button>`;
      function draw() {
        $('#or-well').innerHTML = ans.length ? ans.map((t) => tile(t, 'a')).join('') + `<span class="or-end">${esc(s.end)}</span>` : '<span class="or-hint">Bấm mảnh bên dưới, gạch sẽ bắn lên và xếp theo thứ tự câu</span>';
        $('#or-bag').innerHTML = bag.map((t) => tile(t, 'b')).join('');
        $('#or-check').disabled = bag.length > 0;
      }
      draw();
      /* Gạch bay: nhớ chỗ cũ, vẽ lại, rồi cho gạch ở chỗ mới bay từ chỗ cũ tới (bắn lên thì vượt quá một chút rồi đáp xuống). */
      function fly(id, from, up) {
        const el = $(`.or-tile[data-i="${id}"]`); if (!el || !el.animate) return;
        const to = el.getBoundingClientRect();
        const dx = from.left - to.left, dy = from.top - to.top;
        el.animate(up
          ? [{ transform: `translate(${dx}px,${dy}px) scale(.9) rotate(-6deg)` }, { transform: 'translate(0,-14px) scale(1.08) rotate(2deg)', offset: .7 }, { transform: 'none' }]
          : [{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'translate(0,6px)', offset: .8 }, { transform: 'none' }],
        { duration: up ? 380 : 280, easing: 'cubic-bezier(.2,.8,.25,1)' });
        if (up) setTimeout(() => { const w = $('#or-well'); if (w) { w.classList.remove('thud'); void w.offsetWidth; w.classList.add('thud'); } }, 300);
      }
      const move = (e) => {
        const b = e.target.closest('.or-tile'); if (!b || done) return;
        const up = b.dataset.w === 'b';
        const from = up ? bag : ans, to = up ? ans : bag;
        const idx = from.findIndex((t) => String(t.k) === b.dataset.i);
        const r = b.getBoundingClientRect();
        to.push(from.splice(idx, 1)[0]); draw(); fly(b.dataset.i, r, up);
      };
      $('#or-well').addEventListener('click', move);
      $('#or-bag').addEventListener('click', move);
      $('#or-clear').addEventListener('click', () => { if (done) return; while (ans.length) bag.push(ans.shift()); draw(); });
      $('#or-check').addEventListener('click', () => {
        if (done) return; done = true;
        const ok = ans.map((t) => t.zh).join('') === s.tiles.map((t) => t[0]).join('');
        if (ok) right++; else { wrong.push(s); miss({ k: 'g', id: s.g, issue: 'Xếp sai câu: ' + s.zh }); }
        $('#or-well').classList.add(ok ? 'right' : 'wrong');
        // khung đáp án thay chỗ đống mảnh, nút "Câu tiếp" vẫn ở dưới cùng
        $('#or-bag').outerHTML = `<div class="card or-out ${ok ? 'ok' : 'bad'}"><b>${ok ? 'Đúng rồi!' : 'Chưa đúng. Câu đúng là:'}</b>
          <div class="exr"><div class="exr-t"><div class="zh exr-zh">${esc(s.zh)}</div><div class="py-line">${esc(s.tiles.map((t) => t[1]).join(' '))}</div><div class="note">${esc(s.t)}</div></div>${sayBtn(s.zh)}</div></div>`;
        $('#or-acts').innerHTML = `<button class="btn primary" id="or-next">${n + 1 < qs.length ? 'Câu tiếp' : 'Xem kết quả'}</button>`;
        if (ok) speak(s.zh);
        $('#or-next').addEventListener('click', () => { n++; if (n < qs.length) show(); else finish(); });
      });
    }
    function finish() {
      const prev = G.order.best || 0;
      if (right > prev) G.order.best = right;
      G.order.done = (G.order.done || 0) + 1; saveG();
      app.innerHTML = `${back('#/', 'Trò chơi')}<h1><span class="gm-h">排句</span> Kết quả</h1>
        <div class="card ta-c"><div class="gm-big">${right}/${qs.length}</div><p class="note">${right === qs.length ? 'Trọn vẹn!' : 'Tốt nhất: ' + G.order.best + '/8'}</p>
          <div class="btns"><button class="btn primary" id="or-again">Lượt mới</button><a class="btn" href="#/">Trò khác</a></div></div>
        ${wrong.length ? `<h2>Ngữ pháp cần ôn</h2><div class="card">${wrong.map((s) => `<div class="exr"><div class="exr-t"><div class="zh exr-zh">${esc(s.zh)}</div><div class="note">${esc(s.t)}</div></div>${sayBtn(s.zh)}</div>`).join('')}
          <p class="note">Đã gửi ${wrong.length} điểm ngữ pháp sang Ôn tập của web học.</p></div>` : ''}`;
      $('#or-again').addEventListener('click', () => playOrder(lv));
      if (right === qs.length && window.RW) RW.celebrate(right, qs.length, '好棒!', 'Xếp đúng cả ' + qs.length + ' câu.');
    }
    show();
  }

  /* =====================================================================
     6 · 台北一日 Một ngày ở Đài Bắc
     6 tình huống từ sáng tới tối. Mỗi lượt chọn 1 trong 3 câu trả lời; sai thì xem giải thích rồi đi tiếp.
     Sao: 0 lỗi = 3 sao, 1 lỗi = 2 sao, từ 2 lỗi = 1 sao.
     ===================================================================== */
  function viewTaipei(id) {
    const sc = DATA.scenes.find((s) => s.id === id);
    if (sc) return playScene(sc);
    app.innerHTML = `${back('#/', 'Trò chơi')}<h1><span class="gm-h">台北一日</span> Một ngày ở Đài Bắc</h1>
      <p class="sub">Sáu tình huống từ sáng tới tối. Chọn câu trả lời tự nhiên nhất.</p>
      <div class="tp-day">${DATA.scenes.map((s) => {
        const st = G.taipei.stars[s.id] || 0;
        return `<a class="card tp-stop" href="#/taipei/${s.id}"><span class="tp-time">${esc(s.time)}</span><span class="gm-em c${DATA.scenes.indexOf(s) % 4}">${esc(s.place)}</span>
          <span class="gm-txt"><b><span class="zh">${esc(s.zh)}</span> · ${esc(s.vi)}</b><span class="note">${esc(s.lv)} · ${s.turns.length} lượt thoại</span></span>
          <span class="tp-stars" aria-label="${st} sao">${[1, 2, 3].map((k) => `<i class="${k <= st ? 'on' : ''}"></i>`).join('')}</span></a>`;
      }).join('')}</div>`;
  }

  function playScene(sc) {
    let t = 0, errs = 0;
    app.innerHTML = `${back('#/taipei', 'Một ngày ở Đài Bắc')}<h1><span class="gm-h">${esc(sc.place)}</span> ${esc(sc.vi)}</h1>
      <p class="sub"><span class="zh">${esc(sc.zh)}</span> · ${esc(sc.time)} · nói chuyện với ${esc(sc.who)}</p>
      <div class="tp-chat" id="tp-chat"></div><div id="tp-ask"></div>`;
    const chat = $('#tp-chat');
    const bubble = (who, l, cls) => `<div class="tp-b ${cls}"><div class="tp-who">${esc(who)}</div>
      <div class="exr"><div class="exr-t"><div class="zh exr-zh">${esc(l.zh)}</div><div class="py-line">${esc(l.py)}</div>
      <details class="tp-vi"><summary class="note">Nghĩa</summary><div class="note">${esc(l.vi)}</div></details></div>${sayBtn(l.zh)}</div></div>`;
    function turn() {
      const tu = sc.turns[t];
      chat.insertAdjacentHTML('beforeend', bubble(sc.who, tu.npc, 'npc'));
      speak(tu.npc.zh);
      const opts = shuffle(tu.opts);
      $('#tp-ask').innerHTML = `<p class="note">Bạn trả lời (${t + 1}/${sc.turns.length}):</p><div class="opts">${opts.map((o, k) => `<button class="opt tp-opt" data-k="${k}"><span class="zh">${esc(o.zh)}</span><span class="py-line">${esc(o.py)}</span></button>`).join('')}</div>`;
      let lock = false;
      $$('#tp-ask .opt').forEach((b) => b.addEventListener('click', () => {
        if (lock) return; lock = true;
        const o = opts[+b.dataset.k], good = opts.find((x) => x.ok);
        b.classList.add(o.ok ? 'right' : 'wrong');
        if (!o.ok) { errs++; $$('#tp-ask .opt').find((x) => opts[+x.dataset.k].ok).classList.add('right'); }
        $('#tp-ask').insertAdjacentHTML('beforeend', `<div class="card tp-why ${o.ok ? 'ok' : 'bad'}"><b>${o.ok ? 'Hay lắm!' : 'Chưa hợp.'}</b> ${esc(o.why)}
          ${o.ok ? '' : `<p class="note">Nên nói: <span class="zh">${esc(good.zh)}</span>. ${esc(good.why)}</p>`}
          <div class="btns"><button class="btn primary" id="tp-next">${t + 1 < sc.turns.length ? 'Tiếp' : 'Xong'}</button></div></div>`);
        $('#tp-next').addEventListener('click', () => {
          chat.insertAdjacentHTML('beforeend', bubble('Bạn', good, 'me'));
          t++;
          if (t < sc.turns.length) turn(); else finish();
          const last = chat.lastElementChild; if (last) last.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        });
        $('#tp-next').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }));
    }
    function finish() {
      const stars = errs === 0 ? 3 : errs === 1 ? 2 : 1;
      const prev = G.taipei.stars[sc.id] || 0;
      if (stars > prev) G.taipei.stars[sc.id] = stars;
      saveG();
      const i = DATA.scenes.indexOf(sc), nx = DATA.scenes[i + 1];
      $('#tp-ask').innerHTML = `<div class="card ta-c"><div class="tp-stars big">${[1, 2, 3].map((k) => `<i class="${k <= stars ? 'on' : ''}"></i>`).join('')}</div>
        <p class="note">${errs ? errs + ' câu chưa hợp. Chơi lại để lấy đủ 3 sao.' : 'Không sai câu nào!'}</p>
        <div class="btns">${nx ? `<a class="btn primary" href="#/taipei/${nx.id}">Tiếp: ${esc(nx.vi)}</a>` : ''}<a class="btn" href="#/taipei">Cả ngày</a></div></div>`;
      if (stars === 3 && window.RW) RW.celebrate(sc.turns.length, sc.turns.length, '好棒!', 'Trọn vẹn ' + sc.vi.toLowerCase() + '.');
    }
    turn();
  }

  /* ---------- khởi động ---------- */
  applySettings();
  window.addEventListener('hashchange', route);
  load().then(route).catch((e) => {
    app.innerHTML = `<div class="card"><p><b>LỖI:</b> Không Tải Được Trò Chơi.</p><p class="note">Kiểm tra mạng rồi tải lại trang. (${esc(e.message)})</p></div>`;
  });
})();
