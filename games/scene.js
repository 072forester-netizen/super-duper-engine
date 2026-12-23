/* Cảnh trong ván của bản 2.0 (người dùng 2026-12-22 "Ok": áp dụng mẫu Nghe chọn chữ cho các trò còn lại).
   Mỗi trò là một nơi khác nhau dưới cùng một bình minh: Lobby.dawn('play') + một lớp hình bóng đứng trên chân trời.
   Đúng liên tiếp thì trời sáng dần (--sun 0–1) và đèn trong cảnh sáng thêm từng nhóm (--k). Hình vẽ bằng mã, màu lấy từ --tier-*.
   Tọa độ: khung 1200 × 480, chân trời ở y = 360; điện thoại chỉ thấy khoảng x 340–860. */
window.Scene = (() => {
  'use strict';
  const rng = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const f = (n) => +n.toFixed(1);
  const box = (x, y, w, h, c) => `<rect class="${c}" x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"/>`;
  const lamp = (x, y, r, k) => `<circle class="l" style="--k:${k}" cx="${f(x)}" cy="${f(y)}" r="${r}"/>`;
  // dãy núi: đường gấp mềm qua các đỉnh, đáy chìm dưới chân trời
  function range(seed, base, high, step, c) {
    const r = rng(seed), p = []; for (let x = -step; x <= 1200 + step; x += step) p.push([x + (r() - .5) * step * .5, base - high * (.35 + .65 * r()) * (.3 + .7 * Math.min(1, Math.abs(x - 600) / 260))]); // thấp dần ở giữa để thấy mặt trời
    let d = `M${p[0].map(f)}`; for (let i = 1; i < p.length - 1; i++) { const a = p[i], b = p[i + 1]; d += `Q${a.map(f)} ${f((a[0] + b[0]) / 2)} ${f((a[1] + b[1]) / 2)}`; }
    return `<path class="${c}" d="${d}V376H-200Z"/>`;
  }

  /* 句 Xếp câu: thành phố đang xây, mỗi câu đúng thêm một nhóm cửa sổ sáng */
  function city() {
    const r = rng(41); let far = '', mid = '', near = '', win = '';
    for (let x = -10; x < 1210;) { const w = 26 + r() * 40, h = 40 + r() * 120 * (1 - Math.abs(x - 600) / 1100); if (Math.abs(x + w / 2 - 600) > 62) far += box(x, 360 - h, w, h + 16, 'a'); x += w + r() * 8; }
    for (let x = -20; x < 1210;) {
      const w = 38 + r() * 38, h = 50 + r() * 110, y = 360 - h, gap = Math.abs(x + w / 2 - 600) < 90; // chừa khoảng trời ở giữa cho mặt trời
      if (!gap) { mid += box(x, y, w, h + 16, 'b') + (r() > .6 ? box(x + w / 2 - 1.5, y - 22, 3, 22, 'b') : '');
        for (let wy = y + 10; wy < 350; wy += 11) for (let wx = x + 7; wx < x + w - 8; wx += 10) if (r() > .62) win += `<rect class="l" style="--k:${Math.floor(r() * 6)}" x="${f(wx)}" y="${f(wy)}" width="4" height="5"/>`; }
      x += w + 4 + r() * 14;
    }
    // tháp nhiều tầng và cần cẩu
    let tower = ''; for (let i = 0; i < 6; i++) { const y = 360 - 61 - i * 27, w = 46 - i * 3.5; tower += `<path class="c" d="M${748 - w / 2 + 5} ${y + 27}L${f(748 - w / 2)} ${y}H${f(748 + w / 2)}L${f(748 + w / 2 - 5)} ${y + 27}Z"/><rect class="l" style="--k:${i}" x="${f(748 - w / 2 + 4)}" y="${y + 3}" width="${f(w - 8)}" height="2"/>`; }
    tower += '<path class="c" d="M722 376V326H774V376ZM736 164h24v-16h-8V104h-8v44h-8Z"/>';
    near = '<g class="c2"><path d="M438 376V170h8v206ZM404 178h154v6H404ZM442 150l-2 24h8ZM442 152L550 178M442 152L408 178"/><rect x="404" y="184" width="20" height="14"/></g><g class="sw"><path class="s2" d="M526 184v52"/><rect class="l on" x="515" y="236" width="22" height="12"/></g>'
      + '<path class="c" d="M456 376V262h54v114Z"/><path class="s2" d="M456 262v-16m18 16v-16m18 16v-16m18 16v-16"/>';
    return far + mid + win + tower + near;
  }

  /* 量 Lượng từ: chợ sớm, đèn lồng treo dọc phố */
  function market() {
    const r = rng(73); let s = range(9, 360, 120, 150, 'a'), stalls = '', lamps = '';
    for (let x = -30; x < 1210;) { const w = 70 + r() * 34, h = 84 + r() * 46, y = 360 - h, g = r(); // nhà phố mặt tiền cong
      s += `<path class="b" d="M${f(x)} 376V${f(y)}h${f(w * .22)}${g > .5 ? `q${f(w * .28)} -34 ${f(w * .56)} 0` : `v-14h${f(w * .12)}l${f(w * .16)} -14l${f(w * .16)} 14h${f(w * .12)}v14`}h${f(w * .22)}V376Z"/>`;
      for (let i = 0; i < 3; i++) if (r() > .4) s += `<rect class="l" style="--k:${Math.floor(r() * 6)}" x="${f(x + w * (.17 + i * .26))}" y="${f(y + 22)}" width="${f(w * .14)}" height="18"/>`;
      x += w; }
    for (let i = 0, x = 10; x < 1200; i++, x += 118 + r() * 12) { const w = 98, y = 306, n = 7; // sạp hàng: mái vải răng cưa, hàng hóa trên quầy
      let aw = `M${x - 8} ${y}l12 -24h${w - 8}l12 24`; for (let k = 0; k < n; k++) aw += `q${f(-(w + 16) / n / 2)} 11 ${f(-(w + 16) / n)} 0`;
      stalls += `<path class="c" d="${aw}Z"/><path class="c" d="M${x} ${y}h4v70h-4ZM${x + w - 4} ${y}h4v70h-4ZM${x - 2} 340h${w + 4}v36h-${w + 4}Z"/>`;
      for (let k = 0; k < 6; k++) { const q = 5 + r() * 4; stalls += `<circle class="c" cx="${f(x + 14 + k * 14)}" cy="${f(340 - q * .6)}" r="${f(q)}"/>`; }
      lamps += `<path class="g" d="M${x + 6} 340V${y + 8}H${x + w - 6}V340Z"/>`; }
    let rope = 'M-10 236'; const L = []; for (let x = -10; x < 1200; x += 150) { rope += `q75 46 150 0`; for (const t of [.18, .5, .82]) L.push([x + 150 * t, 236 + 46 * 2 * t * (1 - t)]); }
    lamps += `<path class="s2" d="${rope}"/>` + L.map(([x, y], i) => `<g class="sw" style="animation-delay:-${(i * .7) % 5}s"><path class="s2" d="M${f(x)} ${f(y)}v7"/><ellipse class="l" style="--k:${(i * 5) % 6}" cx="${f(x)}" cy="${f(y + 15)}" rx="8" ry="8.5"/></g>`).join('');
    return s + stalls + lamps;
  }

  /* 聲 Thanh điệu: bốn dải sáng đúng dáng bốn thanh bay lên từ chân trời */
  function voice() {
    const W = [['t1', 'M-40 96C240 92 960 92 1240 96'], ['t2', 'M-40 300C300 296 760 240 1240 96'], ['t3', 'M-40 150C260 170 420 300 620 300S980 200 1240 120'], ['t4', 'M-40 60C360 90 860 250 1240 322']];
    return W.map(([c, d], i) => `<g class="wv ${c}" style="animation-delay:-${i * 3.4}s">${[0, 7, 14, 21].map((o, k) => `<path d="${d}" transform="translate(0 ${o})" style="opacity:${[.62, .3, .16, .08][k]}"/>`).join('')}</g>`).join('') + range(31, 360, 60, 120, 'a') + range(17, 366, 34, 90, 'b');
  }

  /* 部 Ghép bộ thủ: sơn thủy, đình trên mỏm núi, thuyền trên sông */
  function ink() {
    // núi đá vôi: từng ngọn cao, vai tròn, lớp xa nhạt hơn
    const peak = (x, w, h, c) => `<path class="${c}" d="M${x - w} 376C${x - w * .7} ${360 - h * .3} ${x - w * .62} ${360 - h * .86} ${x - w * .2} ${360 - h * .97}S${x + w * .4} ${360 - h * .9} ${x + w * .56} ${360 - h * .5} ${x + w * .8} 350 ${x + w * 1.1} 376Z"/>`;
    return [[60, 120, 190], [250, 100, 250], [410, 84, 176], [505, 70, 104], [720, 76, 150], [830, 96, 236], [1010, 120, 200], [1150, 90, 260]].map((a) => peak(...a, 'a hz')).join('')
      + [[150, 90, 150], [335, 78, 170], [455, 60, 84], [770, 66, 110], [905, 88, 168], [1090, 96, 140]].map((a) => peak(...a, 'a')).join('') + range(57, 366, 60, 130, 'b')
      + '<path class="c" d="M-10 376V286q60 -30 120 -20t110 26 110 34 92 50ZM1210 376V250q-60 -26 -130 -4t-120 44 -104 40 -70 46Z"/>'
      + '<path class="c" d="M1000 262h40v-20h8q-22 -8 -28 -26q-6 18 -28 26h8Z"/>' + lamp(1020, 252, 4, 1)
      + '<path class="c" d="M838 330h34v-16h7q-19 -7 -24 -22q-5 15 -24 22h7Z"/>' + lamp(855, 322, 4, 2)
      + '<g class="bt"><path class="c" d="M392 370q32 12 72 0l-8 10q-26 6 -54 0ZM430 368v-30l18 26Z"/>' + '<circle class="l on" cx="408" cy="366" r="3"/></g>'
      + [[560, 150, 1], [600, 132, .8], [640, 156, .7], [676, 138, .6]].map(([x, y, z]) => `<path class="s3" d="M${x} ${y}q${8 * z} ${-8 * z} ${14 * z} 0q${8 * z} ${-8 * z} ${14 * z} 0"/>`).join('');
  }

  /* 首 Học bộ thủ: cây lớn, bộ thủ là gốc của chữ; mỗi bộ đúng thêm một chùm lá sáng, rễ sáng dưới mặt đất */
  function tree() {
    const r = rng(12); let wood = '', leaf = '', back = '', root = ''; const X = 768;
    const grow = (x, y, a, len, w, d) => { const x2 = x + Math.cos(a) * len, y2 = y - Math.sin(a) * len; wood += `<path class="wd" stroke-width="${f(w)}" d="M${f(x)} ${f(y)}Q${f((x + x2) / 2 + (r() - .5) * len * .3)} ${f((y + y2) / 2)} ${f(x2)} ${f(y2)}"/>`;
      if (d < 3) for (let i = 0; i < (d ? 5 : 12); i++) { const q = 6 + r() * 9; const on = r() > .55, c = `<circle class="${on ? 'l' : 'b'} lf" style="--k:${Math.floor(r() * 6)}" cx="${f(x2 + (r() - .5) * 54)}" cy="${f(y2 + (r() - .5) * 38)}" r="${f(q)}"/>`; if (on) leaf += c; else back += c; }
      if (d) for (const da of (d > 3 ? [-.62, .05, .58] : [-.5, .44])) grow(x2, y2, a + da + (r() - .5) * .2, len * (.72 + r() * .1), w * .64, d - 1); };
    grow(X, 372, 1.57, 70, 17, 4);
    const sprout = (x, y, a, len, w, d) => { const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len; root += `<path class="rt" stroke-width="${f(w)}" d="M${f(x)} ${f(y)}Q${f((x + x2) / 2)} ${f(y2 - (y2 - y) * .2)} ${f(x2)} ${f(y2)}"/>`; if (d) for (const da of [-.42, .46]) sprout(x2, y2, a + da, len * .74, w * .6, d - 1); };
    for (const a of [.3, .85, 1.57, 2.3, 2.85]) sprout(X, 372, a, 40, 4, 3);
    return range(19, 360, 84, 170, 'a') + range(44, 366, 30, 130, 'b') + '<g class="tr">' + root + back + wood + leaf + '</g>';
  }

  /* 填 Điền từ: cây cầu thiếu một nhịp ở giữa, điền đúng thì nhịp cầu hạ xuống khớp vào */
  function bridge() {
    const y = 292, P = [-60, 90, 240, 390, 540]; let s = range(27, 360, 120, 180, 'a') + range(63, 366, 34, 120, 'b'), span = '', lamps = '';
    for (const x of P) for (const q of [x, 1200 - x]) { const d = q < 600 ? 1 : -1; if (Math.abs(q - 600) > 61) span += `<path class="c" d="M${q - 11} ${y}h22v84h-22Z"/>`; if (Math.abs(q + 150 * d - 600) >= 60 && Math.abs(q - 600) > 61) span += `<path class="c" d="M${q} ${y}h${150 * d}v84h${-10 * d}Q${q + 140 * d} ${y + 18} ${q + 75 * d} ${y + 18}T${q + 10 * d} ${y + 84}h${-10 * d}Z"/>`; }
    span += `<path class="c" d="M-60 ${y - 6}H540v12H-60ZM660 ${y - 6}H1260v12H660ZM529 ${y}h11v84h-22ZM660 ${y}h11l11 84h-22Z"/>`;
    for (let i = 0; i < 9; i++) for (const x of [510 - i * 62, 690 + i * 62]) { span += `<path class="s2" d="M${x} ${y - 6}v-26"/>`; lamps += lamp(x, y - 34, 4.5, i % 6); }
    const mid = `<g class="gap"><path class="c" d="M540 ${y - 6}h120v14q-60 -2 -60 0t-60 0Z"/><path class="c" d="M540 ${y + 4}h120v18q-60 -30 -120 0Z"/><path class="e" d="M540 ${y - 7}h120"/></g>`;
    return s + span + `<path class="e dim" d="M-60 ${y - 7}H540M660 ${y - 7}H1260"/>` + mid + lamps;
  }

  /* 對 Lật cặp: đôi hạc bay trên biển mây; thẻ ghép xong tan đi để lộ dần cảnh */
  function cranes() {
    const cloud = (x, y, z, c) => `<g class="${c}" transform="translate(${x} ${y}) scale(${z})">${[[0, 0, 22], [26, -16, 24], [62, -30, 34], [98, -12, 26], [124, 4, 20]].map((q) => `<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}"/>`).join('')}<path d="M-22 0H144V${f((560 - y) / z)}H-22Z"/></g>`;
    const bird = (x, y, z, dl) => `<g class="fy" style="animation-delay:-${dl}s"><g transform="translate(${x} ${y}) scale(${z})"><path class="wh" d="M0 0C20 -14 46 -16 70 -6C92 -10 112 -22 140 -26L150 -23L138 -19C112 -12 96 2 72 10C46 18 18 14 -34 20L-60 26C-44 12 -20 6 0 0Z"/><path class="wh" d="M22 -6C10 -44 -14 -78 -56 -100C-50 -84 -54 -78 -60 -78C-50 -66 -50 -60 -56 -58C-40 -44 -26 -20 -6 4Z"/><path class="wh f" d="M44 -6C52 -40 78 -74 112 -92C104 -76 108 -70 114 -70C102 -58 100 -52 104 -48C86 -36 74 -18 62 2Z"/><path class="c" d="M138 -26l12 3l22 -2l-22 -4Z"/></g></g>`;
    return range(8, 356, 150, 200, 'a') + range(33, 362, 74, 140, 'b') + [[380, 330, 1.1], [620, 344, 1.3], [820, 326, .9], [120, 336, 1.3], [1000, 340, 1.4], [500, 372, 1.6], [760, 378, 1.5], [260, 380, 1.4], [980, 388, 1.5]].map(([x, y, z], i) => cloud(x, y, z, i < 5 ? 'cl' : 'cl n')).join('') + '<path class="cl n" d="M-200 404H1400V900H-200Z"/>' + bird(470, 190, .95, 0) + bird(640, 96, .72, 4);
  }

  /* 播 Nghe hội thoại: đài phát thanh trên đồi, sóng lan từ đỉnh tháp, đèn làng dưới chân đồi sáng dần khi nghe đúng */
  function radio() {
    const r = rng(29), X = 772, top = 92, base = 306; let tower = '', dots = '', waves = '', town = '';
    const half = (y) => 5 + (y - top) / (base - top) * 23; // nửa bề rộng tháp ở độ cao y
    for (let i = 0; i < 8; i++) { const y = top + i * (base - top) / 8, z = top + (i + 1) * (base - top) / 8, a = half(y), b = half(z); tower += `<path class="s2" d="M${f(X - a)} ${f(y)}L${f(X + b)} ${f(z)}M${f(X + a)} ${f(y)}L${f(X - b)} ${f(z)}M${f(X - b)} ${f(z)}H${f(X + b)}"/>`; }
    tower += `<path class="s2" d="M${X - 5} ${top}L${X - 28} ${base}M${X + 5} ${top}L${X + 28} ${base}M${X} ${top}V${top - 46}"/><path class="c" d="M${X - 9} ${top - 4}h18v7h-18ZM${X - 22} ${top + 78}q-13 9 0 18ZM${X + 23} ${top + 104}q13 9 0 18Z"/>`;
    for (let i = 0; i < 3; i++) dots += lamp(X, top - 46 + i * 66, i ? 3.5 : 5, i ? i * 2 : 0);
    for (let i = 0; i < 4; i++) { const q = 34 + i * 30; for (const d of [1, -1]) waves += `<path class="e rw" style="--w:${i}" d="M${f(X + d * q * .8)} ${f(top - 46 - q * .6)}A${q} ${q} 0 0 ${d > 0 ? 1 : 0} ${f(X + d * q * .8)} ${f(top - 46 + q * .6)}"/>`; }
    const hill = '<path class="c" d="M470 376C560 372 640 330 706 310Q772 292 838 310C920 334 1040 366 1210 376Z"/>';
    const house = `<path class="c" d="M${X + 44} 316v-30l26 -14 26 14v34Z"/><rect class="l on" x="${X + 56}" y="292" width="10" height="9"/><rect class="l" style="--k:1" x="${X + 74}" y="292" width="10" height="9"/>`;
    for (let x = 20; x < 640; x += 30 + r() * 16) { const w = 22 + r() * 16, h = 16 + r() * 20, y = 366 - h; town += `<path class="b" d="M${f(x)} 376V${f(y)}l${f(w / 2)} ${f(-7 - r() * 6)} ${f(w / 2)} ${f(7 + r() * 4)}V376Z"/>` + (r() > .3 ? `<rect class="l" style="--k:${Math.floor(r() * 6)}" x="${f(x + w * .3)}" y="${f(y + 8)}" width="6" height="7"/>` : ''); }
    return range(14, 360, 130, 170, 'a') + range(52, 366, 50, 130, 'b') + town + hill + house + waves + tower + dots;
  }

  /* 溫 Ôn câu sai: bến cảng có hải đăng, câu đã quên như thuyền tìm đường về; mỗi câu nhớ lại thêm một chiếc sáng đèn vào bến */
  function harbor() {
    const r = rng(17), X = 742; let sea = '', boats = '', town = '';
    const beam = `<path class="g" d="M${X} 176L-40 96V214ZM${X} 176L1240 120V226Z"/>`;
    const light = `<path class="c" d="M${X - 13} 196h26l9 150h-44ZM${X - 19} 190h38v7h-38ZM${X - 11} 164h22v26h-22ZM${X - 14} 164q14 -20 28 0Z"/><path class="c" d="M${X - 1.5} 140h3v12h-3Z"/><rect class="l on" x="${X - 7}" y="169" width="14" height="15"/>`
      + [214, 250, 286].map((y, i) => `<rect class="l" style="--k:${i * 2}" x="${X - 3}" y="${y}" width="6" height="9"/>`).join('');
    const rock = `<path class="c" d="M${X - 96} 376Q${X - 60} 336 ${X - 26} 342H${X + 30}Q${X + 80} 338 ${X + 150} 376Z"/>`;
    for (let x = 900; x < 1210; x += 26 + r() * 14) { const w = 24 + r() * 14, h = 18 + r() * 26, y = 366 - h; town += `<path class="b" d="M${f(x)} 376V${f(y)}l${f(w / 2)} ${f(-8 - r() * 5)} ${f(w / 2)} ${f(8 + r() * 4)}V376Z"/>` + (r() > .35 ? `<rect class="l" style="--k:${Math.floor(r() * 6)}" x="${f(x + w * .3)}" y="${f(y + 9)}" width="6" height="7"/>` : ''); }
    [[566, 366, .8], [470, 374, 1.1], [650, 380, 1.15], [376, 384, 1.3], [250, 376, 1.1], [120, 386, 1.4]].forEach(([x, y, z], k) => {
      boats += `<g class="sw" style="animation-delay:-${k * 1.3}s"><g transform="translate(${x} ${y}) scale(${z})"><path class="c" d="M-26 0H26L18 11H-18ZM-1.5 0V-38H1.5V0ZM4 -35Q24 -22 22 -5H4ZM-4 -30Q-18 -18 -18 -5H-4Z"/><circle class="l" style="--k:${k}" cx="-22" cy="-6" r="4"/></g></g>`;
    });
    for (let i = 0; i < 4; i++) sea += `<path class="e dim" d="M${f(90 + i * 260 + r() * 90)} ${f(382 + (i % 2) * 7)}h${f(40 + r() * 90)}"/>`;
    return range(23, 360, 90, 180, 'a') + range(61, 366, 34, 140, 'b') + beam + town + rock + light + sea + boats;
  }

  const DRAW = { again: harbor, conv: radio, order: city, measure: market, tones: voice, parts: ink, rad: tree, fill: bridge, pairs: cranes }, memo = {};
  const html = (k, sun = 0) => Lobby.dawn('play', sun).replace('class="dawn play"', `class="dawn play p-${k}"`).replace('</div>', `<svg class="sn" viewBox="0 0 1200 480"><circle class="su" cx="600" cy="336" r="30"/>${memo[k] = memo[k] || DRAW[k]()}</svg></div>`);
  const el = () => document.querySelector('.gm-arena .dawn.play');
  // đúng liên tiếp n câu: 6 câu là sáng hẳn
  const lit = (n) => Math.min(n, 6) / 6;
  const light = (n) => { const d = el(); if (d) d.style.setProperty('--sun', lit(n)); };
  // chân trời nằm ở tỉ lệ y của phần tử at (1 = mép dưới), cộng thêm dy điểm, theo khi đổi cỡ màn hình
  function at(node, y = 1, dy = 0) {
    const d = el(); if (!d || !node) return;
    const put = () => {
      // điện thoại xoay ngang: cảnh nằm nửa trái, chân trời dưới câu hỏi
      if (innerHeight <= 500 && innerWidth >= 560) { d.style.setProperty('--hx', innerWidth * .27 + 'px'); d.style.setProperty('--hy', innerHeight * .74 + 'px'); return; }
      const r = node.getBoundingClientRect(); d.style.setProperty('--hx', r.left + r.width / 2 + 'px'); d.style.setProperty('--hy', r.top + r.height * y + dy + 'px');
    };
    put(); const ro = new ResizeObserver(() => (d.isConnected && node.isConnected ? put() : ro.disconnect())); ro.observe(node); ro.observe(document.body);
  }
  return { html, lit, light, at };
})();
