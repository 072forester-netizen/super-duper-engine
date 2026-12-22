/* Chuyển động của bản 2.0 (người dùng 2026-12-22: "cải thiện thêm hiệu ứng, chuyển động, thu phóng cửa sổ, tận dụng và tối ưu không gian").
   Một chỗ cho mọi trò, không trò nào tự viết hiệu ứng riêng:
   - Cửa sổ: tấm mở phóng ra từ ô vừa chạm, thu về đúng ô đó; bấm Bắt đầu thì tấm nở thành màn chơi, bấm Dừng thì thu lại.
   - Trong ván: câu mới nối tiếp cảnh cũ (thuyền, mây, chân trời không giật về đầu); đúng thì đốm sáng bay về mặt trời, sai thì cảnh chùng xuống.
   - Cỡ cửa sổ: nút toàn màn hình, thanh trên đo lại khi đổi cỡ hoặc xoay máy.
   Chỉ dùng transform, opacity và clip-path ngắn. "Giảm chuyển động" thì bỏ hết. */
window.Motion = (() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const OUT = 'cubic-bezier(.22, 1, .36, 1)', app = $('#app');
  const run = (el, frames, ms, o = {}) => el.animate(frames, { duration: ms, easing: OUT, fill: 'both', ...o }).finished.catch(() => {});
  const full = () => ({ left: 0, top: 0, width: innerWidth, height: innerHeight });
  const seen = (r) => r && r.width && r.top + r.height > 0 && r.top < innerHeight && r.left + r.width > 0 && r.left < innerWidth;

  /* ---------- Cửa sổ thu phóng ----------
     Một mảng màu trơn (ma) biến hình từ khung a sang khung b, nội dung hiện sau khi mảng đã gần đủ lớn nên chữ không bị kéo méo. */
  function morph(host, a, b, ms, fade) {
    const g = document.createElement('div'); g.className = 'mo-win';
    g.style.cssText = `left:${b.left}px;top:${b.top}px;width:${b.width}px;height:${b.height}px`;
    host.append(g);
    const from = { transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})`, opacity: 1 };
    return run(g, fade ? [from, { opacity: 1, offset: .5 }, { transform: 'none', opacity: 0 }] : [from, { transform: 'none', opacity: 1 }], ms).then(() => g.remove());
  }
  let touched = null, next = null;
  addEventListener('pointerdown', (e) => { touched = e.target.closest ? { el: e.target.closest('button, a, .pr-card') || e.target, x: e.clientX, y: e.clientY, t: performance.now() } : null; }, true);
  addEventListener('keydown', () => { touched = null; }, true);

  // tấm mở ra từ đâu: màn chơi vừa dừng, ô hoặc nút vừa chạm, hoặc ô của trò đó
  const tile = (hash) => $(`.lb-tile[href="${hash}"]`);
  function source(hash) {
    if (next === 'full') { next = null; return full(); }
    const t = touched && touched.el.isConnected && touched.el.closest('.lb-home') && performance.now() - touched.t < 1500 ? touched.el : tile(hash);
    const r = t && t.getBoundingClientRect(); return seen(r) ? r : null;
  }
  function openWin(host, pane, hash) {
    const a = !still() && source(hash); if (!a) return false;
    const b = pane.getBoundingClientRect(), bg = $('.sh-bg', host), g = morph(host, a, b, 400);
    host.insertBefore(host.lastElementChild, pane); // mảng màu nằm dưới nội dung
    run(bg, [{ opacity: 0 }, { opacity: 1 }], 260);
    run(pane, [{ opacity: 0, transform: 'scale(.97)' }, { opacity: 1, transform: 'none' }], 240, { delay: 150 });
    g.then(() => pane.getAnimations().forEach((x) => x.cancel()));
    return true;
  }
  function closeWin(host, pane, hash) {
    const t = tile(hash), b = t && t.getBoundingClientRect(); if (still() || !seen(b)) return null;
    const a = pane.getBoundingClientRect(), bg = $('.sh-bg', host), g = morph(host, a, b, 240, true);
    host.insertBefore(host.lastElementChild, pane);
    run(pane, [{ opacity: 1 }, { opacity: 0 }], 90, { easing: 'ease-out' });
    run(t, [{ transform: 'scale(.94)' }, { transform: 'scale(.94)', offset: .5 }, { transform: 'none' }], 480).then(() => t.getAnimations().forEach((x) => x.effect && x.effect.getTiming().duration === 480 && x.cancel()));
    return Promise.all([g, run(bg, [{ opacity: bg.style.opacity || 1 }, { opacity: 0 }], 220)]);
  }
  // tấm nở thành màn chơi
  let grow = null;
  const start = () => { const p = $('#gsheet .sh-p'); grow = p ? { r: p.getBoundingClientRect(), t: performance.now() } : null; };
  const stop = () => { if ($('.gm-full')) next = 'full'; };
  function enter(game) {
    const g = grow; grow = null; if (!g || still() || performance.now() - g.t > 4000) return;
    const b = game.getBoundingClientRect(), r = g.r, W = innerWidth, H = innerHeight;
    const cut = (l, t, x, y, q) => `inset(${t - b.top}px ${b.right - x}px ${b.bottom - y}px ${l - b.left}px round ${q}px)`;
    run(game, [{ clipPath: cut(r.left, r.top, r.left + r.width, r.top + r.height, 16) }, { clipPath: cut(0, 0, W, H, 0) }], 520).then(() => game.getAnimations().forEach((x) => x.cancel()));
    morph(document.body, r, full(), 520, true);
    const d = $('.dawn.play', game); if (d) run(d, [{ transform: 'scale(1.12)' }, { transform: 'none' }], 1200, { fill: 'none' });
  }

  /* ---------- Trong ván ---------- */
  let was = null; // chỗ của chân trời ở câu trước
  const sunAt = (d) => ({ x: parseFloat(d.style.getPropertyValue('--hx')) || innerWidth / 2, y: parseFloat(d.style.getPropertyValue('--hy')) || innerHeight * .4 });
  function question(game) {
    // vòng lặp vô tận của cảnh tính theo giờ chung của trang: vẽ lại màn mà mây, thuyền vẫn ở đúng chỗ
    game.getAnimations({ subtree: true }).forEach((a) => { const e = a.effect; if (e && e.getTiming().iterations === Infinity) a.startTime = 0; });
    const d = $('.dawn.play', game); if (!d) { was = null; return; }
    const p = sunAt(d), o = was; was = p;
    if (!o || still()) return;
    const dx = o.x - p.x, dy = o.y - p.y; if (Math.abs(dx) + Math.abs(dy) < 4) return;
    for (const el of d.children) run(el, [{ translate: `${dx}px ${dy}px` }, { translate: '0 0' }], 700, { fill: 'none' });
  }
  function dots(x, y, to) {
    const box = document.createElement('div'); box.className = 'mo-fx'; box.setAttribute('aria-hidden', 'true');
    box.innerHTML = '<b></b>' + '<i></i>'.repeat(7); document.body.append(box);
    box.style.transform = `translate(${x}px, ${y}px)`;
    const [ring, ...sp] = box.children, all = [run(ring, [{ transform: 'scale(.15)', opacity: .9 }, { transform: 'scale(1)', opacity: 0 }], 620)];
    sp.forEach((s, i) => {
      const k = (i / sp.length) * 6.283 + .4, r = 34 + (i % 3) * 14, ax = Math.cos(k) * r * 1.5, ay = Math.sin(k) * r;
      all.push(run(s, [{ transform: 'translate(0, 0) scale(.4)', opacity: 0 }, { transform: `translate(${ax}px, ${ay}px) scale(1)`, opacity: 1, offset: .3, easing: 'cubic-bezier(.6, 0, .3, 1)' },
        { transform: `translate(${to.x - x}px, ${to.y - y}px) scale(.5)`, opacity: .9, offset: .94 }, { transform: `translate(${to.x - x}px, ${to.y - y}px) scale(0)`, opacity: 0 }], 900 + i * 45, { easing: 'linear' }));
    });
    Promise.all(all).then(() => box.remove());
  }
  // gọi từ sfx('ok' | 'bad'): mọi trò đều báo đúng sai qua đó
  function beat(kind) {
    const game = $('.gm-full.v2'); if (!game || still()) return;
    const d = $('.dawn.play', game);
    if (kind === 'ok') {
      const el = touched && touched.el.isConnected && game.contains(touched.el) && performance.now() - touched.t < 1200 ? touched : null;
      const hit = $('.ls-opt.hit, .pr-card.up, .or-well, .pt-frame, .tn-pad', game), r = !el && hit ? hit.getBoundingClientRect() : null;
      const x = el ? el.x : r ? r.left + r.width / 2 : innerWidth / 2, y = el ? el.y : r ? r.top + r.height / 2 : innerHeight * .7;
      const slot = $('.gm-hud .gm-slot:nth-child(2)'), q = slot && slot.getBoundingClientRect();
      dots(x, y, d ? sunAt(d) : q ? { x: q.left + q.width / 2, y: q.top + q.height / 2 } : { x: innerWidth / 2, y: 0 });
      const su = d && $('.su', d); if (su) run(su, [{ transform: 'scale(1)' }, { transform: 'scale(1.22)', offset: .4 }, { transform: 'scale(1)' }], 900, { delay: 760, fill: 'none', easing: 'ease-in-out' });
    } else if (kind === 'bad' && d) {
      run(d, [{ opacity: 1 }, { opacity: .55, offset: .3 }, { opacity: 1 }], 800, { fill: 'none', easing: 'ease-in-out' });
    }
  }

  /* Nối chữ: chữ bay từ ô vừa chọn vào chỗ trống; rồi cả từ trượt đi để chữ mới (el) đứng vào chỗ của chữ cũ (at) */
  function fly(el, to) {
    if (still()) return Promise.resolve();
    const a = el.getBoundingClientRect(), b = to.getBoundingClientRect(), g = el.cloneNode(true), k = parseFloat(getComputedStyle(to).fontSize) / parseFloat(getComputedStyle(el).fontSize);
    g.className += ' mo-fly'; g.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px;line-height:${a.height}px;font-size:${getComputedStyle(el).fontSize}`;
    document.body.append(g);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    return run(g, [{ transform: 'none' }, { transform: `translate(${dx}px, ${dy}px) scale(${k})` }], 340).then(() => g.remove());
  }
  function shift(row, el, at) {
    if (still()) return Promise.resolve();
    const dx = at.getBoundingClientRect().left - el.getBoundingClientRect().left;
    [...row.children].forEach((x) => { if (x !== el) run(x, [{ opacity: 1 }, { opacity: 0 }], 200); });
    return run(row, [{ transform: 'none' }, { transform: `translateX(${dx}px)` }], 280).then(() => row.getAnimations().forEach((x) => x.cancel()));
  }

  /* ---------- Theo dõi màn hình đang vẽ ---------- */
  new MutationObserver((list) => {
    for (const m of list) for (const n of m.addedNodes) {
      if (n.nodeType !== 1 || !n.classList.contains('gm-full')) continue;
      if (grow) was = null;
      // chờ games.js xếp xong ba cột (máy tính) rồi mới đo khung
      question(n); queueMicrotask(() => enter(n)); return;
    }
  }).observe(app, { childList: true });

  /* Máy tính: cảnh trôi nhẹ ngược hướng chuột, lớp xa đi ít hơn lớp gần */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let x = 0, y = 0, cx = 0, cy = 0, on = 0;
    const tick = () => {
      cx += (x - cx) * .06; cy += (y - cy) * .06;
      const h = document.documentElement.style; h.setProperty('--px', cx.toFixed(3)); h.setProperty('--py', cy.toFixed(3));
      on = Math.abs(x - cx) + Math.abs(y - cy) > .004 ? requestAnimationFrame(tick) : 0;
    };
    addEventListener('pointermove', (e) => { if (still() || !$('.dawn')) return; x = e.clientX / innerWidth - .5; y = e.clientY / innerHeight - .5; if (!on) on = requestAnimationFrame(tick); }, { passive: true });
  }

  /* ---------- Cỡ cửa sổ ---------- */
  const bar = $('.topbar');
  new ResizeObserver(() => document.body.style.setProperty('--tb', bar.offsetHeight + 'px')).observe(bar);
  const fs = $('#btn-full'), D = typeof View !== 'undefined' ? View.win.document : document;   // đang thu phóng trên máy tính thì trang ngoài mới là cả màn hình
  if (fs && D.fullscreenEnabled && !matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches) {
    fs.hidden = false;
    const paint = () => { const on = !!D.fullscreenElement; fs.setAttribute('aria-pressed', on); fs.title = on ? 'Thoát toàn màn hình' : 'Toàn màn hình'; fs.setAttribute('aria-label', fs.title); };
    fs.addEventListener('click', () => (D.fullscreenElement ? D.exitFullscreen() : D.documentElement.requestFullscreen({ navigationUI: 'hide' })).catch(() => {}));
    D.addEventListener('fullscreenchange', paint); paint();
  }
  return { openWin, closeWin, start, stop, beat, fly, shift };
})();
