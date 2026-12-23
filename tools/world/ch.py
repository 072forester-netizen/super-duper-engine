# Dựng nhân vật 3D: python ch.py -- <lin|qing|zhou|he|an> <calm|happy|worry> <rộng px> <số mẫu>; ảnh ra /tmp/w/out (cần bpy 5.2)
import bpy,sys,math,random
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
A=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else sys.argv[1:]
who,mood,W,SM=A[0],A[1],int(A[2]),int(A[3])
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene; C=S.collection
def hx(h):
    h=h.lstrip('#');v=[int(h[i:i+2],16)/255 for i in(0,2,4)]
    return tuple((c/12.92 if c<=.04045 else((c+.055)/1.055)**2.4) for c in v)+(1,)
M={}
def mat(name,col,rough=.5,sss=0,sheen=0,coat=0,metal=0,bump=0,bscale=60,vc=False,emit=0,trans=0):
    if name in M:return M[name]
    m=bpy.data.materials.new(name);m.use_nodes=True;n=m.node_tree;p=n.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value=hx(col);p.inputs['Roughness'].default_value=rough
    if sss:p.inputs['Subsurface Weight'].default_value=sss;p.inputs['Subsurface Radius'].default_value=(.25,.09,.05)
    if sheen:p.inputs['Sheen Weight'].default_value=sheen
    if coat:p.inputs['Coat Weight'].default_value=coat;p.inputs['Coat Roughness'].default_value=.05
    p.inputs['Metallic'].default_value=metal
    if trans:p.inputs['Transmission Weight'].default_value=trans
    if emit:p.inputs['Emission Color'].default_value=hx(col);p.inputs['Emission Strength'].default_value=emit
    if vc:
        a=n.nodes.new('ShaderNodeVertexColor');a.layer_name='Col';n.links.new(a.outputs[0],p.inputs['Base Color'])
    if bump:
        t=n.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=bscale;b=n.nodes.new('ShaderNodeBump');b.inputs['Strength'].default_value=bump;b.inputs['Distance'].default_value=.02
        n.links.new(t.outputs[0],b.inputs['Height']);n.links.new(b.outputs[0],p.inputs['Normal'])
    M[name]=m;return m
def obj(me,m,sub=0,solid=0,loc=(0,0,0)):
    o=bpy.data.objects.new('o',me);C.objects.link(o);o.location=loc
    if m:me.materials.append(m)
    for p in getattr(me,'polygons',[]):p.use_smooth=True
    if solid:d=o.modifiers.new('s','SOLIDIFY');d.thickness=solid;d.offset=1
    if sub:d=o.modifiers.new('u','SUBSURF');d.levels=d.render_levels=sub
    return o
def ico(sub=4):
    import bmesh
    b=bmesh.new();bmesh.ops.create_icosphere(b,subdivisions=sub,radius=1);me=bpy.data.meshes.new('i');b.to_mesh(me);b.free();return me
def ball(loc,sc,m,rot=(0,0,0),sub=3):
    me=ico(sub);o=obj(me,m,1,loc=loc);o.scale=sc if hasattr(sc,'__len__') else(sc,)*3;o.rotation_euler=rot;return o
def tube(pts,r,m,taper=None,cyc=False):
    cu=bpy.data.curves.new('c','CURVE');cu.dimensions='3D';cu.bevel_depth=r;cu.bevel_resolution=6;cu.resolution_u=14;cu.use_fill_caps=True
    s=cu.splines.new('BEZIER');s.bezier_points.add(len(pts)-1)
    for i,p in enumerate(pts):
        b=s.bezier_points[i];b.co=p;b.handle_left_type=b.handle_right_type='AUTO';b.radius=taper[i] if taper else 1
    s.use_cyclic_u=cyc;cu.materials.append(m);o=bpy.data.objects.new('t',cu);C.objects.link(o);return o
def lathe(prof,m,sx=1,sy=.7,sub=2,seg=40,loc=(0,0,0),solid=0):
    v=[];f=[]
    for z,r in prof:
        for k in range(seg):
            a=2*math.pi*k/seg;c,s=math.cos(a),math.sin(a)
            v.append((sx*r*math.copysign(abs(c)**.85,c),sy*r*math.copysign(abs(s)**.85,s),z))
    for i in range(len(prof)-1):
        for k in range(seg):f.append((i*seg+k,i*seg+(k+1)%seg,(i+1)*seg+(k+1)%seg,(i+1)*seg+k))
    me=bpy.data.meshes.new('l');me.from_pydata(v,[],f);me.update();return obj(me,m,sub,solid,loc)
