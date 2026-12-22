# Dựng cảnh nền 3D: python bg.py -- <hem|phong|quan> <rộng px> <số mẫu>; ảnh ra /tmp/w/out (cần bpy 5.2)
import sys,re
A=sys.argv[sys.argv.index('--')+1:]
A2=A;src=open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)), 'ch.py')).read()
sc,W,SM=A[0],int(A[1]),int(A[2])
sys.argv=['x','--','lin','calm','10','1']
exec(src.split('# ---------- nhan vat')[0])
sc,W,SM=A2[0],int(A2[1]),int(A2[2]);area_src=src[src.index('def area'):src.index("area((3.6,-5")];exec(area_src)
R=random.Random(5)
def box(c,s,m,bev=.02,rot=0):
    x,y,z=[a/2 for a in s];me=bpy.data.meshes.new('b');me.from_pydata([(a*x,b*y,d*z) for a in(-1,1) for b in(-1,1) for d in(-1,1)],[],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]);me.update()
    o=bpy.data.objects.new('b',me);C.objects.link(o);o.location=c;o.rotation_euler=(0,0,rot);me.materials.append(m)
    if bev:d=o.modifiers.new('v','BEVEL');d.width=bev;d.segments=3
    return o
def cyl(c,r,h,m,r2=None,sub=1):
    r2=r if r2 is None else r2;return lathe([(-h/2,.001),(-h/2,r*.97),(-h/2+.01,r),(h/2-.01,r2),(h/2,r2*.97),(h/2,.001)],m,1,1,sub,28,c)
def plant(c,s,n=16,pot='#b5603c'):
    cyl((c[0],c[1],c[2]+.16*s),.15*s,.32*s,mat('pot'+pot,pot,.8),.19*s)
    g=mat('leaf','#3f8f55',.5,sss=.1);g2=mat('leaf2','#6fb567',.5,sss=.1)
    for i in range(n):
        a=R.random()*6.28;h=.3+R.random()*.6;d=.15+R.random()*.35
        ball((c[0]+math.cos(a)*d*s,c[1]+math.sin(a)*d*s,c[2]+(.3+h)*s),(.05*s,.13*s,.2*s),R.choice([g,g2]),(R.random()-.5,R.random()-.5,a),2)
def world(c,s):
    w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;b=w.node_tree.nodes['Background'];b.inputs[0].default_value=hx(c);b.inputs[1].default_value=s
def grad(c,s,stops,st=1):
    m=bpy.data.materials.new('g');m.use_nodes=True;n=m.node_tree;n.nodes.clear();t=n.nodes.new('ShaderNodeTexCoord');x=n.nodes.new('ShaderNodeSeparateXYZ');r=n.nodes.new('ShaderNodeValToRGB');e=n.nodes.new('ShaderNodeEmission');o=n.nodes.new('ShaderNodeOutputMaterial')
    n.links.new(t.outputs['Generated'],x.inputs[0]);n.links.new(x.outputs[2],r.inputs[0]);n.links.new(r.outputs[0],e.inputs[0]);n.links.new(e.outputs[0],o.inputs[0]);e.inputs[1].default_value=st
    el=r.color_ramp.elements
    for i,(p,h) in enumerate(stops):
        q=el[i] if i<2 else el.new(p);q.position=p;q.color=hx(h)
    return box(c,s,m,0)
def cam(loc,tgt,lens,foc,fst):
    c=bpy.data.cameras.new('c');c.lens=lens;o=bpy.data.objects.new('c',c);C.objects.link(o);o.location=loc;o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler();S.camera=o
    c.dof.use_dof=True;c.dof.focus_distance=foc;c.dof.aperture_fstop=fst
def wetmat(name,col,rmin,rmax,sc=1.2):
    m=mat(name,col,.3);n=m.node_tree;p=n.nodes['Principled BSDF'];t=n.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=sc;t.inputs['Detail'].default_value=4;r=n.nodes.new('ShaderNodeMapRange');r.inputs[1].default_value=.4;r.inputs[2].default_value=.62;r.inputs[3].default_value=rmin;r.inputs[4].default_value=rmax
    tc=n.nodes.new('ShaderNodeTexCoord');n.links.new(tc.outputs['Object'],t.inputs[0]);n.links.new(t.outputs[0],r.inputs[0]);n.links.new(r.outputs[0],p.inputs['Roughness']);return m
