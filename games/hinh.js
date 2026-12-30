/* =====================================================================
   象 Bộ thủ bằng hình (2.48.0; ForesterX 2026-12-30: "lập một trang về tạo hình ảnh, sinh động của từng bộ thủ")
   Mỗi bộ trong 214 bộ có một hình cử động; mở một bộ thì hình mờ đi, chữ viết theo đúng thứ tự nét đè lên chính hình đó.
   Hình tự vẽ ở tools/hinh/*.txt, sinh ra data/hinh.json bằng tools/build_hinh.py. Không điểm, không lưu gì.
   games.js gọi Hinh(K) và đưa sang các hàm dùng chung.
   ===================================================================== */
window.Hinh = (K) => {
  'use strict';
  const { $, $$, app, esc, back, sayBtn } = K;
  let D = null, loading = null;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const load = () => loading || (loading = K.get('data/hinh.json').then((d) => { D = d; }).catch((e) => { loading = null; throw e; }));

  /* Nền: trời trên, đất dưới. [màu trên, màu dưới, y mặt đất (200 = không có), màu đất] */
  const BG = {
    sky: ['#aee0ff', '#eaf8ff', 158, '#8fd6a0'], field: ['#c9ecff', '#fdf6dc', 146, '#a9d67f'], night: ['#16244d', '#3d4f8f', 164, '#1d2c57'],
    sea: ['#bfe9ff', '#58b8ee', 200, ''], room: ['#fff0d6', '#ffe2ba', 158, '#d9a871'], paper: ['#fdf7ea', '#f3e7cd', 200, ''],
    mint: ['#d8f7ea', '#a9e5cf', 200, ''], peach: ['#ffe6d8', '#ffc3ac', 200, ''], lilac: ['#ece4ff', '#c8b8f7', 200, ''],
    dusk: ['#5d5aa6', '#ffb68a', 156, '#6b5a7d'], ice: ['#dff4ff', '#a7d5f2', 200, ''], sand: ['#cdeefd', '#fff3d3', 140, '#ecd095'],
    cave: ['#3b3a55', '#55516f', 162, '#2c2b42'], rain: ['#8ba3c4', '#c4d3e4', 162, '#7e9c86'], gold: ['#fff3c4', '#ffd470', 200, ''], rose: ['#ffe3ea', '#ffb8c9', 200, '']
  };
  function defs() {
    if ($('#hinh-defs')) return;
    document.body.insertAdjacentHTML('beforeend', `<svg id="hinh-defs" aria-hidden="true"><defs>${Object.entries(BG).map(([k, [a, b]]) => `<linearGradient id="hb-${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join('')}</defs></svg>`);
  }
  const scene = (d) => {
    const [, , y, g] = BG[d.bg] || BG.paper;
    return `<rect width="200" height="200" fill="url(#hb-${d.bg})"/>${y < 200 ? `<path fill="${g}" d="M0 ${y + 4}Q60 ${y - 8} 110 ${y}T200 ${y}V200H0Z"/>` : ''}${d.svg}`;
  };
  const pic = (n) => (D && D[n] ? (defs(), `<svg class="hx" viewBox="0 0 200 200" aria-hidden="true">${scene(D[n])}</svg>`) : '');

  // chỉ hình đang nằm trong màn hình mới cử động
  let io = null;
  const watch = (els) => {
    if (io) io.disconnect();
    io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('run', e.isIntersecting)), { rootMargin: '40px' });
    els.forEach((el) => io.observe(el));
  };

  const NHOM = [['troi', 'Trời đất'], ['nuoc', 'Sông núi'], ['cay', 'Cây cỏ'], ['thu', 'Con vật'], ['nguoi', 'Con người'], ['mat', 'Khuôn mặt'], ['tay', 'Tay chân'], ['an', 'Ăn uống'], ['nha', 'Nhà cửa'], ['do', 'Đồ dùng'], ['mac', 'Vải áo'], ['dong', 'Hành động'], ['y', 'Ý niệm'], ['mau', 'Màu sắc'], ['so', 'Con số'], ['net', 'Nét cơ bản']];
  const S = { f: 'all', q: '', at: 0, y: 0 };
  const main = (n) => K.main(n), R = (n) => K.rad()[n];
  const bare = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  const order = () => NHOM.flatMap(([k]) => Object.keys(D).filter((n) => D[n].t === k).map(Number));
  const found = () => {
    const q = bare(S.q.trim());
    return order().filter((n) => (S.f === 'all' || D[n].t === S.f) && (!q || String(n) === q || R(n).zh.includes(S.q.trim()) || (' ' + bare(R(n).hv + ' ' + R(n).vi)).includes(' ' + q) || bare(R(n).py).startsWith(q)));
  };
  const tile = (n) => `<a class="hx-t" href="#/hinh/${n}" data-n="${n}">${pic(n)}<span class="hx-c"><span class="zh no-tone">${esc(main(n))}</span><span><b>${esc(R(n).hv)}</b><small>${esc(R(n).vi)}</small></span></span></a>`;

  function grid() {
    const ns = found(), box = $('#hx-list'); if (!box) return;
    box.innerHTML = ns.length ? NHOM.map(([k, t]) => { const a = ns.filter((n) => D[n].t === k); return a.length ? `<section><h2>${t} <small>${a.length}</small></h2><div class="hx-g">${a.map(tile).join('')}</div></section>` : ''; }).join('')
      : '<p class="note">Không có bộ nào khớp. Thử gõ âm Hán Việt, nghĩa, pinyin hoặc chữ Hán.</p>';
    watch($$('.hx-t', box));
  }
  function list() {
    app.innerHTML = `${back(K.from(), K.from() === '#/' ? 'Trò chơi' : 'Học bộ thủ')}
      <div class="pg pg-hinh"><div><h1>Bộ thủ bằng hình</h1><p class="note">Chạm một hình để coi nó biến thành chữ.</p></div>
        <input class="hx-q" id="hx-q" type="search" placeholder="Tìm: thủy, nước, shuǐ, 水…" aria-label="Tìm bộ thủ" autocomplete="off" value="${esc(S.q)}">
        <div class="gm-picks hx-f" id="hx-f">${[['all', 'Tất cả']].concat(NHOM).map(([k, t]) => `<button class="gm-pick${S.f === k ? ' on' : ''}" type="button" data-k="${k}" aria-pressed="${S.f === k}">${t}</button>`).join('')}</div>
        <div id="hx-list"></div></div>`;
    grid();
    $('#hx-q').addEventListener('input', (e) => { S.q = e.target.value; grid(); });
    $('#hx-f').addEventListener('click', (e) => {
      const b = e.target.closest('.gm-pick'); if (!b) return; K.sfx('tap'); S.f = b.dataset.k;
      $$('.gm-pick', $('#hx-f')).forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); grid();
    });
    $('#hx-list').addEventListener('click', (e) => { if (e.target.closest('.hx-t')) { S.y = window.scrollY; K.sfx('open'); } });
    if (S.y) { const y = S.y; S.y = 0; requestAnimationFrame(() => window.scrollTo(0, y)); }
  }

  /* ---------- Một bộ: hình → chữ ---------- */
  const ink = (d) => {
    const step = Math.min(320, 1800 / d.net.length);
    return `<g transform="translate(14 158) scale(.168 -.168)"><defs>${d.net.map(([o], i) => `<clipPath id="hx-c${i}"><path d="${o}"/></clipPath>`).join('')}</defs>
      ${d.net.map(([o]) => `<path class="hx-halo" d="${o}"/>`).join('')}${d.net.map(([, m], i) => `<g clip-path="url(#hx-c${i})"><path class="hx-ink" pathLength="1" d="${m}" style="animation-delay:${Math.round(i * step)}ms;animation-duration:${Math.round(step * 1.5)}ms"/></g>`).join('')}</g>`;
  };
  function one(n) {
    const d = D[n], r = R(n), PH = [['pic', 'Hình'], ['now', 'Chữ']];
    const seq = found().includes(n) ? found() : order(), i = seq.indexOf(n), go = (k) => seq[(i + k + seq.length) % seq.length];
    const step = (k, t) => `<a class="btn" id="hx-${k < 0 ? 'prev' : 'next'}" href="#/hinh/${go(k)}"><span>${t}</span> <span class="zh no-tone">${esc(main(go(k)))}</span></a>`;
    defs();
    app.innerHTML = `${back('#/hinh', 'Bộ thủ bằng hình')}
      <div class="pg pg-hx1"><section class="hx-left"><div class="hx-stage run" id="hx-stage" data-ph="pic" role="img" aria-label="Hình bộ ${esc(r.hv)}: ${esc(r.vi)}"><svg class="hx" viewBox="0 0 200 200" aria-hidden="true">${scene(d)}
          <rect class="hx-dim" width="200" height="200"/><g class="hx-now">${ink(d)}</g></svg></div>
        <div class="hx-ph" id="hx-ph">${PH.map(([k, t]) => `<button class="gm-pick" type="button" data-k="${k}">${t}</button>`).join('')}</div>
        <div class="hx-nav">${step(-1, 'Trước')}${step(1, 'Tiếp')}</div></section>
      <section class="card hx-info"><div class="hx-h"><span class="zh no-tone">${esc(main(n))}</span><div><h1>${esc(r.hv[0].toUpperCase() + r.hv.slice(1))}</h1><p>${r.py ? `<span class="pt-py">${esc(r.py)}</span> · ` : ''}${esc(r.vi)}</p></div>${sayBtn(main(n))}</div>
        <p class="hx-y"><b>${d.meo ? 'Mẹo nhớ' : 'Gốc chữ'}</b>${esc(d.y)}</p>
        ${K.vars(n)}${K.alt(n) ? `<div${r.var ? ' class="pc-hide"' : ''}><p class="hx-y"><b>Khi làm bộ phận</b><span class="zh no-tone">${esc(K.alt(n))}</span></p></div>` : ''}
        ${K.ex(n)}<p class="note">Bộ số ${n} · ${r.st} nét</p></section></div>`;
    const st = $('#hx-stage'), sv = $('.hx', st);
    let t = 0;
    const show = (k, auto) => {
      clearTimeout(t);
      st.dataset.ph = k; sv.classList.remove('wr'); void sv.getBoundingClientRect(); sv.classList.add('wr'); // viết lại từ nét đầu
      $$('.gm-pick', $('#hx-ph')).forEach((b) => { b.classList.toggle('on', b.dataset.k === k); b.setAttribute('aria-pressed', b.dataset.k === k); });
      if (auto && k === 'pic') t = setTimeout(() => { if (st.isConnected) show('now'); }, 2600);
    };
    show(still() ? 'now' : 'pic', !still());
    $('#hx-ph').addEventListener('click', (e) => { const b = e.target.closest('.gm-pick'); if (b) { K.sfx('tap'); show(b.dataset.k); } });
    st.addEventListener('click', () => { K.sfx('tap'); show('pic', true); });
    // vuốt ngang trên hình để sang bộ kế
    let x0 = null, y0 = 0;
    st.addEventListener('touchstart', (e) => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive: true });
    st.addEventListener('touchend', (e) => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 48 && Math.abs(dx) > 2 * Math.abs(dy)) { e.preventDefault(); location.replace('#/hinh/' + go(dx < 0 ? 1 : -1)); } });
    $$('.hx-nav a').forEach((a) => a.addEventListener('click', (e) => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); K.sfx('tap'); location.replace(a.getAttribute('href')); })); // nút Back của máy về thẳng danh sách
    const key = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); $(e.key === 'ArrowLeft' ? '#hx-prev' : '#hx-next').click(); }
    };
    document.addEventListener('keydown', key);
    K.onLeave(() => { clearTimeout(t); document.removeEventListener('keydown', key); });
  }

  function view(arg) {
    const here = location.hash;
    if (!D) {
      app.innerHTML = `${back('#/', 'Trò chơi')}<div class="pg"><p class="note" role="status">Đang tải hình…</p></div>`;
      load().then(() => { if (location.hash === here) view(arg); }).catch(() => { if (location.hash === here) $('.pg', app).innerHTML = '<p>Chưa tải được hình. Kiểm tra mạng rồi mở lại trang này nha.</p>'; });
      return;
    }
    if (arg && D[arg] && R(arg)) one(+arg); else list();
  }
  return { view, pic, load, order };
};