def deform(p):
    x,y,z=p
    if z<0:
        k=(-z)**1.6;x*=1-.2*k;y*=1-.08*k
    x*=1+.05*math.exp(-((z+.35)/.3)**2);z*=1.03
    if y<0:y*=.93
    return(x,y,z)
# ---------- nhan vat
P={
'lin':dict(skin='#eebd98',hair='#4a3732',top='#b8405e',brow='#4a3732',bw=.030),
'qing':dict(skin='#f6cdb0',hair='#33232b',top='#f3ead9',brow='#33232b',bw=.026),
'zhou':dict(skin='#dfa67f',hair='#22242c',top='#39536b',brow='#22242c',bw=.045),
'he':dict(skin='#e8b591',hair='#e9e6e0',top='#b99b6b',brow='#f0ede8',bw=.042),
'an':dict(skin='#e9b48c',hair='#1d1a20',top='#f2b233',brow='#1d1a20',bw=.034)}[who]
skin=mat('skin',P['skin'],.42,sss=.22,vc=True);hairm=mat('hair',P['hair'],.42,sheen=.3,bump=.25,bscale=30)
dark=mat('eye','#1b1216',.08,coat=1);white=mat('w','#ffffff',.3,emit=1.2);lip=mat('lip','#a8443f',.45);mouthm=mat('mo','#5a1a20',.6);tongue=mat('to','#e0706c',.4);teeth=mat('te','#fffaf2',.3)
me=ico(5)
base=np.array(hx(P['skin'])[:3]);blush=np.array(hx('#e8705f')[:3])
me.color_attributes.new('Col','FLOAT_COLOR','POINT');cl=me.color_attributes['Col']
for v in me.vertices:
    x,y,z=v.co;k=0
    if y<0:k=.42*math.exp(-(((abs(x)-.56)/.2)**2+((z+.3)/.16)**2))+.25*math.exp(-((x/.12)**2+((z+.2)/.1)**2))
    c=base*(1-k)+blush*k;cl.data[v.index].color=(*c,1);v.co=deform(v.co)
head=obj(me,skin,1)
bvh=BVHTree.FromPolygons([v.co.copy() for v in me.vertices],[tuple(p.vertices) for p in me.polygons])
def sf(x,z,out=0):
    h=bvh.ray_cast(Vector((x,-3,z)),Vector((0,1,0)));return Vector((x,h[0].y-out,z))
for s in(-1,1):
    ball((s*1.0,.08,-.12),(.12,.17,.23),skin if 0 else mat('ear',P['skin'],.45,sss=.2),(0,s*.15,s*-.35))
ball(sf(0,-.24,-.02),(.085,.10,.075),mat('ear',P['skin'],.45,sss=.2))
EX,EZ=.36,-.04
glasses=who=='he'
for s in(-1,1):
    if mood=='happy':
        tube([sf(s*EX-.13,EZ-.05,.012),sf(s*EX,EZ+.07,.02),sf(s*EX+.13,EZ-.05,.012)],.032,dark,[.5,1,.5])
    else:
        e=sf(s*EX,EZ,-.02);h=.165 if mood=='calm' else .15
        if who in('he','zhou'):h*=.86
        ball(e,(.115,.06,h),dark,(0,0,s*.3))
        ball(e+Vector((-.035,-.06,.065)),.033,white);ball(e+Vector((.04,-.055,-.06)),.016,white)
        if who in('qing','lin'):
            tube([sf(s*(EX+.02)-s*.12,EZ+.13,.01),sf(s*EX+s*.03,EZ+.185,.02),sf(s*EX+s*.17,EZ+.13,.01)],.024,dark,[.4,1,.35])
    bz=EZ+.33
    d={'calm':(.045,.0),'happy':(.05,.05),'worry':(.09,-.06)}[mood]
    if mood=='worry' and who=='zhou':d=(-.08,.05)
    tube([sf(s*(EX-.17),bz+d[0]-.01,.02),sf(s*EX,bz+.045+(d[0]+d[1])/2,.035),sf(s*(EX+.18),bz+d[1]-.03,.01)],P['bw'],mat('brow',P['brow'],.6),[.8,1.1,.45])
