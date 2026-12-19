/* 景 · Một ngày ở Đài Bắc (v4.7.0) — game nhập vai 3D học tiếng Trung.
   Đi lại trong một khu phố, vào cửa hàng tiện lợi / quán ăn / phòng trọ, chạm đồ vật để xem chữ Hán,
   pinyin, nghĩa và câu theo cảnh; nói chuyện với người trong phố; làm ca 店員 để có lương và lên cấp.
   Ngày đêm theo đồng hồ máy (thử giờ khác: ?gio=21). Tiến độ lưu ở localStorage 'tocfl.canh';
   từ làm sai trong ca làm được ghi vào 'tocfl.gameMiss' để web học đưa vào Ôn tập. */
import * as THREE from './vendor/three.module.min.js';
import { buildCity, buildRoom, person, walkPose, tex } from './models.js';

const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pickOne = (a) => a[Math.floor(Math.random() * a.length)];
const QS = new URLSearchParams(location.search);
const TEST = QS.has('thu');
const ui = $('#ui');

/* ---------- lưu tiến độ ---------- */
const KEY = 'tocfl.canh';
const mem = {};
const ls = { get: (k) => { try { return localStorage.getItem(k); } catch (e) { return mem[k] || null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { mem[k] = v; } } };
const S = Object.assign({ v: 1, name: null, shirt: '#3a86ff', money: 500, exp: 0, day: 1, done: {}, seen: {}, shifts: 0, job: false, py: true, best: {} }, (() => { try { return JSON.parse(ls.get(KEY)) || {}; } catch (e) { return {}; } })());
const save = () => ls.set(KEY, JSON.stringify(Object.assign({}, S, { t: Date.now() })));
function miss(e) {
  let q = []; try { q = JSON.parse(ls.get('tocfl.gameMiss')) || []; } catch (x) { q = []; }
  q.push(Object.assign({ t: Date.now(), from: 'canh' }, e)); ls.set('tocfl.gameMiss', JSON.stringify(q.slice(-200)));
}
const setPy = () => document.body.classList.toggle('no-py', !S.py);

/* ---------- đọc TTS ---------- */
let voices = [];
const loadVoices = () => { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; };
if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function speak(text, rate = 0.85) {
  if (!window.speechSynthesis || !text) return;
  speechSynthesis.cancel();
  const n = (v) => v.lang.replace('_', '-').toLowerCase();
  const v = voices.find((x) => n(x) === 'zh-tw') || voices.find((x) => n(x).startsWith('zh-hant')) || voices.find((x) => n(x).startsWith('zh')) || null;
  const u = new SpeechSynthesisUtterance(text); u.lang = 'zh-TW'; if (v) u.voice = v; u.rate = rate; speechSynthesis.speak(u);
}
ui.addEventListener('click', (e) => { const b = e.target.closest('[data-say]'); if (b) { e.stopPropagation(); speak(b.dataset.say); } });
const sayBtn = (t) => `<button class="say" data-say="${esc(t)}" aria-label="Nghe">🔊</button>`;

/* ---------- số đọc bằng chữ Hán (Đài Loan: 兩百, 一百零五) ---------- */
const D = '零一二三四五六七八九';
function zhNum(n) {
  if (n === 0) return '零';
  const q = Math.floor(n / 1000), b = Math.floor(n / 100) % 10, s = Math.floor(n / 10) % 10, g = n % 10;
  let o = '';
  if (q) o += (q === 2 ? '兩' : D[q]) + '千';
  if (b) o += (b === 2 ? '兩' : D[b]) + '百'; else if (q && (s || g)) o += '零';
  if (s) o += (s === 1 && !q && !b ? '' : D[s]) + '十'; else if ((q || b) && g && b) o += '零';
  if (g) o += D[g];
  return o;
}
function numOpts(n, pre, post) {
  const c = new Set([n]);
  const cand = shuffle([n + 10, n - 10, Math.floor(n / 10) + (n % 10) * 10, n + 100, n - 1, n + 1].filter((x) => x > 0 && x !== n));
  const out = [{ t: pre + zhNum(n) + post, ok: true }];
  // bẫy hay gặp: 105 đọc thành 一百五 (thật ra là 150)
  if (n >= 100 && n % 100 < 10 && n % 10) out.push({ t: pre + zhNum(n).replace('零', '').replace(/(.)$/, '$1') + post, ok: false });
  for (const x of cand) { if (out.length >= 3) break; if (!c.has(x)) { c.add(x); out.push({ t: pre + zhNum(x) + post, ok: false }); } }
  return shuffle(out.slice(0, 3));
}

/* ---------- 3D ---------- */
const canvas = $('#cv');
const R = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: QS.has('shot') });
R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
const cam = new THREE.PerspectiveCamera(50, 1, 0.1, 300);
const ray = new THREE.Raycaster();
let W = null, city = null, cityScene = null, roomScene = null, room = null, roomId = null, mode = 'city';
let sun, hemi, cityPts = [];
const player = { g: null, path: [], speed: 3.2, onArrive: null };
const npcs = {}; // id -> group
const walkers = [];
const view = { target: new THREE.Vector3(6, 0, 6), az: 0.5, pol: 0.72, dist: 19, min: 8, max: 32, azMin: -Infinity, azMax: Infinity };

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  R.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 55 : 45; cam.updateProjectionMatrix();
}
window.addEventListener('resize', resize);

const lift = { v: 0 };
function placeCam(dt = 1) {
  // Khi bảng dưới mở (trong nhà), dời điểm nhìn về phía camera để cảnh nổi lên nửa trên màn hình.
  lift.v += ((sheetHTML && mode !== 'city' ? 2.4 : 0) - lift.v) * Math.min(1, dt);
  const t = view.target.clone().add(new THREE.Vector3(Math.sin(view.az), 0, Math.cos(view.az)).multiplyScalar(lift.v)), s = Math.sin(view.pol);
  const want = new THREE.Vector3(t.x + view.dist * s * Math.sin(view.az), t.y + view.dist * Math.cos(view.pol), t.z + view.dist * s * Math.cos(view.az));
  cam.position.lerp(want, Math.min(1, dt));
  cam.lookAt(t);
}

