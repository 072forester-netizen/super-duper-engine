"""Khoang lái du thuyền không gian cho /choi: dựng bằng Blender (bpy), dò tia bằng Cycles.
python bridge.py <pc|ph> <hull|desk> <base|glow|depth> <tỉ lệ %> <số mẫu> <ra.png>
hull = khung kính, trần, bệ cửa; desk = bàn điều khiển. base = nắng + ánh Trái Đất + đèn khoang; glow = chỉ đèn viền (trắng, web nhân với màu bậc hạng).
depth = độ gần (0,9 m / khoảng cách) để web xê dịch từng điểm theo góc nhìn."""
import bpy, sys, math, random
from math import sin, cos, radians, tan, pi
kind, layer, pas, pct, spp, out = sys.argv[1:7]; pct = int(pct); spp = int(spp)
PH = kind == 'ph'
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene

# ---------- vật liệu ----------
def mat(name, col, rough=.4, metal=0, coat=0, emit=None, es=0, bump=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = .06
    if emit: b.inputs['Emission Color'].default_value = (*emit, 1); b.inputs['Emission Strength'].default_value = es
    return m
GLOW = pas == 'glow'
pearl = mat('pearl', (.30, .315, .35), .3, .15, .7)
graph = mat('graph', (.022, .026, .034), .38, .2, .3)
soft = mat('soft', (.05, .056, .07), .7)
champ = mat('champ', (.86, .66, .43), .2, 1)
steel = mat('steel', (.55, .58, .62), .22, 1)
glass = mat('glass', (.004, .006, .010), .26, 0, 0)
knob = mat('knob', (.03, .032, .038), .28, .6, .4)
wood = mat('wood', (.16, .07, .03), .3, 0, .8)
nt = wood.node_tree; tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping'); ns = nt.nodes.new('ShaderNodeTexNoise'); cr = nt.nodes.new('ShaderNodeValToRGB')
mp.inputs['Scale'].default_value = (.5, .5, 26); ns.inputs['Scale'].default_value = 2.2; ns.inputs['Detail'].default_value = 8; ns.inputs['Distortion'].default_value = .5
cr.color_ramp.elements[0].position = .3; cr.color_ramp.elements[0].color = (.045, .017, .008, 1); cr.color_ramp.elements[1].position = .75; cr.color_ramp.elements[1].color = (.27, .12, .05, 1)
nt.links.new(tc.outputs['Object'], mp.inputs[0]); nt.links.new(mp.outputs[0], ns.inputs['Vector']); nt.links.new(ns.outputs['Fac'] if 'Fac' in ns.outputs else ns.outputs[0], cr.inputs[0]); nt.links.new(cr.outputs[0], nt.nodes['Principled BSDF'].inputs['Base Color'])
line = mat('line', (0, 0, 0), .5, 0, 0, (1, 1, 1), 9 if GLOW else 0)          # đèn viền theo màu bậc
faint = mat('faint', (0, 0, 0), .5, 0, 0, (1, 1, 1), 1.1 if GLOW else 0)        # hình trên màn hình
warm = mat('warm', (0, 0, 0), .5, 0, 0, (1, .78, .52), 0 if GLOW else 16)      # đèn khoang
led = mat('led', (0, 0, 0), .5, 0, 0, (1, .62, .3), 0 if GLOW else 5)

# ---------- hình khối ----------
def rnd(p, r, k=5):
    """bo tròn các góc của một mặt cắt"""
    o = []; n = len(p)
    for i in range(n):
        a, b, c = p[i - 1], p[i], p[(i + 1) % n]
        la = math.dist(a, b); lc = math.dist(c, b); q = min(r, la * .45, lc * .45)
        s = (b[0] + (a[0] - b[0]) * q / la, b[1] + (a[1] - b[1]) * q / la); e = (b[0] + (c[0] - b[0]) * q / lc, b[1] + (c[1] - b[1]) * q / lc)
        for j in range(k + 1):
            t = j / k; o.append(((1 - t) ** 2 * s[0] + 2 * t * (1 - t) * b[0] + t * t * e[0], (1 - t) ** 2 * s[1] + 2 * t * (1 - t) * b[1] + t * t * e[1]))
    return o
def add(name, V, F, m, smooth=True):
    me = bpy.data.meshes.new(name); me.from_pydata(V, [], F); me.update(); me.validate()
    ob = bpy.data.objects.new(name, me); S.collection.objects.link(ob); me.materials.append(m)
    if smooth:
        for p in me.polygons: p.use_smooth = True
    return ob
def pol(r, a, z): return (r * sin(radians(a)), r * cos(radians(a)), z)
def band(name, prof, m, a0=-100, a1=100, n=160, r=.02, dz=None):
    """quét mặt cắt (r, z) theo cung tròn"""
    P = rnd(prof, r) if r else prof; k = len(P); V = []; F = []
    for i in range(n + 1):
        a = a0 + (a1 - a0) * i / n; d = dz(a) if dz else 0
        V += [pol(x, a, z + d) for x, z in P]
    for i in range(n):
        for j in range(k): F.append((i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k, (i + 1) * k + j))
    F.append(tuple(range(k))); F.append(tuple(range(n * k, (n + 1) * k))[::-1])
    return add(name, V, F, m)
def beam(name, p0, p1, w0, w1, d, m):
    """thanh kính nghiêng: p = (r, góc, z), w = bề rộng, d = bề dày theo r"""
    sec = rnd([(-.5, 0), (.5, 0), (.36, 1), (-.36, 1)], .12, 4); k = len(sec); V = []; F = []; n = 24
    for i in range(n + 1):
        t = i / n; s = t * t * (3 - 2 * t); r = p0[0] + (p1[0] - p0[0]) * t; a = p0[1] + (p1[1] - p0[1]) * t; z = p0[2] + (p1[2] - p0[2]) * t
        k0 = min(1, w0 / .13) if w0 > .05 else 0; w = w0 + (w1 - w0) * s + k0 * (.22 * (1 - min(1, t / .1)) ** 2 + .3 * (1 - min(1, (1 - t) / .12)) ** 2)
        c = pol(r, a, z); ux, uy = cos(radians(a)), -sin(radians(a)); nx, ny = sin(radians(a)), cos(radians(a))
        V += [(c[0] + ux * u * w + nx * v * d, c[1] + uy * u * w + ny * v * d, z) for u, v in sec]
    for i in range(n):
        for j in range(k): F.append((i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k, (i + 1) * k + j))
    return add(name, V, F, m)
HULL, DESK = [], []

# ---------- vỏ khoang ----------
R = 4.7; TOP = 3.35 if PH else 3.02
def H(o): HULL.append(o); return o
def lift(a): return -.0016 * (abs(a) / 10) ** 3 * 1.0   # trần hạ dần về hai bên
H(band('head', [(R - .45, TOP + .02), (R + .25, TOP - .06), (R + .5, TOP + .5), (R - .5, TOP + .42)], pearl, dz=lift, r=.09))
H(band('headtrim', [(R - .47, TOP + .0), (R - .3, TOP - .012), (R - .3, TOP + .012), (R - .47, TOP + .024)], champ, dz=lift, r=.004))
H(band('headwood', [(R - .74, TOP + .2), (R - .47, TOP + .1), (R - .45, TOP + .4), (R - .74, TOP + .44)], wood, dz=lift, r=.03))
H(band('cove1', [(R - .8, TOP + .3), (R - .76, TOP + .3), (R - .76, TOP + .34), (R - .8, TOP + .34)], line, dz=lift, r=0))
H(band('ring2', [(R - 1.75, TOP + .32), (R - .92, TOP + .2), (R - .88, TOP + .27), (R - .9, TOP + .62), (R - 1.75, TOP + .62)], pearl, dz=lift, r=.05))
H(band('gap2', [(R - 2.0, TOP + .52), (R - 1.7, TOP + .52), (R - 1.7, TOP + .6), (R - 2.0, TOP + .6)], graph, dz=lift, r=0))
H(band('cove2', [(R - 1.86, TOP + .44), (R - 1.82, TOP + .44), (R - 1.82, TOP + .48), (R - 1.86, TOP + .48)], line, dz=lift, r=0))
H(band('ring3', [(R - 3.2, TOP + .46), (R - 1.95, TOP + .34), (R - 1.92, TOP + .4), (R - 1.95, TOP + .7), (R - 3.2, TOP + .7)], graph, dz=lift, r=.04))
H(band('ceil', [(.0, TOP + .75), (R - 3.0, TOP + .6), (R - 3.0, TOP + .8), (0, TOP + .85)], soft, a0=-180, a1=180, r=0))
for a in range(-84, 85, 12):   # đèn rọi trên trần
    x, y, z = pol(R - 1.34, a + 6, TOP + .243 + lift(a + 6)); bpy.ops.mesh.primitive_cylinder_add(radius=.028, depth=.02, location=(x, y, z)); o = bpy.context.object; o.data.materials.append(warm); H(o)
    bpy.ops.mesh.primitive_torus_add(major_radius=.036, minor_radius=.007, location=(x, y, z)); o = bpy.context.object; o.data.materials.append(champ); H(o)
# khớp nối trên trần
for a in range(-90, 91, 9):
    H(beam('seam', (R - 1.74, a, TOP + .33 + lift(a)), (R - .93, a, TOP + .205 + lift(a)), .008, .008, .004, graph))
# bệ cửa
H(band('sill', [(R - .75, .62), (R - .1, .74), (R + .3, .98), (R + .3, .2), (R - .8, .2)], pearl, r=.05))
H(band('silltrim', [(R + .02, .815), (R + .1, .865), (R + .1, .885), (R + .02, .835)], champ, r=.004))
H(band('sillline', [(R - .79, .55), (R - .76, .57), (R - .76, .6), (R - .79, .58)], line, r=0))
H(band('sillwood', [(R - .82, .1), (R - .74, .1), (R - .74, .52), (R - .82, .5)], wood, r=.01))
H(band('floor', [(.2, .0), (R, .0), (R, -.05), (.2, -.05)], graph, r=0))
MUL = [(-12.6, -17.2), (12.6, 17.2), (-50, -56), (50, 56)] if PH else [(-24.5, -31), (24.5, 31), (-60, -66), (60, 66)]
for a0, a1 in MUL:
    H(beam('mul', (R + .16, a0, .84), (R + .1, a1, TOP + .1), .13, .1, -.2, pearl)); s = 1 if a0 > 0 else -1
    H(beam('multrim', (R - .035, a0 - s * .7, .84), (R - .095, a1 - s * .56, TOP + .06), .012, .012, -.012, champ))
    H(beam('mulline', (R + .1, a0 - s * 1.05, .9), (R + .04, a1 - s * .86, TOP + .04), .01, .01, -.01, line))

# ---------- bàn điều khiển ----------
def D(o): DESK.append(o); return o
if PH: r0, z0, r1, z1, wid = .92, .84, 2.2, 1.07, 60
else: r0, z0, r1, z1, wid = 1.36, .885, 2.2, 1.075, 78
def top(r): return z0 + (z1 - z0) * (r - r0) / (r1 - r0)
D(band('desk', [(r0 - .1, z0 - .07), (r0 - .02, z0 - .005), (r1 + .1, z1 + .012), (r1 + .2, z1 - .06), (r1 + .12, .3), (r0 + .1, .3)], pearl, -wid, wid, r=.04))
D(band('pane', [(r0 + .03, top(r0 + .03) + .001), (r1 - .02, top(r1 - .02) + .001), (r1 - .02, top(r1 - .02) + .012), (r0 + .03, top(r0 + .03) + .012)], glass, -wid + 2, wid - 2, r=.004))
D(band('trimF', [(r0 - .012, z0 + .004), (r0 + .022, z0 + .01), (r0 + .022, z0 + .02), (r0 - .012, z0 + .014)], champ, -wid + 1, wid - 1, r=.003))
D(band('trimB', [(r1 - .012, z1 + .006), (r1 + .016, z1 + .012), (r1 + .016, z1 + .024), (r1 - .012, z1 + .018)], champ, -wid + 1, wid - 1, r=.003))
D(band('edge', [(r1 + .04, z1 + .013), (r1 + .062, z1 + .015), (r1 + .062, z1 + .024), (r1 + .04, z1 + .022)], line, -wid + 1, wid - 1, r=0))
D(band('wfront', [(r0 - .108, z0 - .2), (r0 - .06, z0 - .2), (r0 - .06, z0 - .075), (r0 - .108, z0 - .085)], wood, -wid, wid, r=.01))
E = .0135
def onpane(ra, rb, a0, a1, m, h=E, n=18):   # mảnh mỏng nằm trên mặt kính
    return D(band('ink', [(ra, top(ra) + h), (rb, top(rb) + h), (rb, top(rb) + h + .0008), (ra, top(ra) + h + .0008)], m, a0, a1, n, r=0))
KEY = 17 if PH else 34      # nửa góc phần giữa để trống cho các phím của web
# lưới mờ dưới các phím
for r in (r0 + .07, r1 - .07): onpane(r, r + .0016, -KEY, KEY, faint)
# màn hình và núm hai bên
for s in (-1, 1):
    a = KEY + 2.5
    while a < wid - 9:
        w = 11 if PH else 9; A = sorted((s * a, s * (a + w)))
        onpane(r1 - .1 - (r1 - r0) * .42, r1 - .06, A[0], A[1], graph, .012)
        ra, rb = r1 - .1 - (r1 - r0) * .42 + .03, r1 - .09; m = int(a * 7) % 3
        if m == 0:    # sóng âm
            for i in range(26):
                t = i / 25; h = (.15 + .85 * abs(sin(i * .9) * cos(i * .37 + a))) * (rb - ra) * .46; c = (ra + rb) / 2; an = A[0] + .6 + (w - 1.2) * t
                onpane(c - h, c + h, an - .07, an + .07, faint, .0142, 1)
        elif m == 1:  # vòng quỹ đạo
            for k in range(4): onpane(ra + (rb - ra) * k / 3.2, ra + (rb - ra) * k / 3.2 + .0025, A[0] + .6, A[1] - .6, faint, .0142)
            for i in range(9): an = A[0] + .8 + (w - 1.6) * i / 8; onpane(ra, rb - .02, an - .025, an + .025, faint, .0142, 1)
            for i in range(7): an = A[0] + 1.2 + random.random() * (w - 2.4); q = ra + random.random() * (rb - ra) * .8; onpane(q, q + .012, an - .16, an + .16, line, .0146, 2)
        else:         # cột số liệu
            for i in range(11):
                an = A[0] + .9 + (w - 1.8) * i / 10; onpane(ra, ra + (rb - ra) * (.25 + .7 * random.random()), an - .22, an + .22, faint, .0142, 2)
        # núm vặn và phím gạt
        for i in range(4 if not PH else 3):
            an = s * (a + 1.4 + i * (w - 2.8) / (3 if not PH else 2)); q = r0 + (r1 - r0) * .3; x, y, z = pol(q, an, top(q) + .012)
            if (i + m) % 2:
                bpy.ops.mesh.primitive_cylinder_add(radius=.021, depth=.03, vertices=48, location=(x, y, z + .015)); o = bpy.context.object; o.data.materials.append(knob); o.modifiers.new('b', 'BEVEL').width = .004; bpy.ops.object.shade_smooth(); D(o)
                bpy.ops.mesh.primitive_torus_add(major_radius=.0265, minor_radius=.0022, major_segments=64, location=(x, y, z + .002)); o = bpy.context.object; o.data.materials.append(line if i == 1 else champ); D(o)
            else:
                bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z + .004), scale=(.05, .06, .012), rotation=(0, 0, -radians(an))); o = bpy.context.object; o.data.materials.append(steel); o.modifiers.new('b', 'BEVEL').width = .005; D(o)
                bpy.ops.mesh.primitive_cylinder_add(radius=.0055, depth=.06, location=(x, y + .008, z + .034), rotation=(-.45, 0, 0)); o = bpy.context.object; o.data.materials.append(champ); D(o)
        for i in range(8):
            an = s * (a + 1 + i * (w - 2) / 7); q = r0 + (r1 - r0) * .12; x, y, z = pol(q, an, top(q) + .013)
            bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z), scale=(.026, .018, .007), rotation=(0, 0, -radians(an))); o = bpy.context.object; o.data.materials.append(led if random.random() < .3 else knob); o.modifiers.new('b', 'BEVEL').width = .002; D(o)
        a += w + 1.6