mz=-.52
beard=who=='zhou'
if mood=='happy':
    # mieng cuoi mo
    v=[];f=[];N=18
    for i in range(N+1):
        t=i/N*2-1;x=t*.23;top=mz+.03+.055*t*t;bot=top-.19*math.sqrt(max(0,1-t*t))
        for j in range(5):
            z=top+(bot-top)*j/4;q=sf(x,z,.012);v.append(q)
    for i in range(N):
        for j in range(4):a=i*5+j;f.append((a,a+1,a+6,a+5))
    q=bpy.data.meshes.new('m');q.from_pydata(v,[],f);q.update();obj(q,mouthm)
    v=[];f=[]
    for i in range(N+1):
        t=(i/N*2-1)*.86;x=t*.23;top=mz+.025+.055*t*t;bot=top-.05
        v+=[sf(x,top,.02),sf(x,bot,.024)]
    for i in range(N):a=i*2;f.append((a,a+1,a+3,a+2))
    q=bpy.data.meshes.new('m2');q.from_pydata(v,[],f);q.update();obj(q,teeth)
    ball(sf(0,mz-.125,-.012),(.1,.03,.035),tongue)
else:
    k={'calm':.035,'worry':-.04}[mood]
    if who=='zhou' and mood=='calm':k=.008
    w=.15 if mood=='calm' else .12
    tube([sf(-w,mz+k,.006),sf(-w/2,mz-k*.3,.012),sf(w/2,mz-k*.3,.012),sf(w,mz+k,.006)],.022,lip if not beard else mat('lipz','#8c4a40',.5),[.5,1,1,.5])
# ---------- toc
R=random.Random(7)
def shell(keep,sc=1.075,m=None,thick=.05,sub=5,f=None):
    import bmesh
    b=bmesh.new();bmesh.ops.create_icosphere(b,subdivisions=sub,radius=1)
    bmesh.ops.delete(b,geom=[v for v in b.verts if not keep(*v.co)],context='VERTS')
    for v in b.verts:
        c=Vector(deform(v.co))*sc
        if f:c=Vector(f(*c))
        v.co=c
    q=bpy.data.meshes.new('h');b.to_mesh(q);b.free();return obj(q,m or hairm,1,thick)
def lock(a,b,c,r,tp=(.6,1,.05)):return tube([a,b,c],r,hairm,tp)
if who=='lin':
    shell(lambda x,y,z:not(y<-.05 and z<.52) and z>-.45,1.05)
    for i in range(330):
        z=1-2*(i+.5)/330;r=math.sqrt(1-z*z);a=i*2.39996;x,y=r*math.cos(a),r*math.sin(a)
        if (y<-.12 and z<.52) or z<-.42:continue
        k=1.1+R.random()*.08;c=Vector(deform((x,y,z)))*k;c.z+=.05
        o=ball(c,.17+R.random()*.045,hairm,sub=2)
    for s in(-1,1):ball((s*1.03,-.02,-.36),.06,mat('jade','#3fae88',.15,coat=1))
if who=='qing':
    shell(lambda x,y,z:not(y<-.1 and z<.42+.1*abs(x)) and z>-.75,1.1,thick=.07,f=lambda x,y,z:(x*(1.1 if z<0 else 1),y,z if z>-.1 else z*1.12))
    for i in range(9):
        x=-.62+i*.155;top=sf(x*.45,.84,.10);mid=sf(x*.9,.56,.15);lo=sf(x,.27+abs(x)*.05,.07)
        lock(top,mid,lo,.13,(.7,1.05,.35))
    for s in(-1,1):
        for j in range(4):
            y=-.42+j*.2;lock((s*.8,y*.6,.62),(s*1.13,y,-.1),(s*.95,y-.05,-.92),.19,(.6,1.05,.25))
    tube([(-.98,-.42,.42),(-1.08,-.36,.32)],.05,mat('clip','#ffb84d',.2,coat=1))
    ball((-.99,-.47,.4),.085,mat('clip','#ffb84d',.2,coat=1))
