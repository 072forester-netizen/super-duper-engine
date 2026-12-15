/* Chạy trong app Android (Capacitor): bù phần mà WebView không có.
   1) Đọc giọng nói: WebView không có speechSynthesis → dùng bộ đọc của máy qua plugin TextToSpeech.
   2) Lưu tệp vào bộ nhớ máy (thư mục Documents/TOCFL) qua plugin Filesystem. */
(function () {
  'use strict';
  const C = window.Capacitor;
  const on = !!(C && C.isNativePlatform && C.isNativePlatform());
  const P = on ? (C.Plugins || {}) : {};
  window.NativeApp = { on: false };
  if (!on) return;
  const TTS = P.TextToSpeech, FS = P.Filesystem;
  if (TTS && !window.speechSynthesis) {
    let queue = [], cur = null, gen = 0;
    function SpeechSynthesisUtterance(text) { this.text = text || ''; this.lang = 'zh-TW'; this.rate = 1; this.pitch = 1; this.voice = null; this.onstart = null; this.onend = null; this.onerror = null; }
    async function next(g) {
      if (g !== gen) return;
      cur = queue.shift();
      if (!cur) return;
      const u = cur;
      try { u.onstart && u.onstart({}); } catch (e) { /* */ }
      try { await TTS.speak({ text: u.text, lang: u.lang || 'zh-TW', rate: u.rate || 1, pitch: u.pitch || 1, volume: 1, category: 'playback' }); } catch (e) { try { u.onerror && u.onerror(e); } catch (e2) { /* */ } }
      if (g !== gen) return;
      try { u.onend && u.onend({}); } catch (e) { /* */ }
      next(g);
    }
    window.SpeechSynthesisUtterance = SpeechSynthesisUtterance;
    window.speechSynthesis = {
      speaking: false, onvoiceschanged: null,
      getVoices: () => [],
      speak(u) { queue.push(u); if (!cur) next(gen); },
      cancel() { gen++; queue = []; cur = null; TTS.stop().catch(() => {}); },
      pause() {}, resume() {}
    };
  }
  async function write(name, text) {
    if (!FS) throw new Error('Không có quyền lưu tệp');
    const opt = { path: 'TOCFL/' + name, data: text, directory: 'DOCUMENTS', encoding: 'utf8', recursive: true };
    try { await FS.writeFile(opt); return 'Documents/TOCFL/' + name; } catch (e) {
      // tệp cũ do lần cài trước tạo ra có thể không ghi đè được → lưu tên mới
      const alt = name.replace(/\.json$/, '-' + Date.now() + '.json');
      await FS.writeFile(Object.assign({}, opt, { path: 'TOCFL/' + alt }));
      return 'Documents/TOCFL/' + alt;
    }
  }
  // 3) Nhắc học mỗi ngày bằng thông báo của máy (plugin LocalNotifications), id 1
  const LN = P.LocalNotifications;
  async function remind(h, m, body) {
    if (!LN) throw new Error('App cần cập nhật bản mới để nhắc học');
    const ok = await LN.requestPermissions();
    if (ok.display !== 'granted') throw new Error('Chưa cho phép thông báo');
    try { await LN.cancel({ notifications: [{ id: 1 }] }); } catch (e) { /* */ }
    await LN.schedule({ notifications: [{ id: 1, title: '華語TOCFL', body, schedule: { on: { hour: h, minute: m }, allowWhileIdle: true } }] });
  }
  async function remindOff() { if (LN) try { await LN.cancel({ notifications: [{ id: 1 }] }); } catch (e) { /* */ } }
  window.NativeApp = { on: true, write, canSave: !!FS, canRemind: !!LN, remind, remindOff };
})();
