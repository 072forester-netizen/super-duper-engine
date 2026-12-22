/* Âm thanh bản 2.0 "Chữ ánh sáng" (/choi). Tự tạo bằng WebAudio, không tải file.
   Một chất liệu: thủy tinh + đàn tranh, trong một không gian vang chung. Mọi tiếng nằm trên ngũ cung Rê (D E F♯ A B) nên hòa với nhạc nền.
   Đường đi: tiếng / nhạc → đường khô + phòng vang → nén chống vỡ tiếng → loa. */
window.Sound = (() => {
  'use strict';
  let ac = null, fxBus, musicBus, streak = 0;
  const D5 = 587.33, STEP = [0, 2, 4, 7, 9, 12, 14, 16]; // ngũ cung trưởng, tính bằng nửa cung
  const up = (n) => D5 * Math.pow(2, n / 12);

  function build(a) {
    const out = a.createDynamicsCompressor(); out.threshold.value = -14; out.ratio.value = 5; out.attack.value = .004; out.release.value = .16;
    out.connect(a.destination);
    const room = a.createConvolver(), n = Math.floor(a.sampleRate * 1.9), ir = a.createBuffer(2, n, a.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let lp = 0; for (let i = 0; i < n; i++) { const k = i / n; lp += ((Math.random() * 2 - 1) - lp) * (.55 - .45 * k); d[i] = lp * Math.pow(1 - k, 3); } }
    room.buffer = ir;
    const wet = a.createGain(); wet.gain.value = .55; room.connect(wet).connect(out);
    const bus = (dry, send) => { const g = a.createGain(), s = a.createGain(); g.gain.value = dry; s.gain.value = send; g.connect(out); g.connect(s).connect(room); return g; };
    return { fx: bus(1, .28), music: bus(.8, .5) };
  }
  function ctx() {
    if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); const b = build(ac); fxBus = b.fx; musicBus = b.music; }
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    return ac;
  }

  const env = (g, t, a, dur, vol) => { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + dur); };
  function osc(type, f, t, dur, vol, out, a = .006) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); env(g, t, a, dur, vol); o.connect(g).connect(out); o.start(t); o.stop(t + dur + .05); return o; }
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
    // đàn tranh: gảy hơi cao rồi về đúng nốt, bồi âm sáng tắt nhanh
    zither(f, t, dur, vol, out) {
      const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(Math.min(9000, f * 9), t); lp.frequency.exponentialRampToValueAtTime(f * 2, t + dur * .6); lp.connect(out);
      const a = osc('sawtooth', f * 1.014, t, dur, vol * .5, lp, .003); a.frequency.exponentialRampToValueAtTime(f, t + .06);
      osc('triangle', f, t, dur * 1.2, vol * .7, lp, .003); osc('sine', f * 2.001, t, dur * .4, vol * .25, out, .002);
    },
    pad(fs, t, dur, vol, out) {
      const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(420, t); lp.frequency.linearRampToValueAtTime(1100, t + dur * .5); lp.frequency.linearRampToValueAtTime(420, t + dur); lp.connect(out);
      fs.forEach((f) => { osc('sawtooth', f * 1.003, t, dur, vol, lp, dur * .35); osc('sawtooth', f * .997, t, dur, vol, lp, dur * .35); });
    },
    bass(f, t, dur, vol, out) { osc('sine', f, t, dur, vol, out, .012); osc('triangle', f * 2, t, dur * .5, vol * .18, out, .012); },
    tick(t, vol, out) { noise(t, .045, vol * 1.6, 'highpass', 7500, 9000, out, .002); },
    kick(t, vol, out) { const o = osc('sine', 118, t, .22, vol, out, .003); o.frequency.exponentialRampToValueAtTime(44, t + .11); }
  };
  const buzz = (p) => { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) { /* máy không rung */ } };

  /* tiếng thao tác và trò chơi */
  const FX = {
    tap: (t) => { osc('sine', 1174, t, .05, .07, fxBus, .002); noise(t, .02, .05, 'highpass', 5000, 7000, fxBus, .001); },
    // đúng liên tiếp thì mỗi lần cao thêm một bậc; sai là về lại từ đầu
    ok: (t) => { const n = STEP[Math.min(streak, 5)]; streak++; play.glass(up(n), t, .5, .15, fxBus); play.glass(up(n + 7), t + .075, .75, .13, fxBus); buzz(12); },
    bad: (t) => { streak = 0; const o = osc('triangle', 196, t, .34, .2, fxBus, .004); o.frequency.exponentialRampToValueAtTime(110, t + .22); osc('sine', 92, t, .3, .22, fxBus, .004); noise(t, .12, .06, 'lowpass', 900, 200, fxBus); buzz([26, 40, 26]); },
    land: (t) => { const o = osc('sine', 210, t, .16, .24, fxBus, .002); o.frequency.exponentialRampToValueAtTime(82, t + .1); noise(t, .04, .08, 'bandpass', 1800, 900, fxBus, .001); },
    open: (t) => { noise(t, .26, .05, 'bandpass', 500, 3200, fxBus, .12); play.glass(up(0), t + .06, .45, .05, fxBus); },
    close: (t) => { noise(t, .2, .045, 'bandpass', 2600, 420, fxBus, .05); },
    swipe: (t) => { noise(t, .11, .04, 'bandpass', 1400, 3400, fxBus, .03); play.glass(up(-5), t + .03, .22, .04, fxBus); },
    go: (t) => { [0, 7, 12].forEach((n, i) => play.glass(up(n), t + i * .06, .6, .11, fxBus)); play.kick(t + .12, .3, fxBus); },
    win: (t) => { [0, 4, 7, 12, 16].forEach((n, i) => play.glass(up(n), t + i * .085, 1, .12, fxBus)); play.pad([146.8, 220, 293.7], t + .3, 1.8, .035, fxBus); play.bass(73.4, t + .34, 1.2, .25, fxBus); },
    promo: (t) => {
      noise(t, .55, .08, 'bandpass', 300, 5200, fxBus, .45);
      [0, 2, 4, 7, 9, 12].forEach((n, i) => play.zither(up(n - 12), t + i * .075, .6, .13, fxBus));
      [0, 4, 7, 12].forEach((n) => play.glass(up(n), t + .52, 2.4, .09, fxBus));
      play.pad([146.8, 185, 220, 293.7], t + .5, 3, .04, fxBus); play.kick(t + .52, .5, fxBus); play.bass(73.4, t + .52, 2, .3, fxBus);
      [19, 24, 21, 28].forEach((n, i) => play.glass(up(n), t + .8 + i * .14, .6, .035, fxBus));
    }
  };
  return {
    ctx, play,
    fx(kind) { ctx(); if (FX[kind]) FX[kind](ac.currentTime + .005); },
    fresh() { streak = 0; },
    get music() { ctx(); return musicBus; }
  };
})();