if who=='zhou':
    shell(lambda x,y,z:not(y<-.02 and z<.55) and z>-.35,1.05,thick=.04)
    for i in range(11):
        x=-.6+i*.12;lock(sf(max(-.7,x),.6,.06),Vector((x*1.0+.12,-.72,1.02-.25*abs(x))),Vector((x*.8+.34,.1,1.22-.3*abs(x))),.15,(.6,1.1,.3))
    # rau
    shell(lambda x,y,z:y<.15 and z<-.36+.28*abs(x)**2 and not(abs(x)<.27 and -.62<z) and z>-1.1,1.02,thick=.04)
    for s in(-1,1):tube([sf(s*.02,-.385,.03),sf(s*.16,-.41,.045),sf(s*.31,-.56,.03)],.055,hairm,[.9,1.1,.5])
if who=='he':
    shell(lambda x,y,z:not(y<-.05) and -.5<z<.5,1.06,thick=.05)
    for s in(-1,1):
        for j in range(4):ball((s*1.0,.0+j*.16,.12-j*.07),.15,hairm)
    cap=mat('cap','#5d6b57',.85,sheen=.5,bump=.6,bscale=90)
    shell(lambda x,y,z:z>.33,1.13,cap,.05,f=lambda x,y,z:(x*1.04,y*1.06-.05,.33+(z-.33)*.72))
    v=[];f=[];N=24
    for i in range(N+1):
        a=math.pi*(1.12+.76*i/N)
        e=math.sin(math.pi*i/N)**.6
        for r,dz in((.98,0),(1+.12*e,-.03),(1+.26*e,-.1)):v.append((1.1*r*math.cos(a)*.93,1.08*r*math.sin(a)-.03,.42+dz))
    for i in range(N):
        for j in range(2):a=i*3+j;f.append((a,a+1,a+4,a+3))
    q=bpy.data.meshes.new('b');q.from_pydata(v,[],f);q.update();obj(q,cap,2,.05)
    gm=mat('gold','#c9a25a',.25,metal=1)
    for s in(-1,1):
        cx=s*EX;tube([Vector((cx+.225*math.cos(a),sf(cx,EZ).y-.13,EZ+.2*math.sin(a))) for a in[k*math.pi/4 for k in range(8)]],.017,gm,cyc=True)
        tube([Vector((s*.585,sf(EX,EZ).y-.13,EZ+.03)),Vector((s*.98,-.3,EZ+.03)),Vector((s*1.05,.1,EZ))],.015,gm)
    y0=sf(EX,EZ).y-.13;tube([Vector((-.14,y0,EZ+.03)),Vector((0,y0-.03,EZ+.06)),Vector((.14,y0,EZ+.03))],.015,gm)
    for s in(-1,1):tube([sf(s*.02,-.39,.03),sf(s*.14,-.41,.05),sf(s*.27,-.47,.02)],.06,hairm,[1,1,.3])
if who=='an':
    shell(lambda x,y,z:not(y<-.05 and z<.5) and z>-.4,1.06,thick=.05)
    for i in range(60):
        z=1-.75*(i+.5)/60;r=math.sqrt(1-z*z);a=i*2.39996;x,y=r*math.cos(a),r*math.sin(a)
        if y<-.45 and z<.5:continue
        n=Vector((x,y,z));t=Vector((-y+.5,x-.3,.1));t.normalize()
        p=Vector(deform(n));lock(p*1.0,p*1.2+t*.15,p*1.13+t*.42+Vector((0,0,-.12)),.15,(.9,1,.05))
    for i,x in enumerate((-.6,-.42,-.22,-.02,.2,.42,.6)):
        lock(sf(x*.6+.1,.8,.08),sf(x+.02,.56,.17),sf(x-.12,.24+(.07 if i%2 else 0)+.1*abs(x),.06),.135,(.8,1,.08))