def bulb(c,r,st=14,col='#ffc27a'):ball(c,r,mat('bulb'+col+str(st),col,.4,emit=st))
wood=mat('wood','#8a5a38',.5,bump=.2,bscale=9);dw=mat('dw','#4d3226',.55,bump=.2,bscale=9);glassm=mat('dark','#0e1a24',.05,coat=1)
exp=.2
if sc=='hem':
    world('#1b3a5a',.35)
    grad((0,46,9),(90,.2,26),[(0,'#ffb978'),(.18,'#ff9a6a'),(.36,'#6f7f9c'),(.62,'#244a6b'),(1,'#0d2036')],1.0)
    box((0,15,-.05),(9,60,.1),wetmat('road','#27303a',.04,.38),0)
    wa=[mat('wa','#a9b8b4',.75,bump=.3,bscale=20),mat('wb','#c98f6d',.75,bump=.3,bscale=20),mat('wc','#7f9aa6',.75,bump=.3,bscale=20),mat('wd','#d9c4a0',.75,bump=.3,bscale=20)]
    lit=mat('lit','#ffb45e',.4,emit=1.5);lit2=mat('lit2','#ffd08a',.4,emit=1.1);bar=mat('bar','#39484f',.4,metal=.6);trim=mat('trim','#e7e0d2',.7)
    for s in(-1,1):
        y=1.5
        for k in range(6):
            d=5.2;h=9+R.random()*4;x=s*(6.1+.25*(k%2));box((x,y+d/2,h/2),(5,d-.08,h),wa[(k+(s>0)*2)%4],.04)
            fx=x-s*2.5
            for fl in range(1,4):
                for w in(-1.25,1.25):
                    q=(fx,y+d/2+w,fl*2.7+1.2);on=R.random()<.5
                    box(q,(.1,1.5,1.4),trim);box((fx-s*.06,q[1],q[2]),(.06,1.3,1.2),R.choice([lit,lit2]) if on else glassm)
                    for b in range(6):box((fx-s*.28,q[1]-.7+b*.28,q[2]),(.03,.03,1.35),bar,0)
                    box((fx-s*.2,q[1],q[2]-.72),(.36,1.6,.05),bar)
                    if R.random()<.5:plant((fx-s*.2,q[1]+R.random()*.6-.3,q[2]-.7),.5,9)
                    if R.random()<.35:box((fx-s*.3,q[1]+1.1,q[2]-.3),(.5,.7,.5),trim,.05)
                box((fx-s*.35,y+d/2,fl*2.7+.15),(.7,d-.3,.1),wa[(k+1)%4])
            if k>0 or s<0:
                box((fx-s*.03,y+d/2,1.25),(.1,1.5,2.4),mat('door'+str(k%3),['#2f6b64','#7a3b2e','#3b5570'][k%3],.5))
                box((fx-s*.35,y+d/2,2.62),(.8,2,.08),mat('aw','#b8483c',.6));bulb((fx-s*.3,y+d/2,2.42),.08,30)
                plant((fx-s*.4,y+d/2+1.2,0),1,18);plant((fx-s*.45,y+d/2-1.3,0),.7,14,'#4f7c8a')
            y+=d
    # quan ca phe ben phai, gan
    fx=3.6
    for yy in(2.4,3.7,5.0):box((fx-.02,yy,1.45),(.06,1.15,2.1),lit);
    for yy in(1.75,3.05,4.35,5.65):box((fx-.08,yy,1.45),(.14,.09,2.3),dw)
    box((fx-.1,3.7,.3),(.2,4.1,.6),dw)
    for i in range(9):box((fx-.55,1.85+i*.46,2.75),(1.2,.45,.07),mat('aw1','#1f7a6d',.7) if i%2 else trim,.02).rotation_euler=(0,-.3,0)
    for yy in(2.4,3.7,5.0):bulb((fx-.35,yy,2.3),.1,26)
    plant((fx-.55,1.7,0),1.1,22);
    # xe may
    def scooter(x,y,c,rot):
        m=mat('sc'+c,c,.25,coat=1);bk=mat('bk','#15181c',.6)
        def L(a,b,z):return(x+a*math.cos(rot)-b*math.sin(rot),y+a*math.sin(rot)+b*math.cos(rot),z)
        for a in(-.55,.55):
            o=lathe([(-.06,.12),(-.07,.22),(0,.27),(.07,.22),(.06,.12)],bk,1,1,1,24,L(a,0,.27));o.rotation_euler=(math.pi/2,0,rot)
        ball(L(-.4,0,.55),(.42,.17,.24),m,(0,0,rot));box(L(.05,0,.3),(.6,.3,.08),m,.03,rot);o=box(L(.45,0,.62),(.12,.36,.75),m,.05,rot);ball(L(-.35,0,.8),(.4,.15,.08),bk,(0,0,rot))
        tube([L(.4,-.3,1.08),L(.45,0,1.02),L(.4,.3,1.08)],.025,bk);ball(L(.5,0,.95),(.13,.16,.14),m);bulb(L(.6,0,.95),.05,4,'#fff0d0')
    scooter(-2.75,3.0,'#d9533c',1.3);scooter(-2.7,4.2,'#e8e2d4',1.35);scooter(2.7,8.2,'#3f8aa0',-1.4)
    # duong tau tren cao
    box((0,33,7),(40,1.6,.7),trim);[box((a,33,3.3),(.8,.8,7),trim) for a in(-9,3.6,10)]
    box((-1,33,8.2),(17,1.4,1.7),mat('tr','#dfe9ee',.3),.25)
    for i in range(12):box((-8.6+i*1.4,32.25,8.35),(1.0,.1,.7),mat('tw','#fff1c9',.3,emit=3.5),.05)
    for yy in(7,14,21):
        cyl((-3.3,yy,3),.07,6,bar);
        for k in range(3):tube([(-3.3,yy-7,5.7+k*.12),(-3.25,yy-3.5,5.45+k*.12),(-3.3,yy,5.7+k*.12)],.012,bar)
    for i in range(14):tube([(-3.5,9,4.3),(0,9,3.7),(3.5,9,4.3)],.01,bar) if i==0 else ball((-3.5+i*.5,9,3.7+.6*((-3.5+i*.5)/3.5)**2-.18),(.15,.15,.18),mat('lan','#ff6a4a',.5,emit=3))
    area((0,-2,7),(0,6,0),5,160,'#8fc4e0');area((2.5,3.7,2.2),(-1,4,0),2.2,130,'#ffb766')
    cam((0,-6.2,1.75),(0,10,2.7),33,9,1.4)
