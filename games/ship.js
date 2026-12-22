/* Khoang lái du thuyền không gian của /choi 2.0 (người dùng 2026-12-22: "không bị gò bó, không gian hẹp", "art 3D… siêu máy tính có bảng điều khiển",
   "màn hình tổng tương lai như điện ảnh vũ trụ, du thuyền không gian"; rồi "chữ không cần thiết phải 3D, chỉ cần hậu cảnh có chiều sâu, 3D chân thực").
   Một khung WebGL2 duy nhất nằm sau mọi trang, sống suốt phiên chơi nên sảnh, tấm chọn cấp, ván chơi và kết quả là cùng một không gian:
   - Trái Đất: ảnh vệ tinh NASA vùng Đông Á (ngày, đèn đêm, mây), nhìn từ quỹ đạo về phía Đài Loan lúc bình minh.
   - Vỏ khoang + bàn điều khiển: dựng và dò tia bằng Blender (tools/ship/bridge.py), đèn viền là lớp riêng nên đổi theo màu bậc hạng.
     Mỗi lớp có ảnh độ gần (-depth): góc nhìn trôi chậm (theo chuột, theo độ nghiêng máy) thì vật gần dịch nhiều, vật xa dịch ít, đúng như đứng trong khoang.
   - Mây là một lớp nổi trên mặt đất, trạm vũ trụ (tools/ship/station.py) lơ lửng ở khoảng giữa.
   Mỗi khung hình đọc vị trí các ô trên trang rồi trượt tới đó, nên cuộn, vuốt, đổi cỡ màn hình không cần báo riêng.
   Máy không có WebGL2 hoặc tải ảnh lỗi: giữ nền chân trời CSS (Lobby.dawn). */
