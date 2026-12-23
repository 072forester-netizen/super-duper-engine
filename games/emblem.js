/* 華語遊記 v5.11.0 · Huy hiệu hạng (người dùng 2026-12-21: "hình nền là biểu tượng rank, càng lên cao hiệu ứng càng đẹp").
   Bản 2 (người dùng: bản 1 "quê"): kim loại cắt mặt sắc cạnh, đá quý giữa, không chữ, không dải băng.
   Mỗi mặt cắt tô một màu theo hướng ánh sáng (trên trái), nên khối trông như kim loại đúc. Tự vẽ, không chép hình trò chơi nào.
   Bậc càng cao càng thêm lưỡi cánh, mào, mặt dây, vòng hào quang. Hiệu ứng động ở games.css (.em-bg.rN). */
(function () {
  'use strict';
  // kim loại [sâu, tối, giữa, sáng, chói], đá quý [sáng, giữa, tối], tên
  const PAL = {
    r1: [['#2a1408', '#5c3218', '#9a5a2e', '#d08a55', '#ffd2a8'], ['#ffd79a', '#e0842a', '#5a2a05'], 'Đồng'],
    r2: [['#1a202a', '#46505f', '#8994a6', '#c9d1dd', '#ffffff'], ['#eef7ff', '#9cc8f0', '#2d5a85'], 'Bạc'],
    r3: [['#2e1c02', '#6b4507', '#b9821a', '#f0c254', '#fff4c4'], ['#ffc2b4', '#e0322a', '#5a0a08'], 'Vàng'],
    r4: [['#0b2422', '#2a5c57', '#5ea79c', '#a8e3d8', '#f0fffb'], ['#d6fff7', '#3fd9c0', '#0a5a4e'], 'Bạch kim'],
    r5: [['#08132b', '#1d3a6e', '#3f72c0', '#8fbaf2', '#eef6ff'], ['#f0fcff', '#6fd0ff', '#0b4a8a'], 'Kim cương'],
    r6: [['#170930', '#3d1f73', '#7244c2', '#b897f2', '#f6eeff'], ['#f6e4ff', '#b066ff', '#3a0f7a'], 'Cao thủ'],
    r7: [['#26040e', '#6b1028', '#b52a4a', '#ee7a92', '#ffe8ee'], ['#fff0f5', '#ff4f8a', '#6a0a2e'], 'Đại Cao thủ'],
    r8: [['#261800', '#6e4a05', '#c8941e', '#f7d36a', '#fffbe6'], ['#effdff', '#4fd8ff', '#0a3e80'], 'Thách đấu']
  };
  const LV = (r) => +r.slice(1);
  const C = [200, 214]; // tâm huy hiệu
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => { const x = hex(a), y = hex(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  // tô theo dải màu: t 0 → sâu, 1 → chói
  const ramp = (R, t) => { t = Math.max(0, Math.min(1, t)) * (R.length - 1); const i = Math.min(R.length - 2, Math.floor(t)); return mix(R[i], R[i + 1], t - i); };
  // độ sáng của một mặt theo hướng pháp tuyến (ánh sáng từ trên trái)
  const LA = Math.atan2(-1, -0.55);
  const lit = (nx, ny) => 0.5 + 0.5 * Math.cos(Math.atan2(ny, nx) - LA);
  const pt = (p) => p.map((v) => v.toFixed(1)).join(' ');
  const poly = (ps, fill, extra) => `<path d="M${ps.map(pt).join(' L')} Z" fill="${fill}"${extra || ''}/>`;
  const scaleP = (ps, k, c) => ps.map(([x, y]) => [c[0] + (x - c[0]) * k, c[1] + (y - c[1]) * k]);

  /* khung vát cạnh: vòng ngoài chia thành các mặt hình thang, mỗi mặt một độ sáng */
  function bevel(O, k, M, lo, hi) {
    const I = scaleP(O, k, C);
    let s = '';
    for (let i = 0; i < O.length; i++) {
      const j = (i + 1) % O.length, mx = (O[i][0] + O[j][0]) / 2 - C[0], my = (O[i][1] + O[j][1]) / 2 - C[1];
      s += poly([O[i], O[j], I[j], I[i]], ramp(M, lo + (hi - lo) * lit(mx, my)));
    }
    s += `<path d="M${O.map(pt).join(' L')} Z" fill="none" stroke="${M[0]}" stroke-width="2.2" stroke-linejoin="round"/>`;
    s += `<path d="M${I.map(pt).join(' L')} Z" fill="none" stroke="${M[4]}" stroke-width="1.2" stroke-opacity=".55" stroke-linejoin="round"/>`;
    return { s, I };
  }
  /* lưỡi sắc có sống giữa: hai nửa sáng tối khác nhau */
  function blade(b, ang, len, w, M, lo) {
    const a = (ang * Math.PI) / 180, dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx;
    const tip = [b[0] + dx * len, b[1] + dy * len], l = [b[0] + nx * w, b[1] + ny * w], r = [b[0] - nx * w, b[1] - ny * w];
    const mid = [b[0] + dx * len * 0.18, b[1] + dy * len * 0.18];
    const f = (t) => ramp(M, (lo || 0.1) + 0.8 * t);
    return poly([tip, l, mid], f(lit(nx, ny))) + poly([tip, mid, r], f(lit(-nx, -ny)))
      + `<path d="M${pt(l)} L${pt(tip)} L${pt(r)}" fill="none" stroke="${M[0]}" stroke-width="1.6" stroke-linejoin="round"/>`
      + `<path d="M${pt(mid)} L${pt(tip)}" stroke="${M[4]}" stroke-width="1" stroke-opacity=".6"/>`
      + (blade.inlay ? poly([[b[0] + dx * len * 0.78, b[1] + dy * len * 0.78], [b[0] + dx * len * 0.22 + nx * w * 0.42, b[1] + dy * len * 0.22 + ny * w * 0.42], [b[0] + dx * len * 0.3, b[1] + dy * len * 0.3], [b[0] + dx * len * 0.22 - nx * w * 0.42, b[1] + dy * len * 0.22 - ny * w * 0.42]], blade.inlay, ' class="em-inlay" stroke="#fff" stroke-opacity=".7" stroke-width=".8"') : '');
  }
  // lưỡi năng lượng: bóng sáng mờ phía sau lưỡi kim loại (dài và rộng hơn), làm mờ bằng bộ lọc
  function eblade(b, ang, len, w) {
    const a = (ang * Math.PI) / 180, dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx;
    return poly([[b[0] + dx * len, b[1] + dy * len], [b[0] + nx * w, b[1] + ny * w], [b[0] - dx * 6, b[1] - dy * 6], [b[0] - nx * w, b[1] - ny * w]], 'currentColor');
  }
  const mirror = (b, ang) => [[400 - b[0], b[1]], 180 - ang];
  /* đá quý cắt mặt: các tam giác từ tâm ra cạnh, mặt trên (table) sáng hơn, một đốm sáng */
  function gem(cx, cy, w, h, n, G, id) {
    const V = [];
    for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i / n) * Math.PI * 2; V.push([cx + Math.cos(a) * w, cy + Math.sin(a) * h]); }
    const c = [cx - w * 0.08, cy - h * 0.1];
    const R = [G[2], mix(G[2], G[1], 0.5), G[1], G[0], '#ffffff'];
    let s = '';
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, mx = (V[i][0] + V[j][0]) / 2 - cx, my = (V[i][1] + V[j][1]) / 2 - cy;
      s += poly([c, V[i], V[j]], ramp(R, 0.08 + 0.78 * lit(mx, my) + (i % 2 ? 0 : 0.06)));
    }
    const T = scaleP(V, 0.42, c);
    s += poly(T, `url(#${id}-gt)`, ' opacity=".9"');
    // đường cạnh của các mặt cắt: từ góc mặt trên ra góc ngoài, sáng mảnh
    s += V.map((v, i) => `<path d="M${pt(T[i])} L${pt(v)}" stroke="#fff" stroke-width=".9" stroke-opacity="${i % 2 ? 0.25 : 0.55}"/>`).join('');
    s += `<path d="M${T.map(pt).join(' L')} Z" fill="none" stroke="#fff" stroke-width="1" stroke-opacity=".6"/>`;
    s += `<path d="M${V.map(pt).join(' L')} Z" fill="none" stroke="${G[2]}" stroke-width="2" stroke-linejoin="round"/>`;
    s += `<path d="M${pt([c[0] - w * 0.42, c[1] - h * 0.28])} L${pt([c[0] - w * 0.1, c[1] - h * 0.5])} L${pt([c[0] - w * 0.2, c[1] - h * 0.18])} Z" fill="#fff" opacity=".85"/>`;
    return `<g class="em-gem">${s}</g>`;
  }
  function svg(r, opt) {
    r = PAL[r] ? r : 'r1';
    const lv = LV(r), M = (opt && opt.metal) || PAL[r][0], G = (opt && opt.gem) || PAL[r][1], id = 'em' + r + (opt && opt.id ? opt.id : '');
    let back = '', mid = '', wr = '', wl = '', en = '';
    blade.inlay = lv >= 3 ? G[1] : '';
    // vòng hào quang (r5+): kim loại mảnh, r6+ có vạch, r7+ hai vòng, r8 thêm tia mảnh
    if (lv >= 8) {
      let ray = '';
      for (let i = 0; i < 32; i++) { const a = (i / 32) * Math.PI * 2, r1 = 152, r2 = i % 2 ? 170 : 186; ray += `<path d="M${pt([C[0] + Math.cos(a - 0.015) * r1, C[1] + Math.sin(a - 0.015) * r1])} L${pt([C[0] + Math.cos(a) * r2, C[1] + Math.sin(a) * r2])} L${pt([C[0] + Math.cos(a + 0.015) * r1, C[1] + Math.sin(a + 0.015) * r1])} Z" fill="${i % 2 ? M[2] : M[3]}" opacity=".5"/>`; }
      back += `<g class="em-halo">${ray}</g>`;
    }
    if (lv >= 5) {
      back += `<circle cx="${C[0]}" cy="${C[1]}" r="146" fill="none" stroke="${M[0]}" stroke-width="7"/><circle cx="${C[0]}" cy="${C[1]}" r="146" fill="none" stroke="url(#${id}-ring)" stroke-width="4.5"/>`;
      if (lv >= 7) back += `<circle cx="${C[0]}" cy="${C[1]}" r="132" fill="none" stroke="${M[3]}" stroke-width="1.2" stroke-opacity=".7"/>`;
      if (lv >= 6) for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; back += `<path class="em-dot" style="animation-delay:${(i * 0.25).toFixed(2)}s" d="M${pt([C[0] + Math.cos(a) * 140, C[1] + Math.sin(a) * 140])} L${pt([C[0] + Math.cos(a) * 154, C[1] + Math.sin(a) * 154])}" stroke="${M[4]}" stroke-width="3" stroke-linecap="round"/>`; }
    }
    // lưỡi cánh hai bên
    const nB = [0, 0, 1, 1, 2, 3, 4, 5, 6][lv];
    for (let i = 0; i < nB; i++) {
      // xếp lớp như cánh: lưỡi trên dài nhất chếch lên, các lưỡi dưới ngắn dần và xòe ngang
      const ang = -40 + i * 13, len = (lv >= 6 ? 132 : 104) - i * 14 + lv * 2, w = 19 + lv * 0.6 - i * 1.4;
      const b = [252, 168 + i * 17];
      wr += blade(b, ang, len, w, M, 0.12);
      const [mb, ma] = mirror(b, ang); wl += blade(mb, ma, len, w, M, 0.12);
      if (lv >= 3) en += eblade(b, ang, len * 1.22, w * 1.7) + eblade(mb, ma, len * 1.22, w * 1.7);
    }
    // mào trên đầu (r3+)
    const nC = [0, 0, 0, 1, 3, 3, 5, 5, 7][lv];
    for (let i = 0; i < nC; i++) {
      const k = i - (nC - 1) / 2, ang = -90 + k * 11, len = (lv >= 6 ? 78 : 62) + lv * 2 - Math.abs(k) * 15;
      mid += blade([C[0] + k * 14, 132 + Math.abs(k) * 6], ang, len, 11 + lv * 0.4, M, 0.15);
      if (lv >= 4) en += eblade([C[0] + k * 14, 132 + Math.abs(k) * 6], ang, len * 1.25, 18);
    }
    // mặt dây dưới (r5+)
    if (lv >= 5) { mid += blade([C[0], 306], 90, 40 + lv * 6, 10, M, 0.1); if (lv >= 7) { mid += blade([C[0] - 14, 300], 112, 34 + lv * 3, 7, M, 0.1); mid += blade([C[0] + 14, 300], 68, 34 + lv * 3, 7, M, 0.1); } }
    // khung: lục giác nhọn đầu đuôi (r6+ mười cạnh); r4+ thêm viền ngoài thứ hai
    const O = lv >= 6 ? [[200, 104], [246, 132], [272, 176], [272, 252], [244, 296], [200, 326], [156, 296], [128, 252], [128, 176], [154, 132]]
      : [[200, 110], [264, 152], [264, 262], [200, 322], [136, 262], [136, 152]];
    let frame = '';
    if (lv >= 4) frame += bevel(scaleP(O, 1.1, C), 0.9, M, 0.0, 0.7).s;
    const F = bevel(O, lv >= 4 ? 0.8 : 0.76, M, 0.12, 1);
    frame += F.s;
    const field = poly(scaleP(F.I, 0.985, C), `url(#${id}-f)`)
      // khắc chìm: tia từ đá quý tới các góc + một vòng đa giác nhỏ
      + scaleP(F.I, 0.9, C).map((v) => `<path d="M${pt(C)} L${pt(v)}" stroke="${M[3]}" stroke-width=".9" stroke-opacity=".22"/>`).join('')
      + `<path d="M${scaleP(F.I, 0.62, C).map(pt).join(' L')} Z" fill="none" stroke="${M[3]}" stroke-width=".9" stroke-opacity=".25"/>`;
    // đinh tán ở các góc khung: kim loại tròn (r1–r2), đá quý nhỏ cắt mặt (r3+)
    const studs = O.map((v, i) => {
      const [x, y] = scaleP([v], lv >= 4 ? 1.05 : 0.88, C)[0];
      if (lv >= 3 && i % (O.length > 6 ? 2 : 1) === 0) return `<g filter="url(#${id}-bl)">${gem(x, y, 5 + lv * 0.4, 6.5 + lv * 0.5, 4, G, id)}</g>`;
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.6" fill="${M[3]}" stroke="${M[0]}" stroke-width="1.2"/><circle cx="${(x - 1).toFixed(1)}" cy="${(y - 1.2).toFixed(1)}" r="1.3" fill="#fff" opacity=".9"/>`;
    }).join('');
    // hoa văn cuộn kim loại hai bên (r3+), r6+ thêm một tầng
    const scroll = (k) => { const S = `M262 ${206 + k * 30} C 302 ${194 + k * 30} 318 ${236 + k * 30} 292 ${244 + k * 30} C 274 ${249 + k * 30} 270 ${230 + k * 30} 284 ${228 + k * 30}`;
      return `<path d="${S}" fill="none" stroke="${M[0]}" stroke-width="6" stroke-linecap="round"/><path d="${S}" fill="none" stroke="url(#${id}-ring)" stroke-width="3.2" stroke-linecap="round"/>`; };
    let scr = ''; void scroll; // hoa văn cuộn: thử rồi bỏ (trông rối)
    scr = scr ? scr + `<g transform="matrix(-1 0 0 1 400 0)">${scr}</g>` : '';
    // tấm lưng tối phía sau khung (r2+), tạo chiều sâu nhiều lớp
    const plate = lv >= 2 ? poly(scaleP(O, lv >= 4 ? 1.2 : 1.1, [C[0], C[1] + 6]), M[0], ` stroke="${M[2]}" stroke-width="1.4" stroke-opacity=".6"`) : '';
    const gw = [0, 22, 24, 27, 30, 33, 36, 39, 42][lv], gh = gw * 1.45, gn = lv >= 7 ? 8 : lv >= 4 ? 6 : 4;
    const OO = scaleP(O, lv >= 4 ? 1.1 : 1, C);
    // kênh năng lượng phát sáng trong lòng khung, viền sáng hai màu (trắng trên trái, màu đá dưới phải), lớp bóng loáng
    const ring = `<path d="M${scaleP(F.I, 0.86, C).map(pt).join(' L')} Z" fill="none" stroke="${G[0]}" stroke-width="${lv >= 5 ? 2.4 : 1.8}" filter="url(#${id}-bl)" class="em-chan"/>`;
    const rim = `<path d="M${OO.map(pt).join(' L')} Z" fill="none" stroke="url(#${id}-rim)" stroke-width="3" stroke-linejoin="round" filter="url(#${id}-bl)"/>
      <path d="M${OO.map(pt).join(' L')} Z" fill="url(#${id}-gloss)" style="mix-blend-mode:screen"/>`;
    const energy = (en ? `<g filter="url(#${id}-blur)" color="${G[1]}" opacity="${0.45 + lv * 0.06}" style="mix-blend-mode:screen" class="em-energy">${en}</g>` : '')
      + `<circle cx="${C[0]}" cy="${C[1]}" r="${118 + lv * 4}" fill="url(#${id}-aura)" style="mix-blend-mode:screen" class="em-aura"/>`;
    const fl = (x, y, k) => `<path class="em-flare" d="M${x} ${y - 26 * k} L${x + 3 * k} ${y - 3 * k} L${x + 26 * k} ${y} L${x + 3 * k} ${y + 3 * k} L${x} ${y + 26 * k} L${x - 3 * k} ${y + 3 * k} L${x - 26 * k} ${y} L${x - 3 * k} ${y - 3 * k} Z" fill="#fff" filter="url(#${id}-bl)"/>`;
    return `<svg class="em-svg" viewBox="0 0 400 420" aria-hidden="true">
      <defs>
        <radialGradient id="${id}-f" cx=".5" cy=".42" r=".65"><stop offset="0" stop-color="${mix(G[2], M[1], 0.4)}"/><stop offset=".7" stop-color="${M[0]}"/><stop offset="1" stop-color="#05040c"/></radialGradient>
        <radialGradient id="${id}-gt" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".5" stop-color="${G[0]}" stop-opacity=".6"/><stop offset="1" stop-color="${G[1]}" stop-opacity=".2"/></radialGradient>
        <linearGradient id="${id}-ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${M[4]}"/><stop offset=".35" stop-color="${M[2]}"/><stop offset=".55" stop-color="${M[3]}"/><stop offset="1" stop-color="${M[1]}"/></linearGradient>
        <radialGradient id="${id}-gl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${G[1]}" stop-opacity=".8"/><stop offset="1" stop-color="${G[1]}" stop-opacity="0"/></radialGradient>
        <linearGradient id="${id}-s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <filter id="${id}-bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <filter id="${id}-in" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-color="#000" flood-opacity=".55"/></filter>
        <filter id="${id}-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
        <linearGradient id="${id}-rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="${G[1]}" stop-opacity="0"/><stop offset="1" stop-color="${G[0]}"/></linearGradient>
        <linearGradient id="${id}-gloss" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset=".22" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset=".53" stop-color="#fff" stop-opacity=".18"/><stop offset=".62" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <radialGradient id="${id}-aura" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${G[1]}" stop-opacity=".55"/><stop offset=".55" stop-color="${G[1]}" stop-opacity=".12"/><stop offset="1" stop-color="${G[1]}" stop-opacity="0"/></radialGradient>
        <radialGradient id="${id}-core" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".3" stop-color="${G[0]}" stop-opacity=".7"/><stop offset="1" stop-color="${G[1]}" stop-opacity="0"/></radialGradient>
        <clipPath id="${id}-c"><path d="M${scaleP(O, lv >= 4 ? 1.1 : 1, C).map(pt).join(' L')} Z"/></clipPath>
      </defs>
      ${energy}${back}
      <g class="em-wing em-wr" filter="url(#${id}-in)">${wr}</g><g class="em-wing em-wl" filter="url(#${id}-in)">${wl}</g>
      ${mid}${scr}${plate}${frame}${rim}${field}${ring}${studs}
      <circle cx="${C[0]}" cy="${C[1]}" r="${gw * 2.3}" fill="url(#${id}-gl)" class="em-gglow" style="mix-blend-mode:screen"/>
      <g filter="url(#${id}-bl)">${gem(C[0], C[1], gw, gh, gn, G, id)}</g>
      <circle cx="${C[0] - gw * 0.15}" cy="${C[1] - gh * 0.12}" r="${gw * 0.9}" fill="url(#${id}-core)" style="mix-blend-mode:screen"/>
      ${fl(C[0] - gw * 0.45, C[1] - gh * 0.42, 0.55 + lv * 0.08)}${lv >= 6 ? fl(C[0] + 52, 132, 0.4) : ''}
      <g clip-path="url(#${id}-c)"><rect class="em-sh" x="60" y="90" width="60" height="260" fill="url(#${id}-s)" transform="skewX(-18)"/></g>
    </svg>`;
  }
  /* Lớp hình nền: hào quang + tia sáng + hạt bay + vòng quỹ đạo; bậc càng cao càng bật nhiều lớp (CSS .em-bg.rN) */
  function bg(r) {
    r = PAL[r] ? r : 'r1';
    const lv = LV(r), n = [0, 0, 0, 0, 10, 16, 22, 28, 36][lv], M = PAL[r][0], G = PAL[r][1];
    let parts = '';
    for (let i = 0; i < n; i++) {
      const x = (i * 37 + 11) % 100, d = 6 + ((i * 13) % 7), dl = -((i * 1.7) % d), s = 2 + (i % 3);
      parts += `<i style="left:${x}%;width:${s}px;height:${s}px;animation-duration:${d}s;animation-delay:${dl.toFixed(1)}s"></i>`;
    }
    const tw = lv >= 5 ? Array.from({ length: lv * 2 }, (_, i) => { const a = (i / (lv * 2)) * Math.PI * 2, rr = 34 + (i % 3) * 7; return `<b style="left:${50 + Math.cos(a) * rr}%;top:${50 + Math.sin(a) * rr}%;animation-delay:${(i * 0.37).toFixed(2)}s"></b>`; }).join('') : '';
    return `<div class="em-bg ${r}" style="--e-lt:${M[3]};--e-md:${M[2]};--e-dk:${M[1]};--e-gm:${G[1]}" aria-hidden="true">
      <div class="em-stage"><div class="em-glow"></div>${lv >= 3 ? '<div class="em-rays"></div>' : ''}${lv >= 7 ? '<div class="em-orbit"><span></span><span></span><span></span></div>' : ''}
        ${svg(r, { id: 'bg' })}${tw}</div>
      ${n ? `<div class="em-parts">${parts}</div>` : ''}</div>`;
  }
  /* logo web /choi: dáng bậc Bạch kim (2 lưỡi mỗi bên, mào 3 lưỡi, viền ngoài) bằng vàng, đá ngọc bích xanh */
  const logo = (id) => svg('r4', { id: id || 'logo', metal: PAL.r3[0], gem: ['#d9fff4', '#2fd4a8', '#08503f'] });
  window.Emblem = { svg, bg, logo, names: PAL };
})();