/* ---------- ngày đêm theo đồng hồ ---------- */
const hourNow = () => { const g = parseFloat(QS.get('gio')); if (!isNaN(g)) return g; const d = new Date(); return d.getHours() + d.getMinutes() / 60; };
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function daylight(h) {
  const day = smooth(5.5, 7.5, h) * (1 - smooth(17.2, 19.2, h));
  const dusk = Math.max(0, 1 - Math.abs(h - 18.2) / 1.3) + Math.max(0, 1 - Math.abs(h - 6.3) / 1.0);
  return { day, dusk: Math.min(1, dusk) };
}
const C = (a) => new THREE.Color(a);
function applyTime() {
  if (!cityScene) return;
  const { day, dusk } = daylight(hourNow());
  const sky = C('#0b1430').lerp(C('#bde6fb'), day).lerp(C('#f6a66b'), dusk * 0.45);
  cityScene.background = sky; cityScene.fog.color = sky;
  sun.intensity = 0.15 + 2.1 * day; sun.color = C('#9fb4ff').lerp(C('#fff4dc'), day).lerp(C('#ffb36b'), dusk * 0.6);
  hemi.intensity = 0.35 + 0.8 * day; hemi.color = C('#6d7fb8').lerp(C('#ffffff'), day);
  const night = 1 - day;
  for (const l of city.lamps) { l.material.emissive = C(l.userData.bulb === 2 ? '#ff2a3a' : '#ffd88a'); l.material.emissiveIntensity = 0.2 + 1.6 * night; }
  for (const s of city.glows) { s.material.emissive = C('#ffffff'); s.material.emissiveIntensity = 0.05 + 0.7 * night; }
  for (const w of city.windows) { const m = w.material; m.emissive = C('#ffd88a'); m.emissiveIntensity = 0.85 * night; }
  for (const p of cityPts) p.intensity = 6 * night;
  if (roomScene) { const win = roomScene.getObjectByProperty('name', 'win'); if (win) win.material.color = sky; }
  $('#clock') && ($('#clock').textContent = (day > 0.5 ? '☀ ' : '☾ ') + fmtH(hourNow()));
}
const fmtH = (h) => String(Math.floor(h) % 24).padStart(2, '0') + ':' + String(Math.floor((h % 1) * 60)).padStart(2, '0');

function makeCity() {
  cityScene = new THREE.Scene(); cityScene.fog = new THREE.Fog('#bde6fb', 35, 70);
  hemi = new THREE.HemisphereLight('#ffffff', '#6d8f5c', 1.1); cityScene.add(hemi);
  sun = new THREE.DirectionalLight('#fff4dc', 2.2); sun.position.set(18, 26, 12); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18, far: 80 });
  sun.target.position.set(6, 0, 6); cityScene.add(sun, sun.target);
  city = buildCity(cityScene, W);
  for (const s of Object.values(city.pins)) s.raycast = () => {};
  for (const [x, z] of [[4.8, 1.6], [7.2, 12.5], [11, 4.8], [1.0, 7.2]]) { const p = new THREE.PointLight('#ffd88a', 0, 9, 1.6); p.position.set(x + 0.4, 2.2, z); cityScene.add(p); cityPts.push(p); }
  player.g = person(cityScene, { shirt: S.shirt });
  const start = S.pos || [5.2, 9.8]; player.g.position.set(start[0], 0, start[1]);
  const gp = W.npcs.grandpa; npcs.grandpa = person(cityScene, { shirt: gp.shirt, hair: '#d9d9d9', oid: 'npc:grandpa' }); npcs.grandpa.position.set(gp.pos[0], 0, gp.pos[1]); npcs.grandpa.rotation.y = -0.6;
  // người qua đường cho phố có sức sống (không chạm được)
  const routes = [[[6.5, -3], [6.5, 16]], [[-3, 5.5], [16, 5.5]], [[16, 6.6], [-3, 6.6]]];
  routes.forEach((r, i) => { const w = person(cityScene, { shirt: ['#f4a261', '#9b5de5', '#06d6a0'][i], hair: ['#3b2a1a', '#111', '#6b4226'][i] }); w.userData.route = r; w.userData.t = i * 0.33; walkers.push(w); w.traverse((o) => { o.raycast = () => {}; }); });
  marker = new THREE.Mesh(new THREE.RingGeometry(0.28, 0.4, 32), new THREE.MeshBasicMaterial({ color: '#ffd166', transparent: true, opacity: 0.9 }));
  marker.rotation.x = -Math.PI / 2; marker.visible = false; marker.raycast = () => {}; cityScene.add(marker);
  ring = new THREE.Mesh(new THREE.RingGeometry(0.36, 0.46, 32), new THREE.MeshBasicMaterial({ color: '#ffd166' }));
  ring.rotation.x = -Math.PI / 2; ring.raycast = () => {}; cityScene.add(ring);
}
let marker, ring;

/* ---------- tìm đường đơn giản: đi thẳng nếu không vướng nhà, không thì men theo hai trục đường ---------- */
function blocked(a, b) {
  const n = Math.ceil(a.distanceTo(b) / 0.15);
  for (let i = 1; i < n; i++) { const x = a.x + (b.x - a.x) * i / n, z = a.z + (b.z - a.z) * i / n; if (city.obstacles.some(([x0, z0, x1, z1]) => x > x0 && x < x1 && z > z0 && z < z1)) return true; }
  return false;
}
function fixPoint(p) {
  p.x = Math.max(-1.5, Math.min(14.5, p.x)); p.z = Math.max(-1.5, Math.min(14.5, p.z));
  for (const [x0, z0, x1, z1] of city.obstacles) if (p.x > x0 && p.x < x1 && p.z > z0 && p.z < z1) {
    const d = [[p.x - x0, x0 - 0.3, p.z], [x1 - p.x, x1 + 0.3, p.z], [p.z - z0, p.x, z0 - 0.3], [z1 - p.z, p.x, z1 + 0.3]].sort((a, b) => a[0] - b[0])[0];
    if (d[1] === p.x) p.z = d[2]; else { p.x = d[1]; }
  }
  return p;
}
function route(from, to) {
  if (!blocked(from, to)) return [to];
  const ax = (p) => (Math.abs(p.x - 6) < Math.abs(p.z - 6) ? new THREE.Vector3(6, 0, p.z) : new THREE.Vector3(p.x, 0, 6));
  const a = ax(from), b = ax(to), c = new THREE.Vector3(6, 0, 6);
  const same = (a.x === 6 && b.x === 6) || (a.z === 6 && b.z === 6);
  return same ? [a, b, to] : [a, c, b, to];
}
function walkTo(x, z, then) {
  const to = fixPoint(new THREE.Vector3(x, 0, z));
  player.path = route(player.g.position.clone(), to); player.onArrive = then || null;
  marker.position.set(to.x, 0.04, to.z); marker.visible = !then;
}