# ---------- than
cloth=mat('cloth',P['top'],.8,sheen=.4,bump=.35,bscale=110)
ball((0,.08,-1.12),(.34,.32,.42),mat('ear',P['skin'],.45,sss=.2))
wd={'lin':1.18,'qing':1.0,'zhou':1.32,'he':1.1,'an':1.1}[who]
lathe([(-1.22,.3),(-1.3,.55),(-1.42,.86),(-1.62,1.05),(-2.0,1.08),(-2.7,1.04),(-3.4,1.08),(-4.6,1.15)],cloth,wd,.66)
def arm(s,pts,r=.3):
    pts=[(pts[0][0]-.34,0,pts[0][2]+.1),(pts[0][0]-.02,pts[0][1],pts[0][2]-.06)]+list(pts[1:])
    tube([Vector((s*x,y,z)) for x,y,z in pts],r,cloth,[.75,1.05,1,.92,.82])
    x,y,z=pts[-1];return Vector((s*x,y,z))
hand=mat('ear',P['skin'],.45,sss=.2)
sh=.93*wd
if who=='qing':
    for s in(-1,1):arm(s,[(sh,0,-1.68),(sh+.24,-.05,-2.3),(sh+.05,-.55,-2.8),(.35,-.95,-2.75)],.25)
    ball((.18,-1.03,-2.72),(.2,.17,.2),hand);ball((-.18,-1.03,-2.72),(.2,.17,.2),hand)
elif who=='zhou':
    for s in(-1,1):arm(s,[(sh,0,-1.7),(sh+.3,-.1,-2.45),(sh-.05,-.72,-2.9),(.28,-1.02-.12*s,-2.72+.1*s)],.31)
    ball((.06,-1.2,-2.62),(.25,.17,.18),hand);ball((-.08,-.95,-2.86),(.25,.17,.18),hand)
else:
    for s in(-1,1):
        e=arm(s,[(sh,0,-1.68),(sh+.27,-.02,-2.4),(sh+.26,-.2,-3.2),(sh+.1,-.5,-3.8)],.29);ball(e,.22,hand)
def fr(x,z,out=.02):
    # mat truoc than
    dg=bpy.context.evaluated_depsgraph_get()
    h=S.ray_cast(dg,Vector((x,-4,z)),Vector((0,1,0)));return Vector((x,(h[1].y if h[0] else -.7)-out,z))
bpy.context.view_layer.update()
def patch(fx,z0,z1,m,out=.045,nz=26,nx=22,solid=.03):
    v=[];f=[]
    for j in range(nz+1):
        z=z0+(z1-z0)*j/nz;w=fx(z)
        for i in range(nx+1):x=(-1+2*i/nx)*w;y=-.66*1.05*math.sqrt(max(.02,1-(abs(x)/(1.07*wd))**2.3))*(1 if z<-1.6 else max(.5,1-(z+1.6)*1.1));v.append((x,y-out-.02,z))
    for j in range(nz):
        for i in range(nx):a=j*(nx+1)+i;f.append((a,a+1,a+nx+2,a+nx+1))
    q=bpy.data.meshes.new('p');q.from_pydata(v,[],f);q.update();return obj(q,m,1,solid)
if who in('qing','zhou'):
    ap=mat('ap','#1f7a6d' if who=='qing' else '#6b3f2a',.75,sheen=.3,bump=.4,bscale=140)
    patch(lambda z:.55 if z>-2.1 else .55+min(.4,(-2.1-z)*.8),-4.5,-1.72,ap,out=.09 if who=='zhou' else .06)
    for s in(-1,1):tube([Vector((s*.5,-.73,-1.74)),Vector((s*.47,-.45,-1.38)),Vector((s*.4,.1,-1.17))],.055,ap)
    sun=mat('sun','#ffc46b',.3,coat=1);ball((.3,-.84,-1.95),(.1,.03,.1),sun)
if who=='zhou':
    for s in(-1,1):tube([Vector((s*.05,-.42,-1.42)),Vector((s*.3,-.36,-1.25)),Vector((s*.36,0,-1.08))],.1,cloth,[.5,1,1])
if who=='qing':
    tube([Vector((.38*math.cos(a),.38*math.sin(a)*.95+.02,-1.27-.06*(-math.sin(a)))) for a in[k*math.pi/4 for k in range(8)]],.085,cloth,cyc=True)
