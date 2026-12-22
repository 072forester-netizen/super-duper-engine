/* Trò Giao tiếp nhập vai, khung chat. Truyện: story.js, sinh bởi tools/world/story.py. */
(() => {
  const $ = (q, r = document) => r.querySelector(q), app = $('#app'), W = window.WORLD, P = W.people;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const SPK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  /* flags: điều đã xảy ra (cờ, nút đã qua) của mọi chương, nên chương sau nhớ chương trước. last: kết gần nhất của từng chương. */
  const SV = { py: true, vi: true, snd: true, flags: {}, rels: {}, ends: {}, last: {}, run: null };
  try { Object.assign(SV, JSON.parse(localStorage.getItem('choi.world2') || '{}')); } catch (e) { /* không lưu được thì vẫn chơi */ }
  const save = () => { try { localStorage.setItem('choi.world2', JSON.stringify(SV)); } catch (e) { /* như trên */ } };
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const roleOf = (k) => W.roles.find((r) => r.chs.includes(k));
  const av = (w) => `<span class="av ${P[w].col}" aria-hidden="true">${P[w].ch}</span>`;

  let voices = []; const SS = window.speechSynthesis;
  if (SS) { const f = () => { voices = SS.getVoices(); }; f(); if (SS.addEventListener) SS.addEventListener('voiceschanged', f); }
  /* Hai giọng: nam đọc nhân vật nam, nữ đọc nhân vật nữ (người dùng chọn 2026-12-22). Ưu tiên giọng Google Đài Loan; máy không cho giọng nam thì hạ độ cao của giọng đang có. */
  const MALE = /ct[de]-|zhiwei|yunjhe|eddy|reed|rocko|grandpa/i, ME = { hai: 'hai', bao: 'bao', giao: 'de' };   // ME: vai nào thì câu người chơi đọc bằng giọng của người đó
  let role = '';
  const man = (who) => { const p = P[who || ME[role]] || W.roles.find((r) => r.id === role); return !!p && p.g === 'm'; };
  function voiceFor(who) {
    const n = (v) => v.lang.replace('_', '-').toLowerCase();
    const tw = ['zh-tw', 'zh-hant', 'cmn-hant', 'cmn-tw', 'zh'].map((c) => voices.filter((v) => n(v).startsWith(c))).find((l) => l.length) || [];
    const same = tw.filter((v) => MALE.test(v.name + v.voiceURI) === man(who));
    return [same.find((v) => /google/i.test(v.name)) || same[0] || tw.find((v) => /google/i.test(v.name)) || tw[0], same.length > 0];
  }
  /* Giọng thu sẵn đang tạm cất (tools/world/README.md). Có voice.js thì tự dùng, không có thì dùng giọng của máy. */
  let VC = {}, pack = null, talking = false, turn = 0;   // VC: bảng câu của chương đang mở; pack: cả tệp âm thanh của chương
  const clip = (t, who) => VC[(who || '') + '|' + t], canSay = (t, who) => !!clip(t, who) || !!(SS && voices.length);
  function voices4(k) { VC = (window.VOICE || {})[k] || {}; pack = VC && window.VOICE && window.VOICE[k] ? fetch(`voice/${k}.mp3`).then((r) => { if (!r.ok) throw 0; return r.arrayBuffer(); }).catch(() => { VC = {}; return null; }) : null; }
  const au = new Audio(); let url = '';
  ['ended', 'error', 'pause'].forEach((e) => au.addEventListener(e, () => { talking = false; }));
  document.addEventListener('click', () => { au.src = 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA=='; au.play().catch(() => {}); }, { capture: true, once: true });   // có máy chỉ cho phát tiếng sau khi chạm
  function speak(t, who) {
    const h = clip(t, who);
    if (h) {
      hush(); const me = turn; talking = true;
      pack.then((b) => { if (me !== turn || !b) { if (me === turn) talking = false; return; } URL.revokeObjectURL(url); url = URL.createObjectURL(new Blob([b.slice(h[0], h[0] + h[1])], { type: 'audio/mpeg' })); au.src = url; talking = true; au.play().catch(() => { if (me === turn) talking = false; }); });
      return;
    }
    if (!SS) return;
    const busy = SS.speaking || SS.pending; if (busy) SS.cancel();
    const u = new SpeechSynthesisUtterance(t.replace(/……/g, '，')), [v, real] = voiceFor(who);
    u.lang = 'zh-TW'; if (v) u.voice = v;
u.pitch = man(who) && !real ? .6 : 1; u.rate = .92;
    setTimeout(() => SS.speak(u), busy ? 80 : 0);
  }
  /* Khung web trong app Android không có giọng đọc: bấm loa thì nói rõ, không im lặng. */
  function noVoice(at) {
    const old = $('#novoice'); if (old) old.remove();
    at.closest('.msg, .it').insertAdjacentHTML('afterend', '<p class="sys" id="novoice" role="status">Trong app này không có giọng đọc. Mở trang bằng Chrome để nghe.</p>');
    $('#novoice').scrollIntoView({ block: 'nearest' });
  }
  /* ---- giờ ảo ---- */
  const DAY = [['', ''], ['星期一', 'xīng qí yī'], ['星期二', 'xīng qí èr'], ['星期三', 'xīng qí sān'], ['星期四', 'xīng qí sì'], ['星期五', 'xīng qí wǔ'], ['星期六', 'xīng qí liù'], ['星期日', 'xīng qí rì']];
  const part = (m) => (m < 720 ? ['上午', 'shàng wǔ'] : m < 780 ? ['中午', 'zhōng wǔ'] : m < 1080 ? ['下午', 'xià wǔ'] : ['晚上', 'wǎn shàng']);
  const hm = (m) => `${Math.floor(m / 60) % 12 || 12}:${String(m % 60).padStart(2, '0')}`, clock = (m) => part(m)[0] + ' ' + hm(m);
  const hush = () => { turn++; talking = false; au.pause(); if (SS) SS.cancel(); };
  const sayB = (t, w, c = 'tool') => `<button class="${c}" data-say="${esc(t)}" data-w="${w || ''}" aria-label="Nghe">${SPK}</button>`;
  const setPy = () => { document.body.classList.toggle('nopy', !SV.py); const b = $('#t-py'); if (b) b.setAttribute('aria-pressed', SV.py); };
  const setVi = () => { document.body.classList.toggle('novi', !SV.vi); const b = $('#t-vi'); if (b) b.setAttribute('aria-pressed', SV.vi); };   // nghĩa tiếng Việt dưới câu chọn
  document.addEventListener('click', (e) => {
    const s = e.target.closest('[data-say]'), v = e.target.closest('[data-vi]');
    if (s) { if (SS || clip(s.dataset.say, s.dataset.w)) speak(s.dataset.say, s.dataset.w); else noVoice(s); }
    if (v) { const x = $('.vi', v.closest('.bb')); x.hidden = !x.hidden; v.setAttribute('aria-expanded', !x.hidden); if (!x.hidden) x.scrollIntoView({ block: 'nearest' }); }
    if (e.target.closest('#t-py')) { SV.py = !SV.py; save(); setPy(); }
    if (e.target.closest('#t-vi')) { SV.vi = !SV.vi; save(); setVi(); }
    if (e.target.closest('#t-snd')) { SV.snd = !SV.snd; save(); e.target.closest('#t-snd').setAttribute('aria-pressed', SV.snd); if (!SV.snd) hush(); }
  });
  let keyFn = null, gen = 0;   // gen: đổi màn thì các tin đang chờ hiện bị bỏ
  document.addEventListener('keydown', (e) => { if (keyFn && !e.ctrlKey && !e.metaKey && !e.altKey) keyFn(e); });
  const leave = () => { gen++; keyFn = null; hush(); scrollTo(0, 0); };

  /* ---- chọn vai, chọn chương ---- */
  function home() {
    leave();
    const r = SV.run, ok = r && STORY[r.k] && STORY[r.k].nodes[r.id];
    app.innerHTML = `<div class="home"><header><h1>Phố Nguyệt Hà</h1><p>Một con phố nhỏ ở Đài Bắc, một cuốn sổ bị bỏ lại, và một ông cụ chờ ai đó mỗi thứ Sáu. Chọn một vai rồi nhắn chuyện bằng tiếng Trung. Mọi người nhớ những gì bạn đã nói.</p></header>
      <div class="top">${ok ? `<button class="btn go" id="cont">Chơi tiếp: ${esc(W.chs[r.k][0])}</button>` : ''}<button class="btn" id="book">Sổ tay nhân vật</button></div>
      ${TALK.level(SV) ? `<p class="lv">Tiếng Trung của bạn trong trò này: khoảng <b>${TALK.level(SV)}</b></p>` : ''}
      <div class="roles">${W.roles.map((o) => `<section class="panel role"><h2>${o.vi}${o.band ? ` <small>Band ${o.band}</small>` : ''}</h2><div class="zh">${o.zh}</div><p>${o.ds}</p>
        ${o.chs.map((k, i) => { const open = !i || SV.last[o.chs[i - 1]], n = (SV.ends[k] || []).length; return `<button class="ch" data-k="${k}" ${open ? '' : 'disabled'}><b>${i + 1}. ${W.chs[k][0]}</b><small>${open ? '' : `Mở sau khi xong chương ${i}`}</small>${n ? `<em>${n}/2 kết</em>` : ''}</button>`; }).join('')}</section>`).join('')}</div></div>`;
    app.querySelectorAll('.ch:not(:disabled)').forEach((b) => b.addEventListener('click', () => begin(b.dataset.k)));
    $('#book').addEventListener('click', () => book(home));
    if (ok) $('#cont').addEventListener('click', () => play(r));
  }
  function begin(k) {
    // chơi lại chương nào thì quên điều đã xảy ra ở chương đó
    const N = STORY[k].nodes; Object.keys(N).forEach((i) => { delete SV.flags[i]; (N[i].o || []).forEach((o) => { if (o.set) delete SV.flags[o.set]; }); });
    play({ k, id: STORY[k].start, rel: {}, log: [] });
  }

  /* ---- khung chat ---- */
  function play(R) {
    leave(); role = roleOf(R.k).id; voices4(R.k); const my = gen, ND = STORY[R.k].nodes, ids = Object.keys(ND).filter((i) => !ND[i].end), has = (f) => !!SV.flags[f];
    app.innerHTML = `<div class="play"><div class="bar"><button class="tool" id="quit">Thoát</button><div class="t"><b>${esc(W.chs[R.k][0])}</b><small id="pl"></small></div><button class="tool" id="t-py" aria-pressed="${SV.py}">拼音</button><button class="tool" id="t-vi" aria-pressed="${SV.vi}" aria-label="Nghĩa tiếng Việt của câu trả lời">Việt</button><button class="tool" id="t-snd" aria-pressed="${SV.snd}" aria-label="Tự đọc câu thoại">${SPK}</button></div>
      <div class="prog"><i style="width:0"></i></div><div class="chat" id="chat" role="log"></div><div class="ask" id="ask"></div></div>`;
    setPy(); setVi(); $('#quit').addEventListener('click', home);
    const chat = $('#chat'), ask = $('#ask'); let lastWho = null, place = '', shown = null;
    const now = () => { $('#pl').textContent = `${DAY[R.day][0]} ${clock(R.min)} · ${place}`; }, stamp = () => `<time class="tm">${clock(R.min)}</time>`;
    const down = () => { chat.scrollTo({ top: chat.scrollHeight, behavior: 'smooth' }); };
    function add(h, who = null) { chat.insertAdjacentHTML('beforeend', h); chat.lastElementChild.classList.add('new'); lastWho = who; down(); }
    const bubble = (who, l) => who
      ? `<div class="msg ${lastWho === who ? 'same' : ''}"><div class="who"><span class="zh">${P[who].zh}</span></div>${av(who)}<div class="bb"><div class="zh">${esc(l[0])}</div><div class="py">${esc(l[1])}</div><div class="vi" hidden>${esc(l[2])}</div><div class="row"><button class="ic" data-vi aria-expanded="false">Nghĩa</button>${sayB(l[0], who, 'ic')}${stamp()}</div></div></div>`
      : `<div class="msg paper"><div class="who">Trong cuốn sổ</div><span class="av y" aria-hidden="true">筆</span><div class="bb"><div class="zh">${esc(l[0])}</div><div class="py">${esc(l[1])}</div><div class="vi" hidden>${esc(l[2])}</div><div class="row"><button class="ic" data-vi aria-expanded="false">Nghĩa</button>${sayB(l[0], '', 'ic')}</div></div></div>`;
    const wait = (ms) => new Promise((ok, no) => setTimeout(() => (gen === my ? ok() : no(0)), ms));
    async function says(who, l) {   // "đang gõ…" rồi tin nhắn hiện ra
      if (who) { add(`<div class="msg ${lastWho === who ? 'same' : ''}"><div class="who"><span class="zh">${P[who].zh}</span></div>${av(who)}<div class="bb typing"><i></i><i></i><i></i></div></div>`, lastWho); await wait(Math.min(1100, 350 + l[0].length * 22)); chat.lastElementChild.remove(); }
      add(bubble(who, l), who); if (SV.snd) speak(l[0], who);
    }
    async function heard(l, who) {   // chờ nghe hoặc đọc xong tin trước
      if (!SV.snd || !canSay(l[0], who)) return wait(450 + l[0].length * 45);
      if (!clip(l[0], who)) return wait(500 + l[0].length * 220);
      const end = Date.now() + 2500 + l[0].length * 420;
      do await wait(150); while (SV.snd && talking && Date.now() < end);
      return wait(250);
    }
    function relShow(who, d) {
      if (!who || !d) return; R.rel[who] = (R.rel[who] || 0) + d; SV.rels[R.k] = R.rel;
      if (d < 0 || d > 1) add(`<p class="sys ${d < 0 ? 'dn' : ''}">${P[who].zh} ${d < 0 ? 'hơi phật ý' : d > 2 ? 'rất cảm động' : 'thấy quý bạn hơn'}</p>`);
    }
    function button(label, fn) { ask.innerHTML = `<button class="btn go" id="nx">${label}</button>`; $('#nx').addEventListener('click', fn); keyFn = (e) => { if (e.key === 'Enter') { e.preventDefault(); fn(); } }; down(); }

    /* Tin nhắn ôn: người quen hỏi lại chỗ mình từng nhầm, xong thì về đúng chỗ đang đọc. */
    async function again(id) {
      const q = AGAIN.next(SV, R, id); save(); if (!q) return;
      ask.innerHTML = '<p class="vi">…</p>'; add(`<p class="sys">Điện thoại rung: ${P[q.who].zh} nhắn cho bạn</p>`); await wait(500);
      await says(q.who, q.l); let opts = shuffle(q.o), first = true;
      while (true) {
        const o = await new Promise((ok) => {
          ask.innerHTML = `<p class="goal">Trả lời ${P[q.who].zh}.</p>${opts.map((x, i) => `<button class="opt" data-i="${i}"><kbd>${i + 1}</kbd><span class="zh">${esc(x.l[0])}</span><span class="py">${esc(x.l[1])}</span><span class="vi">${esc(x.l[2])}</span></button>`).join('')}`;
          ask.scrollTop = 0; down();
          ask.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => ok(opts[+b.dataset.i])));
          keyFn = (e) => { const x = opts[+e.key - 1]; if (x) ok(x); };
        });
        const ok = o.t === 'ok'; keyFn = null; hush(); ask.innerHTML = '<p class="vi">…</p>';
        if (first) { AGAIN.done(SV, R, id, ok); first = false; save(); }
        add(`<div class="me ${ok ? '' : 'x'}"><div class="zh">${esc(o.l[0])}</div><div class="py">${esc(o.l[1])}</div>${stamp()}</div>`); await wait(350);
        if (SV.snd && canSay(o.l[0], '')) { speak(o.l[0], ''); await heard(o.l, ''); }
        await says(q.who, o.r); await heard(o.r, q.who);
        if (ok) return;
        add(`<p class="why">${esc(q.note)}</p>`); opts = opts.filter((x) => x !== o);
      }
    }
    async function node(id) {
      R.id = id; SV.run = R; await again(id);
      const N = TALK.node(SV, R, id), l = N.alt && has(N.alt.need) ? N.alt.l : N.l, pl = N.pl || W.place[N.bg];
      R.id = id; SV.run = N.end ? null : R; SV.flags[id] = 1; save(); keyFn = null; ask.innerHTML = '<p class="vi">…</p>';
      $('.prog i').style.width = (N.end ? 100 : ids.indexOf(id) / ids.length * 100) + '%';
      const at = N.at || (R.day ? null : [5, 1200]);
      if (at && (at[0] !== R.day || at[1] > R.min)) [R.day, R.min] = at;
      const t = R.day * 1440 + R.min;   // đổi nơi hoặc cách tin trước từ 15 phút thì có vạch giờ mới
      if (pl !== place || t - shown >= 15) { place = pl; add(`<div class="place">${esc(pl)}<b class="zh">${DAY[R.day][0]} ${clock(R.min)}</b><span class="py">${DAY[R.day][1]}, ${part(R.min)[1]}</span></div>`); }
      shown = t; now(); save();
      if (N.nar) { add(`<p class="nar">${esc(N.nar)}</p>`); await wait(500); }
      for (const m of N.pre || []) { await says(m.who, m.l); await heard(m.l, m.who); }
      await says(N.who, l);
      if (N.end) {
        const e = SV.ends[R.k] = SV.ends[R.k] || []; if (!e.includes(id)) e.push(id);
        SV.last[R.k] = id; save(); button('Xem kết chương', () => finish(R, N)); return;
      }
      choose(N, l, shuffle(N.o.filter((o) => !o.need || has(o.need))), true);
    }
    function choose(N, l, opts, first) {
      ask.innerHTML = `<p class="goal">${esc(N.g)}</p>${opts.map((o, i) => `<button class="opt" data-i="${i}"><kbd>${i + 1}</kbd>${o.by ? `<em>${esc(o.by)}</em>` : ''}<span class="zh">${esc(o.l[0])}</span><span class="py">${esc(o.l[1])}</span><span class="vi">${esc(o.l[2])}</span></button>`).join('')}`;
      ask.scrollTop = 0; down(); requestAnimationFrame(down);
      let lock = false;
      const pick = async (o) => {
        if (lock) return; lock = true; keyFn = null; hush(); ask.innerHTML = '<p class="vi">…</p>';
        const ok = o.t === 'ok'; R.min += 1; now(); if (first) TALK.mark(SV, R, R.id, ok, opts);
        add(`<div class="me ${ok ? '' : 'x'}"><div class="zh">${esc(o.l[0])}</div><div class="py">${esc(o.l[1])}</div>${stamp()}</div>`);
        if (o.set) SV.flags[o.set] = 1;
        if (!ok) AGAIN.miss(SV, R, o.l[0]);
        if (!ok) R.log.push({ me: o.l, why: o.why, better: N.o.find((x) => x.t === 'ok' && !x.need).l });
        else if (o.nat) R.log.push({ me: o.l, nat: o.nat });
        await wait(350);
        if (SV.snd && canSay(o.l[0], '')) { speak(o.l[0], ''); await heard(o.l, ''); }   // đọc câu của người chơi trước khi người kia đáp
        if (o.r) { if (N.who) { await says(N.who, o.r); } else add(`<p class="nar">${esc(o.r[2])}</p>`); }
        relShow(N.who, o.rel);
        if (o.why) add(`<p class="why">${esc(o.why)}</p>`);
        save();
        if (!o.go) { choose(N, l, opts.filter((x) => x !== o)); return; }
        if (!ok) { button('Tiếp tục', () => node(o.go).catch(() => {})); return; }   // có lời giải thích: chờ đọc xong
        if (o.r) await heard(o.r, N.who);
        await node(o.go);
      };
      const run = (o) => pick(o).catch((e) => { if (e) throw e; });
      ask.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => run(opts[+b.dataset.i])));
      keyFn = (e) => { const i = ['1', '2', '3', '4'].indexOf(e.key); if (i >= 0 && opts[i]) run(opts[i]); else if (e.key === ' ' && !e.target.closest('button')) { e.preventDefault(); speak(l[0], N.who); } };
    }
    node(R.id).catch((e) => { if (e) throw e; });
  }

  const mood = (v) => (v >= 4 ? 'Rất tin bạn' : v > 0 ? 'Có thiện cảm' : v === 0 ? 'Còn dè dặt' : 'Hơi phật ý');
  /* ---- sổ tay: chỉ hiện người đã gặp và điều đã biết ---- */
  function book(back) {
    leave();
    const rel = {}; Object.values(SV.rels).forEach((r) => Object.keys(r).forEach((w) => { rel[w] = (rel[w] || 0) + r[w]; }));   // cộng lượt chơi gần nhất của từng chương
    const known = Object.keys(P).map((w) => [w, [...new Set(W.facts.filter((f) => f[1] === w && SV.flags[f[0]]).map((f) => f[2]))]]).filter(([w, f]) => f.length || w in rel);
    app.innerHTML = `<div class="home"><header><h1>Sổ tay nhân vật</h1><p>${known.length ? 'Những người bạn đã gặp và điều bạn biết về họ, gộp từ mọi vai.' : 'Bạn chưa gặp ai. Chơi một chương rồi quay lại đây.'}</p></header><div class="top"><button class="btn go" id="bk">Quay lại</button></div>
      <div class="book">${known.map(([w, f]) => `<section class="panel"><div class="hd">${av(w)}<div><b class="zh">${P[w].zh}</b> <span class="py">${P[w].py}</span><div class="vi">${P[w].vi}${w in rel ? ' · ' + mood(rel[w]).toLowerCase() : ''}</div></div></div><p class="say">${esc(P[w].say)}</p><ul>${f.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>`).join('')}</div></div>`;
    $('#bk').addEventListener('click', back);
  }

  /* ---- xem lại cuối chương ---- */
  function finish(R, N) {
    leave();
    const bad = R.log.filter((x) => x.why), nat = R.log.filter((x) => x.nat && x.me[0] !== x.nat[0]), role = roleOf(R.k), rv = AGAIN.summary(SV, R), lv = TALK.level(SV), by = R.by || [[0, 0], [0, 0], [0, 0]], nx = role.chs[role.chs.indexOf(R.k) + 1];
    app.innerHTML = `<div class="done"><section class="panel"><h1>${esc(N.end[0])}</h1><p class="lead">${esc(N.end[1])}</p><p class="vi" style="margin-top:10px">Bạn đã xem ${SV.ends[R.k].length} trên 2 kết của chương này.</p>
        <div class="ppl">${Object.keys(R.rel).map((w) => `<div>${av(w)}<span><b class="zh">${P[w].zh}</b><small>${mood(R.rel[w])}</small></span></div>`).join('')}</div></section>
      ${lv ? `<section class="panel"><h2>Bạn đang ở khoảng ${lv}</h2><p class="vi">Máy ước tính từ ${SV.est.n} lượt bạn đã trả lời trong trò này, tính lần chọn đầu tiên. Đây không phải điểm thi TOCFL.</p><div class="by">${['dễ', 'vừa', 'khó'].map((n, i) => (by[i][1] ? `<div><b>${by[i][0]}/${by[i][1]}</b><small>câu ${n}</small></div>` : '')).join('')}</div></section>` : ''}
      ${rv.got.length || rv.miss.length || rv.wait ? `<section class="panel"><h2>Chỗ từng nhầm</h2>${rv.got.map((x) => `<p>Lần này đúng: <b>${esc(x)}</b></p>`).join('')}${rv.miss.map((x) => `<p>Còn nhầm: <b>${esc(x)}</b></p>`).join('')}<p class="vi">${rv.wait ? `Còn ${rv.wait} cặp dễ nhầm sẽ quay lại trong các chương sau.` : 'Không còn cặp nào chờ gặp lại.'}</p></section>` : ''}
      <div class="top">${nx ? `<button class="btn go" id="nxt">Chương sau: ${esc(W.chs[nx][0])}</button>` : ''}<button class="btn ${nx ? '' : 'go'}" id="again">Chơi lại, chọn khác đi</button><button class="btn" id="bk2">Sổ tay nhân vật</button><button class="btn" id="hm">Chọn vai khác</button></div>
      <section class="panel"><h2>Câu cần sửa</h2>${bad.length ? bad.map((x) => `<div class="it"><s class="zh">${esc(x.me[0])}</s><p class="vi">${esc(x.why)}</p><div class="rw"><div><div class="lb">Nên nói</div><div class="zh">${esc(x.better[0])}</div><div class="py">${esc(x.better[1])}</div><div class="vi">${esc(x.better[2])}</div></div>${sayB(x.better[0])}</div></div>`).join('') : '<p class="vi">Không có câu nào lệch. Mọi người đều hiểu bạn ngay.</p>'}</section>
      ${nat.length ? `<section class="panel"><h2>Người Đài Loan hay nói</h2><p class="vi">Câu của bạn đã đúng. Đây là cách nói đời thường hơn.</p>${nat.map((x) => `<div class="it"><div class="vi">Bạn nói: <span class="zh" style="font-size:16px">${esc(x.me[0])}</span></div><div class="rw"><div><div class="zh">${esc(x.nat[0])}</div><div class="py">${esc(x.nat[1])}</div><div class="vi">${esc(x.nat[2])}</div></div>${sayB(x.nat[0])}</div></div>`).join('')}</section>` : ''}
      <section class="panel"><h2>Từ trong chương</h2><div class="voc">${STORY[R.k].voc.map((v) => `<div class="it"><div class="rw"><div><span class="zh">${v[0]}</span> <span class="lb">${v[3]}</span><div class="py">${v[1]}</div><div class="vi">${v[2]}</div></div>${sayB(v[0])}</div></div>`).join('')}</div></section>${STORY[R.k].gram ? `<section class="panel"><h2>Ngữ pháp trong chương</h2>${STORY[R.k].gram.map(([m, x, l]) => `<div class="it"><b>${esc(m)}</b><div class="vi">${esc(x)}</div><div class="rw"><div><span class="zh">${esc(l[0])}</span><div class="py">${esc(l[1])}</div><div class="vi">${esc(l[2])}</div></div>${sayB(l[0])}</div></div>`).join('')}</section>` : ''}</div>`;
    const back = () => finish(R, N);
    if (nx) $('#nxt').addEventListener('click', () => begin(nx));
    $('#again').addEventListener('click', () => begin(R.k)); $('#bk2').addEventListener('click', () => book(back)); $('#hm').addEventListener('click', home);
  }
  setPy(); home();
})();
