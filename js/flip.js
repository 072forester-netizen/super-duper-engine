/* Số lật (v5.7.0, người dùng 2026-12-20 "À số lật đi"): đồng hồ hiện số kiểu bảng lật ở ga tàu.
   Dùng chung cho web học (60 giây tốc độ) và trang trò chơi (giây đếm ngược, giờ trên thanh trên).
   Flip.set(el, '09:41') → chỉ những chữ số đổi mới lật; số giữ nguyên đứng yên.
   Phẳng: nửa trên gập xuống bằng scaleY (không xoay 3D), chỉ đổi transform nên máy tính bảng không phải vẽ lại cả màn hình.
   Giảm chuyển động (prefers-reduced-motion) thì đổi số ngay, không lật. */
(function () {
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isD = (c) => /[0-9]/.test(c);
  const cell = (c) => isD(c)
    ? `<span class="fx-d" aria-hidden="true"><span class="fx-h fx-t"><i>${c}</i></span><span class="fx-h fx-b"><i>${c}</i></span><span class="fx-h fx-t fx-ft"><i>${c}</i></span><span class="fx-h fx-b fx-fb"><i>${c}</i></span></span>`
    : `<span class="fx-s" aria-hidden="true">${c === ' ' ? '&nbsp;' : c}</span>`;
  const put = (d, sel, c) => { d.querySelector(sel + ' i').textContent = c; };
  function flip(d, a, b) {
    clearTimeout(d._t);
    put(d, '.fx-t:not(.fx-ft)', b); put(d, '.fx-b:not(.fx-fb)', a);
    put(d, '.fx-ft', a); put(d, '.fx-fb', b);
    d.classList.remove('go'); void d.offsetWidth; d.classList.add('go');
    d._t = setTimeout(() => { put(d, '.fx-b:not(.fx-fb)', b); d.classList.remove('go'); }, 320);
  }
  function set(el, v) {
    if (!el) return;
    const s = String(v), old = el._fx;
    if (old === s) return;
    el._fx = s;
    el.setAttribute('aria-label', s);
    el.classList.add('fx');
    if (old === undefined || still()) { el.innerHTML = s.split('').map(cell).join(''); return; }
    if (old.length !== s.length) el.innerHTML = s.split('').map(cell).join('');
    // so từ phải sang trái để 10 → 9 vẫn lật đúng hàng đơn vị
    const kids = el.children, off = old.length - s.length;
    for (let i = 0; i < s.length; i++) {
      const a = old[i + off], b = s[i], k = kids[i];
      if (a === b && old.length === s.length) continue;
      if (!isD(b)) { if (k.textContent !== b) k.textContent = b; continue; }
      if (a !== undefined && isD(a) && a !== b) flip(k, a, b);
    }
  }
  window.Flip = { set };
})();