if who=='lin':
    fl=mat('fl','#ffe3cf',.6);ye=mat('ye','#ffc23d',.5);bpy.context.view_layer.update()
    for i in range(26):
        x=(R.random()*2-1)*.95;z=-1.62-R.random()*2.1;p=fr(x,z,0);n=Vector((x*.9,p.y,0)).normalized()
        u=Vector((-n.y,n.x,0))
        for k in range(5):a=k*2*math.pi/5+i;ball(p+u*math.cos(a)*.065+Vector((0,0,math.sin(a)*.065)),(.045,.03,.045),fl,sub=2)
        ball(p+n*.012,.034,ye,sub=2)
    for s in(-1,1):tube([Vector((s*.03,-.6,-1.62)),Vector((s*.26,-.4,-1.3)),Vector((s*.34,.05,-1.16))],.075,mat('col','#8f2c47',.7),[.7,1,1])
    tube([Vector((.4*math.cos(a),.42*math.sin(a)-.03,-1.28+.14*math.sin(a))) for a in[k*math.pi/4 for k in range(8)]],.028,mat('jade','#3fae88',.15,coat=1),cyc=True)
if who=='he':
    patch(lambda z:.13+max(0,(z+2.2)*.42),-4.5,-1.5,mat('shirt','#eee9dd',.7),out=.0)
    for s in(-1,1):tube([Vector((s*.13,-.8,-3.9)),Vector((s*.15,-.79,-2.3)),Vector((s*.34,-.55,-1.5)),Vector((s*.38,.05,-1.16))],.075,mat('lap','#97794c',.8,sheen=.4))
    tube([Vector((-.02,-.62,-1.5)),Vector((0,-.8,-2.1)),Vector((0,-.8,-3.6))],.085,mat('tie','#8a3b34',.7),[.7,1,1])
if who=='an':
    hood=mat('hood','#e09a1c',.8,sheen=.4)
    tube([Vector((.55*math.cos(a),.5*math.sin(a)+.1,-1.26+.13*math.sin(a))) for a in[k*math.pi/4 for k in range(8)]],.17,cloth,cyc=True)
    for s in(-1,1):
        tube([Vector((s*.16,-.55,-1.45)),Vector((s*.17,-.76,-1.8)),Vector((s*.16,-.8,-2.2))],.025,mat('cord','#fff4dc',.6))
        tube([Vector((s*.72,.1,-1.28)),Vector((s*.7,-.62,-1.62)),Vector((s*.74,-.78,-2.3)),Vector((s*.86,-.72,-3.3))],.1,mat('strap','#2c5f73',.7))
    # so tay cu
    nb=mat('nb','#7a3d2b',.55,bump=.5,bscale=25)
# ---------- anh sang
def area(loc,tgt,size,pw,col):
    l=bpy.data.lights.new('a','AREA');l.energy=pw;l.size=size;l.color=hx(col)[:3];o=bpy.data.objects.new('a',l);C.objects.link(o);o.location=loc
    o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
area((3.6,-5,3.2),(0,0,-.6),3,620,'#ffe2bd');area((-5,-4,1),(0,0,-1),4,210,'#9fd6e6')
area((-3.4,4,2.8),(0,0,-.5),2,760,'#7fe0ea');area((3.6,3.6,1.6),(0,0,-.8),1.6,560,'#ffb066')
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=hx('#5f7f95');w.node_tree.nodes['Background'].inputs[1].default_value=.35
cam=bpy.data.cameras.new('c');cam.lens=75;co=bpy.data.objects.new('c',cam);C.objects.link(co);co.location=(-1.5,-12.2,-.35);S.camera=co
co.rotation_euler=(Vector((0,0,-.92))-co.location).to_track_quat('-Z','Y').to_euler();cam.sensor_width=36
# nghieng dau nhe: xoay ca nhom theo tam trang bo qua
r=S.render;r.engine='CYCLES';S.cycles.samples=SM;S.cycles.use_denoising=True;r.film_transparent=True;S.cycles.max_bounces=6
r.resolution_x=W;r.resolution_y=int(W*1.2);cam.sensor_fit='VERTICAL';cam.sensor_height=29 ;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=.35
r.image_settings.file_format='PNG';r.image_settings.color_mode='RGBA';r.filepath=f'/tmp/w/out/{who}-{mood}.png';bpy.ops.render.render(write_still=True)