if sc=='phong':
    world('#27455f',.35);exp=.35
    wall=mat('wall','#d8c9ac',.85,bump=.15,bscale=30)
    box((0,4,-.05),(9,9,.1),mat('fl','#9a6a45',.35,bump=.15,bscale=6))
    for i in range(14):box((-4.5+i*.68,4,.004),(.012,9,.01),dw,0)
    box((-4,4,1.7),(.1,9,3.6),wall);box((4,4,1.7),(.1,9,3.6),wall);box((0,4,3.5),(9,9,.1),wall)
    box((-2.9,7,1.7),(2.4,.12,3.6),wall);box((2.9,7,1.7),(2.4,.12,3.6),wall);box((0,7,.55),(3.6,.12,1.1),wall);box((0,7,3.2),(3.6,.12,.7),wall)
    grad((0,22,5),(46,.1,20),[(0,'#ffb37a'),(.2,'#e58a72'),(.42,'#4f6f93'),(1,'#132c47')],1.3)
    for i in range(26):
        x=-9+i*.72;h=1+R.random()*4.2;box((x,16+R.random()*3,h/2-1),(.8,.8,h+1),mat('ct','#1f3850',.8),0)
        for k in range(4):
            if R.random()<.7:box((x+R.random()*.4-.2,15.4,R.random()*h),(.12,.1,.12),mat('cl','#ffc56e',.5,emit=12),0)
    fr=mat('fr','#f3ede0',.5)
    for x in(-1.75,0,1.75):box((x,6.95,1.95),(.09,.14,1.8),fr)
    for z in(1.08,2.86):box((0,6.95,z),(3.6,.16,.09),fr)
    cu=mat('cu','#e9a86a',.85,sheen=.5,sss=.1)
    for s in(-1,1):
        for i in range(7):tube([(s*(1.6+i*.13),6.75-(i%2)*.09,3.05),(s*(1.62+i*.13),6.75-(i%2)*.09,1.9),(s*(1.6+i*.14),6.75-(i%2)*.09,.75)],.1,cu)
    # ban hoc
    box((2.2,5.9,.95),(2.6,1.1,.08),wood);[box((a,b,.46),(.09,.09,.92),wood) for a in(1.0,3.4) for b in(5.45,6.35)]
    box((2.0,5.65,1.02),(.62,.44,.07),mat('nb','#8a3b2c',.5),.02,.25);box((2.0,5.65,1.06),(.05,.46,.02),mat('rb','#ffc46b',.4),0,.25)
    cyl((3.1,6.0,1.02),.16,.05,dw);tube([(3.1,6.0,1.03),(3.18,6.0,1.45),(2.85,5.9,1.75)],.025,dw);cyl((2.78,5.88,1.68),.22,.22,mat('lsh','#1f7a6d',.4),.08);bulb((2.76,5.88,1.58),.09,30)
    for i in range(6):box((1.25+i*.09,6.2,1.17+.03*(i%3)),(.075,.3,.36+.06*(i%3)),mat('bk'+str(i),['#c8553d','#3f7f8a','#e8c15a','#5d6b57','#8a5a78','#e6ddc8'][i],.7))
    box((3.4,6.85,2.2),(1.1,.3,.06),wood);plant((3.2,6.8,2.22),.6,14);plant((-3.4,6.2,0),1.5,30)
    # giuong
    box((-2.6,4.6,.3),(2.1,3.6,.35),wood,.05);box((-2.6,4.6,.6),(2.0,3.5,.35),mat('mt','#f1ebdf',.8,sheen=.4),.14);box((-2.6,4.1,.74),(2.1,2.5,.24),mat('dv','#3f8a8a',.85,sheen=.6,bump=.3,bscale=8),.11);ball((-2.6,5.95,.95),(.7,.32,.17),mat('pl','#fff6e6',.8,sheen=.4))
    box((1.0,3.9,.35),(.8,.6,.7),mat('cb','#b98a58',.85),.02,.3);box((1.0,3.9,.71),(.16,.62,.01),mat('tp','#e6cfa0',.4),0,.3)
    bulb((0,5,3.0),.17,14);tube([(0,5,3.4),(0,5,3.2),(0,5,3.1)],.012,dw)
    area((0,4.5,3.2),(0,4.5,0),1.4,130,'#ffc98a');area((0,6.5,2.2),(0,2,.6),2.6,90,'#8fc0e6');area((-2,-1,2.4),(0,5,1),2.5,70,'#ffdcb4')
    cam((0,-2.6,1.55),(0,6,1.62),35,8.2,1.6)
