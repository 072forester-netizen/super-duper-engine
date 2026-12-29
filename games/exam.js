/* =====================================================================
   考 Kỳ thi TOCFL (2.36.0; người dùng 2026-12-23 chọn "Kỳ thi TOCFL": thi thử có tính giờ phần Nghe, Đọc cho Band A, B, C, cuối bài chỉ ra phần yếu)
   Bố cục đề, số câu, giờ và mốc điểm theo tocfl.edu.tw; câu hỏi tự soạn (tools/exam, tools/conv, tools/fill). Bản mô tả chung: DESIGN.md §9.
   Đề thích ứng (band 'X', 2.43.0): không chọn Band, máy chọn từng câu theo games/cat.js, thang 700; luật ở DESIGN.md §9 "Bài thi thích ứng".
   Trong phòng thi: không báo đúng sai, không pinyin, không nhạc, không tiếng thao tác. Nghe: đọc một lần, mỗi câu 10 giây, không quay lại.
   Đọc: 60 phút, làm câu nào trước cũng được. games.js gọi Exam(K) và đưa sang các hàm dùng chung.
   ===================================================================== */
window.Exam = (K) => {
  'use strict';
  const { $, $$, app, esc, G, saveG, DATA, shuffle, today, note, lvTag, sayBtn, ic, Cast, AB_CUT, AB_HARD, CV_RATE, CV_KIND } = K;
  const RUN = K.ns + '.exam', LAST = K.ns + '.examLast', LET = 'ABCDEF', READ_S = 3600, WAIT_S = 10;
  const NAME = { l: ['聽力', 'Nghe'], r: ['閱讀', 'Đọc'] };
  // số câu từng phần theo đề giấy TOCFL; lv: hai cấp của Band; cut: điểm đạt trên thang 80 của từng kỹ năng
  const BAND = {
    A: { lv: [1, 2], cut: { l: [41, 60], r: [42, 60] }, l: [['l1', 10], ['l2', 15], ['l3', 15], ['cd', 10]], r: [['r1', 15], ['r2', 15], ['r3', 10], ['r4', 5], ['r5', 5]] },
    B: { lv: [3, 4], cut: { l: [46, 61], r: [48, 64] }, l: [['cd', 30], ['cp', 20]], r: [['fp', 15], ['rp', 35]] },
    C: { lv: [5, 6], cut: { l: [50, 61], r: [52, 69] }, l: [['cd', 25], ['cp', 25]], r: [['fp', 18], ['rp', 32]] }
  };
  const CAT = window.Cat({ hard: AB_HARD, cut: AB_CUT }), ADAPT = 'X', nameOf = (b) => (b === ADAPT ? 'Thích ứng' : `Band ${b}`);
  const PART = {
    l1: ['看圖回答問題', 'Nhìn hình trả lời', 'Nhìn hình, nghe câu hỏi và ba câu trả lời A, B, C. Ba câu trả lời chỉ đọc, không hiện chữ.'],
    l2: ['問答理解', 'Nghe câu, chọn hình', 'Nghe một câu hỏi và câu đáp, rồi chọn hình đúng với nội dung vừa nghe.'],
    l3: ['對話理解', 'Nghe hội thoại, chọn hình', 'Nghe hội thoại và câu hỏi, rồi chọn hình trả lời đúng.'],
    cd: ['對話', 'Hội thoại', 'Nghe hội thoại và câu hỏi, rồi chọn câu trả lời đúng. Có hội thoại hỏi hai câu.'],
    cp: ['段落', 'Đoạn nói', 'Nghe thông báo, tin tức hoặc bài nói của một người, rồi trả lời. Có đoạn hỏi hai câu.'],
    r1: ['單句理解', 'Đọc câu, chọn hình', 'Đọc câu rồi chọn hình đúng nghĩa.'],
    r2: ['看圖釋義', 'Nhìn hình, chọn câu', 'Nhìn hình rồi chọn câu tả đúng.'],
    r3: ['選詞填空', 'Chọn từ điền câu', 'Năm câu kể một chuyện. Chọn từ đúng cho mỗi chỗ trống.'],
    r4: ['完成段落', 'Điền ý vào đoạn văn', 'Đoạn văn có năm chỗ trống và sáu ý cho sẵn, dư một ý.'],
    r5: ['閱讀理解', 'Đọc hiểu', 'Đọc bài rồi trả lời câu hỏi.'],
    fp: ['選詞填空', 'Điền từ vào đoạn văn', 'Chọn từ đúng cho từng chỗ trống trong đoạn văn.'],
    rp: ['閱讀理解', 'Đọc hiểu', 'Đọc bài rồi trả lời các câu hỏi.']
  };
  const DOC = { 文: '', 公告: 'Thông báo', 信: 'Thư', 廣告: 'Quảng cáo', 表: 'Bảng', 便條: 'Giấy nhắn', 說明: 'Bản hướng dẫn', 新聞: 'Tin tức', 新聞分析: 'Phân tích tin tức', 評論: 'Bình luận' };
  const SKILL = { ct: 'Tìm chi tiết', yc: 'Nắm ý chính', ld: 'Hiểu lý do', sl: 'Suy luận', td: 'Hiểu ý định, thái độ', nt: 'Hiểu nghĩa trong ngữ cảnh', tv: 'Từ vựng, ngữ pháp' };
  // loại câu của bài nghe hội thoại suy từ câu hỏi (kho đó không ghi loại)
  const TAG = [['ld', /為什麼|原因|是因為/], ['td', /態度|看法|怎麼看|覺得|認為|意見|建議|反應|心情|評價|想說|想表達/], ['nt', /意思|比喻/], ['sl', /可能|接下來|哪一個是對的|會怎麼/], ['yc', /主要|告訴|提醒|說什麼|什麼廣告/]];
  const tagOf = (t) => (TAG.find(([, r]) => r.test(t)) || ['ct'])[0];
  const S = G.exam = Object.assign({ band: 'B', sk: 'lr', h: [], seen: {} }, G.exam);
  if (!S.cat) { S.cat = 1; S.band = ADAPT; }   // đề thật năm 2027 là đề thích ứng nên mở sẵn kiểu này, một lần
  Object.keys(S.seen).forEach((k) => { if (today() - S.seen[k] > 90) delete S.seen[k]; });

  /* ---------- kho câu ---------- */
  let D = null, dP = null, U = null, stopNow = null;
  const exLoad = () => dP || (dP = fetch(K.dataUrl('data/exam.json')).then((r) => { if (!r.ok) throw new Error('exam'); return r.json(); })
    .then((d) => { D = d; U = new Map([].concat(d.la, d.ra, d.rb, d.rc).map((u) => [u.id, u])); }).catch((e) => { dP = null; throw e; }));
  const load = () => Promise.all([exLoad(), K.cvLoad(), K.flLoad()]);
  const passLv = (p) => Math.min(6, K.TOC.indexOf(p.lv));
  function pool(band, part) {
    const L = BAND[band].lv, own = (list, g, p) => list.filter((u) => u.p === p).map((u) => ({ g, id: u.id, lv: u.lv, n: u.q.length }));
    switch (part) {
      case 'cd': case 'cp': return DATA.conv.filter((u) => u.k === part[1] && L.includes(u.lv)).map((u) => ({ g: 'conv', id: u.id, lv: u.lv, n: u.q.length }));
      case 'fp': return DATA.drill.fpass.filter((p) => L.includes(passLv(p))).map((p) => ({ g: 'fill', id: p.id, lv: passLv(p), n: p.q.length }));
      case 'rp': return own(band === 'B' ? D.rb : D.rc, 'exr', 'p6');
      default: return own(part[0] === 'l' ? D.la : D.ra, part[0] === 'l' ? 'exl' : 'exr', 'p' + part[1]);
    }
  }
  /* Chọn bài sao cho đúng số câu, ưu tiên bài lâu chưa gặp, hai cấp của Band gần bằng nhau */
  function deal(list, n, L) {
    const cost = (u) => { const s = S.seen[u.id]; return u.n * ((s ? Math.max(0, 1 - (today() - s) / 90) + .2 : 0) + Math.random() * .3); };
    const fit = (us) => {   // fit[t]: cách rẻ nhất để được đúng t câu
      const best = [{ c: 0, us: [] }];
      for (const u of shuffle(us)) {
        const c = cost(u), was = best.slice(), put = (v, x) => { for (let t = n; t >= v.n; t--) { const b = was[t - v.n]; if (b && (!best[t] || b.c + x < best[t].c)) best[t] = { c: b.c + x, us: b.us.concat(v) }; } };
        put(u, c); if (u.g === 'conv' && u.n > 1) put(Object.assign({}, u, { n: 1 }), c / u.n + .6);   // thiếu một câu cho tròn đề thì bài hai câu chỉ hỏi câu đầu
        if (u.g === 'fill' && u.n > 5) put(Object.assign({}, u, { n: 5 }), c * 5 / u.n + .05);   // đoạn dài chỉ hỏi năm chỗ đầu, chỗ còn lại in sẵn từ đúng; không thì mỗi đề Band B chỉ rút trong vài đoạn đúng năm chỗ
      }
      return best;
    };
    const a = fit(list.filter((u) => u.lv === L[0])), b = fit(list.filter((u) => u.lv === L[1])); let top = null;
    for (let t = 0; t <= n; t++) if (a[t] && b[n - t]) { const c = a[t].c + b[n - t].c + Math.abs(t - n / 2) * .15; if (!top || c < top.c) top = { c, us: a[t].us.concat(b[n - t].us) }; }
    return shuffle(top.us).sort((x, y) => x.lv - y.lv);
  }
  const three = (p) => /^(l\d|r[123])$/.test(p), odds = (n) => (n === 3 ? .33 : n === 6 ? .17 : .22);
  /* ---------- đề thích ứng: mỗi lần thêm một bài hợp sức nhất ---------- */
  let XP = null;
  const xPool = (k) => (XP = XP || (() => {
    const own = (list, g) => list.map((u) => ({ g, id: u.id, lv: u.lv, n: u.q.length, p: partOf(u) }));
    return { l: own(D.la, 'exl').concat(DATA.conv.map((u) => ({ g: 'conv', id: u.id, lv: u.lv, n: u.q.length, p: u.k === 'p' ? 'cp' : 'cd' }))),
      r: own([].concat(D.ra, D.rb, D.rc), 'exr').concat(DATA.drill.fpass.map((p) => ({ g: 'fill', id: p.id, lv: passLv(p), n: Math.min(5, p.q.length), p: 'fp' }))) };
  })())[k];
  const xRows = (k, list) => list.map((it) => { const q = look(it); return [AB_HARD[k][q.lv], it.a === q.right ? 1 : 0, odds(q.opts.length)]; });
  function xAdd(k, L) {   // false = đủ câu rồi
    const rows = xRows(k, L); if (CAT.enough(rows)) return false;
    const done = units(L).map((u) => ({ g: u[0].x.g, id: u[0].x.u, p: u[0].x.p, n: u.length }));
    const u = CAT.next(k, xPool(k), done, rows, (id) => (S.seen[id] ? Math.max(0, 1 - (today() - S.seen[id]) / 90) * .8 + .2 : 0)); if (!u) return false;
    L.push(...cards(u, u.p)); return true;
  }
  function cards(u, p) {
    const six = p === 'r4' ? shuffle([0, 1, 2, 3, 4, 5]) : null, out = [];
    for (let k = 0; k < u.n; k++) out.push({ g: u.g, u: u.id, k, p, o: six || shuffle([0, 1, 2, 3].slice(0, three(p) ? 3 : 4)), a: -1 });
    return out;
  }
  function build(band, sk) {
    const it = {};
    if (band === ADAPT) { for (const s of sk) it[s] = []; return { v: 1, t: Date.now(), band, sk, at: 0, i: 0, left: READ_S, it, f: [] }; }
    for (const s of sk) {
      it[s] = [];
      for (const [p, n] of BAND[band][s]) for (const u of deal(pool(band, p), n, BAND[band].lv)) it[s].push(...cards(u, p));
    }
    return { v: 1, t: Date.now(), band, sk, at: 0, i: 0, left: READ_S, it, f: [] };
  }
  /* Một câu trong đề: { lv, stem, opts, right, why, tag, u }. Lựa chọn là [chữ, pinyin, nghĩa] hoặc mảng hàng hình. */
  function look(x) {
    if (x.g === 'conv') { const u = DATA.conv.find((v) => v.id === x.u), c = u.q[x.k]; return { u, lv: u.lv, stem: c.q, opts: c.o, right: 0, why: c.why, tag: tagOf(c.q ? c.q[0] : '') }; }
    if (x.g === 'fill') { const u = DATA.drill.fpass.find((p) => p.id === x.u), c = u.q[x.k], W = DATA.drill.fw || {}; return { u, lv: passLv(u), opts: [c.a].concat(c.d).map((w) => [w, (W[w] || [])[0] || '', (W[w] || [])[1] || '']), right: 0, why: c.e, tag: 'tv' }; }
    const u = U.get(x.u), c = u.q[x.k]; return { u, lv: u.lv, stem: c.q, opts: c.o || u.o, right: c.o ? 0 : x.k, why: c.why || u.why, tag: c.k || (x.p === 'r3' ? 'tv' : '') };
  }
  const keyOf = (x) => (x.g === 'fill' ? 'p:' : '') + x.u + ':' + x.k;
  const units = (list) => { const out = []; list.forEach((x, i) => { const l = out[out.length - 1]; if (l && l[0].x.u === x.u && l[0].x.g === x.g) l.push({ x, i }); else out.push([{ x, i }]); }); return out; };

  /* ---------- hình ---------- */
  const svgT = (vb, cls, body) => `<svg class="${cls}" viewBox="${vb}" aria-hidden="true">${body}</svg>`;
  function glyph(k) {
    if (k.startsWith('time=')) {
      const [h, m] = k.slice(5).split(':').map(Number), hand = (a, l, c) => { const r = a * Math.PI / 180; return `<path class="${c}" d="M20 20L${(20 + Math.sin(r) * l).toFixed(1)} ${(20 - Math.cos(r) * l).toFixed(1)}"/>`; };
      return svgT('0 0 40 40', 'xi clock', `<circle cx="20" cy="20" r="18"/>${Array.from({ length: 12 }, (_, i) => { const r = i * Math.PI / 6, a = i % 3 ? 15.5 : 14; return `<path class="k" d="M${(20 + Math.sin(r) * a).toFixed(1)} ${(20 - Math.cos(r) * a).toFixed(1)}L${(20 + Math.sin(r) * 17).toFixed(1)} ${(20 - Math.cos(r) * 17).toFixed(1)}"/>`; }).join('')}${hand(h % 12 * 30 + m / 2, 8.5, 'h')}${hand(m * 6, 13, 'm')}`);
    }
    if (k.startsWith('price=')) return `<span class="xi price">${k.slice(6)}<small class="zh">元</small></span>`;
    if (k.startsWith('date=')) { const [m, d] = k.slice(5).split('/'); return `<span class="xi date"><small class="zh">${m}月</small><b>${d}</b></span>`; }
    const no = k[0] === '!', body = D.ic[no ? k.slice(1) : k] || '';
    return svgT('0 0 32 32', 'xi', no ? `<g transform="translate(5.5 5.5) scale(.66)">${body}</g><path class="ban" d="M16 2a14 14 0 1 1 0 28a14 14 0 0 1 0-28zM6.2 6.2l19.6 19.6"/>` : body);
  }
  const pic = (rows) => `<span class="xpic" style="--n:${Math.max(...rows.map((r) => r.length))};--m:${rows.length}">${rows.map((r) => `<span>${r.map(glyph).join('')}</span>`).join('')}</span>`;
  const isPic = (o) => Array.isArray(o[0]);

  /* ---------- màn bắt đầu ---------- */
  const readRun = () => { try { const r = JSON.parse(localStorage.getItem(RUN)); return r && r.v === 1 ? r : null; } catch (e) { return null; } };
  const readLast = () => { try { const r = JSON.parse(localStorage.getItem(LAST)); return r && r.v === 1 ? r : null; } catch (e) { return null; } };
  const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.max(0, Math.floor(s % 60))).padStart(2, '0')}`;
  const skName = (sk) => (sk.length > 1 ? 'Nghe và Đọc' : NAME[sk[0]][1]);
  const lvOf = (band, k, s) => { const c = BAND[band].cut[k]; return s >= c[1] ? BAND[band].lv[1] : s >= c[0] ? BAND[band].lv[0] : 0; };
  let fresh = false;   // có bài dở nhưng người chơi muốn thi bài mới
  function view(arg) {
    if (arg === 'last') { const L = readLast(); if (!L) { location.hash = '#/exam'; return; } app.innerHTML = '<p class="note">Đang mở bài…</p>'; load().then(() => { if (/^#\/exam\/last/.test(location.hash)) result(L); }, fail); return; }
    load().catch(() => {});
    const R = readRun(), voice = !!window.speechSynthesis, h = S.h[0];
    if (!R) fresh = false;
    const cont = R && !fresh, part = cont ? R.sk[R.at] : '';
    if (!voice && !cont) S.sk = 'r';
    K.startScreen({
      zh: '考', c: 1, title: 'Kỳ thi TOCFL',
      desc: cont ? `Bạn đang thi dở đề ${nameOf(R.band)}, phần ${NAME[part][1]}, ${part === 'l' || R.band === ADAPT && R.left === READ_S ? `tới câu ${R.i + 1}` : `còn ${mmss(R.left)}`}.` : S.band === ADAPT ? 'Đề thích ứng như kỳ thi TOCFL thật năm 2027: đúng thì câu sau khó hơn, sai thì dễ lại. Thi xong có điểm trên thang 700 và cấp cho từng phần.' : 'Thi thử theo đề giấy của một Band. Nộp bài xong có điểm từng phần, cấp đạt được và phần cần luyện thêm.',
      opts: (R ? [{ id: 'run', label: 'Bài thi', items: [['old', 'Làm tiếp bài dở'], ['new', 'Thi bài mới']], cur: cont ? 'old' : 'new', set: (v) => { fresh = v === 'new'; setTimeout(view); } }] : [])
        .concat(cont ? [] : [
          { id: 'band', label: 'Kiểu đề', items: [[ADAPT, 'Thích ứng, như thi thật'], ['A', 'Band A'], ['B', 'Band B'], ['C', 'Band C']], cur: S.band, set: (v) => { const was = S.band; S.band = v; if ((v === ADAPT) !== (was === ADAPT)) setTimeout(view); } },
          { id: 'sk', label: 'Phần thi', items: (voice ? [['lr', 'Nghe và Đọc'], ['l', 'Chỉ Nghe']] : []).concat([['r', 'Chỉ Đọc']]), cur: S.sk, set: (v) => { S.sk = v; } }]),
      time: cont ? () => (part === 'l' ? 'Bài nghe đang dở sẽ đọc lại từ đầu bài đó' : 'Đồng hồ chạy tiếp từ chỗ đã dừng') : () => {
        if (S.band === ADAPT) return (S.sk.includes('l') ? `Nghe <b>khoảng ${CAT.ABOUT} câu</b>, chừng 20 phút` : '') + (S.sk === 'lr' ? ' · ' : '') + (S.sk.includes('r') ? `Đọc <b>khoảng ${CAT.ABOUT} câu, tối đa 60 phút</b>` : '');
        const m = { A: 20, B: 22, C: 25 }[S.band];
        return (S.sk.includes('l') ? `Nghe <b>50 câu</b>, khoảng ${m} phút` : '') + (S.sk === 'lr' ? ' · ' : '') + (S.sk.includes('r') ? 'Đọc <b>50 câu, 60 phút</b>' : '');
      },
      best: h ? `Lần gần nhất: ${nameOf(h.b)}${['l', 'r'].filter((k) => h[k]).map((k) => `, ${NAME[k][1]} <b>${h[k][0]}</b>/${h.b === ADAPT ? 700 : 80}`).join('')}${readLast() ? '. <a href="#/exam/last">Xem lại bài đó</a>' : ''}` : '',
      note: (cont ? R.band : S.band) === ADAPT ? `${voice ? 'Phần Nghe: mỗi bài chỉ đọc một lần, đọc xong có 10 giây cho mỗi câu. ' : 'Máy này chưa có giọng đọc tiếng Trung nên chỉ thi được phần Đọc. '}Mỗi phần từ ${CAT.MIN} tới ${CAT.MAX} câu, máy đủ chắc thì tự dừng. Đã sang câu sau thì không quay lại sửa, vì câu sau được chọn theo câu trước. Phần Đọc làm dưới ${CAT.MIN} câu thì điểm bị tính theo tỉ lệ, nên đừng dừng quá lâu ở một câu. Thấy câu khó dần là đang làm tốt. Trong phòng thi không có pinyin và không báo đúng sai. Bấm Nghỉ hoặc đóng trang thì bài được lưu. Câu sai tự vào sổ Ôn câu sai.` : `${voice ? 'Phần Nghe: mỗi bài chỉ đọc một lần, đọc xong có 10 giây cho mỗi câu, không quay lại câu trước. Đề giấy chừa nhiều khoảng lặng hơn nên kéo dài khoảng 60 phút. ' : 'Máy này chưa có giọng đọc tiếng Trung nên chỉ thi được phần Đọc. '}Phần Đọc: 60 phút cho 50 câu, làm câu nào trước cũng được, đánh dấu để quay lại. Trong phòng thi không có pinyin và không báo đúng sai. Bấm Nghỉ hoặc đóng trang thì bài được lưu, lần sau làm tiếp. Không biết thì cứ chọn đại, đề thật không trừ điểm câu sai. Câu sai tự vào sổ Ôn câu sai.`,
      go: () => load().then(() => {
        if (!/^#\/exam/.test(location.hash)) return;
        fresh = false; K.quiet(); start(cont ? R : build(S.band, S.sk));
      }, fail)
    });
  }
  const fail = () => { app.innerHTML = '<div class="card"><p><b>⚠ LỖI:</b> Chưa Tải Được Đề Thi.</p><p class="note">ℹ: Kiểm tra mạng rồi mở lại trang này.</p><p><a href="#/">Về trang trò chơi</a></p></div>'; };

  /* ---------- phòng thi ---------- */
  function start(R) {
    let off = [], over = false, spoke = false;
    const keep = () => { if (!over) try { localStorage.setItem(RUN, JSON.stringify(R)); } catch (e) { /* đầy bộ nhớ: vẫn thi tiếp được */ } };
    const clear = () => { off.forEach((f) => f()); off = []; Cast.stop(); };
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
      const box = $('.xm-pop') ? null : $('.xm-q.now .xm-os') || $('.xm-q .xm-os');
      if (K.hitKey(e, 'g.stop')) { const b = $('.xm-pop [data-x]') || $('#xm-stop'); if (b) { e.preventDefault(); b.click(); } return; }
      if (box && !e.repeat) { const i = K.optIdx(e, box.children.length); if (i >= 0) { e.preventDefault(); box.children[i].click(); return; } }
      if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !$('.xm-pop')) { const b = $(e.key === 'ArrowLeft' ? '#xm-prev' : '#xm-next'); if (b && !b.disabled) { e.preventDefault(); b.click(); } }
    };
    const leave = () => { clear(); keep(); document.removeEventListener('keydown', onKey); removeEventListener('pagehide', keep); };
    document.addEventListener('keydown', onKey); addEventListener('pagehide', keep); K.onLeave(leave);
    keep();
    const X = R.band === ADAPT, lv = X ? 'Thích ứng' : `Band ${R.band}`, cur = () => R.sk[R.at], list = () => R.it[cur()];
    const frame = (left, mid, body, acts, cls = '') => {
      app.innerHTML = `<div class="gm-full xm ${cls}"><header class="xm-top"><p><small>${lv} · ${NAME[cur()][1]}</small><b id="xm-no">${left}</b></p>${mid}<button class="btn small" id="xm-stop" type="button">Nghỉ</button></header>
        <div class="xm-prog" aria-hidden="true"><i id="xm-pg"></i></div><div class="xm-body" id="xm-body" tabindex="-1">${body}</div><div class="or-acts xm-acts">${acts}</div></div>`;
      K.fitFull();
    };
    const prog = (n) => { const el = $('#xm-pg'); if (el) el.style.transform = `scaleX(${n})`; };
    function pop(html, cls = '') {
      const old = $('.xm-pop'); if (old) old.remove();
      const box = $('.xm') || app; box.insertAdjacentHTML('beforeend', `<div class="xm-pop"><section class="xm-sheet ${cls}" role="dialog" aria-modal="true" tabindex="-1">${html}</section></div>`);
      const el = $('.xm-pop'), first = $('.xm-sheet', el); first.focus({ preventScroll: true });
      const shut = () => el.remove(); el.addEventListener('click', (e) => { if (e.target === el) { const b = $('[data-x]', el); if (b) b.click(); } });
      return { el, shut };
    }
    // Nghỉ: đề đứng lại, bài đã lưu
    function pause(again, finish) {
      clear(); keep();
      const { el, shut } = pop(`<h2>Đang nghỉ</h2><p>Bài đã lưu trên máy này. Rời trang rồi quay lại vẫn làm tiếp được.</p>
        <button class="btn primary" data-x type="button">Làm tiếp</button><button class="btn" data-end type="button">${R.at + 1 < R.sk.length ? 'Kết thúc phần Nghe' : 'Nộp bài'}</button><button class="btn" data-out type="button">Rời phòng thi</button>${X && R.i < CAT.MIN ? `<p class="note">Kết thúc trước ${CAT.MIN} câu thì điểm bị tính theo tỉ lệ số câu đã làm.</p>` : ''}`);
      $('[data-x]', el).addEventListener('click', () => { shut(); again(); });
      $('[data-out]', el).addEventListener('click', () => { location.hash = '#/'; });
      $('[data-end]', el).addEventListener('click', () => { shut(); finish(); });
    }
    const opt = (o, j, on, spoken) => `<button class="xm-o${isPic(o) ? ' p' : ''}" type="button" data-j="${j}" aria-pressed="${on}"${isPic(o) ? ` aria-label="Hình ${LET[j]}"` : ''}><i>${LET[j]}</i>${spoken ? '' : isPic(o) ? pic(o) : `<span class="zh no-tone">${esc(o[0])}</span>`}</button>`;
    const optBox = (x, q, cls = '') => `<div class="xm-os ${isPic(q.opts[0]) ? 'pics' : cls}">${x.o.map((k, j) => opt(q.opts[k], j, x.a === k, x.p === 'l1')).join('')}</div>`;
    const pickIn = (box, x, j, then) => { const k = x.o[j]; x.a = x.a === k ? -1 : k; $$('.xm-o', box).forEach((b, i) => b.setAttribute('aria-pressed', String(x.o[i] === x.a))); keep(); if (then) then(); };
    function nextPart() {
      clear();
      if (X) R.it[cur()] = list().filter((x, i) => i < R.i || x.a >= 0);   // dừng giữa chừng: câu đang mở mà chưa chọn thì không tính
      if (R.at + 1 < R.sk.length) {
        R.at++; R.i = 0; keep();
        frame('Nghỉ giữa giờ', '', `<div class="xm-mid"><h1>Xong phần Nghe</h1><p>Nghỉ một chút rồi vào phần Đọc: ${X ? `khoảng ${CAT.ABOUT} câu, tối đa 60 phút` : '50 câu, 60 phút'}. Đồng hồ chỉ chạy khi bạn bấm bắt đầu.</p></div>`, '<button class="btn primary" id="xm-go" type="button">Bắt đầu phần Đọc</button>');
        $('#xm-go').addEventListener('click', () => read()); $('#xm-stop').hidden = true;
      } else { over = true; document.removeEventListener('keydown', onKey); removeEventListener('pagehide', keep); K.onLeave(null);
        if (X) R.sk = [...R.sk].filter((k) => R.it[k].length).join('');   // phần chưa làm câu nào thì không chấm
        if (!R.sk) { localStorage.removeItem(RUN); location.hash = '#/'; return; }
        submit(R); }
    }

    /* ----- phần Nghe ----- */
    function listen() {
      const L = list(), seenPart = new Set(); if (X && !L.length) xAdd('l', L);
      let us = units(L); const from = Math.max(0, us.findIndex((u) => u[0].i >= R.i)), of = X ? CAT.ABOUT : L.length;
      const play = (n) => {
        clear(); if (n >= us.length && X && xAdd('l', L)) us = units(L);
        if (n >= us.length) { R.i = L.length; nextPart(); return; }
        const u = us[n], p = X ? ADAPT : u[0].x.p; R.i = u[0].i; keep();
        if (!seenPart.has(p)) { seenPart.add(p); intro(n, p); return; }
        unit(n);
      };
      function intro(n, p) {
        const P = X ? [] : BAND[R.band].l, k = P.findIndex((x) => x[0] === p), first = L.findIndex((x) => x.p === p) + 1;
        const T = X ? [NAME.l[0], 'Phần Nghe', 'Có câu nhìn hình, có hội thoại, có đoạn nói. Dạng câu đổi liên tục, đáp án hiện sẵn để bạn đọc trước.', `Khoảng ${CAT.ABOUT} câu.`] : PART[p].concat(`Câu ${first} tới ${first + P[k][1] - 1}.`);
        frame(X ? 'Chuẩn bị' : `Phần ${k + 1}/${P.length}`, '', `<div class="xm-mid"><p class="zh no-tone xm-zh">${T[0]}</p><h1>${T[1]}</h1><p>${T[2]}</p><p class="note">${T[3]} Đọc xong có ${WAIT_S} giây cho mỗi câu.</p>${spoke ? '' : `<button class="btn" id="xm-try" type="button">${ic('vol')} Nghe thử giọng đọc</button><p class="note" id="xm-tryt" aria-live="polite"></p>`}</div>`,
          '<button class="btn primary" id="xm-go" type="button">Bắt đầu phần này</button>');
        prog(Math.min(1, R.i / of));
        const t = $('#xm-try'); if (t) t.addEventListener('click', () => { $('#xm-tryt').textContent = 'Đang đọc…'; Cast.run([{ t: '你好，這是聽力測驗。', man: false }, { t: '請準備好，考試快要開始了。', man: true }], { end: () => { const el = $('#xm-tryt'); if (el) el.textContent = 'Nghe rõ thì bắt đầu, chưa rõ thì tăng âm lượng.'; }, dead: mute(n) }); });
        $('#xm-go').addEventListener('click', () => { clear(); unit(n); });
        $('#xm-stop').addEventListener('click', () => pause(() => intro(n, p), nextPart));
      }
      const mute = (n) => () => {
        clear();
        const more = R.at + 1 < R.sk.length, { el, shut } = pop(`<h2>Máy chưa đọc được tiếng Trung</h2><p>Hãy bật âm lượng và mở trang này bằng Chrome. Nếu vẫn im, vào Cài đặt của máy, tìm "Chuyển văn bản thành giọng nói", chọn Google và tải giọng tiếng Trung (Đài Loan).</p>
          <button class="btn primary" data-x type="button">Đọc lại</button>${more ? '<button class="btn" data-skip type="button">Bỏ phần Nghe, sang phần Đọc</button>' : ''}<button class="btn" data-out type="button">Rời phòng thi</button>`);
        $('[data-x]', el).addEventListener('click', () => { shut(); unit(n); });
        $('[data-out]', el).addEventListener('click', () => { location.hash = '#/'; });
        const s = $('[data-skip]', el); if (s) s.addEventListener('click', () => { R.sk = 'r'; R.at = 0; R.i = 0; Reflect.deleteProperty(R.it, 'l'); keep(); read(); });
      };
      function unit(n) {
        clear(); const u = us[n], Q0 = look(u[0].x), many = u.length > 1; let k = 0, live = true; spoke = true;
        off.push(() => { live = false; });
        const man = (l) => ({ t: l[1], man: l[0] === 'm', rate: CV_RATE[Q0.lv] }), num = (i) => ({ t: `第${i + 1}題。`, man: false });
        const ask = (x, q) => (q.stem ? [{ t: q.stem[0], man: false, rate: .95 }] : []).concat(x.p === 'l1' ? x.o.flatMap((o, j) => [{ t: LET[j], man: true }, { t: q.opts[o][0], man: true, rate: .9 }]) : []);
        const show = () => {
          const { x, i } = u[k], q = look(x), kind = x.p === 'cp' ? CV_KIND[Q0.u.t] || 'Đoạn nói' : PART[x.p][1];
          frame(`Câu ${i + 1}<small>${X ? ` · khoảng ${of}` : `/${of}`}</small>`, '', `<div class="xm-l"><div class="xm-say"><p class="xm-kind">${esc(kind)}${many ? `, ${u.length} câu hỏi` : ''}</p><p class="xm-st" id="xm-st" aria-live="polite"></p>${K.timeBar('xm-ck')}</div>
            ${Q0.u.pic ? `<div class="xm-pic">${pic(Q0.u.pic)}</div>` : ''}<section class="xm-q now">${optBox(x, q, x.p === 'l1' ? 'three let' : '')}</section></div>`, '<button class="btn primary" id="xm-next" type="button" disabled>Câu tiếp</button>', 'xm-hear');
          prog(Math.min(1, i / of));
          $('.xm-os').addEventListener('click', (e) => { const b = e.target.closest('.xm-o'); if (b) pickIn($('.xm-os'), x, +b.dataset.j); });
          $('#xm-stop').addEventListener('click', () => pause(() => unit(n), nextPart));
          $('#xm-next').addEventListener('click', on);
          return { x, q };
        };
        const say = (t, talk) => { const el = $('#xm-st'); if (el) { el.textContent = t; el.classList.toggle('on', !!talk); } };
        let ck = null;
        const wait = () => { if (!live) return; say('Chọn đáp án'); const b = $('#xm-next'); if (b) b.disabled = false; ck = K.clock('xm-ck', WAIT_S, on); off.push(() => ck.stop()); };
        const on = () => {
          if (!live) return; if (ck) ck.stop(); Cast.stop();
          if (++k >= u.length) { live = false; play(n + 1); return; }
          const { x, q } = show(); say('Đang đọc câu hỏi', 1); Cast.run([num(u[k].i)].concat(ask(x, q)), { end: wait, dead: mute(n) });
        };
        const { x, q } = show(); say('Nghe kỹ, chỉ đọc một lần', 1);
        const a = u[0].i + 1, lead = many ? { t: `第${a}題到第${a + u.length - 1}題。`, man: false } : num(u[0].i);
        const tm = setTimeout(() => { if (live) Cast.run([lead].concat((Q0.u.s || []).map(man), many ? [num(u[0].i)] : [], ask(x, q)), { end: wait, dead: mute(n) }); }, 400);
        off.push(() => clearTimeout(tm));
      }
      play(from);
    }

    /* ----- phần Đọc ----- */
    function read() {
      clear();
      const L = list(); if (X && !L.length) xAdd('r', L);
      let us = units(L), n = X ? us.length - 1 : Math.max(0, us.findIndex((u) => u.some((y) => y.i === R.i))), end = 0, tick = 0, told = R.left < 300;
      const left = () => Math.max(0, (end - K.gnow()) / 1000);
      const draw = () => { const el = $('#xm-time'); if (el) { el.textContent = mmss(R.left); el.classList.toggle('low', R.left < 300); } };
      const run = () => {
        end = K.gnow() + R.left * 1000; let c = 0;
        tick = setInterval(() => {
          R.left = left(); draw(); if (++c % 20 === 0) keep();
          if (!told && R.left < 300) { told = true; const s = $('#xm-say'); if (s) s.textContent = 'Còn 5 phút'; }
          if (R.left <= 0) { clear(); const o = $('.xm-pop'); if (o) o.remove(); pop('<h2>Hết giờ</h2><p>Bài làm đang được nộp.</p>'); const t = setTimeout(nextPart, 1600); off.push(() => clearTimeout(t)); }
        }, 500);
        off.push(() => { if (tick) { clearInterval(tick); tick = 0; R.left = left(); } });
      };
      const done = () => L.filter((x) => x.a >= 0).length;
      const flagOn = (i) => R.f.includes(i);
      const doc = (u) => {
        const x = u[0].x, q = look(x), d = q.u;
        const gap = (y) => { const c = look(y.x); return `<button class="xm-gap${y.x.a >= 0 ? ' on' : ''}" type="button" data-to="${y.i}"><small>${y.i + 1}</small>${y.x.a >= 0 ? esc(x.p === 'r4' ? LET[y.x.o.indexOf(y.x.a)] : c.opts[y.x.a][0]) : ''}</button>`; };
        if (x.g === 'fill') return `<p class="xm-p zh no-tone">${d.zh.split('＿').map((s, k) => esc(s) + (u[k] ? gap(u[k]) : d.q[k] ? esc(d.q[k].a) : '')).join('')}</p>`;
        if (x.p === 'r4') return `<p class="xm-p zh no-tone">${d.zh[0].split(/（\d）/).map((s, k) => esc(s) + (u[k] ? gap(u[k]) : '')).join('')}</p><ol class="xm-six">${x.o.map((k, j) => `<li><i>${LET[j]}</i><span class="zh no-tone">${esc(d.o[k][0])}</span></li>`).join('')}</ol>`;
        return x.p === 'r3' && d.pic ? `<div class="xm-pic">${pic(d.pic)}</div>` : paper(d);
      };
      function draws() {
        const u = us[n], p = u[0].x.p, text = doc(u), P = X ? [] : BAND[R.band].r, first = L.findIndex((x) => x.p === p) === u[0].i; R.i = u[0].i; keep();
        const head = $('#xm-no'); head.innerHTML = `Câu ${u[0].i + 1}${u.length > 1 ? `–${u[u.length - 1].i + 1}` : ''}<small>${X ? ` · khoảng ${CAT.ABOUT}` : `/${L.length}`}</small>`;
        $('#xm-body').className = `xm-body${text ? ' two' : ''}`;
        $('#xm-body').innerHTML = `<p class="xm-part"><b>${X ? '' : `Phần ${P.findIndex((x) => x[0] === p) + 1}: `}${PART[p][1]}</b>${first ? ` ${PART[p][2]}` : ''}</p>${text ? `<article class="xm-doc">${text}</article>` : ''}<div class="xm-qs">${u.map(({ x, i }) => {
          const q = look(x), stem = q.stem ? (x.p === 'r3' ? esc(q.stem[0]).replace('＿', `<span class="xm-gap s${x.a >= 0 ? ' on' : ''}">${x.a >= 0 ? esc(q.opts[x.a][0]) : ''}</span>`) : esc(q.stem[0])) : '';
          return `<section class="xm-q" id="xq${i}" data-i="${i}"><header><b>${i + 1}</b>${stem ? `<p class="zh no-tone">${stem}</p>` : '<p></p>'}${X ? '<i></i>' : `<button class="xm-flag" type="button" aria-pressed="${flagOn(i)}" aria-label="Đánh dấu câu ${i + 1} để quay lại"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V4h11l-2.5 4L17 12H6"/></svg></button>`}</header>
            ${q.u.pic && x.p !== 'r3' ? `<div class="xm-pic">${pic(q.u.pic)}</div>` : ''}${x.p === 'r4' ? `<div class="xm-os let">${x.o.map((k, j) => `<button class="xm-o" type="button" data-j="${j}" aria-pressed="${x.a === k}" aria-label="${LET[j]}, ${esc(q.opts[k][0])}"><i>${LET[j]}</i></button>`).join('')}</div>` : optBox(x, q, x.g === 'fill' ? 'short' : x.p === 'r3' ? 'three' : '')}</section>`;
        }).join('')}</div>`;
        $('#xm-body').scrollTop = 0; $$('.xm-doc, .xm-qs').forEach((el) => { el.scrollTop = 0; });
        if (!X) { $('#xm-prev').disabled = !n; $('#xm-next').textContent = n + 1 < us.length ? 'Tiếp' : 'Xem lại, nộp bài'; }
        now(u[0].i); bar();
      }
      const now = (i) => {
        $$('.xm-q').forEach((s) => s.classList.toggle('now', +s.dataset.i === i));
        const D0 = $('.xm-doc'), g = D0 && $(`[data-to="${i}"]`, D0); if (!g) return;
        $$('.xm-gap', D0).forEach((b) => b.classList.toggle('now', b === g));
        const a = g.getBoundingClientRect(), b = D0.getBoundingClientRect(); if (a.top < b.top + 8 || a.bottom > b.bottom - 8) D0.scrollTop += a.top - b.top - b.height / 3;   // đoạn văn tự cuộn tới chỗ trống đang làm
      };
      const left1 = () => us[n].filter((y) => y.x.a < 0).length;
      const bar = () => {
        if (X) { const b = $('#xm-next'), m = left1(); b.disabled = !!m; b.textContent = m && us[n].length > 1 ? `Còn ${m} câu chưa chọn` : 'Câu tiếp'; prog(Math.min(1, us[n][0].i / CAT.ABOUT)); return; }
        const c = done(); $('#xm-map').innerHTML = `Đã chọn <b>${c}</b>/${L.length}`; prog(c / L.length);
      };
      // đề thích ứng: chốt bài này rồi máy mới chọn bài kế; đủ câu thì tự nộp
      const step = () => { if (left1()) return; R.i = L.length; if (xAdd('r', L)) { us = units(L); n = us.length - 1; draws(); $('#xm-body').focus({ preventScroll: true }); } else nextPart(); };
      const go = (k) => { n = Math.max(0, Math.min(us.length - 1, k)); draws(); };
      function map(last) {
        const c = done(), blank = L.length - c, P = BAND[R.band].r;
        const { el, shut } = pop(`<h2>${last ? 'Nộp bài?' : 'Các câu trong đề'}</h2><p>${blank ? `Còn <b>${blank}</b> câu chưa chọn.` : 'Đã chọn đủ 50 câu.'}${R.f.length ? ` Đang đánh dấu ${R.f.length} câu.` : ''}${blank ? ' Đề thật không trừ điểm câu sai, nên đừng bỏ trống.' : ''}</p>
          <div class="xm-map">${P.map(([p]) => `<h3>${PART[p][1]}</h3><div>${L.map((x, i) => (x.p === p ? `<button type="button" data-i="${i}" class="${x.a >= 0 ? 'on' : ''}${flagOn(i) ? ' flag' : ''}${us[n].some((y) => y.i === i) ? ' now' : ''}" aria-label="Câu ${i + 1}, ${x.a >= 0 ? 'đã chọn' : 'chưa chọn'}${flagOn(i) ? ', đánh dấu' : ''}">${i + 1}</button>` : '')).join('')}</div>`).join('')}</div>
          <div class="xm-two"><button class="btn${last ? '' : ' primary'}" data-x type="button">Làm tiếp</button><button class="btn${last ? ' primary' : ''}" data-end type="button">Nộp bài</button></div>`, 'wide');
        $('[data-x]', el).addEventListener('click', shut);
        // nộp là xong hẳn: còn câu trống thì hỏi lại một lần
        $('[data-end]', el).addEventListener('click', (e) => { const b = e.currentTarget; if (blank && !last && !b.dataset.ok) { b.dataset.ok = 1; b.textContent = `Nộp, bỏ ${blank} câu`; return; } nextPart(); });
        $('.xm-map', el).addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (!b) return; const i = +b.dataset.i; shut(); go(us.findIndex((u) => u.some((y) => y.i === i))); to(i); });
      }
      const to = (i) => { const s = $('#xq' + i); if (s) { now(i); s.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } };
      function room() {
        frame('', `<b class="xm-clock" id="xm-time" role="timer">${mmss(R.left)}</b><span class="sr-only" id="xm-say" aria-live="assertive"></span>`, '', X ? '<button class="btn primary" id="xm-next" type="button">Câu tiếp</button>' : '<button class="btn xm-ar" id="xm-prev" type="button" aria-label="Câu trước">Trước</button><button class="btn" id="xm-map" type="button"></button><button class="btn primary" id="xm-next" type="button">Tiếp</button>', 'xm-read');
        draws(); draw(); run();
        $('#xm-stop').addEventListener('click', () => pause(() => room(), X ? nextPart : () => { room(); map(true); }));
        if (X) $('#xm-next').addEventListener('click', step); else $('#xm-prev').addEventListener('click', () => go(n - 1));
        if (!X) { $('#xm-next').addEventListener('click', () => (n + 1 < us.length ? go(n + 1) : map(true))); $('#xm-map').addEventListener('click', () => map(false)); }
        $('#xm-body').addEventListener('click', (e) => {
          const g = e.target.closest('[data-to]'); if (g) { to(+g.dataset.to); return; }
          const sec = e.target.closest('.xm-q'); if (!sec) return;
          const i = +sec.dataset.i, x = L[i], fl = e.target.closest('.xm-flag'), b = e.target.closest('.xm-o'); now(i);
          if (fl) { R.f = flagOn(i) ? R.f.filter((v) => v !== i) : R.f.concat(i); fl.setAttribute('aria-pressed', String(flagOn(i))); keep(); return; }
          if (!b) return;
          pickIn(sec, x, +b.dataset.j, bar);
          const D0 = $('.xm-doc'); if (D0 && /^(fp|r4)$/.test(x.p)) { const y = D0.scrollTop; D0.innerHTML = doc(us[n]); D0.scrollTop = y; }
          if (x.p === 'r3') { const s = $('.xm-gap', sec); s.textContent = x.a >= 0 ? look(x).opts[x.a][0] : ''; s.classList.toggle('on', x.a >= 0); }
          const nx = us[n].find((y) => y.i > i && y.x.a < 0); if (nx && x.a >= 0) to(nx.i); else now(i);   // phím A–D chọn tiếp cho câu sau
        });
      }
      room();
    }
    if (cur() === 'l') listen(); else read();
  }
  // bài đọc: thông báo, bảng thì dựng thành tờ giấy; còn lại là đoạn văn. Thêm py = true để kèm pinyin (lúc xem lại)
  function paper(d, py) {
    const kind = DOC[d.t] ? `<p class="xm-kind">${DOC[d.t]}</p>` : '';
    const card = d.card ? `<div class="xm-card zh no-tone">${d.card.map((r, i) => (r.length > 1 ? `<div class="r" style="--c:${r.length}">${r.map((c) => `<span>${esc(c)}</span>`).join('')}</div>` : i ? `<p>${esc(r[0])}</p>` : `<h3>${esc(r[0])}</h3>`)).join('')}</div>` : '';
    const text = d.zh ? d.zh.map((z, i) => `<p class="xm-p zh no-tone">${esc(z)}</p>${py && d.py ? `<p class="py-line">${esc(d.py[i])}</p>` : ''}`).join('') : '';
    return card || text ? kind + card + text : '';
  }

  /* ---------- chấm điểm ----------
     1. Ước sức làm bài trên thang 700 từ từng câu (độ khó theo cấp, câu dễ đoán trúng hơn thì ít giá trị hơn).
     2. Đổi sang thang 80 của đề một Band bằng hai mốc đạt chính thức; sai hết là 0, đúng hết là 80. Tổ chức thi không công bố bảng đổi điểm, nên đây là điểm ước. */
  function theta(rows, mid) {
    let w = 0, m = 0, v = 0; const P = [];
    for (let t = 120; t <= 860; t += 5) { let q = -((t - mid) ** 2) / (2 * 110 ** 2); for (const [b, ok, c] of rows) { const p = c + (1 - c) / (1 + Math.exp((b - t) / 50)); q += Math.log(ok ? p : 1 - p); } P.push([t, q]); }
    const top = Math.max(...P.map((p) => p[1])); P.forEach((p) => { p[1] = Math.exp(p[1] - top); w += p[1]; m += p[0] * p[1]; }); m /= w; P.forEach(([t, p]) => { v += (t - m) ** 2 * p; });
    return [m, Math.sqrt(v / w)];
  }
  function score(band, k, list) {
    if (band === ADAPT) return CAT.score(k, xRows(k, list));
    const B = BAND[band], x = B.lv.map((l) => AB_CUT[k][l - 1][0]), y = B.cut[k], mid = (x[0] + x[1]) / 2;
    const rows = list.map((it) => { const q = look(it), n = q.opts.length; return [AB_HARD[k][q.lv], it.a === q.right ? 1 : 0, odds(n)]; });
    const all = (v) => theta(rows.map(([b, , c]) => [b, v, c]), mid)[0], [t, sd] = theta(rows, mid);
    const pts = [[all(0), 0], [x[0], y[0]], [x[1], y[1]], [all(1), 80]], i = t < x[0] ? 0 : t < x[1] ? 1 : 2, [a, b] = [pts[i], pts[i + 1]];
    const right = rows.filter((r) => r[1]).length, s = right === 0 ? 0 : right === list.length ? 80 : Math.max(0, Math.min(79, Math.floor(a[1] + (t - a[0]) / (b[0] - a[0]) * (b[1] - a[1]))));
    return { s, sd: Math.max(2, Math.round(sd * (y[1] - y[0]) / (x[1] - x[0]))), right, n: list.length, lv: lvOf(band, k, s) };
  }
  function submit(R) {
    const h = { t: R.t, b: R.band, done: today() }, by = {};
    for (const k of R.sk) {
      const r = score(R.band, k, R.it[k]); h[k] = [r.s, r.right, r.n, r.lv];
      for (const it of R.it[k]) {
        S.seen[it.u] = today(); if (it.a < 0) continue;   // câu bỏ trống tính sai trong bài thi, nhưng không vào sổ và không tính trình độ
        const ok = it.a === look(it).right, id = (it.g === 'fill' ? 'p:' : '') + it.u; note(it.g, keyOf(it), ok);
        if (it.g === 'conv' || it.g === 'fill') { const m = by[it.g] = by[it.g] || {}; m[id] = m[id] !== false && ok; }
      }
    }
    Object.entries(by).forEach(([g, m]) => { const s = K.seenOf(g); Object.entries(m).forEach(([id, ok]) => { s[id] = [today(), ok ? 1 : 0]; }); });
    S.h = [h].concat(S.h.filter((x) => x.t !== h.t)).slice(0, 30); saveG();
    const keep = Object.assign({}, R, { left: Math.round(R.left) }); try { localStorage.setItem(LAST, JSON.stringify(keep)); localStorage.removeItem(RUN); } catch (e) { /* bỏ qua */ }
    result(R, true);
  }

  /* ---------- kết quả ---------- */
  function result(R, just) {
    const X = R.band === ADAPT, band = BAND[R.band], res = {}, rows = [];
    const xr = {};
    for (const k of R.sk) { if (X) xr[k] = xRows(k, R.it[k]); res[k] = score(R.band, k, R.it[k]); R.it[k].forEach((x, i) => { const q = look(x); rows.push({ k, x, i, q, ok: x.a === q.right, e: X ? CAT.prob(AB_HARD[k][q.lv], odds(q.opts.length), CAT.est(xr[k])[0]) : 0 }); }); }
    const two = R.sk.length > 1, low = Math.min(...[...R.sk].map((k) => res[k].lv)), T = K.TOC, blank = rows.filter((r) => r.x.a < 0).length;
    const tally = (f) => { const m = new Map(); rows.forEach((r) => { const id = f(r); if (!id) return; const o = m.get(id) || { id, r: 0, n: 0, e: 0, rows: [] }; o.n++; o.e += r.e; if (r.ok) o.r++; o.rows.push(r); m.set(id, o); }); return [...m.values()]; };
    const parts = tally((r) => r.k + r.x.p), tags = tally((r) => r.q.tag && r.k + r.q.tag).filter((t) => t.n >= 3), lvs = tally((r) => r.k + r.q.lv);
    // phần yếu: tỉ lệ đúng thấp nhất trong các phần và loại câu đủ câu để tin, dưới 80%
    // đề thích ứng luôn chọn câu vừa sức nên ai cũng sai chừng một phần ba: yếu = đúng ít hơn hẳn mức máy đoán theo sức chung
    const lag = (t) => (X ? (t.r - t.e) / t.n + .72 : t.r / t.n), pctBar = (t, name) => `<div class="xr-b"><span>${name}</span><b>${t.r}<small>/${t.n}</small></b><i class="${lag(t) >= .8 ? 'hi' : lag(t) >= (X ? .64 : .55) ? 'md' : 'lo'}" style="--v:${(t.r / t.n).toFixed(3)}"></i></div>`;
    const weak = parts.filter((p) => p.n >= 5).map((p) => [p, 0]).concat(tags.filter((t) => t.n >= 4 && t.id.slice(1) !== 'tv').map((t) => [t, 1])).filter(([t]) => lag(t) < (X ? .64 : .8)).sort((a, b) => lag(a[0]) - lag(b[0]));
    const top = weak.filter((w) => !w[1]).slice(0, 2).concat(weak.filter((w) => w[1]).slice(0, 1));
    const adv = ([t, tag]) => {
      const k = t.id[0], id = t.id.slice(1), L = Math.min(...t.rows.filter((r) => !r.ok).map((r) => r.q.lv)), name = tag ? SKILL[id] : PART[id][1];
      const way = k === 'l' ? (/^l[123]$/.test(id) ? ['#/listen', 'Nghe chọn chữ', () => { G.listen.lv = L; }] : ['#/conv', 'Nghe hội thoại'])
        : /^(fp|r3|r4)$/.test(id) ? ['#/fill', `Điền từ ${T[L]}`, () => { G.fill.lv = T[L]; G.fill.src = id === 'fp' ? 'p' : 'all'; }] : ['#/again', 'Ôn câu sai'];
      const tip = tag ? { ct: 'Đọc câu hỏi trước, rồi tìm đúng chỗ có số, tên, thời gian.', yc: 'Sau mỗi đoạn, tự tóm lại bằng một câu trước khi xem đáp án.', ld: 'Để ý 因為, 所以, 由於, 結果 và câu đứng ngay trước kết quả.', sl: 'Chọn điều bài cho phép suy ra, loại đáp án chỉ lặp lại từ trong bài.', td: 'Nghe và đọc từ chỉ thái độ: 其實, 可惜, 難怪, 倒是, 未免.', nt: 'Đoán nghĩa từ câu trước và câu sau, đừng dịch từng chữ.' }[id]
        : k === 'l' ? 'Xem lại lời thoại của câu sai bên dưới, nghe lại rồi đọc theo.' : id === 'fp' ? 'Xem từ đứng trước và sau chỗ trống, rồi đọc cả câu để thử.' : 'Xem lại câu sai bên dưới, tìm câu trong bài làm căn cứ cho đáp án.';
      return { name, k, t, way, tip };
    }, tips = top.map(adv);
    // Hành trình mỗi ngày lấy phần yếu từ đây để chọn chặng: [trò, tên phần, đúng, tổng]
    if (just && S.h[0] && S.h[0].t === R.t) { S.h[0].w = tips.map((a) => [a.way[0].slice(2), a.name, a.t.r, a.t.n]); saveG(); }
    const was = S.h.filter((x) => x.b === R.band && x.t !== R.t && x.t < R.t && [...R.sk].some((k) => x[k])).slice(0, 4);
    const wayOf = (k) => {   // đường thi: mỗi chấm là một câu ở đúng độ khó của nó, đường liền là điểm máy ước sau từng câu
      const p = CAT.path(xr[k]), C = AB_CUT[k], n = p.length; if (n < 2) return '';
      const all = p.concat(xr[k].map((r) => r[0])), lo = Math.min(...all) - 25, hi = Math.max(...all) + 25, x = (i) => 40 + i / (n - 1) * 310, y = (v) => 12 + (hi - v) / (hi - lo) * 126;
      return `<svg class="xr-way" viewBox="0 0 360 164" role="img" aria-label="Điểm ước đi từ ${p[0]} tới ${p[n - 1]} qua ${n} câu">${C.filter((c) => c[0] > lo && c[0] < hi).map((c) => `<line x1="40" x2="350" y1="${y(c[0]).toFixed(1)}" y2="${y(c[0]).toFixed(1)}"/><text x="32" y="${(y(c[0]) + 4).toFixed(1)}" text-anchor="end">${c[1]}</text>`).join('')}
        <polyline points="${p.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')}"/>${xr[k].map((r, i) => `<circle class="${r[1] ? 'ok' : 'bad'}" cx="${x(i).toFixed(1)}" cy="${y(r[0]).toFixed(1)}" r="3.5"/>`).join('')}<text x="40" y="160">Câu 1</text><text x="350" y="160" text-anchor="end">Câu ${n}</text></svg>`;
    };
    const catCard = (k) => {
      const r = res[k], C = AB_CUT[k], up = C[r.lv], old = was.find((x) => x[k]), at = (v) => Math.max(0, Math.min(100, (v - 300) / 4)).toFixed(1);
      return `<section class="card xr-s ${k}"><h2><span class="zh no-tone">${NAME[k][0]}</span> ${NAME[k][1]}</h2><p class="xr-n"><b>${r.s}</b><small>/700</small>${r.lv ? lvTag(r.lv) : '<span class="xr-no">Chưa đạt A1</span>'}</p>
        <div class="xr-bar six" role="img" aria-label="${r.s} trên 700${up ? `, mốc kế ${up[1]} là ${up[0]}` : ''}"><i style="--x:${at(r.s)}%"></i>${C.map((c) => `<u style="--x:${at(c[0])}%"><span><b>${c[1]}</b></span></u>`).join('')}</div>
        <p class="note">Sai số khoảng ±${r.sd} điểm. ${up ? `Còn ${up[0] - r.s} điểm tới mốc ${up[1]} (${up[0]}).` : 'Đã qua mốc cao nhất.'}${old ? ` Lần trước ${old[k][0]}.` : ''}${r.short ? ` Mới làm ${r.n} câu, dưới ${CAT.MIN} câu nên điểm tính theo tỉ lệ.` : ''}</p>
        ${wayOf(k)}<p class="note xr-key"><span><i class="ok"></i>Câu đúng</span><span><i class="bad"></i>Câu sai</span><span><i class="ln"></i>Điểm ước sau từng câu</span></p></section>`;
    };
    const scoreCard = (k) => {
      if (X) return catCard(k);
      const r = res[k], c = band.cut[k], up = r.lv === band.lv[1] ? 0 : r.lv ? c[1] : c[0], old = was.find((x) => x[k]);
      return `<section class="card xr-s ${k}"><h2><span class="zh no-tone">${NAME[k][0]}</span> ${NAME[k][1]}</h2><p class="xr-n"><b>${r.s}</b><small>/80</small>${r.lv ? lvTag(r.lv) : `<span class="xr-no">Chưa đạt ${T[band.lv[0]]}</span>`}</p>
        <div class="xr-bar" role="img" aria-label="${r.s} trên 80, mốc ${T[band.lv[0]]} là ${c[0]}, mốc ${T[band.lv[1]]} là ${c[1]}"><i style="--x:${(r.s / .8).toFixed(1)}%"></i>${c.map((v, j) => `<u style="--x:${v / .8}%"><span><b>${T[band.lv[j]]}</b> ${v}</span></u>`).join('')}</div>
        <p class="note">Đúng ${r.right}/${r.n} câu, sai số khoảng ±${r.sd} điểm. ${up ? `Còn ${up - r.s} điểm tới ${T[r.lv ? band.lv[1] : band.lv[0]]}.` : 'Đã qua mốc cao nhất của Band này.'}${old ? ` Lần trước ${old[k][0]}.` : ''}</p></section>`;
    };
    const head = two ? (low ? `Đạt ${T[low]}` : X ? 'Chưa đạt A1' : `Chưa đạt Band ${R.band}`) : res[R.sk].lv ? `${NAME[R.sk][1]} đạt ${T[res[R.sk].lv]}` : X ? 'Chưa đạt A1' : `Chưa đạt Band ${R.band}`;
    app.innerHTML = `${K.back('#/', 'Trò chơi')}<div class="pg xr"><header class="xr-h"><p class="note">Thi thử TOCFL ${X ? 'thích ứng' : `Band ${R.band}`} · ${skName(R.sk)} · ${new Date(R.t).toLocaleDateString('vi-VN')}</p><h1>${head}</h1>
        <p>${two && res.l.lv !== res.r.lv ? 'Chứng chỉ lấy theo phần thấp hơn, vì phải qua mốc ở cả Nghe và Đọc.' : two && low ? 'Cả Nghe và Đọc đều qua mốc này.' : two && X ? `Mốc A1 là ${AB_CUT.l[0][0]} điểm ở cả Nghe và Đọc.` : two ? `Cần ${band.cut.l[0]} điểm Nghe và ${band.cut.r[0]} điểm Đọc để đạt ${T[band.lv[0]]}.` : 'Chứng chỉ cần qua mốc ở cả Nghe và Đọc.'}${blank ? ` Có ${blank} câu bỏ trống, tính là sai.` : ''}</p></header>
      <div class="xr-two">${[...R.sk].map(scoreCard).join('')}</div>
      <section class="card xr-w"><h2>${tips.length ? 'Nên luyện trước' : 'Không có phần nào yếu hẳn'}</h2>${tips.length ? `<ol>${tips.map((a, i) => `<li><div><b>${NAME[a.k][1]}: ${a.name}</b> <span class="note">đúng ${a.t.r}/${a.t.n}</span><p>${a.tip}</p></div><a class="btn small" href="${a.way[0]}" data-w="${i}">${a.way[1]}</a></li>`).join('')}</ol>` : X ? '<p class="note">Các phần đều ngang sức nhau. Xem lại các câu sai bên dưới, rồi luyện câu cao hơn một cấp.</p>' : '<p class="note">Phần nào cũng đúng từ 80% trở lên. Thử Band cao hơn, hoặc xem lại các câu sai bên dưới.</p>'}</section>
      <div class="xr-two">${[...R.sk].map((k) => `<section class="card xr-c"><h2>${NAME[k][1]} theo từng phần</h2>${X ? '<p class="note">Máy luôn chọn câu vừa sức nên ai cũng sai chừng một phần ba. Hãy so các phần với nhau, thanh đỏ là phần yếu hơn sức chung.</p>' : ''}${parts.filter((p) => p.id[0] === k).map((p) => pctBar(p, PART[p.id.slice(1)][1])).join('')}
        ${tags.some((t) => t.id[0] === k && t.id.slice(1) !== 'tv') ? `<h3>Theo loại câu hỏi</h3>${tags.filter((t) => t.id[0] === k && t.id.slice(1) !== 'tv').sort((a, b) => a.r / a.n - b.r / b.n).map((t) => pctBar(t, SKILL[t.id.slice(1)])).join('')}` : ''}
        <h3>Theo độ khó</h3>${lvs.filter((t) => t.id[0] === k).sort((a, b) => (a.id < b.id ? -1 : 1)).map((t) => pctBar(t, 'Câu cấp ' + T[+t.id[1]])).join('')}</section>`).join('')}</div>
      ${was.length ? `<section class="card xr-o"><h2>Các lần trước, ${X ? 'đề thích ứng' : `Band ${R.band}`}</h2>${was.map((x) => `<p><span>${new Date(x.t).toLocaleDateString('vi-VN')}</span>${['l', 'r'].filter((k) => x[k]).map((k) => `<span>${NAME[k][1]} <b>${x[k][0]}</b> ${x[k][3] ? T[x[k][3]] : ''}</span>`).join('')}</p>`).join('')}</section>` : ''}
      ${just ? K.abLine() : ''}
      <section class="xr-r"><div class="xr-f"><h2>Xem lại bài</h2><div class="gm-picks">${[['no', 'Câu sai', rows.filter((r) => !r.ok).length], ['all', 'Tất cả', rows.length]].map(([v, t, n], i) => `<button class="gm-pick${i ? '' : ' on'}" type="button" data-v="${v}" aria-pressed="${!i}">${t} ${n}</button>`).join('')}</div></div><div class="card" id="xr-list"></div></section>
      <div class="xr-a"><a class="btn primary" href="#/exam">Thi bài khác</a><a class="btn" href="#/">Về sảnh</a></div>
      <p class="note">Điểm và cấp là máy ước từ bài thi thử. Mốc điểm lấy theo tocfl.edu.tw, câu hỏi do web tự soạn, độ khó chưa đối chiếu với điểm thi thật.</p></div>`;
    window.scrollTo(0, 0);
    $$('[data-w]').forEach((b) => { const f = tips[+b.dataset.w].way[2]; if (f) b.addEventListener('click', () => { f(); saveG(); }); });
    const draw = (all) => {
      let was0 = '';
      $('#xr-list').innerHTML = rows.map((r, j) => {
        if (!all && r.ok) return ''; const h = r.k + r.x.p, t = r.q.stem ? r.q.stem[0] : r.x.g === 'fill' ? `${r.q.opts[0][0]}（${r.q.u.t}）` : isPic(r.q.opts[r.q.right]) ? r.q.u.s ? r.q.u.s[0][1] : '' : r.q.opts[r.q.right][0], hd = h !== was0 ? `<h3>${NAME[r.k][1]}: ${PART[r.x.p][1]}</h3>` : ''; was0 = h;
        return `${hd}<details class="xr-q ${r.ok ? 'ok' : r.x.a < 0 ? 'nil' : 'bad'}" data-r="${j}"><summary><b>${r.i + 1}</b><span class="zh no-tone">${esc(t)}</span><small>${r.ok ? 'Đúng' : r.x.a < 0 ? 'Bỏ trống' : 'Sai'}</small></summary><div class="xr-in"></div></details>`;
      }).join('') || '<p class="note">Không sai câu nào.</p>';
    };
    draw(false);
    $('.xr-f .gm-picks').addEventListener('click', (e) => { const b = e.target.closest('.gm-pick'); if (!b) return; $$('.xr-f .gm-pick').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); }); draw(b.dataset.v === 'all'); });
    $('#xr-list').addEventListener('toggle', (e) => { const el = e.target; if (!el.open || !el.dataset || !el.dataset.r) return; const box = $('.xr-in', el); if (!box.firstChild) box.innerHTML = explain(rows[+el.dataset.r]); }, true);
  }
  const line = (zh, py, vi, say) => `<div class="exr"><div class="exr-t"><div class="zh exr-zh">${esc(zh)}</div>${py ? `<div class="py-line">${esc(py)}</div>` : ''}${vi ? `<div class="note">${esc(vi)}</div>` : ''}</div>${say ? sayBtn(zh) : ''}</div>`;
  const filled = (u, f) => u.zh.split('＿').map((s, k) => esc(s) + (u.q[k] ? f(k) : '')).join('');
  // phần lời giải của một câu: bài nghe hoặc bài đọc, bốn lựa chọn có dấu, vì sao
  function explain({ x, q, i }) {
    const u = q.u, src = u.s ? u.s.map((l) => line(l[1], l[2], l[3], 1)).join('')
      : x.g === 'fill' ? `<p class="xm-p zh no-tone">${filled(u, (k) => `<b class="${k === x.k ? 'xr-g' : ''}">${esc(u.q[k].a)}</b>`)}</p><p class="note">${esc(u.vi)}</p>`
        : x.p === 'r4' ? `<p class="xm-p zh no-tone">${esc(u.zh[0]).replace(/（(\d)）/g, (m, d) => `<b class="${+d - 1 === x.k ? 'xr-g' : ''}">${esc(u.o[+d - 1][0])}</b>`)}</p><p class="py-line">${esc(u.py[0])}</p><p class="note">${esc(u.vi)}</p>`
          : paper(u, 1) + (u.vi ? `<p class="note">${esc(u.vi)}</p>` : '');
    const stem = q.stem ? line(x.p === 'r3' ? q.stem[0].replace('＿', q.opts[0][0]) : q.stem[0], q.stem[1], q.stem[2], x.p !== 'r3' || 1) : '';
    return `<div class="xr-src">${u.pic ? `<div class="xm-pic">${pic(u.pic)}</div>` : ''}${src}</div>${stem}<ul class="xr-os${isPic(q.opts[0]) ? ' pics' : ''}">${x.o.map((k, j) => `<li class="${k === q.right ? 'ok' : k === x.a ? 'bad' : ''}"><i>${LET[j]}</i>${isPic(q.opts[k]) ? pic(q.opts[k]) : `<div><span class="zh no-tone">${esc(q.opts[k][0])}</span> <span class="py-line">${esc(q.opts[k][1] || '')}</span>${q.opts[k][2] ? `<small>${esc(q.opts[k][2])}</small>` : ''}</div>`}<em>${k === q.right ? 'Đáp án đúng' : k === x.a ? 'Bạn chọn' : ''}</em></li>`).join('')}</ul><p class="xr-why">${esc(q.why || '')}</p>`;
  }

  /* ---------- nối với sổ Ôn câu sai và Trình độ ---------- */
  const keyCut = (k) => { const i = k.lastIndexOf(':'), u = U && U.get(k.slice(0, i)); return u ? [u, +k.slice(i + 1)] : []; };
  const partOf = (u) => (u.p === 'p6' ? 'rp' : (D.la.includes(u) ? 'l' : 'r') + u.p[1]);
  function again(k) {
    const [u, i] = keyCut(k); if (!u || !u.q[i]) return null;
    const p = partOf(u), x = { g: p[0] === 'l' ? 'exl' : 'exr', u: u.id, k: i, p, a: -1 }, q = look(x), a = q.opts[q.right], z = (o) => (isPic(o) ? pic(o) : K.zhOpt(o[0]));
    const text = u.p === 'p4' ? `<p class="fl-ps zh no-tone">${esc(u.zh[0]).replace(/（(\d)）/g, (m, d) => (+d - 1 === i ? '<span class="fl-gap" data-i="0"></span>' : `<b>${esc(u.o[+d - 1][0])}</b>`))}</p>` : paper(u);
    const ask = q.stem ? (p === 'r3' ? esc(q.stem[0]).replace('＿', '<span class="fl-gap" data-i="0"></span>') : esc(q.stem[0])) : '', said = u.s ? u.s.map((l) => l[1]).join('') : q.stem ? q.stem[0].replace('＿', q.opts[0][0]) : isPic(a) ? '' : a[0];
    const row = `<div class="exr"><div class="exr-t"><div class="zh exr-zh no-tone">${esc(q.stem ? q.stem[0].replace('＿', a[0]) : u.s ? said : '')} ${isPic(a) ? '' : p === 'r3' ? '' : `<b>${esc(a[0])}</b>`}</div><div class="note">${esc(q.stem ? q.stem[2] || '' : u.s ? u.s[0][3] : a[2] || '')}</div></div>${said ? sayBtn(said) : ''}</div>`;
    const lines = (u.s || []).map((l) => ({ t: l[1], man: l[0] === 'm', rate: .9 })).concat(q.stem && p[0] === 'l' ? { t: q.stem[0], man: false, rate: .95 } : []);
    return { lv: u.lv, sec: p[0] === 'l' ? 15 : 15 + Math.ceil((u.zh || []).concat(...(u.card || [])).join('').length / 4), pass: !!text, ask: p[0] === 'l' ? 'Nghe rồi chọn đáp án' : PART[p][1],
      head: `${u.pic ? `<div class="xm-pic">${pic(u.pic)}</div>` : ''}${text}${ask ? `<p class="fl-ps zh no-tone">${ask}</p>` : ''}`, gap: u.p === 'p4' || p === 'r3' ? [a[0]] : null,
      play: lines.length ? (end) => Cast.run(lines, { end, dead: end }) : null, cls: isPic(a) ? 'xm-ag' : 'one cv-opts',
      opts: [q.right].concat(shuffle(q.opts.map((o, j) => j).filter((j) => j !== q.right)).slice(0, 3)).map((j) => [z(q.opts[j]), j === q.right]),
      out: `${u.s ? u.s.map((l) => line(l[1], l[2], l[3], 1)).join('') : ''}${isPic(a) ? '' : line(a[0], a[1], a[2] || '', 1)}<p class="note">${esc(q.why || '')}</p>${u.vi ? `<details class="fl-all"><summary>Nghĩa cả bài</summary><p class="no-tone">${esc(u.vi)}</p></details>` : ''}`,
      row, say: said.length > 60 ? '' : said, hist: [q.stem ? q.stem[0] : said, PART[p][1]] };
  }
  return {
    view, load: exLoad, again,
    lv: (k) => { const [u] = keyCut(k); return u ? u.lv : 0; },
    badge: () => { const R = readRun(), h = S.h[0]; return R ? 'Đang thi dở' : h ? `${h.b === ADAPT ? '' : `Band ${h.b} · `}${['l', 'r'].filter((k) => h[k]).map((k) => `${NAME[k][1]} ${h[k][0]}`).join(' · ')}` : 'Như thi thật 2027'; },
    out: () => ({ h: S.h, seen: S.seen }),
    merge(r) {
      const by = new Map(); S.h.concat(Array.isArray(r.h) ? r.h.filter((x) => x && x.t && (BAND[x.b] || x.b === ADAPT)) : []).forEach((x) => by.set(x.t, x)); S.h = [...by.values()].sort((a, b) => b.t - a.t).slice(0, 30);
      Object.entries(r.seen || {}).forEach(([k, v]) => { if (v > (S.seen[k] || 0)) S.seen[k] = v; });
    }
  };
};
