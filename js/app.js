/* 華語TOCFL — web học mỗi ngày.
   Web tĩnh: đọc nội dung trong data/*.json, lưu tiến độ trong localStorage. */
(function () {
  'use strict';

  const STORE_KEY = 'tocfl.v1';
  const START_DATE = '2026-12-14';
  const EXAM_DATE = '2027-06-26';
  const DATA = {};
  let S = null; // trạng thái đã lưu
  const app = document.getElementById('app');
  // localStorage có thể bị chặn (chế độ ẩn danh, trang data:) → dùng bộ nhớ tạm
  const mem = {};
  /* Hai app riêng trên cùng web: app của chủ (link thường) và app người thân (link có ?nguoi-than).
     App người thân lưu mọi thứ dưới khóa 'nha:…' và kho file riêng, nên cài cả hai trên một máy vẫn không lẫn. */
  const FAM_APP = /(^|[?&])nguoi-than\b/.test(location.search.slice(1));
  const PFX = FAM_APP ? 'nha:' : '';
  const store = {
    get(k) { k = PFX + k; try { return localStorage.getItem(k); } catch (e) { return mem[k] || null; } },
    set(k, v) { k = PFX + k; try { localStorage.setItem(k, v); } catch (e) { mem[k] = v; } },
    del(k) { k = PFX + k; try { localStorage.removeItem(k); } catch (e) { delete mem[k]; } }
  };
  /* App người thân: chỉ Từ vựng, Giáo trình, Ôn tập; không có phần gắn với Claude, không đồng bộ, tiến độ từ số 0. */
  const SHARE_URL = 'https://072forester-netizen.github.io/super-duper-engine/?nguoi-than';
  const FAMILY = FAM_APP;
  // Máy người thân dùng bản cũ (cờ tocfl.mode trên link thường): chuyển dữ liệu sang app người thân rồi mở app đó.
  if (!FAM_APP) {
    let old = null; try { old = localStorage.getItem('tocfl.mode'); } catch (e) { old = null; }
    if (old === 'family') {
      try {
        Object.keys(localStorage).filter((k) => k.startsWith('tocfl.')).forEach((k) => {
          if (k !== 'tocfl.mode' && localStorage.getItem('nha:' + k) == null) localStorage.setItem('nha:' + k, localStorage.getItem(k));
          if (k !== 'tocfl.master') localStorage.removeItem(k);
        });
        localStorage.setItem('nha:idb-shared', '1');
      } catch (e) { /* bỏ qua */ }
      location.replace(location.pathname + '?nguoi-than' + location.hash);
    }
  }
  document.documentElement.classList.toggle('fam', FAMILY);
  /* Bản của chủ web: máy đã nạp khóa chủ (hoặc đã bật đồng bộ gist). Chỉ bản này đọc dữ liệu riêng
     (data/rieng.enc: lỗi sửa trong chat với Claude, kết quả bài test, đánh giá của Claude).
     Bản thường (ai mở link thường) bắt đầu trống, không có dữ liệu riêng. */
  const OWNER = !FAMILY && !!(store.get('tocfl.master') || store.get('tocfl.sync'));

  /* ---------- tiện ích ---------- */
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = (n) => String(n).padStart(2, '0');
  const ymd = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const parseYmd = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (s, n) => { const d = parseYmd(s); d.setDate(d.getDate() + n); return ymd(d); };
  const diffDays = (a, b) => Math.round((parseYmd(b) - parseYmd(a)) / 86400000);
  const today = () => (S && S.settings.debugDate) || ymd(new Date());
  const WD = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const fmtDate = (s) => { const d = parseYmd(s); return WD[d.getDay()] + ', ' + d.getDate() + '/' + (d.getMonth() + 1); };
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* v2.8.0: bộ ký hiệu riêng "Mực & Giấy" — nét mảnh, hiệu ứng khi chạm (tắt khi máy bật giảm chuyển động) */
  const ICONS = {
    vol: "<path d=\"M3.5 10.2c0-.7.5-1.2 1.2-1.2H7l4.1-3.5c.6-.5 1.6-.1 1.6.7v11.6c0 .8-1 1.2-1.6.7L7 15H4.7c-.7 0-1.2-.5-1.2-1.2z\"/><path d=\"M16 9.3a3.8 3.8 0 0 1 0 5.4M18.7 6.7a7.6 7.6 0 0 1 0 10.6\"/>",
    slow: "<path d=\"M3.5 10.2c0-.7.5-1.2 1.2-1.2H7l4.1-3.5c.6-.5 1.6-.1 1.6.7v11.6c0 .8-1 1.2-1.6.7L7 15H4.7c-.7 0-1.2-.5-1.2-1.2z\"/><path d=\"M16 9.3a3.8 3.8 0 0 1 0 5.4\"/><path d=\"M18.7 6.7a7.6 7.6 0 0 1 0 10.6\" stroke-dasharray=\"1.2 2.6\"/>",
    play: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path class=\"pl\" d=\"M10 8.9v6.2c0 .5.5.8.9.5l4.9-3.1a.6.6 0 0 0 0-1L10.9 8.4c-.4-.3-.9 0-.9.5z\"/><path class=\"pa\" d=\"M10 8.6v6.8M14 8.6v6.8\"/>",
    rec: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"3.6\" fill=\"currentColor\"/>",
    mic: "<rect x=\"8.75\" y=\"2.75\" width=\"6.5\" height=\"11.5\" rx=\"3.25\"/><path d=\"M8.75 7.5h2M8.75 10h2\"/><path d=\"M5.5 11.2a6.5 6.5 0 0 0 13 0M12 17.7v3.3M9 21h6\"/>",
    head: "<path d=\"M4.5 16v-4a7.5 7.5 0 0 1 15 0v4\"/><path d=\"M4.5 14.8c0-.7.5-1.2 1.2-1.2h.6c.7 0 1.2.5 1.2 1.2v4c0 .7-.5 1.2-1.2 1.2h-.6c-.7 0-1.2-.5-1.2-1.2zM19.5 14.8c0-.7-.5-1.2-1.2-1.2h-.6c-.7 0-1.2.5-1.2 1.2v4c0 .7.5 1.2 1.2 1.2h.6c.7 0 1.2-.5 1.2-1.2z\"/>",
    ok: "<rect x=\"3.5\" y=\"3.5\" width=\"17\" height=\"17\" rx=\"4\"/><path d=\"M8 12.3l2.8 2.8L16.2 9.6\"/>",
    bad: "<rect x=\"3.5\" y=\"3.5\" width=\"17\" height=\"17\" rx=\"4\"/><path d=\"M9 9l6 6M15 9l-6 6\"/>",
    warn: "<path d=\"M10.3 4.3a2 2 0 0 1 3.4 0l7.3 12.7a2 2 0 0 1-1.7 3H4.7a2 2 0 0 1-1.7-3z\"/><path d=\"M12 9.6v4.4M12 16.8v.01\"/>",
    info: "<circle cx=\"12\" cy=\"12\" r=\"8.75\"/><path d=\"M12 11v5.5M12 7.8v.01\"/>",
    lock: "<rect x=\"5\" y=\"10.5\" width=\"14\" height=\"10\" rx=\"2.5\"/><path d=\"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5M12 14.5v2\"/>",
    timer: "<circle cx=\"12\" cy=\"13.5\" r=\"7.5\"/><path d=\"M12 13.5V9.5\"/><path d=\"M10 2.8h4M18.5 6.5l1.3-1.3\"/>",
    hint: "<path d=\"M9.5 18h5M10.5 21h3\"/><path d=\"M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z\"/>",
    s0: "<circle cx=\"12\" cy=\"12\" r=\"8\"/>",
    s1: "<circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"M12 4a8 8 0 0 1 8 8h-8z\" fill=\"currentColor\" stroke=\"none\"/>",
    s2: "<circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"M12 4a8 8 0 0 1 0 16z\" fill=\"currentColor\" stroke=\"none\"/>",
    s3: "<circle cx=\"12\" cy=\"12\" r=\"8\" fill=\"currentColor\"/><path d=\"M8.6 12.2l2.3 2.3 4.5-4.6\" class=\"cut\"/>",
    back: "<path d=\"M14.5 5.5 8 12l6.5 6.5\"/>",
    next: "<path d=\"M9.5 5.5 16 12l-6.5 6.5\"/>",
    arrow: "<path d=\"M4.5 12h15M14 6.5l5.5 5.5-5.5 5.5\"/>",
    close: "<path d=\"M6.5 6.5l11 11M17.5 6.5l-11 11\"/>",
    folder: "<path d=\"M3.5 9V6.5c0-.8.7-1.5 1.5-1.5h3.8l2 2H19c.8 0 1.5.7 1.5 1.5V9\"/><path class=\"pg\" d=\"M8.5 13.5V5.2c0-.4.3-.7.7-.7h4.6l2.7 2.7v6.3M13.8 4.5v2.7h2.7M10.5 9.5h4\"/><path class=\"fr\" d=\"M2.8 10.6c-.1-.9.6-1.6 1.4-1.6h15.6c.8 0 1.5.7 1.4 1.6l-.8 7.1c-.1.7-.7 1.3-1.5 1.3H5.1c-.8 0-1.4-.6-1.5-1.3z\"/>",
    book: "<path d=\"M2.5 6.3c3.2-.8 6.6-.4 9.5 1.6 2.9-2 6.3-2.4 9.5-1.6v12.2c-3.2-.8-6.6-.4-9.5 1.6-2.9-2-6.3-2.4-9.5-1.6z\"/><path d=\"M12 7.9v12.2\"/>",
    copy: "<rect x=\"8.5\" y=\"8.5\" width=\"11.5\" height=\"11.5\" rx=\"2.5\"/><path d=\"M15.5 8.5V6.5A2.5 2.5 0 0 0 13 4H6.5A2.5 2.5 0 0 0 4 6.5V13a2.5 2.5 0 0 0 2.5 2.5h2\"/>",
    down: "<path d=\"M4 14.5v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3\"/><path d=\"M12 4v10M8 10.2l4 4 4-4\"/>",
    up: "<path d=\"M4 14.5v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3\"/><path d=\"M12 14.2v-10M8 8l4-4 4 4\"/>",
    sync: "<path d=\"M19.6 10.5A7.8 7.8 0 0 0 5.9 7.2M4.4 13.5a7.8 7.8 0 0 0 13.7 3.3\"/><path d=\"M5.6 3.6v3.9h3.9M18.4 20.4v-3.9h-3.9\"/>",
    done: "<path d=\"M12 5v3M12 16v3M5 12h3M16 12h3M7 7l2 2M15 15l2 2M17 7l-2 2M9 15l-2 2\"/><circle cx=\"12\" cy=\"12\" r=\"1.3\" fill=\"currentColor\"/>",
    keep: "<path d=\"M3.5 17.5l5.5-5.5 4 4 7-7.5\"/><path d=\"M15 8.5h5v5\"/>",
    medal: "<path d=\"M8 3.5l2.5 6M16 3.5l-2.5 6\"/><circle cx=\"12\" cy=\"14.5\" r=\"5.5\"/><path d=\"M12 12v5M10.5 13l1.5-1\"/>",
  };
  const ic = (n) => { const p = ICONS[n] || ''; return `<svg class="ic ic-${n}" viewBox="0 0 24 24" aria-hidden="true"><g class="f">${p}</g></svg>`; };
  const ST_IC = { chua_hoc: 's0', moi: 's1', chua_vung: 's2', da_vung: 's3' };
  const stBadge = (st, cls) => `<span class="badge ${esc(st)}${cls ? ' ' + cls : ''}">${ic(ST_IC[st] || 's0')} ${esc(stLabel(st))}</span>`;
  function fx(svg) {
    if (!svg || svg.classList.contains('ic-play')) return;
    svg.classList.remove('go'); void svg.getBoundingClientRect(); svg.classList.add('go');
    clearTimeout(svg._fx); svg._fx = setTimeout(() => svg.classList.remove('go'), 3200);
  }
  document.addEventListener('click', (e) => {
    const el = e.target.closest && e.target.closest('button, a, label');
    if (el) fx(el.querySelector('svg.ic'));
  }, true);
  // nút Phát/Tạm dừng gộp làm một: ký hiệu đổi ▶ ⇄ ‖ theo trạng thái
  const setPlaying = (btn, on) => { const s = btn && btn.querySelector('svg.ic-play'); if (s) s.classList.toggle('on', !!on); };
  function audioToggle(pl, btns, key, b, start) {
    if (pl.dataset.key === b.dataset[key] && pl.src) { if (pl.paused) pl.play(); else pl.pause(); return; }
    start();
    pl.dataset.key = b.dataset[key];
    if (!pl._bound) {
      pl._bound = true;
      const sync = () => btns().forEach((x) => setPlaying(x, x.dataset[key] === pl.dataset.key && !pl.paused));
      ['play', 'pause', 'ended'].forEach((ev) => pl.addEventListener(ev, sync));
    }
  }

  function toast(msg) {
    const t = document.createElement('div');
    t.className = 'toast'; t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2200);
  }
  /* Quy tắc báo lỗi (người học đặt 2026-12-14): mọi lỗi/cảnh báo dùng ký hiệu cảnh báo, chỉ ghi
       [cảnh báo] LỖI: <lỗi gì>.
       [thông tin]: <cách xử lý>. */
  /* Cảnh báo (người học đặt, áp cho toàn web): [cảnh báo] CẢNH BÁO: <điều cần chú ý>. + [thông tin]: <làm gì>.
     Thông tin/hướng dẫn ngắn: [thông tin]: <nội dung>. Cùng một khung; chỉ khác màu nền + viền. */
  class Err extends Error { constructor(title, info, kind) { super(title); this.title = title; this.info = info || ''; this.kind = kind || 'err'; } }
  const Warn = (title, info) => new Err(title, info, 'warn');
  const dot = (t) => (/[.!?…]$/.test(t) ? t : t + '.');
  function noticeHTML(kind, title, info) {
    // Một khung, lưới 2 cột: cột nhãn (⚠LỖI: / ℹ:) và cột chữ thẳng hàng nhau (DESIGN.md §6)
    const head = kind === 'info' ? '' : `<span class="ae-k">${ic('warn')}</span><span class="ae-t"><b>${kind === 'warn' ? 'CẢNH BÁO' : 'LỖI'}:</b> ${esc(dot(title))}</span>`;
    return `<div class="alert alert-${kind}" role="${kind === 'info' ? 'note' : 'alert'}">${head}${info ? `<span class="ae-k">${ic('info')}<b class="ae-c">:</b></span><span class="ae-t">${esc(dot(info))}</span>` : ''}</div>`;
  }
  const alertHTML = (title, info) => noticeHTML('err', title, info);
  const warnHTML = (title, info) => noticeHTML('warn', title, info);
  const infoHTML = (info) => noticeHTML('info', '', info);
  function errOf(e) { return { title: (e && (e.title || e.message)) || String(e), info: (e && e.info) || '', kind: (e && e.kind) || 'err' }; }
  function toastN(html) {
    const t = document.createElement('div');
    t.className = 'toast toast-err'; t.innerHTML = html;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 4500);
  }
  function toastErr(e) { const { title, info, kind } = errOf(e); toastN(noticeHTML(kind, title, info)); }
  const toastWarn = (title, info) => toastN(warnHTML(title, info));
  const toastInfo = (info) => toastN(infoHTML(info));
  /* Mục lục trang (DESIGN.md §4): trang dài có thanh mục ghim dưới thanh trên cùng, bấm nhảy thẳng tới mục. */
  let secNavOff = null;
  function secNav() {
    if (secNavOff) { secNavOff(); secNavOff = null; }
    const hs = $$(':scope > h2', app);
    if (hs.length < 4) return;
    const tb = $('.topbar');
    document.documentElement.style.setProperty('--tb-h', (tb ? tb.offsetHeight : 56) + 'px');
    const lab = (h) => h.dataset.nav || h.textContent.replace(/\(.*?\)/g, '').replace(/·.*$/, '').trim();
    hs.forEach((h, i) => { if (!h.id) h.id = 'sec-' + i; });
    const nav = document.createElement('nav');
    nav.className = 'secnav'; nav.setAttribute('aria-label', 'Mục lục trang');
    nav.innerHTML = hs.map((h) => `<a href="#" data-to="${h.id}">${esc(lab(h))}</a>`).join('');
    const sub = $(':scope > p.sub', app) || $(':scope > h1', app);
    sub.after(nav);
    const links = $$('a', nav);
    nav.addEventListener('click', (e) => {
      const a = e.target.closest('a[data-to]'); if (!a) return;
      e.preventDefault();
      const h = document.getElementById(a.dataset.to); if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' });
      picked = links.indexOf(a); links.forEach((x) => x.classList.toggle('on', x === a));
    });
    let picked = -1;
    const mark = () => {
      if (!nav.isConnected) { if (secNavOff) { secNavOff(); secNavOff = null; } return; }
      const y = (tb ? tb.offsetHeight : 56) + nav.offsetHeight + 24;
      let cur = 0; hs.forEach((h, i) => { if (h.getBoundingClientRect().top <= y) cur = i; });
      const atEnd = (window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 4;
      if (atEnd) cur = picked >= 0 ? picked : hs.length - 1; else if (picked >= 0 && hs[picked].getBoundingClientRect().top > y + 8) { /* đang cuộn tới mục đã bấm */ cur = picked; } else picked = -1;
      links.forEach((a, i) => a.classList.toggle('on', i === cur));
      const on = links[cur]; if (on) nav.scrollTo({ left: on.offsetLeft - 16, behavior: 'smooth' });
    };
    let raf = 0; const onS = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; mark(); }); };
    window.addEventListener('scroll', onS, { passive: true });
    secNavOff = () => window.removeEventListener('scroll', onS);
    mark();
  }
  /* Quy cách nút nghe (DESIGN.md §4): nút tròn 36px, luôn ở cột phải, thẳng hàng với dòng chữ Hán đầu tiên. */
  const sayBtn = (text, attr) => `<button class="say" ${attr || `data-say="${esc(text)}"`} aria-label="Nghe">${ic('vol')}</button>`;
  // Khối câu ví dụ: chữ Hán · pinyin · nghĩa ở cột trái, nút nghe ở cột phải
  const exRow = (zh, py, vi, big) => `<div class="exr"><div class="exr-t"><div class="zh exr-zh${big ? ' big' : ''}">${esc(zh)}</div>${py ? `<div class="py-line">${esc(py)}</div>` : ''}${vi ? `<div class="note">${esc(vi)}</div>` : ''}</div>${sayBtn(zh)}</div>`;

  /* ---------- tải dữ liệu ---------- */
  async function loadJSON(name) {
    const r = await fetch('data/' + name + '.json', { cache: 'no-cache' });
    if (!r.ok) throw new Error('Không tải được ' + name + '.json');
    return r.json();
  }

  async function init() {
    try {
      const names = ['vocab', 'writing', 'listening', 'schedule', 'tracker', 'extra_words', 'grammar', 'tbcl', 'conjunctions', 'tbcl_vi', 'reading', 'textbook'];
      let res;
      try {
        res = await Promise.all(names.map(loadJSON));
      } catch (fetchErr) {
        // mở thẳng file (file://): dùng bản gộp data/bundle.js
        if (!window.TOCFL_DATA) {
          await new Promise((ok, bad) => { const sc = document.createElement('script'); sc.src = 'data/bundle.js'; sc.onload = ok; sc.onerror = () => bad(fetchErr); document.head.appendChild(sc); });
        }
        if (!window.TOCFL_DATA) throw fetchErr;
        res = names.map((n) => window.TOCFL_DATA[n]);
      }
      names.forEach((n, i) => { DATA[n] = res[i]; });
    } catch (e) {
      app.innerHTML = alertHTML('Không Tải Được Nội Dung: ' + e.message, 'Kiểm tra mạng rồi tải lại trang.');
      return;
    }
    DATA.wordById = {};
    DATA.vocab.words.forEach((w) => { DATA.wordById[w.id] = w; });
    DATA.themeById = {};
    DATA.vocab.themes.forEach((t) => { DATA.themeById[t.id] = t; });
    DATA.setById = {};
    DATA.writing.sets.forEach((s) => { DATA.setById[s.id] = s; });
    DATA.scriptById = {};
    DATA.listening.scripts.forEach((s) => { DATA.scriptById[s.id] = s; });
    DATA.gpById = {};
    DATA.grammar.points.forEach((g) => { DATA.gpById[g.id] = g; });
    DATA.cjById = {}; DATA.cjByItem = {};
    DATA.conjunctions.pairs.forEach((c) => { DATA.cjById[c.id] = c; (DATA.cjByItem[c.item_id] = DATA.cjByItem[c.item_id] || []).push(c); });

    loadState();
    if (OWNER) await loadPrivate(); else if (!FAMILY) purgePrivate();
    applySettings();
    $('#btn-pinyin').addEventListener('click', () => {
      S.settings.pinyin = !S.settings.pinyin; save(); applySettings();
      toast(S.settings.pinyin ? 'Đang hiện pinyin' : 'Ẩn pinyin');
    });
    initPeek();
    initTones();
    $('#btn-tone').addEventListener('click', () => {
      S.settings.tones = !S.settings.tones; save(); applySettings();
      toast(S.settings.tones ? 'Tô màu theo thanh điệu: 1 xanh dương · 2 xanh lá · 3 cam · 4 đỏ · nhẹ xám' : 'Tắt màu thanh điệu');
    });
    $('#btn-look').addEventListener('click', () => {
      S.settings.lookup = !S.settings.lookup; save(); applySettings();
      toast(S.settings.lookup ? 'Tra từ: chạm vào chữ Hán bất kỳ để xem từ đó' : 'Tắt tra từ');
    });
    initKeys();
    $('#btn-txt').addEventListener('click', txtPop);
    const tbh = () => document.documentElement.style.setProperty('--tb-h', $('.topbar').offsetHeight + 'px');
    tbh(); window.addEventListener('resize', tbh);
    $('#btn-theme').addEventListener('click', () => {
      const order = ['auto', 'light', 'dark'];
      S.settings.theme = order[(order.indexOf(S.settings.theme) + 1) % 3];
      save(); applySettings();
      toast('Giao diện: ' + ({ auto: 'theo máy', light: 'sáng', dark: 'tối' })[S.settings.theme]);
    });
    // Phông cảnh (chỉ hiện trên màn hình máy tính): núi vẽ → ảnh thật → tắt
    if ($('#btn-bg')) $('#btn-bg').addEventListener('click', () => {
      const order = ['draw', 'photo', 'off'];
      S.settings.bg = order[(order.indexOf(S.settings.bg) + 1) % 3];
      save(); applySettings();
      toast('Phông cảnh: ' + BG_LABEL[S.settings.bg]);
    });
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applySettings);
    window.addEventListener('hashchange', route);
    $('.tabbar').addEventListener('click', Nav.tabClick);
    Nav.start();
    route();
    if (!FAMILY) Sync.start();
  }

  /* ---------- trạng thái ---------- */
  function freshItem(it) {
    const x = JSON.parse(JSON.stringify(it));
    if (FAMILY) Object.assign(x, { status: 'chua_hoc', source: 'lesson', first_seen: null, last_seen: null, times_seen: 0, wrong_count: 0, correct_streak: 0, srs_stage: 0, next_review: null, notes: [] });
    return x;
  }
  function seedItems() {
    const items = {};
    DATA.tracker.vocab.concat(DATA.tracker.grammar).forEach((it) => { items[it.id] = freshItem(it); });
    return items;
  }

  function loadState() {
    let raw = null;
    try { raw = JSON.parse(store.get(STORE_KEY)); } catch (e) { raw = null; }
    S = raw || {};
    S.items = S.items || seedItems();
    // thêm mục mới có trong file nhưng chưa có trong bộ nhớ
    DATA.tracker.vocab.concat(DATA.tracker.grammar).forEach((it) => {
      if (!S.items[it.id]) S.items[it.id] = freshItem(it);
    });
    S.settings = Object.assign({ pinyin: true, theme: 'auto', rate: 0.85, bg: 'draw', tones: true, lookup: false, ui: {} }, S.settings || {});
    S.days = S.days || {};
    S.writing = S.writing || {};
    S.listening = S.listening || {};
    S.custom = S.custom || {};
    S.chatApplied = S.chatApplied || {};
    S.bank = S.bank || {};
    S.levels = S.levels || {};
    S.levelLog = S.levelLog || [];
    S.peeks = S.peeks || {};
    S.reading = S.reading || {};
    S.speak = S.speak || {};
    S.mocks = S.mocks || {};
    if (!FAMILY) drainGameMiss();
    save();
  }

  /* v4.0.0 Trang trò chơi (games/) ghi từ / ngữ pháp chơi sai vào hàng đợi 'tocfl.gameMiss' → đưa vào Ôn tập ("chưa vững"). */
  function drainGameMiss() {
    let q = [];
    try { q = JSON.parse(localStorage.getItem('tocfl.gameMiss')) || []; } catch (e) { q = []; }
    if (!q.length) return;
    q.forEach((m) => {
      let it = null;
      if (m.k === 'g') it = S.items[m.id];
      else if (m.k === 'v' && m.hz) {
        it = Object.values(S.items).find((x) => x.kind === 'vocab' && x.label === m.hz);
        if (!it) {
          const id = 'b-' + m.hz;
          S.custom[id] = { hanzi: m.hz, pinyin: m.py || '', meaning_vi: m.vi || '', example_zh: '' };
          it = S.items[id] = { id, kind: 'vocab', label: m.hz, status: 'chua_hoc', source: 'game', first_seen: null, last_seen: null, times_seen: 0,
            wrong_count: 0, correct_streak: 0, srs_stage: 0, next_review: null, notes: [] };
        }
      }
      if (it) gradeWrong(it, 'game', m.issue);
    });
    try { localStorage.removeItem('tocfl.gameMiss'); } catch (e) { /* bỏ qua */ }
  }

  /* Dữ liệu riêng (chỉ máy có khóa chủ): giải data/rieng.enc rồi gộp mục từ bài test + chat vào sổ. */
  async function loadPrivate() {
    let priv = null;
    try {
      const k = await Lock.ownerKey();
      const r = k && await fetch('data/rieng.enc', { cache: 'no-cache' });
      if (r && r.ok) { const b = new Uint8Array(await r.arrayBuffer()); priv = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, k, b.slice(12)))); }
    } catch (e) { priv = null; }
    if (!priv) return;
    DATA.tracker.level_estimate = priv.level_estimate || null;
    Object.values(priv.items || {}).forEach((it) => {
      const cur = S.items[it.id];
      if (!cur || (!cur.first_seen && !cur.times_seen)) S.items[it.id] = JSON.parse(JSON.stringify(it));
    });
    save();
    applyChatLog(priv.chat_log);
  }
  /* Bản thường: gỡ dữ liệu riêng mà bản cũ (trước v3.7.0) đã chép vào máy. Web chạy từ 2026-12-11,
     nên mục có ngày trước đó là dữ liệu mẫu của chủ web; mục và ghi chú nguồn chat/bài test cũng gỡ. */
  function purgePrivate() {
    if (S.privPurged) return;
    const base = {};
    DATA.tracker.vocab.concat(DATA.tracker.grammar).forEach((it) => { base[it.id] = it; });
    let n = 0;
    Object.keys(S.items).forEach((id) => {
      const it = S.items[id];
      const mine = it.source === 'chat' || it.source === 'test' || (it.first_seen && it.first_seen < '2026-12-11');
      if (mine) { n++; if (base[id]) S.items[id] = JSON.parse(JSON.stringify(base[id])); else { delete S.items[id]; delete S.custom[id]; } }
      else if (it.notes && it.notes.length) it.notes = it.notes.filter((x) => x.source !== 'chat' && x.source !== 'test');
    });
    S.chatApplied = {};
    S.privPurged = true;
    save();
  }

  /* Claude ghi lỗi sửa trong chat vào dữ liệu riêng (rieng.enc); mỗi mục gộp vào sổ đúng một lần. */
  function applyChatLog(log) {
    const entries = (log && log.entries) || [];
    let added = 0;
    entries.forEach((e) => {
      if (!e.id || S.chatApplied[e.id]) return;
      const id = e.target_id || (e.kind === 'grammar' ? 'cg-' + (e.label || e.id) : 'c-' + e.hanzi);
      if (e.kind !== 'grammar' && e.hanzi && !DATA.wordById[id] && !DATA.extra_words.words[id]) {
        S.custom[id] = { hanzi: e.hanzi, pinyin: e.pinyin || '', meaning_vi: e.meaning_vi || '', example_zh: e.example_zh || '' };
      }
      const it = S.items[id] || (S.items[id] = {
        id, kind: e.kind === 'grammar' ? 'grammar' : 'vocab', label: e.kind === 'grammar' ? e.label : e.hanzi,
        status: 'chua_hoc', source: 'chat', first_seen: null, last_seen: null, times_seen: 0,
        wrong_count: 0, correct_streak: 0, srs_stage: 0, next_review: null, notes: []
      });
      const d = e.date || today();
      if (!it.first_seen) it.first_seen = d;
      it.last_seen = d;
      it.times_seen = (it.times_seen || 0) + 1;
      if (e.result === 'new') {
        if (it.status === 'chua_hoc') it.status = 'moi';
      } else {
        it.status = 'chua_vung';
        it.wrong_count = (it.wrong_count || 0) + 1;
        it.correct_streak = 0;
        it.srs_stage = 0;
      }
      const due = addDays(d, 1);
      if (!it.next_review || it.next_review > due) it.next_review = due;
      it.notes = it.notes || [];
      if (e.issue_vi) it.notes.push({ date: d, source: 'chat', issue_vi: e.issue_vi });
      S.chatApplied[e.id] = true;
      added++;
    });
    if (added) { save(); setTimeout(() => toast('Đã thêm ' + added + ' mục từ tin nhắn với Claude'), 600); }
  }

  let nbTimer = null;
  function save() {
    store.set(STORE_KEY, JSON.stringify(S));
    if (typeof Sync !== 'undefined') Sync.later();
    // app Android: tự sao lưu ra bộ nhớ máy (Documents/TOCFL) sau mỗi lần học
    if (window.NativeApp && NativeApp.canSave) { clearTimeout(nbTimer); nbTimer = setTimeout(nativeBackup, 5000); }
  }
  async function nativeBackup() {
    try { const at = await NativeApp.write(FAMILY ? 'tocfl-nguoi-than-sao-luu.json' : 'tocfl-sao-luu.json', JSON.stringify(S)); store.set('tocfl.nbak', JSON.stringify({ t: Date.now(), at })); return at; } catch (e) { store.set('tocfl.nbak', JSON.stringify({ t: Date.now(), err: String(e && e.message || e) })); return null; }
  }
  let installEvt = null;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; });
  /* v3.9.7 Nhắc học đúng giờ: app Android dùng thông báo của máy; iPhone/máy tính tải tệp lịch (.ics) lặp mỗi ngày có báo thức. */
  const REMIND_TXT = 'Đến giờ học tiếng Trung rồi! Lười thì bấm "Chỉ 2 phút" cũng được.';
  function remindCard() {
    const r = S.settings.remind || {};
    const app = window.NativeApp && NativeApp.on;
    return `<h2 data-nav="Nhắc học">Nhắc học mỗi ngày</h2>
      <div class="card">
        <div class="row space set-row"><b>Giờ nhắc</b><input type="time" id="rm-time" class="f-ui" value="${esc(r.time || '20:00')}"></div>
        ${app ? `<p class="note">${r.on ? `${ic('ok')} Đang nhắc lúc <b>${esc(r.time)}</b> mỗi ngày.` : 'App sẽ gửi thông báo đúng giờ này mỗi ngày, kể cả khi không mở app.'}</p>
          <div class="btns"><button class="btn primary" id="rm-on">${r.on ? 'Đổi giờ nhắc' : 'Bật nhắc học'}</button>${r.on ? '<button class="btn" id="rm-off">Tắt nhắc</button>' : ''}</div>`
        : `<p class="note">Tải tệp lịch rồi mở nó: iPhone, Android hay máy tính sẽ thêm một lịch "Học tiếng Trung" lặp mỗi ngày, có chuông báo đúng giờ. Muốn tắt thì xóa lịch đó trong ứng dụng Lịch.</p>
          <div class="btns"><button class="btn primary" id="rm-ics">${ic('down')} Thêm vào lịch</button></div>`}
      </div>`;
  }
  function bindRemind() {
    const tm = () => ($('#rm-time').value || '20:00');
    const on = $('#rm-on'), off = $('#rm-off'), ics = $('#rm-ics');
    if (on) on.addEventListener('click', async () => {
      const [h, m] = tm().split(':').map(Number);
      try { await NativeApp.remind(h, m, REMIND_TXT); S.settings.remind = { on: true, time: tm() }; save(); toast('Sẽ nhắc học lúc ' + tm() + ' mỗi ngày'); viewSettings(); }
      catch (e) { toastErr(new Err('Không Bật Được Nhắc Học.', String(e && e.message || e))); }
    });
    if (off) off.addEventListener('click', async () => { await NativeApp.remindOff(); S.settings.remind = { on: false, time: tm() }; save(); toast('Đã tắt nhắc học'); viewSettings(); });
    if (ics) ics.addEventListener('click', () => {
      const [h, m] = tm().split(':');
      const d = today().replace(/-/g, '');
      const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
      const txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//hua-yu-tocfl//nhac-hoc//VI', 'BEGIN:VEVENT', 'UID:nhac-hoc-' + Date.now() + '@tocfl',
        'DTSTAMP:' + stamp, 'DTSTART:' + d + 'T' + h + m + '00', 'DURATION:PT20M', 'RRULE:FREQ=DAILY', 'SUMMARY:Học tiếng Trung (華語TOCFL)',
        'DESCRIPTION:' + REMIND_TXT.replace(/,/g, '\\,') + ' ' + location.href.split('#')[0],
        'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Đến giờ học tiếng Trung', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([txt], { type: 'text/calendar' })); a.download = 'nhac-hoc-tieng-trung.ics';
      document.body.appendChild(a); a.click(); a.remove();
      S.settings.remind = { on: false, time: tm(), ics: true }; save();
      toast('Đã tải tệp lịch. Mở tệp để thêm vào Lịch.');
    });
  }
  function installCard() {
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    let body;
    if (window.NativeApp && NativeApp.on) {
      let nb = null; try { nb = JSON.parse(store.get('tocfl.nbak')); } catch (e) { nb = null; }
      const t = nb && nb.t ? new Date(nb.t) : null;
      body = `<p><b>${ic('ok')} Đang dùng app Android.</b> Tiến độ, file nghe và bài khóa nằm trong bộ nhớ của app, xóa dữ liệu trình duyệt không ảnh hưởng.</p>
        <p class="note">App tự lưu bản sao lưu vào bộ nhớ máy: <b>${esc(nb && nb.at ? nb.at : 'Documents/TOCFL/' + (FAMILY ? 'tocfl-nguoi-than-sao-luu.json' : 'tocfl-sao-luu.json'))}</b>${t ? ' · lần cuối ' + pad(t.getHours()) + ':' + pad(t.getMinutes()) + ' ' + fmtDate(ymd(t)) : ''}. Lỡ gỡ app thì cài lại, vào Sao lưu → Nhập bản sao lưu và chọn tệp này.</p>
        ${nb && nb.err ? alertHTML('Không lưu được bản sao lưu: ' + nb.err, 'Bấm Sao lưu vào máy ngay để thử lại.') : ''}
        <div class="btns"><button class="btn small" id="b-nbak">${ic('down')} Sao lưu vào máy ngay</button></div>`;
    } else if (standalone) {
      body = `<p><b>${ic('ok')} Web đã được cài như app trên máy này.</b></p><p class="note">Dữ liệu nằm trong bộ nhớ của trình duyệt. Thỉnh thoảng hãy tải bản sao lưu ở mục dưới.</p>`;
    } else if (ios) {
      body = `<p class="note">Trên iPhone/iPad: mở web bằng <b>Safari</b>, bấm nút <b>Chia sẻ</b> (ô vuông có mũi tên lên), chọn <b>Thêm vào MH chính</b>, rồi bấm <b>Thêm</b>. Biểu tượng 學 華語TOCFL sẽ hiện trên màn hình chính, mở toàn màn hình như app.</p>`;
    } else {
      body = `<p class="note">Android: dùng file <b>華語TOCFL.apk</b> (hỏi người chia sẻ web) để dữ liệu nằm trong app. Hoặc cài nhanh từ trình duyệt:</p>
        <div class="btns"><button class="btn small" id="b-install">${ic('down')} Cài vào màn hình chính</button></div>`;
    }
    return `<h2>Cài app</h2><div class="card">${body}</div>`;
  }
  function bindInstallCard() {
    const ib = $('#b-install');
    if (ib) ib.addEventListener('click', async () => {
      if (installEvt) { installEvt.prompt(); try { await installEvt.userChoice; } catch (e) { /* */ } installEvt = null; viewSettings(); }
      else toastInfo('Mở menu ⋮ của trình duyệt, chọn "Thêm vào màn hình chính" hoặc "Cài đặt ứng dụng".');
    });
    const nb = $('#b-nbak');
    if (nb) nb.addEventListener('click', async () => { const at = await nativeBackup(); if (at) toast('Đã lưu: ' + at); else toastErr(new Err('Không lưu được bản sao lưu.', 'Xem dòng lỗi trong mục Cài app.')); viewSettings(); });
  }

  function applySettings() {
    const dark = S.settings.theme === 'dark' || (S.settings.theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.documentElement.classList.toggle('no-pinyin', !S.settings.pinyin);
    $('#btn-pinyin').setAttribute('aria-pressed', String(S.settings.pinyin));
    document.documentElement.dataset.bg = S.settings.bg;
    { const sc = curScene(); const img = dark && sc.night ? sc.night : sc.day;
      document.documentElement.style.setProperty('--scene-photo', `url("${new URL(img, location.href).href}")`);
      const cr = $('.credit'); if (cr) cr.innerHTML = sceneCredit(sc, dark); }
    const ui = Object.assign({}, UI_DEF, S.settings.ui || {}), rs = document.documentElement.style;
    ui.alpha = Math.max(60, ui.alpha); rs.setProperty('--ui-alpha', ui.alpha + '%'); // dưới 60% chữ trên ảnh khó đọc
    rs.setProperty('--ui-blur', ui.blur + 'px');
    rs.setProperty('--txt', TXT.get());
    PreBlur.later();
    rs.setProperty('--ui-width', ui.width + 'px');
    document.documentElement.classList.toggle('tones', !!S.settings.tones);
    document.documentElement.classList.toggle('lookup', !!S.settings.lookup);
    $('#btn-tone').setAttribute('aria-pressed', String(!!S.settings.tones));
    $('#btn-look').setAttribute('aria-pressed', String(!!S.settings.lookup));
    if ($('#btn-bg')) $('#btn-bg').title = 'Phông cảnh: ' + BG_LABEL[S.settings.bg] + ' (bấm để đổi)';
  }
  // Giao diện máy tính: độ đục của ô (%), độ mờ phông sau ô (px), cỡ nội dung (%), bề rộng (px)
  /* Phông cảnh ảnh thật (v3.4.0): 7 cảnh Đài Loan, ảnh Wikimedia Commons, ghi tên tác giả + giấy phép */
  const SCN = 'img/scene/';
  const SCENES = [
    { id: 'tuyetson', name: 'Núi Tuyết', day: 'img/photo-day.jpg', night: 'img/photo-night.jpg', td: SCN + 'tuyetson-day-t.jpg', tn: SCN + 'tuyetson-night-t.jpg',
      cr: [['Biển mây núi Tuyết', 'Orioncity', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cloud_Ocean_Taiwan_Big_Snow_Mountain.JPG'], ['Hoàng hôn Ngọc Sơn', '邱文強', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:DSC09157_%E5%BE%9E%E7%8E%89%E5%B1%B1%E8%B3%9E%E5%A4%95%E9%99%BD%E9%9B%B2%E6%B9%A7.WDPA_ID_9030.jpg']] },
    { id: 'nhatnguyet', name: 'Nhật Nguyệt Đàm', day: SCN + 'nhatnguyet-day.jpg', night: SCN + 'nhatnguyet-night.jpg', td: SCN + 'nhatnguyet-day-t.jpg', tn: SCN + 'nhatnguyet-night-t.jpg',
      cr: [['Nhật Nguyệt Đàm', 'LH Wong', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:2008-12-25_Sun_Moon_Lake_01.jpg'], ['Hoàng hôn Nhật Nguyệt Đàm', 'LH Wong', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:2008-12-25_Sun_Moon_Lake.jpg']] },
    { id: 'taipei101', name: 'Đài Bắc 101', day: SCN + 'taipei101-day.jpg', night: SCN + 'taipei101-night.jpg', td: SCN + 'taipei101-day-t.jpg', tn: SCN + 'taipei101-night-t.jpg',
      cr: [['Đài Bắc', 'HC Lin', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Night_skyline_of_Taipei_20190421.jpg'], ['Đài Bắc về đêm', 'ynes95', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:20150511_Taipei_night_skyline_(2).jpg']] },
    { id: 'hophoan', name: 'Hợp Hoan Sơn', day: SCN + 'hophoan.jpg', td: SCN + 'hophoan-t.jpg',
      cr: [['Hợp Hoan Sơn', 'Francisco Carin 范凱令', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Hehuanshan.jpg']] },
    { id: 'tailoca', name: 'Thái Lỗ Các', day: SCN + 'tailoca.jpg', td: SCN + 'tailoca-t.jpg',
      cr: [['Hẻm núi Thái Lỗ Các', 'Balon Greyjoy', 'CC0', 'https://commons.wikimedia.org/wiki/File:20190417_Taroko_Gorge-13.jpg']] },
    { id: 'alyson', name: 'A Lý Sơn', day: SCN + 'alyson.jpg', td: SCN + 'alyson-t.jpg',
      cr: [['A Lý Sơn', 'eugene_o', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:20240918_-_Alishan_-_1_(54379634350).jpg']] },
    { id: 'khandinh', name: 'Khẩn Đinh', day: SCN + 'khandinh.jpg', td: SCN + 'khandinh-t.jpg',
      cr: [['Khẩn Đinh', 'Junyu-K', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:202602_Kenting_landscape_from_Seaview_tower_in_Kenting_Forest_Recreation_Area_01.jpg']] },
    // v3.9.6 phong cảnh thưởng: mỗi lần đủ 7 con dấu liền (7 ngày học xong) mở thêm một cảnh, theo thứ tự lock
    { id: 'cuuphan', name: 'Cửu Phần', day: SCN + 'cuuphan.jpg', td: SCN + 'cuuphan-t.jpg', lock: 1,
      cr: [["Trà quán A Muội, Cửu Phần", "lumoplank", 'CC0', "https://commons.wikimedia.org/wiki/File:A-mei_Tea_House.jpg"]] },
    { id: 'thapphan', name: 'Thác Thập Phần', day: SCN + 'thapphan.jpg', td: SCN + 'thapphan-t.jpg', lock: 2,
      cr: [["Thác Thập Phần", "Weihao.chiu", 'CC BY-SA 3.0', "https://commons.wikimedia.org/wiki/File:ShiFengWaterFall_002.jpg"]] },
    { id: 'thattinh', name: 'Thất Tinh Đàm', day: SCN + 'thattinh.jpg', td: SCN + 'thattinh-t.jpg', lock: 3,
      cr: [["Vịnh Thất Tinh Đàm", "Fred Hsu", 'CC BY-SA 3.0', "https://commons.wikimedia.org/wiki/File:Taiwan_2009_HuaLien_City_CiSingTan_Bay_FRD_8343.jpg"]] },
    { id: 'banhho', name: 'Bành Hồ', day: SCN + 'banhho.jpg', td: SCN + 'banhho-t.jpg', lock: 4,
      cr: [["Vách đá huyền vũ, Bành Hồ", "Tony kang peppy", 'CC BY-SA 4.0', "https://commons.wikimedia.org/wiki/File:South_Penghu_Marine_National_Park_(10).jpg"]] },
    { id: 'lantu', name: 'Lan Tự', day: SCN + 'lantu.jpg', td: SCN + 'lantu-t.jpg', lock: 5,
      cr: [["Đảo Lan Tự", "Văn phòng Tổng thống (Simon Liu)", 'CC BY 2.0', "https://commons.wikimedia.org/wiki/File:06.21_副總統參訪「野銀部落地下屋」_(50029231857).jpg"]] },
  ];
  // 'auto' = mỗi ngày một cảnh, theo thứ tự
  function curScene() {
    const id = S.settings.scene || 'tuyetson';
    const open = SCENES.filter(scnOpen);
    if (id === 'auto') { const n = Math.floor(Date.now() / 864e5); return open[n % open.length]; }
    const sc = SCENES.find((x) => x.id === id);
    return sc && scnOpen(sc) ? sc : SCENES[0];
  }
  const scnOpen = (sc) => !sc.lock || (S && stampBook().unlocked >= sc.lock);
  /* Sổ con dấu 印章本: ngày làm xong mọi việc = 1 con dấu. Đủ 7 dấu liền = mở 1 phong cảnh (rồi đếm lại).
     Hôm nay chưa xong thì chưa tính là đứt chuỗi. */
  function stampBook() {
    const keys = Object.keys(S.days).filter((d) => /^\d{4}-\d\d-\d\d$/.test(d)).sort();
    const t = today();
    let run = 0, unlocked = 0, total = 0;
    if (keys.length) for (let d = keys[0]; d <= t; d = addDays(d, 1)) {
      if (dayLevel(d) === 2) { total++; run++; if (run === 7) { unlocked++; run = 0; } }
      else if (d !== t) run = 0;
    }
    return { run, unlocked, total };
  }
  function checkSceneUnlock() {
    if (FAMILY) return;
    const sb = stampBook();
    const had = S.scnUnlocked || 0;
    if (sb.unlocked > had) {
      S.scnUnlocked = sb.unlocked; save();
      const sc = SCENES.find((x) => x.lock === Math.min(sb.unlocked, SCENES.filter((y) => y.lock).length));
      if (sc && window.RW) setTimeout(() => RW.celebrate(7, 7, 'Mở phong cảnh mới: ' + sc.name, 'Đủ 7 con dấu liền. Vào Cài đặt > Phông cảnh để dùng.'), 700);
    }
  }
  function sceneCredit(sc, dark) {
    const c = sc.cr.length > 1 ? [sc.cr[dark ? 1 : 0]] : sc.cr;
    return 'Ảnh: ' + c.map(([t, a, l, f]) => `<a href="${f}" target="_blank" rel="noopener">${esc(t)}, ${esc(a)}</a> · ${esc(l)}`).join(' · ');
  }
  /* v3.5.0 Cỡ chữ (nút Aa): 5 mức, mỗi máy nhớ riêng; chỉ chữ to lên, khoảng cách giữ nguyên */
  const TXT = {
    LV: [0.9, 1, 1.12, 1.25, 1.4],
    get() { const v = parseFloat(store.get('tocfl.txt')); return this.LV.includes(v) ? v : (window.matchMedia('(min-width: 960px)').matches ? 1.12 : 1); },
    set(v) { store.set('tocfl.txt', String(v)); document.documentElement.style.setProperty('--txt', v); },
    html() { const c = this.get(); return `<div class="txt-lv" role="radiogroup" aria-label="Cỡ chữ">${this.LV.map((v, i) => `<button type="button" role="radio" aria-checked="${v === c}" class="${v === c ? 'on' : ''}" data-txt="${v}" style="--k:${0.75 + i * 0.12}">A</button>`).join('')}</div>`; },
  };
  function txtPop() {
    const b = $('#btn-txt'); let pop = $('#txt-pop');
    if (pop) { pop.remove(); b.setAttribute('aria-expanded', 'false'); return; }
    pop = document.createElement('div'); pop.id = 'txt-pop'; pop.className = 'txt-pop';
    const draw = () => { pop.innerHTML = `<div class="txt-h"><b>Cỡ chữ</b><span class="note">${Math.round(TXT.get() * 100)}%</span></div>` + TXT.html(); };
    draw(); document.body.appendChild(pop); b.setAttribute('aria-expanded', 'true');
    pop.addEventListener('click', (e) => { const x = e.target.closest('[data-txt]'); if (x) { TXT.set(parseFloat(x.dataset.txt)); draw(); } });
    setTimeout(() => document.addEventListener('click', function off(e) { if (!e.composedPath().some((n) => n === pop || n === b)) { pop.remove(); b.setAttribute('aria-expanded', 'false'); document.removeEventListener('click', off); } }), 0);
  }
  /* v3.5.0 Độ mượt: trên điện thoại, làm mờ sẵn ảnh nền MỘT lần (canvas) rồi các ô chỉ "nhìn xuyên" xuống ảnh đó,
     thay vì mỗi ô tự làm mờ liên tục khi cuộn. Máy tính và máy không hỗ trợ giữ kính mờ thật. */
  const PreBlur = (() => {
    let timer = 0, seq = 0;
    const want = () => window.matchMedia('(pointer: coarse)').matches && document.documentElement.dataset.bg !== 'off';
    function srcOf() {
      const v = getComputedStyle(document.body, '::before').backgroundImage || '';
      const m = [...v.matchAll(/url\("?([^")]+)"?\)/g)].map((x) => x[1]);
      return m[m.length - 1] || '';
    }
    async function run() {
      const my = ++seq, root = document.documentElement;
      if (!want()) { root.classList.remove('preblur'); return; }
      const src = srcOf(); if (!src) { root.classList.remove('preblur'); return; }
      const img = new Image(); img.decoding = 'async'; img.src = src;
      try { await img.decode(); } catch (e) { root.classList.remove('preblur'); return; }
      if (my !== seq) return;
      const W = Math.min(window.innerWidth, 900), H = Math.round(W * window.innerHeight / window.innerWidth);
      const c = document.createElement('canvas'); c.width = W; c.height = H;
      const g = c.getContext('2d');
      if (!('filter' in g)) { root.classList.remove('preblur'); return; }
      const ui = Object.assign({}, UI_DEF, S.settings.ui || {});
      const iw = img.naturalWidth || 1920, ih = img.naturalHeight || 1080;
      const sc = Math.max(W / iw, H / ih), dw = iw * sc, dh = ih * sc;
      g.fillStyle = getComputedStyle(root).getPropertyValue('--bg') || '#000'; g.fillRect(0, 0, W, H);
      g.filter = `blur(${Math.max(1, ui.blur) * W / window.innerWidth}px)`;
      g.drawImage(img, (W - dw) / 2, H - dh, dw, dh);
      g.filter = 'none';
      const url = c.toDataURL('image/jpeg', 0.8);
      if (my !== seq) return;
      root.style.setProperty('--scene-blur', `url("${url}")`);
      root.classList.add('preblur');
    }
    const later = () => { clearTimeout(timer); timer = setTimeout(run, 120); };
    window.addEventListener('resize', later);
    return { later };
  })();
  const UI_DEF = { alpha: 72, blur: 10, zoom: window.matchMedia('(min-width: 960px)').matches ? 115 : 100, width: 1180 };
  const BG_LABEL = { draw: 'núi vẽ', photo: 'ảnh thật', off: 'tắt' };

  const stLabel = (st) => String(DATA.tracker.status_values[st] || st).split(' (')[0];

  /* ---------- thông tin từ ---------- */
  function wordInfo(id) {
    const w = DATA.wordById[id];
    if (w) return { hanzi: w.hanzi, pinyin: w.pinyin, hanviet: w.hanviet, pos: w.pos, meaning: w.meaning_vi, ex: w.example };
    const x = DATA.extra_words.words[id] || S.custom[id];
    const it = S.items[id];
    if (x) {
      const dw = window.Hanzi && Hanzi.dict.word[x.hanzi];
      return { hanzi: x.hanzi, pinyin: x.pinyin, meaning: x.meaning_vi || (dw && dw.meaning) || '', ex: x.example_zh ? { zh: x.example_zh } : null };
    }
    return { hanzi: it ? it.label : id, pinyin: '', meaning: '' };
  }

  /* ---------- ôn ngắt quãng (theo srs_rules) ---------- */
  const INTERVALS = () => DATA.tracker.srs_rules.intervals_days;

  function touch(it) {
    const t = today();
    if (!it.first_seen) it.first_seen = t;
    it.last_seen = t;
    it.times_seen = (it.times_seen || 0) + 1;
    it.mt = Date.now(); // dùng khi gộp tiến độ giữa các máy
  }

  function firstLearn(it) {
    if (it.status !== 'chua_hoc') return false;
    touch(it);
    it.status = 'moi';
    it.srs_stage = 0;
    it.next_review = addDays(today(), 1);
    return true;
  }

  function gradeCorrect(it) {
    touch(it);
    if (it.status === 'chua_hoc') it.status = 'moi';
    it.srs_stage = Math.min((it.srs_stage || 0) + 1, 5);
    it.correct_streak = (it.correct_streak || 0) + 1;
    it.next_review = addDays(today(), INTERVALS()[it.srs_stage]);
    if (it.srs_stage >= 4 && it.correct_streak >= 3) it.status = 'da_vung';
  }

  /* Làm đúng hết (chưa từng sai, hoặc đúng trọn một bộ/lượt luyện) → ghi "đã vững" ngay.
     Vẫn hẹn ôn thưa (14 ngày trở lên) để không quên; sai lần sau sẽ về "chưa vững". */
  function markMastered(it) {
    touch(it);
    it.status = 'da_vung';
    it.srs_stage = Math.max(it.srs_stage || 0, 3);
    it.correct_streak = Math.max((it.correct_streak || 0) + 1, 3);
    it.next_review = addDays(today(), INTERVALS()[it.srs_stage]);
  }

  function gradeWrong(it, source, issue) {
    touch(it);
    it.srs_stage = 0;
    it.correct_streak = 0;
    it.wrong_count = (it.wrong_count || 0) + 1;
    it.status = 'chua_vung';
    it.next_review = addDays(today(), 1);
    it.notes = it.notes || [];
    it.notes.push({ date: today(), source: source || 'lesson', issue_vi: issue || 'Quên khi ôn thẻ' });
  }

  function dueItems() {
    const t = today();
    return Object.values(S.items)
      .filter((it) => it.next_review && it.next_review <= t)
      .sort((a, b) => (a.status === 'chua_vung' ? 0 : 1) - (b.status === 'chua_vung' ? 0 : 1) || (b.wrong_count || 0) - (a.wrong_count || 0));
  }

  /* ---------- lịch học ---------- */
  function studyIndex(dateStr) {
    // số ngày học (T2–T7) từ START_DATE tới dateStr, tính từ 0
    let n = -1;
    for (let d = START_DATE; d <= dateStr; d = addDays(d, 1)) if (parseYmd(d).getDay() !== 0) n++;
    return n;
  }
  const tid = (n) => 't' + pad((n % DATA.vocab.themes.length) + 1);
  const lid = (n) => 'l' + pad((n % DATA.listening.scripts.length) + 1);

  function planFor(dateStr) {
    const sch = DATA.schedule;
    const phase = sch.phases.find((p) => dateStr >= p.from && dateStr <= p.to) || null;
    if (dateStr < START_DATE) return { type: 'pre', date: dateStr, phase, note: sch.note_vi };
    const fixed = sch.first_two_weeks.find((d) => d.date === dateStr);
    const isSun = parseYmd(dateStr).getDay() === 0;
    if (isSun) {
      const last = studyIndex(addDays(dateStr, -1));
      const themes = [];
      const listens = [];
      for (let i = Math.max(0, last - 5); i <= last; i++) { themes.push(tid(i)); listens.push(lid(i)); }
      return {
        type: 'mock', date: dateStr, phase,
        themes, listens,
        prompt: (fixed && fixed.writing_prompt_vi) || 'Viết 100–150 chữ về một việc trong tuần của bạn. Dùng ít nhất 5 từ của tuần.'
      };
    }
    const n = studyIndex(dateStr);
    const th = fixed ? fixed.vocab_theme_id : tid(n);
    return {
      type: 'study', date: dateStr, phase, theme: th,
      set: fixed ? fixed.writing_set_id : 'w' + pad((n % 24) + 1),
      listen: fixed ? fixed.listening_id : lid(n)
    };
  }

  const LITE_REVIEW = 10;
  const LITE_WORDS = 5;
  function liteTasks(plan) {
    const out = [{ key: 'review', title_vi: 'Ôn ' + LITE_REVIEW + ' thẻ', detail_vi: 'Chỉ những thẻ cần nhất, phần còn lại để mai.', minutes: 2, href: '#/review' }];
    if (plan.type === 'study') {
      const th = DATA.themeById[plan.theme];
      const set = DATA.setById[plan.set];
      out.push({ key: 'new_vocab', title_vi: LITE_WORDS + ' từ mới', extra: th ? th.title_zh + ' · ' + th.title_vi : '', detail_vi: 'Lật thẻ, đọc to mỗi từ một lần.', minutes: 2, href: '#/vocab/' + plan.theme + '?cards=1&n=' + LITE_WORDS });
      out.push({ key: 'writing', title_vi: '1 câu ngữ pháp', extra: set ? set.title_vi : '', detail_vi: 'Làm câu đầu tiên của bộ bài hôm nay.', minutes: 1, href: '#/write/' + plan.set + '?n=1' });
    } else if (plan.type === 'mock') {
      out.push({ key: 'mock_vocab', title_vi: 'Kiểm tra 10 từ của tuần', detail_vi: 'Trắc nghiệm nhìn chữ chọn nghĩa.', minutes: 3, href: '#/quiz/' + plan.themes.join(',') + '?n=10' });
    }
    return out;
  }
  const isLite = (d) => !!(S.days[d] && S.days[d].lite);

  function tasksFor(plan, lite) {
    if (lite === undefined ? isLite(plan.date) : lite) return liteTasks(plan);
    const tpl = DATA.schedule.weekly_template;
    if (plan.type === 'pre') {
      return [{ key: 'review', title_vi: 'Ôn thẻ đến hạn', detail_vi: plan.note, minutes: 20, href: '#/review' }];
    }
    if (plan.type === 'mock') {
      const href = {
        mock_listening: '#/mock',
        mock_reading: '#/mock',
        mock_vocab: '#/quiz/' + plan.themes.join(','),
        mock_writing: null
      };
      return tpl.sun.map((t) => Object.assign({}, t, {
        href: href[t.key],
        detail_vi: t.key === 'mock_writing' ? 'Đề: ' + plan.prompt + (OWNER ? ' Viết xong gửi Claude sửa.' : '') : t.detail_vi
      }));
    }
    const th = DATA.themeById[plan.theme];
    const set = DATA.setById[plan.set];
    const sc = DATA.scriptById[plan.listen];
    const href = {
      review: '#/review',
      new_vocab: '#/vocab/' + plan.theme,
      reading: '#/listen/' + plan.listen + '?mode=2',
      listening: '#/listen/' + plan.listen,
      writing: '#/write/' + plan.set
    };
    const extra = {
      new_vocab: th ? th.title_zh + ' · ' + th.title_vi : '',
      reading: sc ? 'Kịch bản: ' + sc.title_vi : '',
      listening: sc ? sc.title_vi : '',
      writing: set ? set.title_vi : ''
    };
    return tpl.mon_sat.map((t) => Object.assign({}, t, { href: href[t.key], extra: extra[t.key] }));
  }

  function dayRec(d) { return (S.days[d] = S.days[d] || { tasks: {} }); }
  function markTask(key, on) {
    const rec = dayRec(today());
    rec.tasks[key] = on === undefined ? true : on;
    save();
  }
  function dayLevel(d) {
    const rec = S.days[d];
    if (!rec) return 0;
    const total = tasksFor(planFor(d)).length;
    const done = Object.values(rec.tasks).filter(Boolean).length;
    return done === 0 ? 0 : done >= total ? 2 : 1;
  }
  function streak() {
    let n = 0;
    let d = today();
    if (dayLevel(d) === 0) d = addDays(d, -1);
    while (dayLevel(d) > 0) { n++; d = addDays(d, -1); }
    return n;
  }

  /* ---------- đọc TTS ---------- */
  let voices = [];
  function loadVoices() { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; }
  if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  function pickVoice() {
    const norm = (v) => v.lang.replace('_', '-').toLowerCase();
    return voices.find((v) => norm(v) === 'zh-tw') || voices.find((v) => norm(v).startsWith('zh-hant')) ||
      voices.find((v) => norm(v) === 'zh-hk') || voices.find((v) => norm(v).startsWith('zh')) || null;
  }
  function speak(lines, onLine) {
    if (!window.speechSynthesis) { toastWarn('Máy Không Hỗ Trợ Đọc Giọng Nói.', 'Cập nhật trình duyệt hoặc cài giọng đọc tiếng Trung trên máy.'); return; }
    speechSynthesis.cancel();
    const v = pickVoice();
    lines.forEach((ln, i) => {
      const u = new SpeechSynthesisUtterance(ln.text);
      u.lang = 'zh-TW';
      if (v) u.voice = v;
      u.rate = S.settings.rate;
      u.pitch = ln.speaker === '男' ? 0.75 : ln.speaker === '女' ? 1.25 : 1;
      if (onLine) { u.onstart = () => onLine(i); u.onend = () => { if (i === lines.length - 1) onLine(-1); }; }
      speechSynthesis.speak(u);
    });
  }
  function stopSpeak() { if (window.speechSynthesis) speechSynthesis.cancel(); }

  /* ---------- định tuyến ---------- */
  function route() {
    stopSpeak();
    closeSheet();
    if (examTimer) { clearInterval(examTimer); examTimer = null; }
    if (practiceCleanup) { practiceCleanup(); practiceCleanup = null; }
    { const ap = document.getElementById('aud-pl'); if (ap) ap.pause(); }
    const h = location.hash.replace(/^#/, '') || '/';
    const [path, qs] = h.split('?');
    const q = new URLSearchParams(qs || '');
    const parts = path.split('/').filter(Boolean);
    let tab = parts[0] || 'home';
    if (FAMILY && !['review', 'quiz', 'vocab', 'bank', 'lookup', 'book', 'write', 'conj', 'settings'].includes(tab)) { tab = 'vocab'; parts.length = 0; }
    // thử ngày khác: #/?date=2026-12-20 (bỏ bằng #/?date=)
    if (q.has('date')) { S.settings.debugDate = /^\d{4}-\d\d-\d\d$/.test(q.get('date')) ? q.get('date') : null; save(); }
    document.documentElement.dataset.tab = tab;
    $$('.tabbar a').forEach((a) => a.classList.toggle('active', a.dataset.tab === ({ quiz: 'review', speed: 'review', bank: 'vocab', conj: 'write', lookup: 'vocab', read: 'listen', mock: 'listen', speak: 'listen', book: FAMILY ? 'book' : 'vocab' }[tab] || tab)));
    const views = { book: viewBook, read: viewRead, mock: viewMock, speak: viewSpeak, settings: viewSettings, lookup: viewLookup, conj: viewConj, bank: viewBank, home: viewHome, review: viewReview, speed: viewSpeed, vocab: viewVocab, write: viewWrite, listen: viewListen, progress: viewProgress, quiz: viewQuiz };
    Nav.leave();
    (views[tab] || viewHome)(parts.slice(1), q);
    tidyPage();
    Nav.enter(tab, path);
    if (window.RW) RW.pulseIn(app);
    checkLevelUp();
    checkSceneUnlock();
  }


  /* ---------- v3.5.0: chuyển trang, ghi nhớ tab, dọn đầu trang ---------- */
  const Nav = (() => {
    const K = 'tocfl.nav';
    let st; try { st = JSON.parse(store.get(K)) || {}; } catch (e) { st = {}; }
    st.tabs = st.tabs || {}; st.y = st.y || {}; st.open = st.open || {}; st.draft = st.draft || {};
    let cur = null, curTab = null, pending = null;
    const save = () => store.set(K, JSON.stringify(st));
    const hashNow = () => location.hash || '#/';
    const depth = (h) => h.replace(/^#\/?/, '').split('?')[0].split('/').filter(Boolean).length;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    function trim(o, n) { const ks = Object.keys(o); if (ks.length > n) ks.slice(0, ks.length - n).forEach((k) => delete o[k]); }
    // rời trang: nhớ vị trí cuộn và chữ đang gõ dở
    function leave() {
      if (!cur) return;
      st.y[cur] = window.scrollY;
      const d = {};
      $$('textarea[id]', app).forEach((t) => { if (!t.readOnly && t.value.trim()) d[t.id] = t.value; });
      if (Object.keys(d).length) st.draft[cur] = d; else delete st.draft[cur];
      trim(st.y, 40); trim(st.draft, 20); save();
    }
    function enter(tab, path) {
      const h = hashNow();
      const tabKey = $('.tabbar a.active') ? $('.tabbar a.active').dataset.tab : tab;
      // hướng chuyển: khác tab = hiện dần; cùng tab sâu hơn = trượt vào; nông hơn = trượt ra
      let dir = 'fade';
      if (cur && tabKey === curTab) dir = depth(h) > depth(cur) ? 'in' : depth(h) < depth(cur) ? 'out' : 'fade';
      if (!cur) dir = '';
      st.tabs[tabKey] = h; st.last = h;
      // mở lại đúng chỗ cũ: chỉ khi quay lại trang đã xem (nút tab, nút quay lại), không khi đi tiếp
      const y = pending === 'restore' || dir === 'out' || dir === 'fade' ? (st.y[h] || 0) : 0;
      pending = null;
      // mục đóng/mở
      $$('details', app).forEach((d, i) => {
        const k = h + '|' + i;
        if (k in st.open) d.open = st.open[k];
        d.addEventListener('toggle', () => { st.open[k] = d.open; trim(st.open, 200); save(); });
      });
      const dr = st.draft[h];
      if (dr) Object.entries(dr).forEach(([id, v]) => { const t = document.getElementById(id); if (t && !t.value) t.value = v; });
      cur = h; curTab = tabKey; save();
      window.scrollTo(0, y);
      if (dir && !reduce.matches) {
        app.classList.remove('pg-fade', 'pg-in', 'pg-out');
        void app.offsetWidth;
        app.classList.add('pg-' + dir);
      }
    }
    app.addEventListener('animationend', (e) => { if (e.target === app) app.classList.remove('pg-fade', 'pg-in', 'pg-out'); });
    // bấm tab: về đúng trang con đã mở của tab đó; bấm tab đang mở thì về đầu tab
    function tabClick(e) {
      const a = e.target.closest('.tabbar a'); if (!a) return;
      e.preventDefault();
      const t = a.dataset.tab, root = a.getAttribute('href');
      if (a.classList.contains('active')) {
        if (hashNow() === root) { window.scrollTo({ top: 0, behavior: reduce.matches ? 'auto' : 'smooth' }); return; }
        delete st.y[root]; location.hash = root; return;
      }
      pending = 'restore';
      location.hash = st.tabs[t] || root;
    }
    window.addEventListener('popstate', () => { pending = 'restore'; });
    // mở app không kèm trang: về trang lần trước
    function start() { if (!location.hash && st.last && st.last !== '#/') history.replaceState(null, '', st.last); }
    window.addEventListener('pagehide', leave);
    return { leave, enter, tabClick, start };
  })();
  // dòng phụ dưới tiêu đề tối đa 1 câu; phần còn lại vào mục "Cách dùng" bấm mới mở
  // v3.6.0 tiêu đề trang chữ Hán (khớp chữ trên thanh tab, để mỗi ngày đọc thêm vài chữ)
  const PAGE_ZH = { 'Ôn tập': '複習', 'Từ vựng': '詞彙', 'Ngữ pháp': '語法', 'Luyện nghe': '聽力', 'Cài đặt': '設定', 'Tiến độ': '進度',
    'Giáo trình 當代中文課程': '課本', 'Kho từ TOCFL': '詞庫', 'Kho từ chính thức TOCFL': '詞庫', 'Luyện liên từ': '連接詞', 'Tra từ · phân tích câu': '查詞',
    'Đọc hiểu kiểu TOCFL': '閱讀', 'Luyện nói theo': '口說', 'Thi thử TOCFL thích ứng': '模擬考', 'Kết quả thi thử': '成績' };
  function pageTitle() {
    const h = $(':scope > h1', app); if (!h || h.classList.contains('pt') || h.classList.contains('zh')) return;
    const t = h.textContent.trim();
    const home = /^#?\/?$/.test(location.hash.replace(/\?.*$/, ''));
    const zh = home ? '今日' : PAGE_ZH[t]; if (!zh) return;
    h.className = 'pt'; h.innerHTML = `<span class="pt-zh">${zh}</span><span class="pt-vi">${esc(t)}</span>`;
  }
  function tidyPage() {
    pageTitle();
    $$(':scope > p.sub', app).forEach((p) => {
      if (p.textContent.length < 110) return;
      const nodes = Array.from(p.childNodes);
      let cut = -1, at = -1;
      for (let i = 0; i < nodes.length && cut < 0; i++) {
        const n = nodes[i];
        if (n.nodeType !== 3) continue;
        const m = /[.](\s)/.exec(n.nodeValue.slice(20));
        if (m) { cut = i; at = 20 + m.index + 1; }
      }
      if (cut < 0) return;
      const n = nodes[cut];
      const rest = document.createElement('p');
      rest.appendChild(document.createTextNode(n.nodeValue.slice(at).trimStart()));
      n.nodeValue = n.nodeValue.slice(0, at);
      nodes.slice(cut + 1).forEach((x) => rest.appendChild(x));
      const d = document.createElement('details');
      d.className = 'howto';
      d.innerHTML = `<summary>${ic('next')}<span>Cách dùng</span></summary>`;
      d.appendChild(rest);
      p.after(d);
    });
  }

  /* ---------- Hôm nay ---------- */
  function viewHome() {
    const t = today();
    const plan = planFor(t);
    const tasks = tasksFor(plan);
    const rec = dayRec(t);
    const due = dueItems();
    const weak = Object.values(S.items).filter((i) => i.status === 'chua_vung').length;
    const toExam = diffDays(t, EXAM_DATE);
    const done = tasks.filter((x) => rec.tasks[x.key]).length;

    let head = '';
    if (plan.type === 'pre') head = 'Trước khi vào lịch chính (bắt đầu ' + fmtDate(START_DATE) + ')';
    else if (plan.type === 'mock') head = 'Chủ nhật: thi thử tuần';
    else head = (DATA.themeById[plan.theme] || {}).title_vi || '';

    app.innerHTML = `
      <h1>${esc(fmtDate(t))}</h1>
      <p class="sub">${esc(head)}${plan.phase ? ' · Giai đoạn: ' + esc(plan.phase.name_vi) : ''}</p>
      <div class="stats">
        <a class="stat ${due.length ? 'hot' : ''} plain" href="#/review"><b>${due.length}</b><span>cần ôn hôm nay</span></a>
        <div class="stat"><b>${streak()}</b><span>ngày liên tiếp</span></div>
        <div class="stat"><b>${toExam > 0 ? toExam : '—'}</b><span>ngày tới kỳ thi</span></div>
      </div>
      <a class="card row plain" href="#/progress"><span class="grow">Trình độ: <b>${esc(LV_NAME[computeLevels().overall])}</b> <span class="note">· mục tiêu B1</span></span><span class="go">${ic('next')}</span></a>
      ${weak ? `<a class="card row plain" href="#/progress">
        ${stBadge('chua_vung')}<span class="grow">${weak} mục cần chú ý. Xem ghi chú lỗi</span><span class="go">${ic('next')}</span></a>` : ''}
      <div class="quick2">
        <a class="card plain qk" href="#/review?n=5"><span class="qk-zh no-tone">二</span><span><b>Chỉ 2 phút</b><br><span class="note">Ôn 5 thẻ, xong là nghỉ</span></span></a>
        <a class="card plain qk" href="#/speed"><span class="qk-zh no-tone">速</span><span><b>60 giây tốc độ</b><br><span class="note">${S.speed && S.speed.best ? 'Kỷ lục ' + S.speed.best + ' từ' : 'Đoán nghĩa thật nhanh'}</span></span></a>
      </div>
      ${FAMILY ? '' : `<a class="card row plain" href="games/"><span class="qk-zh no-tone">遊</span><span class="grow"><b>Chơi tiếng Trung</b><br><span class="note">12 trò: thanh điệu, xếp câu, lật cặp, nghe chọn chữ, lượng từ, điền ngữ pháp, nối chữ, nghe số, trái nghĩa đồng nghĩa, ghép bộ thủ, học bộ thủ, một ngày ở Đài Bắc</span></span><span class="go">${ic('next')}</span></a>`}
      <div class="card row space">
        <span class="grow"><b>${rec.lite ? 'Đang ở chế độ 5 phút' : 'Hôm nay mệt hay bận?'}</b><br><span class="note">${rec.lite ? 'Chỉ 3 việc nhỏ. Làm xong vẫn tính là học.' : 'Chế độ 5 phút: ôn ' + LITE_REVIEW + ' thẻ, học ' + LITE_WORDS + ' từ, làm 1 câu.'}</span></span>
        <button class="btn small ${rec.lite ? '' : 'primary'}" id="b-lite">${rec.lite ? 'Học đủ 2 giờ' : 'Bật 5 phút'}</button>
      </div>
      <h2>Việc hôm nay · ${done}/${tasks.length}</h2>
      <div class="progress-line"><i style="width:${tasks.length ? (done / tasks.length) * 100 : 0}%"></i></div>
      ${tasks.map((x) => `
        <div class="card task ${rec.tasks[x.key] ? 'done' : ''}">
          <button class="check" data-key="${esc(x.key)}" aria-label="Đánh dấu xong">${rec.tasks[x.key] ? ic('ok') : ''}</button>
          <${x.href ? `a class="grow t-body plain" href="${x.href}"` : 'div class="grow t-body"'}>
            <span class="t-title">${esc(x.title_vi)}</span>
            ${x.extra ? `<span class="t-extra">${esc(x.extra)}</span>` : ''}
            <span class="t-detail">${esc(x.detail_vi)}</span>
          </${x.href ? 'a' : 'div'}>
          <span class="mins">${x.minutes} phút</span>
          ${rec.tasks[x.key] ? `<span class="seal-hao no-tone${rec.stamped && rec.stamped[x.key] ? '' : ' new'}" data-k="${esc(x.key)}" aria-hidden="true">好</span>` : ''}
        </div>`).join('')}
      <a class="card row plain" href="#/conj/mix?n=5">
        <span class="grow"><b>Thêm 5 câu liên từ</b> <span class="note">· khoảng 3 phút</span></span><span class="go">${ic('next')}</span></a>
      ${plan.phase ? `<h2>Mục tiêu giai đoạn</h2><div class="card"><ul class="notes">${plan.phase.goals_vi.map((g) => '<li>' + esc(g) + '</li>').join('')}</ul></div>` : ''}
    `;
    $('#b-lite').addEventListener('click', () => { rec.lite = !rec.lite; save(); viewHome(); });
    $$('.check', app).forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.key;
      markTask(k, !rec.tasks[k]);
      if (!rec.tasks[k] && rec.stamped) delete rec.stamped[k];
      viewHome();
    }));
    stampNew(rec);
  }

  /* v3.9.5 Đóng dấu 好: việc vừa xong được đóng con dấu đỏ (một lần), kèm tiếng "cạch" và rung nhẹ. */
  function stampNew(rec) {
    const fresh = $$('.seal-hao.new', app);
    if (!fresh.length) return;
    rec.stamped = rec.stamped || {};
    fresh.forEach((el, i) => {
      rec.stamped[el.dataset.k] = true;
      setTimeout(() => { el.classList.add('go'); setTimeout(stampSound, 260); }, 250 + i * 450);
    });
    save();
  }
  function stampSound() {
    try { navigator.vibrate && navigator.vibrate(30); } catch (e) { /* bỏ qua */ }
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      const a = stampSound.ac || (stampSound.ac = new AC()); if (a.state === 'suspended') a.resume();
      const t = a.currentTime + .01;
      const o = a.createOscillator(), g = a.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(180, t); o.frequency.exponentialRampToValueAtTime(60, t + .12);
      g.gain.setValueAtTime(.4, t); g.gain.exponentialRampToValueAtTime(.001, t + .18);
      o.connect(g).connect(a.destination); o.start(t); o.stop(t + .2);
      const n = Math.floor(a.sampleRate * .05), bf = a.createBuffer(1, n, a.sampleRate), d = bf.getChannelData(0);
      for (let k = 0; k < n; k++) d[k] = (Math.random() * 2 - 1) * Math.pow(1 - k / n, 3);
      const sr = a.createBufferSource(), f = a.createBiquadFilter(), g2 = a.createGain();
      f.type = 'bandpass'; f.frequency.value = 2400; g2.gain.value = .5;
      sr.buffer = bf; sr.connect(f).connect(g2).connect(a.destination); sr.start(t);
    } catch (e) { /* bỏ qua */ }
  }

  /* ---------- bộ thẻ dùng chung ---------- */
  function cardFace(it) {
    if (it.kind === 'grammar') {
      const set = it.writing_set_id && DATA.setById[it.writing_set_id];
      const last = (it.notes || []).slice(-3);
      const gp = DATA.gpById[it.id];
      const cjs = !gp && DATA.cjByItem[it.id];
      if (cjs) {
        return {
          front: `<div class="glabel">${esc(it.label)}</div><div class="hint">Tự đặt 1 câu với cặp liên từ này rồi chạm để xem ghi chú</div>`,
          back: `<div class="glabel">${esc(it.label)}</div>${cjs.map((c) => `<p class="zh sz-s mt-3 mb-1">${esc(c.pair)}</p><p class="note ta-l">${esc(c.explain_vi)}</p>
            <div class="ex"><div class="zh">${esc(c.example.zh)}</div><div class="note">${esc(c.example.vi)}</div></div>`).join('')}
            ${last.length ? `<ul class="notes ta-l">${last.map((n) => `<li>${esc(n.date)}: ${esc(n.issue_vi)}</li>`).join('')}</ul>` : ''}
            <p><a href="#/conj/${cjs[0].id}">Luyện cặp này ${ic('next')}</a></p>`
        };
      }
      return {
        front: `<div class="glabel">${esc(it.label)}</div><div class="hint">Nhớ lại quy tắc, tự đặt 1 câu đúng rồi chạm để xem ghi chú</div>`,
        back: `<div class="glabel">${esc(it.label)}</div>
          ${gp ? `<p class="zh sz-s mt-3 mb-1">${esc(gp.pattern)}</p><p class="note ta-l">${esc(gp.explain_vi)}</p>
            <div class="ex"><div class="zh">${esc(gp.examples[0].zh)}</div><div class="py-line">${esc(gp.examples[0].pinyin)}</div><div class="note">${esc(gp.examples[0].vi)}</div></div>` : ''}
          ${last.length ? `<ul class="notes ta-l">${last.map((n) => `<li>${esc(n.date)}: ${esc(n.issue_vi)}</li>`).join('')}</ul>` : ''}
          ${set ? `<p><a href="#/write/${set.id}">Làm bộ bài viết ${esc(set.id)} ${ic('next')}</a></p>` : ''}`
      };
    }
    const w = wordInfo(it.id);
    return {
      front: `<div class="big">${esc(w.hanzi)}</div><div class="hint">Đoán pinyin và nghĩa, rồi chạm để lật</div>`,
      back: `<div class="big">${esc(w.hanzi)}</div>
        <div class="py">${esc(w.pinyin)}</div>
        ${w.meaning ? `<div class="mean">${esc(w.meaning)}</div>` : `<p><a href="https://translate.google.com/?sl=zh-TW&tl=vi&text=${encodeURIComponent(w.hanzi)}" target="_blank" rel="noopener">Tra nghĩa ${ic('next')}</a></p>`}
        ${w.hanviet ? `<div class="hv">Hán Việt: ${esc(w.hanviet)}${w.pos ? ' · ' + esc(w.pos) : ''}</div>` : ''}
        ${w.ex && w.ex.zh ? `<div class="ex"><div class="zh">${esc(w.ex.zh)}</div>${w.ex.pinyin ? `<div class="py-line">${esc(w.ex.pinyin)}</div>` : ''}${w.ex.vi ? `<div class="note">${esc(w.ex.vi)}</div>` : ''}</div>` : ''}
        <div class="row jc mt-3"><button class="btn small" data-say="${esc(w.hanzi)}">${ic('vol')} Nghe</button>${w.ex && w.ex.zh ? `<button class="btn small" data-say="${esc(w.ex.zh)}">${ic('vol')} Câu ví dụ</button>` : ''}</div>`
    };
  }

  /* Trắc nghiệm đọc chữ: nhìn chữ Hán, chọn nghĩa hoặc pinyin đúng trong 4 đáp án */
  function allWordInfos() {
    const out = DATA.vocab.words.map((w) => ({ hanzi: w.hanzi, pinyin: w.pinyin, meaning: w.meaning_vi }));
    Object.values(DATA.extra_words.words).concat(Object.values(S.custom)).forEach((x) => {
      if (x.meaning_vi) out.push({ hanzi: x.hanzi, pinyin: x.pinyin, meaning: x.meaning_vi });
    });
    return out;
  }
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function makeQuestion(it, idx) {
    const w = wordInfo(it.id);
    if (!w.meaning) return null;
    const askPinyin = S.settings.pinyin && !!w.pinyin && idx % 2 === 1;
    const field = askPinyin ? 'pinyin' : 'meaning';
    const pool = shuffle(allWordInfos().filter((x) => x.hanzi !== w.hanzi && x[field] && x[field] !== w[field]));
    const wrong = [];
    pool.forEach((x) => { if (wrong.length < 3 && !wrong.includes(x[field])) wrong.push(x[field]); });
    const options = shuffle(wrong.concat([w[field]]));
    return { field, options, answer: options.indexOf(w[field]) };
  }

  /* mode: 'review' (chấm SRS), 'learn' (học mới), 'quiz' (kiểm tra Chủ nhật) */
  function runDeck(title, sub, ids, mode, onFinish) {
    let i = 0;
    let flipped = false;
    let right = 0;
    const wrongList = [];
    let qz = null;      // câu trắc nghiệm của thẻ hiện tại
    let picked = null;  // đáp án đã chọn
    function draw() {
      if (i >= ids.length) {
        app.innerHTML = `<h1>${esc(title)}</h1>
          <div class="empty"><div class="big ok">${ic('done')}</div><p>Xong ${ids.length} thẻ${mode !== 'learn' ? ` · nhớ ${right}/${ids.length}` : ''}.</p>
          ${wrongList.length ? `<p class="note">Cần ôn lại ngày mai: <span class="zh">${wrongList.map(esc).join('、')}</span></p>` : ''}
          <div class="btns"><a class="btn primary" href="#/">Về Hôm nay</a></div></div>`;
        if (onFinish) onFinish(right, ids.length);
        if (window.RW && ids.length) {
          const got = mode === 'learn' ? ids.length : right;
          RW.celebrate(got, ids.length, mode === 'learn' ? 'Học xong ' + ids.length + ' từ mới!' : 'Xong bộ thẻ!',
            mode === 'learn' ? 'Chuỗi ' + streak() + ' ngày' : 'Nhớ ' + right + '/' + ids.length + ' · chuỗi ' + streak() + ' ngày');
        }
        return;
      }
      const it = S.items[ids[i]];
      const face = cardFace(it);
      if (mode !== 'learn' && it.kind === 'vocab' && S.settings.quiz !== false) {
        if (!qz) qz = makeQuestion(it, i);
        if (qz) return drawQuiz(it, face);
      }
      app.innerHTML = `
        <div class="row space"><h1>${esc(title)}</h1>${stBadge(it.status)}</div>
        <p class="sub">${esc(sub)} · thẻ ${i + 1}/${ids.length}</p>
        <div class="progress-line"><i style="width:${(i / ids.length) * 100}%"></i></div>
        <div class="flash" id="flash">${flipped ? face.back : face.front}</div>
        <div class="btns">${flipped
          ? (mode === 'learn' && it.status === 'chua_hoc'
            ? `<button class="btn primary" id="b-next">Đã học, thẻ tiếp ${ic('next')}</button>`
            : `<button class="btn bad" id="b-wrong">${ic('bad')} Quên</button><button class="btn ok" id="b-right">${ic('ok')} Nhớ</button>`)
          : `<button class="btn primary" id="b-flip">Lật thẻ</button>`}</div>`;
      $('#flash').addEventListener('click', (e) => {
        const say = e.target.closest('[data-say]');
        if (say) { e.stopPropagation(); speak([{ text: say.dataset.say }]); return; }
        if (e.target.closest('a')) return;
        if (!flipped) { flipped = true; draw(); }
      });
      const f = $('#b-flip'); if (f) f.addEventListener('click', () => { flipped = true; draw(); });
      const n = $('#b-next'); if (n) n.addEventListener('click', () => { firstLearn(it); save(); next(); });
      const r = $('#b-right'); if (r) r.addEventListener('click', () => { if (!firstLearn(it)) gradeCorrect(it); right++; save(); next(); });
      const w = $('#b-wrong'); if (w) w.addEventListener('click', () => {
        firstLearn(it);
        gradeWrong(it, mode === 'quiz' ? 'test' : 'lesson', mode === 'quiz' ? 'Sai khi kiểm tra từ Chủ nhật' : 'Quên khi ôn thẻ');
        wrongList.push(it.kind === 'grammar' ? it.label : wordInfo(it.id).hanzi);
        save(); next();
      });
    }
    function drawQuiz(it, face) {
      const w = wordInfo(it.id);
      const done = picked !== null;
      app.innerHTML = `
        <div class="row space"><h1>${esc(title)}</h1>${stBadge(it.status)}</div>
        <p class="sub">${esc(sub)} · thẻ ${i + 1}/${ids.length}</p>
        <div class="progress-line"><i style="width:${(i / ids.length) * 100}%"></i></div>
        <div class="flash flash-static" id="flash">${done ? face.back : `<div class="big">${esc(w.hanzi)}</div><div class="hint">${qz.field === 'pinyin' ? 'Chữ này đọc là gì?' : 'Chữ này nghĩa là gì?'}</div>`}</div>
        <div class="opts">${qz.options.map((o, oi) => {
          let cls = '';
          if (done) cls = oi === qz.answer ? 'right' : oi === picked ? 'wrong' : '';
          return `<button class="opt f-ui" data-o="${oi}" ${done ? 'disabled' : ''} ${cls ? `data-c="${cls}"` : ''}>${esc(o)}</button>`;
        }).join('')}</div>
        ${done ? `<div class="btns"><button class="btn primary" id="b-next">${picked === qz.answer ? ic('ok') + ' Đúng' : ic('bad') + ' Sai'} · Thẻ tiếp ${ic('next')}</button></div>` : '<div class="btns"><button class="btn small" id="b-skip">Không biết</button></div>'}`;
      $$('.opt[data-c]', app).forEach((b) => b.classList.add(b.dataset.c));
      $('#flash').addEventListener('click', (e) => {
        const say = e.target.closest('[data-say]');
        if (say) speak([{ text: say.dataset.say }]);
      });
      const choose = (oi) => {
        picked = oi;
        firstLearn(it);
        if (oi === qz.answer) { if (!(it.wrong_count > 0)) markMastered(it); else gradeCorrect(it); right++; } else {
          gradeWrong(it, mode === 'quiz' ? 'test' : 'lesson', (oi < 0 ? 'Không nhận ra chữ' : 'Chọn nhầm "' + qz.options[oi] + '"') + (qz.field === 'pinyin' ? ' (pinyin)' : ' (nghĩa)'));
          wrongList.push(w.hanzi);
        }
        save(); draw();
      };
      if (!done) {
        $$('.opt', app).forEach((b) => b.addEventListener('click', () => choose(Number(b.dataset.o))));
        $('#b-skip').addEventListener('click', () => { choose(-1); });
      } else {
        $('#b-next').addEventListener('click', next);
      }
    }
    function next() { i++; flipped = false; qz = null; picked = null; draw(); }
    draw();
  }

  /* ---------- Ôn tập ---------- */
  function viewReview(parts, q) {
    const due = dueItems();
    const mini = q && Number(q.get('n'));
    if (mini) {
      // "Chỉ 2 phút": thẻ đến hạn trước, thiếu thì lấy từ đã học lâu chưa gặp
      const ids = due.slice(0, mini).map((x) => x.id);
      if (ids.length < mini) {
        Object.values(S.items).filter((x) => x.status !== 'chua_hoc' && !ids.includes(x.id) && (x.kind === 'grammar' || wordInfo(x.id).meaning))
          .sort((a, b) => String(a.last_seen || '').localeCompare(String(b.last_seen || ''))).slice(0, mini - ids.length).forEach((x) => ids.push(x.id));
      }
      if (ids.length < mini) shuffle(DATA.vocab.words.map((w) => w.id).filter((id) => !ids.includes(id))).slice(0, mini - ids.length).forEach((id) => ids.push(id));
      runDeck('Chỉ 2 phút', 'Ôn ' + ids.length + ' thẻ rồi nghỉ. Muốn học tiếp thì cứ học.', ids, 'review', null);
      return;
    }
    if (!due.length) {
      app.innerHTML = `<h1>Ôn tập</h1><div class="empty"><div class="big ok">${ic('ok')}</div><p>Hôm nay không còn thẻ nào đến hạn.</p>
        <p class="note">Thẻ mới sẽ đến hạn sau khi bạn học từ mới ở mục Từ vựng.</p>
        <div class="btns"><a class="btn" href="#/vocab">Học từ mới</a></div></div>`;
      if (dayRec(today()).tasks.review !== true && Object.values(S.items).some((x) => x.last_seen === today())) markTask('review');
      return;
    }
    const lite = isLite(today());
    const list = lite ? due.slice(0, LITE_REVIEW) : due;
    runDeck('Ôn tập', lite ? 'Chế độ 5 phút · ' + list.length + '/' + due.length + ' thẻ' : 'Mục "chưa vững" lên trước', list.map((x) => x.id), 'review', () => markTask('review'));
  }

  /* v3.9.6 60 giây tốc độ: nhìn chữ Hán, chọn nghĩa đúng nhanh nhất có thể.
     v5.2.2 (luật của người dùng): mỗi câu đúng +5 giây; từ sai hỏi lại sau 3 câu và đứng đầu ván sau cho tới khi đúng;
     từ đúng nghỉ 3 ngày mới gặp lại. S.speed.seen[chữ Hán] = [ngày, 1 đúng | 0 sai, giờ máy] (đồng bộ qua gist).
     Thứ tự hỏi: từ sai → từ của bạn (đang học + bộ chủ đề) → kho TOCFL cấp 1 → 4, mỗi nhóm xáo trộn. */
  const SPEED_REST = 3, SPEED_BONUS = 5, SPEED_START = 60;
  function speedSeen() {
    S.speed = S.speed || { best: 0, runs: 0 };
    const seen = (S.speed.seen = S.speed.seen || {}), t = today();
    Object.keys(seen).forEach((k) => { if (seen[k][1] && diffDays(seen[k][0], t) >= SPEED_REST) delete seen[k]; }); // nghỉ đủ 3 ngày: thành từ mới
    return seen;
  }
  function speedPool() {
    const out = [], have = new Set();
    const add = (hz, meaning, tier) => {
      hz = String(hz || '').trim();
      if (!hz || !meaning || have.has(hz)) return;
      have.add(hz); out.push({ k: hz, hanzi: hz, meaning, tier });
    };
    Object.values(S.items).forEach((x) => { if (x.kind === 'vocab' && x.status !== 'chua_hoc') { const w = wordInfo(x.id); add(w.hanzi, w.meaning, 0); } });
    DATA.vocab.words.forEach((w) => add(w.hanzi, w.meaning_vi, 0));
    if (DATA.tbcl) DATA.tbcl.words.forEach((r) => add(bankForms(r[1])[0], bankMeaning(r), r[3]));
    return out;
  }
  function viewSpeed() {
    const pool = speedPool(), tiers = {};
    pool.forEach((w) => (tiers[w.tier] = tiers[w.tier] || []).push(w));
    const isWrong = (seen, w) => seen[w.k] && !seen[w.k][1];
    function order(seen) {
      const wrong = [], fresh = {};
      pool.forEach((w) => { if (isWrong(seen, w)) wrong.push(w); else if (!seen[w.k]) (fresh[w.tier] = fresh[w.tier] || []).push(w); });
      return shuffle(wrong).concat(...Object.keys(fresh).sort().map((t) => shuffle(fresh[t])));
    }
    // 3 nghĩa nhiễu cùng nhóm, không trùng nghĩa (kể cả trùng vế đầu như "thích" / "thích; yêu")
    const head = (m) => String(m).split(/[,;，；(（]/)[0].trim().toLowerCase();
    function others(w) {
      const src = (tiers[w.tier] || []).length >= 12 ? tiers[w.tier] : pool, out = [], hw = head(w.meaning);
      for (let i = 0; i < 300 && out.length < 3; i++) {
        const x = src[Math.floor(Math.random() * src.length)];
        if (x.k === w.k || x.meaning === w.meaning || head(x.meaning) === hw || out.some((o) => o.k === x.k || o.meaning === x.meaning)) continue;
        out.push(x);
      }
      return out;
    }
    const intro = () => {
      const seen = speedSeen(), wrongN = pool.filter((w) => isWrong(seen, w)).length;
      app.innerHTML = `<h1>60 giây tốc độ</h1>
        <p class="sub">Nhìn chữ Hán, chọn nghĩa đúng. Mỗi câu đúng được cộng ${SPEED_BONUS} giây. Từ sai sẽ hỏi lại, từ đúng ${SPEED_REST} ngày sau mới gặp lại.</p>
        <div class="card ta-c"><div class="sp-best">${S.speed.best ? `Kỷ lục: <b>${S.speed.best}</b> từ` : 'Chưa có kỷ lục'}</div>
        ${wrongN ? `<p class="note">${wrongN} từ sai lần trước sẽ được hỏi trước.</p>` : ''}
        <div class="btns jc"><button class="btn primary" id="sp-go">Bắt đầu</button></div></div>`;
      $('#sp-go').addEventListener('click', play);
    };
    function play() {
      const seen = speedSeen(), queue = order(seen), miss = [], t0 = Date.now();
      let score = 0, n = 0, lock = false, end = t0 + SPEED_START * 1000;
      app.innerHTML = `<div class="sp-top"><span class="sp-time"><b id="sp-s">${SPEED_START}</b> giây</span><span class="sp-score">Đúng <b id="sp-n">0</b></span></div>
        <div class="sp-bar"><i id="sp-bar"></i></div>
        <div class="card sp-card"><div class="zh sp-hz" id="sp-hz"></div></div><div class="opts" id="sp-opts"></div>`;
      const bar = $('#sp-bar'), sec = $('#sp-s');
      const draw = () => {
        const left = Math.max(0, (end - Date.now()) / 1000);
        sec.textContent = Math.ceil(left);
        bar.style.transform = `scaleX(${Math.min(1, left / SPEED_START)})`;
        return left;
      };
      const tick = setInterval(() => { if (draw() <= 0) finish(); }, 100);
      practiceCleanup = () => { clearInterval(tick); save(); }; // rời trang giữa chừng vẫn giữ các từ đã trả lời
      function bonus() {
        end += SPEED_BONUS * 1000; draw();
        const p = document.createElement('span');
        p.className = 'sp-plus'; p.textContent = '+' + SPEED_BONUS + ' giây';
        $('.sp-time').appendChild(p); setTimeout(() => p.remove(), 900);
      }
      function next() {
        if (!$('#sp-hz')) return;
        const w = queue.shift();
        if (!w) { finish(true); return; }
        const opts = shuffle([w].concat(others(w)));
        $('#sp-hz').textContent = w.hanzi;
        $('#sp-opts').innerHTML = opts.map((o) => `<button class="opt" data-ok="${o.k === w.k ? 1 : 0}">${esc(o.meaning)}</button>`).join('');
        lock = false;
        $$('#sp-opts .opt').forEach((b) => b.addEventListener('click', () => {
          if (lock || Date.now() >= end) return; lock = true; n++;
          const ok = b.dataset.ok === '1';
          b.classList.add(ok ? 'right' : 'wrong');
          seen[w.k] = [today(), ok ? 1 : 0, Date.now()];
          if (n % 5 === 0) save();
          if (ok) { score++; $('#sp-n').textContent = score; bonus(); setTimeout(next, 180); return; }
          if (!miss.includes(w)) miss.push(w);
          queue.splice(Math.min(3, queue.length), 0, w); // sai: hỏi lại sau 3 câu
          $('#sp-opts .opt[data-ok="1"]').classList.add('right'); setTimeout(next, 600);
        }));
      }
      function finish(out) {
        clearInterval(tick); practiceCleanup = null;
        const prev = S.speed.best || 0, rec = score > prev;
        if (rec) S.speed.best = score;
        S.speed.runs = (S.speed.runs || 0) + 1; S.speed.last = score; save();
        const secs = Math.round((Date.now() - t0) / 1000);
        const again = miss.filter((w) => isWrong(seen, w)).map((w) => w.hanzi);
        app.innerHTML = `<h1>60 giây tốc độ</h1><div class="card ta-c"><div class="sp-res"><b>${score}</b> từ đúng</div>
          <p class="note">${n} câu trong ${secs} giây · ${rec ? (prev ? 'Phá kỷ lục cũ ' + prev + '!' : 'Kỷ lục đầu tiên!') : 'Kỷ lục: ' + S.speed.best}</p>
          ${again.length ? `<p class="note">Sẽ hỏi lại: <span class="zh">${again.map(esc).join('、')}</span></p>` : ''}
          ${out ? `<p class="note">Đã hỏi hết từ. Từ đúng sẽ quay lại sau ${SPEED_REST} ngày.</p>` : ''}
          <div class="btns jc"><button class="btn primary" id="sp-again">Chơi lại</button><a class="btn" href="#/">Về Hôm nay</a></div></div>`;
        $('#sp-again').addEventListener('click', play);
        if (rec && window.RW) RW.celebrate(score, Math.max(score, n), 'Kỷ lục mới!', prev ? 'Hơn kỷ lục cũ ' + (score - prev) + ' từ.' : 'Lần sau thử vượt con số này nhé.');
      }
      next();
    }
    intro();
  }

  function viewQuiz(parts, q) {
    const themes = (parts[0] || '').split(',').filter((t) => DATA.themeById[t]);
    let ids = [];
    themes.forEach((t) => DATA.themeById[t].word_ids.forEach((id) => ids.push(id)));
    if (!ids.length) { viewReview(); return; }
    const n = Number(q.get('n')) || 0;
    if (n) ids = shuffle(ids).slice(0, n);
    runDeck('Kiểm tra từ của tuần', ids.length + ' từ', ids, 'quiz', () => markTask('mock_vocab'));
  }

  /* ---------- Từ vựng ---------- */
  function viewVocab(parts, q) {
    if (parts[0] && DATA.themeById[parts[0]]) return viewTheme(DATA.themeById[parts[0]], q);
    const plan = planFor(today());
    const special = Object.values(S.items).filter((x) => x.kind === 'vocab' && !DATA.wordById[x.id]);
    app.innerHTML = `
      <h1>Từ vựng</h1>
      <p class="sub">${DATA.vocab.words.length} từ theo ${DATA.vocab.themes.length} chủ đề · ${esc(DATA.vocab.script)}. ${esc(DATA.vocab.pinyin_note)}</p>
      <a class="card row plain" href="#/bank">
        <span class="grow"><b>Kho từ chính thức TOCFL</b><br><span class="note">${DATA.tbcl.words.length} từ cấp 1–7 (A1–C2) · đã biết ${bankStats().known}. Đánh dấu từ đã biết, thêm từ chưa biết vào ôn tập</span></span><span class="go">${ic('next')}</span></a>
      <a class="card row plain" href="#/book">
        <span class="grow"><b>Giáo trình 當代中文課程</b><br><span class="note">Từ mới theo từng bài của quyển 1, 2 và 3, có nghĩa tiếng Việt, học bằng thẻ, nghe file của sách</span></span><span class="go">${ic('next')}</span></a>
      <a class="card row plain" href="#/lookup">
        <span class="grow"><b>Tra từ · phân tích câu</b><br><span class="note">Dán câu bất kỳ để tách từ, xem pinyin, Hán Việt, nghĩa, cấp TOCFL. Hoặc bật nút 查 rồi chạm vào chữ ở bất cứ trang nào</span></span><span class="go">${ic('next')}</span></a>
      <div class="list">
        ${DATA.vocab.themes.map((t) => {
          const its = t.word_ids.map((id) => S.items[id]).filter(Boolean);
          const learned = its.filter((x) => x.status !== 'chua_hoc').length;
          const weak = its.filter((x) => x.status === 'chua_vung').length;
          return `<a class="card" href="#/vocab/${t.id}">
            <div class="row space"><span class="zh">${esc(t.title_zh)}</span>${!FAMILY && plan.theme === t.id ? '<span class="badge moi">Hôm nay</span>' : ''}</div>
            <div class="row space"><span class="note">${esc(t.title_vi)}</span><span class="note">${learned}/${its.length}${weak ? ' · <b class="t-bad">' + weak + ' chưa vững</b>' : ''}</span></div>
          </a>`;
        }).join('')}
      </div>
      ${!OWNER ? '' : `<h2>Từ ngoài chủ đề (ngày 1, bài test, chat)</h2>
      <div class="card">${special.map((x) => {
        const w = wordInfo(x.id);
        return `<div class="row space li-row"><span><span class="zh sz-s">${esc(w.hanzi)}</span> <span class="py">${esc(w.pinyin)}</span> <span class="note">${esc(w.meaning)}</span></span>${stBadge(x.status)}</div>`;
      }).join('')}</div>`}`;
  }

  function viewTheme(t, q) {
    if (q.get('cards') === '1') {
      const n = Number(q.get('n')) || 0;
      let ids = t.word_ids;
      if (n) {
        const fresh = ids.filter((id) => S.items[id] && S.items[id].status === 'chua_hoc');
        ids = (fresh.length ? fresh : ids).slice(0, n);
      }
      runDeck(t.title_zh, t.title_vi, ids, 'learn', () => {
        if (planFor(today()).theme === t.id) markTask('new_vocab');
      });
      return;
    }
    app.innerHTML = `
      <a class="back" href="#/vocab">${ic('back')}<span>Từ vựng</span></a>
      <h1 class="zh">${esc(t.title_zh)}</h1>
      <p class="sub"><span class="py">${esc(t.title_pinyin)} · </span>${esc(t.title_vi)}</p>
      <div class="btns"><a class="btn primary" href="#/vocab/${t.id}?cards=1">Học bằng thẻ lật</a></div>
      ${t.word_ids.map((id) => {
        const w = DATA.wordById[id];
        const it = S.items[id];
        return `<div class="card">
          <div class="row space"><span><span class="zh sz-m">${esc(w.hanzi)}</span> <span class="py">${esc(w.pinyin)}</span></span>
          ${stBadge(it.status)}</div>
          <div>${esc(w.meaning_vi)} <span class="note">· ${esc(w.hanviet)} · ${esc(w.pos)} · ${w.tbcl_level ? 'TOCFL ' + TOC_LV[w.tbcl_level] : 'ngoài TOCFL'}</span></div>
          ${exRow(w.example.zh, w.example.pinyin, w.example.vi)}
        </div>`;
      }).join('')}`;
    $$('[data-say]', app).forEach((b) => b.addEventListener('click', () => speak([{ text: b.dataset.say }])));
  }

  /* ---------- Liên từ ---------- */
  const cjParts = (pair) => pair.split('…');
  function cjQuestions(pairs, n) {
    const all = DATA.conjunctions.pairs;
    const qs = [];
    pairs.forEach((c) => {
      c.fill.forEach((f) => {
        // câu một chỗ trống: đáp án nhiễu là liên từ đơn; câu hai chỗ trống: cặp liên từ khác
        const single = !c.pair.includes('…');
        let opts;
        if (c.options) opts = c.options.slice();
        else opts = [c.pair].concat(shuffle(all.filter((x) => x.id !== c.id && !x.options && x.pair.includes('…') !== single).map((x) => x.pair)).slice(0, 3));
        qs.push({ type: 'fill', c, zh: f.zh, vi: f.vi, answer: f.answer, options: shuffle(opts) });
      });
      c.match.forEach((m) => {
        const others = shuffle(all.filter((x) => x.id !== c.id).flatMap((x) => x.match.map((y) => y.b))).slice(0, 3);
        qs.push({ type: 'match', c, a: m.a, answer: m.b, options: shuffle(others.concat([m.b])) });
      });
    });
    const out = shuffle(qs);
    return n ? out.slice(0, n) : out;
  }
  function cjFilled(q) {
    if (q.type === 'match') return q.a + q.answer;
    const parts = q.answer.includes('…') ? cjParts(q.answer) : [q.answer];
    let k = 0;
    return q.zh.replace(/___/g, () => parts[Math.min(k++, parts.length - 1)].split('/')[0].trim()).replace(/\s+/g, '');
  }
  // Cấp độ: A1–B1 mở sẵn (người dùng đã qua A2, đang học cấp B1 = TOCFL 3). Cấp sau mở khi mọi cặp của cấp trước đã luyện
  // và ít nhất 70% không ở trạng thái "chưa vững". Có thể mở sớm bằng tay (S.conjOpen).
  const CJ_LV = ['A1', 'A2', 'B1', 'B2'];
  const cjOfLevel = (lv) => DATA.conjunctions.pairs.filter((c) => c.level === lv);
  function cjLevelStat(lv) {
    const its = cjOfLevel(lv).map((c) => S.items[c.item_id]).filter(Boolean);
    const done = its.filter((x) => x.status !== 'chua_hoc').length;
    const good = its.filter((x) => x.status !== 'chua_hoc' && x.status !== 'chua_vung').length;
    return { total: its.length, done, good };
  }
  function cjUnlocked(lv) {
    const i = CJ_LV.indexOf(lv);
    if (i <= 2 || (S.conjOpen || {})[lv]) return true;
    const prev = CJ_LV[i - 1];
    if (!cjUnlocked(prev)) return false;
    const st = cjLevelStat(prev);
    return st.done === st.total && st.good >= Math.ceil(st.total * 0.7);
  }
  function viewConj(parts, q) {
    const id = parts[0];
    if (id === 'mix' || DATA.cjById[id]) {
      const lv = q.get('lv');
      let pairs = id === 'mix' ? DATA.conjunctions.pairs.filter((c) => cjUnlocked(c.level) && (!lv || c.level === lv)) : [DATA.cjById[id]];
      // trộn: ưu tiên cấp cao nhất đã mở (2/3 số câu), còn lại ôn cấp dưới
      let qs;
      const n = Number(q.get('n')) || (id === 'mix' ? 10 : 0);
      if (id === 'mix' && !lv) {
        const top = CJ_LV.filter(cjUnlocked).pop();
        const hi = cjQuestions(pairs.filter((c) => c.level === top), Math.ceil(n * 2 / 3));
        qs = shuffle(hi.concat(cjQuestions(pairs.filter((c) => c.level !== top), n - hi.length)));
      } else qs = cjQuestions(pairs, n);
      return runConj(id === 'mix' ? 'Liên từ trộn' + (lv ? ' ' + lv : '') : DATA.cjById[id].pair, qs, id === 'mix' ? 'mix?n=' + n + (lv ? '&lv=' + lv : '') : id);
    }
    const lvSection = (lv) => {
      const open = cjUnlocked(lv);
      const st = cjLevelStat(lv);
      const head = `<h2 class="row space"><span>${esc(DATA.conjunctions.levels[lv])} ${open ? '' : ic('lock')}</span><span class="note">đã luyện ${st.done}/${st.total}</span></h2>`;
      if (!open) {
        const prev = CJ_LV[CJ_LV.indexOf(lv) - 1];
        return head + `<div class="card"><p class="note">Mở khi đã luyện hết ${prev} và ít nhất 70% không còn "chưa vững". Các cặp: <span class="zh">${cjOfLevel(lv).map((c) => esc(c.pair)).join('、')}</span></p>
          <div class="btns"><button class="btn small" data-open="${lv}">Mở sớm</button></div></div>`;
      }
      return head + `<div class="btns"><a class="btn small" href="#/conj/mix?n=10&lv=${lv}">Luyện 10 câu ${lv}</a></div>` + cjOfLevel(lv).map(pairCard).join('');
    };
    app.innerHTML = `
      <a class="back" href="#/write">${ic('back')}<span>Ngữ pháp</span></a>
      <h1>Luyện liên từ</h1>
      <p class="sub">${esc(DATA.conjunctions.note_vi)} Câu sai được ghi vào sổ và đưa vào ôn tập ngày mai.</p>
      <div class="btns"><a class="btn primary" href="#/conj/mix?n=10">Luyện 10 câu trộn</a><a class="btn" href="#/conj/mix?n=20">20 câu</a></div>
      ${CJ_LV.map(lvSection).join('')}`;
    $$('[data-say]', app).forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); speak([{ text: b.dataset.say }]); }));
    $$('[data-open]', app).forEach((b) => b.addEventListener('click', () => {
      S.conjOpen = S.conjOpen || {}; S.conjOpen[b.dataset.open] = true; save(); viewConj([], q);
    }));
  }
  function pairCard(c) {
        const it = S.items[c.item_id];
        return `<details class="card">
          <summary class="sum"><div class="row space"><span><span class="zh sz-s">${esc(c.pair)}</span> <span class="py">${esc(c.pinyin)}</span></span>
            ${it ? `${stBadge(it.status)}` : ''}</div>
            <div class="note">${esc(c.group_vi)}</div></summary>
          <p class="mt-2 mb-1">${esc(c.explain_vi)}</p>
          ${exRow(c.example.zh, '', c.example.vi)}
          ${it && (it.notes || []).length ? `<p class="note mb-0"><b>Lỗi của bạn:</b></p><ul class="notes">${it.notes.slice(-3).map((n) => `<li>${esc(n.date)}: ${esc(n.issue_vi)}</li>`).join('')}</ul>` : ''}
          <div class="btns"><a class="btn primary" href="#/conj/${c.id}">Luyện ${c.fill.length + c.match.length} câu</a></div>
        </details>`;
  }
  function runConj(title, qs, back) {
    let i = 0, picked = null, right = 0;
    const res = {}; // item_id -> { wrong: [...], ok: n }
    function draw() {
      if (i >= qs.length) {
        const wrongs = [];
        Object.keys(res).forEach((iid) => {
          const it = S.items[iid];
          if (!it) return;
          firstLearn(it);
          if (res[iid].wrong.length) { gradeWrong(it, 'lesson', res[iid].wrong[0]); wrongs.push(it.label.replace('Liên từ ', '')); }
          else if ((res[iid].ok || 0) >= 3) markMastered(it); else gradeCorrect(it);
        });
        save();
        app.innerHTML = `<h1>${esc(title)}</h1>
          <div class="empty"><div class="big">${right === qs.length ? ic('done') : ic('keep')}</div><p>Đúng ${right}/${qs.length} câu.</p>
          ${wrongs.length ? `<p class="note">Đã ghi vào sổ, ôn lại ngày mai: <span class="zh">${wrongs.map(esc).join('、')}</span></p>` : ''}
          <div class="btns"><a class="btn primary" href="#/conj/${back}">Làm lại</a><a class="btn" href="#/conj">Danh sách liên từ</a></div></div>`;
        return;
      }
      const qq = qs[i];
      const done = picked !== null;
      const ok = done && qq.options[picked] === qq.answer;
      const stem = qq.type === 'fill'
        ? esc(qq.zh).replace(/___/g, '<span class="blank">&nbsp;</span>')
        : esc(qq.a) + ' <span class="note">…</span>';
      app.innerHTML = `
        <a class="back" href="#/conj">${ic('back')}<span>Liên từ</span></a>
        <h1>${esc(title)}</h1>
        <p class="sub">${qq.type === 'fill' ? 'Chọn liên từ đúng cho chỗ trống' : 'Chọn vế sau đúng'} · câu ${i + 1}/${qs.length}</p>
        <div class="progress-line"><i style="width:${(i / qs.length) * 100}%"></i></div>
        <div class="flash flash-static"><div class="zh sz-s lh-zh">${done ? esc(cjFilled(qq)) : stem}</div>
          ${done ? `<div class="note mt-2">${esc(qq.vi || '')}</div><div class="row jc mt-2"><button class="btn small" id="b-say">${ic('vol')} Nghe câu</button></div>
            <p class="note ta-l mt-3"><b>${esc(qq.c.pair)}:</b> ${esc(qq.c.explain_vi)}</p>` : ''}</div>
        <div class="opts">${qq.options.map((o, oi) => {
          let cls = '';
          if (done) cls = o === qq.answer ? 'right' : oi === picked ? 'wrong' : '';
          return `<button class="opt ${cls}" data-o="${oi}" ${done ? 'disabled' : ''}>${esc(o)}</button>`;
        }).join('')}</div>
        ${done ? `<div class="btns"><button class="btn primary" id="b-next">${ok ? ic('ok') + ' Đúng' : ic('bad') + ' Sai'} · Câu tiếp ${ic('next')}</button></div>` : ''}`;
      if (!done) {
        $$('.opt', app).forEach((b) => b.addEventListener('click', () => {
          picked = Number(b.dataset.o);
          const r = res[qq.c.item_id] = res[qq.c.item_id] || { wrong: [] };
          if (qq.options[picked] === qq.answer) { right++; r.ok = (r.ok || 0) + 1; }
          else r.wrong.push(qq.type === 'fill'
            ? 'Liên từ: chọn ' + qq.options[picked] + ' thay vì ' + qq.answer + ' (' + cjFilled(qq) + ')'
            : 'Liên từ ' + qq.c.pair + ': ghép sai vế sau cho "' + qq.a + '"');
          draw();
        }));
      } else {
        $('#b-say').addEventListener('click', () => speak([{ text: cjFilled(qq) }]));
        $('#b-next').addEventListener('click', () => { i++; picked = null; draw(); });
      }
    }
    draw();
  }

  /* ---------- Kho từ TBCL ---------- */
  // S.bank[hanzi] = 'k' (đã biết). Từ thêm vào ôn tập là mục 'b-<hanzi>' trong S.items.
  function knownHanzi() {
    const set = new Set();
    Object.values(S.items).forEach((it) => {
      if (it.kind === 'vocab' && it.status !== 'chua_hoc') set.add(wordInfo(it.id).hanzi);
    });
    Object.keys(S.bank).forEach((h) => { if (S.bank[h] === 'k') { set.add(h); set.add(h.replace(/\d+$/, '')); } });
    return set;
  }
  // "本1", "多少2" → bỏ số phân nghĩa ở cuối
  // Cấp TBCL ↔ cấp TOCFL (v5.4.0, người dùng 2026-12-19: nạp đủ 7 cấp, ghi nhãn cấp TOCFL của từ)
  const TOC_LV = { 1: 'A1', 2: 'A2', 3: 'B1', 4: 'B2', 5: 'C1', 6: 'C2', 7: 'C2+' };
  const tocTag = (n) => (TOC_LV[n] ? `<span class="badge lvt lv${n}">TOCFL ${TOC_LV[n]}</span>` : '<span class="badge">ngoài TOCFL</span>');
  const bankForms = (hz) => hz.split(/[／\/]/).map((x) => x.trim().replace(/\d+$/, ''));
  const bankPy = (py) => String(py).replace(/\s*\(變\)[^\/]*/g, '').trim();
  const bankMeaning = (r) => (DATA.tbcl_vi && DATA.tbcl_vi.meanings[r[0]]) || ((Hanzi.dict.word[bankForms(r[1])[0]] || {}).meaning) || '';
  function bankStats() {
    const known = knownHanzi();
    const by = { 1: [0, 0], 2: [0, 0], 3: [0, 0], 4: [0, 0], 5: [0, 0], 6: [0, 0], 7: [0, 0] };
    let k = 0;
    DATA.tbcl.words.forEach((r) => {
      const ok = bankForms(r[1]).some((f) => known.has(f));
      by[r[3]][1]++;
      if (ok) { by[r[3]][0]++; k++; }
    });
    return { known: k, by };
  }
  function viewBank(parts, q) {
    const lv = Number(q.get('lv')) || 3;
    const only = q.get('f') || 'todo';
    const st = bankStats();
    const known = knownHanzi();
    const inReview = (hz) => S.items['b-' + hz] || Object.values(DATA.wordById).some((w) => w.hanzi === hz && S.items[w.id] && S.items[w.id].status !== 'chua_hoc');
    const ownTheme = {};
    DATA.vocab.words.forEach((w) => { ownTheme[w.hanzi] = w.theme; });
    let rows = DATA.tbcl.words.filter((r) => r[3] === lv);
    if (only === 'todo') rows = rows.filter((r) => !bankForms(r[1]).some((f) => known.has(f)));
    const lvBtn = (n) => `<button class="${n === lv ? 'on' : ''}" data-lv="${n}">${TOC_LV[n]}<br><small>cấp ${n}</small></button>`;
    app.innerHTML = `
      <a class="back" href="#/vocab">${ic('back')}<span>Từ vựng</span></a>
      <h1>Kho từ TOCFL</h1>
      <p class="sub">Danh sách từ vựng chính thức dùng cho TOCFL (華語文詞表 2026, Bộ Giáo dục Đài Loan). Đủ 7 cấp: cấp 1–2 là Band A, 3–4 là Band B, 5–7 là Band C. Bạn đã biết <b>${st.known}/${DATA.tbcl.words.length}</b> từ, cấp ${lv} (TOCFL ${TOC_LV[lv]}) <b>${st.by[lv][0]}/${st.by[lv][1]}</b>.</p>
      <div class="seg w-full seg-7">${[1, 2, 3, 4, 5, 6, 7].map(lvBtn).join('')}</div>
      <div class="row space my-3">
        <div class="seg"><button class="${only === 'todo' ? 'on' : ''}" data-f="todo">Chưa biết</button><button class="${only === 'all' ? 'on' : ''}" data-f="all">Tất cả</button></div>
        <input class="w-half" type="text" id="bank-q" placeholder="Tìm chữ, pinyin, nghĩa">
      </div>
      <p class="note">Chạm <b>Biết</b> cho từ bạn đã biết chắc. Chạm <b>+ Ôn</b> để đưa từ vào thẻ ôn tập (ngày mai đến hạn). Từ có dấu * là từ hay dùng khi nói.${lv >= 5 ? ' Nghĩa phần lớn từ cấp 5–7 lấy từ từ điển <a href="https://github.com/ph0ngp/CVDICT" target="_blank" rel="noopener">CVDICT</a> (Phong Phan, CC BY-SA 4.0).' : ''}</p>
      <div class="card" id="bank-list">${rows.length ? rows.map((r) => {
        const hz = r[1], main = bankForms(hz)[0];
        const k = bankForms(hz).some((f) => known.has(f));
        const rv = inReview(main);
        return `<div class="row space bank-row li-row" data-s="${esc(hz + ' ' + r[2] + ' ' + bankMeaning(r))}">
          <span class="grow"><span class="zh sz-s">${esc(bankForms(hz).join('／'))}</span>${r[4] ? '<sup class="note">*</sup>' : ''} <span class="py">${esc(bankPy(r[2]))}</span>
            ${ownTheme[main] ? ` <a class="note" href="#/vocab/${ownTheme[main]}">${ownTheme[main]}</a>` : ''}
            <br><span class="bank-vi">${esc(bankMeaning(r))}</span></span>
          ${sayBtn(main)}
          ${k ? '<span class="badge da_vung">Đã biết</span>' : `<button class="btn small" data-k="${esc(main)}">Biết</button>${rv ? '<span class="badge moi">Đang ôn</span>' : ownTheme[main] ? '' : `<button class="btn small primary" data-add="${esc(main)}" data-py="${esc(bankPy(r[2]).split(' / ')[0])}" data-vi="${esc(bankMeaning(r))}">+ Ôn</button>`}`}
        </div>`;
      }).join('') : '<p class="note">Bạn đã biết hết từ ở cấp này ' + ic('done') + '</p>'}</div>`;
    const go = (o) => { location.hash = '#/bank?lv=' + (o.lv || lv) + '&f=' + (o.f || only); };
    $$('[data-lv]', app).forEach((b) => b.addEventListener('click', () => go({ lv: b.dataset.lv })));
    $$('[data-f]', app).forEach((b) => b.addEventListener('click', () => go({ f: b.dataset.f })));
    $('#bank-q').addEventListener('input', (e) => {
      const t = e.target.value.trim().toLowerCase();
      $$('.bank-row', app).forEach((r) => { r.style.display = !t || r.dataset.s.toLowerCase().includes(t) ? '' : 'none'; });
    });
    $('#bank-list').addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.say) { speak([{ text: b.dataset.say }]); return; }
      const y = window.scrollY;
      if (b.dataset.k) { S.bank[b.dataset.k] = 'k'; save(); toast('Đã đánh dấu: ' + b.dataset.k); }
      if (b.dataset.add) {
        const hz = b.dataset.add, id = 'b-' + hz;
        S.custom[id] = { hanzi: hz, pinyin: b.dataset.py, meaning_vi: b.dataset.vi || '', example_zh: '' };
        const it = S.items[id] = {
          id, kind: 'vocab', label: hz, status: 'chua_hoc', source: 'tbcl', first_seen: null, last_seen: null, times_seen: 0,
          wrong_count: 0, correct_streak: 0, srs_stage: 0, next_review: null, notes: []
        };
        firstLearn(it); save(); toast('Đã thêm ' + hz + ' vào ôn tập');
      }
      viewBank(parts, q); window.scrollTo(0, y);
    });
  }

  /* ---------- Viết ---------- */
  const norm = (s) => String(s || '').replace(/[\s，。、！？,.!?；;：:「」『』“”"'（）()…—\-]/g, '');

  function viewWrite(parts, q) {
    if (parts[0] && DATA.setById[parts[0]]) {
      const full = DATA.setById[parts[0]];
      const n = Number(q.get('n')) || 0;
      return viewSet(n ? Object.assign({}, full, { items: full.items.slice(0, n) }) : full);
    }
    const plan = planFor(today());
    const setOf = {};
    DATA.writing.sets.forEach((x) => { setOf[x.grammar_id] = x; });
    const open = q.get('g');
    app.innerHTML = `
      <h1>Ngữ pháp</h1>
      <p class="sub">${DATA.grammar.points.length} điểm ngữ pháp TOCFL từ A1 đến B2, chia theo cấp. Mỗi điểm có công thức, giải thích, ví dụ và bộ bài tập (${Object.values(DATA.writing.types).map(esc).join(' · ')}).</p>
      <a class="card row plain" href="#/conj">
        <span class="grow"><b>Luyện liên từ</b><br><span class="note">${DATA.conjunctions.pairs.length} liên từ từ A1 đến B2, mở dần theo trình độ. Bài điền và ghép vế câu</span></span><span class="go">${ic('next')}</span></a>
      ${LV.map((lv) => {
        const gs = DATA.grammar.points.filter((g) => (g.level || 'B1') === lv);
        if (!gs.length) return '';
        const learned = gs.filter((g) => S.items[g.id] && S.items[g.id].status !== 'chua_hoc').length;
        return `<h2 data-nav="${lv}">${esc(LV_NAME[lv])} · ${learned}/${gs.length} đã học</h2>
      <div class="list">${gs.map((g) => {
        const it = S.items[g.id];
        const set = setOf[g.id];
        const r = set && S.writing[set.id];
        const today_ = !FAMILY && set && plan.set === set.id;
        return `<details class="card" ${open === g.id || today_ ? 'open' : ''}>
          <summary class="sum">
            <span class="grow gp-t">${esc(g.title_vi)}</span>
            <span class="gp-b">${today_ ? '<span class="badge moi">Hôm nay</span>' : ''}${it ? `${stBadge(it.status)}` : ''}</span>
            <span class="gp-x" aria-hidden="true"></span>
          </summary>
          <p class="zh sz-s mt-3 mb-1">${esc(g.pattern)}</p>
          <p class="my-1">${esc(g.explain_vi)}</p>
          ${g.examples.map((e) => exRow(e.zh, e.pinyin, e.vi)).join('')}
          ${it && (it.notes || []).length ? `<p class="note mb-0"><b>Lỗi của bạn:</b></p><ul class="notes">${it.notes.slice(-3).map((n) => `<li>${esc(n.date)}: ${esc(n.issue_vi)}</li>`).join('')}</ul>` : ''}
          ${set ? `<div class="btns"><a class="btn primary" href="#/write/${set.id}">Làm bài tập</a></div>${r ? `<p class="note">Lần gần nhất ${esc(r.date)}: đúng ${r.correct}/${r.total}</p>` : ''}` : ''}
        </details>`;
      }).join('')}</div>`;
      }).join('')}`;
    secNav();
    $$('[data-say]', app).forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); speak([{ text: b.dataset.say }]); }));
  }

  function viewSet(set) {
    const state = set.items.map(() => ({ checked: false, ok: false }));
    let graded = false;
    app.innerHTML = `
      <a class="back" href="#/write">${ic('back')}<span>Ngữ pháp</span></a>
      <h1>${esc(FAMILY && DATA.gpById[set.grammar_id] ? DATA.gpById[set.grammar_id].title_vi : set.title_vi)}</h1>
      <p class="sub">${esc(FAMILY ? 'Luyện điểm ngữ pháp cấp ' + ((DATA.gpById[set.grammar_id] || {}).level || 'B1') + '.' : set.why_vi)}</p>
      ${DATA.gpById[set.grammar_id] ? `<div class="card"><div class="zh sz-s">${esc(DATA.gpById[set.grammar_id].pattern)}</div><div class="note">${esc(DATA.gpById[set.grammar_id].explain_vi)}</div></div>` : ''}
      ${set.items.map((it, i) => `
        <div class="card" data-i="${i}">
          <div class="note">Câu ${i + 1} · ${esc(DATA.writing.types[it.type] || it.type)}</div>
          <div class="prompt ${it.type === 'translate' ? 'vi' : ''}">${esc(it.prompt)}</div>
          <textarea class="answer" rows="${it.type === 'fill' ? 1 : 2}" placeholder="${it.type === 'fill' ? 'Từ cần điền' : 'Viết câu tiếng Trung'}" lang="zh-Hant"></textarea>
          <div class="btns"><button class="btn primary b-check">Kiểm tra</button><button class="btn b-show">Xem đáp án</button></div>
          <div class="res"></div>
        </div>`).join('')}
      <div class="card" id="sum" hidden></div>`;

    function finish() {
      if (!state.every((s) => s.checked)) return;
      const correct = state.filter((s) => s.ok).length;
      S.writing[set.id] = { date: today(), correct, total: state.length };
      const g = S.items[set.grammar_id];
      const firstTime = !graded;
      graded = true;
      if (g && firstTime) {
        if (correct === state.length) { if (state.length >= 3) markMastered(g); else gradeCorrect(g); }
        else gradeWrong(g, 'lesson', 'Bộ ' + set.id + ': sai ' + set.items.filter((_, i) => !state[i].ok).map((x) => x.prompt).join(' | '));
      }
      if (!FAMILY && planFor(today()).set === set.id) markTask('writing');
      save();
      const sum = $('#sum');
      sum.hidden = false;
      sum.innerHTML = `<b>Kết quả: ${correct}/${state.length}</b>
        <p class="note">${correct === state.length ? 'Tốt lắm! Điểm ngữ pháp này được dời lịch ôn xa hơn.' : 'Điểm ngữ pháp này được ghi "chưa vững" và sẽ nhắc ôn ngày mai.'}</p>
        ${OWNER ? '<p class="note">Bước cuối: nhắn cho Claude 3–5 câu tiếng Trung tự viết để được sửa.</p>' : ''}
        <div class="btns"><a class="btn" href="${FAMILY ? '#/write' : '#/'}">${FAMILY ? 'Về Ngữ pháp' : 'Về Hôm nay'}</a></div>`;
      sum.scrollIntoView({ behavior: 'smooth' });
    }

    function show(card, i, ok, gaveUp) {
      const it = set.items[i];
      state[i] = { checked: true, ok };
      $('.res', card).innerHTML = `<div class="result ${ok ? 'ok' : 'bad'}">
        <div><b>${ok ? ic('ok') + ' Đúng' : gaveUp ? 'Đáp án' : ic('bad') + ' Chưa đúng'}</b></div>
        <div class="ans">${esc(it.answer)}</div>
        <div class="py-line">${esc(it.answer_pinyin)}</div>
        <div>${esc(it.explain_vi)}</div>
        ${!ok && !gaveUp ? '<div class="btns"><button class="btn small b-override">Câu của tôi cũng đúng nghĩa</button></div>' : ''}
      </div>`;
      $$('button.b-check, button.b-show', card).forEach((b) => { b.disabled = true; });
      const ov = $('.b-override', card);
      if (ov) ov.addEventListener('click', () => { show(card, i, true, false); });
      finish();
    }

    $$('.card[data-i]', app).forEach((card) => {
      const i = Number(card.dataset.i);
      const it = set.items[i];
      $('.b-check', card).addEventListener('click', () => {
        const v = $('textarea', card).value;
        if (!norm(v)) { toastWarn('Chưa Viết Câu Trả Lời.', 'Viết câu trả lời rồi bấm lại.'); return; }
        show(card, i, [it.answer].concat(it.alt || []).some((a) => norm(a) === norm(v)), false);
      });
      $('.b-show', card).addEventListener('click', () => show(card, i, false, true));
    });
  }

  /* ---------- Nghe ---------- */
  function viewListen(parts, q) {
    if (parts[0] && DATA.scriptById[parts[0]]) return viewScript(DATA.scriptById[parts[0]], q);
    const ids = (q.get('ids') || '').split(',').filter((x) => DATA.scriptById[x]);
    const list = ids.length ? ids.map((x) => DATA.scriptById[x]) : DATA.listening.scripts;
    const mode = q.get('mode');
    const plan = planFor(today());
    app.innerHTML = `
      <h1>${ids.length ? (mode === '2' ? 'Thi thử đọc' : 'Thi thử nghe') : 'Luyện nghe'}</h1>
      <p class="sub">${esc(DATA.listening.how_to_use_vi)}</p>
      ${ids.length ? '' : practiceLinks() + '<h2>Bài nghe theo chủ đề</h2>'}
      ${ids.length && mode === '2' ? '<p class="note">Có thể dùng thêm đề mẫu chính thức: <a href="https://tocfl.edu.tw" target="_blank" rel="noopener">tocfl.edu.tw</a></p>' : ''}
      <div class="list">${list.map((s) => {
        const r = S.listening[s.id];
        return `<a class="card" href="#/listen/${s.id}${mode ? '?mode=' + mode : ''}">
          <div class="row space"><b>${esc(s.title_vi)}</b>${plan.listen === s.id ? '<span class="badge moi">Hôm nay</span>' : ''}</div>
          <div class="note">${esc(({ dialogue: 'Hội thoại', announcement: 'Thông báo', news: 'Bản tin' })[s.type] || s.type)} · ${s.lines.length} câu · ${s.questions.length} câu hỏi${r ? ` · lần gần nhất ${r.score}/${r.total}` : ''}</div>
        </a>`;
      }).join('')}</div>
      ${ids.length && !mode ? '<div class="btns"><button class="btn" id="b-mockdone">Đánh dấu đã thi thử nghe</button></div>' : ''}
      ${ids.length && mode === '2' ? '<div class="btns"><button class="btn" id="b-mockdone">Đánh dấu đã thi thử đọc</button></div>' : ''}`;
    const b = $('#b-mockdone');
    if (b) b.addEventListener('click', () => { markTask(mode === '2' ? 'mock_reading' : 'mock_listening'); toast('Đã ghi vào Hôm nay'); });
  }

  let examTimer = null;
  const EXAM_SECONDS = 10;
  /* ---------- v1.13: Giáo trình 當代中文課程 ---------- */
  const AudioDB = (() => {
    let dbp = null;
    const open = () => dbp || (dbp = new Promise((ok, bad) => {
      const r = indexedDB.open(FAMILY && !store.get('idb-shared') ? 'tocfl-audio-nha' : 'tocfl-audio', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('files');
      r.onsuccess = () => ok(r.result); r.onerror = () => bad(r.error);
    }));
    const tx = async (mode, fn) => { const db = await open(); return new Promise((ok, bad) => { const t = db.transaction('files', mode); const st = t.objectStore('files'); const res = fn(st); t.oncomplete = () => ok(res instanceof IDBRequest ? res.result : res); t.onerror = () => bad(t.error); }); };
    return {
      put: (k, blob) => tx('readwrite', (st) => st.put(blob, k)),
      get: (k) => tx('readonly', (st) => st.get(k)),
      keys: () => tx('readonly', (st) => st.getAllKeys()),
      clear: (prefix) => open().then((db) => new Promise((ok) => { const t = db.transaction('files', 'readwrite'); const st = t.objectStore('files'); st.openCursor().onsuccess = (e) => { const c = e.target.result; if (!c) return; if (String(c.key).startsWith(prefix)) c.delete(); c.continue(); }; t.oncomplete = ok; }))
    };
  })();
  let audioURL = null;
  function tbId(hz) {
    const own = DATA.vocab.words.find((w) => w.hanzi === hz);
    return own ? own.id : 'b-' + hz;
  }
  function tbEnsure(w) {
    const id = tbId(w.hz);
    if (!S.items[id]) {
      S.custom[id] = S.custom[id] || { hanzi: w.hz, pinyin: w.py, meaning_vi: w.vi, example_zh: '' };
      S.items[id] = { id, kind: 'vocab', label: w.hz, status: 'chua_hoc', source: 'textbook', first_seen: null, last_seen: null, times_seen: 0,
        wrong_count: 0, correct_streak: 0, srs_stage: 0, next_review: null, notes: [] };
    } else if (S.custom[id] && !S.custom[id].meaning_vi) S.custom[id].meaning_vi = w.vi;
    return id;
  }
  const tbStat = (ws) => ws.filter((w) => { const it = S.items[tbId(w.hz)]; return it && it.status !== 'chua_hoc'; }).length;
  async function audioKeys(book) {
    try { return (await AudioDB.keys()).filter((k) => String(k).startsWith(book + '/')).sort(); } catch (e) { return []; }
  }
  function viewBook(parts, q) {
    const TB = DATA.textbook;
    const bk = TB.books.find((b) => String(b.book) === parts[0]);
    const ls = bk && bk.lessons.find((l) => String(l.n) === parts[1]);
    if (ls) return viewLesson(bk, ls, q);
    if (!bk) {
      app.innerHTML = `<a class="back" href="#/vocab">${ic('back')}<span>Từ vựng</span></a><h1>Giáo trình 當代中文課程</h1>
        <p class="sub">${esc(TB.note_vi)}</p>
        <div class="list">${TB.books.map((b) => {
          const all = b.lessons.flatMap((l) => l.words);
          return `<a class="card row plain" href="#/book/${b.book}"><span class="grow"><b class="zh">${esc(b.title)}</b><br><span class="note">${b.lessons.length} bài · ${all.length} từ · đã học ${tbStat(all)}</span></span><span class="go">${ic('next')}</span></a>`;
        }).join('')}</div>
        <p class="note">Quyển 4, 5, 6 sẽ thêm sau.</p>`;
      return;
    }
    app.innerHTML = `<a class="back" href="#/book">${ic('back')}<span>Giáo trình</span></a><h1 class="zh">${esc(bk.title)}</h1>
      <div class="card" id="aud-box"><p class="note">Đang kiểm tra…</p></div>
      <div class="list">${bk.lessons.map((l) => {
        const n = tbStat(l.words);
        return `<a class="card row plain" data-ls="${l.n}" href="#/book/${bk.book}/${l.n}"><span class="grow"><b>Bài ${l.n} · <span class="zh">${esc(l.title_zh)}</span></b><br><span class="note">${esc(l.title_vi)} · ${l.words.length} từ</span></span>${n ? `<span class="badge ${n === l.words.length ? 'da_vung' : 'moi'}">${n}/${l.words.length}</span>` : ''}<span class="go">${ic('next')}</span></a>`;
      }).join('')}</div>`;
    drawAudioBox(bk.book);
  }
  /* Đọc file zip ngay trong trình duyệt, từng mục một (không nạp cả file vào bộ nhớ). */
  async function zipEntries(file) {
    const tail = Math.min(file.size, 65557);
    const tb = new DataView(await file.slice(file.size - tail).arrayBuffer());
    let e = -1;
    for (let i = tail - 22; i >= 0; i--) if (tb.getUint32(i, true) === 0x06054b50) { e = i; break; }
    if (e < 0) throw new Error('File zip bị hỏng hoặc chưa tải xong');
    const count = tb.getUint16(e + 10, true), cdSize = tb.getUint32(e + 12, true), cdOff = tb.getUint32(e + 16, true);
    const cd = new DataView(await file.slice(cdOff, cdOff + cdSize).arrayBuffer());
    const dec = new TextDecoder();
    const out = [];
    for (let k = 0, o = 0; k < count && o < cd.byteLength; k++) {
      if (cd.getUint32(o, true) !== 0x02014b50) break;
      const method = cd.getUint16(o + 10, true), csize = cd.getUint32(o + 20, true);
      const nl = cd.getUint16(o + 28, true), xl = cd.getUint16(o + 30, true), cl = cd.getUint16(o + 32, true);
      const lho = cd.getUint32(o + 42, true);
      const name = dec.decode(new Uint8Array(cd.buffer, o + 46, nl));
      out.push({ name, method, csize, lho });
      o += 46 + nl + xl + cl;
    }
    return out;
  }
  async function zipRead(file, en) {
    const lh = new DataView(await file.slice(en.lho, en.lho + 30).arrayBuffer());
    const start = en.lho + 30 + lh.getUint16(26, true) + lh.getUint16(28, true);
    const raw = new Blob([await file.slice(start, start + en.csize).arrayBuffer()]);
    if (en.method === 0) return raw;
    if (en.method !== 8) throw new Error('Kiểu nén không hỗ trợ');
    if (typeof DecompressionStream === 'undefined') throw new Error('Trình duyệt quá cũ để giải nén, hãy cập nhật trình duyệt');
    return new Response(raw.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob();
  }
  const trackKey = (book, name) => {
    const m = name.match(/(?:^|[^\d])(\d{1,2})-(\d{1,2})\.mp3$/i);
    return m ? book + '/' + m[1].padStart(2, '0') + '-' + m[2].padStart(2, '0') : null;
  };
  /* ---------- v3.1: khóa file theo từng máy ----------
     File zip có khóa: mỗi mục là <tên>.enc = iv(12 byte) + AES-GCM(K). K chỉ nằm ở máy chủ sở hữu ("khóa chủ", localStorage tocfl.master).
     Máy người thân tự tạo cặp khóa ECDH P-256 (khóa riêng không xuất ra được), "mã máy" = khóa công khai.
     "Mã mở khóa" = K được gói riêng cho đúng mã máy đó, nên đem sang máy khác không dùng được. */
  /* Mã sao lưu v3.8.2: JSON nén deflate rồi base64url, đầu 'SL-' (mã cũ không nén vẫn đọc được). */
  const b64u = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 8192) s += String.fromCharCode(...u8.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const unb64u = (t) => { t = t.replace(/-/g, '+').replace(/_/g, '/'); while (t.length % 4) t += '='; return Uint8Array.from(atob(t), (c) => c.charCodeAt(0)); };
  const pipeBytes = async (u8, stream) => new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(stream)).arrayBuffer());
  async function packCode(json) {
    const raw = new TextEncoder().encode(json);
    if (!window.CompressionStream) return btoa(unescape(encodeURIComponent(json)));
    return 'SL-' + b64u(await pipeBytes(raw, new CompressionStream('deflate-raw')));
  }
  async function unpackCode(code) {
    code = code.replace(/\s+/g, '');
    if (/^SL-/i.test(code)) return JSON.parse(new TextDecoder().decode(await pipeBytes(unb64u(code.slice(3)), new DecompressionStream('deflate-raw'))));
    return JSON.parse(decodeURIComponent(escape(atob(code))));
  }
  /* Điểm P-256 dạng nén (33 byte) ↔ dạng đầy đủ (65 byte) để mã máy, mã mở khóa ngắn hơn. */
  const P256 = { p: 2n ** 256n - 2n ** 224n + 2n ** 192n + 2n ** 96n - 1n, b: 0x5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604bn };
  const big = (u8) => u8.reduce((a, x) => (a << 8n) | BigInt(x), 0n);
  const modpow = (b, e, m) => { let r = 1n; b %= m; while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; };
  const ptShort = (u8) => { const o = new Uint8Array(33); o[0] = 2 + (u8[64] & 1); o.set(u8.slice(1, 33), 1); return o; };
  function ptLong(u8) {
    if (u8.length === 65) return u8;
    const { p, b } = P256, x = big(u8.slice(1, 33));
    let y = modpow(((x * x % p) * x - 3n * x + b) % p + p, (p + 1n) / 4n, p);
    if (Number(y & 1n) !== (u8[0] & 1)) y = p - y;
    const o = new Uint8Array(65); o[0] = 4; o.set(u8.slice(1, 33), 1);
    for (let i = 64; i >= 33; i--) { o[i] = Number(y & 255n); y >>= 8n; }
    return o;
  }
  const Lock = (() => {
    const b64 = (u8) => btoa(String.fromCharCode(...u8)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    const unb64 = (t) => { t = t.replace(/-/g, '+').replace(/_/g, '/'); while (t.length % 4) t += '='; return Uint8Array.from(atob(t), (c) => c.charCodeAt(0)); };
    const EC = { name: 'ECDH', namedCurve: 'P-256' };
    const clean = (t, pre) => String(t || '').replace(/\s+/g, '').replace(new RegExp('^' + pre + '-', 'i'), '');
    let keyP = null;
    async function device() {
      let d = null;
      try { d = await AudioDB.get('devkey'); } catch (e) { d = null; }
      if (!d || !d.priv || !d.pub) {
        const kp = await crypto.subtle.generateKey(EC, false, ['deriveKey']);
        d = { priv: kp.privateKey, pub: b64(new Uint8Array(await crypto.subtle.exportKey('raw', kp.publicKey))) };
        await AudioDB.put('devkey', d);
      }
      return d;
    }
    async function deviceCode() { return 'MM-' + b64(ptShort(unb64((await device()).pub))); }
    const master = () => { const m = store.get('tocfl.master'); return m ? clean(m, 'KC') : null; };
    async function contentKey() {
      if (keyP) return keyP;
      const m = master();
      if (m) return (keyP = crypto.subtle.importKey('raw', unb64(m), 'AES-GCM', false, ['decrypt']));
      let k = null;
      try { k = await AudioDB.get('unlock'); } catch (e) { k = null; }
      return k || null;
    }
    async function issue(devCode) {
      const m = master();
      if (!m) throw new Err('Máy này chưa có khóa chủ.', 'Vào Cài Đặt, nạp khóa chủ rồi thử lại.');
      let pub;
      try { pub = await crypto.subtle.importKey('raw', ptLong(unb64(clean(devCode, 'MM'))), EC, false, []); } catch (e) { throw new Err('Mã máy không đúng.', 'Nhờ người thân bấm Chép mã máy rồi gửi lại đủ cả mã.'); }
      const eph = await crypto.subtle.generateKey(EC, true, ['deriveKey']);
      const wk = await crypto.subtle.deriveKey({ name: 'ECDH', public: pub }, eph.privateKey, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
      // khóa bọc chỉ dùng một lần (cặp khóa tạm mới mỗi mã) nên iv cố định 0 vẫn an toàn
      const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: new Uint8Array(12) }, wk, unb64(m)));
      const ep = ptShort(new Uint8Array(await crypto.subtle.exportKey('raw', eph.publicKey)));
      const out = new Uint8Array(33 + ct.length); out.set(ep); out.set(ct, 33);
      return 'MK-' + b64(out);
    }
    async function unlock(code) {
      const raw = unb64(clean(code, 'MK'));
      const short = raw.length === 33 + 48;
      if (!short && raw.length !== 65 + 12 + 48) throw new Err('Mã mở khóa không đủ.', 'Chép lại đủ cả mã MK-… rồi dán vào.');
      const d = await device();
      try {
        const ep = await crypto.subtle.importKey('raw', short ? ptLong(raw.slice(0, 33)) : raw.slice(0, 65), EC, false, []);
        const wk = await crypto.subtle.deriveKey({ name: 'ECDH', public: ep }, d.priv, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
        const k = short ? await crypto.subtle.decrypt({ name: 'AES-GCM', iv: new Uint8Array(12) }, wk, raw.slice(33))
          : await crypto.subtle.decrypt({ name: 'AES-GCM', iv: raw.slice(65, 77) }, wk, raw.slice(77));
        const key = await crypto.subtle.importKey('raw', k, 'AES-GCM', false, ['decrypt']);
        await AudioDB.put('unlock', key); keyP = null;
      } catch (e) { throw new Err('Mã mở khóa không dành cho máy này.', 'Gửi lại mã máy của máy này để xin mã mở khóa mới.'); }
    }
    async function open(blob) {
      const k = await contentKey();
      if (!k) throw new Error('LOCKED');
      const b = new Uint8Array(await blob.arrayBuffer());
      try { return new Blob([await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, k, b.slice(12))]); }
      catch (e) { throw new Err('Mã mở khóa không khớp với file này.', 'Xin người chia sẻ file zip có khóa mới nhất hoặc mã mở khóa mới.'); }
    }
    const ownerKey = () => { const m = master(); return m ? crypto.subtle.importKey('raw', unb64(m), 'AES-GCM', false, ['decrypt']) : null; };
    return { deviceCode, issue, unlock, open, hasKey: async () => !!(await contentKey()), master, ownerKey,
      setMaster(t) { const c = clean(t, 'KC'); if (unb64(c).length !== 32) throw new Err('Khóa chủ không đúng.', 'Chép lại đủ cả dòng KC-… trong file khóa chủ.'); store.set('tocfl.master', 'KC-' + c); keyP = null; } };
  })();
  async function importBookFiles(book, files, say) {
    let au = 0, ls = 0;
    const putAudio = async (k, blob) => { await AudioDB.put(k, new Blob([await blob.arrayBuffer()], { type: 'audio/mpeg' })); au++; };
    for (const f of files) {
      const nm = f.name.toLowerCase();
      if (nm.endsWith('.zip')) {
        const ens = await zipEntries(f);
        const base = (n) => n.replace(/\.enc$/i, '');
        if (ens.some((x) => /\.enc$/i.test(x.name)) && !(await Lock.hasKey())) throw new Err('Chưa Mở Khóa File Giáo Trình.', 'Vào Cài Đặt nhập mã khóa File Giáo Trình để mở khóa.');
        const rd = async (en) => { const b = await zipRead(f, en); return /\.enc$/i.test(en.name) ? Lock.open(b) : b; };
        const mp3 = ens.filter((x) => trackKey(book, base(x.name)));
        for (const en of ens) {
          if (base(en.name).toLowerCase().endsWith('.json')) {
            say('Đang nạp nội dung bài học…');
            ls += await importPack(new File([await rd(en)], 'pack.json'));
          }
        }
        for (const en of mp3) {
          say('Đang lưu file nghe ' + (au + 1) + '/' + mp3.length + '…');
          await putAudio(trackKey(book, base(en.name)), await rd(en));
        }
      } else if (nm.endsWith('.json') || f.type.includes('json')) {
        say('Đang nạp nội dung bài học…');
        ls += await importPack(f);
      } else if (trackKey(book, nm)) {
        say('Đang lưu ' + f.name + '…');
        await putAudio(trackKey(book, nm), f);
      }
    }
    return { au, ls };
  }
  async function drawAudioBox(book) {
    const box = $('#aud-box');
    if (!box) return;
    const keys = await audioKeys(book);
    const p = await loadPack();
    const pl = p && p.books[String(book)] ? Object.keys(p.books[String(book)].lessons).sort((a, b) => a - b) : [];
    const nL = (DATA.textbook.books.find((b) => String(b.book) === String(book)) || { lessons: [] }).lessons.length;
    const ready = keys.length && pl.length;
    $$('[data-ls]', app).forEach((a) => {
      const t = $('.pk-mark', a); if (t) t.remove();
    });
    const chip = (ok, ico, txt) => `<span class="pk-chip ${ok ? 'on' : ''}">${ico} ${txt}</span>`;
    box.classList.toggle('pk-ready', !!ready); box.classList.toggle('pk-need', !ready);
    box.innerHTML = (ready ? `<div class="row g-3"><span class="pk-seal">${ic('ok')}</span><span class="grow"><b>Đã nạp file Quyển ${book}</b><br><span class="note">Bài khóa & Ngữ pháp đã được mở khóa</span></span></div>`
      : `<div id="aud-note">${warnHTML(`Chưa Nạp File Quyển ${book}.`, `Bấm Chọn file, chọn file zip của Quyển ${book}; đừng tắt trang khi đang nạp.`)}</div>`) +
      `<div class="pk-chips">${ready ? '' : '<span class="note">Cần nạp:</span>'}${chip(keys.length, ic('head'), keys.length ? keys.length + ' file nghe' : 'File nghe')}${chip(pl.length, ic('book'), pl.length ? `Bài khóa & ngữ pháp ${pl.length}/${nL} bài` : 'Bài khóa & ngữ pháp')}</div>
      ${ready ? '<details class="pk-more"><summary class="note">Nạp lại hoặc xóa</summary>' : ''}
      <div class="pk-acts"><label class="btn ${ready ? 'small' : 'primary'}">${ic('folder')} ${ready ? 'Nạp lại / cập nhật' : 'Chọn file'}<input type="file" id="aud-in" multiple style="display:none"></label>
      ${keys.length || pl.length ? `<button class="btn small" id="aud-clear">${ic('close')} Xóa hết file Quyển ${book} (file nghe + bài khóa)</button>` : ''}</div>
      ${ready ? '</details>' : ''}
      <p class="note" id="aud-msg"></p>`;
    $('#aud-in').addEventListener('change', async (e) => {
      const fs = Array.from(e.target.files || []);
      if (!fs.length) return;
      const msg = $('#aud-msg');
      const say = (t) => { if (msg) msg.textContent = t; };
      try {
        const r = await importBookFiles(book, fs, say);
        if (r.au || r.ls) toast(`Đã nạp ${r.au} file nghe, ${r.ls} bài`);
        else toastWarn('Không Thấy File Nghe Hay Bài Học.', 'Chọn đúng file zip của quyển này.');
        drawAudioBox(book);
      } catch (err) {
        const { title, info, kind } = errOf(err);
        if (msg) msg.textContent = '';
        // Chỉ một thông báo mỗi khối: lỗi thay chỗ cảnh báo, không chồng thêm khung
        let slot = $('#aud-note');
        if (!slot) { slot = document.createElement('div'); slot.id = 'aud-note'; box.prepend(slot); }
        slot.innerHTML = noticeHTML(kind, title, info);
      }
    });
    const c = $('#aud-clear');
    if (c) c.addEventListener('click', async () => {
      if (!confirm(`Xóa toàn bộ file nghe và bài khóa, ngữ pháp của Quyển ${book} trên máy này? Muốn dùng lại phải nạp lại file zip.`)) return;
      await clearBook(book); toast('Đã xóa sạch Quyển ' + book); drawAudioBox(book);
    });
  }
  /* ---------- v1.14: gói nội dung sách riêng (chỉ lưu trên máy, không có trên web công khai) ---------- */
  let packCache;
  async function loadPack() {
    if (packCache !== undefined) return packCache;
    try { const v = await AudioDB.get('pack'); packCache = v && v.type === 'tocfl-pack' ? v : null; } catch (e) { packCache = null; }
    return packCache;
  }
  async function clearBook(book) {
    await AudioDB.clear(book + '/');
    const p = await loadPack();
    if (p && p.books && p.books[String(book)]) { delete p.books[String(book)]; await AudioDB.put('pack', p); packCache = p; }
  }
  async function importPack(file) {
    let d;
    try { d = JSON.parse((await file.text()).replace(/^\uFEFF/, '')); } catch (e) { throw new Error('File nội dung bị hỏng hoặc chưa tải xong (' + e.message + ')'); }
    if (!d || d.type !== 'tocfl-pack' || !d.books) throw new Error('Không phải file gói nội dung');
    const cur = (await loadPack()) || { type: 'tocfl-pack', version: d.version, books: {} };
    let n = 0;
    for (const [b, bk] of Object.entries(d.books)) {
      cur.books[b] = { lessons: {} }; // nạp quyển mới thì thay hẳn nội dung cũ của quyển đó, không trộn
      for (const [l, ls] of Object.entries(bk.lessons || {})) { cur.books[b].lessons[l] = ls; n++; }
    }
    cur.made = d.made;
    await AudioDB.put('pack', cur);
    packCache = cur;
    return n;
  }
  function packLessonHTML(L, book) {
    const dl = (L.dialogues || []).map((d, di) => `<h2>${esc(d.title)}</h2>
      <div class="card">
        <div class="btns">${d.track ? `<button class="btn small" data-trk2="${esc(book + '/' + d.track)}">${ic('play')} File sách ${esc(d.track)}</button>` : ''}
        ${d.lines.length ? `<button class="btn small" data-sayall="${di}">${ic('vol')} Máy đọc cả bài</button>` : ''}
        <button class="btn small" data-vi="${di}">Hiện / ẩn tiếng Việt</button></div>
        ${(d.pages || []).length ? `${d.page_note ? `<p class="note">${esc(d.page_note)}</p>` : ''}${d.pages.map((u) => /^data:image\/(jpeg|png|webp);base64,/.test(u) ? `<img class="pg-img" src="${u}" alt="Trang sách">` : '').join('')}` : ''}
        ${(d.vi_text || []).length ? `<div class="pk-vi pk-vi-${di}" style="display:none">${d.vi_text.map((t) => `<p>${esc(t)}</p>`).join('')}</div>` : ''}
        ${d.lines.map((ln, i) => `<div class="exr pk-line"><div class="exr-t">
          <div class="zh exr-zh">${ln.sp ? `<b>${esc(ln.sp)}：</b>` : ''}${esc(ln.zh)}</div>
          <div class="py-line">${esc(sentencePy(ln.zh))}</div>
          <div class="note pk-vi pk-vi-${di}" style="display:none">${esc(ln.vi)}</div></div>
          ${sayBtn('', `data-sayln="${di}-${i}"`)}</div>`).join('')}
      </div>`).join('');
    const gr = (L.grammar || []).length ? `<h2>Ngữ pháp · ${L.grammar.length} điểm</h2>` + L.grammar.map((g, gi) => `<details class="card">
      <summary><b class="zh">${gi + 1}. ${esc(g.title)}</b> · ${esc(g.title_vi)}</summary>
      ${g.track ? `<div class="btns"><button class="btn small" data-trk2="${esc(book + '/' + g.track)}">${ic('play')} File sách ${esc(g.track)}</button></div>` : ''}
      <p>${esc(g.explain_vi)}</p>
      ${g.tip_vi ? `<p class="note">${ic('hint')} ${esc(g.tip_vi)}</p>` : ''}
      <h3>Ví dụ</h3>${g.examples.map((x) => exRow(x.zh, typeof sentencePy === 'function' ? sentencePy(x.zh) : '', x.vi)).join('')}
      ${(g.quiz || []).length ? `<h3>Chọn đáp án</h3>${g.quiz.map((z) => `<div class="pk-q my-2" data-ans="${z.answer}">
        <p class="zh sz-s">${esc(z.q)}</p>
        <div class="btns">${z.options.map((o, oi) => `<button class="btn small" data-opt="${oi}">${esc(o)}</button>`).join('')}</div>
        <p class="note pk-exp" style="display:none">${esc(z.explain_vi)}</p></div>`).join('')}` : ''}
      ${g.book_ex ? `<h3>Bài tập trong sách</h3><p class="note">${esc(g.book_ex.prompt_vi)} Viết câu trả lời rồi bấm "Xem gợi ý".</p>${g.book_ex.items.map((it) => `<div class="my-2">
        <p class="zh">${esc(it.q)}</p><textarea class="pk-ans zh" rows="2"></textarea>
        <button class="btn small pk-show">Xem gợi ý</button><p class="zh pk-sample" style="display:none">B：${esc(it.sample)}</p></div>`).join('')}` : ''}
    </details>`).join('') : '';
    return dl + gr;
  }
  function bindPackLesson(L, root) {
    $$('[data-say]', root).forEach((b) => b.addEventListener('click', () => speak([{ text: b.dataset.say }])));
    $$('[data-sayln]', root).forEach((b) => b.addEventListener('click', () => {
      const [di, i] = b.dataset.sayln.split('-').map(Number);
      const ln = L.dialogues[di].lines[i];
      speak([{ text: ln.zh }]);
    }));
    $$('[data-sayall]', root).forEach((b) => b.addEventListener('click', () => {
      const d = L.dialogues[Number(b.dataset.sayall)];
      const sps = [...new Set(d.lines.map((l) => l.sp).filter(Boolean))];
      speak(d.lines.map((l) => ({ text: l.zh, speaker: sps.length > 1 ? (sps.indexOf(l.sp) % 2 ? '女' : '男') : '' })));
    }));
    $$('[data-vi]', root).forEach((b) => b.addEventListener('click', () => {
      $$('.pk-vi-' + b.dataset.vi, root).forEach((x) => { x.style.display = x.style.display === 'none' ? '' : 'none'; });
    }));
    $$('[data-trk2]', root).forEach((b) => b.addEventListener('click', async () => {
      const cur = $('#aud-pl');
      if (cur && cur.dataset.key === b.dataset.trk2 && cur.src) { if (cur.paused) cur.play(); else cur.pause(); return; }
      let blob = null;
      try { blob = await AudioDB.get(b.dataset.trk2); if (!(blob instanceof Blob)) blob = null; } catch (e) { /* không có */ }
      if (!blob) { toastWarn('Chưa Có File Nghe Này Trên Máy.', 'Nạp file zip của quyển ở đầu trang Giáo trình.'); return; }
      const pl = $('#aud-pl') || (() => { const a = document.createElement('audio'); a.id = 'aud-pl'; a.controls = true; a.style.width = '100%'; b.parentNode.after(a); return a; })();
      if (audioURL) URL.revokeObjectURL(audioURL);
      audioURL = URL.createObjectURL(blob);
      pl.src = audioURL; pl.style.display = ''; pl.dataset.key = b.dataset.trk2; pl.play();
      if (!pl._bound) { pl._bound = true; const sync = () => $$('[data-trk2]').forEach((x) => setPlaying(x, x.dataset.trk2 === pl.dataset.key && !pl.paused)); ['play', 'pause', 'ended'].forEach((ev) => pl.addEventListener(ev, sync)); }
    }));
    $$('.pk-q', root).forEach((q) => $$('[data-opt]', q).forEach((b) => b.addEventListener('click', () => {
      const ok = Number(b.dataset.opt) === Number(q.dataset.ans);
      $$('[data-opt]', q).forEach((x) => { x.classList.toggle('primary', Number(x.dataset.opt) === Number(q.dataset.ans)); x.disabled = true; });
      if (!ok) b.style.borderColor = 'var(--bad)';
      $('.pk-exp', q).style.display = '';
      toast(ok ? 'Đúng rồi!' : 'Chưa đúng');
    })));
    $$('.pk-show', root).forEach((b) => b.addEventListener('click', () => {
      const s = b.nextElementSibling;
      s.style.display = s.style.display === 'none' ? '' : 'none';
    }));
  }
  function viewLesson(bk, ls, q) {
    const ids = () => ls.words.map(tbEnsure);
    if (q.get('cards')) {
      const all = ids(); save();
      const fresh = all.filter((id) => S.items[id].status === 'chua_hoc');
      const n = Number(q.get('n')) || 0;
      let deck = q.get('cards') === 'new' ? fresh : all;
      if (n) deck = deck.slice(0, n);
      if (!deck.length) { toastInfo('Bài này bạn đã học hết từ mới rồi.'); location.hash = '#/book/' + bk.book + '/' + ls.n; return; }
      runDeck('Bài ' + ls.n + ' · ' + ls.title_zh, bk.title, deck, q.get('cards') === 'quiz' ? 'quiz' : 'learn', () => { if (q.get('cards') === 'new') markTask('new_vocab'); });
      return;
    }
    const learned = tbStat(ls.words);
    const dlg = [1, 2].map((d) => ls.words.filter((w) => w.d === d));
    app.innerHTML = `<a class="back" href="#/book/${bk.book}">${ic('back')}<span>${esc(bk.title)}</span></a>
      <h1>Bài ${ls.n} · <span class="zh">${esc(ls.title_zh)}</span></h1>
      <p class="sub">${esc(ls.title_vi)} · ${ls.words.length} từ · đã học ${learned}</p>
      <div class="btns">
        <a class="btn primary" href="#/book/${bk.book}/${ls.n}?cards=new&n=10">Học 10 từ mới</a>
        <a class="btn" href="#/book/${bk.book}/${ls.n}?cards=new">Học cả bài</a>
        <a class="btn" href="#/book/${bk.book}/${ls.n}?cards=quiz">Kiểm tra cả bài</a>
      </div>
      <div class="card" id="aud-lesson" style="display:none"></div>
      <div id="pk-area"></div>
      <h2>Từ mới</h2>
      ${dlg.map((ws, i) => ws.length ? `<h2>Hội thoại ${i + 1} · ${ws.length} từ</h2><div class="card">${ws.map((w) => {
        const it = S.items[tbId(w.hz)];
        const hv = Hanzi.guessHV(w.hz);
        return `<div class="row space li-row ai-start">
          <span class="grow"><span class="note">${w.n}.</span> <span class="zh sz-s">${esc(w.hz)}</span> <span class="py">${esc(w.py)}</span><br>
          <span>${esc(w.vi)}</span>${hv ? ` <span class="note">· ${esc(hv)}</span>` : ''}</span>
          ${it && it.status !== 'chua_hoc' ? `${stBadge(it.status)}` : ''}
          ${sayBtn(w.hz)}</div>`;
      }).join('')}</div>` : '').join('')}
      <p class="note">Nghĩa tiếng Việt viết theo nghĩa thường dùng; nếu sách dùng nghĩa khác, theo nghĩa trong sách.</p>`;
    $$('[data-say]', app).forEach((b) => b.addEventListener('click', () => speak([{ text: b.dataset.say }])));
    loadPack().then((p) => {
      const area = $('#pk-area');
      if (!area) return;
      const L = p && p.books[String(bk.book)] && p.books[String(bk.book)].lessons[String(ls.n)];
      if (!L) { area.innerHTML = ''; return; }
      area.innerHTML = packLessonHTML(L, bk.book);
      bindPackLesson(L, area);
    });
    (async () => {
      const box = $('#aud-lesson');
      const pre = bk.book + '/' + String(ls.n).padStart(2, '0') + '-';
      const keys = (await audioKeys(bk.book)).filter((k) => k.startsWith(pre));
      if (!box) return;
      if (!keys.length) { box.remove(); return; }
      box.style.display = '';
      box.innerHTML = `<b>File nghe của sách</b><div class="btns">${keys.map((k) => `<button class="btn small" data-trk="${esc(k)}">${ic('play')} ${esc(k.split('/')[1])}</button>`).join('')}</div>
        <audio class="w-full mt-2" id="aud-pl" controls style="display:none"></audio>
        <div class="row wrap"><span class="note">Tốc độ:</span>${[0.75, 0.9, 1].map((r) => `<button class="btn small" data-rate="${r}">${r}×</button>`).join('')}</div>`;
      const pl = $('#aud-pl');
      $$('[data-trk]', box).forEach((b) => b.addEventListener('click', async () => {
        if (pl.dataset.key === b.dataset.trk && pl.src) { if (pl.paused) pl.play(); else pl.pause(); return; }
        const blob = await AudioDB.get(b.dataset.trk);
        if (!blob) return;
        if (audioURL) URL.revokeObjectURL(audioURL);
        audioURL = URL.createObjectURL(blob);
        pl.src = audioURL; pl.style.display = ''; pl.dataset.key = b.dataset.trk; pl.play();
        if (!pl._bound) { pl._bound = true; const sync = () => $$('[data-trk]').forEach((x) => setPlaying(x, x.dataset.trk === pl.dataset.key && !pl.paused)); ['play', 'pause', 'ended'].forEach((ev) => pl.addEventListener(ev, sync)); }
        $$('[data-trk]', box).forEach((x) => x.classList.toggle('primary', x === b));
      }));
      $$('[data-rate]', box).forEach((b) => b.addEventListener('click', () => { pl.playbackRate = Number(b.dataset.rate); }));
    })();
  }

  /* ---------- v1.12: Đọc hiểu · Thi thử thích ứng · Luyện nói ---------- */
  const R_LV = { 1: 'A2', 2: 'A2+', 3: 'B1 · cấp 3', 4: 'B1+', 5: 'B2 · cấp 4' };
  const R_TYPE = { notice: 'Thông báo', message: 'Tin nhắn / thư', ad: 'Quảng cáo', schedule: 'Lịch / bảng', article: 'Bài viết', dialogue: 'Hội thoại' };
  const zhBlock = (t) => esc(t).replace(/\n/g, '<br>');
  function practiceLinks() {
    const r = DATA.reading;
    if (!r) return '';
    const last = Object.values(S.mocks).sort((a, b) => b.ts - a.ts)[0];
    return `<div class="list">
      <a class="card row plain" href="#/mock"><span class="grow"><b>Thi thử TOCFL thích ứng</b><br><span class="note">Nghe + đọc, câu khó dần hoặc dễ dần theo bạn, điểm /100${last ? ` · lần gần nhất: nghe ${last.L}, đọc ${last.R}` : ''}</span></span><span class="go">${ic('next')}</span></a>
      <a class="card row plain" href="#/read"><span class="grow"><b>Đọc hiểu kiểu TOCFL</b><br><span class="note">${r.passages.length} bài: thông báo, tin nhắn, quảng cáo, bài viết · 5 mức độ</span></span><span class="go">${ic('next')}</span></a>
      <a class="card row plain" href="#/speak"><span class="grow"><b>Luyện nói theo</b><br><span class="note">Nghe câu mẫu, nói theo, máy nghe và chấm từng chữ</span></span><span class="go">${ic('next')}</span></a>
    </div>`;
  }

  function viewRead(parts) {
    const R = DATA.reading;
    const ps = R.passages.find((x) => x.id === parts[0]);
    if (!ps) {
      app.innerHTML = `<a class="back" href="#/listen">${ic('back')}<span>Nghe & đọc</span></a><h1>Đọc hiểu kiểu TOCFL</h1>
        <p class="sub">Đọc không có pinyin như khi thi. Chữ nào không đọc được, bật nút 查 rồi chạm vào chữ để tra. ${esc(R.note_vi)}</p>
        ${[1, 2, 3, 4, 5].map((lv) => `<h2>Mức ${lv} <span class="note">· ${R_LV[lv]}</span></h2><div class="list">${R.passages.filter((x) => x.level === lv).map((x) => {
          const r = S.reading[x.id];
          return `<a class="card row plain" href="#/read/${x.id}"><span class="grow"><b>${esc(x.title_vi)}</b><br><span class="note">${esc(R_TYPE[x.type] || x.type)} · ${x.questions.length} câu${r ? ` · đã làm ${r.score}/${r.total}` : ''}</span></span>${r ? `<span class="badge ${r.score === r.total ? 'da_vung' : 'chua_vung'}">${r.score}/${r.total}</span>` : '<span class="go">' + ic('next') + '</span>'}</a>`;
        }).join('')}</div>`).join('')}`;
      return;
    }
    const ans = ps.questions.map(() => null);
    let done = false;
    const t0 = Date.now();
    function draw() {
      const idx = R.passages.indexOf(ps), nx = R.passages[idx + 1];
      app.innerHTML = `<a class="back" href="#/read">${ic('back')}<span>Đọc hiểu</span></a>
        <h1>${esc(ps.title_vi)}</h1><p class="note">${esc(R_TYPE[ps.type] || ps.type)} · mức ${ps.level} (${R_LV[ps.level]})</p>
        <div class="card"><div class="line-zh lh-zh">${zhBlock(ps.zh)}</div>
          ${done ? `<details class="mt-2"><summary class="note">Xem bản dịch</summary><p>${esc(ps.vi)}</p></details>` : ''}</div>
        ${ps.questions.map((qq, qi) => `<div class="card" data-q="${qi}"><div class="line-zh">${qi + 1}. ${esc(qq.q)}</div>
          <div class="opts">${qq.options.map((o, oi) => {
            let cls = '';
            if (done) cls = oi === qq.answer ? 'right' : ans[qi] === oi ? 'wrong' : '';
            else if (ans[qi] === oi) cls = 'sel';
            return `<button class="opt ${cls}" data-o="${oi}" ${done ? 'disabled' : ''}>${'ABCD'[oi]}. ${esc(o)}</button>`;
          }).join('')}</div>${done ? `<p class="note">${esc(qq.explain_vi)}</p>` : ''}</div>`).join('')}
        <div class="btns">${done ? `<button class="btn" id="b-again">Làm lại</button>${nx ? `<a class="btn primary" id="b-next" href="#/read/${nx.id}">Bài tiếp ${ic('next')}</a>` : ''}`
          : '<button class="btn primary" id="b-submit">Chấm điểm</button>'}</div>
        ${done ? `<p class="note">Thời gian: ${Math.round((Date.now() - t0) / 1000)} giây. Khi thi thật bạn có khoảng 100 giây cho mỗi câu.</p>` : ''}`;
      $$('[data-q]', app).forEach((c) => $$('.opt', c).forEach((b) => b.addEventListener('click', () => {
        if (done) return;
        ans[Number(c.dataset.q)] = Number(b.dataset.o); draw();
      })));
      const sb = $('#b-submit');
      if (sb) sb.addEventListener('click', () => {
        if (ans.some((a) => a === null)) { toastWarn('Còn Câu Chưa Chọn Đáp Án.', 'Chọn đáp án cho mọi câu rồi nộp bài.'); return; }
        done = true;
        const score = ans.filter((a, i) => a === ps.questions[i].answer).length;
        S.reading[ps.id] = { date: today(), score, total: ps.questions.length };
        markTask('reading'); save(); draw(); window.scrollTo(0, 0);
      });
      const ag = $('#b-again');
      if (ag) ag.addEventListener('click', () => { ans.fill(null); done = false; draw(); });
    }
    draw();
  }

  /* Thi thử thích ứng: ước lượng năng lực θ bằng EAP (mô hình Rasch có đoán mò), chọn câu có độ khó gần θ nhất. */
  function eap(resp) {
    if (!resp.length) return { th: 0, sd: 1.5 };
    let sw = 0, s1 = 0, s2 = 0;
    for (let th = -4; th <= 4.001; th += 0.1) {
      let lp = -th * th / (2 * 1.5 * 1.5);
      resp.forEach((r) => { const P = r.c + (1 - r.c) / (1 + Math.exp(-1.3 * (th - r.b))); lp += Math.log(r.ok ? P : 1 - P); });
      const w = Math.exp(lp); sw += w; s1 += w * th; s2 += w * th * th;
    }
    const m = s1 / sw;
    return { th: m, sd: Math.sqrt(Math.max(0, s2 / sw - m * m)) };
  }
  const thScore = (th) => Math.max(0, Math.min(100, Math.round(47 + 15 * th)));
  const scoreLevel = (s) => s >= 62 ? 'khoảng cấp 4 (B2)' : s >= 47 ? 'khoảng cấp 3 (B1)' : s >= 32 ? 'khoảng cấp 2 (A2)' : 'dưới cấp 2';
  const MOCK_MODES = { short: { L: 8, R: 12, name: 'Ngắn' }, full: { L: 16, R: 24, name: 'Đầy đủ' } };

  function viewMock(parts, q) {
    const R = DATA.reading;
    const mode = MOCK_MODES[q.get('m')] ? q.get('m') : null;
    if (!mode) {
      const hist = Object.values(S.mocks).sort((a, b) => b.ts - a.ts).slice(0, 8);
      app.innerHTML = `<a class="back" href="#/listen">${ic('back')}<span>Nghe & đọc</span></a><h1>Thi thử TOCFL thích ứng</h1>
        <p class="sub">Giống thi máy tính (CAT) của TOCFL: làm đúng thì câu sau khó hơn, sai thì dễ hơn. Phần nghe trước, phần đọc sau. Bài nghe chỉ phát một lần, mỗi câu có 10 giây. Không quay lại câu trước.</p>
        <div class="list">
          <button class="card row ta-l w-full" data-m="short"><span class="grow"><b>Bản ngắn · khoảng 20 phút</b><br><span class="note">${MOCK_MODES.short.L} câu nghe + ${MOCK_MODES.short.R} câu đọc</span></span><span class="go">${ic('next')}</span></button>
          <button class="card row ta-l w-full" data-m="full"><span class="grow"><b>Bản đầy đủ · khoảng 45 phút</b><br><span class="note">${MOCK_MODES.full.L} câu nghe + ${MOCK_MODES.full.R} câu đọc (đề thật khoảng 35 + 35 câu)</span></span><span class="go">${ic('next')}</span></button>
        </div>
        <p class="note">Điểm /100 là ước lượng theo đề do Claude soạn, không phải điểm chính thức. Mốc tham khảo: khoảng 47 điểm mỗi phần ≈ cấp 3, khoảng 62 ≈ cấp 4.</p>${window.speechSynthesis ? '' : warnHTML('Máy Không Đọc Được Giọng Nói.', 'Phần nghe sẽ hiện chữ thay cho âm thanh.')}
        ${hist.length ? `<h2>Các lần thi</h2><div class="card">${hist.map((h) => `<div class="row space li-row"><span>${esc(h.date)} · ${esc(MOCK_MODES[h.mode] ? MOCK_MODES[h.mode].name : h.mode)}</span><span>Nghe <b>${h.L}</b> · Đọc <b>${h.R}</b></span></div>`).join('')}</div>` : ''}`;
      $$('[data-m]', app).forEach((b) => b.addEventListener('click', () => { location.hash = '#/mock?m=' + b.dataset.m; }));
      return;
    }
    const cfg = MOCK_MODES[mode];
    const T = { sec: 'L', resp: { L: [], R: [] }, log: [], usedL: new Set(), usedP: new Set(), cur: null, phase: 'intro' };
    const readLimit = cfg.R * 100; // giây cho cả phần đọc
    let readStart = 0;
    const pick = (pool, used, th, lvOf) => {
      const left = pool.filter((x) => !used.has(x.id));
      if (!left.length) return null;
      const target = th + 3;
      const best = Math.min(...left.map((x) => Math.abs(lvOf(x) - target)));
      const cand = left.filter((x) => Math.abs(lvOf(x) - target) <= best + 0.01);
      return cand[Math.floor(Math.random() * cand.length)];
    };
    function nextL() {
      if (T.resp.L.length >= cfg.L) return startR();
      const it = pick(R.listen_items, T.usedL, eap(T.resp.L).th, (x) => x.level);
      if (!it) return startR();
      T.usedL.add(it.id);
      T.cur = { kind: 'L', it, sel: null };
      T.phase = 'listen'; draw();
      if (!window.speechSynthesis) { startAnswer(); return; }
      speak(it.lines.map((l) => ({ text: l.zh, speaker: l.speaker })), (i) => { if (i === -1 && T.cur && T.cur.it === it && T.phase === 'listen') startAnswer(); });
    }
    function startAnswer() {
      T.phase = 'answer'; draw();
      if (examTimer) clearInterval(examTimer);
      const t0 = Date.now();
      examTimer = setInterval(() => {
        const left = Math.max(0, EXAM_SECONDS - (Date.now() - t0) / 1000);
        const cd = $('#cd'), bar = $('#cdbar');
        if (cd) cd.textContent = Math.ceil(left);
        if (bar) { bar.style.width = (left / EXAM_SECONDS * 100) + '%'; bar.style.background = left < 3.5 ? 'var(--bad)' : ''; }
        if (left <= 0) commit();
      }, 100);
    }
    function startR() {
      if (examTimer) { clearInterval(examTimer); examTimer = null; }
      stopSpeak();
      T.sec = 'R'; T.phase = 'rintro'; T.cur = null; draw();
    }
    function nextR() {
      if (T.resp.R.length >= cfg.R || (Date.now() - readStart) / 1000 > readLimit) return finish();
      const c = T.cur;
      if (c && c.kind === 'R' && c.qi + 1 < c.ps.questions.length) { T.cur = { kind: 'R', ps: c.ps, qi: c.qi + 1, sel: null }; T.phase = 'answer'; draw(); return; }
      const ps = pick(R.passages, T.usedP, eap(T.resp.R).th, (x) => x.level);
      if (!ps) return finish();
      T.usedP.add(ps.id);
      T.cur = { kind: 'R', ps, qi: 0, sel: null }; T.phase = 'answer'; draw();
    }
    function commit() {
      if (examTimer) { clearInterval(examTimer); examTimer = null; }
      const c = T.cur;
      if (!c) return;
      if (c.kind === 'L') {
        const ok = c.sel === c.it.answer;
        T.resp.L.push({ b: c.it.level - 3, c: 1 / 3, ok });
        T.log.push({ kind: 'L', it: c.it, sel: c.sel, ok });
        T.cur = null; nextL();
      } else {
        const qq = c.ps.questions[c.qi];
        const ok = c.sel === qq.answer;
        T.resp.R.push({ b: c.ps.level - 3, c: 0.25, ok });
        T.log.push({ kind: 'R', ps: c.ps, qq, sel: c.sel, ok });
        nextR();
      }
    }
    function finish() {
      if (examTimer) { clearInterval(examTimer); examTimer = null; }
      const L = thScore(eap(T.resp.L).th), Rs = thScore(eap(T.resp.R).th);
      const ts = Date.now();
      S.mocks[ts] = { ts, date: today(), mode, L, R: Rs, nL: T.resp.L.length, nR: T.resp.R.length,
        okL: T.resp.L.filter((r) => r.ok).length, okR: T.resp.R.filter((r) => r.ok).length };
      markTask('mock_listening'); markTask('mock_reading'); save();
      T.phase = 'done'; T.result = S.mocks[ts]; draw(); window.scrollTo(0, 0);
    }
    function optsHTML(options, sel) {
      return `<div class="opts">${options.map((o, oi) => `<button class="opt ${sel === oi ? 'sel' : ''}" data-o="${oi}">${'ABCD'[oi]}. ${esc(o)}</button>`).join('')}</div>`;
    }
    function draw() {
      const head = `<a class="back" href="#/mock">${ic('back')}<span>Thoát bài thi</span></a>`;
      if (T.phase === 'intro') {
        app.innerHTML = `${head}<h1>Phần 1 · Nghe</h1><div class="card"><p>${cfg.L} câu. Mỗi bài nghe phát <b>một lần</b>, sau đó câu hỏi hiện ra với <b>${EXAM_SECONDS} giây</b> để chọn. Bấm <b>Tiếp</b> để chốt sớm.</p><p class="note">Đeo tai nghe và để âm lượng vừa nghe.</p></div><div class="btns"><button class="btn primary" id="b-go">Bắt đầu nghe</button></div>`;
        $('#b-go').addEventListener('click', nextL); return;
      }
      if (T.phase === 'rintro') {
        app.innerHTML = `${head}<h1>Phần 2 · Đọc</h1><div class="card"><p>${cfg.R} câu, tổng thời gian <b>${Math.round(readLimit / 60)} phút</b>. Đọc không có pinyin. Chọn đáp án rồi bấm <b>Tiếp</b>, không quay lại được.</p></div><div class="btns"><button class="btn primary" id="b-go">Bắt đầu đọc</button></div>`;
        $('#b-go').addEventListener('click', () => { readStart = Date.now(); nextR(); }); return;
      }
      if (T.phase === 'done') return drawResult();
      const c = T.cur;
      if (c.kind === 'L') {
        const n = T.resp.L.length + 1;
        if (T.phase === 'listen') {
          app.innerHTML = `${head}<h1>Nghe · câu ${n}/${cfg.L}</h1><div class="empty"><div class="big">${ic('head')}</div><p>Đang phát bài nghe (một lần)…</p>
            <div class="btns jc"><button class="btn small" id="b-skipaudio">Vào câu hỏi</button></div></div>`;
          $('#b-skipaudio').addEventListener('click', () => { stopSpeak(); startAnswer(); });
          return;
        }
        app.innerHTML = `${head}<div class="card exam-bar"><div class="row space"><b>Nghe · câu ${n}/${cfg.L}</b><span class="cd" id="cd">${EXAM_SECONDS}</span></div>
            <div class="progress-line"><i class="w-full" id="cdbar"></i></div></div>
          ${window.speechSynthesis ? '' : `<div class="card">${warnHTML('Máy Không Đọc Được Giọng Nói.', 'Đọc lời thoại bên dưới thay cho phần nghe.')}${c.it.lines.map((l) => `<div class="line-zh">${esc(l.speaker || '')} ${esc(l.zh)}</div>`).join('')}</div>`}
          <div class="card"><div class="line-zh">${esc(c.it.q)}</div>${optsHTML(c.it.options, c.sel)}</div>
          <div class="btns"><button class="btn primary" id="b-next">Tiếp ${ic('next')}</button></div>`;
      } else {
        const n = T.resp.R.length + 1;
        const left = Math.max(0, readLimit - (Date.now() - readStart) / 1000);
        const qq = c.ps.questions[c.qi];
        app.innerHTML = `${head}<div class="card exam-bar"><div class="row space"><b>Đọc · câu ${n}/${cfg.R}</b><span class="note">còn ${Math.floor(left / 60)}:${String(Math.floor(left % 60)).padStart(2, '0')}</span></div></div>
          <div class="card"><div class="line-zh lh-zh">${zhBlock(c.ps.zh)}</div></div>
          <div class="card"><div class="line-zh">${esc(qq.q)}</div>${optsHTML(qq.options, c.sel)}</div>
          <div class="btns"><button class="btn primary" id="b-next">Tiếp ${ic('next')}</button></div>`;
      }
      $$('.opt', app).forEach((b) => b.addEventListener('click', () => {
        T.cur.sel = Number(b.dataset.o);
        $$('.opt', app).forEach((x) => x.classList.toggle('sel', x === b));
      }));
      $('#b-next').addEventListener('click', () => {
        if (T.cur.sel === null && !confirmSkip()) return;
        commit();
      });
    }
    let skipWarned = false;
    function confirmSkip() { if (skipWarned) return true; skipWarned = true; toastWarn('Chưa Chọn Đáp Án.', 'Bấm Tiếp lần nữa để bỏ qua câu này.'); return false; }
    function drawResult() {
      const r = T.result;
      const row = (x, i) => {
        const opts = x.kind === 'L' ? x.it.options : x.qq.options;
        const a = x.kind === 'L' ? x.it.answer : x.qq.answer;
        const lv = x.kind === 'L' ? x.it.level : x.ps.level;
        return `<details class="card"><summary class="row space"><span>${x.ok ? ic('ok') : ic('bad')} ${i + 1}. ${x.kind === 'L' ? 'Nghe' : 'Đọc'} · mức ${lv}</span><span class="note">${esc(x.kind === 'L' ? x.it.q : x.qq.q)}</span></summary>
          ${x.kind === 'L' ? `${x.it.lines.map((l) => `<div class="line-zh">${esc(l.speaker || '')}：${esc(l.zh)}</div>`).join('')}<p class="note">${esc(x.it.vi)}</p>` : `<div class="line-zh lh-zh">${zhBlock(x.ps.zh)}</div><p class="note">${esc(x.ps.vi)}</p>`}
          <p>Đáp án: <b>${'ABCD'[a]}. ${esc(opts[a])}</b>${x.sel !== null && x.sel !== a ? ` · bạn chọn ${'ABCD'[x.sel]}. ${esc(opts[x.sel])}` : x.sel === null ? ' · bạn bỏ trống' : ''}</p>
          <p class="note">${esc(x.kind === 'L' ? x.it.explain_vi : x.qq.explain_vi)}</p></details>`;
      };
      app.innerHTML = `<a class="back" href="#/mock">${ic('back')}<span>Thi thử</span></a><h1>Kết quả thi thử</h1>
        <div class="stats"><div class="stat"><b>${r.L}</b><span>Nghe /100 · đúng ${r.okL}/${r.nL}</span></div><div class="stat"><b>${r.R}</b><span>Đọc /100 · đúng ${r.okR}/${r.nR}</span></div></div>
        <div class="card"><p>Nghe: <b>${scoreLevel(r.L)}</b>. Đọc: <b>${scoreLevel(r.R)}</b>.</p>
          <p class="note">Điểm tính theo độ khó của các câu bạn làm đúng, không chỉ số câu đúng. Đây là ước lượng từ đề do Claude soạn, chỉ để theo dõi tiến bộ, không thay cho điểm thi chính thức.</p></div>
        <h2>Xem lại từng câu</h2>${T.log.map(row).join('')}
        <div class="btns"><a class="btn" href="#/mock">Về trang thi thử</a><a class="btn primary" href="#/mock?m=${esc(mode)}&r=${Date.now()}">Thi lại</a></div>`;
    }
    draw();
  }

  /* Luyện nói: nghe mẫu → nói theo → máy nhận dạng giọng (Web Speech API) và so từng chữ. */
  const plainPy = (c) => {
    const o = Hanzi.dict.cpy[c];
    const p = o ? Object.keys(o).sort((a, b) => o[b] - o[a])[0] : Hanzi.dict.py[c] || '';
    return p.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  };
  function sentencePy(zh) {
    return Hanzi.segment(zh).map((s) => s.han ? (s.word && s.word.pinyin ? s.word.pinyin : Hanzi.guessPinyin(s.text)) : s.text.trim()).filter(Boolean).join(' ');
  }
  function compareSpeech(target, heard) {
    const T = Array.from(target).filter(Hanzi.isHan), H = Array.from(heard).filter(Hanzi.isHan);
    const eq = (a, b) => a === b ? 2 : plainPy(a) && plainPy(a) === plainPy(b) ? 1 : 0;
    // căn hai chuỗi (LCS có trọng số): 2 = đúng chữ, 1 = cùng âm khác chữ
    const n = T.length, m = H.length, dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) {
      const e = eq(T[i], H[j]);
      dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1], e ? e + dp[i + 1][j + 1] : 0);
    }
    const marks = new Array(n).fill(0);
    let i = 0, j = 0;
    while (i < n && j < m) {
      const e = eq(T[i], H[j]);
      if (e && dp[i][j] === e + dp[i + 1][j + 1]) { marks[i] = e; i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
      else j++;
    }
    const score = n ? Math.round(marks.reduce((s, x) => s + (x === 2 ? 1 : x === 1 ? 0.6 : 0), 0) / n * 100) : 0;
    return { chars: T, marks, score };
  }
  let practiceCleanup = null;
  function viewSpeak(parts, q) {
    const list = DATA.reading.speaking;
    const custom = q.get('t');
    let idx = Math.max(0, list.findIndex((x) => x.id === parts[0]));
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    let rec = null, media = null, chunks = [], myURL = null, last = null, listening = false;
    practiceCleanup = () => { try { rec && rec.abort(); } catch (e) {} try { media && media.state === 'recording' && media.stop(); } catch (e) {} };
    const cur = () => custom ? { id: 'custom', level: 0, zh: custom, vi: '' } : list[idx];
    function draw() {
      const s = cur();
      const best = S.speak[s.id];
      app.innerHTML = `<a class="back" href="#/listen">${ic('back')}<span>Nghe & đọc</span></a><h1>Luyện nói theo</h1>
        ${SR ? '' : '<div class="card"><p class="note">Trình duyệt này chưa hỗ trợ nhận dạng giọng nói. Bạn vẫn ghi âm và nghe lại để tự so với mẫu được. Muốn máy chấm, mở trang bằng <b>Chrome</b> (Android, máy tính) hoặc <b>Safari</b> trên iPhone (cần bật Siri / Đọc chính tả).</p></div>'}
        <div class="card">
          <div class="row space"><span class="note">${custom ? 'Câu của bạn' : `Câu ${idx + 1}/${list.length} · mức ${s.level}`}</span>${best ? `<span class="badge ${best.best >= 90 ? 'da_vung' : 'chua_vung'}">tốt nhất ${best.best}%</span>` : ''}</div>
          <div class="zh sz-m lh-zh my-2" id="sp-zh">${esc(s.zh)}</div>
          <div class="py">${esc(sentencePy(s.zh))}</div>
          ${s.vi ? `<div class="note mt-1">${esc(s.vi)}</div>` : ''}
          <div class="btns">
            <button class="btn" id="b-model">${ic('vol')} Nghe mẫu</button><button class="btn" id="b-slow">${ic('slow')} Chậm</button>
            ${SR ? `<button class="btn primary" id="b-say">${listening ? ic('mic') + ' Đang nghe… bấm để dừng' : ic('mic') + ' Nói theo'}</button>` : ''}
            ${window.MediaRecorder ? `<button class="btn" id="b-recme">${media && media.state === 'recording' ? '<span class="rec-live">' + ic('rec') + '</span> Dừng ghi' : ic('rec') + ' Ghi âm'}</button>${myURL ? '<button class="btn" id="b-playme">' + ic('vol') + ' Nghe lại giọng mình</button>' : ''}` : ''}
          </div>
          <div id="sp-res">${last ? resultHTML(last) : ''}</div>
        </div>
        <p class="note">Máy chỉ nhận ra chữ bạn nói, <b>không chấm thanh điệu</b>. Chữ xanh: máy nghe đúng. Chữ cam: đúng âm nhưng máy hiểu thành chữ khác (thường do sai thanh hoặc nói chưa rõ). Chữ đỏ: máy không nghe được. Nói theo câu mẫu nhiều lần, rồi ghi âm và nghe lại để tự so thanh điệu.</p>
        ${custom ? '' : `<div class="btns"><button class="btn" id="b-prev" ${idx ? '' : 'disabled'}>${ic('back')} Câu trước</button><button class="btn" id="b-next">Câu sau ${ic('next')}</button></div>`}
        <h2>Luyện câu khác</h2>
        <div class="card"><textarea id="sp-own" rows="2" placeholder="Dán hoặc gõ câu tiếng Trung bất kỳ">${custom ? esc(custom) : ''}</textarea><div class="btns"><button class="btn" id="b-own">Luyện câu này</button></div></div>
        <h2>Danh sách câu mẫu</h2><div class="card">${list.map((x, i) => `<a href="#/speak/${x.id}" class="row space li-row plain"><span class="zh">${esc(x.zh)}</span><span class="note">${S.speak[x.id] ? S.speak[x.id].best + '%' : 'mức ' + x.level}</span></a>`).join('')}</div>`;
      $('#b-model').addEventListener('click', () => speak([{ text: s.zh }]));
      $('#b-slow').addEventListener('click', () => { const r0 = S.settings.rate; S.settings.rate = 0.55; speak([{ text: s.zh }]); S.settings.rate = r0; });
      const say = $('#b-say');
      if (say) say.addEventListener('click', () => listening ? rec && rec.stop() : listen(s));
      const rm = $('#b-recme');
      if (rm) rm.addEventListener('click', toggleRecord);
      const pm = $('#b-playme');
      if (pm) pm.addEventListener('click', () => new Audio(myURL).play());
      const pv = $('#b-prev'), nx = $('#b-next');
      if (pv) pv.addEventListener('click', () => { location.hash = '#/speak/' + list[idx - 1].id; });
      if (nx) nx.addEventListener('click', () => { location.hash = '#/speak/' + list[(idx + 1) % list.length].id; });
      $('#b-own').addEventListener('click', () => {
        const t = $('#sp-own').value.trim();
        if (!Array.from(t).some(Hanzi.isHan)) { toastWarn('Chưa Có Chữ Hán.', 'Nhập câu có chữ Hán.'); return; }
        location.hash = '#/speak?t=' + encodeURIComponent(t);
      });
    }
    function resultHTML(r) {
      return `<div class="mt-3"><div class="zh no-tone sz-m">${r.chars.map((c, i) => `<span class="${r.marks[i] === 2 ? 'mk-ok' : r.marks[i] === 1 ? 'mk-mid' : 'mk-bad'}">${esc(c)}</span>`).join('')}</div>
        <div class="row space"><span class="note">Máy nghe được: ${esc(r.heard || '(không có)')}</span><b class="sz-s">${r.score}%</b></div></div>`;
    }
    function listen(s) {
      stopSpeak();
      rec = new SR();
      rec.lang = 'zh-TW'; rec.interimResults = false; rec.maxAlternatives = 5; rec.continuous = false;
      listening = true; draw();
      rec.onresult = (e) => {
        const alts = Array.from(e.results[0] || []).map((a) => a.transcript);
        let bestR = null;
        alts.forEach((h) => { const r = compareSpeech(s.zh, h); r.heard = h; if (!bestR || r.score > bestR.score) bestR = r; });
        last = bestR;
        if (bestR) {
          const o = S.speak[s.id] || { best: 0, tries: 0 };
          S.speak[s.id] = { date: today(), best: Math.max(o.best, bestR.score), tries: o.tries + 1, last: bestR.score };
          save();
        }
      };
      rec.onerror = (e) => { toastErr(e.error === 'not-allowed' || e.error === 'service-not-allowed' ? new Err('Chưa cho phép dùng micro.', 'Cho phép micro trong cài đặt trình duyệt rồi thử lại.') : e.error === 'no-speech' ? new Err('Không nghe thấy tiếng.', 'Nói to và rõ hơn rồi thử lại.') : new Err('Không nhận dạng được giọng nói (' + e.error + ').', 'Thử lại sau.')); };
      rec.onend = () => { listening = false; if (location.hash.startsWith('#/speak')) draw(); };
      try { rec.start(); } catch (e) { listening = false; toastErr(new Err('Không Mở Được Micro.', 'Cho phép dùng micro rồi thử lại.')); draw(); }
    }
    async function toggleRecord() {
      if (media && media.state === 'recording') { media.stop(); return; }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        media = new MediaRecorder(stream); chunks = [];
        media.ondataavailable = (e) => chunks.push(e.data);
        media.onstop = () => {
          stream.getTracks().forEach((t) => t.stop());
          if (myURL) URL.revokeObjectURL(myURL);
          myURL = URL.createObjectURL(new Blob(chunks, { type: media.mimeType || 'audio/webm' }));
          if (location.hash.startsWith('#/speak')) draw();
        };
        media.start(); draw();
        setTimeout(() => { if (media && media.state === 'recording') media.stop(); }, 15000);
      } catch (e) { toastErr(new Err('Không Mở Được Micro.', 'Cho phép dùng micro rồi thử lại.')); }
    }
    draw();
  }

  function viewScript(sc, q) {
    let mode = q.get('mode') || '1';
    const answers = sc.questions.map(() => null);
    let submitted = false;
    let playing = -1;
    // Thi thật (giống CAT): nghe bài một lần, rồi từng câu hỏi hiện ra với 10 giây, không quay lại được.
    let exam = null; // { phase: 'listen' | 'answer', qi, left }
    let examUsed = false;

    function doSubmit() {
      submitted = true;
      stopSpeak();
      const score = answers.filter((a, i) => a === sc.questions[i].answer).length;
      S.listening[sc.id] = { date: today(), score, total: sc.questions.length, exam: examUsed || undefined };
      const plan = planFor(today());
      if (plan.listen === sc.id) markTask(mode === '1' ? 'listening' : 'reading');
      save();
      draw();
    }
    function startExam() {
      answers.fill(null); submitted = false; examUsed = true;
      exam = { phase: 'listen', qi: 0, left: EXAM_SECONDS };
      draw();
      if (!window.speechSynthesis) { startQ(); return; }
      speak(sc.lines.map((l) => ({ text: l.zh, speaker: l.speaker })), (i) => { if (i === -1 && exam && exam.phase === 'listen') startQ(); });
    }
    function startQ() {
      exam.phase = 'answer'; exam.left = EXAM_SECONDS;
      draw();
      if (examTimer) clearInterval(examTimer);
      const t0 = Date.now();
      examTimer = setInterval(() => {
        if (!exam) { clearInterval(examTimer); examTimer = null; return; }
        exam.left = Math.max(0, EXAM_SECONDS - (Date.now() - t0) / 1000);
        const cd = $('#cd'), bar = $('#cdbar');
        if (cd) cd.textContent = Math.ceil(exam.left);
        if (bar) { bar.style.width = (exam.left / EXAM_SECONDS * 100) + '%'; bar.style.background = exam.left < 3.5 ? 'var(--bad)' : ''; }
        if (exam.left <= 0) nextQ();
      }, 100);
    }
    function nextQ() {
      clearInterval(examTimer); examTimer = null;
      exam.qi++;
      if (exam.qi >= sc.questions.length) { exam = null; doSubmit(); return; }
      startQ();
    }

    function qCard(qq, qi) {
      return `
          <div class="card" data-q="${qi}">
            <div class="row space"><div class="line-zh grow">${qi + 1}. ${esc(qq.q)}</div>${exam ? '' : `<button class="btn small" data-sayq="${qi}" aria-label="Nghe câu hỏi">${ic('vol')}</button>`}</div>
            <div class="py-line">${esc(qq.q_pinyin)}</div>
            <div class="opts">${qq.options.map((o, oi) => {
              let cls = '';
              if (submitted) cls = oi === qq.answer ? 'right' : answers[qi] === oi ? 'wrong' : '';
              else if (answers[qi] === oi) cls = 'sel';
              return `<button class="opt ${cls}" data-o="${oi}">${'ABC'[oi]}. ${esc(o)}</button>`;
            }).join('')}</div>
            ${submitted ? `${answers[qi] === null ? '<p class="note">' + ic('timer') + ' Hết giờ, chưa chọn đáp án.</p>' : ''}<p class="note">${esc(qq.explain_vi)}</p>` : ''}
          </div>`;
    }

    function draw() {
      if (exam) {
        const qq = sc.questions[exam.qi];
        app.innerHTML = `
          <a class="back" href="#/listen/${esc(sc.id)}">${ic('back')}<span>Thoát chế độ thi</span></a>
          <h1>${esc(sc.title_vi)} · Thi thật</h1>
          ${exam.phase === 'listen'
            ? `<div class="empty"><div class="big">${ic('head')}</div><p>Đang phát bài nghe (chỉ một lần)…</p><p class="note">Câu hỏi sẽ hiện ra khi bài nghe kết thúc, mỗi câu ${EXAM_SECONDS} giây.</p>
               <div class="btns jc"><button class="btn small" id="b-skipaudio">Bỏ qua, vào câu hỏi</button></div></div>`
            : `<div class="card exam-bar"><div class="row space"><b>Câu ${exam.qi + 1}/${sc.questions.length}</b><span class="cd" id="cd">${Math.ceil(exam.left)}</span></div>
               <div class="progress-line"><i id="cdbar" style="width:${exam.left / EXAM_SECONDS * 100}%"></i></div></div>
               ${qCard(qq, exam.qi)}`}`;
        const sk = $('#b-skipaudio');
        if (sk) sk.addEventListener('click', () => { stopSpeak(); startQ(); });
        $$('.opt', app).forEach((o) => o.addEventListener('click', () => { answers[exam.qi] = Number(o.dataset.o); nextQ(); }));
        return;
      }
      app.innerHTML = `
        <a class="back" href="#/listen">${ic('back')}<span>Luyện nghe</span></a>
        <h1>${esc(sc.title_vi)}</h1>
        <div class="row space wrap">
          <div class="seg" role="group" aria-label="Chế độ">
            <button data-m="1" class="${mode === '1' ? 'on' : ''}">1 · Chỉ nghe</button>
            <button data-m="2" class="${mode === '2' ? 'on' : ''}">2 · Chữ Hán</button>
            <button data-m="3" class="${mode === '3' ? 'on' : ''}">3 · Đầy đủ</button>
          </div>
          <div class="seg" role="group" aria-label="Tốc độ">
            ${[0.7, 0.85, 1].map((r) => `<button data-r="${r}" class="${S.settings.rate === r ? 'on' : ''}">${r === 1 ? 'Thường' : r === 0.85 ? 'Hơi chậm' : 'Chậm'}</button>`).join('')}
          </div>
        </div>
        <div class="btns"><button class="btn primary" id="b-play">${ic('play')} <span>Nghe cả bài</span></button></div>
        ${mode === '1' ? `<div class="btns"><button class="btn" id="b-exam">${ic('timer')} Thi thật: nghe 1 lần, ${EXAM_SECONDS} giây mỗi câu</button></div>` : ''}
        ${voices.length && !pickVoice() ? '<p class="note t-bad">Máy chưa có giọng đọc tiếng Trung. Vào Cài đặt → Chuyển văn bản thành giọng nói, tải giọng Tiếng Trung (Đài Loan).</p>' : ''}
        ${mode === '1' ? '<p class="note">Lần 1: chỉ nghe, không xem chữ. Bấm "Thi thật" để luyện đúng áp lực thi: hết giờ là mất câu.</p>' : `
        <div class="card">${sc.lines.map((ln, i) => `
          <div class="li-row li-top${playing === i ? ' on' : ''}" data-line="${i}">
            <div class="line-zh">${ln.speaker ? `<span class="spk">${esc(ln.speaker)}</span>` : ''}${esc(ln.zh)}</div>
            ${mode === '3' ? `<div class="py-line">${esc(ln.pinyin)}</div><div class="note">${esc(ln.vi)}</div>` : ''}
          </div>`).join('')}</div>`}
        <h2>Câu hỏi</h2>
        ${sc.questions.map(qCard).join('')}
        ${submitted
          ? `<div class="card"><b>Đúng ${answers.filter((a, i) => a === sc.questions[i].answer).length}/${sc.questions.length}</b>${examUsed ? ` <span class="badge">Thi thật</span>${answers.some((a) => a === null) ? ` <span class="note">· hết giờ ${answers.filter((a) => a === null).length} câu</span>` : ''}` : ''}<p class="note">Nghe lại ở chế độ 2 rồi 3 để bắt từ bị lỡ.</p><div class="btns"><button class="btn" id="b-again">Làm lại</button><a class="btn" href="#/">Về Hôm nay</a></div></div>`
          : '<div class="btns"><button class="btn primary" id="b-submit">Nộp bài</button></div>'}`;

      $$('[data-m]', app).forEach((b) => b.addEventListener('click', () => { mode = b.dataset.m; draw(); }));
      $$('[data-r]', app).forEach((b) => b.addEventListener('click', () => { S.settings.rate = Number(b.dataset.r); save(); draw(); }));
      $('#b-play').addEventListener('click', (e) => {
        const b = e.currentTarget, lab = $('span', b);
        const done = () => { setPlaying(b, false); lab.textContent = 'Nghe cả bài'; };
        if (b.classList.contains('is-on')) { b.classList.remove('is-on'); stopSpeak(); playing = -1; highlight(); done(); return; }
        b.classList.add('is-on'); setPlaying(b, true); lab.textContent = 'Tạm dừng';
        speak(sc.lines.map((l) => ({ text: l.zh, speaker: l.speaker })), (i) => { playing = i; highlight(); if (i < 0) { b.classList.remove('is-on'); done(); } });
      });
      const be = $('#b-exam'); if (be) be.addEventListener('click', startExam);
      $$('[data-line]', app).forEach((el) => el.addEventListener('click', () => { const l = sc.lines[Number(el.dataset.line)]; speak([{ text: l.zh, speaker: l.speaker }]); }));
      $$('[data-sayq]', app).forEach((b) => b.addEventListener('click', () => {
        const qq = sc.questions[Number(b.dataset.sayq)];
        speak([{ text: qq.q }].concat(qq.options.map((o) => ({ text: o }))));
      }));
      if (!submitted) $$('[data-q]', app).forEach((card) => $$('.opt', card).forEach((o) => o.addEventListener('click', () => {
        answers[Number(card.dataset.q)] = Number(o.dataset.o); draw();
      })));
      const sb = $('#b-submit');
      if (sb) sb.addEventListener('click', () => {
        if (answers.some((a) => a === null)) { toastWarn('Còn Câu Chưa Chọn Đáp Án.', 'Chọn đáp án cho mọi câu rồi nộp bài.'); return; }
        examUsed = false;
        doSubmit();
      });
      const ag = $('#b-again');
      if (ag) ag.addEventListener('click', () => { submitted = false; examUsed = false; answers.fill(null); draw(); });
    }
    function highlight() {
      $$('[data-line]', app).forEach((el) => { el.style.background = Number(el.dataset.line) === playing ? 'var(--accent-soft)' : ''; });
    }
    draw();
  }

  /* ---------- Trình độ tự tính ---------- */
  // Bậc: A1 (TOCFL 1) → A2 (TOCFL 2) → B1 (TOCFL 3, mục tiêu) → B2 (TOCFL 4).
  // Mốc A2 là sàn vì người dùng đã qua bài test A2. Mỗi kỹ năng có điều kiện riêng, tính lại sau mỗi lần học.
  const LV = ['A1', 'A2', 'B1', 'B2'];
  const LV_NAME = { A1: 'A1 · TOCFL 1', A2: 'A2 · TOCFL 2', B1: 'B1 · TOCFL 3', B2: 'B2 · TOCFL 4' };
  const SKILL_NAME = { vocab: 'Từ vựng', grammar: 'Ngữ pháp & liên từ', listening: 'Nghe', writing: 'Viết câu' };
  const isGood = (it) => it && it.status !== 'chua_hoc' && it.status !== 'chua_vung';
  function computeLevels() {
    const out = {};
    // Từ vựng: biết ≥ 60% số từ TBCL từ cấp 1 đến cấp n
    const known = knownHanzi();
    const cum = [0, 0, 0, 0], tot = [0, 0, 0, 0];
    DATA.tbcl.words.forEach((r) => {
      const ok = bankForms(r[1]).some((f) => known.has(f));
      for (let n = r[3]; n <= 4; n++) { tot[n - 1]++; if (ok) cum[n - 1]++; }
    });
    const vocabCrit = LV.map((l, i) => ({ ratio: cum[i] / tot[i], need: 0.6,
      text: 'Biết ' + cum[i] + '/' + Math.ceil(tot[i] * 0.6) + ' từ TOCFL cấp 1–' + (i + 1) }));
    out.vocab = vocabCrit;
    // Ngữ pháp: ≥ 70% liên từ cấp đó trở xuống luyện ổn; từ B1 cần thêm điểm ngữ pháp cấp A1 đến cấp đó luyện ổn (B1 ≥ 60%, B2 ≥ 85%)
    out.grammar = LV.map((l, i) => {
      const gps = DATA.grammar.points.filter((g) => LV.indexOf(g.level || 'B1') <= i).map((g) => S.items[g.id]);
      const gpOk = gps.filter(isGood).length;
      const its = DATA.conjunctions.pairs.filter((c) => LV.indexOf(c.level) <= i).map((c) => S.items[c.item_id]);
      const uniq = [...new Set(its)];
      const good = uniq.filter(isGood).length;
      let ratio = good / uniq.length / 0.7;
      let text = 'Luyện ổn ' + good + '/' + Math.ceil(uniq.length * 0.7) + ' liên từ A1–' + l;
      if (i >= 2) {
        const need = i === 2 ? 0.6 : 0.85;
        ratio = Math.min(ratio, gpOk / gps.length / need);
        text += ' và ' + gpOk + '/' + Math.ceil(gps.length * need) + ' điểm ngữ pháp A1–' + l;
      }
      return { ratio, need: 1, text };
    });
    // Nghe: số bài nghe đã làm và điểm trung bình
    const ls = Object.values(S.listening).filter((r) => r && r.total);
    const lAvg = ls.length ? ls.reduce((a, r) => a + r.score / r.total, 0) / ls.length : 0;
    const lCrit = [[0, 0], [0, 0], [4, 0.75], [12, 0.9]];
    out.listening = lCrit.map(([n, avg], i) => ({ ratio: n ? Math.min(ls.length / n, lAvg / avg) : 1, need: 1,
      text: n ? 'Làm ' + Math.min(ls.length, n) + '/' + n + ' bài nghe, điểm TB ' + Math.round(lAvg * 100) + '% (cần ' + avg * 100 + '%)' : '' }));
    // Viết: số bộ bài viết đã làm và tỉ lệ đúng
    const ws = Object.values(S.writing).filter((r) => r && r.total);
    const wAvg = ws.length ? ws.reduce((a, r) => a + r.correct / r.total, 0) / ws.length : 0;
    const wCrit = [[0, 0], [0, 0], [8, 0.75], [20, 0.9]];
    out.writing = wCrit.map(([n, avg], i) => ({ ratio: n ? Math.min(ws.length / n, wAvg / avg) : 1, need: 1,
      text: n ? 'Làm ' + Math.min(ws.length, n) + '/' + n + ' bộ bài viết, đúng TB ' + Math.round(wAvg * 100) + '% (cần ' + avg * 100 + '%)' : '' }));
    const res = {};
    Object.keys(out).forEach((k) => {
      const floor = FAMILY ? 0 : 1; // sàn A2 (đã thi đậu A2); người thân bắt đầu từ A1
      let lvl = floor;
      for (let i = floor + 1; i < 4; i++) { if (out[k][i].ratio >= out[k][i].need && lvl === i - 1) lvl = i; }
      const next = lvl < 3 ? out[k][lvl + 1] : null;
      res[k] = { level: LV[lvl], next: next ? { level: LV[lvl + 1], pct: Math.min(99, Math.round(next.ratio / next.need * 100)), text: next.text } : null };
    });
    // Tổng (đọc + nghe của đề TOCFL): thấp nhất trong từ vựng, ngữ pháp, nghe
    res.overall = LV[Math.min(...['vocab', 'grammar', 'listening'].map((k) => LV.indexOf(res[k].level)))];
    return res;
  }
  function setBrand(lv) {
    const b = $('#brand-lv');
    if (b) b.textContent = lv;
    document.title = '華語TOCFL ' + lv;
  }
  function checkLevelUp() {
    if (!DATA.tbcl) return;
    const r = computeLevels();
    setBrand(r.overall);
    const ups = [];
    let ritualLv = null;
    Object.keys(SKILL_NAME).concat(['overall']).forEach((k) => {
      const prev = S.levels[k];
      if (!prev) { S.levels[k] = r[k].level || r[k]; return; }
      const now = typeof r[k] === 'string' ? r[k] : r[k].level;
      if (LV.indexOf(now) > LV.indexOf(prev)) {
        S.levels[k] = now;
        S.levelLog.push({ skill: k, level: now, date: today() });
        if (k === 'overall' && window.RW) ritualLv = now;
        else ups.push(SKILL_NAME[k] + ' ' + now);
      }
    });
    save();
    if (ups.length) setTimeout(() => toast('Lên cấp! ' + ups.join(' · ')), 400);
    if (ritualLv) setTimeout(() => RW.ritual(ritualLv), ups.length ? 1600 : 400);
  }
  /* 玉匣 Hộp ngọc: ngọc bội theo cấp tổng (đọc + nghe); mục tiêu là cấp kế tiếp */
  function jadeBox(r) {
    if (!window.RW) return '';
    const cur = Math.max(1, LV.indexOf(r.overall));
    const earned = RW.LVS.slice(0, cur + 1);
    let goal = null, pct = 0;
    if (cur < LV.length - 1) {
      goal = LV[cur + 1];
      const ps = ['vocab', 'grammar', 'listening'].map((k) => (LV.indexOf(r[k].level) > cur ? 100 : (r[k].next ? r[k].next.pct : 0)));
      pct = Math.max(0, Math.min(99, Math.min(...ps)));
    }
    return RW.box9(earned, goal, pct);
  }
  function levelCard() {
    const r = computeLevels();
    const bar = (pct) => `<div class="progress-line mt-1 mb-0"><i style="width:${pct}%"></i></div>`;
    return `<div class="card">
      <div class="row space"><span>Tổng (đọc + nghe)</span><b class="sz-s">${esc(LV_NAME[r.overall])}</b></div>
      <p class="note mt-0 mb-3">Mục tiêu: B1 · TOCFL 3. Tự tính lại sau mỗi lần học, không cần Claude.</p>
      ${Object.keys(SKILL_NAME).map((k) => `<div class="li-row li-top">
        <div class="row space"><span>${esc(SKILL_NAME[k])}</span><span class="badge ${LV.indexOf(r[k].level) >= 2 ? 'da_vung' : 'moi'}">${esc(r[k].level)}</span></div>
        ${r[k].next ? `<div class="note">Lên ${esc(r[k].next.level)}: ${esc(r[k].next.text)}</div>${bar(r[k].next.pct)}` : '<div class="note">Đã đạt bậc cao nhất trên web ' + ic('done') + '</div>'}
      </div>`).join('')}
    </div>
    ${jadeBox(r)}`;
  }

  /* ---------- Tiến độ ---------- */
  function viewProgress() {
    const items = Object.values(S.items);
    const count = (kind, st) => items.filter((x) => x.kind === kind && x.status === st).length;
    const sts = ['chua_hoc', 'moi', 'chua_vung', 'da_vung'];
    const weak = items.filter((x) => x.status === 'chua_vung').sort((a, b) => (b.wrong_count || 0) - (a.wrong_count || 0));
    const lv = DATA.tracker.level_estimate;
    const t = today();
    // lịch 5 tuần gần nhất, bắt đầu từ thứ Hai
    let start = addDays(t, -34);
    while (parseYmd(start).getDay() !== 1) start = addDays(start, -1);
    const days = [];
    for (let d = start; d <= addDays(t, 6 - ((parseYmd(t).getDay() + 6) % 7)); d = addDays(d, 1)) days.push(d);

    app.innerHTML = `
      <h1>Tiến độ</h1>
      <p class="sub">Đã học ${Object.keys(S.days).filter((d) => dayLevel(d) > 0).length} ngày · chuỗi ${streak()} ngày · còn ${Math.max(0, diffDays(t, EXAM_DATE))} ngày tới kỳ thi cấp 3</p>
      <div class="card"><div class="cal">${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((x) => `<div class="cal-h">${x}</div>`).join('')}
        ${days.map((d) => { const lv = d <= t ? dayLevel(d) : 0; return `<div class="d${lv} ${d === t ? 'today' : ''}">${lv === 2 ? `<span class="cal-seal no-tone">好</span><span class="cal-n">${parseYmd(d).getDate()}</span>` : parseYmd(d).getDate()}</div>`; }).join('')}</div>
        <p class="note mt-2 mb-0">Dấu <span class="no-tone">好</span>: xong cả ngày · Vàng: làm một phần</p></div>
      ${FAMILY ? '' : (() => {
        const sb = stampBook(), nx = SCENES.find((x) => x.lock === sb.unlocked + 1);
        return `<h2 data-nav="印章本">Sổ con dấu 印章本</h2><div class="card stampbook">
          <div class="sb-row">${[0, 1, 2, 3, 4, 5, 6].map((k) => `<span class="sb-slot ${k < sb.run ? 'on' : ''}">${k < sb.run ? '<b class="no-tone">好</b>' : k + 1}</span>`).join('')}</div>
          <p class="note mb-0">${nx ? `Thêm <b>${7 - sb.run}</b> ngày học xong liền nhau để mở phong cảnh <b>${esc(nx.name)}</b>.` : 'Đã mở hết phong cảnh. Giữ chuỗi dấu nhé!'} Tổng: ${sb.total} con dấu · đã mở ${Math.min(sb.unlocked, SCENES.filter((x) => x.lock).length)}/${SCENES.filter((x) => x.lock).length} cảnh thưởng.</p>
          ${nx ? `<div class="sb-next"><img src="${nx.td}" alt="" loading="lazy"><span>${ic('lock')} ${esc(nx.name)}</span></div>` : ''}</div>`;
      })()}

      <h2>Trình độ (tự tính)</h2>
      ${levelCard()}
      ${lv ? `<details class="card"><summary class="note sum">Đánh giá của Claude (${esc(lv.updated)})</summary>
        <div>Ngữ pháp: <b>${esc(lv.grammar)}</b> · Đọc chữ Hán: <b>${esc(lv.reading_characters)}</b></div>
        <div>Viết: <b>${esc(lv.writing)}</b> · Nghe: <b>${esc(lv.listening)}</b></div>
      </details>` : ''}

      <h2>Sổ theo dõi</h2>
      ${['vocab', 'grammar'].map((k) => `<div class="card"><h3 class="trk-h">${k === 'vocab' ? 'Từ vựng' : 'Ngữ pháp'}</h3>
        <div class="trk">${sts.map((st) => `<div class="trk-c ${st}"><b>${count(k, st)}</b>${stBadge(st)}</div>`).join('')}</div></div>`).join('')}

      <h2 data-nav="Chưa vững">Chưa vững · ghi chú lỗi (${weak.length})</h2>
      ${weak.length ? weak.map((x) => {
        const w = x.kind === 'vocab' ? wordInfo(x.id) : null;
        return `<div class="card">
          <div class="row space"><span>${w ? `<span class="zh sz-s">${esc(w.hanzi)}</span> <span class="py">${esc(w.pinyin)}</span> <span class="note">${esc(w.meaning)}</span>` : `<b>${esc(x.label)}</b>`}</span>
          <span class="badge chua_vung">sai ${x.wrong_count || 0}</span></div>
          <div class="note">Nguồn: ${esc(DATA.tracker.sources[x.source] || x.source)} · ôn lại: ${esc(x.next_review || '—')}</div>
          ${(x.notes || []).length ? `<ul class="notes">${x.notes.slice(-3).map((n) => `<li>${esc(n.date)} (${esc(DATA.tracker.sources[n.source] || n.source)}): ${esc(n.issue_vi)}</li>`).join('')}</ul>` : ''}
          ${x.writing_set_id ? `<a href="#/write/${x.writing_set_id}" class="note">Luyện bộ ${esc(x.writing_set_id)} ${ic('next')}</a>` : ''}
        </div>`;
      }).join('') : '<p class="note">Chưa có mục nào. Tuyệt!</p>'}

      ${OWNER ? `      <h2 data-nav="Ghi lỗi">Ghi lỗi từ tin nhắn với Claude</h2>
      <div class="card">
        <p class="note">Khi Claude sửa câu của bạn, ghi lại từ hoặc lỗi ở đây để được nhắc ôn từ ngày mai.</p>
        <label class="f" for="f-hz">Chữ Hán (hoặc tên lỗi ngữ pháp)</label><input type="text" id="f-hz" lang="zh-Hant">
        <label class="f" for="f-py">Pinyin (bỏ trống nếu là lỗi ngữ pháp)</label><input type="text" id="f-py">
        <label class="f" for="f-mn">Nghĩa / câu đúng</label><input type="text" id="f-mn">
        <label class="f" for="f-nt">Bạn đã sai gì?</label><input type="text" id="f-nt">
        <div class="btns"><button class="btn primary" id="f-add">Thêm vào sổ</button></div>
      </div>` : ''}

      ${(() => {
        const pk = peekList().slice(0, 15);
        return pk.length ? `<h2 data-nav="Chữ hay xem pinyin">Chữ bạn hay phải xem pinyin</h2><div class="card">
          ${pk.map((x) => `<div class="row space py-1"><span class="zh ${x.key.length > 6 ? 'sz-xs' : 'sz-s'}">${esc(x.key)}</span><span class="note">${x.n} lần${x.item ? ' · ' + esc(stLabel(x.item.status)) : ''}</span></div>`).join('')}
          <p class="note">Ghi khi bạn ẩn pinyin rồi chạm để xem. Chữ có nhiều lần xem là chữ cần ôn thêm.</p></div>` : '';
      })()}
      <a class="card row plain" href="#/settings"><span class="grow"><b>Cài đặt</b><br><span class="note">Giao diện, đồng bộ, sao lưu, cập nhật</span></span><span class="go">${ic('next')}</span></a>`;
    secNav();

    if ($('#f-add')) $('#f-add').addEventListener('click', () => {
      const hz = $('#f-hz').value.trim();
      if (!hz) { toastWarn('Chưa Nhập Chữ Hán.', 'Nhập chữ Hán hoặc tên lỗi ngữ pháp.'); return; }
      const py = $('#f-py').value.trim();
      const mn = $('#f-mn').value.trim();
      const nt = $('#f-nt').value.trim();
      const isGrammar = !py;
      const id = (isGrammar ? 'cg-' : 'c-') + hz;
      if (!isGrammar) S.custom[id] = { hanzi: hz, pinyin: py, meaning_vi: mn, example_zh: '' };
      const it = S.items[id] || (S.items[id] = {
        id, kind: isGrammar ? 'grammar' : 'vocab', label: isGrammar ? hz + (mn ? ' → ' + mn : '') : hz,
        status: 'chua_hoc', source: 'chat', first_seen: null, last_seen: null, times_seen: 0,
        wrong_count: 0, correct_streak: 0, srs_stage: 0, next_review: null, notes: []
      });
      gradeWrong(it, 'chat', nt || mn || 'Ghi từ tin nhắn với Claude');
      save();
      toast('Đã thêm, sẽ nhắc ôn ngày mai');
      viewProgress();
    });
  }

  /* ---------- Cài đặt (v1.11) ---------- */
  const APP_VERSION = 'v5.5.1';
  function viewSettings() {
    const ui = Object.assign({}, UI_DEF, S.settings.ui);
    setTimeout(() => { const t = $('#set-txt'); if (t) t.addEventListener('click', (e) => { const x = e.target.closest('[data-txt]'); if (x) { TXT.set(parseFloat(x.dataset.txt)); t.innerHTML = TXT.html(); } }); }, 0);
    const seg = (key, opts) => `<div class="seg" role="group">${opts.map(([v, lb]) => `<button data-set="${key}" data-val="${v}" class="${String(S.settings[key]) === String(v) ? 'on' : ''}">${lb}</button>`).join('')}</div>`;
    const sw = (key, lb, note) => `<label class="row space sw-row"><span><b>${lb}</b><br><span class="note">${note}</span></span><input type="checkbox" class="sw" data-sw="${key}" ${S.settings[key] ? 'checked' : ''}></label>`;
    app.innerHTML = `
      <h1>Cài đặt</h1>
      <p class="sub">Giao diện, đồng bộ, sao lưu và cập nhật. Phần giao diện lưu riêng trên từng máy.</p>

      <h2>Giao diện</h2>
      <div class="card">
        <div class="row space set-row"><b>Cỡ chữ</b><span id="set-txt">${TXT.html()}</span></div>
        <div class="row space set-row"><b>Sáng / tối</b>${seg('theme', [['auto', 'Theo máy'], ['light', 'Sáng'], ['dark', 'Tối']])}</div>
        <div class="row space set-row"><b>Phông cảnh</b>${seg('bg', [['draw', 'Núi vẽ'], ['photo', 'Ảnh thật'], ['off', 'Tắt']])}</div>
        ${S.settings.bg === 'photo' ? (() => {
          const dk = document.documentElement.dataset.theme === 'dark', cur = S.settings.scene || 'tuyetson';
          return `<div class="scn-grid" role="radiogroup" aria-label="Chọn cảnh">${SCENES.map((x) => scnOpen(x) ? `<button class="scn ${cur === x.id ? 'on' : ''}" data-scene="${x.id}" role="radio" aria-checked="${cur === x.id}"><img src="${dk && x.tn ? x.tn : x.td}" alt="" loading="lazy"><span>${esc(x.name)}</span></button>`
              : `<div class="scn locked" aria-disabled="true"><img src="${x.td}" alt="" loading="lazy"><span>${ic('lock')} ${esc(x.name)}<br><span class="note">Mở bằng ${7 * (x.lock - stampBook().unlocked) - stampBook().run} con dấu nữa</span></span></div>`).join('')}
            <button class="scn scn-auto ${cur === 'auto' ? 'on' : ''}" data-scene="auto" role="radio" aria-checked="${cur === 'auto'}">${ic('sync')}<span>Mỗi ngày một cảnh</span></button></div>
            <p class="note scn-cr">${sceneCredit(curScene(), dk)}</p>`;
        })() : ''}
        ${sw('pinyin', '拼音 Hiện pinyin', 'Tắt thì pinyin mờ đi, chạm vào dòng nào mới hiện dòng đó')}
        ${sw('tones', '聲 Màu theo thanh điệu', 'Thanh 1 xanh dương · 2 xanh lá · 3 cam · 4 đỏ · nhẹ xám')}
        ${sw('lookup', '查 Chạm chữ để tra từ', 'Chạm vào chữ Hán bất kỳ để xem pinyin, Hán Việt, nghĩa')}
      </div>
      <div class="card" id="ui-card">
        ${[['alpha', 'Độ đục của ô', 60, 100, 1, '%'], ['blur', 'Làm mờ phông sau ô', 0, 24, 1, 'px'], ['width', 'Bề rộng (máy tính)', 800, 1600, 20, 'px']]
          .map(([k, lb, mn, mx, st, u]) => `<label class="range-row ${k === 'width' ? 'desk-only-grid' : ''}"><span>${lb}</span><input type="range" data-ui="${k}" data-u="${u}" min="${mn}" max="${mx}" step="${st}" value="${ui[k]}"><output data-out="${k}">${ui[k]}${u}</output></label>`).join('')}
        <p class="note">Kéo để xem ngay. Ô càng trong thì thấy phông càng rõ, ô càng đục thì chữ càng dễ đọc.</p>
        <div class="btns"><button class="btn small" id="ui-reset">Về mặc định</button></div>
      </div>

      ${remindCard()}
      ${installCard()}
      <h2 id="lock-h" data-nav="Mở khóa">${Lock.master() ? 'Cấp mã mở khóa cho người thân' : 'Mở khóa file giáo trình'}</h2>
      <div class="card" id="lock-card"><p class="note">Đang tải…</p></div>
      ${FAMILY ? '' : syncCard() + `
      <h2 data-nav="Chia sẻ">App cho người thân</h2>
      <div class="card"><p class="note">Người thân dùng app riêng: chỉ có Từ vựng, Giáo trình, Ôn tập, không có phần Claude, tiến độ riêng và không đồng bộ với bạn. Gửi link này, họ mở rồi thêm vào màn hình chính.</p>
        <input class="f-ui t-note" type="text" id="f-share" readonly value="${SHARE_URL}">
        <div class="btns"><button class="btn small" id="b-share">${ic('copy')} Chép link</button><a class="btn small" href="./?nguoi-than">Mở app người thân</a></div></div>`}

      <h2>Sao lưu</h2>
      <div class="card">
        <p class="note">${Sync.on ? 'Đồng bộ đang bật. Bản sao lưu bằng file vẫn nên tải thỉnh thoảng.' : 'Tiến độ chỉ lưu trên trình duyệt của máy này. Thỉnh thoảng hãy tải bản sao lưu.'}</p>
        <div class="btns">
          <button class="btn" id="b-export">${ic('down')} Tải bản sao lưu</button>
          <label class="btn" for="f-import">${ic('up')} Nhập bản sao lưu</label>
        </div>
        <input type="file" id="f-import" accept="application/json,.json" hidden>
        <p class="note">Hoặc dùng <b>mã sao lưu</b>: chép mã, dán vào ghi chú hay gửi cho chính mình, rồi dán lại ở máy khác.</p>
        <div class="btns"><button class="btn" id="b-copycode">${ic('copy')} Chép mã sao lưu</button></div>
        <textarea class="answer f-ui t-note" id="f-code" rows="2" placeholder="Dán mã sao lưu vào đây"></textarea>
        <div class="btns"><button class="btn" id="b-loadcode">Khôi phục từ mã</button></div>
        <div class="btns"><button class="btn small t-bad" id="b-reset">Xóa toàn bộ tiến độ</button></div>
      </div>

      <h2>Cập nhật</h2>
      <div class="card">
        <div class="row space"><span><b>Phiên bản ${APP_VERSION}</b><br><span class="note" id="upd-note">Web tự lấy bản mới khi có mạng. Bấm kiểm tra nếu vẫn thấy bản cũ.</span></span></div>
        <div class="btns"><button class="btn" id="b-update">${ic('sync')} Kiểm tra bản mới</button></div>
      </div>

      ${KEYS_ON() ? `<h2 data-nav="Phím tắt">Phím tắt (máy tính)</h2>
      <div class="card" id="keys-card"></div>` : ''}`;
    bindKeys();
    secNav();

    $$('[data-set]', app).forEach((b) => b.addEventListener('click', () => { S.settings[b.dataset.set] = b.dataset.val; save(); applySettings(); viewSettings(); }));
    $$('[data-scene]', app).forEach((b) => b.addEventListener('click', () => { S.settings.scene = b.dataset.scene; save(); applySettings(); viewSettings(); }));
    $$('[data-sw]', app).forEach((c) => c.addEventListener('change', () => { S.settings[c.dataset.sw] = c.checked; save(); applySettings(); }));
    $$('[data-ui]', app).forEach((r) => r.addEventListener('input', () => {
      S.settings.ui = Object.assign({}, S.settings.ui, { [r.dataset.ui]: Number(r.value) });
      $('[data-out="' + r.dataset.ui + '"]', app).textContent = r.value + r.dataset.u;
      applySettings(); save();
    }));
    $('#ui-reset').addEventListener('click', () => { S.settings.ui = {}; applySettings(); save(); viewSettings(); });
    $('#b-update').addEventListener('click', async () => {
      const note = $('#upd-note');
      note.textContent = 'Đang kiểm tra…';
      try {
        const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration();
        if (reg) await reg.update();
        const r = await fetch('js/app.js', { cache: 'no-store' });
        const m = (await r.text()).match(/APP_VERSION = '([^']+)'/);
        if (m && m[1] !== APP_VERSION) { note.textContent = 'Có bản ' + m[1] + ', đang tải lại…'; setTimeout(() => location.reload(), 600); }
        else note.textContent = 'Bạn đang dùng bản mới nhất (' + APP_VERSION + ').';
      } catch (e) { note.textContent = 'Không kiểm tra được (máy đang offline?).'; }
    });
    bindSyncCard();
    drawLockCard();
    bindRemind();
    bindInstallCard();
    const sh = $('#b-share');
    if (sh) sh.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(SHARE_URL); toast('Đã chép link'); } catch (e) { $('#f-share').select(); toastInfo('Giữ vào ô link để chép.'); }
    });
    $('#b-export').addEventListener('click', async () => {
      if (window.NativeApp && NativeApp.canSave) {
        try { const at = await NativeApp.write('tocfl-tien-do-' + today() + '.json', JSON.stringify(S, null, 2)); toast('Đã lưu vào ' + at); } catch (e) { toastErr(new Err('Không lưu được: ' + (e.message || e), 'Thử lại sau, hoặc kiểm tra bộ nhớ máy còn trống.')); }
        return;
      }
      const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'tocfl-tien-do-' + today() + '.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    $('#f-import').addEventListener('change', async (e) => {
      const f = e.target.files[0];
      if (!f) return;
      try {
        const data = JSON.parse(await f.text());
        if (!data.items) throw new Error('bad');
        if (!confirm('Thay tiến độ hiện tại bằng bản sao lưu này?')) return;
        store.set(STORE_KEY, JSON.stringify(data));
        loadState(); applySettings(); toast('Đã nhập bản sao lưu'); viewSettings();
      } catch (err) { toastErr(new Err('File sao lưu không đúng định dạng.', 'Chọn file tocfl-tien-do-….json hoặc tocfl-sao-luu.json.')); }
    });
    // bỏ các mục chưa học (khi khôi phục sẽ lấy lại từ tracker.json) để mã ngắn hơn
    const toCode = (obj) => {
      const items = {};
      Object.values(obj.items).forEach((x) => { if (x.status !== 'chua_hoc' || x.times_seen) items[x.id] = x; });
      return packCode(JSON.stringify(Object.assign({}, obj, { items })));
    };
    const fromCode = unpackCode;
    $('#b-copycode').addEventListener('click', async () => {
      const code = await toCode(S);
      try { await navigator.clipboard.writeText(code); toast('Đã chép mã sao lưu'); }
      catch (e) { $('#f-code').value = code; $('#f-code').select(); toastWarn('Không Chép Tự Động Được.', 'Chép mã trong ô bên dưới.'); }
    });
    $('#b-loadcode').addEventListener('click', async () => {
      let data;
      try { data = await fromCode($('#f-code').value.trim()); if (!data.items) throw new Error('bad'); }
      catch (e) { toastErr(new Err('Mã Sao Lưu Không Đúng.', 'Chép lại đầy đủ cả mã rồi dán vào.')); return; }
      if (!confirm('Thay tiến độ hiện tại bằng dữ liệu trong mã này?')) return;
      store.set(STORE_KEY, JSON.stringify(data));
      loadState(); applySettings(); toast('Đã khôi phục tiến độ'); viewSettings();
    });
    $('#b-reset').addEventListener('click', () => {
      if (!confirm('Xóa toàn bộ tiến độ trên máy này? Nên tải bản sao lưu trước.')) return;
      store.del(STORE_KEY);
      loadState(); applySettings(); toast('Đã xóa'); viewSettings();
    });
  }

  /* ---------- Màu thanh điệu và tra từ (v1.9) ---------- */
  let toneObs = null, tonePending = 0;
  function initTones() {
    Hanzi.build(DATA, S.custom);
    const run = () => {
      tonePending = 0;
      toneObs.disconnect();
      try { Hanzi.colorize(app); } catch (e) { console.error(e); }
      toneObs.observe(app, { childList: true, subtree: true });
    };
    toneObs = new MutationObserver(() => { if (!tonePending) tonePending = requestAnimationFrame(run); });
    toneObs.observe(app, { childList: true, subtree: true });
    // chế độ tra từ: chạm vào chữ để xem từ đó
    window.addEventListener('click', (e) => {
      if (!S.settings.lookup) return;
      const ch = e.target.closest && e.target.closest('#app .tc');
      if (!ch || ch.closest('#sheet')) return;
      e.preventDefault(); e.stopPropagation();
      const block = ch.closest('.zh, .line-zh, .big, .prompt, .ans, .opt, .flash, p, li, .card') || ch.parentElement;
      const spans = $$('.tc', block);
      const idx = spans.indexOf(ch);
      const text = spans.map((s) => s.textContent).join('');
      let pos = 0, hit = null;
      Hanzi.segment(text).forEach((sg) => { const n = Array.from(sg.text).length; if (!hit && idx < pos + n) hit = sg; pos += n; });
      showWord(hit ? hit.text : ch.textContent, block.textContent);
    }, true);
  }
  function wordCard(hz) {
    const w = Hanzi.dict.word[hz];
    const info = w && w.id ? wordInfo(w.id) : null;
    const hv = (info && info.hanviet) || (w && w.hanviet) || Hanzi.guessHV(hz);
    const meaning = (info && info.meaning) || (w && w.meaning) || '';
    const py = (w && w.pinyin) || Hanzi.guessPinyin(hz);
    const guessed = !(w && w.pinyin) && !!py;
    const it = w && w.id && S.items[w.id] ? S.items[w.id] : S.items['b-' + hz];
    return { hz, py, guessed, hv, meaning, level: w && w.level, it, w };
  }
  function addToReview(hz) {
    const c = wordCard(hz);
    if (c.it && c.it.status !== 'chua_hoc') { toast(hz + ' đã có trong ôn tập'); return; }
    let it = c.it;
    if (!it) {
      const id = 'b-' + hz;
      S.custom[id] = { hanzi: hz, pinyin: c.py, meaning_vi: c.meaning, example_zh: '' };
      it = S.items[id] = { id, kind: 'vocab', label: hz, status: 'chua_hoc', source: 'lookup', first_seen: null, last_seen: null, times_seen: 0,
        wrong_count: 0, correct_streak: 0, srs_stage: 0, next_review: null, notes: [] };
    }
    firstLearn(it); save(); toast('Đã thêm ' + hz + ' vào ôn tập, ôn từ ngày mai');
  }
  function wordHTML(c, big) {
    return `<div class="row space ai-start">
        <div><div class="zh lh-tight ${big ? 'sz-l' : 'sz-m'}">${esc(c.hz)}</div>
          ${c.py ? `<div class="py">${esc(c.py)}</div>${c.guessed ? '<div class="note">pinyin ghép theo từng chữ, có thể khác khi đọc cả từ</div>' : ''}` : ''}</div>
        <div class="ta-r">${tocTag(c.level)}
          ${c.it && c.it.status !== 'chua_hoc' ? `<br>${stBadge(c.it.status, 'mt-1')}` : ''}</div>
      </div>
      ${c.hv ? `<div class="note mt-1">Hán Việt: <b>${esc(c.hv)}</b>${c.w && c.w.hanviet ? '' : ' <span class="note">(ghép theo từng chữ, tham khảo)</span>'}</div>` : ''}
      <div class="mt-1">${c.meaning ? esc(c.meaning) + (c.w && c.w.meaning === c.meaning && c.w.mSrc === 'claude' ? ' <span class="note">(nghĩa do Claude soạn)</span>' : c.w && c.w.meaning === c.meaning && c.w.mSrc === 'cvdict' ? ' <span class="note">(nghĩa theo từ điển CVDICT)</span>' : '') : '<span class="note">Chưa có nghĩa trong dữ liệu của web. Hỏi Claude nếu cần.</span>'}</div>
      <div class="btns"><button class="btn small" data-say="${esc(c.hz)}">${ic('vol')} Nghe</button>
        ${c.it && c.it.status !== 'chua_hoc' ? '' : `<button class="btn small" data-addrev="${esc(c.hz)}">＋ Thêm vào ôn tập</button>`}</div>`;
  }
  function bindWordBtns(root) {
    $$('[data-say]', root).forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); speak([{ text: b.dataset.say }]); }));
    $$('[data-addrev]', root).forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); addToReview(b.dataset.addrev); b.remove(); }));
  }
  function closeSheet() { const s = $('#sheet'); if (s) s.remove(); }
  function showWord(hz, sentence) {
    closeSheet();
    const c = wordCard(hz);
    const sent = (sentence || '').replace(/\s+/g, '').trim();
    const el = document.createElement('div');
    el.id = 'sheet';
    el.innerHTML = `<div class="sheet-bg"></div><div class="sheet card" role="dialog" aria-label="Tra từ">
      <button class="sheet-x" aria-label="Đóng">${ic('close')}</button>
      <div id="sheet-body">${wordHTML(c, true)}</div>
      ${Hanzi.hanOf(sent).length > Array.from(hz).length ? `<div class="btns"><a class="btn" href="#/lookup?q=${encodeURIComponent(sent)}">Phân tích cả câu ${ic('next')}</a></div>` : ''}
    </div>`;
    document.body.appendChild(el);
    Hanzi.colorize($('#sheet-body', el));
    bindWordBtns(el);
    $('.sheet-bg', el).addEventListener('click', closeSheet);
    $('.sheet-x', el).addEventListener('click', closeSheet);
    $$('a', el).forEach((a) => a.addEventListener('click', closeSheet));
  }
  function viewLookup(parts, q) {
    const text = q.get('q') || '';
    const segs = text ? Hanzi.segment(text).filter((s) => s.han) : [];
    const seen = new Set();
    app.innerHTML = `
      <a class="back" href="#/vocab">${ic('back')}<span>Từ vựng</span></a>
      <h1>Tra từ · phân tích câu</h1>
      <p class="sub">Dán một câu tiếng Trung, web tách thành từng từ với pinyin, Hán Việt, nghĩa và cấp TOCFL. <span class="legend">Màu chữ theo thanh: <span class="t1">一</span> thanh 1 · <span class="t2">二</span> thanh 2 · <span class="t3">三</span> thanh 3 · <span class="t4">四</span> thanh 4 · <span class="t5">輕</span> thanh nhẹ.</span></p>
      <textarea class="answer" id="lk-in" rows="2" placeholder="Dán câu vào đây, vd. 誠信是一家企業的核心">${esc(text)}</textarea>
      <div class="btns"><button class="btn primary" id="lk-go">Phân tích</button>${text ? '<button class="btn" id="lk-say">' + ic('vol') + ' Nghe cả câu</button>' : ''}</div>
      ${text ? `<div class="card"><div class="zh sz-m lh-zh">${esc(text)}</div></div>
        <h2>Từng từ (${segs.length})</h2>
        ${segs.map((s) => { if (seen.has(s.text)) return ''; seen.add(s.text); return `<div class="card">${wordHTML(wordCard(s.text))}</div>`; }).join('')}
        <p class="note">Tách từ theo từ điển của web (240 từ vựng + 2.709 từ TOCFL), nên tên riêng hoặc từ hiếm có thể bị tách thành từng chữ.</p>` : ''}`;
    $('#lk-go').addEventListener('click', () => { location.hash = '#/lookup?q=' + encodeURIComponent($('#lk-in').value.trim()); });
    const sy = $('#lk-say'); if (sy) sy.addEventListener('click', () => speak([{ text }]));
    bindWordBtns(app);
  }

  /* ---------- Ẩn pinyin: chạm vào dòng mờ để xem, ghi lại chữ phải xem ---------- */
  function peekKey(el) {
    // tìm chữ Hán đứng ngay trước dòng pinyin (cùng cha), nếu không có thì lấy chữ Hán trong khối cha
    let n = el.previousElementSibling;
    while (n) {
      if (n.matches('.zh, .big, .line-zh, .prompt, .ans')) return n.textContent;
      const inner = n.querySelector && n.querySelector('.zh, .big, .line-zh');
      if (inner) return inner.textContent;
      n = n.previousElementSibling;
    }
    const box = el.parentElement && el.parentElement.closest('.card, .flash, div');
    const z = box && box.querySelector('.zh, .big, .line-zh');
    return z ? z.textContent : '';
  }
  function initPeek() {
    window.addEventListener('click', (e) => {
      if (S.settings.pinyin) return;
      const el = e.target.closest && e.target.closest('.py, .py-line');
      if (!el || el.classList.contains('peek')) return;
      e.preventDefault(); e.stopPropagation();
      el.classList.add('peek');
      const key = peekKey(el).replace(/[^\u3000-\u303f\u3400-\u9fff\uf900-\ufaff\uff00-\uffef]/g, '').slice(0, 40);
      if (!key) return;
      const p = S.peeks[key] = S.peeks[key] || { n: 0 };
      p.n++; p.last = today();
      save();
    }, true);
  }
  // từ vựng có trong sổ mà bạn đã phải xem pinyin
  function peekList() {
    const byHz = {};
    Object.values(S.items).forEach((it) => { if (it.kind === 'vocab') { const w = wordInfo(it.id); if (w && w.hanzi) byHz[w.hanzi] = it; } });
    return Object.entries(S.peeks).map(([k, v]) => ({ key: k, n: v.n, last: v.last, item: byHz[k] }))
      .sort((a, b) => b.n - a.n || (b.last || '').localeCompare(a.last || ''));
  }

  /* ---------- Phím tắt (máy tính) ---------- */
  /* v5.3.0 Phím tắt đổi được (người dùng: "phím tắt máy tính có thể tùy chỉnh").
     Lưu từng máy ở localStorage 'tocfl.keys' (không đồng bộ gist) dạng {id: [phím…]}, chỉ các mục đã đổi; [] = bỏ trống.
     Khóa này dùng chung với trang trò chơi: trò chơi chỉ ghi id 'g.*' và đọc o1–o5 / go của web học khi chưa đặt riêng.
     Web học chỉ sửa id trong KEY_ACTS, không bao giờ xóa id khác. Tên phím = KeyboardEvent.key, chữ cái viết thường, ' ' là Space. */
  const KEY_LS = 'tocfl.keys';
  const KEY_GROUPS = ['Khi học và làm bài', 'Hiển thị'];
  const KEY_ACTS = [
    { id: 'o1', g: 0, name: 'Chọn đáp án 1', def: ['1', 'a'] },
    { id: 'o2', g: 0, name: 'Chọn đáp án 2', def: ['2', 'b'] },
    { id: 'o3', g: 0, name: 'Chọn đáp án 3', def: ['3', 'c'] },
    { id: 'o4', g: 0, name: 'Chọn đáp án 4', def: ['4', 'd'] },
    { id: 'go', g: 0, name: 'Kiểm tra / câu tiếp', def: ['Enter'] },
    { id: 'flip', g: 0, name: 'Lật thẻ', def: [' '] },
    { id: 'wrong', g: 0, name: 'Quên', def: ['ArrowLeft'] },
    { id: 'right', g: 0, name: 'Nhớ', def: ['ArrowRight'] },
    { id: 'say', g: 0, name: 'Nghe', def: ['r'] },
    { id: 'py', g: 1, name: 'Bật/tắt pinyin', def: ['p'] },
    { id: 'tone', g: 1, name: 'Bật/tắt màu thanh điệu', def: ['t'] },
    { id: 'look', g: 1, name: 'Bật/tắt tra từ', def: ['l'] },
    { id: 'theme', g: 1, name: 'Sáng / tối', def: ['s'] },
    { id: 'big', g: 1, name: 'Chữ to hơn', def: ['=', '+'] },
    { id: 'small', g: 1, name: 'Chữ nhỏ hơn', def: ['-'] },
  ];
  const KEY_NOPE = ['Shift', 'Control', 'Alt', 'AltGraph', 'Meta', 'OS', 'Fn', 'CapsLock', 'NumLock', 'ScrollLock', 'Dead', 'Process', 'Unidentified', 'Compose'];
  const KEY_NAME = { ' ': 'Space', ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓', Escape: 'Esc', Backspace: 'Backspace', Delete: 'Delete', Enter: 'Enter' };
  const normKey = (k) => (k.length === 1 ? k.toLowerCase() : k);
  const keyLabel = (k) => KEY_NAME[k] || (k.length === 1 ? k.toUpperCase() : k);
  function keyMap() { try { const m = JSON.parse(store.get(KEY_LS)); return m && typeof m === 'object' ? m : {}; } catch (e) { return {}; } }
  const keysOf = (a, m) => (Object.prototype.hasOwnProperty.call(m, a.id) ? [].concat(m[a.id]) : a.def).filter((k) => typeof k === 'string' && k);
  function keySave(m) {
    KEY_ACTS.forEach((a) => { if (m[a.id] && m[a.id].join('\n') === a.def.join('\n')) delete m[a.id]; }); // giống mặc định thì khỏi lưu
    if (Object.keys(m).length) store.set(KEY_LS, JSON.stringify(m)); else store.del(KEY_LS);
  }
  // Mỗi việc trả về true nếu đã làm được ở trang đang mở; không làm được thì phím chuyển cho việc kế tiếp cùng phím.
  const optGroup = () => $$('.opts', app).find((g) => !$('.opt.sel, .opt.right, .opt.wrong', g) && $$('.opt', g).some((b) => !b.disabled));
  const tap = (el) => { if (el && !el.disabled && el.offsetParent !== null) { el.click(); return true; } return false; };
  const pickOpt = (i) => { const g = optGroup(); return !!g && tap($$('.opt', g)[i]); };
  function sayTarget() {
    const all = $$('[data-say], #b-play', app).filter((b) => b.offsetParent !== null);
    const inView = all.find((b) => { const r = b.getBoundingClientRect(); return r.bottom > 0 && r.top < window.innerHeight; });
    return inView || all[0] || null;
  }
  function txtStep(d) {
    const L = TXT.LV, i = Math.max(0, L.indexOf(TXT.get())), j = Math.max(0, Math.min(L.length - 1, i + d));
    if (j !== i) { TXT.set(L[j]); const s = $('#set-txt'); if (s) s.innerHTML = TXT.html(); const p = $('#txt-pop'); if (p) p.remove(); }
    toast('Cỡ chữ ' + Math.round(L[j] * 100) + '%');
    return true;
  }
  const KEY_DO = {
    o1: () => pickOpt(0) || tap($('#b-wrong')), // thẻ lật không có đáp án: 1 = Quên, 2 = Nhớ (như trước)
    o2: () => pickOpt(1) || tap($('#b-right')),
    o3: () => pickOpt(2),
    o4: () => pickOpt(3),
    go: () => tap($('#b-next')) || tap($('#b-flip')) || tap($('#b-submit')),
    flip: () => tap($('#b-flip')),
    wrong: () => tap($('#b-wrong')),
    right: () => tap($('#b-right')) || tap($('#b-next')),
    say: () => { const b = sayTarget(); if (!b) return false; b.click(); return true; },
    py: () => { $('#btn-pinyin').click(); return true; },
    tone: () => { $('#btn-tone').click(); return true; },
    look: () => { $('#btn-look').click(); return true; },
    theme: () => { $('#btn-theme').click(); return true; },
    big: () => txtStep(1),
    small: () => txtStep(-1),
  };
  function initKeys() {
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
      const t = e.target;
      const typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);
      if (typing) { // đang gõ: chỉ Enter trong ô trả lời để kiểm tra (Shift+Enter xuống dòng)
        if (e.key === 'Enter' && !e.shiftKey && t.matches('textarea.answer')) {
          const card = t.closest('.card');
          if (tap(card && $('.b-check', card))) e.preventDefault();
        }
        return;
      }
      if ($('#cel.on, #rit.on')) return; // màn chúc mừng / nhận ngọc bội đang mở
      const k = normKey(e.key);
      if (k === 'Enter' && t && t.closest && t.closest('a, button, summary')) return; // để Enter bấm nút đang chọn
      const m = keyMap();
      for (const a of KEY_ACTS) {
        if (keysOf(a, m).includes(k) && KEY_DO[a.id]()) { e.preventDefault(); return; }
      }
    });
    // Đang chờ bấm phím mới trong Cài đặt: bắt phím trước mọi thứ khác
    window.addEventListener('keydown', (e) => {
      if (!keyWait) return;
      if (!$('#keys-card')) { keyWait = null; return; }
      const t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) { keyWait = null; drawKeys(); return; } // đi gõ chỗ khác: thôi chờ
      e.preventDefault(); e.stopImmediatePropagation();
      if (e.repeat || KEY_NOPE.includes(e.key)) return;
      if (e.key === 'Escape') { keyWait = null; drawKeys(); return; }
      if (e.key === 'Tab' || e.ctrlKey || e.metaKey || e.altKey) { toastInfo('Phím Tab và tổ hợp Ctrl, Alt không gán được. Hãy bấm một phím đơn.'); return; }
      keyAssign(keyWait, normKey(e.key));
    }, true);
    // bấm ra ngoài hàng đang chờ: thôi chờ (vẽ lại sau, để nút vừa bấm vẫn nhận được cú bấm)
    document.addEventListener('click', (e) => {
      if (keyWait && !(e.target.closest && e.target.closest('.kb-row.on'))) { keyWait = null; setTimeout(drawKeys, 0); }
    }, true);
  }
  /* Cài đặt > Phím tắt: mỗi hàng là tên việc, các phím (kbd), nút Đổi. Bấm Đổi → hàng chờ phím mới (Esc hủy, Bỏ trống). */
  let keyWait = null;
  const KEYS_ON = () => !window.matchMedia('(hover: none) and (pointer: coarse)').matches; // điện thoại không bàn phím: ẩn mục này
  function keysHTML() {
    const m = keyMap(), cnt = {};
    KEY_ACTS.forEach((a) => keysOf(a, m).forEach((k) => { cnt[k] = (cnt[k] || 0) + 1; }));
    const kbd = (k) => `<kbd class="key${cnt[k] > 1 ? ' dup' : ''}"${cnt[k] > 1 ? ' title="Phím này đang dùng cho hai việc"' : ''}>${esc(keyLabel(k))}</kbd>`;
    const row = (a) => {
      if (keyWait === a.id) {
        return `<div class="li-row kb-row on" data-kid="${a.id}" tabindex="-1"><span class="kb-name">${esc(a.name)}</span><span class="kb-wait">Bấm phím mới…</span>
          <span class="kb-acts"><button class="btn small" data-kclr="${a.id}">Bỏ trống</button><button class="btn small" data-kcancel="1">Hủy</button></span></div>`;
      }
      const ks = keysOf(a, m);
      return `<div class="li-row kb-row" data-kid="${a.id}"><span class="kb-name">${esc(a.name)}</span>
        <span class="kb-keys">${ks.length ? ks.map(kbd).join('') : '<span class="note">Chưa đặt</span>'}</span>
        <span class="kb-acts"><button class="btn small" data-kchg="${a.id}">Đổi</button></span></div>`;
    };
    const dup = Object.values(cnt).some((n) => n > 1);
    return KEY_GROUPS.map((g, gi) => `<h3 class="kb-h">${g}</h3>` + KEY_ACTS.filter((a) => a.g === gi).map(row).join('')).join('')
      + (dup ? warnHTML('Có Phím Dùng Cho Hai Việc', 'Bấm Đổi ở một trong hai việc để đặt phím khác') : '')
      + `<div class="btns"><button class="btn" id="kb-reset">Khôi phục mặc định</button></div>`;
  }
  function drawKeys() {
    const c = $('#keys-card'); if (!c) return;
    c.innerHTML = keysHTML();
    const w = $('.kb-row.on', c); if (w) w.focus({ preventScroll: true });
  }
  function keyAssign(id, k) {
    const m = keyMap(), a0 = KEY_ACTS.find((a) => a.id === id), moved = [];
    KEY_ACTS.forEach((a) => {
      if (a.id === id) return;
      const ks = keysOf(a, m);
      if (ks.includes(k)) { m[a.id] = ks.filter((x) => x !== k); moved.push(a.name); }
    });
    m[id] = [k];
    keySave(m); keyWait = null; drawKeys();
    if (moved.length) toastInfo(`Phím ${keyLabel(k)} chuyển từ "${moved.join('", "')}" sang "${a0.name}"`);
    else toast(`Đã đặt phím ${keyLabel(k)} cho "${a0.name}"`);
  }
  function bindKeys() {
    const c = $('#keys-card'); if (!c) return;
    keyWait = null; drawKeys();
    c.addEventListener('click', (e) => {
      const chg = e.target.closest('[data-kchg]'), clr = e.target.closest('[data-kclr]');
      if (chg) { keyWait = chg.dataset.kchg; drawKeys(); return; }
      if (clr) { const m = keyMap(); m[clr.dataset.kclr] = []; keySave(m); keyWait = null; drawKeys(); toast('Đã bỏ trống phím'); return; }
      if (e.target.closest('[data-kcancel]')) { keyWait = null; drawKeys(); return; }
      if (e.target.closest('#kb-reset')) {
        const m = keyMap(); KEY_ACTS.forEach((a) => delete m[a.id]); keySave(m); keyWait = null; drawKeys();
        toast('Đã khôi phục phím mặc định');
      }
    });
  }

  /* ---------- Đồng bộ qua GitHub Gist ---------- */
  // Mã token chỉ lưu trên máy (khóa tocfl.sync), không nằm trong bản sao lưu hay trên gist.
  const Sync = (() => {
    const KEY = 'tocfl.sync', FILE = 'tocfl-progress.json', DESC = 'TOCFL B — tiến độ học (đồng bộ tự động)';
    const API = 'https://api.github.com';
    let cfg = null, timer = null, busy = null, lastHash = '';
    try { cfg = JSON.parse(store.get(KEY)); } catch (e) { cfg = null; }
    const saveCfg = () => (cfg ? store.set(KEY, JSON.stringify(cfg)) : store.del(KEY));
    async function gh(path, opt) {
      const r = await fetch(API + path, Object.assign({}, opt, {
        headers: { Authorization: 'Bearer ' + cfg.token, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json' }
      }));
      if (r.status === 401) throw new Error('Mã token sai hoặc đã hết hạn');
      if (r.status === 403 || r.status === 404) throw new Error('Token không có quyền gist (' + r.status + ')');
      if (!r.ok) throw new Error('GitHub lỗi ' + r.status);
      return r.json();
    }
    function payload() {
      const items = {};
      Object.values(S.items).forEach((x) => { if (x.status !== 'chua_hoc' || x.times_seen) items[x.id] = x; });
      return JSON.stringify(Object.assign({}, S, { items, settings: undefined, games: gamesOut(), syncedAt: Date.now() }));
    }
    /* v4.7.0: kỷ lục và sổ học của trang trò chơi (localStorage 'tocfl.games', trang trò chơi tự ghi) đi kèm gist.
       Chỉ gửi phần thành tích, không gửi cài đặt từng máy (nhạc, âm, pinyin, cấp đang chọn). */
    const GKEY = 'tocfl.games';
    const readG = () => { try { return JSON.parse(localStorage.getItem(GKEY)) || {}; } catch (e) { return {}; } };
    function gamesOut() {
      const G = readG(), o = {};
      if (G.tones) o.tones = { best: G.tones.best || 0 };
      if (G.order) o.order = { best: G.order.best || 0, done: G.order.done || 0 };
      if (G.taipei) o.taipei = { stars: G.taipei.stars || {} };
      if (G.pairs) o.pairs = { best: G.pairs.best || {} };
      if (G.listen) o.listen = { best: G.listen.best || {} };
      if (G.parts) o.parts = { best: G.parts.best || 0, bm: G.parts.bm || {}, k: G.parts.k || {} };
      if (G.rad) o.rad = { k: G.rad.k || {} };
      if (G.measure) o.measure = { best: G.measure.best || {} };
      if (G.fill) o.fill = { best: G.fill.best || {} };
      ['chain', 'nums', 'opp'].forEach((k) => { if (G[k]) o[k] = { best: G[k].best || {} }; });
      if (G.nums && G.nums.redo) o.nums.redo = G.nums.redo;   // v5.5.0: câu Nghe số trả lời sai, gặp lại ván sau
      if (G.seen) o.seen = G.seen;   // v5.1.0: câu đã gặp trong 7 ngày, để máy khác cũng không lặp
      return o;
    }
    function mergeGames(R) {
      if (!R || FAMILY) return false;
      const G = readG(), before = JSON.stringify(G);
      const sec = (k) => (G[k] = G[k] || {});
      const max = (o, k, v) => { if ((v || 0) > (o[k] || 0)) o[k] = v; };
      const maxMap = (o, k, m) => { o[k] = o[k] || {}; Object.entries(m || {}).forEach(([x, v]) => max(o[k], x, v)); };
      if (R.tones) max(sec('tones'), 'best', R.tones.best);
      if (R.order) { max(sec('order'), 'best', R.order.best); max(sec('order'), 'done', R.order.done); }
      if (R.taipei) maxMap(sec('taipei'), 'stars', R.taipei.stars);
      if (R.listen) maxMap(sec('listen'), 'best', R.listen.best);
      if (R.measure) maxMap(sec('measure'), 'best', R.measure.best);
      if (R.fill) maxMap(sec('fill'), 'best', R.fill.best);
      ['chain', 'nums', 'opp'].forEach((k) => { if (R[k]) maxMap(sec(k), 'best', R[k].best); });
      if (R.nums && R.nums.redo) { // câu sai của máy khác: gộp lại, bỏ câu mà máy này đã trả lời đúng sau đó
        const N = sec('nums'), sn = (G.seen || {}).nums || {}, kq = (q) => q.k + q.lv + '|' + q.a, have = new Set((N.redo || []).map(kq));
        N.redo = (N.redo || []).concat(R.nums.redo.filter((q) => q && !have.has(kq(q)) && !(sn[kq(q)] && sn[kq(q)][1]))).slice(-60);
      }
      // câu đã gặp: mỗi khóa giữ bản ghi có ngày mới hơn
      Object.entries(R.seen || {}).forEach(([gm, m]) => { const S = (sec('seen')[gm] = sec('seen')[gm] || {}); Object.entries(m || {}).forEach(([k, v]) => { if (!S[k] || (v && v[0] > S[k][0])) S[k] = v; }); });
      if (R.pairs) { // Lật cặp: thời gian ít hơn là tốt hơn
        const b = sec('pairs').best = sec('pairs').best || {};
        Object.entries(R.pairs.best || {}).forEach(([x, v]) => { if (v && (!b[x] || v < b[x])) b[x] = v; });
      }
      if (R.parts) {
        const P = sec('parts'); max(P, 'best', R.parts.best); maxMap(P, 'bm', R.parts.bm);
        P.k = P.k || {}; // sổ chữ: giữ bản có nhiều lần trả lời hơn
        Object.entries(R.parts.k || {}).forEach(([hz, r]) => { const l = P.k[hz]; if (!l || r[0] + r[1] > l[0] + l[1]) P.k[hz] = r; });
      }
      if (R.rad) { // bộ thủ: giữ bản có ngày đến hạn muộn hơn (ôn gần đây hơn)
        const D = sec('rad'); D.k = D.k || {};
        Object.entries(R.rad.k || {}).forEach(([n, r]) => { const l = D.k[n]; if (!l || r[1] > l[1]) D.k[n] = r; });
      }
      const after = JSON.stringify(G);
      if (after !== before) { try { localStorage.setItem(GKEY, after); } catch (e) { /* bỏ qua */ } }
      return false; // không tính là thay đổi tiến độ học
    }
    const stamp = (x) => [x.mt || 0, x.last_seen || '', x.times_seen || 0];
    function newer(a, b) { // b mới hơn a?
      const A = stamp(a), B = stamp(b);
      for (let i = 0; i < 3; i++) { if (B[i] > A[i]) return true; if (B[i] < A[i]) return false; }
      return false;
    }
    function merge(L, R) {
      let changed = false;
      Object.entries(R.items || {}).forEach(([id, rb]) => {
        const la = L.items[id];
        if (!la || newer(la, rb)) { L.items[id] = rb; changed = true; }
      });
      Object.entries(R.days || {}).forEach(([d, rd]) => {
        const ld = L.days[d] || { tasks: {} };
        const tasks = Object.assign({}, rd.tasks || {}, ld.tasks || {});
        Object.keys(rd.tasks || {}).forEach((k) => { if (rd.tasks[k] && !ld.tasks[k]) { tasks[k] = rd.tasks[k]; changed = true; } });
        L.days[d] = Object.assign({}, rd, ld, { tasks });
      });
      ['writing', 'listening', 'reading', 'speak'].forEach((k) => Object.entries(R[k] || {}).forEach(([id, r]) => {
        const l = L[k][id];
        if (!l || (r.date || '') > (l.date || '')) { L[k][id] = r; changed = true; }
      }));
      ['custom', 'chatApplied', 'bank', 'levels', 'conjOpen', 'mocks'].forEach((k) => {
        if (!R[k]) return;
        L[k] = L[k] || {};
        Object.keys(R[k]).forEach((id) => { if (!(id in L[k])) { L[k][id] = R[k][id]; changed = true; } });
      });
      Object.entries(R.peeks || {}).forEach(([k, v]) => {
        const l = L.peeks[k];
        if (!l || v.n > l.n) { L.peeks[k] = v; changed = true; }
      });
      mergeGames(R.games);
      if (R.speed) { // v5.2.2 60 giây tốc độ: kỷ lục lớn hơn; mỗi từ giữ lần trả lời mới hơn (bỏ từ đúng đã nghỉ đủ 3 ngày)
        const P = (L.speed = L.speed || { best: 0, runs: 0 }), sn = (P.seen = P.seen || {}), t = today();
        if ((R.speed.best || 0) > (P.best || 0)) { P.best = R.speed.best; changed = true; }
        if ((R.speed.runs || 0) > (P.runs || 0)) P.runs = R.speed.runs;
        Object.entries(R.speed.seen || {}).forEach(([k, r]) => {
          if (!Array.isArray(r) || (r[1] && diffDays(r[0], t) >= SPEED_REST)) return;
          const l = sn[k];
          if (!l || r[0] > l[0] || (r[0] === l[0] && (r[2] || 0) > (l[2] || 0))) { sn[k] = r; changed = true; }
        });
      }
      const seen = new Set((L.levelLog || []).map((x) => x.skill + x.level + x.date));
      (R.levelLog || []).forEach((x) => { if (!seen.has(x.skill + x.level + x.date)) { L.levelLog.push(x); changed = true; } });
      return changed;
    }
    async function findOrCreate() {
      for (let page = 1; page <= 3; page++) {
        const list = await gh('/gists?per_page=100&page=' + page);
        const g = list.find((x) => x.files && x.files[FILE]);
        if (g) return g.id;
        if (list.length < 100) break;
      }
      const g = await gh('/gists', { method: 'POST', body: JSON.stringify({ description: DESC, public: false, files: { [FILE]: { content: payload() } } }) });
      return g.id;
    }
    async function run() {
      if (!cfg || !cfg.token) return false;
      if (!cfg.gistId) { cfg.gistId = await findOrCreate(); saveCfg(); }
      const g = await gh('/gists/' + cfg.gistId);
      const f = g.files && g.files[FILE];
      let changed = false;
      if (f) {
        let txt = f.content;
        if (f.truncated) txt = await (await fetch(f.raw_url)).text();
        try { changed = merge(S, JSON.parse(txt)); } catch (e) { /* gist hỏng: ghi đè bằng bản trên máy */ }
        if (changed) store.set(STORE_KEY, JSON.stringify(S));
      }
      const body = payload();
      const h = body.replace(/"syncedAt":\d+/, '');
      if (h !== lastHash) {
        await gh('/gists/' + cfg.gistId, { method: 'PATCH', body: JSON.stringify({ files: { [FILE]: { content: body } } }) });
        lastHash = h;
      }
      cfg.last = Date.now(); cfg.error = null; saveCfg();
      return changed;
    }
    function now() {
      if (busy) return busy;
      busy = run().catch((e) => { if (cfg) { cfg.error = e.message; saveCfg(); } throw e; }).finally(() => { busy = null; });
      return busy;
    }
    return {
      get on() { return !!(cfg && cfg.token); },
      get info() { return cfg; },
      now,
      later() { if (!cfg || !cfg.token) return; clearTimeout(timer); timer = setTimeout(() => now().catch(() => {}), 8000); },
      async connect(token) { cfg = { token: token.trim() }; saveCfg(); try { return await now(); } catch (e) { cfg = null; saveCfg(); throw e; } },
      disconnect() { cfg = null; saveCfg(); },
      start() {
        if (!this.on) return;
        const refresh = (changed) => { if (changed && /^#?\/?(progress|review)?$/.test(location.hash.replace(/\?.*/, ''))) route(); };
        now().then((c) => { if (c) { toast('Đã gộp tiến độ từ máy khác'); refresh(c); } }).catch(() => {});
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'hidden') { clearTimeout(timer); now().catch(() => {}); }
          else if (!cfg || Date.now() - (cfg.last || 0) > 60000) now().then(refresh).catch(() => {});
        });
      }
    };
  })();

  async function drawLockCard() {
    const c = $('#lock-card');
    if (!c) return;
    const ta = (id, ph) => `<textarea class="answer f-ui t-note brk" id="${id}" rows="2" placeholder="${ph}" spellcheck="false"></textarea>`;
    if (Lock.master()) {
      c.innerHTML = `<p class="note">Máy này giữ khóa chủ. Người thân nạp file zip có khóa sẽ thấy <b>mã máy</b>; họ gửi mã đó cho bạn, bạn dán vào đây để tạo <b>mã mở khóa</b> rồi gửi lại. Mã chỉ dùng được trên đúng máy đó.</p>
        ${ta('lk-dev', 'Dán mã máy của người thân (MM-…)')}
        <div class="btns"><button class="btn primary" id="lk-issue">Tạo mã mở khóa</button></div>
        <div id="lk-out"></div>`;
      $('#lk-issue').addEventListener('click', async () => {
        try {
          const code = await Lock.issue($('#lk-dev').value);
          $('#lk-out').innerHTML = `${ta('lk-code', '')}<div class="btns"><button class="btn small" id="lk-copy">${ic('copy')} Chép mã mở khóa</button></div>`;
          $('#lk-code').value = code;
          $('#lk-copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(code); toast('Đã chép mã mở khóa'); } catch (e) { $('#lk-code').select(); } });
        } catch (e) { toastErr(e); }
      });
      return;
    }
    const has = await Lock.hasKey();
    let dev = '';
    try { dev = await Lock.deviceCode(); } catch (e) { dev = ''; }
    c.innerHTML = (has ? `<p><b>${ic('ok')} Máy này đã được mở khóa.</b> Bạn nạp file zip có khóa ở mục Bài khóa như bình thường.</p>` :
      `<p class="note">File giáo trình có khóa. Gửi <b>mã máy</b> dưới đây cho người chia sẻ web, nhận lại <b>mã mở khóa</b> rồi dán vào ô bên dưới. Mã mở khóa chỉ dùng được trên máy này.</p>`) +
      `${dev ? `<p class="note">Mã máy:</p>${ta('lk-dev', '')}<div class="btns"><button class="btn small" id="lk-dcopy">${ic('copy')} Chép mã máy</button></div>` : '<p class="note">Trình duyệt này không tạo được mã máy, hãy cập nhật trình duyệt.</p>'}
      ${has ? '' : `${ta('lk-in', 'Dán mã mở khóa (MK-…)')}<div class="btns"><button class="btn primary" id="lk-unlock">Mở khóa</button></div>`}
      ${FAMILY ? '' : `<details><summary class="note">Bạn là người chia sẻ? Nạp khóa chủ</summary>${ta('lk-master', 'Dán khóa chủ (KC-…)')}<div class="btns"><button class="btn small" id="lk-setm">Lưu khóa chủ trên máy này</button></div></details>`}`;
    if ($('#lk-dev')) { $('#lk-dev').value = dev; $('#lk-dev').readOnly = true; }
    const dc = $('#lk-dcopy');
    if (dc) dc.addEventListener('click', async () => { try { await navigator.clipboard.writeText(dev); toast('Đã chép mã máy'); } catch (e) { $('#lk-dev').select(); } });
    const ub = $('#lk-unlock');
    if (ub) ub.addEventListener('click', async () => { try { await Lock.unlock($('#lk-in').value); toast('Đã mở khóa máy này'); drawLockCard(); } catch (e) { toastErr(e); } });
    const sm = $('#lk-setm');
    if (sm) sm.addEventListener('click', () => { try { Lock.setMaster($('#lk-master').value); toast('Đã lưu khóa chủ, đang mở bản của bạn'); setTimeout(() => location.reload(), 900); } catch (e) { toastErr(e); } });
  }
  function syncCard() {
    const i = Sync.info;
    if (!Sync.on) return `
      <h2 data-nav="Đồng bộ">Đồng bộ điện thoại và máy tính</h2>
      <div class="card">
        <p class="note">Lưu tiến độ vào một gist riêng tư trên GitHub của bạn, các máy tự gộp với nhau. Làm một lần trên mỗi máy:</p>
        <ol class="notes mb-2">
          <li>Mở <a href="https://github.com/settings/tokens/new?scopes=gist&amp;description=TOCFL%20B%20sync" target="_blank" rel="noopener">trang tạo token</a> (đã chọn sẵn quyền <b>gist</b>). Chọn thời hạn, ví dụ 1 năm, rồi bấm <b>Generate token</b>.</li>
          <li>Chép mã bắt đầu bằng <code>ghp_</code> và dán vào ô dưới.</li>
          <li>Trên máy thứ hai, dán đúng mã đó.</li>
        </ol>
        <input type="password" id="f-token" placeholder="ghp_…" autocomplete="off" spellcheck="false">
        <div class="btns"><button class="btn primary" id="b-sync-on">Kết nối</button></div>
        <p class="note">Mã token chỉ lưu trên trình duyệt của máy này. Nó chỉ có quyền đọc và ghi gist, không đụng tới kho mã của bạn.</p>
      </div>`;
    const t = i.last ? new Date(i.last) : null;
    return `
      <h2 data-nav="Đồng bộ">Đồng bộ điện thoại và máy tính</h2>
      <div class="card">
        <div class="row space"><span><b>${ic('ok')} Đã bật đồng bộ</b><br><span class="note">${t ? 'Lần cuối: ' + pad(t.getHours()) + ':' + pad(t.getMinutes()) + ' ' + fmtDate(ymd(t)) : 'Chưa đồng bộ lần nào'}</span></span>
        ${i.gistId ? `<a class="note" href="https://gist.github.com/${esc(i.gistId)}" target="_blank" rel="noopener">Xem gist</a>` : ''}</div>
        ${i.error ? alertHTML('Đồng bộ thất bại: ' + i.error, /token|401|403/i.test(i.error) ? 'Bấm Tắt đồng bộ, tạo mã token mới rồi kết nối lại.' : 'Kiểm tra mạng rồi bấm Đồng bộ ngay.') : ''}
        <p class="note">Tự đồng bộ sau mỗi lần học và khi bạn rời trang.</p>
        <div class="btns"><button class="btn" id="b-sync-now">${ic('sync')} Đồng bộ ngay</button><button class="btn small" id="b-sync-off">Tắt đồng bộ</button></div>
      </div>`;
  }
  function bindSyncCard() {
    const on = $('#b-sync-on');
    if (on) on.addEventListener('click', async () => {
      const v = $('#f-token').value.trim();
      if (!v) { toastWarn('Chưa Dán Mã Token.', 'Dán mã ghp_… vào ô rồi bấm Kết nối.'); return; }
      on.disabled = true; on.textContent = 'Đang kết nối…';
      try { const c = await Sync.connect(v); toast(c ? 'Đã kết nối và gộp tiến độ từ máy khác' : 'Đã kết nối đồng bộ'); }
      catch (e) { toastErr(e); }
      viewSettings();
    });
    const nw = $('#b-sync-now');
    if (nw) nw.addEventListener('click', async () => {
      nw.disabled = true;
      try { const c = await Sync.now(); toast(c ? 'Đã gộp tiến độ từ máy khác' : 'Đã đồng bộ'); } catch (e) { toastErr(e); }
      viewSettings();
    });
    const off = $('#b-sync-off');
    if (off) off.addEventListener('click', () => { if (confirm('Tắt đồng bộ trên máy này? Tiến độ trên máy vẫn giữ nguyên.')) { Sync.disconnect(); viewSettings(); } });
  }

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
  }

  init().catch((e) => {
    app.innerHTML = alertHTML(e.message, 'Tải lại trang; nếu vẫn lỗi, vào Cài Đặt bấm Kiểm tra bản mới.');
  });
})();
