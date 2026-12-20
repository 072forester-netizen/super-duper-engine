/* 華語遊戲 v5.11.0 · Huy hiệu hạng (người dùng 2026-12-21: "hình nền là biểu tượng rank, càng lên cao hiệu ứng càng đẹp").
   Vẽ riêng bằng SVG, không chép hình của trò chơi nào. Mỗi bậc thêm chi tiết: cánh, vương miện, đá quý, vòng hào quang.
   Hiệu ứng động nằm ở games.css (.em-bg.rN): bậc càng cao càng nhiều lớp. window.Emblem = { svg(r), bg(r) }. */
(function () {
  'use strict';
  // [sáng, giữa, tối, đá quý, chữ trên dải băng]
  const PAL = {
    r1: ['#f7c896', '#b8743d', '#4a2710', '#ffd2a6', 'ĐỒNG'],
    r2: ['#ffffff', '#b4bfce', '#4b5568', '#d6e8ff', 'BẠC'],
    r3: ['#fff2b0', '#f2b93b', '#7a4c08', '#ff6a4d', 'VÀNG'],
    r4: ['#eafff9', '#69d8c2', '#165f53', '#7ffff0', 'BẠCH KIM'],
    r5: ['#e8f4ff', '#4f9dff', '#12336b', '#b8ecff', 'KIM CƯƠNG'],
    r6: ['#f4e8ff', '#a36dff', '#341369', '#ffc4f5', 'CAO THỦ'],
    r7: ['#ffe6f2', '#ff4f9c', '#6b0f38', '#fff0b0', 'ĐẠI CAO THỦ'],
    r8: ['#fff7cf', '#ffc93c', '#7d140c', '#57dcff', 'THÁCH ĐẤU']
  };
  const ZH = { r1: '銅', r2: '銀', r3: '金', r4: '鉑', r5: '鑽', r6: '師', r7: '宗', r8: '王' };
  const LV = (r) => +r.slice(1);
  const SHIELD = 'M200 118 L274 148 L274 238 Q274 294 200 330 Q126 294 126 238 L126 148 Z';

  function feather(len, w) {
    return `M0 0 C ${w} ${-len * 0.28} ${w * 0.7} ${-len * 0.82} 0 ${-len} C ${-w * 0.35} ${-len * 0.72} ${-w * 0.55} ${-len * 0.3} 0 0 Z`;
  }
  function wings(n, id) {
    if (!n) return '';
    let f = '';
    for (let i = 0; i < n; i++) {
      const a = 32 + i * (n > 1 ? (14 * n) / (n - 1) : 0), len = 150 - i * 12 + n * 4, w = 34 - i * 2;
      f += `<path d="${feather(len, w)}" transform="rotate(${a})" fill="url(#${id}-w)" stroke="var(--e-dk)" stroke-width="3"/>
        <path d="M0 -8 L0 ${-len * 0.86}" transform="rotate(${a})" stroke="var(--e-lt)" stroke-width="2" opacity=".55"/>`;
    }
    return `<g class="em-wing em-wr" transform="translate(262 236)">${f}</g><g transform="matrix(-1 0 0 1 400 0)"><g class="em-wing em-wl" transform="translate(262 236)">${f}</g></g>`;
  }
  function crown(lv, id) {
    if (lv < 3) return '';
    const pts = { 3: 1, 4: 3, 5: 3, 6: 3, 7: 5, 8: 7 }[lv], W = { 3: 14, 4: 44, 5: 46, 6: 60, 7: 72, 8: 86 }[lv];
    const H = (k) => { const c = Math.abs(k - (pts - 1) / 2) / Math.max(1, (pts - 1) / 2); return (lv >= 6 ? 62 : 44) + lv * 3 - c * 22; };
    let d = `M${200 - W} 134`, gem = '';
    for (let k = 0; k < pts; k++) {
      const x = pts === 1 ? 200 : 200 - W + (2 * W * k) / (pts - 1), h = H(k);
      const xl = pts === 1 ? 186 : x - W / (pts - 1) * 0.55, xr = pts === 1 ? 214 : x + W / (pts - 1) * 0.55;
      d += ` L${Math.max(200 - W, xl)} 134 L${x} ${134 - h} L${Math.min(200 + W, xr)} 134`;
      if (lv >= 6) gem += `<circle cx="${x}" cy="${134 - h - 5}" r="${k === (pts - 1) / 2 ? 9 : 6}" fill="url(#${id}-g)" stroke="var(--e-dk)" stroke-width="2.5" class="em-gem"/>`;
    }
    d += ` L${200 + W} 134 Z`;
    let top = '';
    if (lv === 5 || lv === 8) { const y = lv === 8 ? 40 : 66, s = lv === 8 ? 22 : 18; top = `<path class="em-gem" d="M200 ${y - s} L${200 + s * 0.8} ${y} L200 ${y + s * 1.2} L${200 - s * 0.8} ${y} Z" fill="url(#${id}-g)" stroke="var(--e-dk)" stroke-width="3"/><path d="M200 ${y - s} L200 ${y + s * 1.2} M${200 - s * 0.8} ${y} L${200 + s * 0.8} ${y}" stroke="#fff" stroke-width="1.5" opacity=".6"/>`; }
    return `<path d="${d}" fill="url(#${id}-a)" stroke="var(--e-dk)" stroke-width="4" stroke-linejoin="round"/><rect x="${200 - W - 4}" y="128" width="${2 * W + 8}" height="12" rx="4" fill="url(#${id}-b)" stroke="var(--e-dk)" stroke-width="3"/>${gem}${top}`;
  }
  function horns(lv, id) {
    if (lv < 6) return '';
    const big = lv >= 7 ? 1.25 : 1;
    const h = `<path d="M128 156 C ${96 - 10 * big} ${140 - 14 * big} ${88 - 16 * big} ${102 - 26 * big} ${104 - 6 * big} ${72 - 30 * big} C ${112} ${108 - 12 * big} ${120} ${128} ${146} ${142} Z" fill="url(#${id}-a)" stroke="var(--e-dk)" stroke-width="3.5"/>`;
    return h + `<g transform="matrix(-1 0 0 1 400 0)">${h}</g>`;
  }
  function rings(lv, id) {
    let s = '';
    if (lv >= 8) {
      let sp = '';
      for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2, r1 = 150, r2 = i % 2 ? 176 : 192; sp += `${i ? 'L' : 'M'}${200 + Math.cos(a) * r2} ${222 + Math.sin(a) * r2} L${200 + Math.cos(a + Math.PI / 28) * r1} ${222 + Math.sin(a + Math.PI / 28) * r1} `; }
      s += `<g class="em-halo"><path d="${sp}Z" fill="url(#${id}-h)" stroke="var(--e-dk)" stroke-width="2" opacity=".6"/></g>`;
    }
    if (lv >= 5) s += `<circle cx="200" cy="222" r="148" fill="none" stroke="url(#${id}-b)" stroke-width="${lv >= 7 ? 7 : 5}" opacity=".85"/>`;
    if (lv >= 7) s += `<circle cx="200" cy="222" r="134" fill="none" stroke="var(--e-lt)" stroke-width="2" opacity=".7" stroke-dasharray="4 8"/>`;
    if (lv >= 6) { const n = lv >= 7 ? 12 : 8; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 - Math.PI / 2; s += `<circle class="em-dot" style="animation-delay:${(i * 0.25).toFixed(2)}s" cx="${200 + Math.cos(a) * 148}" cy="${222 + Math.sin(a) * 148}" r="${lv >= 7 ? 6 : 5}" fill="url(#${id}-g)" stroke="var(--e-dk)" stroke-width="1.5"/>`; } }
    return s;
  }
  function flanges(lv, id) {
    if (lv < 2) return '';
    const f = lv >= 4 ? `M126 168 L92 ${lv >= 5 ? 150 : 160} L104 206 L92 250 L126 244 Z` : 'M126 172 L104 180 L112 210 L104 240 L126 236 Z';
    return `<path d="${f}" fill="url(#${id}-b)" stroke="var(--e-dk)" stroke-width="3.5" stroke-linejoin="round"/><g transform="matrix(-1 0 0 1 400 0)"><path d="${f}" fill="url(#${id}-b)" stroke="var(--e-dk)" stroke-width="3.5" stroke-linejoin="round"/></g>`;
  }
  function svg(r, opt) {
    r = PAL[r] ? r : 'r1';
    const lv = LV(r), [lt, md, dk, gm, name] = PAL[r], id = 'em' + r + (opt && opt.id ? opt.id : '');
    const sideGems = lv >= 4 ? `<path class="em-gem" d="M140 214 L150 200 L160 214 L150 228 Z" fill="url(#${id}-g)" stroke="var(--e-dk)" stroke-width="2.5"/><path class="em-gem" d="M240 214 L250 200 L260 214 L250 228 Z" fill="url(#${id}-g)" stroke="var(--e-dk)" stroke-width="2.5"/>` : '';
    const studs = lv >= 3 ? [[148, 156], [252, 156], [200, 312]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="var(--e-lt)" stroke="var(--e-dk)" stroke-width="2"/>`).join('') : '';
    const fs = name.length > 8 ? 15 : name.length > 5 ? 18 : 21;
    return `<svg class="em-svg" viewBox="0 0 400 420" aria-hidden="true" style="--e-lt:${lt};--e-md:${md};--e-dk:${dk};--e-gm:${gm}">
      <defs>
        <linearGradient id="${id}-a" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="${lt}"/><stop offset=".45" stop-color="${md}"/><stop offset="1" stop-color="${dk}"/></linearGradient>
        <linearGradient id="${id}-b" x1="0" y1="1" x2=".2" y2="0"><stop offset="0" stop-color="${dk}"/><stop offset=".5" stop-color="${md}"/><stop offset="1" stop-color="${lt}"/></linearGradient>
        <linearGradient id="${id}-w" x1="0" y1="0" x2="0" y2="-1" gradientUnits="objectBoundingBox"><stop offset="0" stop-color="${dk}"/><stop offset=".6" stop-color="${md}"/><stop offset="1" stop-color="${lt}"/></linearGradient>
        <radialGradient id="${id}-g" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${gm}"/><stop offset="1" stop-color="${dk}"/></radialGradient>
        <radialGradient id="${id}-h" cx=".5" cy=".5" r=".5"><stop offset=".7" stop-color="${md}"/><stop offset="1" stop-color="${lt}"/></radialGradient>
        <linearGradient id="${id}-s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <clipPath id="${id}-c"><path d="${SHIELD}"/></clipPath>
      </defs>
      ${rings(lv, id)}
      ${wings([0, 0, 0, 0, 2, 3, 4, 5, 6][lv], id)}
      ${horns(lv, id)}
      ${flanges(lv, id)}
      ${crown(lv, id)}
      <path d="${SHIELD}" fill="url(#${id}-a)" stroke="${dk}" stroke-width="5" stroke-linejoin="round"/>
      <path d="${SHIELD}" transform="translate(200 222) scale(.8) translate(-200 -222)" fill="url(#${id}-b)" stroke="${lt}" stroke-width="3" opacity=".95"/>
      <g clip-path="url(#${id}-c)"><rect class="em-sh" x="60" y="100" width="70" height="260" fill="url(#${id}-s)" transform="skewX(-18)"/></g>
      ${sideGems}${studs}
      ${lv >= 5 ? `<circle class="em-gem" cx="200" cy="176" r="9" fill="url(#${id}-g)" stroke="${dk}" stroke-width="2.5"/>` : ''}
      <text x="200" y="${lv >= 5 ? 258 : 248}" text-anchor="middle" font-size="${lv >= 5 ? 66 : 74}" font-weight="900" font-family="'Noto Serif TC','Songti TC','PMingLiU',serif" fill="${dk}" stroke="${lt}" stroke-width="2.5" paint-order="stroke">${ZH[r]}</text>
      <path d="M104 336 L296 336 L284 356 L296 376 L104 376 L116 356 Z" fill="url(#${id}-a)" stroke="${dk}" stroke-width="4" stroke-linejoin="round"/>
      <text x="200" y="${362 + (21 - fs) / 3}" text-anchor="middle" font-size="${fs}" font-weight="800" letter-spacing="1.5" font-family="'Be Vietnam Pro',system-ui,sans-serif" fill="${dk}">${name}</text>
    </svg>`;
  }
  /* Lớp hình nền: hào quang + tia sáng + hạt bay + vòng quỹ đạo; bậc càng cao càng bật nhiều lớp (CSS .em-bg.rN) */
  function bg(r) {
    r = PAL[r] ? r : 'r1';
    const lv = LV(r), n = [0, 0, 0, 0, 10, 16, 22, 28, 36][lv];
    let parts = '';
    for (let i = 0; i < n; i++) {
      const x = (i * 37 + 11) % 100, d = 6 + ((i * 13) % 7), dl = -((i * 1.7) % d), s = 3 + (i % 4);
      parts += `<i style="left:${x}%;width:${s}px;height:${s}px;animation-duration:${d}s;animation-delay:${dl.toFixed(1)}s"></i>`;
    }
    const tw = lv >= 5 ? Array.from({ length: lv * 2 }, (_, i) => { const a = (i / (lv * 2)) * Math.PI * 2, rr = 34 + (i % 3) * 7; return `<b style="left:${50 + Math.cos(a) * rr}%;top:${50 + Math.sin(a) * rr}%;animation-delay:${(i * 0.37).toFixed(2)}s"></b>`; }).join('') : '';
    const P = PAL[r];
    return `<div class="em-bg ${r}" style="--e-lt:${P[0]};--e-md:${P[1]};--e-dk:${P[2]};--e-gm:${P[3]}" aria-hidden="true">
      <div class="em-stage"><div class="em-glow"></div>${lv >= 3 ? '<div class="em-rays"></div>' : ''}${lv >= 7 ? '<div class="em-orbit"><span></span><span></span><span></span></div>' : ''}
        ${svg(r, { id: 'bg' })}${tw}</div>
      ${n ? `<div class="em-parts">${parts}</div>` : ''}</div>`;
  }
  window.Emblem = { svg, bg, names: PAL };
})();
