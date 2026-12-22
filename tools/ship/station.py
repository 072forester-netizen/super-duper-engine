"""Trạm vũ trụ ở xa ngoài cửa kính của /choi: python station.py <tỉ lệ %> <số mẫu> <ra.png>. Nắng từ phía sau, ánh xanh Trái Đất từ dưới."""
import bpy, sys, math, random
from math import sin, cos, pi, radians
pct, spp, out = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]; random.seed(3)
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene
def mat(n, c, r=.4, m=0, e=None, s=0):
    x = bpy.data.materials.new(n); x.use_nodes = True; b = x.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Roughness'].default_value = r; b.inputs['Metallic'].default_value = m
    if e: b.inputs['Emission Color'].default_value = (*e, 1); b.inputs['Emission Strength'].default_value = s
    return x
white = mat('w', (.62, .63, .66), .45, .2); dark = mat('d', (.06, .065, .08), .5, .5); gold = mat('g', (.8, .52, .22), .3, 1); win = mat('l', (0, 0, 0), .5, 0, (1, .78, .5), 9); pan = mat('p', (.015, .03, .10), .18, .5); red = mat('r', (0, 0, 0), .5, 0, (1, .2, .12), 14)
root = bpy.data.objects.new('root', None); S.collection.objects.link(root)
def fin(m, bev=0):
    o = bpy.context.object; o.data.materials.append(m); o.parent = root
    if bev: o.modifiers.new('b', 'BEVEL').width = bev
    return o
def cyl(r, d, loc, rot=(0, 0, 0), m=white, v=64, bev=.03): bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=d, location=loc, rotation=rot, vertices=v); return fin(m, bev)
def cube(sc, loc, rot=(0, 0, 0), m=white, bev=.02): bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot, scale=sc); return fin(m, bev)
# vành ở: các khoang nối nhau, có cửa sổ sáng đèn
N = 40; R = 4
for i in range(N):
    a = 2 * pi * i / N; big = i % 5 == 0
    cube((.62 if big else .5, .64, .62 if big else .46), (R * cos(a), R * sin(a), 0), (0, 0, a), dark if i % 5 == 2 else white, .07)
    if not big:
        for z in (-.09, .09):
            for k in (-.18, 0, .18):
                if random.random() < .72:
                    for s in (-.256, .256): cube((.012, .10, .05), ((R + s) * cos(a) - k * sin(a), (R + s) * sin(a) + k * cos(a), z), (0, 0, a), win, 0)
        cube((.3, .4, .03), (R * cos(a), R * sin(a), .235), (0, 0, a), dark, .01)
bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=.05, major_segments=160, location=(0, 0, .34)); fin(gold)
for i in range(5):
    a = 2 * pi * i / 5; cyl(.13, R - .6, ((R + .3) / 2 * cos(a), (R + .3) / 2 * sin(a), 0), (0, pi / 2, a), white); cyl(.05, R - .6, ((R + .3) / 2 * cos(a), (R + .3) / 2 * sin(a), .24), (0, pi / 2, a), gold, 24, 0)
# trục giữa
for z, r, d, m in [(0, .85, 1.0, white), (.8, .55, .7, dark), (1.45, .7, .5, white), (2.1, .3, .9, white), (-.9, .6, .8, dark), (-1.7, .42, .9, white), (-2.6, .2, 1.0, gold)]: cyl(r, d, (0, 0, z), m=m, bev=.06)
for i in range(18):
    a = 2 * pi * i / 18; cube((.02, .12, .10), (.86 * cos(a), .86 * sin(a), .1), (0, 0, a), win, 0)
    if i % 2: cube((.02, .1, .07), (.71 * cos(a), .71 * sin(a), 1.45), (0, 0, a), win, 0)
cyl(.02, 1.6, (0, 0, 3.2), m=white, v=12, bev=0); bpy.ops.mesh.primitive_uv_sphere_add(radius=.05, location=(0, 0, 4.02)); fin(red)
# cánh pin mặt trời
for s in (-1, 1):
    cyl(.05, 4.4, (s * 2.4, 0, -2.6), (0, pi / 2, 0), dark, 16, 0)
    for k in range(3):
        for t in (-1, 1):
            x = s * (1.5 + k * 1.45); cube((1.3, 2.1, .03), (x, t * 1.25, -2.6), (0, 0, 0), pan, 0)
            for q in range(5): cube((1.3, .015, .036), (x, t * (.25 + q * .5), -2.6), m=gold, bev=0)
root.rotation_euler = (radians(24), radians(-14), radians(20))
l = bpy.data.lights.new('s', 'SUN'); l.energy = 7; l.color = (1, .78, .55); l.angle = .01; o = bpy.data.objects.new('s', l); o.rotation_euler = (radians(-62), radians(-38), 0); S.collection.objects.link(o)
l = bpy.data.lights.new('e', 'AREA'); l.size = 30; l.energy = 2600; l.color = (.32, .55, 1); o = bpy.data.objects.new('e', l); o.location = (0, -4, -14); o.rotation_euler = (radians(164), 0, 0); S.collection.objects.link(o)
W = bpy.data.worlds.new('w'); S.world = W; W.use_nodes = True; W.node_tree.nodes['Background'].inputs[0].default_value = (.05, .08, .16, 1); W.node_tree.nodes['Background'].inputs[1].default_value = .3
cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); S.collection.objects.link(co); S.camera = co; co.location = (0, -26, 0); co.rotation_euler = (radians(90), 0, 0); cam.lens = 72
R_ = S.render; R_.resolution_x, R_.resolution_y, R_.resolution_percentage = 1000, 800, pct; R_.film_transparent = True; R_.engine = 'CYCLES'
c = S.cycles; c.samples = spp; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.max_bounces = 4; S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Medium High Contrast'
R_.image_settings.file_format = 'PNG'; R_.image_settings.color_mode = 'RGBA'; R_.filepath = out; bpy.ops.render.render(write_still=True)