# ---------- ánh sáng ----------
if not GLOW:
    l = bpy.data.lights.new('sun', 'SUN'); l.energy = 4.2; l.angle = radians(3); l.color = (1, .74, .48); o = bpy.data.objects.new('sun', l); o.rotation_euler = (radians(-86), 0, radians(4)); S.collection.objects.link(o)
    def area(loc, rot, size, e, c):
        l = bpy.data.lights.new('a', 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y = size; l.energy = e; l.color = c; o = bpy.data.objects.new('a', l); o.location = loc; o.rotation_euler = [radians(x) for x in rot]; o.visible_camera = False; S.collection.objects.link(o)
    area((0, 7.5, -.6), (115, 0, 180), (16, 5), 380, (.36, .58, 1))     # ánh xanh của Trái Đất hắt lên trần
    area((0, 6.4, 1.7), (90, 0, 180), (12, .7), 210, (1, .66, .38))      # dải bình minh
    area((0, -1.4, 3.0), (18, 0, 0), (5, 1.4), 13, (1, .86, .7))         # đèn khoang phía sau
W = bpy.data.worlds.new('w'); S.world = W; W.use_nodes = True; bg = W.node_tree.nodes['Background']
bg.inputs[0].default_value = (.10, .16, .30, 1); bg.inputs[1].default_value = 0 if GLOW else .35

# ---------- máy quay ----------
cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); S.collection.objects.link(co); S.camera = co
co.location = (0, 0, 1.62); co.rotation_euler = (radians(90), 0, 0); cam.sensor_fit = 'HORIZONTAL'; cam.sensor_width = 36; cam.clip_start = .02
if PH: W_, H_, up, dn = 1080, 2160, .80, .96
else: W_, H_, up, dn = 2080, 1300, .50, .58
vt = up + dn; ht = vt * W_ / H_; cam.lens = 36 / ht; cam.shift_y = (up - dn) / 2 / ht
R_ = S.render; R_.resolution_x, R_.resolution_y, R_.resolution_percentage = W_, H_, pct; R_.film_transparent = True
S.render.engine = 'CYCLES'; c = S.cycles; c.device = 'CPU'; c.samples = spp; c.use_adaptive_sampling = True; c.adaptive_threshold = .02; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'
c.max_bounces = 6; c.sample_clamp_indirect = 6; c.film_exposure = 1
hide = DESK if layer == 'hull' else HULL
for o in hide: o.visible_camera = False
S.view_settings.view_transform = 'Standard' if GLOW else 'AgX'
if not GLOW: S.view_settings.look = 'AgX - Medium High Contrast'; S.view_settings.exposure = -.2
R_.image_settings.file_format = 'PNG'; R_.image_settings.color_mode = 'RGBA'; R_.filepath = out
if pas == 'depth':
    m = bpy.data.materials.new('depth'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    cd = nt.nodes.new('ShaderNodeCameraData'); dv = nt.nodes.new('ShaderNodeMath'); dv.operation = 'DIVIDE'; dv.inputs[0].default_value = .9; em = nt.nodes.new('ShaderNodeEmission'); ou = nt.nodes.new('ShaderNodeOutputMaterial')
    nt.links.new(cd.outputs['View Z Depth'], dv.inputs[1]); nt.links.new(dv.outputs[0], em.inputs[0]); nt.links.new(em.outputs[0], ou.inputs[0])
    S.view_layers[0].material_override = m; S.view_settings.view_transform = 'Raw'; S.view_settings.look = 'None'; S.view_settings.exposure = 0; c.use_denoising = False; c.max_bounces = 0
bpy.ops.render.render(write_still=True)