/* ---------- vòng vẽ ---------- */
let last = performance.now(), clockT = 0;
function tick(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now; clockT += dt;
  if (mode === 'city') {
    const p = player.g; let moving = false;
    if (player.path.length) {
      const t = player.path[0], d = t.clone().sub(p.position); d.y = 0; const L = d.length();
      if (L < 0.06) { player.path.shift(); if (!player.path.length) { marker.visible = false; const f = player.onArrive; player.onArrive = null; S.pos = [p.position.x, p.position.z]; save(); if (f) f(); } }
      else { moving = true; d.normalize(); p.position.addScaledVector(d, Math.min(L, player.speed * dt)); p.rotation.y = Math.atan2(d.x, d.z); }
    }
    walkPose(p, clockT, moving);
    ring.position.set(p.position.x, 0.04, p.position.z);
    view.target.lerp(new THREE.Vector3(p.position.x, 0.6, p.position.z), Math.min(1, dt * 4));
    for (const w of walkers) {
      const [a, b] = w.userData.route; w.userData.t = (w.userData.t + dt * 0.035) % 1;
      const t = w.userData.t; w.position.set(a[0] + (b[0] - a[0]) * t, 0, a[1] + (b[1] - a[1]) * t); w.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]); walkPose(w, clockT + t * 7, true);
    }
    // nhà nền nằm giữa camera và nhân vật thì ẩn đi cho khỏi che
    const ca = Math.sin(view.az), cb = Math.cos(view.az);
    for (const g of city.farG) { const dx = g.userData.c[0] - view.target.x, dz = g.userData.c[1] - view.target.z, L = Math.hypot(dx, dz) || 1; g.visible = (dx * ca + dz * cb) / L < 0.45; }
    if (marker.visible) marker.scale.setScalar(1 + Math.sin(clockT * 6) * 0.1);
    if (Math.floor(clockT) % 20 === 0 && clockT % 20 < dt) applyTime();
  } else {
    for (const a of anims.splice(0)) { if (!a(dt)) anims.push(a); }
    for (const id in npcs) if (npcs[id].parent === roomScene) walkPose(npcs[id], clockT, false);
  }
  if (hl) hl.scale.setScalar(1 + Math.sin(clockT * 8) * 0.025);
  placeCam(dt * 6);
  R.render(mode === 'city' ? cityScene : roomScene, cam);
  requestAnimationFrame(tick);
}
let anims = [];

/* ---------- chạm & kéo ---------- */
const ptrs = new Map(); let downAt = null, pinch0 = 0, dist0 = 0;
canvas.addEventListener('pointerdown', (e) => { canvas.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (ptrs.size === 1) downAt = { x: e.clientX, y: e.clientY, t: performance.now(), moved: 0 }; if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); dist0 = view.dist; if (downAt) downAt.moved = 99; } });
canvas.addEventListener('pointermove', (e) => {
  const p = ptrs.get(e.pointerId); if (!p) return;
  const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
  if (ptrs.size === 1) { view.az = Math.max(view.azMin, Math.min(view.azMax, view.az - dx * 0.008)); view.pol = Math.max(0.35, Math.min(1.25, view.pol - dy * 0.006)); if (downAt) downAt.moved += Math.abs(dx) + Math.abs(dy); }
  else if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch0) view.dist = Math.max(view.min, Math.min(view.max, dist0 * pinch0 / d)); }
});
const up = (e) => {
  ptrs.delete(e.pointerId);
  if (ptrs.size === 0 && downAt && downAt.moved < 10 && performance.now() - downAt.t < 450) tap(e.clientX, e.clientY);
  if (ptrs.size === 0) downAt = null;
};
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', (e) => { ptrs.delete(e.pointerId); downAt = null; });
canvas.addEventListener('wheel', (e) => { e.preventDefault(); view.dist = Math.max(view.min, Math.min(view.max, view.dist * (1 + Math.sign(e.deltaY) * 0.08))); }, { passive: false });

function pick(x, y, scene) {
  ray.setFromCamera(new THREE.Vector2(x / window.innerWidth * 2 - 1, -(y / window.innerHeight) * 2 + 1), cam);
  for (const h of ray.intersectObjects(scene.children, true)) {
    let o = h.object; while (o && !o.userData.oid && !o.userData.ground) o = o.parent;
    if (o) return { oid: o.userData.oid || null, obj: o, point: h.point, ground: !!o.userData.ground };
  }
  return null;
}
function tap(x, y) {
  if (mode === 'city') {
    const h = pick(x, y, cityScene); if (!h) return;
    if (h.oid && h.oid.startsWith('place:')) { const p = W.places.find((q) => q.id === h.oid.slice(6)); walkTo(p.door[0], p.door[1], () => placeSheet(p)); return; }
    if (h.oid === 'npc:grandpa') { const g = npcs.grandpa.position; walkTo(g.x - 0.9, g.z - 0.4, () => { player.g.lookAt(g.x, 0, g.z); talk('grandpa'); }); return; }
    if (h.oid) { highlight(h.obj); objSheet(W.city.find((o) => o.id === h.oid), 'city'); return; }
    closeSheet(); walkTo(h.point.x, h.point.z);
  } else {
    const h = pick(x, y, roomScene); if (!h || !h.oid) return;
    if (mode === 'shift') return shiftTap(h.oid, h.obj);
    if (h.oid.startsWith('npc:')) { const id = h.oid.slice(4); highlight(h.obj); talk(id); return; }
    const o = W.rooms[roomId].objs.find((q) => q.id === h.oid); if (!o) return;
    highlight(h.obj); objSheet(o, roomId); ev(`tap:${roomId}/${o.id}`);
  }
}