window.Ship = (() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)');
  const VER = '?v=' + ((window.GAME_SITE || {}).ver || ''), DIR = ((window.GAME_SITE || {}).base || '') + 'ship/';
  // tỉ lệ trong ảnh dựng: rộng/cao, tầm mắt, mép xa và mép gần của mặt kính bàn điều khiển, vòng chiếu chữ (theo tools/ship/bridge.py)
  const PLATE = { pc: { ar: 1.6, eye: .463, far: .688, near: .953, foc: .926 }, ph: { ar: .5, eye: .4545, far: .594, near: .926, foc: .568 } };

  const VS = `#version 300 es
in vec2 a; uniform vec4 box; uniform vec2 view; out vec2 uv; out vec2 px;
void main(){ uv = a; px = box.xy + a * box.zw; gl_Position = vec4(px.x / view.x * 2. - 1., 1. - px.y / view.y * 2., 0., 1.); }`;
  const SKY = `#version 300 es
precision highp float; in vec2 px; out vec4 o;
uniform vec2 h, view; uniform float f, sun, t, dim, hush; uniform vec2 sunPx; uniform vec3 X, Y, F, C, tier; uniform sampler2D day, night, cloud; uniform float ready;
vec2 place(vec3 n){ vec2 ll = vec2(atan(n.x, n.z), asin(n.y)) * 57.29578; return vec2((ll.x - 100.) / 48., (40. - ll.y) / 36.); }
float inside(vec2 u){ vec2 e = smoothstep(vec2(0.), vec2(.05), u) * smoothstep(vec2(1.), vec2(.95), u); return e.x * e.y; }
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), q = fract(p); q = q * q * (3. - 2. * q); return mix(mix(hash(i), hash(i + vec2(1, 0)), q.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), q.x), q.y); }
vec3 ray(vec2 p){ return normalize(F + X * (p.x - h.x) / f + Y * (h.y - p.y) / f); }
void main(){
  vec3 d = ray(px), L = ray(sunPx); float b = dot(C, d), c = dot(C, C) - 1., disc = b * b - c, side = dot(d, L);
  vec3 col = vec3(0.); float gold = pow(max(side, 0.), 24.), wide = pow(max(side, 0.), 9.), pw = .3 + .7 * sun;
  float near = sqrt(max(dot(C, C) - b * b, 0.)) - 1.;
  if (disc > 0. && b < 0.) {
    vec3 n = normalize(C + d * (-b - sqrt(disc)));
    vec2 ll = vec2(atan(n.x, n.z), asin(n.y)) * 57.29578, uv = vec2((ll.x - 100.) / 48., (40. - ll.y) / 36.);
    float in_ = inside(uv);
    float nl = dot(n, L), dayl = smoothstep(-.02, .3, nl), nite = 1. - smoothstep(-.05, .16, nl), graze = pow(1. - max(dot(n, -d), 0.), 6.);
    vec3 g = pow(texture(day, uv).rgb, vec3(2.2)) * in_ + vec3(.002, .006, .018) * (1. - in_);
    // mây nằm trên một mặt cầu cao hơn mặt đất: trôi lệch khi tàu di chuyển, đổ bóng về phía xa mặt trời, sườn hướng nắng sáng hơn
    vec2 wind = vec2(t * .00012, 0.); float r2 = 1.0032, dc = b * b - (dot(C, C) - r2 * r2); vec2 cu = place(normalize(C + d * (-b - sqrt(max(dc, 0.))))) + wind;
    vec2 toSun = place(normalize(n + (L - n * dot(L, n)) * .02)) - uv;
    float cl = texture(cloud, cu).r * inside(cu), sh = texture(cloud, uv + wind + toSun * .45).r * in_, lee = texture(cloud, cu + toSun * .22).r;
    cl *= .75 + .5 * noise(ll * 7.); float relief = clamp(1. + (cl - lee) * 1.5, .35, 1.9);
    float li = texture(night, uv).r * in_; li = li * li * 1.5 + li * .2; li = li / (1. + li * 1.3) * hush * mix(.35, 1., smoothstep(.12, .3, -b - sqrt(disc)));
    li *= .9 + .2 * noise(ll * 40. + t * .6);
    vec3 warm = mix(vec3(1., .42, .16), vec3(1., .86, .7), smoothstep(0., .35, nl));
    col = g * (dayl * warm * 2.2 * (1. - .6 * sh) + vec3(.05, .075, .13));
    col += vec3(1., .62, .27) * li * (1. - .75 * cl) * nite * 1.9;
    col = mix(col, vec3(.95) * relief * (dayl * warm * 1.5 + vec3(.018, .028, .052) + vec3(.4, .2, .09) * li * nite), cl * .82);
    vec3 r = reflect(d, n); col += warm * pow(max(dot(r, L), 0.), 110.) * (1. - cl) * (.7 * pw) * (.7 + .6 * noise(ll * 22.));
    vec3 air = mix(vec3(.05, .16, .42), vec3(1., .5, .2), clamp(gold * 1.3 + wide * .25, 0., 1.));
    col = mix(col, air * (.18 + 1.5 * gold + .55 * wide) * pw * 1.5, clamp(graze * (.55 + .45 * wide), 0., .96));
  } else {
    float a = exp(-near / .0055), a2 = exp(-near / .019);
    vec2 sp = px / 2.2; vec2 id = floor(sp); float s = hash(id); float tw = .75 + .25 * sin(t * (1. + 3. * hash(id + 7.)) + s * 40.);
    float star = step(.9972, s) * smoothstep(.62, .1, length(fract(sp) - .5)) * tw * (.25 + .9 * hash(id + 3.));
    float band = pow(max(0., 1. - abs((px.y - h.y * .25) / view.y + (px.x - h.x) / view.x * .35) * 2.6), 3.) * (.4 + .6 * noise(px * .012)) * noise(px * .035 + 9.);
    col = vec3(.0016, .0032, .0095) + star * (1. - a2) * vec3(.85, .93, 1.) + band * vec3(.012, .016, .032);
    vec3 blue = vec3(.08, .27, .75), or_ = vec3(1., .5, .19), wh = vec3(1., .9, .74);
    col += a2 * mix(blue * .3, or_ * .7, clamp(wide * .9, 0., 1.)) * (.25 + wide) * pw;
    col += a * mix(blue, wh, clamp(gold * 1.4 + wide * .3, 0., 1.)) * (.3 + 1.9 * gold + .7 * wide) * pw;
    col += or_ * pow(max(side, 0.), 40.) * .22 * pw + wh * pow(max(side, 0.), 500.) * .9 * pw;
  }
  float q = distance(px, sunPx) / f; col += vec3(1., .78, .5) * (exp(-q * 34.) * 1.5 + exp(-abs(px.y - sunPx.y) / f * 130.) * exp(-abs(px.x - sunPx.x) / f * 4.) * .3) * pw;
  col = mix(tier * tier * .02, col, ready) * dim;
  col = (col * (2.51 * col + .03)) / (col * (2.43 * col + .59) + .14);
  o = vec4(pow(clamp(col, 0., 1.), vec3(1. / 2.2)) + (hash(px + fract(t)) - .5) / 255., 1.);
}`;
  const PIC = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D base, glow, depth; uniform vec3 tier; uniform vec2 off; uniform float al, day, lamp;
