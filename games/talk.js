/* 話 Giao tiếp nhập vai "Phố Nguyệt Hà": khung chat bản 2.x (người dùng 2026-12-22: luồng web thiết kế khung chat, luồng nội dung viết truyện).
   Trời phía sau chạy theo đồng hồ trong truyện: mặt trời, mặt trăng, màu trời, đèn cửa sổ và dãy phố đổi theo giờ và nơi chốn của từng cảnh.
   Truyện và giọng thu sẵn nằm ở games/world/ (story.js, voice.js, voice/*.mp3), sinh bởi tools/world; luật dữ liệu ở tools/world/README.md. Không sửa tay ở đây.
   games.js nạp tệp này khi mở trò, rồi gọi Talk.open(ctx). Tiến độ lưu ở localStorage 'choi.world2'. Luật giao diện: DESIGN.md §9 "Khung chat". */
window.Talk = (() => {
  'use strict';
  const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const OUT = 'cubic-bezier(.22, 1, .36, 1)';
  let C, W, P, ST; // C: những thứ games.js đưa sang; W, P, ST: thế giới, nhân vật, truyện

  /* flags: điều đã xảy ra ở mọi vai, mọi chương, nên chương sau nhớ chương trước. last: kết gần nhất của từng chương. run: ván đang dở. */
  const SV = { flags: {}, rels: {}, ends: {}, last: {}, run: null, role: '' };
  try { Object.assign(SV, JSON.parse(localStorage.getItem('choi.world2') || '{}')); } catch (e) { /* không đọc được thì chơi từ đầu */ }
  const save = () => { try { localStorage.setItem('choi.world2', JSON.stringify(SV)); } catch (e) { /* không lưu được thì vẫn chơi */ } };
  const roleOf = (k) => W.roles.find((r) => r.chs.includes(k));
  const endsOf = (k) => Object.values(ST[k].nodes).filter((n) => n.end).length;

  /* ---------- Trời theo giờ ----------
     Mỗi mốc: phút trong ngày, màu đỉnh trời, giữa trời, chân trời. Trời không bao giờ sáng quá mức chữ trắng đọc được. */
  const SKY = [[0, '070c20', '0d1636', '1c2850'], [285, '0a1130', '1a2350', '3c3a68'], [335, '16224f', '4c4778', 'c9786c'], [385, '1b3767', '6a6c98', 'f7b983'], [480, '174873', '3a7aa6', 'e9d3ac'],
    [720, '15507f', '2f7fae', 'a8d4df'], [930, '1a4b7c', '44799f', 'e8cf9c'], [1035, '21376c', '7a5680', 'ffa65f'], [1095, '18224f', '513a70', 'd8696a'], [1160, '0c1434', '1f2352', '4c3f72'], [1230, '080d24', '101a3e', '232f5c'], [1440, '070c20', '0d1636', '1c2850']];
  const rgb = (h) => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  function skyAt(m) {
    m = ((m % 1440) + 1440) % 1440;
    let i = 1; while (SKY[i][0] < m) i++;
    const a = SKY[i - 1], b = SKY[i], t = (m - a[0]) / (b[0] - a[0]), mix = (k) => `rgb(${rgb(a[k]).map((v, j) => Math.round(v + (rgb(b[k])[j] - v) * t)).join(' ')})`;
    const day = (m - 330) / 780, isDay = day > 0 && day < 1, q = isDay ? day : (((m - 1110 + 1440) % 1440) / 660);
    const night = m < 300 || m > 1170 ? 1 : m < 400 ? (400 - m) / 100 : m > 1050 ? (m - 1050) / 120 : 0;
    return { '--s1': mix(1), '--s2': mix(2), '--s3': mix(3), '--sx': (12 + 76 * q).toFixed(1) + '%', '--sh': Math.sin(Math.PI * Math.min(1, Math.max(0, q))).toFixed(3), '--nt': night.toFixed(2), day: isDay };
  }
  const css = (s) => Object.entries(s).filter(([k]) => k !== 'day').map(([k, v]) => `${k}:${v}`).join(';');
  const skyHtml = (m, kind, cls = '') => { const s = skyAt(m); return `<div class="tw-sky ${cls}${s.day ? ' day' : ''}" style="${css(s)}" aria-hidden="true"><i class="tw-star"></i><i class="tw-orb"></i><div class="tw-town">${town(kind)}</div><b class="tw-riv"></b>${cls ? '' : '<u class="tw-rain"></u>'}</div>`; };
  function setSky(m, kind) {
    const el = $('.tw > .tw-sky'), s = skyAt(m); if (!el) return;
    el.classList.toggle('day', s.day);
    Object.entries(s).forEach(([k, v]) => { if (k !== 'day') el.style.setProperty(k, v); });
    const t = $('.tw-town', el), svg = $('svg', t);
    if (svg.dataset.k === kind) return;
    // đổi nơi: phố cũ chìm xuống sau chân trời, phố mới nhô lên
    const put = () => { t.innerHTML = town(kind); if (!still()) t.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: 900, easing: OUT }); };
    if (still()) put(); else t.animate([{ transform: 'none' }, { transform: 'translateY(100%)' }], { duration: 420, easing: 'ease-in' }).finished.then(put, put);
  }

  /* ---------- Dãy phố ----------
     Khung 1200 × 240, mặt đất ở y = 240; điện thoại chỉ thấy khoảng x 340–860 nên nhà chính nằm giữa. */
  const PLACE = [[/Lớp|trường/i, 'school'], [/Công ty/, 'city'], [/^Ga/, 'station'], [/Hiệu sách|Đài Nam$/, 'temple'], [/khám|viện/i, 'clinic'], [/Ngân hàng/, 'bank'], [/Chợ/, 'market'], [/Quán/, 'cafe']];
  const kindOf = (pl) => (PLACE.find(([r]) => r.test(pl)) || [0, 'street'])[1];
  const rng = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; }, f = (n) => +n.toFixed(1);
  const R = (c, x, y, w, h) => `<rect class="${c}" x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"/>`;
  function towers(seed, hi, gap) { // lớp nhà xa
    const r = rng(seed); let s = '';
    for (let x = -10; x < 1210;) { const w = 24 + r() * 40, h = 40 + r() * hi; if (!gap || Math.abs(x + w / 2 - 600) > gap) s += R('t1', x, 240 - h, w, h); x += w + 2 + r() * 10; }
    return s;
  }
  function shops(seed, from = 0, to = 0) { // nhà ống Đài Loan: hành lang 騎樓, bồn nước trên mái, biển hiệu dọc
    const r = rng(seed); let s = '';
    for (let x = -30; x < 1220;) {
      const w = 58 + r() * 30, h = 78 + r() * 52, y = 240 - h, n = Math.floor((h - 34) / 24);
      if (x + w > from && x < to) { x = to; continue; }
      s += R('t2', x, y, w, h) + (r() > .5 ? R('t2', x + w * .2, y - 14, 18, 10) + R('t2', x + w * .2 + 3, y - 5, 2, 6) + R('t2', x + w * .2 + 13, y - 5, 2, 6) : R('t2', x + w * .5, y - 9, w * .42, 10));
      for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) if (r() > .36) s += R('w' + (r() > .5 ? ' dm' : ''), x + w * (.12 + k * .28), y + 10 + i * 24, w * .18, 12);
      s += R('t3', x + 5, 214, w - 10, 26) + (r() > .4 ? R('ar', x + 12, 222, w - 24, 18) : '');
      if (r() > .45) s += R('sg', x + w - 4, y + 12, 9, 34);
      x += w + (r() > .8 ? 12 : 1);
    }
    return s;
  }
  const pole = (x) => `<path class="ln" d="M${x} 240V158q0 -10 12 -10"/><circle class="w" cx="${x + 13}" cy="150" r="4"/>`;
  const palm = (x, h) => `<path class="ln" d="M${x} 240q4 ${-h / 2} 0 ${-h}"/><path class="t3" d="M${x} ${240 - h}q-20 -14 -32 6q16 -8 32 -6q-14 -20 -28 -16q18 0 28 16q6 -20 24 -20q-14 4 -24 20q18 -10 34 4q-18 -6 -34 -4Z"/>`;
  const DRAW = {
    street: () => towers(7, 60) + shops(23) + pole(470) + pole(742),
    cafe: () => towers(7, 60) + shops(23, 520, 690) + `<path class="t2" d="M524 240V176H686V240Z"/><path class="t2" d="M516 178l14 -26h150l14 26Z"/><path class="sg" d="M530 190h150l6 14H524Z"/>${R('w', 538, 208, 44, 32)}${R('w', 628, 208, 44, 32)}${R('t3', 592, 206, 26, 34)}<circle class="w" cx="605" cy="166" r="8"/><path class="ln" d="M520 204v8M690 204v8"/><ellipse class="lp" cx="520" cy="219" rx="6" ry="7"/><ellipse class="lp" cx="690" cy="219" rx="6" ry="7"/>` + pole(470) + pole(742),
    school: () => towers(31, 44) + `<path class="t2" d="M380 240V152H820V240ZM566 152v-34l34 -20 34 20v34Z"/><circle class="w" cx="600" cy="126" r="9"/>` + Array.from({ length: 14 }, (_, i) => (Math.abs(i - 6.5) < 1 ? '' : R(i % 3 ? 'w' : 'w dm', 394 + i * 30, 166, 18, 16) + R(i % 4 ? 'w dm' : 'w', 394 + i * 30, 196, 18, 16))).join('') + R('t3', 584, 196, 32, 44) + [330, 356, 846, 874, 220, 980].map((x, i) => palm(x, 74 + (i % 3) * 12)).join('') + R('t3', -20, 224, 380, 16) + R('t3', 840, 224, 400, 16),
    city: () => { const r = rng(57); let s = towers(11, 110, 40); for (let x = 0; x < 1200;) { const w = 54 + r() * 34, h = 96 + r() * 90; if (Math.abs(x + w / 2 - 700) > 46) { s += R('t2', x, 240 - h, w, h); for (let y = 250 - h; y < 230; y += 14) for (let q = x + 7; q < x + w - 10; q += 12) if (r() > .5) s += R(r() > .6 ? 'w' : 'w dm', q, y, 6, 7); } x += w + 6 + r() * 16; }
      for (let i = 0; i < 7; i++) { const y = 206 - i * 21, w = 40 - i * 2.5; s += `<path class="t3" d="M${f(700 - w / 2 + 5)} ${y + 21}L${f(700 - w / 2)} ${y}H${f(700 + w / 2)}L${f(700 + w / 2 - 5)} ${y + 21}Z"/>${R('w', 700 - w / 2 + 6, y + 6, w - 12, 3)}`; } return s + '<path class="t3" d="M676 240V226H724V240ZM697 80V44h6V80Z"/>'; },
    station: () => towers(41, 80) + `<path class="t2" d="M330 240V166q270 -62 540 0V240Z"/><path class="t3" d="M310 170q290 -72 580 0l-6 8q-284 -66 -568 0Z"/><circle class="w" cx="600" cy="162" r="11"/>` + Array.from({ length: 13 }, (_, i) => R(i % 3 ? 'w dm' : 'w', 352 + i * 39, 188, 26, 20)).join('') + '<path class="t3" d="M250 240V218h640q26 0 36 22Z"/>' + Array.from({ length: 18 }, (_, i) => R('w', 266 + i * 34, 222, 20, 8)).join(''),
    temple: () => shops(67, 440, 760) + `<path class="t2" d="M470 240V188H730V240Z"/><path class="t3" d="M446 176q26 12 54 -6l24 -22h152l24 22q28 18 54 6q-10 22 -40 22H486q-30 0 -40 -22Z"/><path class="t3" d="M520 150q16 4 28 -12h104q12 16 28 12q-6 12 -24 12H544q-18 0 -24 -12Z"/>` + [488, 530, 654, 696].map((x) => R('t3', x, 196, 8, 44)).join('') + R('w', 566, 204, 68, 36) + '<ellipse class="lp" cx="512" cy="208" rx="8" ry="9"/><ellipse class="lp" cx="688" cy="208" rx="8" ry="9"/>',
    clinic: () => towers(7, 60) + shops(23, 516, 684) + R('t2', 520, 132, 160, 108) + R('t3', 520, 206, 160, 34) + R('w', 534, 214, 56, 26) + R('w', 610, 214, 56, 26) + [0, 1, 2].map((i) => R(i % 2 ? 'w dm' : 'w', 536 + i * 50, 176, 30, 16)).join('') + '<path class="sg" d="M594 142h12v8h8v12h-8v8h-12v-8h-8v-12h8Z"/>' + pole(470) + pole(742),
    bank: () => towers(11, 90) + shops(89, 480, 720) + '<path class="t2" d="M486 240V150H714V240Z"/><path class="t3" d="M476 154L600 108L724 154Z"/>' + [500, 542, 584, 626, 668].map((x) => R('t3', x + 2, 160, 14, 68)).join('') + [520, 562, 604, 646].map((x) => R('w', x + 2, 172, 16, 56)).join('') + R('t3', 476, 228, 248, 12) + '<circle class="w" cx="600" cy="137" r="7"/>',
    market: () => { let s = shops(103), l = ''; for (let i = 0, x = -10; x < 1200; i++, x += 112) { s += `<path class="sg${i % 2 ? ' b' : ''}" d="M${x} 196l10 -22h76l10 22q-8 9 -16 0q-8 9 -16 0q-8 9 -16 0q-8 9 -16 0q-8 9 -16 0q-8 9 -16 0Z"/>${R('w', x + 8, 202, 80, 22)}${R('t3', x + 2, 222, 92, 18)}`; }
      for (let x = -20; x < 1200; x += 150) { l += `<path class="ln" d="M${x} 118q75 44 150 0"/>`; for (const t of [.2, .5, .8]) l += `<ellipse class="lp" cx="${x + 150 * t}" cy="${f(126 + 88 * t * (1 - t))}" rx="7" ry="8"/>`; } return s + l; }
  };
  const memo = {};
  const town = (k) => memo[k] || (memo[k] = `<svg viewBox="0 0 1200 240" preserveAspectRatio="xMidYMax meet" data-k="${k}">${(DRAW[k] || DRAW.street)()}</svg>`);

  /* ---------- Giọng nói ----------
     Mỗi người một giọng. Có giọng thu sẵn thì cắt đúng đoạn của câu trong tệp âm thanh của chương; chưa thu thì dùng giọng của máy. */
  const SS = window.speechSynthesis, SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const MALE = /zhiwei|yunjhe|eddy|reed|rocko|grandpa/i;
  let voices = [], VC = {}, pack = {}, talking = false, turn = 0, url = '';
  if (SS) { const g = () => { voices = SS.getVoices(); }; g(); if (SS.addEventListener) SS.addEventListener('voiceschanged', g); }
  const au = new Audio();
  const quiet = () => { talking = false; if (C) C.duck(false); $$('.tw .talk').forEach((x) => x.classList.remove('talk')); };
  ['ended', 'error', 'pause'].forEach((e) => au.addEventListener(e, quiet));
  const soundOn = () => C.G.sound !== false;
  const clip = (t, who) => VC[(who || '') + '|' + t], canSay = (t, who) => !!clip(t, who) || !!(SS && voices.length);
  /* Tệp giọng cả chương nặng vài MB nên chỉ xin đúng đoạn byte của câu sắp nói; nơi nào không cho xin từng đoạn (trả 200) thì dùng luôn cả tệp vừa nhận. */
  function loadVoice(k) { VC = (window.VOICE || {})[k] || {}; pack = { url: C.url(`world/voice/${k}.mp3`), got: {}, first: null, whole: null }; }
  function grab(h) {
    const pk = pack, key = h[0], cut = () => pk.whole.slice(h[0], h[0] + h[1]);
    if (pk.whole) return Promise.resolve(cut());
    if (pk.got[key]) return pk.got[key];
    const ask = () => fetch(pk.url, { headers: { Range: `bytes=${h[0]}-${h[0] + h[1] - 1}` } }).then((r) => { if (!r.ok) throw 0; return r.arrayBuffer().then((b) => { if (r.status === 206) return b; pk.whole = b; return cut(); }); });
    const p = pk.first ? pk.first.then(() => (pk.whole ? cut() : ask())) : ask(); // câu đầu cho biết máy chủ có trả từng đoạn không
    if (!pk.first) pk.first = p.catch(() => {});
    pk.got[key] = p; p.catch(() => { delete pk.got[key]; });
    return p;
  }
  const ready = (l, who) => { const h = l && soundOn() && clip(l[0], who); if (h) grab(h).catch(() => {}); };
  const hush = () => { turn++; au.pause(); if (SS) SS.cancel(); quiet(); };
  function voiceFor(who) {
    const n = (v) => v.lang.replace('_', '-').toLowerCase(), p = P[who];
    const tw = ['zh-tw', 'zh-hant', 'cmn-hant', 'zh'].map((c) => voices.filter((v) => n(v).startsWith(c))).find((l) => l.length) || [];
    if (!p) return [tw[0]];
    const same = tw.filter((v) => MALE.test(v.name) === (p.g === 'm')), pool = same.length ? same : tw;
    return [pool[Object.keys(P).filter((k) => P[k].g === p.g).indexOf(who) % pool.length], p.g === 'm' && same.length > 0];
  }
  function speak(t, who, from) {
    hush(); const me = turn, h = clip(t, who), on = () => { C.duck(true); if (from) from.classList.add('talk'); };
    if (h) {
      talking = true;
      grab(h).then((b) => {
        if (me !== turn) return;
        URL.revokeObjectURL(url); url = URL.createObjectURL(new Blob([b], { type: 'audio/mpeg' }));
        au.src = url; talking = true; on(); return au.play();
      }).catch(() => { if (me === turn) quiet(); });
      return;
    }
    if (!SS || !voices.length) return;
    const u = new SpeechSynthesisUtterance(t.replace(/……/g, '，')), [v, man] = voiceFor(who), p = P[who];
    u.lang = 'zh-TW'; if (v) u.voice = v;
    u.pitch = p ? p.tone[0] + (man ? .25 : 0) : 1; u.rate = p ? p.tone[1] : .88; // giọng nam thật thì không cần hạ sâu
    u.onend = u.onerror = () => { if (me === turn) quiet(); };
    setTimeout(() => { if (me === turn) { on(); SS.speak(u); } }, 80);
  }
  const sayBtn = (t, w = '') => `<button class="tw-ic" type="button" data-tsay="${esc(t)}" data-w="${w}" aria-label="Nghe">${SPK}</button>`;

  /* ---------- Mảnh dùng chung ---------- */
  const DAY = ['', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六', '星期日'], THU = ['', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];
  const part = (m) => (m < 720 ? '上午' : m < 780 ? '中午' : m < 1080 ? '下午' : '晚上'), hm = (m) => `${Math.floor(m / 60) % 12 || 12}:${String(m % 60).padStart(2, '0')}`;
  const time = (m) => `<span class="zh no-tone">${part(m)}</span> ${hm(m)}`;
  const av = (w, cls = '') => (P[w] ? `<span class="tw-av zh no-tone ${P[w].col} ${cls}" aria-hidden="true">${P[w].ch}</span>` : `<span class="tw-av zh no-tone book ${cls}" aria-hidden="true">筆</span>`);
  // thiện cảm = độ cao mặt trời trên một chân trời nhỏ
  const mood = (v) => (v >= 4 ? 'Rất tin bạn' : v > 0 ? 'Có thiện cảm' : v === 0 ? 'Còn dè dặt' : 'Hơi phật ý');
  const sunOf = (v) => `<i class="tw-mood" style="--m:${Math.max(0, Math.min(1, (v + 1) / 6)).toFixed(2)}"></i>`;
  const lines = (l, vi = '') => `<div class="zh">${esc(l[0])}</div><div class="py">${esc(l[1])}</div>${vi === null ? '' : `<div class="vi"${vi}>${esc(l[2])}</div>`}`;
  const relAll = () => { const o = {}; Object.values(SV.rels).forEach((r) => Object.keys(r).forEach((w) => { o[w] = (o[w] || 0) + r[w]; })); return o; };
  const factsOf = (w) => [...new Set(W.facts.filter((x) => x[1] === w && SV.flags[x[0]]).map((x) => x[2]))];
  // cấp do máy ước tính (người dùng 2026-12-22: "người chơi không cần lựa chọn cấp độ, chơi xong máy sẽ tính"): mặt trời đứng trên thang A1 → B2
  const LVS = ['A1', 'A2', 'B1', 'B2'];
  const lvScale = (lv) => `<div class="tw-lv" style="--l:${LVS.indexOf(lv)}" aria-hidden="true"><i></i>${LVS.map((x) => `<span${x === lv ? ' class="on"' : ''}>${x}</span>`).join('')}</div>`;
  const startAt = (k) => { const n = ST[k].nodes[ST[k].start]; return [n.at ? n.at[1] : 1200, kindOf(n.pl || W.place[n.bg] || '')]; };

  let gen = 0, keyFn = null, rush = null; // gen: đổi màn thì các tin đang chờ bị bỏ; rush: bỏ qua thời gian chờ
  function screen(cls, m, kind, html) {
    gen++; keyFn = null; rush = null; hush();
    C.app.innerHTML = `<div class="tw ${cls}">${skyHtml(m, kind)}${html}</div>`;
  }
  // mở chương: ô cảnh của chương phóng ra thành cả màn chơi; về phố thì cảnh thu lại
  function morph(from, draw, to) {
    if (!document.startViewTransition || still() || !from) { draw(); return Promise.resolve(); }
    const a = from(); if (!a) { draw(); return Promise.resolve(); }
    a.style.viewTransitionName = 'tw-scene';
    const t = document.startViewTransition(() => { a.style.viewTransitionName = ''; draw(); const b = to(); if (b) b.style.viewTransitionName = 'tw-scene'; });
    t.ready.catch(() => {});
    return t.finished.catch(() => {}).then(() => { const b = to(); if (b) b.style.viewTransitionName = ''; });
  }
  const bigSky = () => $('.tw > .tw-sky'), cardSky = (k) => () => $(`.tw-ch[data-k="${k}"] .tw-sky`);

  /* ---------- Phố: chọn vai, chọn chương ---------- */
  function home() {
    const r = SV.run, ok = r && ST[r.k] && ST[r.k].nodes[r.id], d = new Date(), all = relAll(), lv = TALK.level(SV);
    const role = W.roles.find((x) => x.id === SV.role) || (ok && roleOf(r.k)) || W.roles[0], met = Object.keys(P).filter((w) => w in all || factsOf(w).length).length;
    screen('tw-home', d.getHours() * 60 + d.getMinutes(), 'street', `<div class="tw-scroll"><div class="tw-page">
      <header class="tw-top"><h1>Phố Nguyệt Hà<span class="zh no-tone">月河街</span></h1><p>Một con phố nhỏ ở Đài Bắc, một cuốn sổ bị bỏ lại, và một ông cụ chờ ai đó mỗi thứ Sáu.</p>
        ${lv ? `<p class="tw-sub">Tiếng Trung của bạn trong trò này: khoảng <b>${lv}</b></p>` : ''}${ok ? `<button class="btn primary" id="tw-cont">Chơi tiếp: ${esc(W.chs[r.k][0])}</button>` : ''}</header>
      <div class="tw-tabs" role="tablist" aria-label="Vai của bạn">${W.roles.map((o) => `<button role="tab" data-r="${o.id}" aria-selected="${o === role}"><span class="zh no-tone">${esc(o.zh.split('·')[0].trim())}</span>${esc(o.vi)}</button>`).join('')}</div>
      <div id="tw-role"></div>
      <div class="tw-more"><button class="tw-link" id="tw-book"><b>Sổ tay nhân vật</b><span>${met ? `Đã gặp ${met}/${Object.keys(P).length} người` : 'Bạn chưa gặp ai'}</span></button><a class="tw-link" href="#/taipei/luyen"><b>Luyện hội thoại tính giờ</b><span>12 chủ đề, có mạng và điểm xếp hạng</span></a></div>
    </div></div><button class="tw-x" id="tw-out" type="button" aria-label="Về sảnh"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18"/></svg></button>`);
    C.music('lobby');
    const show = (o, dir = 0) => {
      SV.role = o.id; save();
      $$('.tw-tabs button').forEach((b) => { const on = b.dataset.r === o.id; b.setAttribute('aria-selected', on); if (on) b.parentElement.scrollTo({ left: b.offsetLeft - (b.parentElement.clientWidth - b.offsetWidth) / 2, behavior: dir ? 'smooth' : 'auto' }); });
      $('#tw-role').innerHTML = `<p class="tw-ds">${esc(o.ds)}</p><div class="tw-chs">${o.chs.map((k, i) => {
        const open = !i || SV.last[o.chs[i - 1]], n = (SV.ends[k] || []).length, [m, kd] = startAt(k);
        return `<button class="tw-ch" data-k="${k}"${open ? '' : ' disabled'}>${skyHtml(m, kd, 'mini')}<span class="tw-cht"><b>${esc(W.chs[k][0])}</b><small>${open ? `Chương ${i + 1}${n ? `, đã xem ${n}/${endsOf(k)} kết` : ''}` : `Mở khi xong chương ${i}`}</small></span></button>`; }).join('')}</div>`;
      if (dir && !still()) $('#tw-role').animate([{ transform: `translateX(${dir * 32}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: OUT });
    };
    show(role);
    const idx = () => W.roles.findIndex((x) => x.id === SV.role);
    $('.tw-tabs').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const j = W.roles.findIndex((x) => x.id === b.dataset.r), i = idx(); if (i !== j) { C.sfx('tap'); show(W.roles[j], j > i ? 1 : -1); } });
    $('#tw-role').addEventListener('click', (e) => { const b = e.target.closest('.tw-ch'); if (b) { C.sfx('open'); begin(b.dataset.k, cardSky(b.dataset.k)); } });
    if (ok) $('#tw-cont').addEventListener('click', () => { C.sfx('open'); play(r, cardSky(r.k)); });
    $('#tw-book').addEventListener('click', () => { C.sfx('tap'); book(home); });
    $('#tw-out').addEventListener('click', () => { location.hash = '#/'; });
    keyFn = (e) => { const i = idx(); if (e.key === 'Escape') location.hash = '#/'; else if (e.key === 'ArrowRight' && W.roles[i + 1]) show(W.roles[i + 1], 1); else if (e.key === 'ArrowLeft' && i) show(W.roles[i - 1], -1); };
  }
  function begin(k, from) { // chơi lại chương nào thì quên điều đã xảy ra ở chương đó
    const N = ST[k].nodes; Object.keys(N).forEach((i) => { delete SV.flags[i]; (N[i].o || []).forEach((o) => { if (o.set) delete SV.flags[o.set]; }); });
    play({ k, id: ST[k].start, rel: {}, log: [], met: [] }, from);
  }

  /* ---------- Khung chat ---------- */
  function play(run, from) {
    const ND = ST[run.k].nodes, ids = Object.keys(ND).filter((i) => !ND[i].end), has = (x) => !!SV.flags[x], first = ND[run.id], role = roleOf(run.k);
    run.met = run.met || Object.keys(run.rel);
    loadVoice(run.k);
    let place = '', shown = null, lastWho = null, my = 0, log, list, ask;
    const nodePlace = (N) => N.pl || W.place[N.bg] || '';
    const draw = () => {
      screen('tw-play', run.min || (first.at ? first.at[1] : 1200), kindOf(nodePlace(first)), `<header class="gm-hud tw-hd"><div class="tw-now"><b id="tw-time"></b><span id="tw-place"></span></div><button class="btn small" id="tw-stop">Dừng</button><div class="tw-prog"><i></i></div></header>
        <aside class="tw-who" id="tw-who"></aside><div class="tw-log" id="tw-log" role="log" tabindex="-1"><div class="tw-list"><div class="tw-title"><small>${esc(role.vi)}, chương ${role.chs.indexOf(run.k) + 1}</small><h2>${esc(W.chs[run.k][0])}</h2></div></div></div><aside class="tw-ppl" id="tw-ppl"></aside><div class="tw-ask" id="tw-ask"></div>`);
      my = gen; log = $('#tw-log'); list = $('.tw-list'); ask = $('#tw-ask');
      $('#tw-stop').addEventListener('click', () => { C.sfx('close'); SV.role = role.id; morph(bigSky, home, cardSky(run.k)); });
      log.addEventListener('click', (e) => { if (rush && !e.target.closest('button, .tw-b')) rush(); });
    };
    /* Mọi thay đổi trong khung chat đi qua settle: tin cũ trượt tới chỗ mới thay vì nhảy, khung đáy cao thấp thế nào cũng vậy. */
    function settle(change) {
      const el = list.lastElementChild, y = el.getBoundingClientRect().top; change(); log.scrollTop = log.scrollHeight;
      const d = y - el.getBoundingClientRect().top;
      if (Math.abs(d) > 1 && !still()) list.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 360, easing: OUT });
      return d;
    }
    const add = (html, who = null) => { const d = settle(() => list.insertAdjacentHTML('beforeend', html)); lastWho = who; list.lastElementChild.classList.add('in'); return d; };
    const tray = (html) => settle(() => { ask.innerHTML = html; ask.scrollTop = 0; ask.classList.toggle('on', !!html); });
    const wait = (ms) => new Promise((ok, no) => { const t = setTimeout(go, ms); function go() { clearTimeout(t); rush = null; if (gen === my) ok(); else no(0); } rush = go; });
    const head = (who) => `<div class="tw-m npc${who ? '' : ' paper'}${lastWho === (who || 'book') ? ' same' : ''}">${av(who)}<div class="tw-c"><span class="tw-n">${who ? `<span class="zh no-tone">${esc(P[who].zh)}</span>` : 'Trong cuốn sổ'}</span>`;
    const stamp = () => `<time>${hm(run.min)}</time>`;
    async function says(who, l) { // "đang gõ…" rồi tin hiện ra
      ready(l, who);
      if (who) {
        if (!run.met.includes(who)) run.met.push(who);
        speaker(who); add(`${head(who)}<div class="tw-b typing" aria-label="đang nhắn"><i></i><i></i><i></i></div></div></div>`, lastWho);
        await wait(Math.min(1100, 350 + l[0].length * 22)); list.lastElementChild.remove();
      }
      add(`${head(who)}<div class="tw-b">${lines(l, ' hidden')}<div class="tw-r">${sayBtn(l[0], who)}<button class="tw-mean" type="button" aria-expanded="false">Nghĩa</button>${stamp()}</div></div></div></div>`, who || 'book');
      if (soundOn() && canSay(l[0], who)) speak(l[0], who, list.lastElementChild);
    }
    async function heard(l, who) { // chờ nghe hoặc đọc xong tin trước; chạm vào nền thì đi tiếp luôn
      if (!soundOn() || !canSay(l[0], who)) return wait(450 + l[0].length * 45);
      if (!clip(l[0], who)) return wait(500 + l[0].length * 200 / ((P[who] || { tone: [1, .88] }).tone[1]));
      const end = Date.now() + 2500 + l[0].length * 420; let skip = false;
      while (!skip && soundOn() && talking && Date.now() < end) { const t0 = Date.now(); await wait(150); skip = Date.now() - t0 < 120; }
      return skip ? undefined : wait(250);
    }
    function relShow(who, d) {
      if (!who || !d) return; run.rel[who] = (run.rel[who] || 0) + d; SV.rels[run.k] = run.rel; people();
      if (d < 0 || d > 1) add(`<p class="tw-sys${d < 0 ? ' dn' : ''}"><span class="zh no-tone">${esc(P[who].zh)}</span> ${d < 0 ? 'hơi phật ý' : d > 2 ? 'rất cảm động' : 'thấy quý bạn hơn'}</p>`);
    }
    // máy tính: bên trái là người đang nói, bên phải là những người đã gặp trong chương
    function speaker(who) {
      const el = $('#tw-who'), p = P[who], fs = factsOf(who); if (el.dataset.w === who + fs.length) return;
      const fresh = (el.dataset.w || '').replace(/\d+$/, '') !== who; el.dataset.w = who + fs.length;
      el.innerHTML = `<div>${av(who, 'xl')}<div><h3 class="zh no-tone">${esc(p.zh)}</h3><p class="py">${esc(p.py)}</p><p>${esc(p.vi[0].toUpperCase() + p.vi.slice(1))}</p></div></div>${fs.length ? `<ul>${fs.slice(-3).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}`;
      if (fresh && !still()) el.animate([{ opacity: 0, transform: 'translateX(-16px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: OUT });
      people();
    }
    function people() { $('#tw-ppl').innerHTML = run.met.map((w) => `<div>${sunOf(run.rel[w] || 0)}<span><b class="zh no-tone">${esc(P[w].zh)}</b><small>${mood(run.rel[w] || 0)}</small></span></div>`).join(''); }
    function now() { $('#tw-time').innerHTML = time(run.min); $('#tw-place').innerHTML = `<span class="zh no-tone">${DAY[run.day]}</span>, ${esc(place)}`; setSky(run.min, kindOf(place)); }
    function button(label, fn) { tray(`<button class="btn primary" id="tw-nx">${label}</button>`); const go = () => { C.sfx('tap'); fn(); }; $('#tw-nx').addEventListener('click', go, { once: true }); keyFn = (e) => { if (e.key === 'Enter') { e.preventDefault(); keyFn = null; go(); } }; }

    async function node(id) {
      const N = TALK.node(SV, run, id), l = N.alt && has(N.alt.need) ? N.alt.l : N.l, pl = nodePlace(N);
      run.id = id; SV.run = N.end ? null : run; SV.flags[id] = 1; save(); keyFn = null; if (ask.innerHTML) tray('');
      $('.tw-prog i').style.transform = `scaleX(${N.end ? 1 : ids.indexOf(id) / ids.length})`;
      const at = N.at || (run.day ? null : [5, 1200]);
      if (at && (at[0] !== run.day || at[1] > run.min)) [run.day, run.min] = at;
      const t = run.day * 1440 + run.min; // đổi nơi hoặc cách tin trước từ 15 phút thì có vạch giờ mới
      if (pl !== place || t - shown >= 15) { place = pl; add(`<div class="tw-at"><b>${time(run.min)}</b><span>${THU[run.day]}, ${esc(pl)}</span></div>`); }
      if ('wx' in N) run.wx = N.wx; bigSky().classList.toggle('rain', run.wx === 'mua'); // trời mưa kéo dài tới khi truyện đổi thời tiết
      shown = t; now(); save();
      if (N.nar) { add(`<p class="tw-nar">${esc(N.nar)}</p>`); await wait(500); }
      for (const m of N.pre || []) { await says(m.who, m.l); await heard(m.l, m.who); }
      await says(N.who, l);
      if (N.end) {
        const e = SV.ends[run.k] = SV.ends[run.k] || []; if (!e.includes(id)) e.push(id);
        SV.last[run.k] = id; save(); button('Xem kết chương', () => finish(run, N)); return;
      }
      choose(N, l, shuffle(N.o.filter((o) => !o.need || has(o.need))), id);
    }
    function choose(N, l, opts, id) { // id: lượt này, chỉ có ở lần chọn đầu để máy tính cấp
      tray(`<p class="tw-goal">${esc(N.g)}</p><div class="tw-opts" style="--n:${opts.length}">${opts.map((o, i) => `<button class="tw-o" type="button" data-i="${i}" style="--i:${i}"><kbd>${esc(C.key(i))}</kbd><span>${lines(o.l, null)}${o.by ? `<em>${esc(o.by)}</em>` : ''}</span></button>`).join('')}</div>`);
      let lock = false;
      const pick = async (i) => {
        if (lock) return; lock = true; keyFn = null; hush(); C.sfx('tap');
        const o = opts[i], ok = o.t === 'ok', a = $(`.tw-o[data-i="${i}"]`).getBoundingClientRect(); run.min += 1; now();
        if (id && !(run.mk = run.mk || []).includes(id)) { run.mk.push(id); TALK.mark(SV, run, id, ok, opts); }
        // câu vừa chọn bay từ khung đáy lên thành tin nhắn
        ask.innerHTML = ''; ask.classList.remove('on');
        add(`<div class="tw-m me${ok ? '' : ' x'}"><div class="tw-c"><div class="tw-b">${lines(o.l, null)}${stamp()}</div></div></div>`);
        const el = list.lastElementChild, b = $('.tw-b', el).getBoundingClientRect(); el.classList.remove('in');
        if (!still()) $('.tw-b', el).animate([{ transform: `translate(${a.left + (a.width - b.width) / 2 - b.left}px, ${a.top - b.top}px)` }, { transform: 'none' }], { duration: 480, easing: OUT });
        if (o.set) SV.flags[o.set] = 1;
        if (!ok) run.log.push({ me: o.l, why: o.why, better: N.o.find((x) => x.t === 'ok' && !x.need).l });
        else if (o.nat) run.log.push({ me: o.l, nat: o.nat });
        ready(o.l, ''); ready(o.r, N.who); await wait(350);
        if (soundOn() && canSay(o.l[0], '')) { speak(o.l[0], ''); await heard(o.l, ''); } // đọc câu của người chơi trước khi người kia đáp
        if (o.r) { if (N.who) await says(N.who, o.r); else add(`<p class="tw-nar">${esc(o.r[2])}</p>`); }
        relShow(N.who, o.rel);
        if (o.why) add(`<p class="tw-why">${esc(o.why)}</p>`);
        save();
        if (!o.go) { choose(N, l, opts.filter((x) => x !== o)); return; }
        if (!ok) { button('Tiếp tục', () => node(o.go).catch(() => {})); return; } // có lời giải thích: chờ đọc xong
        if (o.r) await heard(o.r, N.who);
        await node(o.go);
      };
      const go = (i) => pick(i).catch((e) => { if (e) throw e; });
      $('.tw-opts').addEventListener('click', (e) => { const b = e.target.closest('.tw-o'); if (b) go(+b.dataset.i); });
      keyFn = (e) => { const i = C.opt(e, opts.length); if (i >= 0) { e.preventDefault(); go(i); } else if (e.key === ' ' && !e.target.closest('button')) { e.preventDefault(); speak(l[0], N.who, $$('.tw-m.npc').pop()); } };
    }
    morph(from, draw, bigSky).then(() => { if (gen !== my) return; C.music('taipei'); node(run.id).catch((e) => { if (e) throw e; }); });
  }

  /* ---------- Sổ tay: chỉ hiện người đã gặp và điều đã biết ---------- */
  function book(back) {
    const rel = relAll(), known = Object.keys(P).map((w) => [w, factsOf(w)]).filter(([w, x]) => x.length || w in rel);
    screen('tw-book', 1140, 'cafe', `<div class="tw-scroll"><div class="tw-page"><header class="tw-top"><h1>Sổ tay nhân vật</h1><p>${known.length ? 'Những người bạn đã gặp và điều bạn biết về họ, gộp từ mọi vai.' : 'Bạn chưa gặp ai. Chơi một chương rồi quay lại đây.'}</p></header>
      <div class="tw-cards">${known.map(([w, x]) => `<section class="tw-card"><div class="tw-ph">${av(w)}<div><h2 class="zh no-tone">${esc(P[w].zh)}</h2><span class="py">${esc(P[w].py)}</span></div>${w in rel ? `<span class="tw-md">${sunOf(rel[w])}<small>${mood(rel[w])}</small></span>` : ''}</div><p>${esc(P[w].vi[0].toUpperCase() + P[w].vi.slice(1))}. ${esc(P[w].say)}</p>${x.length ? `<ul>${x.map((y) => `<li>${esc(y)}</li>`).join('')}</ul>` : ''}</section>`).join('')}</div></div></div>
      <button class="tw-x" id="tw-bk" type="button" aria-label="Đóng sổ tay"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18"/></svg></button>`);
    $('#tw-bk').addEventListener('click', () => { C.sfx('close'); back(); }); keyFn = (e) => { if (e.key === 'Escape') back(); };
  }

  /* ---------- Kết chương và xem lại ---------- */
  function finish(run, N) {
    const bad = run.log.filter((x) => x.why), nat = run.log.filter((x) => x.nat && x.me[0] !== x.nat[0]), role = roleOf(run.k), lv = TALK.level(SV), by = run.by || [], nx = role.chs[role.chs.indexOf(run.k) + 1];
    const row = (l, extra = '') => `<div class="tw-row"><div>${extra}${lines(l)}</div>${sayBtn(l[0])}</div>`;
    screen('tw-end', run.min, kindOf(N.pl || W.place[N.bg] || ''), `<div class="tw-scroll"><div class="tw-page"><header class="tw-top"><h1>${esc(N.end[0])}</h1><p>${esc(N.end[1])}</p><p class="tw-sub">Bạn đã xem ${SV.ends[run.k].length}/${endsOf(run.k)} kết của chương này.</p></header>
      <div class="tw-acts">${nx ? `<button class="btn primary" id="tw-nxt">Chương sau: ${esc(W.chs[nx][0])}</button>` : ''}<button class="btn${nx ? '' : ' primary'}" id="tw-again">Chơi lại, chọn khác đi</button><button class="btn" id="tw-hm">Về phố</button></div>
      ${lv ? `<section class="tw-card tw-lvc"><h2>Tiếng Trung của bạn: khoảng ${lv}</h2>${lvScale(lv)}<p>${by.map(([a, b], i) => (b ? `${['Câu dễ', 'Câu vừa', 'Câu khó'][i]} đúng ${a}/${b}` : '')).filter(Boolean).join('. ')}. Máy ước tính từ lần chọn đầu của ${SV.est.n} lượt trong trò này, không phải điểm thi TOCFL.</p></section>` : ''}
      <div class="tw-ppl">${Object.keys(run.rel).map((w) => `<div>${sunOf(run.rel[w])}<span><b class="zh no-tone">${esc(P[w].zh)}</b><small>${mood(run.rel[w])}</small></span></div>`).join('')}</div>
      <div class="tw-rev"><section class="tw-card"><h2>Câu cần sửa</h2>${bad.length ? bad.map((x) => `<div class="tw-it"><p class="zh was">${esc(x.me[0])}</p><p class="vi">${esc(x.why)}</p>${row(x.better, '<small>Nên nói</small>')}</div>`).join('') : '<p class="vi">Không có câu nào lệch. Mọi người đều hiểu bạn ngay.</p>'}</section>
      ${nat.length ? `<section class="tw-card"><h2>Người Đài Loan hay nói</h2><p class="vi">Câu của bạn đã đúng. Đây là cách nói đời thường hơn.</p>${nat.map((x) => `<div class="tw-it"><p class="vi">Bạn nói: <span class="zh">${esc(x.me[0])}</span></p>${row(x.nat)}</div>`).join('')}</section>` : ''}
      <section class="tw-card"><h2>Từ trong chương</h2><div class="tw-voc">${ST[run.k].voc.map((v) => `<div class="tw-it">${row(v, C.lvTag(v[3]))}</div>`).join('')}</div></section></div></div></div>`);
    C.music('lobby'); C.sfx('win');
    if (nx) $('#tw-nxt').addEventListener('click', () => begin(nx, bigSky));
    $('#tw-again').addEventListener('click', () => begin(run.k, bigSky)); $('#tw-hm').addEventListener('click', () => { SV.role = role.id; home(); });
    keyFn = (e) => { if (e.key === 'Escape') home(); };
  }

  /* ---------- Sự kiện chung ---------- */
  function onClick(e) {
    const s = e.target.closest('[data-tsay]'), v = e.target.closest('.tw-mean');
    if (s) {
      if (clip(s.dataset.tsay, s.dataset.w) || (SS && voices.length)) speak(s.dataset.tsay, s.dataset.w, s.closest('.tw-m') || s);
      else { $$('.tw-novoice').forEach((x) => x.remove()); (s.closest('.tw-m, .tw-row') || s).insertAdjacentHTML('afterend', '<p class="tw-sys tw-novoice" role="status">Máy này không có giọng đọc tiếng Trung. Mở web bằng Chrome để nghe.</p>'); }
    }
    if (v) { const x = $('.vi', v.closest('.tw-b')); x.hidden = !x.hidden; v.setAttribute('aria-expanded', !x.hidden); if (!x.hidden) v.closest('.tw-m').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    if (e.target.closest('#btn-sound') && !soundOn()) hush();
  }
  const onKey = (e) => { if (keyFn && !e.defaultPrevented && !e.ctrlKey && !e.metaKey && !e.altKey) keyFn(e); };
  // có máy chỉ cho phát tiếng sau khi người dùng chạm
  const unlock = () => { au.src = 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA=='; au.play().catch(() => {}); };
  function open(ctx) {
    C = ctx; W = window.WORLD; P = W.people; ST = window.STORY;
    document.addEventListener('click', onClick); document.addEventListener('keydown', onKey); document.addEventListener('click', unlock, { capture: true, once: true });
    home();
  }
  function close() { gen++; keyFn = null; hush(); document.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); if (SV.run) save(); }
  return { open, close };
})();