/* ---------- làm sáng đồ vật + nhãn chữ ---------- */
let hl = null, label = null;
function highlight(g) {
  if (hl) { hl.scale.setScalar(1); hl.traverse((m) => { if (m.isMesh && m.userData.e0) { m.material.emissive.copy(m.userData.e0); m.material.emissiveIntensity = m.userData.ei; } }); }
  if (label) { label.parent && label.parent.remove(label); label = null; }
  hl = g; if (!g) return;
  g.traverse((m) => { if (m.isMesh && m.material && m.material.emissive) { if (!m.userData.e0) { m.userData.e0 = m.material.emissive.clone(); m.userData.ei = m.material.emissiveIntensity; } m.material.emissive.set('#ffb000'); m.material.emissiveIntensity = 0.35; } });
  const oid = g.userData.oid; const o = findObj(oid); if (!o) return;
  const box = new THREE.Box3().setFromObject(g); const c = box.getCenter(new THREE.Vector3());
  label = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex(512, 170, (x) => { x.fillStyle = '#ffd166'; x.beginPath(); x.roundRect(8, 8, 496, 150, 40); x.fill(); x.fillStyle = '#3d2400'; x.font = `700 100px "Noto Serif TC W","Noto Sans TC",sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(o.hz, 256, 88); }), depthTest: false }));
  const k = mode === 'city' ? 1.4 : 1; label.scale.set(1.3 * k, 0.43 * k, 1); label.position.set(c.x, box.max.y + 0.35 * k, c.z); label.renderOrder = 9; label.raycast = () => {};
  (mode === 'city' ? cityScene : roomScene).add(label);
}
function findObj(oid) {
  if (!oid) return null;
  if (oid.startsWith('npc:')) { const n = W.npcs[oid.slice(4)]; return n ? { hz: n.zh } : null; }
  return W.city.find((o) => o.id === oid) || Object.values(W.rooms).flatMap((r) => r.objs).find((o) => o.id === oid);
}

/* ---------- giao diện ---------- */
function hud() {
  const lv = jobLv();
  const place = mode === 'city' ? '<b>大安區</b> Khu phố' : `<b>${esc(W.rooms[roomId].zh)}</b>${mode === 'shift' ? ' Đang làm ca' : ''}`;
  let h = `<div class="hud"><span class="av" style="background:${esc(S.shirt)}">${esc((S.name || '我').slice(-1))}</span>
    <span class="chip">💰 <b id="money">${S.money.toLocaleString('vi-VN')}</b>元</span>
    <span class="chip">第<b>${S.day}</b>天</span>
    ${S.job ? `<span class="chip">店員 <b>Lv ${lv}</b></span>` : ''}
    <span class="sp"></span><span class="chip" id="clock"></span>
    <button class="chip btn" id="b-py" aria-pressed="${S.py}">拼音</button>
    ${mode === 'city' ? '<a class="chip btn" href="../" title="Về web học">學</a>' : '<button class="chip btn" id="b-out">出去</button>'}</div>
    <div class="place">${place}</div>`;
  const q = quests();
  if (mode !== 'shift' && q) h += `<button class="quest" id="b-q"><small>${q.end ? 'Tự do khám phá' : `Ngày ${S.day} · ${esc(q.vi)}`}</small>${q.end ? esc(W.story.end) : `<span class="cur">${esc(q.cur ? q.cur.vi : 'Xong việc hôm nay!')}</span>`}${qOpen && !q.end ? `<ol>${q.list.map((x) => `<li class="${x.done ? 'done' : ''}">${esc(x.vi)}</li>`).join('')}</ol>` : ''}</button>`;
  return h;
}
let qOpen = false, sheetHTML = '', hintTxt = '', shown = null;
function render() {
  // HUD luôn vẽ lại; bảng dưới chỉ vẽ lại khi nội dung đổi (giữ kết quả đã chọn).
  if (!$('#hw')) { ui.innerHTML = '<div id="hw"></div><div id="sw"></div>'; shown = null; }
  $('#hw').innerHTML = hud();
  $('#b-py').onclick = () => { S.py = !S.py; save(); setPy(); render(); };
  const o = $('#b-out'); if (o) o.onclick = () => (mode === 'shift' ? confirmStop() : leaveRoom());
  const q = $('#b-q'); if (q) q.onclick = () => { qOpen = !qOpen; render(); };
  const body = sheetHTML ? `<div class="sheet" id="sheet">${sheetHTML}</div>` : (hintTxt ? `<div class="hint">${esc(hintTxt)}</div>` : '');
  if (body !== shown) {
    $('#sw').innerHTML = body; shown = body;
    const x = $('#sheet .x'); if (x) x.onclick = closeSheet;
    bindSheet && bindSheet();
  }
  applyTime();
}
let bindSheet = null;
function sheet(html, bind) { sheetHTML = html + '<button class="x" aria-label="Đóng">×</button>'; bindSheet = bind; shown = null; render(); }
function closeSheet() { sheetHTML = ''; bindSheet = null; highlight(null); render(); }
function toast(html) { const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = html; ui.appendChild(t); setTimeout(() => t.remove(), 2500); }
const whoLbl = (w) => `${esc(w)} · ${esc(W.who[w] || '')}`;
function linesHTML(o, ctx) {
  const me = ctx === 'shift' ? '店員' : (ctx === 'store' || ctx === 'rest' ? '客人' : '我');
  return o.lines.map((l) => `<div class="ln"><div class="t"><div class="who ${l.who === me || l.who === '我' ? 'me' : ''}">${whoLbl(l.who)}${l.who === me && me !== '我' ? ' (vai của bạn)' : ''}</div>
    <div class="zh">${esc(l.zh)}</div><div class="py">${esc(l.py)}</div><div class="vi">${esc(l.vi)}</div></div>${sayBtn(l.zh)}</div>`).join('');
}
function objSheet(o, ctx) {
  if (!o) return;
  S.seen[o.id] = (S.seen[o.id] || 0) + 1; save();
  speak(o.hz);
  const sleep = o.id === 'chuang';
  sheet(`<div class="row"><div style="flex:1"><div class="hz">${esc(o.hz)}${o.lv ? `<span class="lv">Cấp ${o.lv}</span>` : ''}</div><div class="py">${esc(o.py)}</div><div class="vi">${esc(o.vi)}</div></div>${sayBtn(o.hz)}</div>
    ${linesHTML(o, ctx)}${sleep ? '<div class="acts"><button class="b pri" id="b-sleep">睡覺 · Đi ngủ</button></div>' : ''}`, () => { const b = $('#b-sleep'); if (b) b.onclick = goSleep; });
}
function placeSheet(p) {
  const acts = [];
  if (p.lock) { ev('tap:mrt'); }
  if (p.room) acts.push(`<button class="b pri" id="b-in">進去 · Vào trong</button>`);
  if (p.id === 'store' && S.job) acts.push(`<button class="b gold" id="b-shift">上班 · Làm ca 店員</button>`);
  sheet(`<div class="row"><div style="flex:1"><div class="hz">${esc(p.zh)}</div><div class="py">${esc(p.py)}</div><div class="vi">${esc(p.vi)}</div></div>${sayBtn(p.zh)}</div>
    ${p.lock ? `<div class="ln"><div class="t"><div class="who">${whoLbl(p.lockLine.who)}</div><div class="zh">${esc(p.lockLine.zh)}</div><div class="py">${esc(p.lockLine.py)}</div><div class="vi">${esc(p.lockLine.vi)}</div></div>${sayBtn(p.lockLine.zh)}</div><p class="note">🔒 Mở khi bạn đạt cấp B1 ở bản sau.</p>` : ''}
    ${p.id === 'park' ? '<p class="note">Chạm vào ghế, đài phun nước, cây hay 阿伯 để học chữ và trò chuyện.</p>' : ''}
    ${acts.length ? `<div class="acts">${acts.join('')}</div>` : ''}`, () => {
    const i = $('#b-in'); if (i) i.onclick = () => enterRoom(p.room);
    const s = $('#b-shift'); if (s) s.onclick = () => { enterRoom('store'); shiftMenu(); };
  });
  speak(p.zh);
}

/* ---------- vào / ra các nơi ---------- */
let cityView = null;
function enterRoom(id) {
  cityView = { ...view }; roomId = id; mode = 'room'; highlight(null);
  roomScene = new THREE.Scene(); roomScene.background = C('#2a2f3d');
  roomScene.add(new THREE.HemisphereLight('#ffffff', '#806a50', 1.25));
  const d = new THREE.DirectionalLight('#fff6e6', 1.6); d.position.set(4, 8, 6); d.castShadow = true; d.shadow.mapSize.set(1024, 1024); Object.assign(d.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7 }); roomScene.add(d);
  const pl = new THREE.PointLight('#fff1d0', 8, 12, 1.5); pl.position.set(0, 3, 1); roomScene.add(pl);
  room = buildRoom(roomScene, id);
  const win = room.getObjectByProperty('userData', undefined); void win;
  const nid = W.rooms[id].npc, n = W.npcs[nid];
  npcs[nid] = person(roomScene, { shirt: n.shirt, hair: nid === 'roomie' ? '#5a3825' : '#1d1d1d', oid: 'npc:' + nid, apron: nid === 'boss' ? '#3a6f9e' : null });
  const sp = room.userData.spots.npc; npcs[nid].position.set(sp[0], 0, sp[1]); npcs[nid].rotation.y = 0.3;
  const c = room.userData.cam; view.target.set(...c.target); view.dist = c.dist; view.az = c.az; view.pol = c.pol; view.min = 5; view.max = 14; view.azMin = -0.2; view.azMax = 1.2;
  cam.position.set(c.target[0] + 20, 20, c.target[2] + 20);
  sheetHTML = ''; hintTxt = 'Chạm đồ vật hoặc người để học chữ · kéo để xoay';
  ev('enter:' + id); render();
  if (id === 'apt' && S.day === 1 && !doneEv('talk:roomie')) setTimeout(() => talk('roomie'), 600);
}
function leaveRoom() {
  const p = W.places.find((q) => q.room === roomId);
  mode = 'city'; roomScene = null; room = null; highlight(null);
  Object.assign(view, cityView || {}, { min: 7, max: 32, azMin: -Infinity, azMax: Infinity });
  if (p) { player.g.position.set(p.door[0], 0, p.door[1]); player.path = []; }
  sheetHTML = ''; hintTxt = ''; render();
}

/* ---------- hội thoại ---------- */
function talk(id) {
  const n = W.npcs[id]; let t = 0, ok = 0;
  const step = () => {
    const tu = n.turns[t], opts = shuffle(tu.opts); let done = false;
    speak(tu.npc.zh);
    sheet(`<div class="prog">${esc(n.zh)} · ${esc(n.vi)} · ${t + 1}/${n.turns.length}</div>
      <div class="bub" style="margin-top:6px"><div class="t"><div class="zh">${esc(tu.npc.zh)}</div><div class="py">${esc(tu.npc.py)}</div><details><summary class="note">Nghĩa</summary><div class="vi">${esc(tu.npc.vi)}</div></details></div>${sayBtn(tu.npc.zh)}</div>
      <div class="note" style="margin-top:8px">Bạn trả lời:</div>
      <div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="zh">${esc(o.zh)}</span><span class="py">${esc(o.py)}</span></button>`).join('')}</div><div id="out"></div>`, () => {
      ui.querySelectorAll('.opt').forEach((b) => b.onclick = () => {
        if (done) return; done = true;
        const o = opts[+b.dataset.i], good = opts.find((x) => x.ok);
        b.classList.add(o.ok ? 'ok' : 'bad'); if (!o.ok) ui.querySelector(`.opt[data-i="${opts.indexOf(good)}"]`).classList.add('ok'); else ok++;
        speak(good.zh);
        $('#out').innerHTML = `<div class="why"><b>${o.ok ? 'Hay lắm!' : 'Chưa hợp.'}</b> ${esc(o.why)}${o.ok ? '' : `<br>Nên nói: <span class="zh">${esc(good.zh)}</span> · ${esc(good.vi)}`}</div>
          <div class="acts"><button class="b pri" id="b-next">${t + 1 < n.turns.length ? 'Tiếp' : 'Xong'}</button></div>`;
        $('#b-next').onclick = () => { t++; if (t < n.turns.length) step(); else end(); };
        $('#b-next').scrollIntoView({ block: 'nearest' });
      });
    });
  };
  const end = () => {
    const firstJob = id === 'boss' && !S.job;
    if (id === 'boss') S.job = true;
    save(); ev('talk:' + id);
    sheet(`<div class="hz">${ok === n.turns.length ? '好棒！' : '不錯！'}</div><p>Bạn trả lời hợp ${ok}/${n.turns.length} câu với ${esc(n.zh)}.</p>
      ${firstJob ? '<p><b>Bạn được nhận làm 店員!</b> Chạm 上班 ở cửa hàng để bắt đầu ca làm.</p>' : ''}
      <div class="acts"><button class="b" id="b-again">Nói lại</button>${id === 'boss' ? '<button class="b gold" id="b-shift">上班 · Làm ca</button>' : ''}<button class="b pri" id="b-ok">Xong</button></div>`, () => {
      $('#b-again').onclick = () => talk(id); $('#b-ok').onclick = closeSheet;
      const s = $('#b-shift'); if (s) s.onclick = shiftMenu;
    });
  };
  step();
}