if sc=='quan':
    world('#3a5a72',.6);exp=1.0
    wall=mat('wall','#3f7d78',.8,bump=.2,bscale=25);tile=mat('tile','#efe6d3',.25,coat=.5)
    box((0,4,-.05),(14,11,.1),mat('fl','#7d5238',.3,bump=.1,bscale=5))
    box((1.6,8,1.9),(9,.12,4),wall);box((6,4,1.9),(.1,9,4),wall);box((0,4,3.9),(14,11,.1),mat('ce','#5a443a',.8))
    for i in range(15):
        for j in range(5):box((-1.1+i*.44,7.9,1.25+j*.2),(.42,.05,.18),tile,.012)
    # quay
    box((2.2,5.6,.55),(5.2,.9,1.1),mat('ct','#3d6f69',.6));box((2.2,5.55,1.14),(5.5,1.1,.08),wood)
    for i in range(12):box((-.2+i*.44,5.13,.55),(.03,.03,1.0),dw)
    st=mat('st','#cfd6d8',.18,metal=1);re=mat('re','#b5402f',.25,coat=1)
    box((3.3,5.7,1.5),(1.2,.6,.6),re,.08);box((3.3,5.65,1.84),(1.25,.65,.07),st);box((3.3,5.35,1.24),(1.1,.3,.05),st)
    for a in(3.0,3.6):cyl((a,5.35,1.43),.09,.1,st);tube([(a,5.35,1.42),(a,5.15,1.41),(a,5.02,1.4)],.025,dw)
    for i in range(5):cyl((2.9+i*.2,5.7,1.94),.075,.12,tile,.09)
    cyl((2.1,5.6,1.32),.13,.3,mat('gl','#5a3522',.2,coat=1));cyl((1.75,5.6,1.27),.1,.2,st)
    cyl((.6,5.5,1.24),.26,.03,tile);[ball((.6+math.cos(a)*.13,5.5+math.sin(a)*.13,1.31),(.1,.1,.07),mat('bun','#d9934a',.5)) for a in(0,2.1,4.2)]
    for z in(2.55,3.1):
        box((2.4,7.75,z),(4.6,.35,.06),wood)
        for i in range(17):
            x=.3+i*.26;k=R.random()
            if k<.6:cyl((x,7.72,z+.13),.08,.18,mat('cup'+str(i%4),['#f0e6d2','#e39a5b','#5fa39a','#d96a4f'][i%4],.3,coat=.4),.095)
            elif k<.85:cyl((x,7.72,z+.18),.09,.3,mat('jar','#6b4326',.2,coat=1))
            else:plant((x,7.72,z+.03),.4,9)
    # cua so ben trai
    grad((-9,14,4),(26,.1,13),[(0,'#ffab70'),(.24,'#d9826f'),(.45,'#456689'),(1,'#10263e')],1.2)
    for i in range(22):
        h=1+R.random()*4;box((-15+i*.7,12.5,h/2),(.66,.5,h),mat('ctt','#1d3650',.8),0)
        for k in range(4):box((-15+i*.7+R.random()*.4-.2,12.2,R.random()*h),(.12,.05,.14),mat('cl','#ffc56e',.5,emit=9),0)
    for x in(-6.6,-4.9,-3.05):box((x,8,1.95),(.12,.16,4),dw)
    box((-4.8,8,.45),(3.7,.16,.9),wall);box((-4.8,8,3.1),(3.7,.1,.08),dw);box((-4.8,7.8,.93),(3.7,.4,.06),wood)
    # ban canh cua so
    cyl((-3.7,6.2,.85),.75,.06,wood);cyl((-3.7,6.2,.42),.05,.84,dw);cyl((-3.7,6.2,.02),.4,.04,dw)
    cyl((-3.55,6.05,.95),.09,.13,tile,.11);box((-4.0,6.2,.9),(.34,.24,.03),mat('nb','#8a3b2c',.5),.01,.4)
    for a in(-4.85,-2.6):cyl((a,6.3,.52),.3,.08,mat('seat','#d98a4a',.7,sheen=.4));cyl((a,6.3,.25),.04,.5,dw)
    for x,y,z in((-3.7,6.1,2.55),(.6,5.5,2.75),(2.2,5.5,2.75),(3.8,5.5,2.75)):
        cyl((x,y,z+.12),.3,.24,mat('lsh','#1c4b48',.4),.09);bulb((x,y,z),.1,30);tube([(x,y,3.9),(x,y,3.4),(x,y,z+.2)],.012,dw);area((x,y,z-.1),(x,y,0),.4,38,'#ffbf78')
    plant((-2.4,7.4,0),1.8,34)
    area((-5,9.5,3),(-1,4,.5),3,120,'#8fb8dc');area((0,-2,3.2),(0,5,1),3.5,130,'#ffd9ae')
    cam((-.3,-2.4,1.6),(-.1,6,1.62),29,8,1.5)
r=S.render;r.engine='CYCLES';S.cycles.samples=SM;S.cycles.use_denoising=True;S.cycles.max_bounces=6;S.cycles.sample_clamp_indirect=4
r.resolution_x=W;r.resolution_y=int(W*.625);S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=exp
r.image_settings.file_format='PNG';r.filepath=f'/tmp/w/out/bg-{sc}.png';bpy.ops.render.render(write_still=True)
