/* =====================================================================
   象 Bộ thủ bằng hình (2.48.0; ForesterX 2026-12-30: "lập một trang về tạo hình ảnh, sinh động của từng bộ thủ")
   Mỗi bộ trong 214 bộ có một hình cử động; mở một bộ thì hình mờ đi, rồi đường nét của hình uốn thành nét chữ (các bộ hay gặp), hoặc chữ viết theo thứ tự nét đè lên hình.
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
  /* Sáng tối (2.50.0): hình có d.s thì mảng tô chuyển từ màu sáng hơn sang màu đậm hơn; tranh có vệt sáng ở góc trên và tối nhẹ ở dưới.
     Bảng màu trùng MAU trong tools/build_hinh.py. Dùng chuyển sắc chứ không dùng filter để máy yếu vẫn mượt. */
  const MAU = { r: '#ef5b57', o: '#ff9b42', y: '#ffd35c', g: '#62c987', G: '#2f8f63', b: '#5db2f7', B: '#2c69c4', t: '#4fd0c2', p: '#a58bf5', k: '#ff9dbb', w: '#fbf8ef', s: '#ffd0a8', S: '#e39f70', n: '#b57a49', N: '#74492b', x: '#a3b2c7', X: '#5c6c86', K: '#1d2740', m: '#ffe7b8' };
  const pha = (c, to, k) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * (1 - k) + parseInt(to.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
  const sang = () => Object.entries(MAU).map(([k, c]) => {
    const a = pha(c, '#fff6d8', k === 'K' ? .16 : .34), z = pha(c, '#3a2352', k === 'w' || k === 'm' || k === 's' ? .16 : .28);
    const st = `<stop offset="0" stop-color="${a}"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${z}"/>`;
    return `<linearGradient id="hm-${k}" x1=".2" y1="0" x2=".6" y2="1">${st}</linearGradient><radialGradient id="hr-${k}" cx=".34" cy=".28" r=".8">${st}</radialGradient>`;
  }).join('') + '<radialGradient id="hl" cx=".3" cy=".12" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="hv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#1d2740" stop-opacity=".22"/></linearGradient>';
  function defs() {
    if ($('#hinh-defs')) return;
    document.body.insertAdjacentHTML('beforeend', `<svg id="hinh-defs" aria-hidden="true"><defs>${Object.entries(BG).map(([k, [a, b]]) => `<linearGradient id="hb-${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join('')}${sang()}</defs></svg>`);
  }
  const scene = (d) => {
    const [, , y, g] = BG[d.bg] || BG.paper;
    const G = `d="M0 ${y + 4}Q60 ${y - 8} 110 ${y}T200 ${y}V200H0Z"`;
    return `<rect width="200" height="200" fill="url(#hb-${d.bg})"/>${d.s ? '<rect width="200" height="200" fill="url(#hl)"/>' : ''}${y < 200 ? `<path fill="${g}" ${G}/>${d.s ? `<path fill="url(#hv)" ${G}/>` : ''}` : ''}${d.svg}`;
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
  /* Hình uốn thành chữ (2.49.0): bộ có d.bien thì mỗi nét chữ là một đường có sẵn trong hình, uốn dần thành nét đó. */
  const N = 24, UON = 950, WHITE = [255, 255, 255];
  const morph = (d) => `<g class="hx-mo">${d.bien.map(([c, w, p]) => `<path fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${p}"/>`).join('')}</g>
    <g transform="translate(14 158) scale(.168 -.168)" fill="#fff">${d.net.map(([o]) => `<path class="hx-fin" opacity="0" d="${o}"/>`).join('')}</g>`;
  function bend(d, sv) {
    const fin = $$('.hx-fin', sv), step = Math.min(170, 900 / d.net.length);
    const pts = (el) => { const L = el.getTotalLength(); return Array.from({ length: N }, (_, i) => { const p = el.getPointAtLength(L * i / (N - 1)); return [p.x, p.y]; }); };
    const probe = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const ln = $$('.hx-mo path', sv).map((el, i) => {
      const [c, w, p] = d.bien[i]; el.setAttribute('d', p); const from = pts(el);
      probe.setAttribute('d', d.net[i][1]);
      return { el, p, w, from, to: pts(probe).map(([x, y]) => [x * .168 + 14, 158 - y * .168]), rgb: [1, 3, 5].map((k) => parseInt(c.slice(k, k + 2), 16)) };
    });
    const mix = (a, b, k) => a + (b - a) * k;
    const at = (ms) => ln.forEach((o, i) => {
      const u = Math.max(0, Math.min(1, (ms - i * step) / UON)), k = u < .5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2, f = Math.max(0, Math.min(1, (u - .8) / .2));
      o.el.setAttribute('d', u ? 'M' + o.from.map(([x, y], j) => `${mix(x, o.to[j][0], k).toFixed(1)} ${mix(y, o.to[j][1], k).toFixed(1)}`).join('L') : o.p);
      o.el.setAttribute('stroke-width', mix(o.w, 11, k).toFixed(1));
      o.el.setAttribute('stroke', `rgb(${o.rgb.map((v, j) => Math.round(mix(v, WHITE[j], k * k))).join()})`);
      o.el.setAttribute('opacity', u === 1 ? 0 : 1); fin[i].setAttribute('opacity', f.toFixed(2));
    });
    let raf = 0;
    const stop = () => cancelAnimationFrame(raf);
    return { stop, end: () => { stop(); at(1e6); }, play: () => {
      stop(); at(0); let t0 = 0; const total = 500 + UON + step * ln.length; // nửa giây đầu: hình mờ đi, chỉ còn các đường sắp uốn
      const f = (t) => { t0 = t0 || t; at(Math.max(0, t - t0 - 500)); if (t - t0 < total && sv.isConnected) raf = requestAnimationFrame(f); };
      raf = requestAnimationFrame(f);
    } };
  }
  function one(n) {
    const d = D[n], r = R(n), PH = [['pic', 'Hình'], ['now', 'Chữ']];
    const seq = found().includes(n) ? found() : order(), i = seq.indexOf(n), go = (k) => seq[(i + k + seq.length) % seq.length];
    const step = (k, t) => `<a class="btn" id="hx-${k < 0 ? 'prev' : 'next'}" href="#/hinh/${go(k)}"><span>${t}</span> <span class="zh no-tone">${esc(main(go(k)))}</span></a>`;
    defs();
    app.innerHTML = `${back('#/hinh', 'Bộ thủ bằng hình')}
      <div class="pg pg-hx1"><section class="hx-left"><div class="hx-stage run" id="hx-stage" data-ph="pic" role="img" aria-label="Hình bộ ${esc(r.hv)}: ${esc(r.vi)}"><svg class="hx" viewBox="0 0 200 200" aria-hidden="true">${scene(d)}
          <rect class="hx-dim" width="200" height="200"/><g class="hx-now">${d.bien ? morph(d) : ink(d)}</g></svg></div>
        <div class="hx-ph" id="hx-ph">${PH.map(([k, t]) => `<button class="gm-pick" type="button" data-k="${k}">${t}</button>`).join('')}</div>
        <div class="hx-nav">${step(-1, 'Trước')}${step(1, 'Tiếp')}</div></section>
      <section class="card hx-info"><div class="hx-h"><span class="zh no-tone">${esc(main(n))}</span><div><h1>${esc(r.hv[0].toUpperCase() + r.hv.slice(1))}</h1><p>${r.py ? `<span class="pt-py">${esc(r.py)}</span> · ` : ''}${esc(r.vi)}</p></div>${sayBtn(main(n))}</div>
        <p class="hx-y"><b>${d.meo ? 'Mẹo nhớ' : 'Gốc chữ'}</b>${esc(d.y)}</p>
        ${K.vars(n)}${K.alt(n) ? `<div${r.var ? ' class="pc-hide"' : ''}><p class="hx-y"><b>Khi làm bộ phận</b><span class="zh no-tone">${esc(K.alt(n))}</span></p></div>` : ''}
        ${K.ex(n)}<p class="note">Bộ số ${n} · ${r.st} nét</p></section></div>`;
    const st = $('#hx-stage'), sv = $('.hx', st);
    const uon = d.bien && bend(d, sv);
    let t = 0;
    const show = (k, auto) => {
      clearTimeout(t);
      st.dataset.ph = k; sv.classList.remove('wr'); void sv.getBoundingClientRect(); sv.classList.add('wr'); // viết lại từ nét đầu
      if (uon) { if (k !== 'now') uon.stop(); else if (still()) uon.end(); else uon.play(); }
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
    K.onLeave(() => { clearTimeout(t); if (uon) uon.stop(); document.removeEventListener('keydown', key); });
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
