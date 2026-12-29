/* Âm thanh bản 2.0 (/choi): tương lai, điện ảnh, nhưng nhường chỗ cho tiếng Trung. Tự tạo bằng WebAudio, không tải file.
   Chất liệu: nền trầm và dải âm rộng (điện ảnh), thủy tinh (tương lai), đàn tranh ngũ cung Rê (Á Đông), trong một không gian lớn.
   Nhường giọng đọc: Sound.focus(true) hạ màn lọc của nhạc xuống 520 Hz, dưới vùng phụ âm và dấu thanh (khoảng 1–4 kHz); tiếng đúng/sai ngắn để không đè lên câu đọc ngay sau đó.
   Đường đi: tiếng / nhạc → đường khô + phòng vang → nén chống vỡ tiếng → loa. */
window.Sound = (() => {
  'use strict';
  let ac = null, fxBus, musicBus, veil, streak = 0;
  const D5 = 587.33, STEP = [0, 2, 4, 7, 9, 12, 14, 16]; // ngũ cung trưởng, tính bằng nửa cung
  const up = (n) => D5 * Math.pow(2, n / 12);

  const OPEN = 9000, SPEECH = 520; // màn lọc nhạc: lúc thường / lúc có tiếng đọc
  function build(a) {
    const out = a.createDynamicsCompressor(); out.threshold.value = -14; out.ratio.value = 5; out.attack.value = .004; out.release.value = .16;
    out.connect(a.destination);
    // phòng vang dựng dần từng đoạn sau khi có tiếng đầu tiên, để lần chạm đầu không khựng
    const room = a.createConvolver(), n = Math.floor(a.sampleRate * (TOUCH && !a.startRendering ? 1.6 : 2.6)), ir = a.createBuffer(2, n, a.sampleRate), lp = [0, 0];
    const d = [0, 1].map((c) => ir.getChannelData(c)), PART = a.startRendering ? n : 12000;
    const lay = (from) => {
      const to = Math.min(n, from + PART);
      for (let i = from; i < to; i++) { const k = 1 - i / n, m = .06 + .44 * k, g = k * k * k * Math.min(1, i / 900); for (let c = 0; c < 2; c++) { lp[c] += (Math.random() * 2 - 1 - lp[c]) * m; d[c][i] = lp[c] * g; } }
      if (to < n) setTimeout(lay, 8, to); else if (a.startRendering) room.buffer = ir; else setTimeout(() => { room.buffer = ir; }, 500); // gắn khi hiệu ứng mở tấm đã xong
    };
    lay(0);
    const wet = a.createGain(); wet.gain.value = .7; room.connect(wet).connect(out);
    const bus = (dry, send) => { const g = a.createGain(), s = a.createGain(); g.gain.value = dry; s.gain.value = send; g.connect(out); g.connect(s).connect(room); return g; };
    const mus = bus(.9, .55);
    veil = a.createBiquadFilter(); veil.type = 'lowpass'; veil.frequency.value = OPEN; veil.Q.value = .5; veil.connect(mus);
    return { fx: bus(1, .24), music: veil };
  }
  /* Máy cảm ứng (2.43.2, người dùng "nghe rè, giật"): vùng đệm rộng hơn và phòng vang ngắn hơn, để máy bận vẽ thì tiếng vẫn liền */
  const TOUCH = matchMedia('(pointer: coarse)').matches;
  function ctx() {
    if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(TOUCH ? { latencyHint: 'balanced' } : {}); const b = build(ac); fxBus = b.fx; musicBus = b.music; }
    if (ac.state !== 'running') ac.resume().catch(() => {});
    return ac;
  }

  const env = (g, t, a, dur, vol) => { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + dur); };
  function osc(type, f, t, dur, vol, out, a = .006) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); env(g, t, a, dur, vol); o.connect(g).connect(out); o.start(t); o.stop(t + dur + .05); return o; }
  // nốt ngân đều: dâng lên, giữ, rồi tan (dải âm, nền trầm, hợp xướng)
  function hold(type, f, t, dur, vol, out, a, r = a) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + a); g.gain.setValueAtTime(vol, Math.max(t + a, t + dur - r)); g.gain.linearRampToValueAtTime(0, t + dur); o.connect(g).connect(out); o.start(t); o.stop(t + dur + .05); }
  let hiss = null;
  function noise(t, dur, vol, type, f0, f1, out, a = .004) {
    if (!hiss) { hiss = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = hiss; f.type = type; f.Q.value = type === 'bandpass' ? 1.4 : .7; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    env(g, t, a, dur, vol); s.connect(f).connect(g).connect(out); s.start(t, Math.random() * .5, dur + .05);
  }
  /* nhạc cụ */
  const play = {
    // thủy tinh: điều tần, phần leng keng tắt trước phần ngân
    glass(f, t, dur, vol, out) {
      const o = ac.createOscillator(), m = ac.createOscillator(), mg = ac.createGain(), g = ac.createGain();
      o.frequency.setValueAtTime(f, t); m.frequency.setValueAtTime(f * 3.5, t);
      mg.gain.setValueAtTime(f * 1.6, t); mg.gain.exponentialRampToValueAtTime(f * .02, t + dur * .45);
      m.connect(mg).connect(o.frequency); env(g, t, .004, dur, vol); o.connect(g).connect(out);
      o.start(t); m.start(t); o.stop(t + dur + .05); m.stop(t + dur + .05);
    },
    // đàn tranh: gảy hơi cao rồi về đúng nốt; hai tiếng vọng xa dần sang hai bên
    zither(f, t, dur, vol, out, side = 0) {
      [[0, 1, side], [.36, .3, -side], [.72, .12, side]].forEach(([d, k, pan], n) => {
        const lp = ac.createBiquadFilter(), p = ac.createStereoPanner(); p.pan.value = pan * (1 + n * .5); lp.type = 'lowpass';
        lp.frequency.setValueAtTime(Math.min(6000, f * (n ? 4 : 8)), t + d); lp.frequency.exponentialRampToValueAtTime(f * 1.5, t + d + dur * .5); lp.connect(p).connect(out);
        const a = osc('sawtooth', f * 1.014, t + d, dur, vol * k * .45, lp, .003); a.frequency.exponentialRampToValueAtTime(f, t + d + .06);
        osc('triangle', f, t + d, dur * 1.1, vol * k * .7, lp, .003);
      });
    },
    // dải âm rộng: mỗi nốt hai dây lệch nhau, trải sang hai bên, màn lọc mở ra rồi khép lại
    pad(fs, t, dur, vol, out, top = 1100) {
      [-.7, .7].forEach((side, n) => {
        const lp = ac.createBiquadFilter(), p = ac.createStereoPanner(); p.pan.value = side; lp.type = 'lowpass'; lp.Q.value = .8;
        lp.frequency.setValueAtTime(300, t); lp.frequency.linearRampToValueAtTime(top, t + dur * .55); lp.frequency.linearRampToValueAtTime(300, t + dur); lp.connect(p).connect(out);
        fs.forEach((f) => hold('sawtooth', f * (n ? 1.004 : .996), t, dur, vol, lp, dur * .3, dur * .35));
      });
    },
    // nền trầm: nốt gốc, quãng năm mờ, thêm chút răng cưa để loa điện thoại vẫn nghe thấy
    drone(f, t, dur, vol, out) {
      const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 420; lp.connect(out);
      hold('sine', f, t, dur, vol * .6, out, dur * .1, dur * .12); hold('sawtooth', f * 2.003, t, dur, vol * .42, lp, dur * .15); hold('sawtooth', f * 2.997, t, dur, vol * .16, lp, dur * .25);
    },
    pulse(f, t, dur, vol, out, cut) {
      const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 4; lp.frequency.setValueAtTime(cut * 1.8, t); lp.frequency.exponentialRampToValueAtTime(cut * .5, t + dur); lp.connect(out);
      osc('sawtooth', f, t, dur, vol, lp, .004);
    },
    taiko(t, vol, out) { const o = osc('sine', 104, t, .5, vol, out, .003); o.frequency.exponentialRampToValueAtTime(46, t + .16); noise(t, .07, vol * .35, 'lowpass', 900, 200, out, .002); },
    boom(t, vol, out) { const o = osc('sine', 72, t, 2.6, vol, out, .006); o.frequency.exponentialRampToValueAtTime(33, t + .7); noise(t, .9, vol * .28, 'lowpass', 420, 60, out, .004); },
    rise(t, dur, vol, out) { noise(t, dur, vol, 'bandpass', 260, 2600, out, dur * .92); },
    // hợp xướng xa: ba dải cộng hưởng như giọng "a"
    choir(fs, t, dur, vol, out) {
      [[700, 1], [1150, .5], [2600, .12]].forEach(([c, k], n) => { const b = ac.createBiquadFilter(), g = ac.createGain(), p = ac.createStereoPanner(); b.type = 'bandpass'; b.frequency.value = c; b.Q.value = 5; g.gain.value = k; p.pan.value = [-.4, .4, 0][n]; b.connect(g).connect(p).connect(out); fs.forEach((f) => hold('sawtooth', f * (1 + (n - 1) * .004), t, dur, vol, b, dur * .3, dur * .5)); });
    }
  };
  const buzz = (p) => { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) { /* máy không rung */ } };

  /* tiếng thao tác và trò chơi */
  const FX = {
    tap: (t) => { osc('sine', 880, t, .06, .07, fxBus, .002); osc('sine', 220, t, .05, .08, fxBus, .002); noise(t, .018, .035, 'highpass', 5000, 7000, fxBus, .001); },
    // đúng liên tiếp thì mỗi lần cao thêm một bậc; sai là về lại từ đầu
    ok: (t) => { const n = STEP[Math.min(streak, 5)]; streak++; play.glass(up(n - 12), t, .45, .15, fxBus); play.glass(up(n - 5), t + .07, .5, .12, fxBus); osc('sine', up(n - 24), t, .3, .12, fxBus, .004); buzz(12); },
    // sai: một cú rơi trầm, không chói, không gây giật mình
    bad: (t) => { streak = 0; const o = osc('sine', 130, t, .5, .3, fxBus, .004); o.frequency.exponentialRampToValueAtTime(48, t + .3); const q = osc('triangle', 233, t, .24, .08, fxBus, .004); q.frequency.exponentialRampToValueAtTime(156, t + .2); noise(t, .16, .06, 'lowpass', 700, 120, fxBus); buzz([26, 40, 26]); },
    land: (t) => { const o = osc('sine', 170, t, .24, .26, fxBus, .002); o.frequency.exponentialRampToValueAtTime(62, t + .13); noise(t, .05, .07, 'bandpass', 1300, 600, fxBus, .001); },
    open: (t) => { noise(t, .34, .07, 'bandpass', 220, 1900, fxBus, .2); const o = osc('sine', 73.4, t, .5, .14, fxBus, .16); o.frequency.exponentialRampToValueAtTime(146.8, t + .3); play.glass(up(-12), t + .2, .7, .05, fxBus); },
    close: (t) => { noise(t, .28, .06, 'bandpass', 1700, 200, fxBus, .04); const o = osc('sine', 146.8, t, .32, .12, fxBus, .01); o.frequency.exponentialRampToValueAtTime(73.4, t + .26); },
    swipe: (t) => { noise(t, .16, .055, 'bandpass', 700, 2200, fxBus, .05); play.glass(up(-17), t + .04, .3, .045, fxBus); },
    // vào ván: hút vào rồi mở ra
    go: (t) => { noise(t, .42, .1, 'bandpass', 240, 3400, fxBus, .38); play.boom(t + .4, .5, fxBus); [-12, -5, 0].forEach((n, i) => play.glass(up(n), t + .4 + i * .05, 1.4, .09, fxBus)); play.pad([146.8, 220, 293.7], t + .3, 2, .03, fxBus, 1500); },
    win: (t) => {
      noise(t, .5, .08, 'bandpass', 260, 3000, fxBus, .45); play.boom(t + .48, .5, fxBus);
      play.pad([110, 164.8, 246.9], t, 1.1, .035, fxBus, 1800); play.pad([146.8, 220, 293.7, 370], t + .48, 3.2, .04, fxBus, 2200); play.choir([293.7, 370, 440], t + .5, 2.8, .05, fxBus);
      [-12, -8, -5, 0, 4, 7, 12].forEach((n, i) => play.glass(up(n), t + .5 + i * .1, 1.6, .07, fxBus));
    },
    promo: (t) => { // thăng hạng: G → A → D, bè trầm bước lên rồi trời sáng
      const hit = (at, bass, fs, v) => { play.boom(t + at, v, fxBus); play.taiko(t + at, v * .7, fxBus); play.drone(bass, t + at, 1.5, .24, fxBus); play.pad(fs, t + at - .04, 1.7, .042, fxBus, 1800); };
      noise(t, .6, .09, 'bandpass', 200, 3600, fxBus, .55);
      hit(.6, 49, [196, 246.9, 293.7], .4); [0, 1, 2].forEach((k) => play.taiko(t + 1.15 + k * .13, .16 + k * .05, fxBus));
      hit(1.6, 55, [220, 246.9, 329.6], .45); noise(t + 1.9, .7, .1, 'bandpass', 260, 4200, fxBus, .64);
      play.boom(t + 2.6, .7, fxBus); play.drone(73.4, t + 2.6, 3.4, .3, fxBus); play.pad([146.8, 220, 370, 440, 587.3], t + 2.55, 3.8, .042, fxBus, 3600); play.choir([293.7, 370, 440, 587.3], t + 2.6, 3.6, .065, fxBus);
      [0, 2, 4, 7, 9, 12].forEach((n, i) => play.zither(up(n - 12), t + 2.65 + i * .1, 1.6, .12, fxBus, i % 2 ? .5 : -.5));
    }
  };
  return {
    ctx, play,
    fx(kind) { ctx(); if (FX[kind]) FX[kind](ac.currentTime + .005); },
    // rời trang thì cho bộ âm thanh nghỉ hẳn, quay lại thì đánh thức: khỏi mất tiếng hay rè sau khi khóa máy
    rest(h) { if (ac) (h ? ac.suspend() : ac.resume()).catch(() => {}); },
    fresh() { streak = 0; },
    focus(d) { if (veil) veil.frequency.setTargetAtTime(d ? SPEECH : OPEN, ac.currentTime, d ? .05 : .4); },
    get music() { ctx(); return musicBus; }
  };
})();
