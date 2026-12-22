/* Khoang lái du thuyền không gian của /choi 2.0 (người dùng 2026-12-22: "không bị gò bó, không gian hẹp", "art 3D… siêu máy tính có bảng điều khiển",
   "màn hình tổng tương lai như điện ảnh vũ trụ, du thuyền không gian").
   Một khung WebGL2 duy nhất nằm sau mọi trang, sống suốt phiên chơi nên sảnh, tấm chọn cấp, ván chơi và kết quả là cùng một không gian:
   - Trái Đất: ảnh vệ tinh NASA vùng Đông Á (ngày, đèn đêm, mây), nhìn từ quỹ đạo về phía Đài Loan lúc bình minh.
   - Vỏ khoang + bàn điều khiển: dựng và dò tia bằng Blender (tools/ship/bridge.py), đèn viền là lớp riêng nên đổi theo màu bậc hạng.
   - Chữ nổi: khối 3D đùn từ nét chữ, viết ra theo đúng thứ tự nét.
   Mỗi khung hình đọc vị trí các ô trên trang rồi trượt tới đó, nên cuộn, vuốt, đổi cỡ màn hình không cần báo riêng.
   Máy không có WebGL2 hoặc tải ảnh lỗi: giữ nền chân trời CSS (Lobby.dawn). */
