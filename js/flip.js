/* Số cuộn (v5.7.2; người dùng 2026-12-20: "trở lại bản cũ… chỉ thay đổi thời gian chảy xuống mượt mà", rồi "bỏ kiểu mờ dần đi").
   Dùng chung cho web học (60 giây tốc độ) và trang trò chơi (giây đếm ngược, giờ trên thanh trên).
   Flip.set(el, '09:41'): số vẫn là chữ thường như cũ; chữ số nào đổi thì số cũ cuộn ra phía dưới, số mới từ trên cuộn vào (không mờ).
   Chỉ đổi transform/opacity nên máy tính bảng không phải vẽ lại cả màn hình. Giảm chuyển động thì đổi ngay. */
(function () {
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isD = (c) => /[0-9]/.test(c);
  const cell = (c) => isD(c) ? `<span class="fx-d"><i>${c}</i></span>` : `<span class="fx-s">${c}</span>`;
  function roll(d, b) {
    const cur = d.querySelector('i:not(.out)');
    d.querySelectorAll('i.out').forEach((x) => x.remove());
    if (cur) { cur.className = 'out'; setTimeout(() => cur.remove(), 340); }
    const n = document.createElement('i'); n.className = 'in'; n.textContent = b;
    d.insertBefore(n, d.firstChild);
  }
  function set(el, v) {
    if (!el) return;
    const s = String(v), old = el._fx;
    if (old === s) return;
    el._fx = s;
    el.setAttribute('aria-label', s);
    if (old === undefined || still() || old.length !== s.length) {
      // lần đầu, hoặc đổi số chữ số (10 → 9): dựng lại; hàng đơn vị vẫn chảy nếu đổi
      el.innerHTML = s.split('').map(cell).join('');
      if (old !== undefined && !still()) {
        const off = old.length - s.length, kids = el.children;
        for (let i = 0; i < s.length; i++) if (isD(s[i]) && old[i + off] !== s[i]) kids[i].firstChild.className = 'in';
      }
      return;
    }
    const kids = el.children;
    for (let i = 0; i < s.length; i++) {
      if (old[i] === s[i]) continue;
      if (isD(s[i]) && kids[i].classList.contains('fx-d')) roll(kids[i], s[i]);
      else kids[i].textContent = s[i];
    }
  }
  window.Flip = { set };
})();
