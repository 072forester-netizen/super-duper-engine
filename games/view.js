/* Thu phóng màn hình và cỡ chữ của web /choi (người dùng 2026-12-22 "Tạo thêm cài đặt trượt Thu/phóng màn hình, Cỡ chữ").
   Nạp trong <head>, trước mọi file CSS, để trang hiện đúng cỡ ngay từ đầu. Lưu riêng từng máy ở 'choi.view' {z, t} (phần trăm), không đồng bộ.
   - Cỡ chữ: --txt trên <html>, mọi cỡ chữ là rem nên chỉ chữ đổi.
   - Thu phóng: đổi khung nhìn thật chứ không phóng ảnh, nên bố cục, vh/vw và toạ độ chạm tự đúng.
     Màn cảm ứng: thẻ meta viewport. Máy tính bỏ qua thẻ đó, nên trang chạy trong một khung có bề rộng = cửa sổ / z rồi phóng lên z. */
const View = (() => {
  const KEY = 'choi.view', root = document.documentElement, touch = matchMedia('(hover: none) and (pointer: coarse)').matches;
  const box = window.frameElement && window.frameElement.id === 'view-frame' ? window.parent : null;
  const side = Math.min(screen.width, screen.height) || 360, out = box || window, land = matchMedia('(orientation: landscape)');
  // phóng tối đa mà mọi màn chơi còn thấy đủ ô trả lời: điện thoại rộng ít nhất 300px (xoay ngang: cao 360px), máy tính cao ít nhất 540px
  const room = () => Math.max(1, touch ? (land.matches ? side / 360 : side / 300) : Math.min(out.innerWidth / 640, out.innerHeight / 540));
  const LIM = { z: [80, Math.min(140, Math.floor((touch ? Math.max(1, side / 300) : room()) * 20 + .01) * 5)], t: [85, 130] };
  const fit = (k, v) => Math.max(LIM[k][0], Math.min(LIM[k][1], Math.round((+v || 100) / 5) * 5));
  let s = {};
  try { s = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { /* chưa có hoặc bị chặn: dùng cỡ gốc */ }
  s = { z: fit('z', s.z), t: fit('t', s.t) };
  const now = () => Math.min(s.z / 100, room());   // cửa sổ hẹp lại hay máy xoay ngang thì tạm bớt phóng, số đã chọn vẫn giữ
  const text = () => root.style.setProperty('--txt', s.t / 100);
  const meta = () => {
    const m = document.querySelector('meta[name="viewport"]');
    m.content = (s.z === 100 ? 'width=device-width, initial-scale=1' : 'initial-scale=' + now().toFixed(3)) + ', viewport-fit=cover';
  };
  /* máy tính: bỏ phần còn lại của trang ngoài, chỉ giữ khung; địa chỉ trên thanh trình duyệt đi theo trang trong khung */
  function wrap() {
    window.stop();
    root.style.cssText = `--z: ${now()}; background: #081020`;
    addEventListener('resize', () => { try { s.z = JSON.parse(localStorage.getItem(KEY)).z; } catch (e) { /* giữ số cũ */ } root.style.setProperty('--z', now()); });
    const body = document.createElement('body'), f = document.createElement('iframe');
    body.style.cssText = 'margin: 0; overflow: hidden';
    f.id = 'view-frame'; f.title = document.title; f.allow = 'autoplay; fullscreen; clipboard-write';
    f.style.cssText = 'position: fixed; inset: 0 auto auto 0; border: 0; width: calc(100vw / var(--z)); height: calc(100vh / var(--z)); transform: scale(var(--z)); transform-origin: 0 0';
    f.src = location.pathname + '?khung=1' + location.hash;
    f.addEventListener('load', () => f.contentWindow.focus());
    addEventListener('focus', () => f.contentWindow.focus());
    addEventListener('hashchange', () => { if (f.contentWindow.location.hash !== location.hash) f.contentWindow.location.hash = location.hash; });
    if (document.body) document.body.replaceWith(body); else root.append(body);
    body.append(f);
  }
  if (touch) { if (s.z !== 100) meta(); land.addEventListener('change', meta); text(); }
  else if (box) { text(); addEventListener('hashchange', () => box.history.replaceState(null, '', location.hash || '#/')); }
  else if (s.z !== 100) wrap();
  else text();
  return {
    LIM, get: (k) => s[k],
    /* trả về true nếu trang phải tải lại để vào khung (máy tính, lần đầu rời 100%) */
    set(k, v) {
      s[k] = fit(k, v);
      try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* bị chặn lưu: chỉ đổi lần này */ }
      if (k === 't') { text(); return false; }
      if (touch) { meta(); return false; }
      if (box) { box.document.documentElement.style.setProperty('--z', now()); return false; }
      return s.z !== 100;
    },
    /* trang ngoài cùng: nơi xin toàn màn hình và nhận lời mời cài ứng dụng */
    win: box || window,
  };
})();