window.Ship = (() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)');
  const VER = '?v=' + ((window.GAME_SITE || {}).ver || ''), DIR = ((window.GAME_SITE || {}).base || '') + 'ship/';
  // tỉ lệ trong ảnh dựng: rộng/cao, tầm mắt, mép xa và mép gần của mặt kính bàn điều khiển, vòng chiếu chữ (theo tools/ship/bridge.py)
  const PLATE = { pc: { ar: 1.6, eye: .463, far: .688, near: .953, pro: .654 }, ph: { ar: .5, eye: .4545, far: .594, near: .926, pro: .572 } };

  const VS = `#version 300 es
in vec2 a; uniform vec4 box; uniform vec2 view; out vec2 uv; out vec2 px;
void main(){ uv = a; px = box.xy + a * box.zw; gl_Position = vec4(px.x / view.x * 2. - 1., 1. - px.y / view.y * 2., 0., 1.); }`;
  const SKY = `#version 300 es
precision highp float; in vec2 px; out vec4 o;
uniform vec2 h, view; uniform float f, sun, t, dim, hush; uniform vec2 sunPx; uniform vec3 X, Y, F, C, tier; uniform sampler2D day, night, cloud; uniform float ready;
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
    vec2 e = smoothstep(vec2(0.), vec2(.05), uv) * smoothstep(vec2(1.), vec2(.95), uv); float in_ = e.x * e.y;
    float nl = dot(n, L), dayl = smoothstep(-.02, .3, nl), nite = 1. - smoothstep(-.05, .16, nl), graze = pow(1. - max(dot(n, -d), 0.), 6.);
    vec3 g = pow(texture(day, uv).rgb, vec3(2.2)) * in_ + vec3(.002, .006, .018) * (1. - in_);
    float cl = texture(cloud, uv + vec2(t * .00012, 0.)).r * in_, sh = texture(cloud, uv + vec2(-.004, .001)).r * in_;
    cl *= .75 + .5 * noise(ll * 7.);
    float li = texture(night, uv).r * in_; li = li * li * 1.5 + li * .2; li = li / (1. + li * 1.3) * hush * mix(.35, 1., smoothstep(.12, .3, -b - sqrt(disc)));
    li *= .9 + .2 * noise(ll * 40. + t * .6);
    vec3 warm = mix(vec3(1., .42, .16), vec3(1., .86, .7), smoothstep(0., .35, nl));
    col = g * (dayl * warm * 2.2 * (1. - .6 * sh) + vec3(.05, .075, .13));
    col += vec3(1., .62, .27) * li * (1. - .75 * cl) * nite * 1.9;
    col = mix(col, vec3(.95) * (dayl * warm * 1.5 + vec3(.018, .028, .052) + vec3(.4, .2, .09) * li * nite), cl * .82);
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
precision mediump float; in vec2 uv; out vec4 o; uniform sampler2D base, glow; uniform vec3 tier; uniform float al, day, lamp;
void main(){ vec4 b = texture(base, uv); float g = texture(glow, uv).r; g = g * g * (1.5 - .5 * g); vec3 c = b.rgb * day + (tier * g + vec3(g * g * .4)) * lamp * b.a; o = vec4(c, b.a) * al; }`;
  const BEAM = `#version 300 es
precision mediump float; in vec2 uv; out vec4 o; uniform vec3 tier; uniform float al, t;
void main(){ float y = 1. - uv.y, w = mix(.10, .5, y), x = abs(uv.x - .5) / w; float k = smoothstep(1., .55, x) * (.35 + .65 * smoothstep(.55, 1., x)) * pow(1. - y, 1.4);
  k *= .82 + .18 * sin(uv.y * 90. + t * 2.); o = vec4(tier * k * al, 0.); }`;
  const GV = `#version 300 es
in vec3 p; in vec3 n; in float s; uniform vec4 at; uniform vec2 view, rot; out vec3 N, P; out float S;
void main(){ float a = cos(rot.x), b = sin(rot.x), c = cos(rot.y), d = sin(rot.y);
  mat3 m = mat3(a, 0., -b, 0., 1., 0., b, 0., a); m = mat3(1., 0., 0., 0., c, d, 0., -d, c) * m;
  vec3 q = m * p; N = m * n; P = q; S = s; float w = 1. - q.z / 3.4; vec2 px = at.xy + vec2(q.x, -q.y) * at.z / w;
  gl_Position = vec4((px.x / view.x * 2. - 1.) * w, (1. - px.y / view.y * 2.) * w, -q.z * .5 * w, w); }`;
  const GF = `#version 300 es
precision highp float; in vec3 N, P; in float S; out vec4 o; uniform vec3 lt, gm, hi; uniform float ink, al, t, sun;
vec3 env(vec3 r){ float y = r.y; vec3 c = mix(vec3(.012, .02, .05), gm * gm * .22, smoothstep(.1, 1., y));
  c += vec3(1., .66, .36) * (.5 + .9 * sun) * exp(-pow((y + .06) / .13, 2.)) * (.4 + .6 * smoothstep(-.4, -1., r.z) + .25);
  c += vec3(.10, .24, .55) * exp(-pow((y + .42) / .28, 2.)) * .5; c += gm * gm * 1.1 * exp(-pow((y + .92) / .2, 2.));
  c += vec3(1.) * smoothstep(.985, 1., dot(r, normalize(vec3(-.5, .72, .48)))) * 5. + vec3(1.) * .55 * smoothstep(.8, 1., dot(r, normalize(vec3(.7, .5, .55)))); return c; }
void main(){ if (S > ink) discard; vec3 n = normalize(N), v = normalize(vec3(-P.xy * .3, 1.)), r = reflect(-v, n); float fr = pow(1. - max(dot(n, v), 0.), 3.);
  vec3 base = mix(gm, hi, .3 + .45 * P.y); vec3 c = base * base * (.16 + .55 * max(dot(n, normalize(vec3(-.35, .65, .7))), 0.)); c += env(r) * mix(vec3(.5), vec3(1.), fr) * mix(lt, vec3(1.), .5);
  float hot = smoothstep(.055, 0., ink - S); c += (hi * 1.6 + 1.2) * hot; c += lt * fr * .5;
  c = (c * (2.51 * c + .03)) / (c * (2.43 * c + .59) + .14); o = vec4(pow(clamp(c, 0., 1.), vec3(1. / 2.2)), 1.) * al; }`;

  let cv, gl, P = {}, T = {}, quad, need = 0, scale = 1, W = 1, H = 1, raf = 0, last = 0, clock = 0, slow = 0, crawl = 0, seen = 0, ready = false, kind = '';
  const st = { hx: 0, hy: 0, f: 800, sx: 0, sy: 0, zoom: 1, hull: 0, desk: 0, top: 0, bh: 900, sun: .3, dim: 0, hush: 1, turn: 0, trip: 0, gl: 0, rx: 0, ry: 0, ok: 0 };
  let force = false; try { force = localStorage['choi.3d'] === '1'; } catch (e) { /* bỏ qua */ }
  let first = true, mx = 0, my = 0, trip = 0, G = null, gAt = 0;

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
    try { await Promise.all(['hull', 'desk'].flatMap((x) => [tex(`${k}-${x}`), tex(`${k}-${x}-glow`)])); if (need === k) kind = k; } catch (e) { need = ''; if (!kind) throw e; }
  }

  /* ---------- chữ 3D: đùn từ đường viền từng nét ---------- */
  function outline(d) {
    const q = d.match(/[MQLCZ]|-?[\d.]+/g), out = []; let i = 0, x = 0, y = 0, c = '';
    const num = () => +q[i++], put = (a, b) => { const l = out[out.length - 1]; if (!l || Math.hypot(l[0] - a, l[1] - b) > 3) out.push([a, b]); };
    while (i < q.length) {
      if (/[A-Z]/.test(q[i])) c = q[i++]; if (c === 'Z') break;
      if (c === 'M' || c === 'L') { x = num(); y = num(); put(x, y); }
      else if (c === 'Q') { const a = num(), b = num(), u = num(), v = num(); for (let k = 1; k <= 4; k++) { const s = k / 4, r = 1 - s; put(r * r * x + 2 * r * s * a + s * s * u, r * r * y + 2 * r * s * b + s * s * v); } x = u; y = v; }
      else { const a = num(), b = num(), e = num(), g = num(), u = num(), v = num(); for (let k = 1; k <= 5; k++) { const s = k / 5, r = 1 - s; put(r * r * r * x + 3 * r * r * s * a + 3 * r * s * s * e + s * s * s * u, r * r * r * y + 3 * r * r * s * b + 3 * r * s * s * g + s * s * s * v); } x = u; y = v; }
    }
    const a = out[0], z = out[out.length - 1]; if (out.length > 3 && Math.hypot(a[0] - z[0], a[1] - z[1]) < 4) out.pop();
    let ar = 0; out.forEach((p, k) => { const n = out[(k + 1) % out.length]; ar += p[0] * n[1] - n[0] * p[1]; });
    return ar < 0 ? out.reverse() : out;
  }
  function ears(p) { // cắt tai: nét chữ chỉ vài chục điểm nên cách đơn giản là đủ
    const ix = p.map((_, i) => i), t = [], cr = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); let g = 0;
    while (ix.length > 3 && g++ < 4000) {
      let cut = -1;
      for (let i = 0; i < ix.length && cut < 0; i++) {
        const A = p[ix[(i || ix.length) - 1]], B = p[ix[i]], C = p[ix[(i + 1) % ix.length]]; if (cr(A, B, C) <= 0) continue;
        if (!ix.some((k) => { const q = p[k]; return q !== A && q !== B && q !== C && cr(A, B, q) >= 0 && cr(B, C, q) >= 0 && cr(C, A, q) >= 0; })) cut = i;
      }
      if (cut < 0) cut = 0;
      t.push(ix[(cut || ix.length) - 1], ix[cut], ix[(cut + 1) % ix.length]); ix.splice(cut, 1);
    }
    t.push(...ix); return t;
  }
  // cạnh vát: thu đường viền vào trong, chỗ nét mảnh thì thu ít lại để hai bên không lấn nhau (chữ phải đúng hình)
  function bevel(p, nr, B) {
    const n = p.length;
    return p.map((q, i) => {
      const dx = -nr[i][0], dy = -nr[i][1]; let w = 1e9;
      for (let j = 0; j < n; j++) { const k = (j + 1) % n; if (j === i || k === i) continue; const a = p[j], ex = p[k][0] - a[0], ey = p[k][1] - a[1], m = dx * ey - dy * ex; if (Math.abs(m) < 1e-6) continue;
        const t = ((a[0] - q[0]) * ey - (a[1] - q[1]) * ex) / m, u = ((a[0] - q[0]) * dy - (a[1] - q[1]) * dx) / m; if (t > 1e-3 && t < w && u >= 0 && u <= 1) w = t; }
      const b = Math.min(B, w * .36); return [q[0] + dx * b, q[1] + dy * b];
    });
  }
  function build(strokes) {
    const V = [], N = strokes.length, D = 62, B = 13, k = 1 / 512;
    strokes.forEach(([o, m], si) => {
      const p = outline(o), n = p.length, mq = (m.match(/-?[\d.]+/g) || []).map(Number), md = []; for (let i = 0; i + 1 < mq.length; i += 2) md.push([mq[i], mq[i + 1]]);
      const len = [0]; for (let i = 1; i < md.length; i++) len.push(len[i - 1] + Math.hypot(md[i][0] - md[i - 1][0], md[i][1] - md[i - 1][1]));
      const along = (q) => { let b = 1e9, r = 0; for (let i = 1; i < md.length; i++) { const a = md[i - 1], c = md[i], l = len[i] - len[i - 1] || 1, u = Math.max(0, Math.min(1, ((q[0] - a[0]) * (c[0] - a[0]) + (q[1] - a[1]) * (c[1] - a[1])) / (l * l))), e = Math.hypot(q[0] - a[0] - u * (c[0] - a[0]), q[1] - a[1] - u * (c[1] - a[1])); if (e < b) { b = e; r = len[i - 1] + u * l; } } return r / (len[len.length - 1] || 1); };
      const nr = p.map((q, i) => { const a = p[(i || n) - 1], c = p[(i + 1) % n], u = Math.hypot(q[0] - a[0], q[1] - a[1]) || 1, v = Math.hypot(c[0] - q[0], c[1] - q[1]) || 1; const x = (q[1] - a[1]) / u + (c[1] - q[1]) / v, y = -(q[0] - a[0]) / u - (c[0] - q[0]) / v, l = Math.hypot(x, y) || 1; return [x / l, y / l]; });
      const inn = bevel(p, nr, B), S = p.map((q) => (si + along(q) * .98) / N);
      const put = (q, z, nx, ny, nz, i) => V.push((q[0] - 512) * k, (q[1] - 388) * k, z * k, nx, ny, nz, S[i]);
      const tri = ears(p); // cắt theo đường viền gốc: đường đã thu vào có thể tự cắt ở đầu nét nhọn
      for (let i = 0; i < tri.length; i++) put(inn[tri[i]], D, 0, 0, 1, tri[i]);
      for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = nr[i], b = nr[j], r = .72;
        const ring = (P1, z1, w1, P2, z2, w2) => { const e = (Q, z, q, i_, w) => put(Q[i_], z, q[0] * (1 - w), q[1] * (1 - w), w, i_); e(P1, z1, a, i, w1); e(P1, z1, b, j, w1); e(P2, z2, b, j, w2); e(P1, z1, a, i, w1); e(P2, z2, b, j, w2); e(P2, z2, a, i, w2); };
        ring(p, D - B, .3, inn, D, r); ring(p, -D, 0, p, D - B, 0); }
    });
    return new Float32Array(V);
  }
  function glyph(strokes) {
    if (!gl) return; if (G) { gl.deleteBuffer(G.b); gl.deleteVertexArray(G.v); G = null; } if (!strokes) return;
    const d = build(strokes), v = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
    [['p', 3, 0], ['n', 3, 12], ['s', 1, 24]].forEach(([k, c, o]) => { const l = gl.getAttribLocation(P.glyph.p, k); if (l < 0) return; gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, c, gl.FLOAT, false, 28, o); });
    gl.bindVertexArray(null); G = { v, b, n: d.length / 7, ms: Math.min(1300, 420 + strokes.length * 90) }; gAt = performance.now();
  }

  /* ---------- đọc trang: đang ở đâu trong khoang ---------- */
  function goal() {
    const full = $('.gm-full'), v2 = full && $('.dawn.play', full), home = $('.lb-home'), sheet = $('#gsheet:not(.out)'), pl = PLATE[kind || want()];
    if (full && !v2) return null; // trò chưa đổi sang bản mới có cảnh nền riêng phủ kín
    const g = { hull: 1, desk: 1, zoom: 1, dim: 1, hush: 1, turn: 0, f: H * .95, gl: 0 };
    const keys = !full && home && $('.lb-grid', home), gy = $('.st-glyph');
    let top = H * .72, bot = H; if (keys) { const r = keys.getBoundingClientRect(); top = r.top - 14; bot = Math.max(H, r.top + H * .3); }
    g.bh = Math.max(W / pl.ar * 1.02, (bot - top) / (1 - pl.far), top / pl.far); g.top = top - pl.far * g.bh;
    g.hx = W / 2; g.hy = g.top + g.bh * (pl.eye - .015);
    const low = $('.dawn.low'), sunEl = $('.dawn'); g.sun = sunEl ? parseFloat(sunEl.style.getPropertyValue('--sun')) : .5; if (isNaN(g.sun)) g.sun = 1;
    if (v2) { g.hull = 0; g.desk = 0; g.zoom = 2.6; g.f = H * 1.05; g.hx = parseFloat(v2.style.getPropertyValue('--hx')) || W / 2; g.hy = parseFloat(v2.style.getPropertyValue('--hy')) || H * .4; g.sx = g.hx; g.sy = g.hy - H * .045 * g.sun; if ($('.ls-stage:is(.ok, .bad)', full)) g.hush = .3; return g; }
    if (home) {
      const r = gy && gy.offsetWidth ? gy.getBoundingClientRect() : null;
      if (r) { g.gl = 1; g.gx = r.left + r.width / 2; g.gy = r.top + r.height / 2; g.gs = r.width / 2; g.hy = Math.min(g.hy, r.top + r.height * .86 + scrollY * .5); g.drag = (g.gx - W / 2) / W; }
      if (sheet) { g.zoom = 1.12; g.dim = .5; g.gl = 0; }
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
    const moving = Math.abs(g.zoom - st.zoom) > .004 || Math.abs(g.hy - st.hy) > 1 || Math.abs(g.turn - st.turn) > .01 || Math.abs(g.drag || 0) > .002 || now - gAt < 1700;
    if (gap < (calm ? 240 : moving ? 0 : 30)) return;
    last = now; const dt = Math.min(.1, gap / 1000); if (!calm) clock += dt;
    // máy yếu: hạ dần độ nét của cảnh nền, chữ và nút của trang không đổi; đã hạ hết mà vẫn dưới 14 khung/giây thì về nền CSS
    if (moving && ready) { seen++; if (gap > 34) slow++; if (gap > 70) crawl++; if (seen >= 30) { if (scale <= .5 && crawl > 20 && !force) { off(); return; } if (slow > 17 && scale > .5) scale = Math.max(.5, scale * .7); seen = slow = crawl = 0; } }
    size(); colours();
    const k = (r) => (first || calm ? 1 : 1 - Math.exp(-dt * r));
    for (const n of ['hx', 'hy', 'sx', 'sy', 'f']) st[n] += (g[n] - st[n]) * k(5); 
    if (g.hull || first) for (const n of ['top', 'bh']) st[n] += (g[n] - st[n]) * (Math.abs(g[n] - st[n]) > 90 ? k(7) : 1); // cuộn trang: bàn điều khiển bám sát phím
    st.zoom += (g.zoom - st.zoom) * k(g.zoom > 2 ? 2.4 : 4.2); st.hull += (g.hull - st.hull) * k(g.hull ? 3 : 3.4); st.desk += (g.desk - st.desk) * k(g.desk ? 3.6 : 5);
    for (const n of ['sun', 'dim', 'hush']) st[n] += (g[n] - st[n]) * k(n === 'sun' ? 1.6 : 5); st.turn += (g.turn - st.turn) * k(4.5); st.trip += (trip - st.trip) * k(1.1); st.gl += (g.gl - st.gl) * k(g.gl ? 6 : 12);
    st.rx += (mx - st.rx) * k(3); st.ry += (my - st.ry) * k(3); if (g.gs) Object.assign(st, { gx: g.gx, gy: g.gy, gs: g.gs, drag: g.drag }); if (ready) st.ok += (1 - st.ok) * k(2.2); first = false;

    // chỗ đứng trên quỹ đạo: phía tây Đài Loan, nhìn về hướng mặt trời mọc; mỗi câu đúng bay tới thêm một đoạn
    const lon = (112.4 + Math.min(5, st.trip * .3) + Math.sin(clock * .012) * .8) / 57.29578, lat = (18.2 + Math.min(2, st.trip * .12)) / 57.29578, az = (57 + st.rx * 1.6 + (st.turn * 9)) / 57.29578, alt = .098;
    const U = [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)], E = [Math.cos(lon), 0, -Math.sin(lon)], Nn = v3(U, E).map((x) => x), dip = Math.acos(1 / (1 + alt));
    const hz = E.map((e, i) => e * Math.sin(az) + Nn[i] * Math.cos(az)), F = hz.map((e, i) => e * Math.cos(dip) - U[i] * Math.sin(dip)), Y = hz.map((e, i) => e * Math.sin(dip) + U[i] * Math.cos(dip)), X = v3(F, Y);
    gl.viewport(0, 0, cv.width, cv.height); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.bindVertexArray(quad);
    let p = P.sky; gl.useProgram(p.p); box(p, 0, 0, W, H); const pan = -st.turn * W * .05;
    gl.uniform2f(p.u.h, st.hx + pan * .4, st.hy); gl.uniform1f(p.u.f, st.f * (1 + (st.zoom - 1) * .12)); gl.uniform1f(p.u.sun, st.sun); gl.uniform1f(p.u.t, clock); gl.uniform1f(p.u.dim, st.dim); gl.uniform1f(p.u.hush, st.hush); gl.uniform1f(p.u.ready, st.ok);
    gl.uniform2f(p.u.sunPx, st.sx + pan * .4, st.sy); gl.uniform3fv(p.u.X, X); gl.uniform3fv(p.u.Y, Y); gl.uniform3fv(p.u.F, F); gl.uniform3fv(p.u.C, U.map((x) => x * (1 + alt))); gl.uniform3fv(p.u.tier, pal.gm);
    if (ready) { bind(p, 'day', 'day', 0); bind(p, 'night', 'night', 1); bind(p, 'cloud', 'cloud', 2); } gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (!ready || !kind) return;
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); const pl = PLATE[kind], bw = st.bh * pl.ar, lamp = (.86 + .06 * Math.sin(clock * .9)) * (.2 + .8 * st.dim), day = (.5 + .5 * st.sun) * (.16 + .84 * st.dim);
    const pic = (name, z, a, dx, dy) => { if (a < .01) return; const w = bw * z, h = st.bh * z, ey = st.top + pl.eye * st.bh; p = P.pic; gl.useProgram(p.p); box(p, W / 2 - w / 2 + pan * z + dx, ey - pl.eye * h + dy, w, h);
      bind(p, 'base', `${kind}-${name}`, 0); bind(p, 'glow', `${kind}-${name}-glow`, 1); gl.uniform3fv(p.u.tier, pal.gm); gl.uniform1f(p.u.al, a); gl.uniform1f(p.u.day, day); gl.uniform1f(p.u.lamp, lamp); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
    const dr = (st.drag || 0) * W * .05; const wide = 1 + Math.min(.1, st.turn * .06);
    pic('hull', st.zoom * wide, st.hull * st.ok, -st.rx * 5 + dr, -st.ry * 3); pic('desk', (1 + (st.zoom - 1) * 1.5) * wide, st.desk * st.ok, -st.rx * 12 + dr * 1.6, -st.ry * 5 + (1 - st.desk) * H * .3 + (st.zoom - 1) * H * .25);
    if (st.gl > .01 && st.gs) {
      const py = st.top + pl.pro * st.bh, bx = st.gs * 2.3; p = P.beam; gl.useProgram(p.p); gl.blendFunc(gl.ONE, gl.ONE); box(p, st.gx - bx / 2, st.gy + st.gs * .2, bx, Math.max(40, py - st.gy - st.gs * .2)); gl.uniform3fv(p.u.tier, pal.gm); gl.uniform1f(p.u.al, .2 * st.gl); gl.uniform1f(p.u.t, clock); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (G) { p = P.glyph; gl.useProgram(p.p); gl.enable(gl.DEPTH_TEST); gl.clear(gl.DEPTH_BUFFER_BIT); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.bindVertexArray(G.v);
        gl.uniform4f(p.u.at, st.gx, st.gy + (calm ? 0 : Math.sin(clock * .8) * 3), st.gs, 0); gl.uniform2f(p.u.view, W, H); gl.uniform2f(p.u.rot, (calm ? -.22 : Math.sin(clock * .42) * .3) + st.rx * .35 - (st.drag || 0) * 1.8, .06 + st.ry * .12);
        for (const n of ['lt', 'gm', 'hi']) gl.uniform3fv(p.u[n], pal[n]); gl.uniform1f(p.u.ink, calm ? 2 : Math.max(0, (now - gAt) / G.ms) * 1.06); gl.uniform1f(p.u.al, st.gl * Math.max(0, 1 - Math.abs(st.drag || 0) * 1.6)); gl.uniform1f(p.u.sun, st.sun); gl.drawArrays(gl.TRIANGLES, 0, G.n); gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(quad); }
    }
  }

  function setup() {
    P = { sky: prog(VS, SKY), pic: prog(VS, PIC), beam: prog(VS, BEAM), glyph: prog(GV, GF) };
    quad = gl.createVertexArray(); gl.bindVertexArray(quad); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
    for (const k of ['sky', 'pic', 'beam']) { const l = gl.getAttribLocation(P[k].p, 'a'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0); }
  }
  const off = () => { cancelAnimationFrame(raf); root.classList.remove('ship'); if (cv) cv.remove(); cv = gl = null; };
  function start() {
    if (cv) return true;
    try {
      cv = document.createElement('canvas'); cv.id = 'ship'; cv.setAttribute('aria-hidden', 'true');
      gl = cv.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'low-power' }); if (!gl) throw new Error('webgl2');
      setup();
    } catch (e) { off(); return false; }
    document.body.prepend(cv); root.classList.add('ship');
    cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); ready = false; kind = need = ''; T = {}; G = null; off(); });
    raf = requestAnimationFrame(frame);
    Promise.all([tex('day'), tex('night'), tex('cloud'), plates()]).then(() => { ready = true; }).catch(() => { if (cv) off(); });
    addEventListener('resize', () => { if (cv) plates().catch(() => {}); });
    if (matchMedia('(hover: hover)').matches) addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; } }, { passive: true });
    return true;
  }
  return { start, glyph, step: (n) => { trip = n; }, get on() { return !!cv; }, get info() { return { ready, kind, scale, w: cv && cv.width }; } };
})();