/* ---------- mạch truyện ---------- */
const dayData = () => W.story.days.find((d) => d.day === S.day);
const doneEv = (e) => !!S.done[S.day + ':' + e];
function quests() {
  const d = dayData(); if (!d) return { end: true };
  const list = d.quests.map((q) => ({ ...q, done: doneEv(q.ev) }));
  return { vi: d.vi, list, cur: list.find((x) => !x.done) };
}
function ev(e) {
  const d = dayData(); if (!d) return;
  for (const q of d.quests) {
    const match = q.ev === e || (q.ev === 'shift:any' && e.startsWith('shift:'));
    if (match && !doneEv(q.ev) && q.ev !== 'sleep') { S.done[S.day + ':' + q.ev] = 1; save(); toast(`✓ Xong việc<br>${esc(q.vi)}`); render(); }
  }
}
function goSleep() {
  const d = dayData();
  if (d && d.quests.some((q) => q.ev !== 'sleep' && !doneEv(q.ev))) { toast('Còn việc hôm nay chưa làm.<br>Xem góc phải phía trên.'); return; }
  if (d) S.done[S.day + ':sleep'] = 1;
  S.day++; save(); closeSheet();
  const nd = dayData();
  toast(`<b>第${S.day}天</b><br>${nd ? esc(nd.vi) : 'Một ngày mới ở Đài Bắc'}`);
}