void main(){ vec2 q = uv - off * texture(depth, uv).r; q = uv - off * texture(depth, q).r; vec4 b = texture(base, q); float g = texture(glow, q).r; g = g * g * (1.5 - .5 * g); vec3 c = b.rgb * day + (tier * g + vec3(g * g * .4)) * lamp * b.a; o = vec4(c, b.a) * al; }`;

  let cv, gl, P = {}, T = {}, quad, need = 0, scale = 1, W = 1, H = 1, raf = 0, last = 0, clock = 0, slow = 0, crawl = 0, seen = 0, ready = false, kind = '';
  const st = { hx: 0, hy: 0, f: 800, sx: 0, sy: 0, zoom: 1, hull: 0, desk: 0, top: 0, bh: 900, sun: .3, dim: 0, hush: 1, turn: 0, trip: 0, rx: 0, ry: 0, ok: 0 };
  let force = false; try { force = localStorage['choi.3d'] === '1'; } catch (e) { /* bỏ qua */ }
  let first = true, mx = 0, my = 0, trip = 0, kx = 0, ky = 0;

  function prog(v, f) {
    const p = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); gl.attachShader(p, x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x) || 'shader'); }
    gl.linkProgram(p); const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i).name; u[a] = gl.getUniformLocation(p, a); }
    return { p, u };
  }
  // giải mã ảnh ngoài luồng chính (createImageBitmap) để sảnh không khựng khi ảnh về
  async function tex(name) {
    const r = await fetch(DIR + name + '.webp' + VER); if (!r.ok) throw new Error(name);
    const im = await createImageBitmap(await r.blob(), { premultiplyAlpha: 'premultiply', colorSpaceConversion: 'none' });
    const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    im.close(); T[name] = x;
  }
  const want = () => (innerWidth / innerHeight > .82 ? 'pc' : 'ph');
  async function plates() {
    const k = want(); if (k === kind || need === k) return; need = k;
    try { await Promise.all(['hull', 'desk'].flatMap((x) => [tex(`${k}-${x}`), tex(`${k}-${x}-glow`), tex(`${k}-${x}-depth`)])); if (need === k) kind = k; } catch (e) { need = ''; if (!kind) throw e; }
  }

  /* ---------- đọc trang: đang ở đâu trong khoang ---------- */
  function goal() {
    const full = $('.gm-full'), v2 = full && $('.dawn.play', full), home = $('.lb-home'), sheet = $('#gsheet:not(.out)'), pl = PLATE[kind || want()];
    if (full && !v2) return null; // trò chưa đổi sang bản mới có cảnh nền riêng phủ kín
    const g = { hull: 1, desk: 1, zoom: 1, dim: 1, hush: 1, turn: 0, f: H * .95 };
    const keys = !full && home && $('.lb-grid', home);
    let top = H * .72, bot = H; if (keys) { const r = keys.getBoundingClientRect(); top = r.top - ky - 14; bot = Math.max(H, r.top + H * .3); }
    g.bh = Math.max(W / pl.ar * 1.06, (bot - top) / (1 - pl.far), top / pl.far); g.top = top - pl.far * g.bh;
    g.hx = W / 2; g.hy = g.top + g.bh * (pl.eye - .015);
    const low = $('.dawn.low'), sunEl = $('.dawn'); g.sun = sunEl ? parseFloat(sunEl.style.getPropertyValue('--sun')) : .5; if (isNaN(g.sun)) g.sun = 1;
    if (v2) { g.hull = 0; g.desk = 0; g.zoom = 2.6; g.f = H * 1.05; g.hx = parseFloat(v2.style.getPropertyValue('--hx')) || W / 2; g.hy = parseFloat(v2.style.getPropertyValue('--hy')) || H * .4; g.sx = g.hx; g.sy = g.hy - H * .045 * g.sun; if ($('.ls-stage:is(.ok, .bad)', full)) g.hush = .3; return g; }
    if (home) {
      g.sx = g.hx + W * .17; g.sy = g.hy - H * (.004 + .05 * g.sun); const ov = $('.lb-ov'); g.room = g.hy - (ov && ov.offsetWidth ? ov.getBoundingClientRect().bottom + 8 : 72); if (sheet) { g.zoom = 1.12; g.dim = .5; } return g;
    } else { const i = ['duel', 'rank', 'sync'].indexOf(location.hash.replace(/^#\/?/, '').split('/')[0]) + 1; g.turn = i; g.dim = low ? 1 : .34; g.zoom = low ? 1.04 : 1.1; }
    g.sx = g.hx; g.sy = g.hy - H * (.012 + .05 * g.sun); return g;
  }
  const hex = (v) => { const m = /^#?([\da-f]{6})$/i.exec(v.trim()); if (!m) return [.5, .9, .75]; const n = parseInt(m[1], 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };
  let pal = {}, palK = '';
  function colours() { const c = root.style, k = c.getPropertyValue('--tier-gm') + c.getPropertyValue('--tier-lt'); if (k === palK && palK) return; palK = k; const s = getComputedStyle(root); for (const n of ['gm', 'lt', 'hi']) pal[n] = hex(s.getPropertyValue('--tier-' + n)); }

  function size() {
    W = innerWidth; H = innerHeight; const r = Math.min(devicePixelRatio || 1, W < 700 ? 2 : 1.5) * scale, w = Math.round(W * r), h = Math.round(H * r);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  }
  const box = (p, x, y, w, h) => { gl.uniform4f(p.u.box, x, y, w, h); gl.uniform2f(p.u.view, W, H); };
  const bind = (p, k, name, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, T[name]); gl.uniform1i(p.u[k], i); };
  const v3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

  function frame(now) {
    raf = requestAnimationFrame(frame); if (document.hidden) return;
    const gap = now - last, g = goal(), calm = still.matches;
    cv.style.visibility = g ? '' : 'hidden'; if (!g) { last = now; return; }
    const moving = Math.abs(g.zoom - st.zoom) > .004 || Math.abs(g.hy - st.hy) > 1 || Math.abs(g.turn - st.turn) > .01;
    if (gap < (calm ? 240 : moving ? 0 : 30)) return;
    last = now; const dt = Math.min(.1, gap / 1000); if (!calm) clock += dt;
    // máy yếu: hạ dần độ nét của cảnh nền, chữ và nút của trang không đổi; đã hạ hết mà vẫn dưới 14 khung/giây thì về nền CSS
    if (moving && ready) { seen++; if (gap > 34) slow++; if (gap > 70) crawl++; if (seen >= 30) { if (scale <= .5 && crawl > 20 && !force) { off(); return; } if (slow > 17 && scale > .5) scale = Math.max(.5, scale * .7); seen = slow = crawl = 0; } }
    size(); colours();
    const k = (r) => (first || calm ? 1 : 1 - Math.exp(-dt * r));
    if (g.room) st.room = g.room;
    for (const n of ['hx', 'hy', 'sx', 'sy', 'f']) st[n] += (g[n] - st[n]) * k(5);
    if (g.hull || first) for (const n of ['top', 'bh']) st[n] += (g[n] - st[n]) * (Math.abs(g[n] - st[n]) > 90 ? k(7) : 1); // cuộn trang: bàn điều khiển bám sát phím
    st.zoom += (g.zoom - st.zoom) * k(g.zoom > 2 ? 2.4 : 4.2); st.hull += (g.hull - st.hull) * k(g.hull ? 3 : 3.4); st.desk += (g.desk - st.desk) * k(g.desk ? 3.6 : 5);
    for (const n of ['sun', 'dim', 'hush']) st[n] += (g[n] - st[n]) * k(n === 'sun' ? 1.6 : 5); st.turn += (g.turn - st.turn) * k(4.5); st.trip += (trip - st.trip) * k(1.1);
    // góc nhìn luôn trôi rất chậm, cộng với chuột hoặc độ nghiêng của máy
    const vx = calm ? 0 : mx + Math.sin(clock * .21) * .45, vy = calm ? 0 : my + Math.sin(clock * .16 + 1) * .35; st.rx += (vx - st.rx) * k(2.6); st.ry += (vy - st.ry) * k(2.6);
    if (ready) st.ok += (1 - st.ok) * k(2.2); first = false;

    // chỗ đứng trên quỹ đạo: phía tây Đài Loan, nhìn về hướng mặt trời mọc; mỗi câu đúng bay tới thêm một đoạn
    const lon = (112.4 + Math.min(5, st.trip * .3) + Math.sin(clock * .045) * 1.5) / 57.29578, lat = (18.2 + Math.min(2, st.trip * .12)) / 57.29578, az = (57 + st.rx * 1.6 + (st.turn * 9)) / 57.29578, alt = .098;
    const U = [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)], E = [Math.cos(lon), 0, -Math.sin(lon)], Nn = v3(U, E).map((x) => x), dip = Math.acos(1 / (1 + alt));
    const hz = E.map((e, i) => e * Math.sin(az) + Nn[i] * Math.cos(az)), F = hz.map((e, i) => e * Math.cos(dip) - U[i] * Math.sin(dip)), Y = hz.map((e, i) => e * Math.sin(dip) + U[i] * Math.cos(dip)), X = v3(F, Y);
    gl.viewport(0, 0, cv.width, cv.height); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.bindVertexArray(quad);
    let p = P.sky; gl.useProgram(p.p); box(p, 0, 0, W, H); const pan = -st.turn * W * .05;
    gl.uniform2f(p.u.h, st.hx + pan * .4, st.hy); gl.uniform1f(p.u.f, st.f * (1 + (st.zoom - 1) * .12)); gl.uniform1f(p.u.sun, st.sun); gl.uniform1f(p.u.t, clock); gl.uniform1f(p.u.dim, st.dim); gl.uniform1f(p.u.hush, st.hush); gl.uniform1f(p.u.ready, st.ok);
    gl.uniform2f(p.u.sunPx, st.sx + pan * .4, st.sy); gl.uniform3fv(p.u.X, X); gl.uniform3fv(p.u.Y, Y); gl.uniform3fv(p.u.F, F); gl.uniform3fv(p.u.C, U.map((x) => x * (1 + alt))); gl.uniform3fv(p.u.tier, pal.gm);
    if (ready) { bind(p, 'day', 'day', 0); bind(p, 'night', 'night', 1); bind(p, 'cloud', 'cloud', 2); } gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (!ready || !kind) return;
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); const pl = PLATE[kind], bw = st.bh * pl.ar, lamp = (.86 + .06 * Math.sin(clock * .9)) * (.2 + .8 * st.dim), day = (.5 + .5 * st.sun) * (.16 + .84 * st.dim);
    const foc = st.bh * pl.foc, reach = kind === 'ph' ? .024 : .034, TX = -st.rx * reach, TY = -st.ry * reach * .45; // người đứng xê dịch vài cm; vật cách z mét lệch foc·T/z
    const draw = (base, glow, depth, x, y, w, h, ox, oy, a, d) => { if (a < .01) return; p = P.pic; gl.useProgram(p.p); box(p, x, y, w, h); bind(p, 'base', base, 0); bind(p, 'glow', glow, 1); bind(p, 'depth', depth, 2);
      gl.uniform2f(p.u.off, ox / w, oy / h); gl.uniform3fv(p.u.tier, pal.gm); gl.uniform1f(p.u.al, a); gl.uniform1f(p.u.day, d); gl.uniform1f(p.u.lamp, lamp); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
    const fly = Math.min(1, Math.max(0, st.zoom - 1) / 1.6), room = st.room || H * .4, sw = Math.min(W * .3, H * .3, room * .95) * (1 - .12 * fly), sx = W * (.36 - .1 * fly) + Math.sin(clock * .03) * W * .03 + TX * foc * .02 + pan * .5, sy = st.hy - Math.min(H * .17, room * .55) * (1 - .12 * fly) + Math.sin(clock * .05) * 5;
    draw('station', 'none', 'none', sx - sw / 2, sy - sw * .4, sw, sw * .8, 0, 0, st.ok * (1 - Math.min(1, st.turn)) * .95, day * 1.15);
    const pic = (name, z, a, dy) => { const w = bw * z, h = st.bh * z, ey = st.top + pl.eye * st.bh, m = foc / .9; draw(`${kind}-${name}`, `${kind}-${name}-glow`, `${kind}-${name}-depth`, W / 2 - w / 2 + pan * z, ey - pl.eye * h + dy, w, h, TX * m, TY * m, a, day); };
    const wide = 1 + Math.min(.1, st.turn * .06);
    pic('hull', st.zoom * wide, st.hull * st.ok, 0); pic('desk', (1 + (st.zoom - 1) * 1.5) * wide, st.desk * st.ok, (1 - st.desk) * H * .3 + (st.zoom - 1) * H * .25);
    // phím và màn hình bên gắn vào khoang: dịch cùng mặt bàn (cách khoảng 1,7 m)
    kx = TX * foc / 1.7; ky = TY * foc / 1.7; const mv = `${kx.toFixed(1)}px ${ky.toFixed(1)}px`; for (const e of document.querySelectorAll('.lb-main, .lb-home > .card')) e.style.translate = mv;
  }

  function setup() {
    P = { sky: prog(VS, SKY), pic: prog(VS, PIC) };
    quad = gl.createVertexArray(); gl.bindVertexArray(quad); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
    T.none = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, T.none); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    for (const k of ['sky', 'pic']) { const l = gl.getAttribLocation(P[k].p, 'a'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0); }
  }
  const off = () => { cancelAnimationFrame(raf); root.classList.remove('ship'); for (const e of document.querySelectorAll('.lb-main, .lb-home > .card')) e.style.translate = ''; if (cv) cv.remove(); cv = gl = null; };
  function start() {
    if (cv) return true;
    try {
      cv = document.createElement('canvas'); cv.id = 'ship'; cv.setAttribute('aria-hidden', 'true');
      gl = cv.getContext('webgl2', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' }); if (!gl) throw new Error('webgl2');
      setup();
    } catch (e) { off(); return false; }
    document.body.prepend(cv); root.classList.add('ship');
    cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); ready = false; kind = need = ''; T = {}; off(); });
    raf = requestAnimationFrame(frame);
    Promise.all([tex('day'), tex('night'), tex('cloud'), tex('station'), plates()]).then(() => { ready = true; }).catch(() => { if (cv) off(); });
    addEventListener('resize', () => { if (cv) plates().catch(() => {}); });
    if (matchMedia('(hover: hover)').matches) addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; } }, { passive: true });
    // nghiêng máy để nhìn quanh khoang (Android; iPhone đòi hỏi quyền nên không dùng); mốc là tư thế cầm quen tay, tự về giữa dần
    let b0 = null, g0 = null; const lim = (x) => Math.max(-1, Math.min(1, x));
    if (window.DeviceOrientationEvent && !DeviceOrientationEvent.requestPermission) addEventListener('deviceorientation', (e) => { if (e.gamma == null || Math.abs(e.beta) > 80) return; if (g0 == null) { g0 = e.gamma; b0 = e.beta; } g0 += (e.gamma - g0) * .004; b0 += (e.beta - b0) * .004; mx = lim((e.gamma - g0) / 18); my = lim((e.beta - b0) / 18); });
    return true;
  }
  return { start, step: (n) => { trip = n; }, get on() { return !!cv; }, get info() { return { ready, kind, scale, w: cv && cv.width }; } };
})();
