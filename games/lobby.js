/* Sảnh /choi (v5.17.0, người dùng 2026-12-22 "hiện đại, tương lai", "đóng mở, vuốt chạm mượt mà, logic").
   Ba phần: Stage = trò nổi bật, chữ viết bằng ánh sáng theo đúng thứ tự nét; Sheet = màn bắt đầu mở đè lên sảnh; Page = chuyển trang + thanh dưới.
   Chỉ chuyển động bằng transform/opacity (và nét vẽ). Tôn trọng "giảm chuyển động". */
window.Lobby = (() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const snd = (k) => { if (window.Lobby.sfx) window.Lobby.sfx(k); };
  const EASE = 'cubic-bezier(.22, 1, .36, 1)';
  const move = (el, frames, ms, easing = EASE) => (still() ? Promise.resolve() : el.animate(frames, { duration: ms, easing, fill: 'both' }).finished.catch(() => {}));

  /* ---------- Chân trời ----------
     Người dùng 2026-12-22: "cảm giác tương lai tươi sáng đang chờ phía trước". Đường chân trời lúc bình minh nằm dưới chữ của trò nổi bật,
     càng gần bậc kế (--sun 0–1) càng sáng; màn kết quả và thăng hạng dùng lại, đặt thấp (low) và sáng hẳn. */
  const dawn = (kind, lit = 1) => `<div class="dawn ${kind}" style="--sun:${lit}" aria-hidden="true"><i></i><b>${kind === 'play' ? '<s></s><s></s><s></s>' : ''}</b></div>`;
  // trong ván: chân trời đi qua giữa nút tròn (at), giữ đúng chỗ khi đổi cỡ màn hình
  function sky(at) {
    const el = $('.dawn.play'), box = at.parentElement;
    const put = () => { const r = box.getBoundingClientRect(); el.style.setProperty('--hx', r.left + at.offsetLeft + at.offsetWidth / 2 + 'px'); el.style.setProperty('--hy', r.top + at.offsetTop + at.offsetHeight / 2 + 'px'); };
    put(); const ro = new ResizeObserver(() => (el.isConnected ? put() : ro.disconnect())); ro.observe(box); ro.observe(document.body);
  }
  const sun = (pc) => { const el = $('.dawn.home'); if (el) el.style.setProperty('--sun', pc / 100); };
  function horizon(root) {
    const el = $('.dawn.home'); if (!el) return;
    const put = () => {
      const g = $('.st-glyph', root); if (!g || !g.offsetWidth) return;
      const home = el.parentElement.getBoundingClientRect(), up = home.top + scrollY;
      el.style.left = -home.left + 'px'; el.style.top = -up + 'px'; el.style.width = document.documentElement.clientWidth + 'px';
      // offset* bỏ qua dịch chuyển lúc đang vuốt
      let x = g.offsetWidth / 2, y = g.offsetHeight; for (let n = g; n && n !== document.body; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
      el.style.setProperty('--hx', x + 'px'); el.style.setProperty('--hy', y + 10 + 'px');
    };
    put(); const ro = new ResizeObserver(() => (el.isConnected ? put() : ro.disconnect())); ro.observe(el.parentElement); ro.observe(root);
  }

  /* ---------- Trò nổi bật ---------- */
  let STROKES = null;
  const load = (url) => fetch(url).then((r) => (r.ok ? r.json() : {})).catch(() => ({})).then((d) => { STROKES = d; });

  function glyph(zh) {
    const ss = (STROKES || {})[zh];
    if (!ss) return `<span class="st-zh zh no-tone">${zh}</span>`;
    // cả chữ viết xong trong khoảng 1 giây, chữ nhiều nét thì mỗi nét nhanh hơn
    const step = Math.min(110, 900 / ss.length);
    return `<svg viewBox="-20 -20 1064 1064" aria-hidden="true">
      <path class="st-grid" d="M0 0H1024V1024H0ZM0 512H1024M512 0V1024M0 0 1024 1024M1024 0 0 1024"/>
      <path class="st-corner" d="M0 90V0H90M934 0H1024V90M1024 934V1024H934M90 1024H0V934"/>
      <g transform="translate(0 900) scale(1 -1)">
        <defs>${ss.map(([o], i) => `<clipPath id="st-c${i}"><path d="${o}"/></clipPath>`).join('')}</defs>
        ${ss.map(([o]) => `<path class="st-out" d="${o}"/>`).join('')}
        ${ss.map(([, m], i) => `<g clip-path="url(#st-c${i})"><path class="st-ink" pathLength="1" d="${m}" style="--n:${Math.round((i / ss.length) * 100)}%;animation-delay:${Math.round(i * step)}ms;animation-duration:${Math.round(step * 1.9)}ms"/></g>`).join('')}
      </g></svg>`;
  }

  function stage(root, list, first, onPick) {
    const body = $('.st-body', root), tiles = list.map((g) => $(`.lb-tile[href="${g.href}"]`)), dots = $('.st-dots', root);
    let cur = Math.max(0, list.findIndex((g) => g.href === first)), turn = 0;
    dots.innerHTML = list.map(() => '<i></i>').join('');
    const paint = () => {
      const g = list[cur];
      body.innerHTML = `<div class="st-glyph">${glyph(g.zh)}</div><div class="st-txt"><h2>${g.name}</h2><p>${g.desc}</p>
        <div class="st-row"><a class="btn primary st-go" href="${g.href}">${g.go || 'Chơi'}</a>${g.badge ? `<b class="st-rec">${g.badge}</b>` : ''}</div></div>`;
      tiles.forEach((t, i) => t && t.classList.toggle('on', i === cur));
      [...dots.children].forEach((d, i) => d.classList.toggle('on', i === cur));
      onPick(g);
    };
    // dir: 1 = sang trò sau, -1 = trò trước, 0 = đổi tại chỗ; from: đang kéo tới đâu
    async function show(i, dir = 0, from = 0) {
      i = (i + list.length) % list.length;
      if (i === cur) return;
      const me = ++turn; cur = i; if (dir) snd('swipe');
      body.getAnimations().forEach((a) => a.cancel());
      if (dir) await move(body, [{ transform: `translateX(${from}px)`, opacity: 1 - Math.min(.5, Math.abs(from) / 400) }, { transform: `translateX(${-dir * 120}px)`, opacity: 0 }], 120, 'ease-in');
      if (me !== turn || !root.isConnected) return;
      body.style.transform = ''; body.style.opacity = '';
      paint();
      if (dir) await move(body, [{ transform: `translateX(${dir * 72}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], 320);
      if (me === turn) body.getAnimations().filter((a) => !(a instanceof CSSAnimation)).forEach((a) => a.cancel());
    }
    paint(); horizon(root);
    // vuốt ngang: nội dung theo ngón tay, thả tay thì sang trò kế hoặc trở lại chỗ cũ
    let p = null, dragged = false;
    root.addEventListener('dragstart', (e) => e.preventDefault());
    root.addEventListener('pointerdown', (e) => { if (e.button) return; dragged = false; p = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, on: false }; });
    root.addEventListener('pointermove', (e) => {
      if (!p || e.pointerId !== p.id) return;
      const dx = e.clientX - p.x, dy = e.clientY - p.y;
      if (!p.on) {
        if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { p = null; return; }
        if (Math.abs(dx) < 8) return;
        p.on = dragged = true; root.setPointerCapture(e.pointerId); turn++; body.getAnimations().forEach((a) => a.cancel());
      }
      body.style.transform = `translateX(${dx}px)`; body.style.opacity = 1 - Math.min(.5, Math.abs(dx) / 400);
    });
    const up = (e) => {
      if (!p || e.pointerId !== p.id) return;
      const q = p, dx = e.clientX - q.x, v = dx / Math.max(1, e.timeStamp - q.t); p = null;
      if (!q.on) return;
      if (e.type === 'pointerup' && (Math.abs(dx) > root.clientWidth * .22 || (Math.abs(v) > .45 && Math.abs(dx) > 24))) { const d = dx < 0 ? 1 : -1; show(cur + d, d, dx); return; }
      const f = { transform: body.style.transform, opacity: body.style.opacity };
      body.style.transform = ''; body.style.opacity = '';
      move(body, [f, { transform: 'none', opacity: 1 }], 260).then(() => body.getAnimations().forEach((a) => { if (!(a instanceof CSSAnimation)) a.cancel(); }));
    };
    root.addEventListener('pointerup', up); root.addEventListener('pointercancel', up);
    root.addEventListener('click', (e) => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } }, true);
    // máy tính: rê chuột hoặc Tab tới ô nào thì trò đó hiện lên
    let t = 0;
    tiles.forEach((el, i) => {
      if (!el) return;
      el.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'mouse') return; clearTimeout(t); t = setTimeout(() => show(i), 90); });
      el.addEventListener('pointerleave', () => clearTimeout(t));
      el.addEventListener('focus', () => { if (el.matches(':focus-visible')) show(i); });
    });
    root._step = (d) => show(cur + d, d);
  }

  /* ---------- Màn bắt đầu mở đè lên sảnh ---------- */
  let opened = false, opener = null, closing = null, viaLobby = false, forGame = '';
  const sheetEl = () => $('#gsheet');
  function openSheet(app, html) {
    const old = sheetEl();
    if (old && !closing) { $('.sh-in', old).innerHTML = html; return; } // đổi chế độ ngay trong tấm: giữ nguyên vị trí cuộn
    if (old) old.remove();
    closing = null;
    const lobby = $('.lb-home', app);
    opener = lobby && lobby.contains(document.activeElement) ? document.activeElement : null;
    app.insertAdjacentHTML('beforeend', `<div class="sh" id="gsheet"><div class="sh-bg"></div><section class="sh-p" role="dialog" aria-modal="true" tabindex="-1">
      <div class="sh-top"><i class="sh-grab"></i><button class="sh-x" type="button" aria-label="Đóng"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18"/></svg></button></div><div class="sh-in">${html}</div></section></div>`);
    if (lobby) lobby.inert = true;
    const el = sheetEl(), pane = $('.sh-p', el), bg = $('.sh-bg', el), box = $('.sh-in', el);
    forGame = location.hash;
    pane.setAttribute('aria-label', ($('h1', pane) || {}).textContent || '');
    const phone = matchMedia('(max-width: 699px)').matches;
    if (last != null && lobby && opened) snd('open'); opened = true;
    if (!(last != null && lobby && Motion.openWin(el, pane, forGame))) {
      move(bg, [{ opacity: 0 }, { opacity: 1 }], 240, 'ease-out');
      move(pane, phone ? [{ transform: 'translateY(100%)' }, { transform: 'none' }] : [{ transform: 'translateY(32px) scale(.97)', opacity: 0 }, { transform: 'none', opacity: 1 }], phone ? 380 : 260)
        .then(() => pane.getAnimations().forEach((a) => a.cancel()));
    }
    pane.focus({ preventScroll: true });
    $('.sh-x', el).addEventListener('click', leave); bg.addEventListener('click', leave);
    // kéo xuống để đóng: chỉ khi đang ở đầu nội dung, để cuộn và đóng không giành nhau
    let d = null;
    pane.addEventListener('touchstart', (e) => { d = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY, t: e.timeStamp, on: false, top: box.scrollTop <= 0 || !box.contains(e.target), dy: 0 } : null; }, { passive: true });
    pane.addEventListener('touchmove', (e) => {
      if (!d || !d.top || closing || !phone) return;
      const dy = e.touches[0].clientY - d.y, dx = e.touches[0].clientX - d.x;
      if (!d.on) { if (dy < -4 || Math.abs(dx) > Math.abs(dy)) { d = null; return; } if (dy < 6) return; d.on = true; pane.getAnimations().forEach((a) => a.cancel()); }
      e.preventDefault(); d.dy = Math.max(0, dy);
      pane.style.transform = `translateY(${d.dy}px)`; bg.style.opacity = 1 - Math.min(.8, d.dy / pane.offsetHeight);
    }, { passive: false });
    const end = (e) => {
      const q = d; d = null; if (!q || !q.on) return;
      if (e.type === 'touchend' && (q.dy > pane.offsetHeight * .28 || (q.dy > 40 && q.dy / (e.timeStamp - q.t) > .5))) { leave(); return; }
      const from = pane.style.transform; pane.style.transform = ''; bg.style.opacity = '';
      move(pane, [{ transform: from }, { transform: 'none' }], 260).then(() => pane.getAnimations().forEach((a) => a.cancel()));
    };
    pane.addEventListener('touchend', end); pane.addEventListener('touchcancel', end);
  }
  // mở từ sảnh thì lùi một bước (nút Back của máy cũng vậy); vào thẳng bằng đường dẫn thì về sảnh
  function leave() { if (closing) return; if (viaLobby) { viaLobby = false; history.back(); } else location.hash = '#/'; }
  function closeSheet() {
    const el = sheetEl(); if (!el || closing) return;
    const pane = $('.sh-p', el), bg = $('.sh-bg', el), lobby = $('.lb-home');
    const phone = matchMedia('(max-width: 699px)').matches;
    closing = el; el.classList.add('out'); snd('close');
    if (lobby) lobby.inert = false;
    if (opener && opener.isConnected) opener.focus({ preventScroll: true });
    const at = pane.style.transform || 'none', op = bg.style.opacity || 1;
    (Motion.closeWin(el, pane, forGame) || Promise.all([move(bg, [{ opacity: op }, { opacity: 0 }], 220, 'ease-out'),
      move(pane, phone ? [{ transform: at }, { transform: 'translateY(100%)' }] : [{ transform: 'none', opacity: 1 }, { transform: 'translateY(16px) scale(.98)', opacity: 0 }], phone ? 260 : 160, 'cubic-bezier(.4, 0, .8, .4)')]))
      .then(() => { el.remove(); if (closing === el) closing = null; });
  }

  /* ---------- Chuyển trang ---------- */
  const TABS = ['', 'duel', 'rank', 'sync'];
  let last = null, homeY = 0, vt = 0;
  function mark(name) {
    const i = Math.max(0, TABS.indexOf(name)), dock = $('#dock'); if (!dock) return;
    dock.style.setProperty('--i', i);
    [...dock.querySelectorAll('a')].forEach((a, k) => (k === i ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  }
  // run = vẽ trang mới. Trả về true nếu chỉ cần đóng tấm, không phải vẽ lại sảnh.
  function go(name, arg, run) {
    const from = last, home = $('.lb-home'), y = window.scrollY; last = name;
    if (from === '' && home) homeY = y;
    viaLobby = from === '' && !!home;
    mark(name); opened = opened || from != null;
    if (name === '' && home && sheetEl()) { closeSheet(); return; }
    const a = TABS.indexOf(from), b = TABS.indexOf(name);
    const draw = () => { run(); window.scrollTo(0, name === '' ? homeY : 0); };
    if (from == null || a < 0 || b < 0 || a === b || sheetEl() || $('.gm-full') || !document.startViewTransition || still()) {
      if (home && b < 0) run(); else draw(); // mở tấm: sảnh phía sau đứng yên
      return;
    }
    const h = document.documentElement, me = ++vt;
    h.dataset.vt = b > a ? 'next' : 'prev';
    const t = document.startViewTransition(draw);
    t.ready.catch(() => {}); // bấm dồn: hiệu ứng cũ bị bỏ, trang mới vẫn vẽ
    t.finished.catch(() => {}).then(() => { if (me === vt) delete h.dataset.vt; });
  }

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if (sheetEl()) { if (e.key === 'Escape' && !closing) { e.preventDefault(); leave(); } return; }
    const st = $('.st'); if (st && st._step && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); st._step(e.key === 'ArrowRight' ? 1 : -1); }
  });
  return { load, stage, openSheet, go, dawn, sun, sky };
})();