/* ---------- ca làm 店員 ---------- */
const SH = () => W.shift;
const jobLv = () => SH().levels.filter((l) => S.exp >= l.exp).map((l) => l.lv).pop() || 1;
function shiftMenu() {
  if (roomId !== 'store') enterRoom('store');
  const top = jobLv(), nx = SH().levels.find((l) => l.exp > S.exp);
  sheet(`<div class="hz">上班</div><div class="vi">Làm ca 店員 ở cửa hàng tiện lợi. Kinh nghiệm: <b>${S.exp}</b>${nx ? ` · cấp ${nx.lv} mở ở ${nx.exp}` : ''}</div>
    <div class="opts">${SH().levels.map((l) => `<button class="opt" data-lv="${l.lv}" ${l.lv > top ? 'disabled style="opacity:.45"' : ''}><b>Cấp ${l.lv}</b> · ${l.n} khách · lương tới ${l.pay}元<br><span class="note">${esc(l.vi)}${l.lv > top ? ' · 🔒' : ''}${S.best[l.lv] ? ` · tốt nhất ${S.best[l.lv]}%` : ''}</span></button>`).join('')}</div>
    <p class="note">Khách nói tiếng Trung, bạn chọn câu đúng hoặc chạm đúng món trong cửa hàng. Món làm sai sẽ vào Ôn tập.</p>`, () => {
    ui.querySelectorAll('.opt[data-lv]').forEach((b) => b.onclick = () => { if (!b.disabled) startShift(+b.dataset.lv); });
  });
}
let SHF = null;
function startShift(lv) {
  const L = SH().levels.find((l) => l.lv === lv);
  const pool = SH().orders.filter((o) => o.lv <= lv && o.lv >= Math.max(1, lv - 1));
  const orders = []; let bag = shuffle(pool); while (orders.length < L.n) { if (!bag.length) bag = shuffle(pool); orders.push(bag.pop()); }
  SHF = { lv, L, orders, n: 0, ok: 0, total: 0, steps: [], cust: null, missed: [] };
  mode = 'shift'; highlight(null); hintTxt = '';
  const sp = room.userData.spots, boss = npcs.boss; boss.position.set(sp.npcAside[0], 0, sp.npcAside[1]); boss.rotation.y = -0.8;
  if (!SHF.me) { SHF.me = person(roomScene, { shirt: S.shirt, apron: '#3a6f9e' }); SHF.me.traverse((o) => { o.raycast = () => {}; }); }
  SHF.me.position.set(sp.clerk[0], 0, sp.clerk[1]); SHF.me.rotation.y = 0;
  nextCustomer();
}
function moveAnim(g, to, sec, then) {
  const from = g.position.clone(), T = new THREE.Vector3(to[0], 0, to[1]); let t = 0;
  g.rotation.y = Math.atan2(T.x - from.x, T.z - from.z);
  anims.push((dt) => { t += dt / sec; g.position.lerpVectors(from, T, Math.min(1, t)); walkPose(g, clockT, t < 1); if (t >= 1) { then && then(); return true; } return false; });
}
function nextCustomer() {
  const F = SHF; if (F.n >= F.orders.length) return endShift();
  const o = F.orders[F.n], lv = F.lv, sp = room.userData.spots;
  const steps = [{ k: 'greet' }, { k: 'order', o }];
  if (o.heat && lv >= 2) steps.push({ k: 'heat' }, { k: 'tapHeat' });
  steps.push({ k: 'price', o });
  if (lv >= 2) steps.push({ k: 'bag' });
  if (lv >= 3) steps.push({ k: 'change', o }, { k: 'receipt' });
  if (lv >= 2) steps.push({ k: 'bye' });
  F.steps = steps; F.si = 0;
  F.cust = person(roomScene, { shirt: pickOne(['#e76f51', '#2a9d8f', '#e9c46a', '#8e5ea2', '#f4a261', '#264653']), hair: pickOne(['#111', '#3b2a1a', '#6b4226', '#999']) });
  F.cust.traverse((x) => { x.raycast = () => {}; });
  F.cust.position.set(sp.door[0], 0, sp.door[1]);
  sheet(`<div class="prog">Khách ${F.n + 1}/${F.orders.length}</div><p>🔔 Có khách vào…</p>`);
  moveAnim(F.cust, sp.cust, 1.3, () => { F.cust.rotation.y = Math.PI; runStep(); });
}
function scoreStep(ok, word) { const F = SHF; F.total++; if (ok) F.ok++; else if (word) { F.missed.push(word); miss({ k: 'v', hz: word.hz, py: word.py, vi: word.vi, issue: 'Làm ca 店員' }); } }
const WORDS = { heat: { hz: '加熱', py: 'jiārè', vi: 'hâm nóng' }, bag: { hz: '袋子', py: 'dàizi', vi: 'túi' }, receipt: { hz: '發票', py: 'fāpiào', vi: 'hóa đơn' }, greet: { hz: '歡迎光臨', py: 'huānyíng guānglín', vi: 'xin chào quý khách' }, bye: { hz: '謝謝光臨', py: 'xièxie guānglín', vi: 'cảm ơn quý khách' } };
function custSays(zh, py, vi) { speak(zh); return `<div class="bub"><div class="t"><div class="who">客人 · Khách</div><div class="zh">${esc(zh)}</div><div class="py">${esc(py)}</div><details><summary class="note">Nghĩa</summary><div class="vi">${esc(vi)}</div></details></div>${sayBtn(zh)}</div>`; }
function choose(head, opts, onPick) {
  // opts: [{zh?, t?, py?, ok, vi?}] → một lần chọn
  let done = false;
  sheet(`${head}<div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}"${TEST && o.ok ? ' data-ok' : ''}><span class="zh">${esc(o.zh || o.t)}</span>${o.py ? `<span class="py">${esc(o.py)}</span>` : ''}</button>`).join('')}</div><div id="out"></div>`, () => {
    ui.querySelectorAll('.opt').forEach((b) => b.onclick = () => {
      if (done) return; done = true;
      const o = opts[+b.dataset.i], good = opts.find((x) => x.ok);
      b.classList.add(o.ok ? 'ok' : 'bad'); if (!o.ok) ui.querySelector(`.opt[data-i="${opts.indexOf(good)}"]`).classList.add('ok');
      speak(good.zh || good.t);
      $('#out').innerHTML = `<div class="why">${o.ok ? '✓ Đúng rồi!' : `Chưa đúng. Đúng là: <span class="zh">${esc(good.zh || good.t)}</span>${good.vi ? ' · ' + esc(good.vi) : ''}`}</div><div class="acts"><button class="b pri" id="b-next">Tiếp</button></div>`;
      let went = false;
      $('#b-next').onclick = () => { if (went) return; went = true; SHF.si++; runStep(); };
      onPick(o.ok);
    });
  });
}
const marked = (arr) => shuffle(arr.map((x, i) => ({ ...x, ok: i === 0 })));
function runStep() {
  const F = SHF, st = F.steps[F.si], sp = room.userData.spots;
  const head = `<div class="prog">Khách ${F.n + 1}/${F.orders.length} · Đúng ${F.ok}/${F.total}</div>`;
  if (!st) { sheet(`${head}<p>👋 Khách ra về…</p>`); moveAnim(F.cust, sp.door, 1.1, () => { roomScene.remove(F.cust); }); F.n++; setTimeout(nextCustomer, 700); return; }
  if (st.k === 'greet') return choose(`${head}<p>Khách vừa bước vào. Bạn chào thế nào?</p>`, marked(SH().greet), (ok) => scoreStep(ok, WORDS.greet));
  if (st.k === 'bye') return choose(`${head}<p>Khách cầm đồ ra về. Bạn nói gì?</p>`, marked(SH().bye), (ok) => scoreStep(ok, WORDS.bye));
  if (st.k === 'heat') return choose(`${head}<p>Khách mua cơm hộp. Bạn hỏi gì?</p>`, marked(SH().heat), (ok) => scoreStep(ok, WORDS.heat));
  if (st.k === 'receipt') return choose(`${head}<p>Hỏi khách về hóa đơn:</p>`, marked(SH().receipt), (ok) => scoreStep(ok, WORDS.receipt));
  if (st.k === 'order' || st.k === 'tapHeat') {
    const o = st.k === 'order' ? st.o : { tap: 'weibolu', zh: '要，麻煩你。', py: 'Yào, máfan nǐ.', vi: 'Có, phiền anh/chị.' };
    st.want = o.tap; st.err = 0;
    sheet(`${head}${custSays(o.zh, o.py, o.vi)}<p class="note" style="margin-top:8px">👉 ${st.k === 'order' ? 'Chạm vào món khách cần trong cửa hàng.' : 'Chạm vào máy để hâm nóng cơm.'}</p><div id="out"></div>`);
    return;
  }
  if (st.k === 'price') {
    const total = st.o.price; F.total$ = total;
    return choose(`${head}<p>Máy tính tiền hiện <b>${total}元</b>. Đọc giá cho khách:</p>`, numOpts(total, '一共', '元'), (ok) => scoreStep(ok));
  }
  if (st.k === 'bag') {
    let done = false;
    return choose(`${head}<p>Hỏi khách có lấy túi không:</p>`, marked(SH().bag), (ok) => {
      scoreStep(ok, WORDS.bag);
      $('#b-next').onclick = () => {
        if (done) return; done = true;
        const a = pickOne(SH().bagAns);
        choose(`${head}${custSays(a.a.zh, a.a.py, a.a.vi)}<p class="note" style="margin-top:8px">Bạn làm gì?</p>`, shuffle([{ t: 'Bỏ đồ vào túi cho khách', ok: a.bag }, { t: 'Không đưa túi', ok: !a.bag }]), (ok2) => scoreStep(ok2));
      };
    });
  }
  if (st.k === 'change') {
    const tot = st.o.price, pay = tot < 100 ? 100 : tot < 500 ? 500 : 1000, c = pay - tot;
    return choose(`${head}${custSays(`我給你${zhNum(pay)}元。`, '', `Tôi đưa anh/chị ${pay} đồng.`)}<p class="note" style="margin-top:8px">Tổng ${tot}元. Thối lại bao nhiêu?</p>`, numOpts(c, '找您', '元'), (ok) => scoreStep(ok));
  }
}
function shiftTap(oid, obj) {
  const F = SHF, st = F && F.steps[F.si]; if (!st || !st.want) return;
  if (oid === st.want) {
    highlight(obj); scoreStep(st.err === 0); const o = findObj(oid);
    $('#out').innerHTML = `<div class="why">✓ <span class="zh">${esc(o.hz)}</span> ${esc(o.py)} · ${esc(o.vi)}</div>`;
    speak(o.hz); st.want = null;
    setTimeout(() => { highlight(null); F.si++; runStep(); }, 1100);
  } else {
    const o = findObj(oid); st.err++;
    if (st.err === 1) { const w = findObj(st.want); F.missed.push(w); miss({ k: 'v', hz: w.hz, py: w.py, vi: w.vi, issue: 'Làm ca 店員: chạm nhầm ' + (o ? o.hz : '') }); }
    if (o) $('#out').innerHTML = `<div class="why">Đó là <span class="zh">${esc(o.hz)}</span> (${esc(o.vi)}). Thử lại!</div>`;
    obj.position.x += 0.04; setTimeout(() => { obj.position.x -= 0.04; }, 120);
    if (st.err >= 3) { const g = room.children.find((c) => c.userData.oid === st.want); if (g) highlight(g); }
  }
}
function endShift() {
  const F = SHF, acc = F.total ? F.ok / F.total : 0, pay = Math.round(F.L.pay * (0.5 + 0.5 * acc)), gain = 10 + F.ok * 2;
  const lv0 = jobLv(); S.money += pay; S.exp += gain; S.shifts++; S.best[F.lv] = Math.max(S.best[F.lv] || 0, Math.round(acc * 100)); save();
  ev('shift:' + F.lv);
  const up = jobLv() > lv0;
  const missed = [...new Map(F.missed.filter(Boolean).map((w) => [w.hz, w])).values()];
  sheet(`<div class="hz">${acc >= 0.9 ? '辛苦了，做得很好！' : '辛苦了！'}</div><p class="py">Xīnkǔ le! — Vất vả rồi!</p>
    <p>Đúng <b>${F.ok}/${F.total}</b> bước · Lương <b>+${pay}元</b> · Kinh nghiệm <b>+${gain}</b>${up ? `<br>🎉 Lên <b>店員 cấp ${jobLv()}</b>!` : ''}</p>
    ${missed.length ? `<div class="note">Từ cần ôn (đã gửi sang Ôn tập):</div>${missed.map((w) => `<div class="ln"><div class="t"><span class="zh" style="font-size:18px">${esc(w.hz)}</span> <span class="py">${esc(w.py)}</span> · <span class="vi">${esc(w.vi)}</span></div>${sayBtn(w.hz)}</div>`).join('')}` : '<p class="note">Không sai bước nào!</p>'}
    <div class="acts"><button class="b" id="b-again">Làm ca nữa</button><button class="b pri" id="b-ok">Xong</button></div>`, () => {
    $('#b-again').onclick = () => { finishShift(); shiftMenu(); };
    $('#b-ok').onclick = () => { finishShift(); closeSheet(); };
  });
  toast(`<b>+${pay}元</b>`);
}
function finishShift() {
  if (SHF && SHF.me) roomScene.remove(SHF.me);
  if (SHF && SHF.cust) roomScene.remove(SHF.cust);
  const sp = room.userData.spots; npcs.boss.position.set(sp.npc[0], 0, sp.npc[1]); npcs.boss.rotation.y = 0.3;
  SHF = null; mode = 'room'; anims = []; render();
}
function confirmStop() {
  sheet(`<p>Dừng ca làm? Ca này sẽ không được tính lương.</p><div class="acts"><button class="b" id="b-no">Làm tiếp</button><button class="b pri" id="b-yes">Dừng</button></div>`, () => {
    $('#b-yes').onclick = () => { finishShift(); leaveRoom(); };
    $('#b-no').onclick = () => runStep();
  });
}

/* ---------- màn đầu ---------- */
const NAMES = [['阮小安', 'Ruǎn Xiǎo\'ān'], ['陳美玲', 'Chén Měilíng'], ['黎文強', 'Lí Wénqiáng'], ['范明心', 'Fàn Míngxīn']];
const SHIRTS = ['#3a86ff', '#e63946', '#2a9d8f', '#f4a261', '#8e5ea2'];
function intro() {
  let nm = NAMES[0][0], sh = S.shirt;
  const draw = () => {
    ui.innerHTML = `<div class="intro"><div class="card">
      <h1>景<small>Một ngày ở Đài Bắc</small></h1>
      ${W.story.intro.map((p) => `<p>${esc(p)}</p>`).join('')}
      <div class="lbl">Tên tiếng Trung của bạn</div>
      <div class="picks">${NAMES.map(([z, p]) => `<button class="pick ${z === nm ? 'on' : ''}" data-n="${z}"><span class="zh">${z}</span><br><span class="note">${p}</span></button>`).join('')}</div>
      <div class="lbl">Màu áo</div>
      <div class="picks">${SHIRTS.map((c) => `<button class="sw ${c === sh ? 'on' : ''}" data-c="${c}" style="background:${c}" aria-label="Màu áo"></button>`).join('')}</div>
      <p class="note">Chạm mặt đất để đi · chạm nhà để vào · kéo để xoay · chụm hai ngón để phóng to. Ngày đêm theo giờ trên máy.</p>
      <div class="acts"><button class="b pri" id="b-go">開始 · Bắt đầu</button></div></div></div>`;
    ui.querySelectorAll('[data-n]').forEach((b) => b.onclick = () => { nm = b.dataset.n; draw(); });
    ui.querySelectorAll('[data-c]').forEach((b) => b.onclick = () => { sh = b.dataset.c; draw(); });
    $('#b-go').onclick = () => {
      S.name = nm; S.shirt = sh; save();
      player.g.traverse((o) => { if (o.isMesh && o.material.color && o.material.color.getHexString() === new THREE.Color(SHIRTS[0]).getHexString()) o.material.color.set(sh); });
      speak('我叫' + nm + '。');
      render(); toast(`<b>第1天</b><br>${esc(dayData().vi)}`);
    };
  };
  draw();
}

/* ---------- khởi động ---------- */
async function boot() {
  resize(); setPy();
  W = await fetch('data/world.json', { cache: 'no-cache' }).then((r) => r.json());
  makeCity(); applyTime(); placeCam(1);
  requestAnimationFrame(tick);
  if (!S.name) intro(); else render();
  if (QS.get('vao')) enterRoom(QS.get('vao'));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) applyTime(); });
}
boot().catch((e) => { ui.innerHTML = `<div class="intro"><div class="card"><p><b>Không tải được trò chơi.</b></p><p class="note">${esc(e.message)}</p><p class="note">Máy cần hỗ trợ WebGL. Thử tải lại trang.</p></div></div>`; console.error(e); });
if (QS.has('thu')) window.CANH = { shiftTap, S, talk, enterRoom, leaveRoom, shiftMenu, startShift, placeSheet, objSheet, goSleep, ev, tap, findObj, view, placeCam, get W() { return W; }, get SHF() { return SHF; }, get room() { return room; }, cam, R };
