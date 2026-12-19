/* 景 · hình 3D tự dựng từ khối đơn giản (hộp, trụ, cầu) cho thành phố và bên trong các nơi.
   Mỗi đồ vật chạm được là một THREE.Group có userData.oid = id trong data/world.json.
   Không dùng hình, mô hình hay thương hiệu có thật. */
import * as THREE from './vendor/three.module.min.js';

const mats = new Map();
// vật liệu riêng cho từng khối để có thể làm sáng đúng đồ vật được chạm
export const M = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.8 }, o));
export const shared = (c, o = {}) => { const k = c + JSON.stringify(o); if (!mats.has(k)) mats.set(k, M(c, o)); return mats.get(k); };

export function bx(g, w, h, d, c, x, y, z, o) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof c === 'string' ? M(c, o) : c);
  m.position.set(x, y + h / 2, z); m.castShadow = m.receiveShadow = true; g.add(m); return m;
}
export function cy(g, rt, rb, h, c, x, y, z, o, seg = 18) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), typeof c === 'string' ? M(c, o) : c);
  m.position.set(x, y + h / 2, z); m.castShadow = m.receiveShadow = true; g.add(m); return m;
}
export function sp(g, r, c, x, y, z, o) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), typeof c === 'string' ? M(c, o) : c);
  m.position.set(x, y, z); m.castShadow = true; g.add(m); return m;
}
export function grp(parent, oid, x = 0, y = 0, z = 0, ry = 0) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry;
  if (oid) g.userData.oid = oid;
  parent.add(g); return g;
}
export function tex(w, h, draw) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  draw(cv.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
const ZH = '"Noto Serif TC W", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
// biển hiệu chữ Hán (mặt phẳng), sáng lên vào ban đêm
export function sign(g, text, w, h, bg, fg, x, y, z, ry = 0) {
  const W = 512, H = Math.round(512 * h / w);
  const t = tex(W, H, (c) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.fillStyle = fg;
    let s = Math.min(H * 0.72, (W * 0.86) / Math.max(1, text.length));
    c.font = `700 ${s}px ${ZH}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, W / 2, H / 2 + s * 0.04);
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: '#000000', roughness: 0.5 }));
  m.position.set(x, y, z); m.rotation.y = ry; m.userData.glow = 1; g.add(m); return m;
}

/* ---------- người ---------- */
export function person(parent, { shirt = '#3a86ff', hair = '#2b1d14', skin = '#f1c9a5', pants = '#2d3142', oid = null, apron = null } = {}) {
  const g = grp(parent, oid);
  const legL = bx(g, 0.16, 0.42, 0.18, pants, -0.1, 0, 0), legR = bx(g, 0.16, 0.42, 0.18, pants, 0.1, 0, 0);
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.34, 6, 14), M(shirt)); body.position.y = 0.7; body.castShadow = true; g.add(body);
  if (apron) { const a = bx(g, 0.36, 0.46, 0.04, apron, 0, 0.42, 0.2); a.castShadow = false; }
  const head = sp(g, 0.2, skin, 0, 1.16, 0);
  const hr = new THREE.Mesh(new THREE.SphereGeometry(0.212, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), M(hair)); hr.position.set(0, 1.18, -0.01); g.add(hr);
  sp(g, 0.025, '#222', -0.07, 1.18, 0.185); sp(g, 0.025, '#222', 0.07, 1.18, 0.185);
  const armL = bx(g, 0.1, 0.42, 0.12, shirt, -0.3, 0.48, 0), armR = bx(g, 0.1, 0.42, 0.12, shirt, 0.3, 0.48, 0);
  g.userData.parts = { legL, legR, armL, armR, head };
  return g;
}
// bước chân khi đi
export function walkPose(p, t, moving) {
  const P = p.userData.parts; if (!P) return;
  const a = moving ? Math.sin(t * 10) * 0.5 : 0;
  P.legL.rotation.x = a; P.legR.rotation.x = -a; P.armL.rotation.x = -a * 0.8; P.armR.rotation.x = a * 0.8;
}

/* ---------- cây, đèn, xe ---------- */
export function tree(parent, x, z, s = 1, oid = 'shu') {
  const g = grp(parent, oid, x, 0, z);
  cy(g, 0.08 * s, 0.11 * s, 0.9 * s, '#7a4e2d', 0, 0, 0);
  const f = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62 * s, 1), M('#3f9b52', { flatShading: true })); f.position.y = 1.25 * s; f.castShadow = true; g.add(f);
  const f2 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.38 * s, 1), M('#5cbf6a', { flatShading: true })); f2.position.set(0.25 * s, 1.55 * s, 0.1 * s); f2.castShadow = true; g.add(f2);
  return g;
}
export function lamp(parent, x, z, lamps) {
  const g = grp(parent, 'ludeng', x, 0, z);
  cy(g, 0.04, 0.06, 2.4, '#3d4451', 0, 0, 0);
  bx(g, 0.5, 0.05, 0.08, '#3d4451', 0.22, 2.35, 0);
  const bulb = sp(g, 0.1, '#fff3c4', 0.42, 2.3, 0, { emissive: '#000000' }); bulb.userData.bulb = 1;
  lamps.push(bulb); return g;
}
export function scooter(parent, x, z, c, ry = 0) {
  const g = grp(parent, 'jiche', x, 0, z, ry);
  const wm = shared('#222');
  [[-0.32], [0.32]].forEach(([dx]) => { const w = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.05, 8, 16), wm); w.position.set(dx, 0.15, 0); g.add(w); });
  bx(g, 0.7, 0.12, 0.22, c, 0, 0.2, 0); bx(g, 0.34, 0.18, 0.24, '#2b2b2b', -0.08, 0.32, 0);
  bx(g, 0.08, 0.5, 0.08, c, 0.3, 0.25, 0); bx(g, 0.06, 0.04, 0.4, '#333', 0.3, 0.75, 0);
  return g;
}
export function bike(parent, x, z, c, ry = 0) {
  const g = grp(parent, 'jiaotache', x, 0, z, ry);
  const wm = shared('#222');
  [-0.3, 0.3].forEach((dx) => { const w = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.025, 6, 20), wm); w.position.set(dx, 0.24, 0); g.add(w); });
  const f = bx(g, 0.62, 0.04, 0.04, c, 0, 0.36, 0); f.rotation.z = 0.1;
  bx(g, 0.04, 0.3, 0.04, c, -0.1, 0.3, 0); bx(g, 0.16, 0.04, 0.1, '#222', -0.1, 0.6, 0);
  bx(g, 0.04, 0.34, 0.04, c, 0.28, 0.3, 0); bx(g, 0.04, 0.04, 0.36, '#333', 0.28, 0.64, 0);
  return g;
}

/* ---------- thành phố ---------- */
export function buildCity(scene, W, opts) {
  const city = new THREE.Group(); scene.add(city);
  const lamps = [], glows = [], windows = [], obstacles = [];
  const plane = (x0, z0, x1, z1, c, y = 0) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), shared(c));
    m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); m.receiveShadow = true; city.add(m); m.userData.ground = 1; return m;
  };
  plane(-40, -40, 50, 50, '#8fc67c', -0.02);
  plane(-40, 4.6, 50, 7.4, '#cfc8bb', 0); plane(4.6, -40, 7.4, 50, '#cfc8bb', 0.001);
  plane(-40, 5, 50, 7, '#4b5563', 0.01); plane(5, -40, 7, 50, '#4b5563', 0.011);
  for (let k = -40; k < 50; k++) { if (k > 4 && k < 8) continue; plane(k, 5.95, k + 0.5, 6.05, '#f2c94c', 0.02); plane(5.95, k, 6.05, k + 0.5, '#f2c94c', 0.02); }
  plane(-40, -40, 4.6, 4.6, '#e4ddd0', 0.005); plane(7.4, -40, 50, 4.6, '#e4ddd0', 0.005); plane(-40, 7.4, 4.6, 50, '#e4ddd0', 0.005);
  plane(7.4, 7.4, 50, 50, '#e4ddd0', 0.005); plane(7.7, 9.6, 14.5, 14.5, '#9fd48b', 0.008);
  // vạch qua đường (chạm được)
  const zb = grp(city, 'banmaxian');
  const zm = shared('#f8f8f8');
  for (let k = 0; k < 6; k++) {
    for (const [x0, z0, x1, z1] of [[3.4, 5.15 + k * 0.32, 4.5, 5.3 + k * 0.32], [5.15 + k * 0.32, 3.4, 5.3 + k * 0.32, 4.5], [7.5, 5.15 + k * 0.32, 8.6, 5.3 + k * 0.32], [5.15 + k * 0.32, 7.5, 5.3 + k * 0.32, 8.6]]) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), zm); m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, 0.03, (z0 + z1) / 2); zb.add(m);
    }
  }
  const P = Object.fromEntries(W.places.map((p) => [p.id, p]));
  // 便利商店
  { const g = grp(city, 'place:store');
    bx(g, 3.6, 3, 3.6, '#f5efe2', 2.2, 0, 2.2); bx(g, 3.7, 0.45, 3.7, '#3a6f9e', 2.2, 2.1, 2.2);
    const gl = bx(g, 2.8, 1.5, 0.04, M('#a8d8f0', { roughness: 0.1, metalness: 0.3, emissive: '#000' }), 2.2, 0.2, 4.01); windows.push(gl);
    glows.push(sign(g, '便利商店', 3.3, 0.42, '#3a6f9e', '#ffffff', 2.2, 2.33, 4.07));
    bx(g, 0.9, 0.6, 0.05, '#fff8d6', 0.9, 1.0, 4.04); // tờ tuyển người
    sign(g, '徵人', 0.8, 0.3, '#fff8d6', '#c0392b', 0.9, 1.45, 4.07);
    obstacles.push([0.3, 0.3, 4.1, 4.1]); }
  // 餐廳
  { const g = grp(city, 'place:rest');
    bx(g, 3.6, 2.6, 3.4, '#d1553f', 9.8, 0, 2.3); bx(g, 3.8, 0.25, 3.6, '#8c3b2b', 9.8, 2.6, 2.3);
    const gl = bx(g, 2.2, 1.3, 0.04, M('#ffe8b0', { emissive: '#000' }), 9.7, 0.2, 4.01); windows.push(gl);
    glows.push(sign(g, '餐廳', 2.2, 0.6, '#8c3b2b', '#ffe9a8', 9.8, 2.0, 4.07));
    for (const lx of [8.3, 11.3]) { const l = sp(g, 0.22, '#e63946', lx, 1.9, 4.15, { emissive: '#000' }); l.scale.y = 1.3; l.userData.bulb = 2; lamps.push(l); }
    obstacles.push([7.9, 0.5, 11.7, 4.1]); }
  // 公寓
  { const g = grp(city, 'place:apt');
    const wt = tex(256, 512, (c) => { c.fillStyle = '#c7d1de'; c.fillRect(0, 0, 256, 512); c.fillStyle = '#5b7a99'; for (let r = 0; r < 6; r++) for (let k = 0; k < 3; k++) c.fillRect(24 + k * 80, 30 + r * 80, 50, 46); });
    const we = tex(256, 512, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, 256, 512); for (let r = 0; r < 6; r++) for (let k = 0; k < 3; k++) { c.fillStyle = (r * 3 + k) % 4 === 1 ? '#000' : '#ffd88a'; c.fillRect(24 + k * 80, 30 + r * 80, 50, 46); } });
    const wm = new THREE.MeshStandardMaterial({ map: wt, emissiveMap: we, emissive: '#000', roughness: 0.8 }); windows.push({ material: wm });
    const m = new THREE.Mesh(new THREE.BoxGeometry(3.6, 5.6, 3.6), [wm, wm, M('#9aa7b8'), M('#9aa7b8'), wm, wm]);
    m.position.set(2.2, 2.8, 9.8); m.castShadow = m.receiveShadow = true; g.add(m);
    bx(g, 0.05, 1.1, 1.1, '#7a4e2d', 4.02, 0, 9.8);
    glows.push(sign(g, '公寓', 1.4, 0.55, '#1b2a41', '#ffffff', 4.04, 1.5, 9.8, Math.PI / 2));
    obstacles.push([0.3, 7.9, 4.1, 11.7]); }
  // 捷運站 (khóa)
  { const g = grp(city, 'place:mrt');
    bx(g, 1.6, 1.3, 1.2, '#e9f5f3', 9, 0, 8.6); bx(g, 1.8, 0.18, 1.4, '#2a9d8f', 9, 1.3, 8.6);
    bx(g, 0.8, 0.85, 0.04, '#1d1d1d', 9, 0, 7.99);
    glows.push(sign(g, '捷運站', 1.5, 0.32, '#2a9d8f', '#ffffff', 9, 1.1, 7.97, Math.PI));
    obstacles.push([8.1, 7.9, 9.9, 9.3]); }
  // công viên
  { const f = grp(city, 'penshuichi', 11.4, 0, 11);
    cy(f, 1.0, 1.1, 0.35, '#b8b0a2', 0, 0, 0); cy(f, 0.85, 0.85, 0.02, M('#6ec6e8', { roughness: 0.1 }), 0, 0.34, 0);
    cy(f, 0.12, 0.16, 0.7, '#b8b0a2', 0, 0.35, 0); sp(f, 0.22, M('#a9e2f5', { transparent: true, opacity: 0.8 }), 0, 1.1, 0); }
  { const b = grp(city, 'changyi', 9.6, 0, 12.3);
    bx(b, 1.3, 0.06, 0.4, '#a0683c', 0, 0.4, 0); bx(b, 1.3, 0.35, 0.06, '#a0683c', 0, 0.48, -0.2);
    bx(b, 0.06, 0.4, 0.36, '#3d4451', -0.55, 0, 0); bx(b, 0.06, 0.4, 0.36, '#3d4451', 0.55, 0, 0); }
  { const t = grp(city, 'lesetong_c', 13.1, 0, 12.6); cy(t, 0.22, 0.2, 0.7, '#2f9e6e', 0, 0, 0); cy(t, 0.24, 0.24, 0.06, '#23795a', 0, 0.7, 0); }
  for (const [x, z, s] of [[8.4, 13.3, 1], [12.9, 9.6, 1.1], [13.4, 13.6, 0.9], [8.2, 10.6, 0.8], [-0.4, 6.0 - 1.6, 0.9], [11.6, -0.6, 1], [13.2, 4.0, 0.9], [-0.5, 12.6, 1], [3.6, 13.2, 0.9], [7.9, -0.6, 0.8]]) tree(city, x, z, s);
  for (const [x, z] of [[4.8, 1.6], [4.8, 12], [7.2, 2.2], [7.2, 12.5], [1.0, 7.2], [11, 4.8], [12.5, 7.2], [-1.5, 4.8]]) lamp(city, x, z, lamps);
  scooter(city, 0.8, 4.85, '#e63946'); scooter(city, 1.45, 4.85, '#f4a261'); scooter(city, 3.4, 7.15, '#457b9d');
  bike(city, 8.1, 12.2, '#2a9d8f', Math.PI / 2); bike(city, 8.1, 12.8, '#e9c46a', Math.PI / 2);
  // trạm xe buýt
  { const g = grp(city, 'gongchezhan', 12.6, 0, 4.8);
    bx(g, 1.6, 0.06, 0.6, '#2b2d42', 0, 1.6, -0.05); bx(g, 0.06, 1.6, 0.06, '#2b2d42', -0.75, 0, -0.3); bx(g, 0.06, 1.6, 0.06, '#2b2d42', 0.75, 0, -0.3);
    bx(g, 1.5, 0.9, 0.03, M('#bfe6ff', { transparent: true, opacity: 0.5 }), 0, 0.5, -0.32); bx(g, 1.2, 0.06, 0.3, '#a0683c', 0, 0.42, -0.15);
    glows.push(sign(g, '公車站', 0.9, 0.26, '#f2c94c', '#2b2d42', 0, 1.3, -0.29)); }
  // đèn giao thông
  for (const [x, z, ry, oid] of [[4.75, 4.75, 0, 'honglvdeng'], [7.25, 7.25, Math.PI, 'honglvdeng']]) {
    const g = grp(city, oid, x, 0, z, ry);
    cy(g, 0.05, 0.06, 2.2, '#3d4451', 0, 0, 0); bx(g, 0.24, 0.62, 0.2, '#22252b', 0, 2.0, 0.12);
    const red = sp(g, 0.07, '#ff4d4d', 0, 2.48, 0.23, { emissive: '#ff2020', emissiveIntensity: 0.9 }); sp(g, 0.07, '#444', 0, 2.31, 0.23); sp(g, 0.07, '#2bd46a', 0, 2.14, 0.23, { emissive: '#000' });
    red.userData.keep = 1;
  }
  // nhà nền phía xa cho đông đúc
  const far = [[-3, -3, -0.2, 2, 4, '#b9b3a8'], [-3, 8, -0.4, 12, 7, '#a7b4c4'], [8, -4, 12, -1.4, 6, '#c9b8a6'], [12.6, -3, 16, 3.6, 3.6, '#d6c3a5'], [15, 8, 18, 14, 5, '#b5c2b0'], [0.4, 15, 4, 18, 6, '#c4b7c9'], [-3, 14.5, 0, 18, 3, '#cdbfae'], [8, 15, 13, 18, 4.5, '#bfb6aa']];
  const farG = [];
  for (const [x0, z0, x1, z1, h, c] of far) {
    const g = grp(city, null); g.userData.c = [(x0 + x1) / 2, (z0 + z1) / 2]; farG.push(g); bx(g, x1 - x0, h, z1 - z0, c, (x0 + x1) / 2, 0, (z0 + z1) / 2);
    const wn = tex(128, 256, (cx) => { cx.fillStyle = '#000'; cx.fillRect(0, 0, 128, 256); cx.fillStyle = '#ffd88a'; for (let r = 0; r < 8; r++) for (let k = 0; k < 3; k++) if ((r + k * 3 + Math.round(x0)) % 3) cx.fillRect(12 + k * 40, 12 + r * 30, 22, 16); });
    const fm = M(c, { emissiveMap: wn, emissive: '#000' }); windows.push({ material: fm });
    const front = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0 - 0.2, h - 0.4), fm); front.position.set((x0 + x1) / 2, h / 2, z1 + 0.01); g.add(front);
  }
  // biển nổi trên mỗi nơi + khóa ga tàu
  const pins = {};
  for (const p of W.places) {
    const sp2 = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex(512, 160, (c) => {
      c.fillStyle = p.lock ? 'rgba(20,20,40,.85)' : 'rgba(255,250,240,.95)'; c.beginPath(); c.roundRect(6, 6, 500, 148, 60); c.fill();
      c.fillStyle = p.lock ? '#ffd166' : '#1b1b2f'; c.font = `700 84px ${ZH}`; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(p.zh + (p.lock ? ' 🔒' : ''), 256, 86);
    }), depthTest: false }));
    const pos = { apt: [2.2, 6.6, 9.8], store: [2.2, 3.9, 2.2], rest: [9.8, 3.4, 2.3], park: [11.4, 2.2, 11], mrt: [9, 2.3, 8.6] }[p.id];
    sp2.position.set(...pos); sp2.scale.set(2.1, 0.66, 1); sp2.renderOrder = 5; city.add(sp2); pins[p.id] = sp2;
  }
  return { city, lamps, glows, windows, obstacles, pins, farG };
}

/* ---------- bên trong ---------- */
function shell(scene, floor, wall, w = 10, d = 8) {
  const g = new THREE.Group(); scene.add(g);
  const f = new THREE.Mesh(new THREE.PlaneGeometry(w, d), M(floor)); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; f.userData.ground = 1; g.add(f);
  const wb = new THREE.Mesh(new THREE.PlaneGeometry(w, 3.4), M(wall)); wb.position.set(0, 1.7, -d / 2); wb.receiveShadow = true; g.add(wb);
  const wl = new THREE.Mesh(new THREE.PlaneGeometry(d, 3.4), M(wall)); wl.position.set(-w / 2, 1.7, 0); wl.rotation.y = Math.PI / 2; wl.receiveShadow = true; g.add(wl);
  return g;
}
function bottles(g, x0, y, z, n, cols, h = 0.32) {
  for (let i = 0; i < n; i++) { const c = cols[i % cols.length]; cy(g, 0.07, 0.07, h, c, x0 + i * 0.2, y, z); cy(g, 0.035, 0.035, 0.07, '#eee', x0 + i * 0.2, y + h, z); }
}

export function buildRoom(scene, id) {
  const R = new THREE.Group(); scene.add(R);
  const spots = {};
  if (id === 'store') {
    shell(R, '#ddd6c6', '#f3ede0');
    bx(R, 10, 0.3, 0.05, '#3a6f9e', 0, 3.0, -3.97);
    { const g = grp(R, 'bingxiang', -3.4, 0, -3.5);
      bx(g, 2.4, 2.6, 0.9, '#8f99a8', 0, 0, 0); bx(g, 2.2, 2.3, 0.04, M('#bfe3f5', { transparent: true, opacity: 0.45, roughness: 0.1 }), 0, 0.15, 0.46);
      for (let r = 0; r < 4; r++) { bx(g, 2.2, 0.04, 0.7, '#9aa3ae', 0, 0.2 + r * 0.56, 0); bottles(g, -0.95, 0.24 + r * 0.56, 0.1, 10, [['#e5533d', '#2f9e6e', '#f2b632'], ['#ffffff', '#9fd1ec'], ['#7b4a2c', '#f2b632'], ['#3d7fd1', '#e88bb0']][r]); } }
    { const g = grp(R, 'zazhi', -0.6, 0, -3.85);
      bx(g, 1.8, 1.5, 0.3, '#c9a36b', 0, 0.9, 0);
      ['#e5533d', '#3d7fd1', '#f2b632', '#2f9e6e', '#e88bb0', '#7d5ba6'].forEach((c, i) => { bx(g, 0.26, 0.36, 0.04, c, -0.68 + i * 0.27, 1.95, 0.17); bx(g, 0.26, 0.36, 0.04, c === '#2f9e6e' ? '#d94f6b' : c, -0.62 + i * 0.25, 1.35, 0.17); }); }
    { const g = grp(R, 'biandang', -0.6, 0, -2.9);
      bx(g, 1.9, 0.9, 0.8, '#5d7b8f', 0, 0, 0); bx(g, 1.8, 0.05, 0.7, '#dff1f7', 0, 0.9, 0);
      for (let i = 0; i < 4; i++) { bx(g, 0.36, 0.1, 0.3, '#2a2a2a', -0.62 + i * 0.42, 0.95, 0); bx(g, 0.18, 0.02, 0.26, '#fbf8ef', -0.7 + i * 0.42, 1.05, 0); sp(g, 0.06, '#b8642e', -0.52 + i * 0.42, 1.08, 0); } }
    bx(R, 3.8, 1.0, 0.8, '#a9825a', 2.9, 0, -3.55); // quầy sau
    { const g = grp(R, 'kafeiji', 1.6, 1.0, -3.55);
      bx(g, 0.6, 0.9, 0.55, '#3a3a3a', 0, 0, 0); bx(g, 0.42, 0.22, 0.03, M('#8fd3ff', { emissive: '#3d7fbf', emissiveIntensity: 0.4 }), 0, 0.58, 0.29);
      cy(g, 0.08, 0.07, 0.18, '#ffffff', 0, 0.1, 0.16); }
    { const g = grp(R, 'weibolu', 3.4, 1.0, -3.55);
      bx(g, 0.9, 0.55, 0.6, '#e8e8e8', 0, 0, 0); bx(g, 0.55, 0.42, 0.03, '#3a3f45', -0.12, 0.06, 0.31); bx(g, 0.12, 0.08, 0.03, '#2f9e6e', 0.32, 0.4, 0.31); }
    bx(R, 4.4, 1.1, 1.0, '#c98d5a', 2.7, 0, -0.3); bx(R, 4.5, 0.06, 1.1, '#efe6d4', 2.7, 1.1, -0.3); // quầy tính tiền
    { const g = grp(R, 'shouyinji', 4.2, 1.16, -0.4);
      bx(g, 0.7, 0.3, 0.5, '#3a3f45', 0, 0, 0); bx(g, 0.5, 0.22, 0.04, M('#7ff0b4', { emissive: '#2d8a5c', emissiveIntensity: 0.4 }), 0, 0.3, 0.05).rotation.x = -0.4; }
    { const g = grp(R, 'fapiao', 3.55, 1.16, -0.45);
      bx(g, 0.3, 0.2, 0.3, '#5a6068', 0, 0, 0); bx(g, 0.18, 0.32, 0.01, '#ffffff', 0, 0.2, 0.05); }
    { const g = grp(R, 'chayedan', 1.0, 1.16, -0.35);
      cy(g, 0.32, 0.3, 0.3, '#4a4a4a', 0, 0, 0); cy(g, 0.3, 0.3, 0.02, '#5b3a22', 0, 0.29, 0);
      for (const [dx, dz] of [[-0.1, 0], [0.1, 0.05], [0, -0.12], [0.12, -0.1]]) { const e = sp(g, 0.07, '#a0643a', dx, 0.33, dz); e.scale.y = 0.8; } }
    { const g = grp(R, 'kuangquanshui', 1.9, 1.16, -0.2);
      cy(g, 0.09, 0.09, 0.42, M('#cde9f7', { transparent: true, opacity: 0.85 }), 0, 0, 0); cy(g, 0.05, 0.05, 0.08, '#3d7fd1', 0, 0.42, 0); cy(g, 0.092, 0.092, 0.1, '#3d7fd1', 0, 0.16, 0); }
    { const g = grp(R, 'daizi', 2.6, 1.16, -0.4);
      bx(g, 0.4, 0.42, 0.24, '#f7f7f2', 0, 0, 0); const h = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.02, 6, 12, Math.PI), M('#d0cfc6')); h.position.set(0, 0.42, 0); g.add(h); }
    { const g = grp(R, 'tikuanji', -4.5, 0, -1.2, Math.PI / 2);
      bx(g, 0.9, 1.9, 0.6, '#4a5a6e', 0, 0, 0); bx(g, 0.6, 0.4, 0.03, M('#9fe0d0', { emissive: '#3a8a78', emissiveIntensity: 0.5 }), 0, 1.3, 0.31);
      bx(g, 0.5, 0.05, 0.25, '#dfe5ec', 0, 0.9, 0.35); }
    { const g = grp(R, 'yusan', -4.2, 0, 2.9);
      cy(g, 0.25, 0.22, 0.6, '#7f8c99', 0, 0, 0);
      ['#e5533d', '#3d7fd1', '#f2b632'].forEach((c, i) => { const u = cy(g, 0.03, 0.1, 0.8, c, -0.1 + i * 0.1, 0.5, 0); u.rotation.z = (i - 1) * 0.15; cy(g, 0.012, 0.012, 0.25, '#444', -0.1 + i * 0.1, 1.28, 0); }); }
    { const g = grp(R, 'lesetong', -3.1, 0, 3.1); bx(g, 0.6, 0.85, 0.5, '#2f9e6e', 0, 0, 0); bx(g, 0.4, 0.04, 0.1, '#1d5c43', 0, 0.85, 0); }
    spots.npc = [2.7, -1.4]; spots.clerk = [2.7, -1.4]; spots.npcAside = [4.6, -2.2]; spots.cust = [2.7, 1.0]; spots.door = [1.5, 4.4];
    R.userData.cam = { target: [0.4, 0.9, -1], dist: 11.5, az: 0.42, pol: 0.78 };
  } else if (id === 'rest') {
    shell(R, '#c9a27e', '#f2e2c8');
    for (let i = 0; i < 4; i++) { const l = sp(R, 0.22, '#e63946', -3.5 + i * 2.4, 2.9, -3.7, { emissive: '#7a0c18', emissiveIntensity: 0.5 }); l.scale.y = 1.3; }
    bx(R, 3.4, 1.1, 0.8, '#8c3b2b', 2.8, 0, -3.4); bx(R, 3.5, 0.06, 0.9, '#5a2a1f', 2.8, 1.1, -3.4);
    sign(R, '牛肉麵', 2.0, 0.6, '#8c3b2b', '#ffe9a8', 2.8, 2.3, -3.97);
    const table = (x, z, oid) => { const g = grp(R, oid, x, 0, z); bx(g, 1.6, 0.06, 1.0, '#a0683c', 0, 0.75, 0); for (const [dx, dz] of [[-0.7, -0.4], [0.7, -0.4], [-0.7, 0.4], [0.7, 0.4]]) bx(g, 0.07, 0.75, 0.07, '#6b4226', dx, 0, dz); return g; };
    const chair = (x, z, ry, oid) => { const g = grp(R, oid, x, 0, z, ry); bx(g, 0.45, 0.05, 0.45, '#d9a066', 0, 0.45, 0); bx(g, 0.45, 0.5, 0.05, '#d9a066', 0, 0.5, -0.2); for (const [dx, dz] of [[-0.19, -0.19], [0.19, -0.19], [-0.19, 0.19], [0.19, 0.19]]) bx(g, 0.04, 0.45, 0.04, '#6b4226', dx, 0, dz); return g; };
    table(-1.8, 0.2, null); chair(-1.8, 1.0, Math.PI, null); chair(-1.8, -0.6, 0, 'yizi'); chair(-2.9, 0.2, Math.PI / 2, null);
    table(1.8, 1.2, 'zhuozi'); chair(1.8, 2.0, Math.PI, null); chair(1.8, 0.4, 0, null);
    { const g = grp(R, 'niuroumian', -1.9, 0.81, 0.35); cy(g, 0.22, 0.13, 0.16, '#f4f1ea', 0, 0, 0); cy(g, 0.2, 0.2, 0.02, '#a0522d', 0, 0.13, 0); for (let i = 0; i < 3; i++) bx(g, 0.1, 0.03, 0.06, '#7a3b1e', -0.07 + i * 0.07, 0.15, 0.03 * i - 0.03); sp(g, 0.025, '#4caf50', 0.08, 0.16, -0.06); }
    { const g = grp(R, 'kuaizi', -1.45, 0.81, 0.45); bx(g, 0.02, 0.02, 0.42, '#d9b38c', -0.02, 0, 0); bx(g, 0.02, 0.02, 0.42, '#d9b38c', 0.02, 0, 0); }
    { const g = grp(R, 'shui', -1.3, 0.81, 0.0); cy(g, 0.07, 0.06, 0.2, M('#d9f1ff', { transparent: true, opacity: 0.7, roughness: 0.1 }), 0, 0, 0); }
    { const g = grp(R, 'chahu', -2.35, 0.81, -0.05); sp(g, 0.14, '#3d6b5a', 0, 0.12, 0).scale.y = 0.8; cy(g, 0.03, 0.02, 0.12, '#3d6b5a', 0.15, 0.1, 0).rotation.z = -0.8; sp(g, 0.04, '#2b4a3e', 0, 0.24, 0); }
    { const g = grp(R, 'caidan', -2.25, 0.81, 0.45); const m = bx(g, 0.3, 0.02, 0.42, '#8c3b2b', 0, 0, 0); m.rotation.y = 0.3; }
    { const g = grp(R, 'weishengzhi', -1.4, 0.81, -0.2); bx(g, 0.22, 0.1, 0.14, '#ffffff', 0, 0, 0); bx(g, 0.06, 0.06, 0.02, '#f0f0f0', 0, 0.1, 0); }
    { const g = grp(R, 'wan', 2.2, 1.16, -3.4); for (let i = 0; i < 4; i++) cy(g, 0.16, 0.1, 0.1, '#f4f1ea', 0, i * 0.08, 0); }
    { const g = grp(R, 'zhangdan', 1.6, 0.81, 1.1); bx(g, 0.18, 0.01, 0.28, '#ffffff', 0, 0, 0); bx(g, 0.12, 0.012, 0.02, '#888', 0, 0, 0.05); }
    spots.npc = [3.6, -2.2]; spots.door = [0, 4.4];
    R.userData.cam = { target: [0.6, 0.8, -0.9], dist: 13, az: 0.3, pol: 0.74 };
  } else if (id === 'apt') {
    shell(R, '#c8b49a', '#e8eef3', 8, 7);
    { const g = grp(R, 'chuanghu', 0.6, 0, -3.48); bx(g, 1.8, 1.3, 0.05, M('#9ed4f5', { emissive: '#000' }), 0, 1.2, 0); bx(g, 1.9, 0.08, 0.1, '#ffffff', 0, 2.5, 0); bx(g, 1.9, 0.08, 0.1, '#ffffff', 0, 1.15, 0); bx(g, 0.06, 1.3, 0.08, '#ffffff', 0, 1.2, 0); }
    { const g = grp(R, 'lengqi', 0.6, 2.75, -3.38); bx(g, 1.1, 0.32, 0.25, '#f4f4f4', 0, 0, 0); bx(g, 0.9, 0.03, 0.02, '#c9c9c9', 0, 0.05, 0.13); }
    { const g = grp(R, 'chuang', -2.4, 0, -1.9); bx(g, 1.6, 0.35, 2.4, '#8b6b4a', 0, 0, 0); bx(g, 1.5, 0.2, 2.3, '#f4f1ea', 0, 0.35, 0); bx(g, 1.52, 0.08, 1.5, '#7fa7d9', 0, 0.55, 0.4); bx(g, 1.6, 0.8, 0.1, '#8b6b4a', 0, 0, -1.2); }
    { const g = grp(R, 'zhentou', -2.4, 0.55, -2.75); const p = bx(g, 0.9, 0.16, 0.4, '#ffffff', 0, 0, 0); p.scale.set(1, 1, 1); }
    { const g = grp(R, 'naozhong', -1.25, 0.5, -3.0); bx(R, 0.5, 0.5, 0.45, '#a0683c', -1.25, 0, -3.0); cy(g, 0.11, 0.11, 0.07, '#e63946', 0, 0.1, 0, {}, 20).rotation.x = Math.PI / 2; sp(g, 0.035, '#e63946', -0.07, 0.24, 0); sp(g, 0.035, '#e63946', 0.07, 0.24, 0); }
    { const g = grp(R, 'shuzhuo', 2.4, 0, -2.9); bx(g, 2.0, 0.06, 0.9, '#c9a36b', 0, 0.75, 0); bx(g, 0.06, 0.75, 0.85, '#a0824f', -0.95, 0, 0); bx(g, 0.06, 0.75, 0.85, '#a0824f', 0.95, 0, 0); }
    { const g = grp(R, 'diannao', 2.6, 0.81, -3.1); bx(g, 0.75, 0.48, 0.05, '#2b2d42', 0, 0.12, 0); bx(g, 0.68, 0.4, 0.02, M('#7fb7ff', { emissive: '#2d5fa0', emissiveIntensity: 0.6 }), 0, 0.16, 0.03); bx(g, 0.1, 0.12, 0.1, '#2b2d42', 0, 0, 0); bx(g, 0.5, 0.02, 0.18, '#444', 0, 0, 0.3); }
    { const g = grp(R, 'taideng', 1.65, 0.81, -3.15); cy(g, 0.1, 0.12, 0.04, '#333', 0, 0, 0); cy(g, 0.015, 0.015, 0.4, '#333', 0, 0.04, 0); const s = cy(g, 0.08, 0.16, 0.16, '#f2c94c', 0, 0.4, 0, { emissive: '#7a5a00', emissiveIntensity: 0.5 }); s.userData.bulb = 3; }
    { const g = grp(R, 'shu_b', 3.15, 0.81, -2.7); ['#e5533d', '#3d7fd1', '#2f9e6e'].forEach((c, i) => bx(g, 0.3, 0.06, 0.4, c, 0, i * 0.06, 0).rotation.y = i * 0.15); }
    { const g = grp(R, 'yigui', -3.65, 0, 1.4); bx(g, 0.6, 2.3, 1.6, '#b98d5a', 0, 0, 0); bx(g, 0.02, 2.1, 0.02, '#7a5a35', 0.31, 0.1, 0); sp(g, 0.03, '#d4af37', 0.31, 1.2, -0.1); sp(g, 0.03, '#d4af37', 0.31, 1.2, 0.1); }
    bx(R, 2, 0.01, 1.4, '#d9c2a3', 0.6, 0, 0.3);
    spots.npc = [0.9, 0.4]; spots.door = [2.6, 3.3];
    R.userData.cam = { target: [0, 0.8, -0.8], dist: 10, az: 0.45, pol: 0.78 };
  }
  R.userData.spots = spots;
  return R;
}
