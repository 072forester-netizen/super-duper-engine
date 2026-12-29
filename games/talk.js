/* 話 Giao tiếp nhập vai "Phố Nguyệt Hà": khung chat bản 2.x (người dùng 2026-12-22: luồng web thiết kế khung chat, luồng nội dung viết truyện).
   Trời phía sau chạy theo đồng hồ trong truyện: mặt trời, mặt trăng, màu trời, đèn cửa sổ và dãy phố đổi theo giờ và nơi chốn của từng cảnh.
   Truyện nằm ở games/world/story.js, sinh bởi tools/world, rồi tools/split-story.js tách thành mục lục (index.js) và từng chương (c/); luật dữ liệu ở tools/world/README.md. Không sửa tay ở đây.
   games.js nạp tệp này khi mở trò, rồi gọi Talk.open(ctx). Tiến độ (SV) do games.js giữ và đồng bộ giữa các máy. Luật giao diện: DESIGN.md §9 "Khung chat". */
window.Talk = (() => {
  'use strict';
  const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const OUT = 'cubic-bezier(.22, 1, .36, 1)', EASE = 'cubic-bezier(.32, .1, .14, 1)', MOVE = 640, PACE = 3000, SLOW = 3000, BREATH = 1200; // SLOW: người kia nói xong 3 giây thì câu đáp đầu tiên vào, rồi mỗi câu cách nhau 3 giây (người dùng 2026-12-22 22:24, trước đó thử 5 giây); PACE: mỗi câu cách câu trước 3 giây (người dùng 2026-12-22, "để tránh bị ngợp"); BREATH: nghỉ rồi mới hiện "đang gõ"; MOVE, khung chat: tin nhắn, khung đáy, câu đang bay cùng một nhịp, chuyển động này xong mới tới chuyển động sau
  let C, W, P, ST, LONG, ONE, BAND; // C: những thứ games.js đưa sang; W, P, ST: thế giới, nhân vật, truyện; LONG: vai nhiều chương, là thẻ chọn; ONE: vai một chương, vào thẳng truyện

  /* SV.flags: điều đã xảy ra ở mọi vai, mọi chương, nên chương sau nhớ chương trước. last: kết gần nhất của từng chương. run: ván đang dở.
     Máy khác có thể gộp vào SV bất cứ lúc nào, nên quên một điều là ghi số âm chứ không xóa (xem mergeStory trong games.js). */
  let SV, save, inHome = false;
  const sec = () => Math.floor(Date.now() / 1000), happened = (x) => SV.flags[x] > 0;
  // cặp dễ nhầm vừa đổi lúc nào, để hai máy gộp lại thì lấy bên mới hơn
  const stampRv = (id) => { const r = SV.rv; if (r) (r.t = r.t || {})[id] = sec(); };
  const hz = (s) => esc(s).replace(/[\u4e00-\u9fff]+/g, '<span class="zh">$&</span>');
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
    const day = (m - 330) / 780, isDay = day >= 0 && day < 1, q = isDay ? day : (((m - 1110 + 1440) % 1440) / 660);
    const night = m < 300 || m > 1170 ? 1 : m < 400 ? (400 - m) / 100 : m > 1050 ? (m - 1050) / 120 : 0;
    return { '--s1': mix(1), '--s2': mix(2), '--s3': mix(3), '--sx': (12 + 76 * q).toFixed(1) + '%', '--sh': Math.sin(Math.PI * Math.min(1, Math.max(0, q))).toFixed(3), '--nt': night.toFixed(2), day: isDay };
  }
  const css = (s) => Object.entries(s).filter(([k]) => k !== 'day').map(([k, v]) => `${k}:${v}`).join(';');
  const skyHtml = (m, kind, cls = '') => { const s = skyAt(m); if (/^sp/.test(kind)) s.day = false; return `<div class="tw-sky ${cls}${s.day ? ' day' : ''}" data-k="${kind}" data-m="${m}" style="${css(s)}" aria-hidden="true"><i class="tw-star"></i><i class="tw-orb"></i><div class="tw-town">${town(kind)}</div><b class="tw-riv"></b></div>${cls ? '' : '<u class="tw-rain" aria-hidden="true"></u>'}`; };
  /* Trời là tranh tĩnh. Giờ hoặc nơi đổi đủ nhiều thì vẽ tranh mới rồi cho hiện dần đè lên, chỉ đổi opacity:
     vẽ lại cả bầu trời ở từng khung hình làm điện thoại giật đúng lúc tin nhắn đang trượt (video người dùng 2026-12-22). */
  function setSky(m, kind) {
    const el = bigSky(); if (!el) return;
    if (el.dataset.k === kind && Math.abs(m - el.dataset.m) < 12) return;
    const t = document.createElement('template'); t.innerHTML = skyHtml(m, kind, 'new'); const nw = t.content.firstChild;
    nw.classList.remove('new'); el.after(nw);
    const old = $$('.tw > .tw-sky').slice(0, -1), drop = () => old.forEach((x) => x.remove());
    if (still()) drop(); else nw.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1600, easing: 'ease-in-out' }).finished.then(drop, drop);
  }

  /* ---------- Dãy phố ----------
     Khung 1200 × 240, mặt đất ở y = 240; điện thoại chỉ thấy khoảng x 340–860 nên nhà chính nằm giữa. */
  const PLACE = [[/rạng sáng$|đống tro/, 'ash', 'kiem4'], [/lửa bén mái/, 'burn'], [/^Trên mái nhà mới|^Trước tấm bảng|^Chuồng ngựa|^Sân sau, mùa mưa/, 'inn'], [/trạm Thự Quang/, 'spold'], [/^Tàu con thoi/, 'spfly'], [/^Trạm Gia Nam|^Trước cửa khoang/, 'space'], [/lễ cưới/, 'wed'],
    [/gốc mai|^Ngôi làng nhỏ ven biển/, 'plum'], [/^Nhà kho cũ|^Trong kho/, 'shed'], [/^Đường núi|^Đỉnh dốc/, 'pass'], [/khán đài|khu ghế dự bị|^Phòng thay đồ|^Hiệp (tám|chín)|^Đường vào sân/i, 'ball'], [/^Đầu xe, tuyến/, 'bus'], [/chung cư|^Nhà bà Tú Anh|nhà A Cổ/, 'flat'], [/^Hành lang tầng hai/, 'sun'],
    [/^Bến tàu/, 'port'], [/đài truyền hình/, 'radio'], [/^Hậu trường thư viện/, 'film'], [/^Bàn phân loại|^Sảnh cấp cứu/, 'er'], [/^Phòng khám thú y/, 'pet'], [/^Phòng nghỉ nhân viên vệ sinh/, 'station'], [/^Bưu thiếp từ/, 'port'], [/^Công viên/, 'lot'],
    [/hải đăng|^Trên thuyền ra đảo|^Bến thuyền|^Phòng đèn|^Bàn ghi nhật ký|trên đảo|^Quán ăn, (bữa trưa|mười một giờ đêm)/, 'lamp'], [/^Sân bóng|^Sân sau trường|^Khu ghế dự bị|^Giữa sân|^Sau nhà thể chất/, 'ball'], [/^Trạm "Gia Nam"|^Khoang |^Phòng liên lạc/, 'space'], [/^Khách điếm|^Đại sảnh|^Nhà bếp|^Mái nhà|^Sân sau, cạnh giếng|^Trước cổng khách điếm/, 'inn'],
    [/^Tiệm giặt|^Vỉa hè trước tiệm giặt/, 'wash'], [/^(Phòng|Cổng) cấp cứu|^Khu chờ|^Phòng hồi sức|^Hành lang, ba giờ|^Quầy phân loại|^Cổng sau bệnh viện/, 'er'], [/^Quầy đồ thất lạc/, 'lost'], [/^Đường ven (sông|biển)/, 'coast'], [/^Trung tâm cứu hộ|^Hành lang trung tâm|^Quầy đăng ký|^Phòng khám của trung tâm/, 'pet'],
    [/^Trạm xe buýt/, 'bus'], [/tiệm hoa/i, 'flor'], [/^Trường học cũ/, 'bell'], [/^Phòng (hồi tỉnh|bệnh|nghỉ nhân viên)|^Hành lang, chín giờ rưỡi/, 'clinic'], [/^Nhà nghỉ|^Cầu thang, sáu|^Cửa nhà bạn/, 'flat'], [/^Bưu điện/, 'bank'], [/^Văn phòng quản lý/, 'factory'], [/^Đường tỉnh/, 'field'], [/^Bãi đá/, 'reef'], [/^Tiệm (sửa xe|xe đạp)/, 'bike'], [/^Đài truyền hình/, 'radio'], [/^Cánh gà/, 'film'], [/^Xe buýt đêm/, 'bus'], [/^Nhà ga/, 'station'], [/^Ven đường, cách|^Mũi đất/, 'coast'], [/cổng có hai con cá/, 'wood'], [/viện dưỡng lão|^Vườn hoa/i, 'sun'], [/^Nhà bạn|^Cầu thang, sáng/, 'flat'], [/^Nhà sau tiệm/, 'old'], [/^Hành lang trước phòng họp/, 'clinic'], [/^Hành lang cấp cứu/, 'er'], [/ếp của trường/, 'school'],
    [/^Miếu nhỏ/, 'temple'], [/^Tân Trúc, trước/, 'field'], [/^Phòng học|^Hành lang, giờ nghỉ|^Phòng giáo vụ/, 'school'], [/^Tin nhắn|^Trước cửa nhà bạn/, 'flat'],
    [/^Sân ga cao tốc/, 'station'], [/^Sân ga/, 'plat'], [/^Khu vườn|^Cửa sau phòng triển lãm/, 'garden'], [/phòng triển lãm/i, 'museum'], [/^Nền nhà cháy|^Dưới cây long não|^Con (ngõ|hẻm) cạnh nền nhà/, 'ruin'], [/^Tàu đi/, 'rail'],
    [/^Quán "|^Quán cà phê gần|^(Tầng trên|Lầu trên|Góc|Cửa sau) quán|^Chiếc bàn dài|^Sau quầy|^Tiệm bánh/, 'cafe'], [/^Tiệm sửa đồng hồ.*hiện tại/, 'street'], [/^Kho tiệm tạp hóa/, 'old'], [/^Phòng thu/, 'radio'], [/nhà bà( ngoại|,)/i, 'wood'], [/nhà văn hóa|^Trên sân khấu/, 'film'],
    [/^Bếp nhà mẹ|^Nhóm chat|^Cuộc gọi video|^Cầu thang tầng/, 'flat'], [/^Ngã ba cuối|^Hai trăm mét|^Tảng đá phẳng|^Điện thoại vệ tinh/, 'peak'], [/chân núi|nhà cửa xanh|nhìn ra núi|người thợ săn|Vườn quốc gia|^Nghĩa trang/i, 'field'],
    [/^Phòng tổng biên tập|^Phòng chủ báo|^Tầng hầm, ngày|^Cổng tòa soạn/, 'city'], [/^Cổng nhà máy/, 'factory'], [/^Phòng xử án/, 'court'],
    [/^Rừng thông|^Bờ suối|^Vách đá|^Cuối con đường thợ săn|^Bờ sông thượng nguồn/, 'pine'], [/^Trước chỗ đường sập/, 'peak'], [/^Làng dưới|^Trạm y tế trong làng/, 'field'], [/hội trường$|^Hội trường, sau cuộc/, 'film'], [/^Đồn cảnh sát|^Quán mì trước ga/, 'old'], [/nhà đấu giá/i, 'museum'],
    [/^Phòng trà trên gác/, 'wood'], [/^Xưởng ngọc/, 'street'], [/(hiệu|tiệm) sách/i, 'temple'], [/^Trước cửa quán/, 'cafe'], [/^Bếp nhà (bạn trai|anh ấy)/, 'flat'], [/^Phòng hồ sơ nhà máy/, 'factory'], [/^Văn phòng ông chủ/, 'city'],
    [/[Tt]òa án/, 'court'], [/[Đđ]ài phát thanh|^Trường quay/, 'radio'], [/^Bến cảng/, 'port'], [/^Nhà gỗ|^Trong nhà gỗ|^Ngoài cổng, chiếc xe/, 'wood'], [/^Bảo tàng/, 'museum'], [/^Viện dưỡng|^Phòng nắng/, 'sun'], [/khí tượng/, 'radar'], [/^Khách sạn|^Hành lang, giờ giải lao/, 'hotel'],
    [/^Tòa soạn|^Phòng họp|^Phòng gặp luật|^Họp báo|họp báo$/, 'city'], [/^(Khu c|C)ăn hộ|^Gọi điện quốc tế/, 'flat'], [/^Nhà máy|^Bờ sông sau nhà máy|xưởng gỗ/, 'factory'],
    [/Ngọc Sơn|^Hốc đá|^Trong sương|^Sau tảng đá/, 'peak'], [/^Taxi/, 'taxi'], [/^Phố trước ga|^Chuyến xe buýt lạ|^Tiệm (băng [đd]ĩa|tạp hóa|sửa đồng hồ)/, 'old'], [/họ Phan|^Căn phòng trọ|^Điện thoại|^Nhà của/, 'flat'], [/^Sân bay/, 'air'], [/^Nhà hàng/, 'feast'], [/^Mảnh đất.*sau$/, 'lot'], [/^Mảnh đất/, 'bare'],
    [/^Tiệm đồ cổ|họ Triệu/, 'temple'], [/^Tiệm bánh đối/, 'cafe'], [/^Văn phòng,/, 'city'], [/^(Hiệu|Tiệm) thuốc/, 'clinic'],
    [/^Sân thượng/, 'roof'], [/^Trên tàu, toa/, 'station'], [/^Trên tàu/, 'rail'], [/^Đường ra biển/, 'field'], [/gần biển/, 'sea'], [/bách hóa|^Quầy (dịch vụ|thu ngân)|^Phòng thử đồ/, 'store'], [/^Quán cà phê/, 'cafe'], [/Thư viện|^Phòng nhỏ/, 'library'], [/^Phim|^Rạp|^Góc nghỉ/, 'film'], [/Cửu Phần|phố cổ|quán trà|[Nn]hà đá/, 'hill'], [/trà|cụ Hứa/, 'tea'], [/^Bờ biển/, 'sea'], [/^Xưởng/, 'factory'], [/tiện lợi/, 'shop'], [/bánh hành/, 'market'], [/Bếp/, 'cafe'],
    [/Lớp|trường/i, 'school'], [/Công ty/, 'city'], [/^Ga/, 'station'], [/(Hiệu|Tiệm) sách|Đài Nam$/, 'temple'], [/khám|viện/i, 'clinic'], [/Ngân hàng/, 'bank'], [/Chợ/, 'market'], [/Quán/, 'cafe']];
  const kindOf = (pl, k = '') => (PLACE.find(([r, , c]) => (!c || c === k) && r.test(pl)) || [0, 'street'])[1]; // mục thứ ba: chỉ dùng cho chương đó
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
  const ridge = (c, y, a, step, k) => { let d = `M0 240V${y}`; for (let x = 0, i = 0; x < 1200; x += step, i++) { const h = y - a * (.5 + .5 * Math.sin(i * k + y)), n = y - a * (.5 + .5 * Math.sin((i + 1) * k + y)); d += `C${f(x + step * .5)} ${f(h)} ${f(x + step * .5)} ${f(n)} ${x + step} ${f(n)}`; } return `<path class="${c}" d="${d}V240Z"/>`; }; // sườn núi
  const DRAW = {
    // cửa hàng tiện lợi: tủ kính sáng suốt đêm
    shop: () => towers(7, 60) + shops(23, 496, 704) + R('t2', 500, 112, 200, 128) + [0, 1, 2, 3].map((i) => R(i % 2 ? 'w dm' : 'w', 516 + i * 46, 126, 28, 16)).join('') + R('sg b', 494, 158, 212, 8) + R('sg', 494, 166, 212, 6) + R('t3', 500, 172, 200, 68) + R('w', 508, 182, 74, 50) + R('w', 618, 182, 74, 50) + R('w', 588, 182, 11, 58) + R('w', 601, 182, 11, 58) + [196, 210].map((y) => R('t3', 512, y, 66, 2) + R('t3', 622, y, 66, 2)).join('') + pole(470) + pole(742),
    // nhà máy: mái răng cưa, hai ống khói
    factory: () => towers(41, 40) + [410, 446].map((x) => `<path class="t2" d="M${x} 240L${x + 4} 96H${x + 18}L${x + 22} 240Z"/>${R('sg', x + 4, 104, 14, 5)}`).join('') + [0, 1, 2, 3, 4].map((i) => `<path class="t2" d="M${486 + i * 72} 240V166L${486 + i * 72 + 50} 138V166H${486 + i * 72 + 72}V240Z"/>` + R(i % 3 ? 'w' : 'w dm', 498 + i * 72, 176, 48, 12)).join('') + R('t3', 640, 200, 56, 40) + R('ar', 646, 206, 44, 34) + R('t3', -20, 222, 440, 18) + R('t3', 846, 222, 380, 18) + pole(380) + pole(880),
    // Cửu Phần: nhà bám sườn núi, bậc đá, lồng đèn đỏ
    hill: () => { const r = rng(131); let s = ridge('t1', 150, 80, 200, 1.7), l = ''; s += '<path class="t3" d="M200 240L420 190L600 96L760 150L960 240Z"/>';
      [[452, 184], [500, 160], [548, 132], [640, 122], [690, 142], [738, 168], [430, 214], [486, 200], [536, 176], [650, 166], [700, 184], [760, 206], [820, 214], [384, 226]].forEach(([x, y]) => { const w = 40 + r() * 14; s += `<path class="t2" d="M${f(x - 4)} ${y}l${f(w / 2 + 4)} -12l${f(w / 2 + 4)} 12Z"/>${R('t2', x, y, w, 240 - y)}${R('w', x + 6, y + 8, 10, 10)}${R(r() > .4 ? 'w' : 'w dm', x + 22, y + 8, 10, 10)}`; });
      for (let i = 0; i < 9; i++) s += R('t3', 588 - i * 1.5, 128 + i * 12.5, 40 + i * 3, 12.5) + R('ar', 590 - i * 1.5, 128 + i * 12.5, 36 + i * 3, 2);
      for (let i = 0; i < 6; i++) l += `<ellipse class="lp" cx="${f(584 - i * 3)}" cy="${138 + i * 18}" rx="${4 + i * .6}" ry="${5 + i * .6}"/><ellipse class="lp" cx="${f(632 + i * 4)}" cy="${138 + i * 18}" rx="${4 + i * .6}" ry="${5 + i * .6}"/>`; return s + l; },
    // đồi trà: núi xa, luống trà cong, một mái nhà
    tea: () => ridge('t1', 128, 92, 240, 1.9) + ridge('t2', 178, 50, 300, 2.3) + '<path class="t3" d="M700 192V158H764V192ZM690 160l42 -22l42 22Z"/>' + R('w', 712, 166, 12, 12) + R('w dm', 738, 166, 12, 12) + '<path class="t3" d="M0 240V212Q300 168 620 186T1200 196V240Z"/>' + [0, 1, 2, 3].map((i) => `<path class="tr" d="M0 ${222 + i * 8}Q300 ${178 + i * 13} 620 ${196 + i * 12}T1200 ${206 + i * 10}"/>`).join(''),
    // bờ biển: mũi đất, ngọn hải đăng, thuyền câu mực thắp đèn
    sea: () => '<path class="t1" d="M620 240Q760 176 900 180T1200 160V240Z"/><path class="t2" d="M760 240Q860 198 980 200T1200 190V240Z"/><path class="t2" d="M806 200L811 146H827L832 200Z"/>' + R('w', 810, 134, 18, 11) + '<path class="t2" d="M806 134l13 -10l13 10Z"/>' + R('sg', 809, 160, 20, 8) + [[400, 1], [540, .7], [250, .8]].map(([x, k]) => `<path class="t3" d="M${x} 232h${f(64 * k)}l${f(-9 * k)} 10h${f(-46 * k)}Z"/>${R('t3', x + 34 * k, 232 - 14 * k, 16 * k, 14 * k)}<path class="ln" d="M${x + 6} ${f(232 - 16 * k)}H${f(x + 56 * k)}"/>` + [10, 22, 34, 46].map((d) => `<circle class="w" cx="${f(x + d * k)}" cy="${f(232 - 13 * k)}" r="${f(3 * k)}"/>`).join('')).join('') + R('t3', 0, 237, 1200, 3),
    // thư viện: cửa kính cao, bậc thềm, cây hai bên
    library: () => towers(31, 50) + shops(67, 420, 780) + R('t3', 436, 130, 328, 10) + R('t2', 448, 140, 304, 100) + Array.from({ length: 7 }, (_, i) => (i === 3 ? '' : `<path class="${i % 3 === 1 ? 'w dm' : 'w'}" d="M${462 + i * 41} 218V166q15 -16 30 0V218Z"/>` + R('t2', 462 + i * 41, 188, 30, 3))).join('') + '<path class="t3" d="M580 240V160q20 -20 40 0V240Z"/>' + R('ar', 586, 178, 28, 62) + R('t3', 436, 230, 328, 10) + [400, 800].map((x) => `<path class="t3" d="M${x} 240v-40"/>${R('t3', x - 3, 196, 6, 44)}<circle class="t3" cx="${x}" cy="180" r="28"/><circle class="t3" cx="${x + 18}" cy="196" r="18"/>`).join(''),
    // phim trường và rạp: bảng đèn, hai chân đèn chiếu
    film: () => towers(11, 70) + shops(89, 470, 730) + R('t2', 476, 120, 248, 120) + '<path class="t3" d="M470 120L600 92L730 120Z"/>' + R('sg', 492, 134, 216, 30) + Array.from({ length: 12 }, (_, i) => `<circle class="w" cx="${501 + i * 18}" cy="170" r="3"/>`).join('') + [0, 1, 2].map((i) => R('w dm', 500 + i * 28, 144, 18, 10) + R('w dm', 620 + i * 28, 144, 18, 10)).join('') + R('w', 498, 184, 34, 44) + R('w', 668, 184, 34, 44) + R('ar', 552, 184, 96, 56) + R('t3', 598, 184, 4, 56) + [430, 770].map((x) => `<path class="ln" d="M${x} 240V176M${x} 206l-16 34M${x} 206l16 34"/><path class="t3" d="M${x - 14} 160h28v18h-28Z"/>${R('w', x + (x < 600 ? 14 : -18), 163, 4, 12)}`).join(''),
    // tàu bờ đông: vách núi sát biển, cầu cạn, đoàn tàu sáng đèn, đảo Rùa ngoài khơi
    rail: () => '<path class="t1" d="M452 240q20 -22 34 -44q10 -18 24 -28q14 -8 26 6q14 20 32 28q30 4 56 24q14 8 40 14Z"/><path class="t1" d="M740 240Q820 150 870 96T980 40Q1060 10 1200 -30V240Z"/><path class="t2" d="M690 240Q790 214 850 158T960 92Q1050 60 1200 40V240Z"/>' + Array.from({ length: 16 }, (_, i) => `<path class="t3" d="M${i * 62 - 10} 240V218H${i * 62 + 52}V240H${i * 62 + 46}q0 -15 -25 -15t-25 15Z"/>`).join('') + R('t3', -20, 213, 1000, 7) + '<path class="t3" d="M930 240V213Q1000 186 1200 178V240Z"/><path class="tn" d="M364 212V189q0 -6 6 -6H764q24 0 38 20l4 9Z"/>' + R('sg', 364, 205, 439, 3) + Array.from({ length: 13 }, (_, i) => (i % 4 === 3 ? R('t3', 376 + i * 30, 184, 2, 28) : R('t3', 371 + i * 30, 189, 23, 12) + R('w', 372 + i * 30, 190, 21, 10))).join('') + '<path class="t3" d="M768 189q14 2 22 13h-22Z"/>' + Array.from({ length: 9 }, (_, i) => `<path class="ln" d="M${40 + i * 110} 213v-44h16"/>`).join('') + '<path class="ln" d="M40 171H930"/>',
    // Ngọc Sơn: đỉnh đá có tuyết, sương vắt ngang sườn, hốc đá và đường mòn có dây xích
    peak: () => '<path class="t1" d="M0 240V150L90 104L150 136L236 70L300 118L352 92L430 150L560 60L640 122L760 84L850 140L960 66L1050 124L1130 92L1200 130V240Z"/><path class="t2" d="M220 240L352 150L404 164L470 96L508 112L560 34L588 58L612 30L668 98L700 90L762 158L820 146L960 240Z"/><path class="bd" d="M560 34L588 58L612 30L640 64L622 60L610 84L596 66L580 92L566 68L540 80L530 77Z"/><path class="bd" d="M470 96L508 112L500 122L486 114L470 128L460 118L452 118Z"/>' + [[150, 172, 420], [520, 150, 330], [700, 186, 460], [330, 200, 380]].map(([x, y, w]) => `<rect class="fg" x="${x}" y="${y}" width="${w}" height="11" rx="5.5"/><rect class="fg" x="${x + w * .2}" y="${y + 8}" width="${w * .5}" height="8" rx="4"/>`).join('') + '<path class="t3" d="M0 240V214L120 206L240 220L372 204L430 176L470 168L520 180L548 214L640 226L760 212L900 222L1040 200L1200 212V240Z"/><path class="ar" d="M452 214q2 -22 20 -24q20 0 26 26Z"/><path class="ln" d="M560 222L640 216L720 200L790 206L880 190M640 226V208M720 212V192M790 214V198M880 222V182"/>' + [[250, 40], [286, 30], [842, 34], [930, 46], [966, 32]].map(([x, h]) => `<path class="t3" d="M${x} 222l${-h * .3} 0L${x} ${222 - h}l${h * .3} ${h}Z"/>`).join(''),
    // taxi: xe vàng đỗ bên phố, đèn pha chiếu xuống đường
    taxi: () => towers(7, 90) + shops(23) + pole(388) + pole(812) + R('t3', 0, 232, 1200, 8) + '<path class="ar" d="M726 212L900 222V240H726Z"/><path class="tx" d="M486 230V208q0 -10 12 -12l36 -6l28 -24q6 -5 14 -5h70q9 0 15 6l24 23l34 6q10 2 10 12v22Z"/><path class="t3" d="M548 190l22 -18q3 -3 8 -3h26v21ZM612 169h34q5 0 8 3l18 18h-60Z"/>' + R('w', 584, 151, 40, 10) + R('t3', 486, 212, 243, 3) + R('w', 718, 200, 11, 8) + R('sg', 486, 202, 9, 9) + [536, 676].map((x) => `<circle class="t3" cx="${x}" cy="228" r="16"/><circle class="tn" cx="${x}" cy="228" r="7"/>`).join(''),
    // phố trước ga năm 1980: ga mái ngói có đồng hồ, nhà gỗ thấp, xe buýt mũi tròn
    old: () => { const r = rng(311); let s = ridge('t1', 190, 50, 260, 1.8);
      const h = (x, w) => { const y = 176 + r() * 14; s += R('t2', x, y, w, 240 - y) + `<path class="t3" d="M${x - 8} ${f(y + 2)}l14 -20H${f(x + w - 6)}l14 20Z"/>` + R(r() > .4 ? 'w' : 'w dm', x + 8, y + 10, w * .3, 13) + R('w dm', x + w * .56, y + 10, w * .3, 13) + R('ar', x + 8, 214, w - 16, 26) + (r() > .4 ? R('sg', x + w - 7, y + 6, 8, 28) : ''); };
      for (let x = -20; x < 1220;) { const w = 60 + r() * 26; if (x + w > 474 && x < 726) { x = 730; continue; } h(x, w); x += w + 10; }
      return s + R('t2', 486, 158, 228, 82) + '<path class="t3" d="M470 160L506 128H694L730 160Z"/>' + R('t2', 566, 84, 68, 60) + '<path class="t3" d="M556 86L600 56L644 86Z"/><circle class="w" cx="600" cy="110" r="17"/><path class="ln" d="M600 110V99M600 110l8 5"/>' + [500, 532, 646, 678].map((x) => R('w', x, 174, 22, 22)).join('') + R('ar', 566, 180, 68, 60) + R('sg', 560, 164, 80, 9) + '<path class="ln" d="M420 240V120M404 130h32M408 140h24M776 240V126M760 136h32M0 128Q220 150 420 132T776 138T1200 124"/><path class="tn" d="M742 232V196q0 -12 14 -12h92q14 0 16 14l4 12q14 0 14 12v10Z"/>' + R('sg', 742, 214, 139, 4) + [752, 776, 800, 824].map((x) => R('t3', x, 191, 19, 15) + R('w', x + 1, 192, 17, 13)).join('') + [770, 850].map((x) => `<circle class="t3" cx="${x}" cy="232" r="10"/>`).join(''); },
    // khu nhà ở: chung cư nhìn gần, ban công có chậu cây, vài ô còn thức
    flat: () => { const r = rng(83); let s = towers(31, 90);
      for (const [x, w, y] of [[150, 190, 120], [386, 206, 66], [618, 196, 92], [860, 200, 128]]) { s += R('t2', x, y, w, 240 - y) + R('t3', x - 5, y - 6, w + 10, 8) + R('t3', x + w * .66, y - 24, 30, 18);
        for (let v = y + 12; v < 212; v += 34) for (let i = 0; i < 3; i++) { const q = x + 12 + i * (w - 16) / 3; s += R(r() > .52 ? 'w' : 'w dm', q, v, 38, 17) + R('t3', q + 18, v, 2, 17) + R('t3', q - 4, v + 17, 48, 6); if (r() > .5) s += `<path class="tn" d="M${f(q + 6)} ${v + 17}q-5 -9 1 -12q2 5 3 5q1 -6 6 -7q1 8 -4 14Z"/>`; } }
      return s + R('ar', 470, 214, 38, 26) + R('ar', 698, 214, 38, 26) + pole(604) + '<path class="t3" d="M826 240q-20 -44 4 -66q30 -14 42 14q14 30 -10 52ZM346 240q-16 -30 4 -46q24 -8 32 12q8 20 -8 34Z"/>'; },
    // sân bay: đài chỉ huy, nhà ga mái cong, máy bay vừa cất cánh
    air: () => ridge('t1', 196, 40, 240, 1.7) + '<path class="t2" d="M250 240V196Q440 128 700 190V240Z"/>' + Array.from({ length: 13 }, (_, i) => R('w', 278 + i * 32, 206, 24, 24)).join('') + R('t2', 752, 116, 20, 124) + '<path class="t2" d="M734 96h56l-8 24h-40Z"/>' + R('w', 740, 99, 44, 11) + R('t3', 730, 90, 64, 6) + '<path class="ln" d="M762 90V66"/><circle class="lp" cx="762" cy="65" r="3.5"/><g transform="translate(520 74) rotate(-14)"><path class="bd" d="M-70 2q2 -9 20 -9H52q20 0 28 9q-6 7 -26 7H-52q-14 0 -18 -7Z"/><path class="bd" d="M-66 0l-14 -26h13l22 22ZM8 4l-34 34h14L40 6Z"/><path class="tn" d="M-48 -2H50v2.500H-48Z"/></g>' + R('t3', 0, 232, 1200, 8) + Array.from({ length: 22 }, (_, i) => `<circle class="w" cx="${20 + i * 54}" cy="231" r="2.6"/>`).join(''),
    // nhà hàng tiệc: hai tầng, mái cong, đèn lồng đỏ treo hàng
    feast: () => towers(11, 80) + shops(89, 420, 780) + R('t2', 440, 104, 320, 136) + '<path class="t3" d="M416 108Q440 100 456 78H744Q760 100 784 108ZM424 172Q444 168 452 156H748Q756 168 776 172Z"/>' + [0, 1, 2, 3, 4, 5].map((i) => R(i === 4 ? 'w dm' : 'w', 462 + i * 48, 118, 34, 28)).join('') + R('w', 458, 184, 92, 44) + R('w', 650, 184, 92, 44) + [472, 502, 532, 664, 694, 724].map((x) => `<path class="t3" d="M${x - 8} 228q0 -14 8 -14t8 14Z"/><circle class="t3" cx="${x}" cy="208" r="5"/>`).join('') + R('sg', 562, 84, 76, 16) + R('ar', 562, 182, 76, 58) + R('t3', 599, 182, 2, 58) + Array.from({ length: 9 }, (_, i) => `<path class="ln" d="M${448 + i * 38} 171v5"/><ellipse class="lp" cx="${448 + i * 38}" cy="183" rx="9" ry="7.500"/>`).join('') + pole(396) + pole(804),
    // mảnh đất cuối ngõ lúc còn bỏ hoang: cỏ dại, tường cũ, đồ bỏ đi
    bare: () => towers(41, 50) + shops(67, 372, 828) + '<path class="t2" d="M372 240V150H396V240ZM804 240V136H828V240ZM396 240V196l40 -4l18 8l30 -6V240Z"/><path class="t3" d="M396 240V230Q600 222 804 230V240Z"/><path class="t3" d="M690 230l8 -26h44l10 26ZM560 230V210h34v20ZM600 230l10 -14l22 4l6 10Z"/><circle class="t3" cx="664" cy="219" r="11"/><circle class="t2" cx="664" cy="219" r="5"/>' + Array.from({ length: 15 }, (_, i) => `<path class="gr" d="M${410 + i * 27} 232q-7 -9 -8 ${-14 - i % 4 * 4}q7 5 8 10q0 -12 5 ${-18 - i % 3 * 4}q2 12 0 18q4 -7 10 -8q-3 9 -10 12Z"/>`).join(''),
    // mảnh đất cuối ngõ thành vườn: luống rau, hàng rào, giàn dưa
    lot: () => towers(41, 50) + shops(67, 372, 828) + '<path class="t2" d="M372 240V150H396V240ZM804 240V136H828V240Z"/><path class="t3" d="M396 240V222H804V240Z"/>' + [0, 1, 2, 3, 4].map((k) => R('gr', 410 + k * 78, 220, 62, 5) + [0, 1, 2, 3].map((i) => `<path class="gr" d="M${418 + k * 78 + i * 15} 221q-9 -8 -6 -15q6 3 6 9q1 -9 7 -11q2 10 -7 17Z"/>`).join('')).join('') + '<path class="ln" d="M650 220V160H786V220M650 172H786M650 190H786M684 160V220M718 160V220M752 160V220"/>' + [[662, 168], [694, 176], [728, 166], [764, 178], [708, 194], [744, 196]].map(([x, y]) => `<ellipse class="gr" cx="${x}" cy="${y}" rx="13" ry="8"/>`).join('') + '<path class="gr" d="M470 206q-26 -10 -18 -34q-8 -26 20 -32q28 -8 36 18q14 24 -8 42q-14 10 -30 6Z"/>' + R('t3', 478, 176, 7, 46) + '<path class="ln" d="M396 236H804"/>' + Array.from({ length: 18 }, (_, i) => R('t3', 400 + i * 24, 226, 5, 14)).join(''),
    // tòa án: bậc thềm, sáu cột, trán tường có cán cân
    court: () => towers(11, 80) + shops(89, 400, 800) + R('t2', 424, 140, 352, 84) + '<path class="t2" d="M464 118L600 62L736 118V140H464Z"/><path class="t3" d="M452 120L600 58L748 120H736L600 70L464 120ZM600 84v26M452 134H748v8H452Z"/><path class="ln" d="M600 84V112M576 92H624M576 92l-8 13h16ZM624 92l-8 13h16Z"/>' + [0, 1, 2, 3, 4].map((i) => R(i === 2 ? 'ar' : 'w', 494 + i * 46, i === 2 ? 158 : 156, 28, i === 2 ? 62 : 50)).join('') + [0, 1, 2, 3, 4, 5].map((i) => R('tn', 476 + i * 46, 148, 14, 72) + R('t3', 472 + i * 46, 142, 22, 7)).join('') + [434, 742].map((x) => R('w dm', x, 158, 22, 40)).join('') + [0, 1, 2, 3].map((i) => R(i % 2 ? 't2' : 't3', 452 - i * 12, 220 + i * 5, 296 + i * 24, 5)).join('') + pole(384) + pole(816),
    // đài phát thanh: nhà bốn tầng, cột phát sóng có đèn đỏ
    radio: () => towers(7, 70) + shops(23, 440, 750) + R('t2', 446, 128, 196, 112) + R('t3', 438, 122, 212, 8) + [0, 1, 2].map((j) => R('w' + (j === 1 ? '' : ' dm'), 458, 138 + j * 26, 172, 14) + [0, 1, 2, 3].map((i) => R('t2', 490 + i * 34, 138 + j * 26, 4, 14)).join('')).join('') + R('sg', 520, 106, 48, 12) + R('ar', 520, 212, 48, 28) + '<g transform="translate(182 62.400) scale(.74)"><path class="ln" d="M676 240L700 24L724 240M681 196H719L685 160H715L689 124H711L692 92H708M719 196L685 160M715 160L689 124M711 124L692 92M700 24V2"/><circle class="lp" cx="700" cy="2" r="5"/><circle class="lp" cx="700" cy="92" r="3.5"/><path class="wv" d="M678 -14q-14 16 0 32M722 -14q14 16 0 32M662 -26q-26 28 0 56M738 -26q26 28 0 56"/></g>' + '<path class="t3" d="M466 122q0 -26 28 -30l-10 30Z"/>' + pole(412),
    // bến cảng: cần cẩu, thùng hàng, tàu buộc dây, đèn hiệu
    port: () => '<path class="t1" d="M0 240V206Q200 170 430 214T1200 196V240Z"/>' + [[380, 1], [560, .82]].map(([x, k]) => `<g transform="translate(${x} ${f(240 - 170 * k)}) scale(${k})"><path class="cr" d="M10 170V44M58 170V44M4 44H64M10 118H58M10 118L58 64M-70 26H170M34 26V-14L-66 26M34 -14L166 26M120 26V74"/><rect class="t3" x="106" y="74" width="28" height="14"/><rect class="w" x="40" y="30" width="16" height="11"/><circle class="lp" cx="34" cy="-16" r="4"/></g>`).join('') + [[448, 0, 'sg'], [494, 0, 'tn'], [448, 1, 'sg b'], [540, 0, 'sg b'], [494, 1, 'sg'], [336, 0, 'tn'], [336, 1, 'sg b']].map(([x, j, c]) => R(c, x, 212 - j * 20, 44, 18)).join('') + R('t3', 0, 230, 640, 10) + '<path class="t2" d="M652 212H880L858 242H676Z"/><path class="t3" d="M650 208H884v6H650Z"/>' + R('tn', 790, 170, 58, 38) + R('t3', 784, 164, 70, 7) + R('w', 796, 177, 46, 10) + R('t3', 812, 146, 14, 18) + '<path class="ln" d="M690 208V150M690 156L790 200M640 230L656 214"/><circle class="w" cx="690" cy="149" r="4"/>' + R('t3', 0, 238, 1200, 2),
    // nhà gỗ cũ trong hẻm: mái ngói thấp, cửa lùa, cây long não, tường rào
    wood: () => towers(31, 70) + shops(67, 380, 820) + '<path class="t3" d="M716 240V170L690 142l5 -4l24 22l3 -34h7l2 38l22 -18l5 5L734 176V240Z"/><path class="gr" d="M724 160q-22 12 -44 0q-28 4 -30 -20q-14 -22 12 -34q4 -26 32 -24q24 -18 46 0q30 -2 32 26q22 14 8 36q-6 22 -30 16q-14 8 -26 0Z"/><path class="t2" d="M452 240V158H690V240Z"/><path class="t3" d="M424 166L474 116H664L716 166L704 170H436ZM474 116L490 106H650L664 116Z"/><path class="t3" d="M440 196H704l8 7H432Z"/>' + [0, 1, 2, 3].map((i) => R(i === 1 ? 'w' : 'ar', 466 + i * 54, 206, 46, 32) + `<path class="ln" d="M${481 + i * 54} 206V238M${497 + i * 54} 206V238M${466 + i * 54} 222h46"/>`).join('') + R('w dm', 480, 174, 60, 16) + R('w', 604, 174, 60, 16) + '<path class="ln" d="M500 174v16M520 174v16M624 174v16M644 174v16"/>' + R('t3', 380, 212, 66, 28) + R('t3', 712, 212, 108, 28) + R('t2', 376, 208, 74, 5) + R('t2', 708, 208, 116, 5) + '<ellipse class="lp" cx="446" cy="192" rx="6" ry="9"/>',
    // bảo tàng: khối vuông lệch tầng, dải cờ triển lãm, bậc rộng
    museum: () => towers(41, 60) + '<path class="t3" d="M300 240q-22 -40 6 -58q34 -12 42 16q12 26 -10 42ZM866 240q-20 -34 4 -50q30 -10 38 14q10 22 -10 36Z"/>' + R('t2', 380, 150, 440, 90) + R('tn', 470, 92, 260, 60) + R('t3', 460, 86, 280, 8) + R('t3', 372, 146, 456, 7) + Array.from({ length: 12 }, (_, i) => R('t3', 488 + i * 20, 100, 3, 46)).join('') + R('w', 540, 164, 120, 62) + [570, 600, 630].map((x) => R('t2', x - 1.5, 164, 3, 62)).join('') + [[404, ''], [448, ' b'], [492, ''], [682, ' b'], [726, ''], [770, ' b']].map(([x, c]) => R('sg' + c, x, 162, 24, 56) + R('w dm', x + 5, 172, 14, 18)).join('') + [0, 1, 2].map((i) => R(i % 2 ? 't2' : 't3', 520 - i * 16, 225 + i * 5, 160 + i * 32, 5)).join(''),
    // viện dưỡng lão: nhà hai tầng, phòng kính đón nắng, ghế dài trong vườn
    sun: () => ridge('t1', 176, 60, 240, 1.6) + R('t2', 400, 134, 210, 106) + '<path class="t3" d="M386 138L420 108H590L624 138Z"/>' + [0, 1, 2, 3].map((i) => R(i % 2 ? 'w dm' : 'w', 416 + i * 48, 150, 32, 24) + R('t3', 412 + i * 48, 174, 40, 4) + R(i === 1 ? 'ar' : 'w', 416 + i * 48, 194, 32, i === 1 ? 46 : 24)).join('') + '<path class="gl" d="M610 240V176L662 146H752L790 176V240Z"/><path class="ln" d="M610 238V176L662 146H752L790 176V238M610 176H790M655 176V238M700 146V238M745 176V238M662 146L655 176M752 146L745 176"/>' + [[632, 1], [678, 1.2], [768, .9]].map(([x, k]) => `<path class="gr" d="M${x} 238q-14 -14 -8 ${f(-28 * k)}q8 6 8 14q2 -14 11 -16q4 18 -11 30Z"/>`).join('') + '<path class="ln" d="M716 238V222h20M736 238V206"/><path class="gr" d="M330 240q-30 -40 0 -66q30 -20 46 10q18 36 -10 56ZM846 240q-24 -36 0 -58q32 -14 42 14q12 28 -10 44Z"/>' + R('t3', 0, 234, 1200, 6),
    // trung tâm khí tượng: tháp ra-đa mái tròn, cột gió, dãy cửa sổ trực đêm
    radar: () => ridge('t1', 170, 70, 220, 1.8) + R('t2', 410, 168, 380, 72) + R('t3', 402, 162, 396, 8) + Array.from({ length: 11 }, (_, i) => R(i % 4 === 2 ? 'w dm' : 'w', 424 + i * 33, 180, 24, 16)).join('') + Array.from({ length: 11 }, (_, i) => R(i % 3 ? 'w dm' : 'w', 424 + i * 33, 208, 24, 16)).join('') + '<g transform="translate(0 32)"><path class="t2" d="M556 136L566 96H634L644 136Z"/>' + R('t3', 554, 90, 92, 8) + '<circle class="bd" cx="600" cy="58" r="37"/><path class="t3" d="M566 80h68v12h-68Z"/><path class="ln" d="M600 21V90M563 58H637M572 34L628 82M628 34L572 82" opacity=".35"/></g><path class="ln" d="M470 162V96M456 104H484M730 162V112"/><circle class="t3" cx="456" cy="104" r="5"/><circle class="t3" cx="484" cy="104" r="5"/><path class="lp" d="M730 112l30 6l-30 9Z"/><circle class="lp" cx="470" cy="94" r="3.5"/>',
    // khách sạn: tòa cao, mái đón khách, xe dừng trước sảnh
    hotel: () => towers(11, 110) + shops(89, 430, 770) + R('t2', 506, 70, 188, 170) + R('t3', 498, 64, 204, 9) + R('sg', 560, 49, 80, 15) + Array.from({ length: 4 }, (_, j) => [0, 1, 2, 3, 4].map((i) => R((i * 3 + j * 5) % 4 ? 'w' : 'w dm', 520 + i * 34, 82 + j * 23, 24, 13)).join('')).join('') + R('t2', 440, 178, 320, 62) + R('t3', 432, 173, 336, 7) + R('w', 454, 190, 84, 42) + R('w', 662, 190, 84, 42) + R('ar', 560, 190, 80, 50) + R('t3', 598, 190, 3, 50) + '<path class="t3" d="M536 186H664L676 196H524Z"/><path class="ln" d="M534 196V240M666 196V240"/>' + [[478, 1], [512, 1.1], [690, 1.1], [724, 1]].map(([x, k]) => `<path class="gr" d="M${x} 240q-12 -12 -7 ${f(-26 * k)}q7 5 7 13q2 -12 9 -14q4 16 -9 27Z"/>`).join('') + pole(408) + pole(792),
    // rừng thông bên suối: thông già hai bờ, suối đổ qua đá, đống lửa nhỏ
    pine: () => { const r = rng(173), tree = (c, x, h) => [0, 1, 2].map((i) => `<path class="${c}" d="M${f(x - h * (.13 + i * .05))} ${f(240 - h * (.72 - i * .26))}L${f(x)} ${f(240 - h * (1 - i * .22))}L${f(x + h * (.13 + i * .05))} ${f(240 - h * (.72 - i * .26))}Z"/>`).join('') + R('t3', x - 3, 240 - h * .24, 6, h * .24); let s = ridge('t1', 128, 90, 230, 1.8);
      for (let x = 0; x < 1210; x += 34 + r() * 18) s += tree('t2', x, 80 + r() * 44);
      s += '<path class="t3" d="M0 240V222Q200 208 452 220L500 240ZM1200 240V218Q960 204 742 220L690 240Z"/><path class="tn" d="M604 188q26 6 8 14q-44 8 -30 18q16 8 -34 20H690q14 -14 -34 -24q-26 -8 6 -15q20 -10 -20 -13Z"/><path class="bd" d="M596 200h18v2h-18ZM598 212h26v2h-26ZM600 226h40v2.500h-40ZM636 234h34v2.500h-34Z"/><path class="t3" d="M536 240q2 -9 12 -9q12 0 13 9ZM682 240q2 -12 16 -11q12 1 14 11ZM652 212q3 -7 10 -6q8 0 8 7Z"/>';
      for (const [x, h] of [[330, 150], [388, 118], [444, 164], [752, 156], [806, 122], [858, 170], [250, 140], [930, 138], [170, 160], [1010, 158], [90, 132], [1100, 146]]) s += tree('t3', x, h);
      return s + '<path class="ln" d="M470 226l30 8M500 226l-30 8"/><path class="lp" d="M485 228q-12 -8 -4 -20q3 5 5 6q0 -10 7 -14q0 9 5 14q4 8 -5 14Z"/><circle class="ar" cx="486" cy="216" r="22"/>'; },
    // sân ga cũ: mái che, đồng hồ treo, ghế dài, đường ray
    plat: () => { const r = rng(97); let s = ridge('t1', 186, 46, 240, 1.7);
      for (let x = -10; x < 1210;) { const w = 40 + r() * 40, h = 30 + r() * 26; s += R('t2', x, 222 - h, w, h) + (r() > .5 ? R('w dm', x + 10, 230 - h, 10, 8) : ''); x += w + 8 + r() * 26; }
      return s + '<path class="t3" d="M300 122L336 100H864L900 122L888 128H312Z"/>' + [352, 476, 724, 848].map((x) => R('t3', x - 4, 126, 8, 90) + `<path class="ln" d="M${x - 26} 128L${x} 152L${x + 26} 128"/>`).join('') + [414, 538, 662, 786].map((x) => `<path class="ln" d="M${x} 128v10"/><path class="w" d="M${x - 11} 146q0 -9 11 -9t11 9Z"/>`).join('') + '<path class="ln" d="M600 128V144"/><circle class="t3" cx="600" cy="162" r="20"/><circle class="w" cx="600" cy="162" r="16"/><path class="ln" d="M600 162V151M600 162l-6 -4"/>' + [430, 700].map((x) => R('t3', x, 196, 74, 5) + R('t3', x, 184, 74, 4) + R('t3', x + 6, 184, 4, 30) + R('t3', x + 64, 184, 4, 30)).join('') + R('sg', 494, 156, 58, 18) + '<path class="ln" d="M502 156V128M544 156V128"/>' + R('t2', 0, 214, 1200, 12) + R('w dm', 0, 214, 1200, 2) + R('t3', 0, 226, 1200, 14) + '<path class="cr" d="M0 234H1200" opacity=".7"/>'; },
    // khu vườn đêm trăng: tường trắng có cổng tròn, đình nhỏ bên ao, dây đèn lồng
    garden: () => towers(41, 40) + '<path class="gr" d="M330 240q-60 -20 -40 -78q-10 -48 44 -56q46 -30 78 14q44 26 20 74q-10 42 -102 46ZM880 240q-40 -16 -36 -60q-6 -46 40 -56q50 -14 66 34q22 42 -12 82Z"/><path class="tn" fill-rule="evenodd" d="M392 240V166H640V240ZM516 166a36 36 0 1 0 .1 0Z"/><path class="ar" d="M516 170a32 32 0 1 0 .1 0Z"/><path class="t3" d="M380 168L396 154H636L652 168Z"/><path class="gr" d="M500 236q-10 -22 2 -40q10 14 8 40ZM528 236q-2 -16 10 -28q4 16 -2 28Z"/>' + '<path class="t3" d="M676 150Q708 138 736 108Q764 138 796 150L788 156H684ZM730 108l6 -12l6 12Z"/>' + [694, 778].map((x) => R('t3', x - 3, 154, 6, 74)).join('') + R('t3', 684, 208, 104, 4) + '<path class="ln" d="M700 210V226M716 210V226M732 210V226M748 210V226M764 210V226"/>' + R('t3', 672, 226, 128, 14) + '<ellipse class="lp" cx="736" cy="168" rx="9" ry="8"/><path class="ln" d="M736 156v4M360 132Q440 176 516 146T690 150M796 150Q838 168 880 138"/>' + [[400, 150], [440, 158], [478, 156], [560, 142], [604, 146], [648, 150], [838, 158]].map(([x, y]) => `<path class="ln" d="M${x} ${y - 4}v6"/><ellipse class="lp" cx="${x}" cy="${y + 9}" rx="8" ry="7"/>`).join('') + R('t3', 0, 234, 1200, 6),
    // nền nhà cháy: tường cháy dở, cột đen, cây long não vẫn xanh
    ruin: () => ridge('t1', 150, 90, 230, 1.6) + ridge('t2', 206, 30, 250, 2.2) + '<g transform="translate(90.200 33.600) scale(.86)"><path class="t3" d="M636 240q14 -34 6 -78l-34 -36l6 -6l34 26l-2 -46h12l4 44l38 -34l7 7l-37 42q-4 40 14 79Z"/><path class="gr" d="M640 140q-34 16 -58 -4q-38 2 -38 -30q-16 -34 22 -48q10 -36 52 -30q34 -26 66 2q42 -6 50 32q32 22 10 54q-6 30 -44 26q-30 20 -60 -2Z"/></g><path class="t2" d="M372 240V168l14 -8l8 12l16 -22l18 14v24l20 6v46ZM812 240V186l18 -14l10 10l20 -20v78Z"/><path class="t3" d="M448 240V196h7v44ZM486 240V178l9 -6v68ZM528 240V206h7v34ZM440 200l108 -14v6l-108 14ZM776 240V190h7v50Z"/>' + R('ar', 396, 196, 18, 22) + '<path class="t3" d="M360 240q40 -14 90 -8t110 -2t120 4t110 -4t90 10Z"/>' + [[466, 236], [508, 234], [560, 236], [742, 236], [800, 234]].map(([x, y]) => `<path class="gr" d="M${x} ${y}q-7 -6 -5 -15q6 4 6 9q1 -9 6 -12q3 10 -4 18Z"/>`).join('') + R('t3', 0, 236, 1200, 4),
    // hải đăng trên đảo: hai luồng sáng, nhà người gác, quán ăn sát bến, thuyền ra đảo
    lamp: () => '<path class="t1" d="M0 240V222Q180 204 330 218T520 226V240ZM900 240V220Q1040 196 1200 212V240Z"/><path class="be" d="M692 80L0 16V172ZM692 80L1200 39V139Z"/><path class="t2" d="M470 240Q500 214 566 206Q628 172 694 168Q776 168 822 198Q880 212 926 240Z"/><path class="gr" d="M566 208Q628 174 694 170Q776 170 820 198Q700 184 566 208Z"/><path class="bd" d="M674 172L680 96H704L710 172Z"/><path class="sg" d="M676 150L678 128H706L708 150Z"/>' + R('t3', 672, 91, 40, 6) + R('w', 681, 72, 22, 19) + '<path class="t3" d="M676 72Q692 54 708 72Z"/><path class="ln" d="M692 62V50M692 72V91"/>' + R('t3', 728, 150, 52, 24) + '<path class="t3" d="M722 152L754 134L786 152Z"/>' + R('w', 738, 157, 12, 9) + R('w', 760, 157, 12, 9) + R('t3', 536, 196, 62, 26) + '<path class="t3" d="M528 198L540 184H594L606 198Z"/>' + R('ar', 544, 203, 46, 19) + [550, 567, 584].map((x) => `<ellipse class="lp" cx="${x}" cy="203" rx="4" ry="5"/>`).join('') + '<path class="ln" d="M470 226H536M480 226V240M500 226V240M520 226V240"/><path class="t3" d="M366 230h70l-9 10h-52Z"/>' + R('t3', 392, 214, 24, 16) + R('w', 397, 218, 13, 7) + '<path class="ln" d="M382 230V200L366 230"/>' + R('t3', 0, 237, 1200, 3),
    // sân bóng chày làng: núi, bảng điểm, hai cột đèn, lưới chắn, ô đất hình thoi
    ball: () => ridge('t1', 176, 60, 200, 1.9) + ridge('t2', 200, 34, 150, 2.3) + R('t3', 532, 96, 136, 62) + R('t3', 548, 158, 5, 44) + R('t3', 647, 158, 5, 44) + R('sg b', 532, 90, 136, 6) + [0, 1].map((j) => R('sg', 542, 106 + j * 24, 14, 14) + [0, 1, 2, 3, 4, 5].map((i) => R((i + j * 2) % 3 ? 'w' : 'w dm', 564 + i * 16, 106 + j * 24, 10, 14)).join('')).join('') + [384, 816].map((x) => R('t3', x - 3, 78, 6, 162) + R('t3', x - 27, 58, 54, 24) + [0, 1, 2, 3].map((i) => `<circle class="w" cx="${x - 19 + i * 12.7}" cy="65" r="4"/><circle class="w" cx="${x - 19 + i * 12.7}" cy="75" r="4"/>`).join('')).join('') + '<path class="ln" d="M0 190H1200M0 198H1200"/>' + Array.from({ length: 31 }, (_, i) => R('t3', i * 40, 188, 3, 16)).join('') + R('gr', 0, 203, 1200, 37) + '<path class="sn" d="M600 207L716 224L600 240H584L484 224Z"/><path class="gr" d="M600 213L676 224L600 235L524 224Z"/><path class="bd" d="M596 208h8v3h-8ZM704 222h9v3h-9ZM488 222h9v3h-9ZM595 236h10v4h-10Z"/><circle class="t3" cx="600" cy="203" r="4"/><path class="t3" d="M595 208h10l2 11h-3l-1 8h-2l-1 -7l-1 7h-2l-1 -8h-3Z"/><circle class="t3" cx="640" cy="212" r="4"/><path class="t3" d="M635 217h10l1 11l2 11h-3l-5 -9l-4 9h-3l2 -11Z"/><path class="ln" d="M644 219L658 204"/>',
    // trạm vũ trụ: thân trạm, tấm pin, khoang vườn kính, hành tinh bên dưới. Trời luôn là đêm (luật ở talk.css)
    space: () => { const r = rng(131); let s = Array.from({ length: 46 }, () => `<circle class="st" cx="${f(r() * 1200)}" cy="${f(20 + r() * 150)}" r="${f(.8 + r() * 1.3)}"/>`).join('') + '<path class="pn" d="M-60 240V222Q600 142 1260 222V240Z"/><path class="fg" d="M300 200Q460 176 620 184Q520 190 440 204ZM660 196Q780 186 900 204Q780 200 700 208Z"/>';
      for (const x of [344, 756]) { s += R('sp', x, 74, 100, 34) + R('sp', x, 122, 100, 34); s += `<path class="ln" d="M${x} 91H${x + 100}M${x} 139H${x + 100}${[25, 50, 75].map((d) => `M${x + d} 74V108M${x + d} 122V156`).join('')}"/>`; }
      return s + R('tn', 440, 112, 320, 6) + '<rect class="tn" x="486" y="98" width="228" height="34" rx="15"/><rect class="tn" x="576" y="64" width="48" height="104" rx="12"/>' + R('t3', 484, 126, 232, 3) + R('t3', 576, 96, 48, 3) + R('t3', 576, 132, 48, 3) + [502, 522, 542, 642, 662, 682].map((x) => `<circle class="w" cx="${x}" cy="113" r="5"/>`).join('') + R('w', 586, 104, 28, 16) + R('w', 588, 76, 24, 10) + '<path class="gl" d="M508 98Q532 68 556 98Z"/><path class="gr" d="M514 98q4 -12 10 -10q8 -10 14 -1q9 -1 12 11Z"/><path class="ln" d="M660 98V82"/><path class="tn" d="M646 80Q660 88 674 72Q656 62 646 80Z"/><circle class="lp" cx="600" cy="60" r="3"/><path class="t3" d="M586 168h28l-5 9h-18Z"/>'; },
    // khách điếm giữa sa mạc: cồn cát, hai tầng mái cong, đèn lồng, cờ quán, cây khô
    inn: () => '<path class="t1" d="M0 240V196Q160 150 330 186T660 172T960 180T1200 164V240Z"/><path class="sn" d="M0 240V218Q200 182 420 214T820 208T1200 212V240Z"/>' + R('t2', 540, 112, 120, 46) + '<path class="t3" d="M506 116Q540 108 562 84H638Q660 108 694 116L684 122H516Z"/>' + R('t3', 556, 79, 88, 6) + [552, 582, 612, 636].map((x) => R('w', x, 129, 14, 17)).join('') + R('t3', 528, 152, 144, 4) + '<path class="ln" d="M530 144H670M544 144V154M572 144V154M600 144V154M628 144V154M656 144V154"/>' + R('t2', 492, 178, 216, 62) + '<path class="t3" d="M456 182Q498 174 522 154H678Q702 174 744 182L732 189H468Z"/>' + R('ar', 574, 192, 52, 46) + R('t3', 598, 192, 3, 46) + R('w', 510, 198, 42, 20) + R('w', 648, 198, 42, 20) + '<path class="ln" d="M524 198V218M538 198V218M662 198V218M676 198V218"/>' + [[476, 196], [562, 198], [638, 198], [724, 196]].map(([x, y]) => `<path class="ln" d="M${x} ${y - 10}v5"/><ellipse class="lp" cx="${x}" cy="${y + 2}" rx="7" ry="8"/>`).join('') + R('t3', 412, 92, 5, 148) + '<path class="sg" d="M417 98H446V154L431 146L417 154Z"/><circle class="w" cx="431" cy="120" r="8"/><path class="t3" d="M800 236q-4 -44 2 -62l-24 -26l28 18l4 -34l5 36l28 -16l-24 28q-6 24 -4 56Z"/><path class="sn" d="M0 240V232Q300 222 600 233T1200 230V240Z"/>',
    // tiệm giặt tự động ban đêm: mặt kính sáng, máy giặt xếp hàng, ghế chờ
    wash: () => towers(17, 90) + shops(61, 454, 746) + R('t2', 460, 92, 280, 148) + R('t3', 452, 86, 296, 8) + R('sg b', 474, 100, 252, 20) + [0, 1, 2, 3, 4].map((i) => `<circle class="w" cx="${500 + i * 50}" cy="110" r="5"/>`).join('') + R('ar', 474, 128, 252, 104) + R('gl', 474, 128, 252, 5) + [0, 1, 2, 3].map((i) => [138, 184].map((y) => R('bd', 482 + i * 44, y, 38, 42) + R('t3', 487 + i * 44, y + 4, 16, 4) + `<circle class="t3" cx="${501 + i * 44}" cy="${y + 25}" r="13"/><circle class="${(i + (y > 150)) % 3 ? 'sp' : 'w'}" cx="${501 + i * 44}" cy="${y + 25}" r="9"/>`).join('')).join('') + R('t3', 662, 128, 4, 104) + R('w dm', 672, 140, 48, 84) + R('t3', 678, 206, 36, 5) + R('t3', 682, 211, 4, 18) + R('t3', 706, 211, 4, 18) + R('t3', 460, 232, 280, 8) + pole(424) + pole(778),
    // khoa cấp cứu ban đêm: mái đón, biển đỏ, xe cứu thương
    er: () => towers(29, 80) + R('t2', 440, 78, 320, 162) + R('t3', 432, 72, 336, 8) + Array.from({ length: 3 }, (_, j) => [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (j < 2 && (i === 3 || i === 4) ? '' : R((i * 5 + j * 3) % 4 ? 'w dm' : 'w', 454 + i * 38, 90 + j * 26, 26, 14))).join('')).join('') + R('bd', 576, 86, 48, 48) + '<path class="sg" d="M593 92h14v11h11v14h-11v11h-14v-11h-11v-14h11Z"/>' + R('t3', 500, 172, 200, 8) + R('sg', 512, 160, 176, 13) + R('t3', 508, 180, 5, 60) + R('t3', 687, 180, 5, 60) + R('w', 556, 188, 88, 52) + R('t3', 598, 188, 4, 52) + R('ar', 520, 192, 28, 36) + R('ar', 652, 192, 28, 36) + '<path class="bd" d="M722 232V190H800L820 210H834V232Z"/>' + R('sg', 722, 212, 112, 6) + '<path class="t3" d="M798 195L813 210H798Z"/><path class="sg" d="M752 194h6v5h5v6h-5v5h-6v-5h-5v-6h5Z"/>' + R('lp', 778, 183, 14, 7) + '<circle class="t3" cx="744" cy="232" r="8"/><circle class="t3" cx="812" cy="232" r="8"/>' + pole(400),
    // quầy đồ thất lạc dưới ga: kệ đầy ô, va li, mũ, gấu bông sau mặt quầy
    lost: () => { const bag = (c, x, y, w, h) => R(c, x, y - h, w, h) + `<path class="ln" d="M${x + w * .3} ${y - h}v-5h${f(w * .4)}v5"/>`, um = (c, x, y) => `<path class="${c}" d="M${x} ${y - 32}l6 24h-12Z"/><path class="ln" d="M${x} ${y - 9}v5q0 4 5 3"/>`;
      return R('t1', 0, 62, 1200, 178) + R('t3', 0, 56, 1200, 8) + [180, 300, 380, 800, 900, 1020].map((x) => R('w', x, 64, 60, 5)).join('') + [336, 836, 160, 1030].map((x) => R('t2', x, 64, 28, 176) + R('sg b', x + 4, 110, 20, 28)).join('') + R('t3', 430, 74, 340, 166) + R('sg', 442, 80, 316, 16) + R('w', 592, 83, 16, 10) + R('ar', 442, 102, 316, 100) + R('t3', 442, 146, 316, 4) + R('t3', 442, 194, 316, 4) + R('t3', 546, 102, 4, 96) + R('t3', 650, 102, 4, 96)
        + bag('t2', 452, 146, 34, 24) + bag('sg b', 494, 146, 40, 28) + um('sg', 566, 146) + um('sp', 584, 146) + um('tx', 602, 146) + um('t2', 622, 146) + '<path class="t2" d="M664 146h34q-4 -4 -8 -5q0 -14 -10 -14t-10 14q-4 1 -6 5Z"/>' + bag('sp', 710, 146, 38, 30)
        + bag('tx', 454, 194, 30, 34) + bag('t2', 494, 194, 42, 26) + '<path class="sn" d="M566 194q-6 -18 6 -22q-6 -10 3 -12q8 -5 16 0q9 2 3 12q12 4 6 22Z"/>' + bag('sg', 612, 194, 28, 20) + bag('t2', 662, 194, 34, 36) + um('gr', 716, 194) + um('sg', 738, 194) + R('t3', 414, 200, 372, 10) + R('t2', 424, 210, 352, 30) + R('w', 700, 190, 26, 10) + R('t3', 0, 236, 1200, 4); },
    // đường ven biển: mũi đất xa, cối gió, lan can, chiếc xe đạp dựng bên đường
    coast: () => '<path class="t1" d="M0 240V150Q90 120 200 168Q300 208 430 214H1200V240Z"/><path class="t2" d="M0 240V188Q120 170 230 206Q300 222 380 224H1200V240Z"/>' + [[500, 1], [640, .8], [790, 1.1]].map(([x, k]) => `<path class="tn" d="M${x - 2} 222L${x - 1} ${f(222 - 110 * k)}h2L${x + 2} 222Z"/>` + [20, 140, 260].map((a) => `<path class="tn" transform="rotate(${a + x % 60} ${x} ${f(222 - 110 * k)})" d="M${x - 2.5} ${f(222 - 110 * k)}L${x} ${f(222 - 160 * k)}L${x + 2.5} ${f(222 - 110 * k)}Z"/>`).join('')).join('') + palm(384, 104) + palm(852, 92) + R('t3', 0, 226, 1200, 14) + '<path class="ln" d="M0 206H1200M0 214H1200"/>' + Array.from({ length: 21 }, (_, i) => R('t3', i * 60, 203, 4, 26)).join('') + '<circle class="bk" cx="572" cy="214" r="19"/><circle class="bk" cx="636" cy="214" r="19"/><path class="bk" d="M572 214L588 184H622L602 214ZM602 214L584 178M636 214L618 174h10M576 177h15"/>' + R('tx', 560, 184, 18, 12) + R('bd', 0, 235, 1200, 2),
    // trung tâm cứu hộ động vật: nhà thấp, hàng rào, chuồng nhỏ, một con chó ngồi quay lưng
    pet: () => towers(53, 40) + '<path class="gr" d="M330 240q-30 -60 26 -74q30 -40 66 -6q50 10 34 80ZM770 240q-14 -56 36 -68q40 -24 64 10q34 20 14 58Z"/>' + R('t2', 456, 142, 288, 98) + '<path class="t3" d="M438 146L470 112H730L762 146Z"/>' + R('sg b', 546, 122, 108, 18) + '<path class="bd" d="M592 137q-4 -8 8 -9q12 1 8 9ZM588 128a3 3 0 1 0 .1 0ZM596 124a3 3 0 1 0 .1 0ZM604 124a3 3 0 1 0 .1 0ZM612 128a3 3 0 1 0 .1 0Z"/>' + R('ar', 580, 168, 40, 58) + R('t3', 599, 168, 3, 58) + [472, 522, 634, 684].map((x) => R('w', x, 164, 40, 26) + R('t3', x + 19, 164, 2, 26)).join('') + '<path class="t3" d="M470 236V212L492 198L514 212V236Z"/><path class="ar" d="M483 236v-12q9 -12 18 0v12Z"/>' + R('t3', 0, 232, 1200, 8) + '<path class="sn" d="M676 234q-12 -26 6 -38q-6 -4 -5 -16l8 6h10l8 -6q1 12 -5 16q18 12 6 38q12 2 16 -6q2 12 -12 12h-28Z"/><path class="ln" d="M330 214H452M748 214H880M330 224H452M748 224H880"/>' + [330, 360, 390, 420, 450, 748, 780, 812, 844, 876].map((x) => R('t3', x, 208, 4, 28)).join(''),
    // trạm xe buýt: mái che, bảng giờ, ghế, chiếc xe đang tới
    bus: () => towers(67, 90) + shops(43, 330, 870) + R('t2', 520, 128, 176, 112) + R('gl', 530, 140, 156, 76) + R('t3', 508, 120, 200, 10) + R('t3', 526, 130, 5, 110) + R('t3', 685, 130, 5, 110) + R('t3', 606, 140, 3, 76) + R('sg b', 540, 150, 54, 38) + R('w', 546, 156, 42, 5) + R('w', 546, 166, 30, 4) + R('w', 546, 175, 36, 4) + R('t3', 540, 212, 136, 6) + R('t3', 552, 218, 4, 22) + R('t3', 660, 218, 4, 22) + R('t3', 478, 116, 4, 124) + '<circle class="sg" cx="480" cy="108" r="17"/><circle class="w" cx="480" cy="108" r="10"/>' + '<rect class="tx" x="724" y="142" width="176" height="86" rx="9"/>' + R('t3', 734, 152, 26, 44) + [768, 800, 832, 864].map((x) => R('w', x, 154, 26, 28)).join('') + R('bd', 724, 202, 176, 5) + R('w', 736, 144, 40, 6) + '<circle class="w" cx="731" cy="214" r="5"/>' + [762, 862].map((x) => `<circle class="t3" cx="${x}" cy="229" r="12"/><circle class="tn" cx="${x}" cy="229" r="5"/>`).join('') + R('t3', 0, 237, 1200, 3) + pole(400),
    // tiệm hoa cũ: mái bạt sọc, xô hoa trước cửa, dây leo
    flor: () => { const bl = (x, y, c) => `<path class="ln" d="M${x} ${y}V${y + 18}"/><path class="gr" d="M${x} ${y + 14}q-9 -3 -10 -11q9 1 10 11q1 -8 10 -11q-1 8 -10 11Z"/><circle class="${c}" cx="${x}" cy="${y}" r="5.5"/>`, C = ['sg', 'tx', 'lp', 'bd'];
      return towers(23, 80) + shops(37, 476, 724) + R('t2', 484, 78, 232, 162) + R('t3', 476, 72, 248, 8) + [504, 574, 644].map((x) => R('w', x, 92, 40, 28) + R('t3', x - 4, 120, 48, 5) + `<path class="gr" d="M${x - 4} 120q6 -10 12 -2q6 -10 12 0q6 -10 12 0q6 -8 14 2Z"/>`).join('') + Array.from({ length: 10 }, (_, i) => `<path class="${i % 2 ? 'bd' : 'gr'}" d="M${490 + i * 22} 136h22l${i < 5 ? -4 : 4} 20q-11 8 -22 0Z"/>`).join('') + R('ar', 500, 162, 116, 62) + R('ar', 632, 162, 60, 78) + R('t3', 660, 162, 3, 78) + R('t3', 556, 162, 3, 62)
        + [470, 506, 542, 578, 614, 716, 748].map((x, i) => bl(x + 5, 194 - i % 3 * 4, C[i % 4]) + bl(x + 15, 188 - i % 2 * 5, C[(i + 1) % 4]) + bl(x + 24, 196 - i % 3 * 3, C[(i + 2) % 4]) + `<path class="tn" d="M${x - 1} 212h32l-4 28h-24Z"/>`).join('') + '<path class="gr" d="M716 78q14 30 4 60q-8 24 4 44q-16 -14 -12 -46q8 -28 -4 -58Z"/>' + pole(424) + pole(800); },
    // trường học cũ trên đảo: dãy nhà thấp, chuông đồng treo giữa sân, sương
    bell: () => ridge('t1', 190, 40, 220, 1.6) + R('t2', 372, 158, 170, 74) + '<path class="t3" d="M360 162L382 134H532L554 162Z"/>' + [386, 422, 492].map((x) => R('w dm', x, 176, 24, 22) + R('t3', x + 11, 176, 2, 22)).join('') + R('t3', 456, 176, 26, 56) + '<path class="t3" d="M598 88H718L726 98H590Z"/>' + R('t3', 604, 98, 8, 140) + R('t3', 704, 98, 8, 140) + '<path class="ln" d="M658 98V116"/><path class="tx" d="M658 114q22 2 24 32q1 16 9 24H625q8 -8 9 -24q2 -30 24 -32Z"/><path class="t3" d="M634 150H682V154H634Z"/><circle class="t3" cx="658" cy="174" r="6"/><path class="ln" d="M658 180V204"/>' + '<path class="t3" d="M770 240q4 -60 -4 -92l12 -2q2 60 10 94Z"/><path class="gr" d="M772 158q-52 4 -46 -32q4 -24 30 -22q12 -26 42 -12q34 -2 32 30q4 32 -58 36Z"/>' + R('t3', 0, 234, 1200, 6) + '<path class="fg" d="M260 196Q420 176 560 194T860 190T1010 204Q820 214 640 208T260 210ZM180 224Q400 206 620 220T1060 216V232H180Z"/>',
    // bãi đá ngoài khơi: đá nhọn, sóng vỗ, thuyền nhỏ có đèn, hải đăng ở xa
    reef: () => '<path class="t1" d="M690 240Q760 196 830 192Q900 194 980 240Z"/><path class="bd" d="M826 194L829 152H841L844 194Z"/>' + R('w', 829, 143, 12, 9) + '<path class="t3" d="M826 143L835 134L844 143Z"/><path class="be" d="M835 147L0 43V185ZM835 147L1200 110V178Z"/>' + '<path class="t2" d="M340 240L362 176L378 190L396 132L420 172L438 158L470 240ZM620 240L640 196L654 204L672 170L696 214L706 206L722 240Z"/><path class="t3" d="M300 240L330 204L346 214L366 190L392 240ZM430 240L448 206L462 214L476 194L500 240ZM690 240L716 214L734 222L752 200L784 240ZM900 240L930 196L950 214L972 240Z"/>' + '<path class="t3" d="M520 216h92l-13 16h-66Z"/>' + R('t3', 556, 198, 28, 18) + R('w', 562, 203, 16, 8) + '<path class="ln" d="M548 216V172"/><circle class="lp" cx="548" cy="170" r="5"/><circle class="t3" cx="598" cy="204" r="4"/><path class="t3" d="M594 208h8l2 9h-12Z"/>' + '<path class="fg" d="M280 232q24 -16 46 0q20 -18 48 0q30 -14 50 0q26 -16 56 0q30 -8 50 0V240H280ZM612 234q24 -14 48 0q24 -16 50 0q26 -14 52 0q22 -10 40 0V240H612Z"/>' + R('t3', 0, 237, 1200, 3),
    // tiệm xe đạp: xe treo trên tường, bánh xe, một chiếc đang sửa ngoài cửa
    bike: () => { const bk = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><circle class="bk" cx="-32" cy="0" r="19"/><circle class="bk" cx="32" cy="0" r="19"/><path class="bk" d="M-32 0L-16 -30H18L-2 0ZM-2 0L-20 -36M32 0L14 -40h10M-28 -37h15"/></g>`;
      return towers(31, 70) + shops(71, 462, 738) + R('t2', 468, 88, 264, 152) + R('t3', 460, 82, 280, 8) + R('sg b', 480, 96, 240, 22) + '<circle class="w" cx="582" cy="107" r="7"/><circle class="w" cx="618" cy="107" r="7"/>' + R('w', 588, 105, 24, 4) + R('ar', 480, 126, 240, 106) + R('gl', 480, 126, 240, 4) + '<path class="ln" d="M530 126V140M640 126V140"/>' + bk(536, 160, .72) + bk(652, 160, .72) + R('t3', 484, 182, 232, 4) + [496, 520, 544].map((x) => `<circle class="bk" cx="${x}" cy="210" r="15"/>`).join('') + R('sg', 676, 206, 34, 26) + R('t3', 674, 212, 38, 3) + bk(612, 214, 1) + '<circle class="t3" cx="662" cy="196" r="6"/><path class="t3" d="M656 203q8 -3 13 3l3 18h-6l2 14h-18l2 -10l-8 -4l1 -5l9 2Z"/>' + R('t3', 460, 236, 280, 4) + pole(428) + pole(776); },
    // khách điếm cháy: lửa trên mái, hàng đuốc ngoài cồn cát
    burn: () => { const fl = (x, y, k, c) => `<path class="${c}" d="M${x} ${y}q${f(-16 * k)} ${f(-14 * k)} ${f(-6 * k)} ${f(-32 * k)}q${f(3 * k)} ${f(9 * k)} ${f(8 * k)} ${f(8 * k)}q${f(-4 * k)} ${f(-22 * k)} ${f(10 * k)} ${f(-36 * k)}q${f(-2 * k)} ${f(18 * k)} ${f(10 * k)} ${f(26 * k)}q${f(4 * k)} ${f(-4 * k)} ${f(4 * k)} ${f(-12 * k)}q${f(14 * k)} ${f(26 * k)} ${f(-8 * k)} ${f(46 * k)}Z"/>`;
      return DRAW.inn() + '<path class="fg" d="M650 96Q690 60 740 66T830 52Q880 48 920 56Q860 62 830 74T740 88T680 122Z"/>' + [[536, 116, .9], [580, 88, .8], [626, 88, .9], [668, 116, .8], [492, 184, .7], [712, 184, .8]].map(([x, y, k]) => fl(x, y, k, 'fr') + fl(x, y, k * .55, 'fl')).join('') + [250, 290, 335, 360, 850, 880, 930, 970].map((x, i) => `<path class="ln" d="M${x} ${208 + i % 3 * 5}v20"/>` + fl(x, 210 + i % 3 * 5, .32, 'fr')).join(''); },
    // sáng sau đám cháy: cột cháy đen, mái sập, khói mỏng, cờ quán vẫn đứng
    ash: () => '<path class="t1" d="M0 240V196Q160 150 330 186T660 172T960 180T1200 164V240Z"/><path class="sn" d="M0 240V218Q200 182 420 214T820 208T1200 212V240Z"/><path class="fg" d="M520 200Q490 160 530 130T520 70Q560 96 552 140T566 204ZM650 204Q630 170 660 146T656 90Q694 122 680 156T690 206Z"/>' + [[500, 150], [540, 168], [586, 140], [634, 176], [672, 156], [706, 182]].map(([x, y]) => `<path class="t3" d="M${x} 236V${y + 6}l5 -9l5 9V236Z"/>`).join('') + '<path class="t3" d="M492 172L598 158L600 164L494 180ZM580 146L716 198L712 206L578 154Z"/><path class="t3" d="M470 238Q500 212 530 222L560 206L596 220L640 208L676 222L716 214L744 238Z"/><path class="t2" d="M508 238l24 -12l30 6l34 -10l40 10l30 -8l36 14Z"/>' + [[540, 230], [604, 228], [668, 231]].map(([x, y]) => `<circle class="lp" cx="${x}" cy="${y}" r="3"/>`).join('') + R('t3', 412, 92, 5, 148) + '<path class="sg" d="M417 98H446V138L436 130L430 146L417 140Z"/>' + R('t2', 764, 208, 48, 30) + R('t3', 760, 204, 56, 6) + '<path class="t3" d="M770 206V172H806V206H801V178H775V206ZM764 172L788 160L812 172Z"/><path class="ln" d="M788 178V200"/><path class="sn" d="M0 240V232Q300 222 600 233T1200 230V240Z"/>',
    // gốc mai trong ngôi làng ven biển: cây mai nở, nhà thấp, biển phía sau, chiếc xe đạp
    plum: () => { const r = rng(211); let b = '';
      for (let i = 0; i < 74; i++) { const a = r() * 6.283, d = Math.sqrt(r()); b += `<circle class="${i % 5 ? 'pk' : 'bd'}" cx="${f(560 + Math.cos(a) * d * 104)}" cy="${f(108 + Math.sin(a) * d * 46)}" r="${f(4 + r() * 4)}"/>`; }
      return '<path class="t1" d="M0 240V206Q160 190 330 208H1200V240ZM840 240V204Q1000 168 1200 190V240Z"/>' + R('t2', 660, 164, 168, 72) + '<path class="t3" d="M644 168L672 138H816L844 168Z"/>' + R('w', 676, 182, 34, 24) + R('t3', 692, 182, 2, 24) + R('ar', 730, 180, 34, 56) + R('w', 780, 182, 34, 24) + R('t3', 796, 182, 2, 24) + '<path class="t3" d="M548 238Q560 200 546 172Q520 150 492 138L496 132Q526 140 550 158Q548 126 530 96L537 93Q560 122 562 152Q580 124 606 104L611 110Q584 134 572 168Q590 152 628 142L630 149Q594 162 576 186Q572 214 582 238Z"/>' + b + [[470, 206], [506, 226], [618, 218], [640, 196], [590, 230], [450, 230]].map(([x, y]) => `<circle class="pk" cx="${x}" cy="${y}" r="2.6"/>`).join('') + R('t3', 498, 216, 46, 5) + R('t3', 503, 221, 4, 16) + R('t3', 535, 221, 4, 16) + '<circle class="bk" cx="396" cy="222" r="15"/><circle class="bk" cx="446" cy="222" r="15"/><path class="bk" d="M396 222L409 199H435L420 222ZM420 222L406 194M446 222L432 191h8M399 193h12"/>' + R('t3', 0, 236, 1200, 4); },
    // nhà kho cũ của đường sắt: mái răng cưa, cửa mở, hàng ô treo bên trong, đường ray
    shed: () => { const um = (c, x, y) => `<path class="ln" d="M${x} ${y}v4"/><path class="${c}" d="M${x} ${y + 4}l6 30h-12Z"/><path class="ln" d="M${x} ${y + 34}v5q0 4 5 3"/>`, C = ['sg', 'sp', 'tx', 'gr', 't2', 'bd', 'sg b'];
      return towers(83, 40) + R('t2', 430, 128, 340, 108) + [0, 1, 2, 3].map((i) => `<path class="t3" d="M${426 + i * 87} 130V88L${513 + i * 87} 130Z"/><path class="w dm" d="M${434 + i * 87} 122V102L${475 + i * 87} 122Z"/>`).join('') + R('ar', 502, 146, 196, 90) + R('t3', 502, 146, 196, 5) + Array.from({ length: 11 }, (_, i) => um(C[i % 7], 514 + i * 17, 150)).join('') + '<circle class="w" cx="600" cy="152" r="5"/>' + [510, 526, 542, 652, 668, 684].map((x, i) => `<path class="${C[(i * 3) % 7]}" d="M${x} 194l6 32h-12Z"/>`).join('') + '<path class="t3" d="M580 236V200h40v36Z"/><circle class="t3" cx="600" cy="190" r="8"/>' + R('t3', 446, 146, 52, 90) + R('t3', 702, 146, 52, 90) + '<path class="tn" d="M450 150l44 82h-6l-42 -78ZM706 150l44 82h-6l-42 -78Z" opacity=".35"/>' + R('t3', 806, 110, 5, 126) + R('t3', 800, 106, 17, 34) + '<circle class="sg" cx="808" cy="115" r="5"/><circle class="w dm" cx="808" cy="130" r="5"/>' + R('t3', 0, 236, 1200, 4) + R('tn', 0, 232, 1200, 2); },
    // đường núi: dốc quanh co, chòi nghỉ trên đỉnh, xe đạp dựng cạnh lan can
    pass: () => ridge('t1', 150, 84, 230, 1.4) + '<path class="t2" d="M0 240V214Q180 196 330 206Q440 150 560 138Q650 124 730 146Q860 176 960 208T1200 214V240Z"/><path class="gr" d="M330 206Q440 150 560 138Q650 124 730 146Q800 162 860 180Q720 158 610 166Q460 172 330 206Z"/><path class="tn" d="M420 240L640 218L470 200L650 184L560 170L640 156L646 160L586 171L690 186L520 201L710 219L520 240Z"/>' + '<path class="t3" d="M664 116L704 92L744 116Z"/>' + R('t3', 672, 116, 4, 34) + R('t3', 732, 116, 4, 34) + R('t3', 684, 138, 40, 4) + R('t3', 690, 142, 3, 8) + R('t3', 716, 142, 3, 8) + '<circle class="bk" cx="372" cy="221" r="16"/><circle class="bk" cx="426" cy="221" r="16"/><path class="bk" d="M372 221L386 196H414L398 221ZM398 221L383 191M426 221L411 188h9M376 190h13"/>' + [780, 812, 846].map((x, i) => `<path class="t3" d="M${x} ${196 + i * 8}l-13 0l13 -40l13 40Z"/>`).join('') + R('t3', 0, 237, 1200, 3),
    // trạm Thự Quang: trạm bỏ hoang bốn mươi năm, vành tròn, chỉ còn một ô cửa sáng
    spold: () => { const r = rng(157); return Array.from({ length: 52 }, () => `<circle class="st" cx="${f(r() * 1200)}" cy="${f(20 + r() * 170)}" r="${f(.8 + r() * 1.3)}"/>`).join('') + '<path class="pn" d="M-60 240V234Q600 190 1260 234V240Z"/><ellipse class="rg" cx="600" cy="122" rx="150" ry="46"/><path class="rg" d="M600 122L470 100M600 122L728 98M600 122L496 156M600 122L706 154"/><rect class="tn" x="572" y="76" width="56" height="94" rx="14"/>' + R('t3', 572, 104, 56, 3) + R('t3', 572, 138, 56, 3) + R('w', 588, 114, 24, 16) + [462, 500, 700, 738].map((x, i) => `<rect class="t3" x="${x - 6}" y="${i % 3 ? 148 : 114}" width="12" height="8" rx="3"/>`).join('') + '<path class="sp" d="M612 72l50 -18l6 16l-50 18ZM588 172l-46 14l-5 -15l46 -14Z"/><path class="ln" d="M640 60l5 17M562 163l4 17"/><path class="tn" d="M786 168l12 -4l3 8l-11 5ZM398 86l9 -5l5 7l-9 6ZM770 78l6 2l-3 7Z"/><circle class="lp" cx="600" cy="70" r="3"/><rect class="tn" x="394" y="150" width="54" height="22" rx="11"/>' + R('w', 428, 156, 10, 8) + '<path class="wv" d="M456 152q8 9 0 18M465 147q12 14 0 28"/>'; },
    // tàu con thoi trên đường về, trạm ở xa
    spfly: () => { const r = rng(173); return Array.from({ length: 52 }, () => `<circle class="st" cx="${f(r() * 1200)}" cy="${f(20 + r() * 150)}" r="${f(.8 + r() * 1.3)}"/>`).join('') + '<path class="pn" d="M-60 240V222Q600 142 1260 222V240Z"/><path class="fg" d="M300 200Q460 176 620 184Q520 190 440 204ZM660 196Q780 186 900 204Q780 200 700 208Z"/>' + R('sp', 392, 74, 18, 9) + R('sp', 434, 74, 18, 9) + R('tn', 410, 77, 24, 4) + '<rect class="tn" x="416" y="70" width="12" height="18" rx="4"/><circle class="w" cx="422" cy="79" r="2"/><path class="be" d="M556 118L372 104V136ZM556 130L400 126V148Z"/><path class="bd" d="M552 104H664Q706 108 724 126Q704 142 660 142H552Z"/><path class="tn" d="M552 104L530 66H556L596 104ZM560 142L524 160H640L668 142Z"/><path class="t3" d="M676 110Q700 112 712 122H680Z"/>' + R('w', 684, 113, 14, 6) + [576, 598, 620, 642].map((x) => `<circle class="w" cx="${x}" cy="120" r="4.5"/>`).join('') + R('t3', 540, 108, 13, 30) + R('sg', 560, 131, 110, 4); },
    // lễ cưới ngoài trời: cổng hoa, hàng ghế, dây đèn, một chiếc ghế quay lên trời
    wed: () => { const r = rng(227), ch = (x, y, k) => `<path class="bd" d="M${x} ${y}v${f(-26 * k)}h${f(5 * k)}v${f(12 * k)}h${f(13 * k)}v${f(14 * k)}h${f(-4 * k)}v${f(-9 * k)}h${f(-9 * k)}v${f(9 * k)}Z"/>`; let b = '';
      for (let i = 0; i <= 30; i++) { const a = Math.PI * (1 - i / 30); b += `<circle class="${['pk', 'bd', 'gr'][i % 3]}" cx="${f(600 + Math.cos(a) * 62)}" cy="${f(146 - Math.sin(a) * 66)}" r="${f(6 + r() * 4)}"/>`; }
      return ridge('t1', 190, 44, 260, 1.5) + '<path class="gr" d="M0 240V214Q300 200 600 208T1200 212V240Z"/>' + R('t3', 535, 144, 6, 74) + R('t3', 659, 144, 6, 74) + b + '<path class="ln" d="M330 96Q440 140 538 104M662 104Q770 140 872 96"/>' + [[366, 110], [404, 119], [444, 122], [486, 118], [714, 118], [756, 122], [796, 119], [834, 110]].map(([x, y]) => `<circle class="w" cx="${x}" cy="${y + 4}" r="4.5"/>`).join('') + R('t3', 328, 92, 5, 130) + R('t3', 870, 92, 5, 130) + '<circle class="t3" cx="589" cy="176" r="6"/><path class="t3" d="M582 184h14l2 34h-18Z"/><circle class="t3" cx="612" cy="177" r="6"/><path class="bd" d="M607 184h10l12 34h-32Z"/>' + [0, 1].map((j) => [0, 1, 2, 3].map((i) => ch(400 + i * 34 - j * 12, 220 + j * 16, .9 + j * .2) + ch(668 + i * 34 + j * 12, 220 + j * 16, .9 + j * .2)).join('')).join('') + R('t3', 0, 238, 1200, 2); },
    // sân thượng: thành phố ở dưới thấp, lan can, bồn nước, dây đèn, sao lớn trên đầu
    roof: () => { const r = rng(211); let s = ''; for (let i = 0; i < 34; i++) s += `<circle class="st" cx="${f(r() * 1200)}" cy="${f(-190 + r() * 290)}" r="${f(1 + r() * 1.8)}"/>`;
      for (let x = -10; x < 1210;) { const w = 26 + r() * 34, h = 46 + r() * 62; s += R('t1', x, 240 - h, w, h); for (let y = 248 - h; y < 200; y += 12) for (let q = x + 6; q < x + w - 8; q += 11) if (r() > .55) s += R(r() > .5 ? 'w' : 'w dm', q, y, 5, 5); x += w + 1 + r() * 8; }
      s += R('t3', 0, 206, 1200, 5) + Array.from({ length: 61 }, (_, i) => R('t3', i * 20, 206, 3, 26)).join('') + R('t3', 0, 230, 1200, 10);
      s += [[396, 0], [448, 8]].map(([x, d]) => `<path class="t3" d="M${x} ${150 + d}h40v44h-40ZM${x + 4} ${150 + d}q16 -14 32 0Z"/>${R('t3', x + 4, 190 + d, 4, 40)}${R('t3', x + 32, 190 + d, 4, 40)}`).join('') + '<path class="t3" d="M770 232V148h72v84Z"/>' + R('ar', 788, 170, 30, 62) + R('t3', 762, 142, 88, 8);
      s += '<path class="ln" d="M500 232V132M720 232V132M500 134q110 52 220 0M500 134Q400 168 300 150M720 134q24 18 48 12"/>'; for (let i = 1; i < 10; i++) { const t = i / 10; s += `<circle class="w" cx="${f(500 + 220 * t)}" cy="${f(138 + 104 * t * (1 - t))}" r="4"/>`; } return s; },
    // đường ruộng ra biển: núi xa, ruộng lúa từng thửa, con đường nhỏ, hàng cột điện, cò trắng
    field: () => ridge('t1', 150, 96, 220, 1.6) + ridge('t2', 196, 40, 260, 2.1) + '<path class="t3" d="M0 240V210H1200V240Z"/><path class="ar" d="M560 240L596 211H606L664 240Z"/>' + [0, 1, 2, 3].map((i) => `<path class="tr" d="M0 ${214 + i * 7}H${584 - i * 9}M${614 + i * 12} ${214 + i * 7}H1200"/>`).join('') + [-3, -2, -1, 1, 2, 3].map((i) => `<path class="tr" d="M${596 + i * 60 + (i > 0 ? 24 : 0)} 212L${590 + i * 150 + (i > 0 ? 60 : 0)} 240"/>`).join('') + '<path class="t3" d="M716 212V180H796V212ZM704 182l22 -22h60l22 22Z"/>' + R('w', 728, 188, 14, 12) + R('w dm', 768, 188, 14, 12) + '<path class="t3" d="M824 212q-14 -30 6 -46q22 -12 32 10q10 20 -8 36Z"/>' + [340, 420, 492, 548].map((x, i) => `<path class="ln" d="M${x} 212V${130 + i * 20}M${x - 12 + i * 2} ${138 + i * 19}h${24 - i * 4}"/>`).join('') + '<path class="ln" d="M328 138Q380 172 410 157T482 176T540 195"/>' + [[470, 214], [680, 218], [506, 222]].map(([x, y]) => `<path class="bd" d="M${x} ${y}q-10 -2 -12 -9q8 1 13 1q0 -8 5 -9q3 1 1 4q0 8 -4 13l-1 7h-1Z"/>`).join(''),
    // cửa hàng bách hóa: khối nhà lớn, tủ kính, biển đèn dọc
    store: () => towers(11, 100) + shops(89, 440, 760) + R('t2', 450, 74, 300, 166) + R('t3', 438, 66, 324, 10) + '<path class="t2" d="M520 66q80 -34 160 0Z"/>' + R('sg', 466, 90, 22, 92) + R('sg b', 712, 90, 22, 92) + [0, 1, 2].map((i) => R('w dm', 471, 98 + i * 28, 12, 18) + R('w dm', 717, 98 + i * 28, 12, 18)).join('') + [0, 1, 2, 3].map((j) => Array.from({ length: 7 }, (_, i) => R((i + j) % 3 ? 'w' : 'w dm', 502 + i * 29, 88 + j * 24, 22, 14)).join('')).join('') + R('t3', 450, 188, 300, 52) + R('sg', 444, 184, 312, 6) + R('w', 460, 196, 84, 38) + R('w', 656, 196, 84, 38) + [482, 516, 678, 712].map((x) => `<path class="t3" d="M${x} 234v-16l-6 -10h4a5 5 0 1 1 6 0h4l-6 10v16Z"/>`).join('') + R('ar', 560, 196, 80, 44) + R('t3', 598, 196, 4, 44) + pole(420) + pole(792),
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
     Hai giọng của máy, ưu tiên giọng Google Đài Loan: nam đọc nhân vật nam, nữ đọc nhân vật nữ (người dùng 2026-12-22, tạm ngưng giọng thu sẵn từng người).
     Máy không có giọng nam tiếng Trung thì hạ độ cao của giọng đang có. Câu người chơi đọc theo vai đang chơi. */
  const SS = window.speechSynthesis, SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const MALE = /ct[de]-|zhiwei|yunjhe|eddy|reed|rocko|grandpa/i, GG = /google/i, ME = { hai: 'hai', bao: 'bao', giao: 'de' }; // Android: ctc là nữ, ctd và cte là nam
  let voices = [], talking = false, turn = 0, meRole = '', saying = null; // saying: giữ câu đang đọc, không thì Chrome có thể dọn mất và không báo đọc xong
  if (SS) { const g = () => { voices = SS.getVoices(); }; g(); if (SS.addEventListener) SS.addEventListener('voiceschanged', g); }
  const quiet = () => { talking = false; if (C) C.duck(false); $$('.tw .talk').forEach((x) => x.classList.remove('talk')); };
  const soundOn = () => C.G.sound !== false, canSay = () => !!(SS && voices.length);
  let line = []; // các câu chờ đọc: chữ hiện theo nhịp nhắn tin, giọng đọc lần lượt theo sau, không ai chờ ai
  const hush = () => { turn++; line = []; if (SS) SS.cancel(); quiet(); };
  const isMan = (who) => { const p = P[who || ME[meRole]]; return (p || W.roles.find((r) => r.id === meRole) || {}).g === 'm'; };
  function voiceFor(man) {
    const n = (v) => v.lang.replace('_', '-').toLowerCase();
    const tw = ['zh-tw', 'zh-hant', 'cmn-hant', 'cmn-tw', 'zh'].map((c) => voices.filter((v) => n(v).startsWith(c))).find((l) => l.length) || [];
    const same = tw.filter((v) => MALE.test(v.name + v.voiceURI) === man), of = (l) => l.find((v) => GG.test(v.name)) || l[0];
    return [of(same) || of(tw), same.length > 0];
  }
  function speak(t, who, from) { hush(); say(t, who, from); }
  function say(t, who, from) { if (canSay()) { line.push([t, who, from]); if (!talking) next(); } }
  function next(redo) {   // redo: gọi lại câu máy vừa bỏ im
    const job = redo || line.shift(), [t, who, from] = job, me = ++turn, man = isMan(who), [v, real] = voiceFor(man), u = saying = new SpeechSynthesisUtterance(t.replace(/……/g, '，'));
    u.lang = 'zh-TW'; if (v) u.voice = v; u.pitch = man && !real ? .6 : 1; u.rate = .92;
    const end = () => { if (me !== turn) return; turn++; quiet(); if (line.length) next(); };
    u.onend = u.onerror = end;
    let begun = false; u.onstart = () => { begun = true; };
    talking = true;
    if (!redo) setTimeout(() => { if (me === turn && !begun) { turn++; SS.cancel(); next(job); } }, 2300); // máy im: gọi lại một lần
    setTimeout(() => { if (me === turn) { C.duck(true); if (from) from.classList.add('talk'); SS.speak(u); } }, 80); // Chrome Android nuốt câu nếu đọc ngay sau cancel
    setTimeout(() => { if (me === turn) { SS.cancel(); end(); } }, 2500 + t.length * 400); // có máy không báo đọc xong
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
  const factsOf = (w) => [...new Set(W.facts.filter((x) => x[1] === w && happened(x[0])).map((x) => x[2]))];
  // cấp do máy ước tính (người dùng 2026-12-22: "người chơi không cần lựa chọn cấp độ, chơi xong máy sẽ tính"): mặt trời đứng trên thang A1 → B2
  const LVS = ['A1', 'A2', 'B1', 'B2', 'C1'];
  const lvScale = (lv) => `<div class="tw-lv" style="--l:${LVS.indexOf(lv)}" aria-hidden="true"><i></i>${LVS.map((x) => `<span${x === lv ? ' class="on"' : ''}>${x}</span>`).join('')}</div>`;
  const startAt = (k) => { const n = ST[k].nodes[ST[k].start]; return [n.at ? n.at[1] : 1200, kindOf(n.pl || W.place[n.bg] || '', k)]; };

  let gen = 0, keyFn = null, rush = null; // gen: đổi màn thì các tin đang chờ bị bỏ; rush: bỏ qua thời gian chờ tới lượt chọn
  function screen(cls, m, kind, html) {
    gen++; keyFn = null; rush = null; inHome = cls === 'tw-home'; hush();
    C.app.innerHTML = `<div class="tw ${cls}">${skyHtml(m, kind)}${html}</div>`;
    const sc = $('.tw-scroll'); if (sc) sc.addEventListener('scroll', () => sc.parentElement.classList.toggle('low', sc.scrollTop > 48), { passive: true }); // chữ cuộn qua chỗ mặt trời: mặt trời mờ đi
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
  const bigSky = () => $$('.tw > .tw-sky').pop(), cardSky = (k) => () => $(`.tw-ch[data-k="${k}"] .tw-sky`);

  /* ---------- Phố: chọn vai, chọn chương ---------- */
  const label = (k) => { const o = roleOf(k); return esc(o.vi) + (o.chs.length > 1 ? `, chương ${o.chs.indexOf(k) + 1}` : ''); };
  function card(k, open, sub) {
    const n = (SV.ends[k] || []).length, [m, kd] = startAt(k);
    return `<button class="tw-ch" data-k="${k}"${open ? '' : ' disabled'}>${skyHtml(m, kd, 'mini')}<span class="tw-cht"><b>${esc(W.chs[k][0])}</b><small>${esc(sub)}${open && n ? `, đã xem ${n}/${endsOf(k)} kết` : ''}</small></span></button>`;
  }
  // truyện theo band (WORLD.roles[].band, truyện viết từ 2026-12-23): mỗi band một ngăn, mở sẵn ngăn vừa chơi hoặc ngăn gần cấp ước tính
  const bandOf = (lv) => (/^C/.test(lv) ? 'C' : /^B/.test(lv) ? 'B' : 'A');
  let bandAt = '';
// các chương đã mở và một chương kế; chương xa hơn chỉ đếm số, để trang không dài toàn thẻ khóa
  const chain = (o) => { const n = 1 + o.chs.findIndex((k) => !SV.last[k]) || o.chs.length + 1; return o.chs.slice(0, n + 1).map((k, i) => { const open = i < n, more = o.chs.length - n - 1; return card(k, open, open ? o.vi + (o.chs.length > 1 ? `, chương ${i + 1}` : '') : `Mở khi xong chương ${i}${more > 0 ? `, sau đó còn ${more} chương` : ''}`); }).join(''); };
  function home() {
    const r = SV.run, ok = r && ST[r.k] && ST[r.k].nodes[r.id], d = new Date(), all = relAll(), lv = TALK.level(SV);
    const last = W.roles.find((x) => x.id === SV.role) || (ok && roleOf(r.k)) || LONG[0], role = LONG.includes(last) ? last : LONG[0], met = Object.keys(P).filter((w) => w in all || factsOf(w).length).length, bands = ['A', 'B', 'C'].filter((b) => BAND.some((o) => o.band === b));
    screen('tw-home', d.getHours() * 60 + d.getMinutes(), 'street', `<div class="tw-scroll"><div class="tw-page">
      <header class="tw-top"><h1>Phố Nguyệt Hà<span class="zh no-tone">月河街</span></h1><p>Một con phố nhỏ ở Đài Bắc, một cuốn sổ bị bỏ lại, và một ông cụ chờ ai đó mỗi thứ Sáu.</p>
        ${lv ? `<p class="tw-sub">Tiếng Trung của bạn trong trò này: khoảng <b>${lv}</b></p>` : ''}${ok ? `<button class="btn primary" id="tw-cont">Chơi tiếp: ${esc(W.chs[r.k][0])}</button>` : ''}</header>
      <div class="tw-tabs" role="tablist" aria-label="Vai của bạn">${LONG.map((o) => `<button role="tab" data-r="${o.id}" aria-selected="${o === role}"><span class="zh no-tone">${esc(o.zh.split('·')[0].trim())}</span>${esc(o.vi)}</button>`).join('')}</div>
      <div id="tw-role"></div>
      ${bands.length ? `<section class="tw-one tw-band"><h2>Truyện theo trình độ</h2><p class="tw-ds">Truyện nào cũng vào chơi được ngay. Band A dễ nhất.</p>${bands.length > 1 ? `<div class="tw-tabs" role="tablist" aria-label="Trình độ">${bands.map((b) => `<button role="tab" data-b="${b}">Band ${b}</button>`).join('')}</div>` : ''}<div id="tw-bd"></div></section>` : ''}
      ${ONE.length ? `<section class="tw-one"><h2>Mỗi người một chuyện</h2><p class="tw-ds">Các vai chơi trọn trong một chương. Thích chuyện nào thì vào thẳng chuyện đó.</p><div class="tw-chs">${ONE.map((o) => card(o.chs[0], true, o.vi)).join('')}</div></section>` : ''}
      <div class="tw-more"><button class="tw-link" id="tw-book"><b>Sổ tay nhân vật</b><span>${met ? `Đã gặp ${met}/${Object.keys(P).length} người` : 'Bạn chưa gặp ai'}</span></button><a class="tw-link" href="#/taipei/luyen"><b>Luyện hội thoại tính giờ</b><span>12 chủ đề, có mạng và điểm xếp hạng</span></a></div>
    </div></div><button class="tw-x" id="tw-out" type="button" aria-label="Về sảnh"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18"/></svg></button>`);
    C.music('lobby');
    const show = (o, dir = 0) => {
      if (dir) { SV.role = o.id; C.keep(); }
      $$('.tw-tabs [data-r]').forEach((b) => { const on = b.dataset.r === o.id; b.setAttribute('aria-selected', on); if (on) b.parentElement.scrollTo({ left: b.offsetLeft - (b.parentElement.clientWidth - b.offsetWidth) / 2, behavior: dir ? 'smooth' : 'auto' }); });
      $('#tw-role').innerHTML = `<p class="tw-ds">${esc(o.ds)}</p><div class="tw-chs">${o.chs.map((k, i) => {
        const open = !i || SV.last[o.chs[i - 1]]; return card(k, open, open ? `Chương ${i + 1}` : `Mở khi xong chương ${i}`); }).join('')}</div>`;
      if (dir && !still()) $('#tw-role').animate([{ transform: `translateX(${dir * 32}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: OUT });
    };
    show(role);
    const showBand = (b, tap) => { bandAt = b; $$('.tw-tabs [data-b]').forEach((x) => x.setAttribute('aria-selected', x.dataset.b === b)); $('#tw-bd').innerHTML = `${bands.length > 1 ? '' : `<p class="tw-sub">Band ${b}</p>`}<div class="tw-chs">${BAND.filter((o) => o.band === b).map(chain).join('')}</div>`; if (tap && !still()) $('#tw-bd').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: OUT }); };
    if (bands.length) showBand([last.band, bandAt, bandOf(lv || 'A')].find((b) => bands.includes(b)) || bands[0]);
    if (!LONG.includes(last) && inHome) $$('.tw-ch:not(:disabled)').filter((x) => last.chs.includes(x.dataset.k)).pop().scrollIntoView({ block: 'center' }); // vừa chơi xong một chuyện thì về đúng chỗ của nó: chương mới nhất đã mở
    const idx = () => LONG.findIndex((x) => x.id === $('.tw-tabs [data-r][aria-selected="true"]').dataset.r);
    $('.tw-page').addEventListener('click', (e) => { const g = e.target.closest('[data-b]'); if (g && g.dataset.b !== bandAt) { C.sfx('tap'); showBand(g.dataset.b, true); } const b = e.target.closest('[data-r]'); if (!b) return; const j = LONG.findIndex((x) => x.id === b.dataset.r), i = idx(); if (i !== j) { C.sfx('tap'); show(LONG[j], j > i ? 1 : -1); } });
    $('.tw-home .tw-page').addEventListener('click', (e) => { const b = e.target.closest('.tw-ch'); if (b) { C.sfx('open'); enter(b.dataset.k, b, () => begin(b.dataset.k, cardSky(b.dataset.k))); } });
    if (ok) { ahead(r.k); $('#tw-cont').addEventListener('click', (e) => { C.sfx('open'); enter(r.k, e.currentTarget, () => play(r, cardSky(r.k))); }); }
    $('#tw-book').addEventListener('click', () => { C.sfx('tap'); book(home); });
    $('#tw-out').addEventListener('click', () => { location.hash = '#/'; });
    keyFn = (e) => { const i = idx(); if (e.key === 'Escape') location.hash = '#/'; else if (e.key === 'ArrowRight' && LONG[i + 1]) show(LONG[i + 1], 1); else if (e.key === 'ArrowLeft' && i) show(LONG[i - 1], -1); };
  }
  /* Nội dung chương chỉ tải khi cần (STORY[k].h là chưa tải). Mạng đứng giữa chừng thì sau 10 giây xin lại một lần. */
  const loads = {};
  const load = (k) => (!ST[k].h ? Promise.resolve() : loads[k] || (loads[k] = (async () => {
    const get = (q, ms) => new Promise((ok, no) => {
      const el = document.createElement('script'), t = setTimeout(() => no(new Error('chậm')), ms), off = (f) => () => { clearTimeout(t); f(); };
      el.src = `${C.base}world/c/${k}.js?h=${ST[k].h}${q}`; el.onload = off(ok); el.onerror = off(() => no(new Error(k))); document.head.append(el);
    });
    try { await get('', 10000); } catch (e) { if (ST[k].h) await get('&r=1', 20000); }
  })().finally(() => { delete loads[k]; })));
  const ahead = (k) => { if (k) load(k).catch(() => {}); }; // tải sẵn, hỏng cũng không sao
  // vào chương k: có sẵn thì vào ngay; chưa có thì ghi "Đang tải" lên chính nút vừa chạm
  async function enter(k, btn, go) {
    if (!ST[k].h) { go(); return; }
    const my = gen, el = $('small', btn) || btn, t = setTimeout(() => { el.dataset.was = el.dataset.was || el.textContent; el.textContent = 'Đang tải chương này…'; }, 180);
    let ok = true; try { await load(k); } catch (e) { ok = false; }
    clearTimeout(t); if (my !== gen) return; // đã sang màn khác trong lúc chờ
    if (ok) go(); else { el.dataset.was = el.dataset.was || el.textContent; el.textContent = 'Chưa tải được. Kiểm tra mạng rồi chạm lại.'; }
  }
  function begin(k, from) { // chơi lại chương nào thì quên điều đã xảy ra ở chương đó
    const N = ST[k].nodes; const forget = (x) => { if (happened(x)) SV.flags[x] = -sec(); };
    Object.keys(N).forEach((i) => { forget(i); (N[i].o || []).forEach((o) => { if (o.set) forget(o.set); }); });
    play({ k, id: ST[k].start, rel: {}, log: [], met: [] }, from);
  }

  /* ---------- Khung chat ---------- */
  function play(run, from) {
    const ND = ST[run.k].nodes, ids = Object.keys(ND).filter((i) => !ND[i].end), has = happened, first = ND[run.id], role = roleOf(run.k);
    meRole = role.id; run.met = run.met || Object.keys(run.rel);
    let place = '', shown = null, lastWho = null, my = 0, lastAt = -1e9, early = false, held = false, slide = null, log, list, ask;
    const nodePlace = (N) => N.pl || W.place[N.bg] || '';
    const draw = () => {
      screen('tw-play', run.min || (first.at ? first.at[1] : 1200), kindOf(nodePlace(first), run.k), `<header class="gm-hud tw-hd"><div class="tw-now"><b id="tw-time"></b><span id="tw-place"></span></div><button class="btn small" id="tw-vi" type="button" aria-label="Nghĩa tiếng Việt của câu trả lời">Việt</button><button class="btn small" id="tw-stop">Dừng</button><div class="tw-prog"><i></i></div></header>
        <aside class="tw-who" id="tw-who"></aside><div class="tw-log" id="tw-log" role="log" tabindex="-1"><div class="tw-list"><div class="tw-title"><small>${label(run.k)}</small><h2>${esc(W.chs[run.k][0])}</h2><p>Chạm màn hình để hiện câu tiếp ngay.</p></div></div></div><aside class="tw-ppl" id="tw-ppl"></aside><div class="tw-ask" id="tw-ask"></div>`);
      my = gen; log = $('#tw-log'); list = $('.tw-list'); ask = $('#tw-ask');
      $('#tw-stop').addEventListener('click', () => { C.sfx('close'); SV.role = role.id; morph(bigSky, home, cardSky(run.k)); });
      // nghĩa tiếng Việt dưới câu chọn (người dùng 2026-12-23), mặc định bật; máy chưa có SV.vi thì coi là bật
      const viBtn = $('#tw-vi'), setVi = () => { $('.tw').classList.toggle('novi', SV.vi === false); viBtn.setAttribute('aria-pressed', String(SV.vi !== false)); };
      setVi(); viBtn.addEventListener('click', () => { C.sfx('tap'); SV.vi = SV.vi === false; C.keep(); settle(() => { setVi(); fit(); }); more(); });
      ask.addEventListener('scroll', more, { passive: true });
      $('.tw').addEventListener('click', (e) => { if (e.target.closest('button')) return; if (rush) rush(); else if (!$('.btn', ask)) early = true; });
      ['touchstart', 'touchend', 'touchcancel'].forEach((t) => log.addEventListener(t, (e) => { held = e.touches.length > 0; }, { passive: true }));
      // điện thoại dọc: câu đáp nằm trong dòng chat, vuốt lên xuống cùng tin nhắn; máy tính và điện thoại xoay ngang có chỗ riêng cho câu đáp
      const wide = matchMedia('(min-width: 960px), (max-height: 500px) and (min-width: 560px)'), dock = () => { if (gen !== my) return wide.removeEventListener('change', dock); ask.classList.toggle('flow', !wide.matches); (wide.matches ? $('.tw') : log).append(ask); fit(); };
      dock(); wide.addEventListener('change', dock);
    };
    /* Mọi thay đổi trong khung chat đi qua settle: tin cũ trượt tới chỗ mới thay vì nhảy, khung đáy cao thấp thế nào cũng vậy. */
    // Người chơi đang vuốt hoặc đang đọc lại ở trên thì đứng yên cho họ đọc; ở cuối dòng chat (hoặc vừa tự chọn câu: force) thì mới cuộn theo tin mới.
    function settle(change, el = list.lastElementChild, force = false) {
      const y = el.getBoundingClientRect().top; if (slide) slide.cancel(); log.style.removeProperty('--sp');
      const stick = force || (!held && log.scrollHeight - log.clientHeight - log.scrollTop < 48); change(); if (stick) log.scrollTop = log.scrollHeight;
      const d = y - el.getBoundingClientRect().top;
      slide = Math.abs(d) > 1 && !still() ? list.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: MOVE, easing: EASE }) : null;
      if (slide && d > 0 && !ask.classList.contains('flow')) { // khung chat vừa thấp đi: cho nó tràn xuống dưới cho tới khi trượt xong, tin nhắn khỏi bị cắt mép dưới
        const a = slide; log.style.setProperty('--sp', d + 'px'); a.onfinish = () => { if (slide === a) log.style.removeProperty('--sp'); };
      }
      return slide ? d : 0;
    }
    const mark = () => { lastAt = performance.now(); }; // vừa có câu mới: câu sau tính giờ từ đây
    const add = (html, who = null) => { const d = settle(() => list.insertAdjacentHTML('beforeend', html)); lastWho = who; list.lastElementChild.classList.add('in'); return d; };
    const more = () => ask.classList.toggle('more', ask.scrollHeight - ask.clientHeight - ask.scrollTop > 8); // còn câu đáp bên dưới: mép dưới mờ dần
    // điện thoại xoay ngang: chọn cỡ chữ lớn nhất mà cả ba câu còn nằm gọn trong khung. all: các câu sẽ hiện, đo trước để chữ không đổi cỡ giữa chừng.
    function fit(all = '') {
      const box = $('.tw-opts', ask); if (!box || ask.classList.contains('flow')) { ask.removeAttribute('data-fit'); return; }
      const now = box.innerHTML; if (all) { box.innerHTML = all; ask.classList.add('on'); }
      for (let i = 0; i < 3; i++) { ask.dataset.fit = i; if (ask.scrollHeight <= ask.clientHeight) break; }
      if (all) box.innerHTML = now;
    }
    function tray(html) {
      const h = ask.offsetHeight;
      settle(() => { ask.innerHTML = html; ask.scrollTop = 0; ask.classList.add('on'); }); more(); early = false;
      const d = ask.offsetHeight - h; // khung cao lên hay thấp xuống đều trượt cùng nhịp với tin nhắn
      if (Math.abs(d) > 1 && !still()) ask.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: MOVE, easing: EASE });
    }
    // cất khung đáy: chat dùng hết màn hình (người dùng 2026-12-22: "tắt cái ô đen… nó làm hẹp đi khung chat"). Bản sao mờ đi tại chỗ, tin cũ trượt xuống chỗ vừa trống.
    function clear(change = () => {}) {
      if (!ask.classList.contains('on')) return settle(change, undefined, true);
      const r = ask.getBoundingClientRect(), top = ask.scrollTop, g = ask.cloneNode(true);
      return settle(() => {
        if (!still()) {
          [g, ...$$('[id]', g)].forEach((x) => x.removeAttribute('id')); g.classList.add('tw-ghost'); g.setAttribute('aria-hidden', 'true'); g.inert = true;
          Object.assign(g.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', clipPath: `inset(${Math.max(0, log.getBoundingClientRect().top - r.top)}px 0 0)` });
          $('.tw').append(g); g.scrollTop = top; const done = () => g.remove();
          g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 280, easing: 'ease-out', fill: 'forwards' }).finished.then(done, done);
        }
        ask.classList.remove('on', 'more'); ask.innerHTML = ''; change();
      }, undefined, true);
    }
    // wait: chờ ms. tap: chạm màn hình thì thôi chờ; trả về true nếu vừa bị chạm.
    const wait = (ms, tap) => new Promise((ok, no) => {
      const end = (hit) => { clearTimeout(t); if (rush === mine) rush = null; if (gen === my) ok(hit); else no(0); }, t = setTimeout(end, ms, false), mine = tap ? () => end(true) : null;
      rush = mine;
    });
    // rest: chờ tới khi câu trước đã hiện được ms. Chạm thì chỉ bỏ qua lần chờ này, và câu trước vẫn trượt xong đã. early: chạm đúng lúc đang trượt thì tính cho lần chờ kế tiếp.
    async function rest(ms) {
      const left = () => lastAt + ms - performance.now(), hit = left() > 0 && (early || await wait(left(), true)), mv = lastAt + MOVE - performance.now();
      early = false; if (mv > 0) await wait(mv);
      return hit;
    }
    const head = (who) => `<div class="tw-m npc${who ? '' : ' paper'}${lastWho === (who || 'book') ? ' same' : ''}">${av(who)}<div class="tw-c"><span class="tw-n">${who ? `<span class="zh no-tone">${esc(P[who].zh)}</span>` : 'Trong cuốn sổ'}</span>`;
    const stamp = () => `<time>${hm(run.min)}</time>`;
    // aside: tin ngoài truyện, người nhắn không tính là đã gặp trong chương
    async function says(who, l, aside) { // "đang gõ…" rồi chính bong bóng đó lớn ra thành tin
      const same = lastWho, msg = () => `${head(who)}<div class="tw-b">${lines(l, ' hidden')}<div class="tw-r">${sayBtn(l[0], who)}<button class="tw-mean" type="button" aria-expanded="false">Nghĩa</button>${stamp()}</div></div></div></div>`;
      if (who) {
        if (!aside && !run.met.includes(who)) run.met.push(who);
        const quick = await rest(BREATH); speaker(who); add(`${head(who)}<div class="tw-b typing" aria-label="đang nhắn"><i></i><i></i><i></i></div></div></div>`, lastWho);
        const t = list.lastElementChild; await (quick ? wait(MOVE) : rest(PACE));
        const b = $('.tw-b', t), w = b.offsetWidth, h = b.offsetHeight;
        lastWho = same; settle(() => { t.outerHTML = msg(); }, t.previousElementSibling); lastWho = who; grow(list.lastElementChild, w, h);
      } else { await rest(PACE); add(msg(), 'book'); }
      mark();
      if (soundOn()) say(l[0], who, list.lastElementChild);
    }
    function grow(el, w, h) {
      if (still()) return;
      const b = $('.tw-b', el); el.classList.add('pop');
      b.animate([{ clipPath: `inset(0 ${b.offsetWidth - w}px ${b.offsetHeight - h}px 0 round 2px 16px 16px 16px)` }, { clipPath: 'inset(-24px -24px -24px -24px round 2px 16px 16px 16px)' }], { duration: MOVE, easing: EASE });
    }
    async function relShow(who, d) {
      if (!who || !d) return; run.rel[who] = (run.rel[who] || 0) + d; SV.rels[run.k] = run.rel; people();
      if (d >= 0 && d < 2) return;
      await rest(MOVE + 160); // kịp trượt xong trước khi người kia gõ câu sau
      add(`<p class="tw-sys${d < 0 ? ' dn' : ''}"><span class="zh no-tone">${esc(P[who].zh)}</span> ${d < 0 ? 'hơi phật ý' : d > 2 ? 'rất cảm động' : 'thấy quý bạn hơn'}</p>`);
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
    function now() { $('#tw-time').innerHTML = time(run.min); $('#tw-place').innerHTML = `<span class="zh no-tone">${DAY[run.day]}</span>, ${esc(place)}`; setSky(run.min, kindOf(place, run.k)); }
    function button(label, fn) { tray(`<button class="btn primary" id="tw-nx">${label}</button>`); const go = () => { C.sfx('tap'); clear(); fn(); }; $('#tw-nx').addEventListener('click', go, { once: true }); keyFn = (e) => { if (e.key === 'Enter') { e.preventDefault(); keyFn = null; go(); } }; }

    async function node(id) {
      run.id = id; SV.run = run; SV.rt = sec(); keyFn = null; await again(id);
      const N = TALK.node(SV, run, id), l = N.alt && has(N.alt.need) ? N.alt.l : N.l, pl = nodePlace(N);
      SV.run = N.end ? null : run; SV.flags[id] = SV.rt = SV.at[run.k] = sec(); save(); keyFn = null;
      $('.tw-prog i').style.transform = `scaleX(${N.end ? 1 : ids.indexOf(id) / ids.length})`;
      const at = N.at || (run.day ? null : [5, 1200]);
      if (at && (at[0] !== run.day || at[1] > run.min)) [run.day, run.min] = at;
      let fresh = false; const t = run.day * 1440 + run.min; // đổi nơi hoặc cách tin trước từ 15 phút thì có vạch giờ mới
      if (pl !== place || t - shown >= 15) { await rest(PACE); place = run.pl = pl; add(`<div class="tw-at"><b>${time(run.min)}</b><span>${THU[run.day]}, ${esc(pl)}</span></div>`); fresh = true; }
      if ('wx' in N) run.wx = N.wx; $('.tw').classList.toggle('rain', run.wx === 'mua'); // trời mưa kéo dài tới khi truyện đổi thời tiết
      shown = t; now(); save();
      if (fresh) { await wait(MOVE + 200); if (!N.nar) mark(); }
      if (N.nar) { if (!fresh) await rest(PACE); add(`<p class="tw-nar">${esc(N.nar)}</p>`); mark(); }
      for (const m of N.pre || []) await says(m.who, m.l);
      await says(N.who, l);
      if (N.end) {
        const e = SV.ends[run.k] = SV.ends[run.k] || []; if (!e.includes(id)) e.push(id);
        SV.last[run.k] = id; save(); await rest(BREATH); button('Xem kết chương', () => finish(run, N)); return;
      }
      await choose(N, l, shuffle(N.o.filter((o) => !o.need || has(o.need))), id);
    }
    function fly(el, a, d) { // bản sao bay trên cùng, vì tin thật nằm trong khung cuộn nên bị cắt ở mép
      const b = $('.tw-b', el), r = b.getBoundingClientRect(), c = el.cloneNode(true);
      Object.assign(c.style, { left: r.left + 'px', top: r.top - d + 'px', width: r.width + 'px' }); c.classList.add('tw-fly'); c.setAttribute('aria-hidden', 'true');
      $('.tw').append(c); b.style.visibility = 'hidden';
      const done = () => { c.remove(); b.style.visibility = ''; };
      c.animate([{ opacity: 0, transform: `translate(${a.left + (a.width - r.width) / 2 - r.left}px, ${a.top - r.top + d}px)` }, { opacity: 1, offset: .3 }, { opacity: 1, transform: 'none' }], { duration: MOVE, easing: EASE }).finished.then(done, done);
    }
    // hiện lần lượt các câu đáp rồi giao câu được chọn cho pick(câu, chỗ của ô vừa bấm); hear: đọc lại câu hỏi bằng phím cách
    async function offer(goal, opts, hear, pick) {
      await rest(SLOW);
      let lock = false, box = null, n = 0;
      const go = (i) => {
        if (lock) return; lock = true; keyFn = null; hush(); C.sfx('tap');
        pick(opts[i], $(`.tw-o[data-i="${i}"]`, box).getBoundingClientRect()).catch((e) => { if (e) throw e; });
      };
      keyFn = (e) => { const i = C.opt(e, opts.length); if (i >= 0) { e.preventDefault(); if (i < n) go(i); } else if (e.key === ' ' && !e.target.closest('button')) { e.preventDefault(); hear(); } };
      const opt = (o, i) => `<button class="tw-o" type="button" data-i="${i}"><kbd>${esc(C.key(i))}</kbd><span>${lines(o.l)}${o.by ? `<em>${esc(o.by)}</em>` : ''}</span></button>`;
      // từng câu trượt vào từ bên phải, phía chat của mình, và đẩy các câu trước lên; chọn được ngay khi câu đã hiện, không phải chờ đủ
      for (const o of opts) {
        if (n) await rest(SLOW);
        if (lock) return;
        push(() => {
          if (!box) {
            ask.innerHTML = `<p class="tw-goal"><span>${goal}</span> <small></small></p><div class="tw-opts" style="--n:${opts.length}"></div>`; box = $('.tw-opts', ask); fit(opts.map(opt).join(''));
            box.addEventListener('click', (e) => { const b = e.target.closest('.tw-o'); if (b) go(+b.dataset.i); });
          }
          box.insertAdjacentHTML('beforeend', opt(o, n));
          $('.tw-goal small', ask).textContent = `${++n}/${opts.length}`;
          return box.lastElementChild;
        });
        mark();
      }
    }
    // thêm một câu đáp vào khung đáy: câu mới trượt ngang từ mép phải vào đúng chỗ, tin nhắn và các câu trước cùng trượt lên
    function push(change) {
      const old = $$('.tw-goal, .tw-o', ask), y = old.map((x) => x.getBoundingClientRect().top); let el;
      settle(() => { el = change(); ask.classList.add('on'); ask.scrollTop = ask.scrollHeight; }); more();
      if (still()) return;
      old.forEach((x, i) => { const d = y[i] - x.getBoundingClientRect().top; if (Math.abs(d) > 1) x.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: MOVE, easing: EASE }); });
      if (!old.length) $('.tw-goal', ask).animate([{ opacity: 0 }, { opacity: 1 }], { duration: MOVE, easing: 'ease-out' });
      el.animate([{ transform: `translateX(${innerWidth - el.getBoundingClientRect().left}px)` }, { transform: 'none' }], { duration: MOVE, delay: old.length ? 240 : 0, fill: 'backwards', easing: EASE }); // các câu trước nhường chỗ rồi câu mới mới vào
    }
    const hearing = (l, who) => () => speak(l[0], who, $$('.tw-m.npc').pop());
    // câu vừa chọn bay từ khung đáy lên thành tin nhắn
    async function send(o, a) {
      const html = `<div class="tw-m me${o.t === 'ok' ? '' : ' x'}"><div class="tw-c"><div class="tw-b">${lines(o.l)}${stamp()}</div></div></div>`, d = clear(() => list.insertAdjacentHTML('beforeend', html)), el = list.lastElementChild; lastWho = null; mark();
      if (!still()) fly(el, a, d);
      if (soundOn()) say(o.l[0], '', el);
      await wait(MOVE);
    }
    function choose(N, l, opts, id) { // id: lượt này, chỉ có ở lần chọn đầu để máy tính cấp
      return offer(esc(N.g), opts, hearing(l, N.who), async (o, a) => {
        const ok = o.t === 'ok'; run.min += 1; now();
        if (id && !(run.mk = run.mk || []).includes(id)) { run.mk.push(id); TALK.mark(SV, run, id, ok, opts); }
        if (o.set) SV.flags[o.set] = sec();
        if (!ok) {
          run.log.push({ me: o.l, why: o.why, better: N.o.find((x) => x.t === 'ok' && !x.need).l });
          const x = AGAIN_DATA.find((y) => y.on.includes(o.l[0])); AGAIN.miss(SV, run, o.l[0]); if (x) stampRv(x.id);
        } else if (o.nat) run.log.push({ me: o.l, nat: o.nat });
        await send(o, a);
        if (o.r) { if (N.who) await says(N.who, o.r); else { await rest(PACE); add(`<p class="tw-nar">${esc(o.r[2])}</p>`); mark(); } }
        await relShow(N.who, o.rel);
        if (o.why) { await rest(PACE); add(`<p class="tw-why">${esc(o.why)}</p>`); mark(); }
        save();
        if (!o.go) { await choose(N, l, opts.filter((x) => x !== o)); return; }
        if (!ok) { await rest(BREATH); button('Tiếp tục', () => node(o.go).catch(() => {})); return; } // có lời giải thích: chờ đọc xong
        await node(o.go);
      });
    }
    /* Ôn câu sai ngay trong truyện (AGAIN trong story.js): người quen nhắn riêng, hỏi chuyện khác nhưng cùng chỗ từng nhầm.
       Chọn đúng mới về truyện. Không đổi giờ trong truyện, thiện cảm hay cấp. */
    async function again(id) {
      const q = AGAIN.next(SV, run, id); save(); if (!q) return;
      if (!place && run.day) { place = run.pl || ''; now(); } // vừa mở lại ván đang dở ở đúng tin này
      await rest(PACE); add(`<p class="tw-sys">Điện thoại rung: <span class="zh no-tone">${esc(P[q.who].zh)}</span> nhắn riêng cho bạn</p>`); mark();
      await says(q.who, q.l, true);
      await new Promise((done) => {
        let first = true;
        const turn = (opts) => offer(`Trả lời <span class="zh no-tone">${esc(P[q.who].zh)}</span>.`, opts, hearing(q.l, q.who), async (o, a) => {
          const ok = o.t === 'ok';
          if (first) { first = false; AGAIN.done(SV, run, id, ok); stampRv(q.id); save(); }
          await send(o, a); await says(q.who, o.r, true);
          if (ok) { done(); return; }
          await rest(PACE); add(`<p class="tw-why">${hz(q.note)}</p>`); mark(); await turn(opts.filter((x) => x !== o));
        });
        turn(shuffle(q.o)).catch(() => {});
      });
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
    const bad = run.log.filter((x) => x.why), nat = run.log.filter((x) => x.nat && x.me[0] !== x.nat[0]), role = roleOf(run.k), lv = TALK.level(SV), by = run.by || [], more = role.chs[role.chs.indexOf(run.k) + 1], mates = ONE.includes(role) ? ONE : role.band ? BAND.filter((o) => o.band === role.band) : [], nx = more || (mates.find((o) => !SV.last[o.chs[0]]) || { chs: [] }).chs[0];
    const rv = AGAIN.summary(SV, run), pairs = (l, t) => l.map((x) => `<div class="tw-it"><p class="vi">${t}</p><p>${hz(x)}</p></div>`).join('');
    const row = (l, extra = '') => `<div class="tw-row"><div>${extra}${lines(l)}</div>${sayBtn(l[0])}</div>`;
    screen('tw-end', run.min, kindOf(N.pl || W.place[N.bg] || '', run.k), `<div class="tw-scroll"><div class="tw-page"><header class="tw-top"><h1>${esc(N.end[0])}</h1><p>${esc(N.end[1])}</p><p class="tw-sub">Bạn đã xem ${SV.ends[run.k].length}/${endsOf(run.k)} kết của chương này.</p></header>
      <div class="tw-acts">${nx ? `<button class="btn primary" id="tw-nxt">${more ? 'Chương sau' : 'Chuyện khác'}: ${esc(W.chs[nx][0])}</button>` : ''}<button class="btn${nx ? '' : ' primary'}" id="tw-again">Chơi lại, chọn khác đi</button><button class="btn" id="tw-hm">Về phố</button></div>
      ${lv ? `<section class="tw-card tw-lvc"><h2>Tiếng Trung của bạn: khoảng ${lv}</h2>${lvScale(lv)}<p>${by.map(([a, b], i) => (b ? `${['Câu dễ', 'Câu vừa', 'Câu khó'][i]} đúng ${a}/${b}` : '')).filter(Boolean).join('. ')}. Máy ước tính từ lần chọn đầu của ${SV.est.n} lượt trong trò này, không phải điểm thi TOCFL.</p></section>` : ''}
      <div class="tw-ppl">${Object.keys(run.rel).map((w) => `<div>${sunOf(run.rel[w])}<span><b class="zh no-tone">${esc(P[w].zh)}</b><small>${mood(run.rel[w])}</small></span></div>`).join('')}</div>
      <div class="tw-rev">${rv.got.length || rv.miss.length || rv.wait ? `<section class="tw-card"><h2>Chỗ từng nhầm</h2>${pairs(rv.got, 'Lần này đúng')}${pairs(rv.miss, 'Còn nhầm')}<p class="vi">${rv.wait ? `Còn ${rv.wait} cặp dễ nhầm. Người quen sẽ nhắn hỏi lại trong các chương sau.` : 'Không còn cặp nào chờ gặp lại.'}</p></section>` : ''}<section class="tw-card"><h2>Câu cần sửa</h2>${bad.length ? bad.map((x) => `<div class="tw-it"><p class="zh was">${esc(x.me[0])}</p><p class="vi">${esc(x.why)}</p>${row(x.better, '<small>Nên nói</small>')}</div>`).join('') : '<p class="vi">Không có câu nào lệch. Mọi người đều hiểu bạn ngay.</p>'}</section>
      ${nat.length ? `<section class="tw-card"><h2>Người Đài Loan hay nói</h2><p class="vi">Câu của bạn đã đúng. Đây là cách nói đời thường hơn.</p>${nat.map((x) => `<div class="tw-it"><p class="vi">Bạn nói: <span class="zh">${esc(x.me[0])}</span></p>${row(x.nat)}</div>`).join('')}</section>` : ''}
      <section class="tw-card wide"><h2>Từ trong chương</h2><div class="tw-voc">${ST[run.k].voc.map((v) => `<div class="tw-it">${row(v, C.lvTag(v[3]))}</div>`).join('')}</div></section>${(ST[run.k].gram || []).length ? `<section class="tw-card wide"><h2>Ngữ pháp trong chương</h2><div class="tw-voc tw-gr">${ST[run.k].gram.map(([m, x, l]) => `<div class="tw-it"><h3>${hz(m)}</h3><p class="vi">${hz(x)}</p>${row(l)}</div>`).join('')}</div></section>` : ''}</div></div></div>`);
    C.music('lobby'); C.sfx('win');
    if (nx) { ahead(nx); $('#tw-nxt').addEventListener('click', (e) => enter(nx, e.currentTarget, () => begin(nx, bigSky))); }
    $('#tw-again').addEventListener('click', () => begin(run.k, bigSky)); $('#tw-hm').addEventListener('click', () => { SV.role = role.id; home(); });
    keyFn = (e) => { if (e.key === 'Escape') home(); };
  }

  /* ---------- Sự kiện chung ---------- */
  function onClick(e) {
    const s = e.target.closest('[data-tsay]'), v = e.target.closest('.tw-mean');
    if (s) {
      if (canSay()) speak(s.dataset.tsay, s.dataset.w, s.closest('.tw-m') || s);
      else { $$('.tw-novoice').forEach((x) => x.remove()); (s.closest('.tw-m, .tw-row') || s).insertAdjacentHTML('afterend', '<p class="tw-sys tw-novoice" role="status">Máy này không có giọng đọc tiếng Trung. Mở web bằng Chrome để nghe.</p>'); }
    }
    if (v) { const x = $('.vi', v.closest('.tw-b')); x.hidden = !x.hidden; v.setAttribute('aria-expanded', !x.hidden); if (!x.hidden) v.closest('.tw-m').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    if (e.target.closest('#btn-sound') && !soundOn()) hush();
  }
  const onKey = (e) => { if (keyFn && !e.defaultPrevented && !e.ctrlKey && !e.metaKey && !e.altKey) keyFn(e); };
  function open(ctx) {
    C = ctx; SV = C.SV; save = C.save; W = window.WORLD; P = W.people; ST = window.STORY; BAND = W.roles.filter((o) => o.band); LONG = W.roles.filter((o) => !o.band && o.chs.length > 1); ONE = W.roles.filter((o) => !o.band && o.chs.length < 2);
    document.addEventListener('click', onClick); document.addEventListener('keydown', onKey);
    home();
  }
  function close() { gen++; keyFn = null; inHome = false; hush(); document.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); if (SV.run) save(); }
  function refresh() { // tiến độ từ máy khác vừa về: chỉ vẽ lại trang phố, không chen ngang lúc đang chơi
    if (!inHome) return;
    const y = $('.tw-scroll').scrollTop; home(); $('.tw-scroll').scrollTop = y;
  }
  return { open, close, refresh };
})();
