import bpy,math,time,os,sys
from mathutils import Vector,Matrix,Euler
import numpy as np
from PIL import Image,ImageFilter
K=6              # pixels per game unit while rendering. 1 Blender unit = 10 game units
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'out','')
def reset(samples=40):
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.device='CPU'; s.cycles.samples=samples; s.cycles.use_denoising=True; s.render.film_transparent=True; s.cycles.max_bounces=6
    s.view_settings.view_transform='Standard'; s.view_settings.look='None'; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'
    c=bpy.data.cameras.new('c'); c.type='ORTHO'; o=bpy.data.objects.new('c',c); o.location=(0,0,30); s.collection.objects.link(o); s.camera=o
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; n=w.node_tree; bg=n.nodes['Background']
    # sky: grey straight up, bright a little lower, dark at the horizon, so every bevel catches an edge
    tc=n.nodes.new('ShaderNodeTexCoord'); sx=n.nodes.new('ShaderNodeSeparateXYZ'); cr=n.nodes.new('ShaderNodeValToRGB'); n.links.new(tc.outputs['Generated'],sx.inputs[0]); n.links.new(sx.outputs['Z'],cr.inputs[0]); n.links.new(cr.outputs[0],bg.inputs[0])
    e=cr.color_ramp.elements; e[0].position=.05; e[0].color=(.02,.02,.05,1); e[1].position=1; e[1].color=(.34,.36,.44,1)
    for p,c in((.42,(.10,.10,.18,1)),(.62,(.9,.93,1,1)),(.80,(.75,.78,.9,1)),(.90,(.30,.32,.40,1))): q=e.new(p); q.color=c
    bg.inputs[1].default_value=.95
    for loc,sz,en,col in(((-2,7,9),(9,2.5),1050,(1,.97,.9)),((2,-7,8),(9,2),650,(.75,.85,1)),((9,0,7),(2,6),260,(1,1,1))):
        l=bpy.data.lights.new('l','AREA'); l.shape='RECTANGLE'; l.size,l.size_y=sz; l.energy=en; l.color=col; lo=bpy.data.objects.new('l',l); lo.location=loc; lo.rotation_euler=(Vector((0,0,.5))-lo.location).to_track_quat('-Z','X').to_euler(); s.collection.objects.link(lo)
    M.clear()
M={}
def mat(n):
    if n in M: return M[n]
    P=dict(gun=((.055,.06,.075),1,.36),gunl=((.17,.18,.215),1,.34),steel=((.50,.53,.58),1,.26),chrome=((.86,.87,.90),1,.07),brass=((.86,.55,.16),1,.24),gold=((1,.66,.13),1,.18),copper=((.86,.36,.17),1,.26),
      rubber=((.016,.016,.022),0,.55),black=((.006,.006,.010),0,.35),teal=((.0,.36,.34),.25,.22),red=((.62,.022,.018),.1,.24),yellow=((.95,.50,.01),.05,.30),orange=((.95,.20,.01),.05,.28),white=((.80,.80,.78),.05,.28),
      bone=((.80,.62,.40),0,.42),bonel=((.93,.86,.70),0,.32),horn=((.10,.055,.045),.0,.28),hornl=((.36,.19,.12),0,.34),gum=((.55,.03,.09),0,.22),pink=((.90,.10,.30),.05,.28),blue=((.02,.12,.62),.15,.22),green=((.05,.42,.06),.1,.3),cone=((.030,.032,.045),0,.5),purple=((.20,.03,.50),.2,.22),carpet=((.02,.02,.026),0,.8))
    P.update(dict(fur=((.105,.135,.20),0,.85),furl=((.20,.25,.34),0,.85),wool=((.78,.62,.40),0,.9),wooll=((.90,.78,.58),0,.9),skin=((.72,.34,.20),0,.42),skind=((.42,.17,.10),0,.45),feather=((.16,.18,.24),0,.5),featherl=((.36,.40,.50),0,.5),neckg=((.02,.26,.20),.4,.25),neckp=((.22,.05,.30),.4,.25),crust=((.62,.27,.05),0,.45),crustl=((.86,.50,.13),0,.38),foil=((.75,.76,.80),1,.30),glass=((.30,.85,.35),0,.04),glassd=((.03,.05,.07),.2,.05),eyew=((.92,.88,.82),0,.12),irisr=((.55,.02,.01),0,.2),irisv=((.22,.03,.62),0,.2),copperi=((.95,.36,.02),0,.12),lid=((.50,.10,.14),0,.35),blueb=((.03,.20,.80),.05,.3),mesh=((.012,.012,.018),0,.6),bing=((.02,.22,.06),0,.4),binl=((.03,.34,.09),0,.35),iron=((.035,.036,.042),.9,.48),rust=((.30,.10,.04),.3,.7),cream=((.88,.78,.58),0,.32),goldw=((1,.70,.22),.35,.35),stormc=((.10,.11,.20),0,.8),stormd=((.015,.015,.04),0,.6)))
    E=dict(cyan=((.10,.85,1),5),hot=((1,.28,.03),6),lime=((.45,1,.08),4),mag=((1,.08,.55),5),white_e=((1,1,1),4),gold_e=((1,.62,.10),4),violet=((.45,.15,1),6),red_e=((1,.04,.02),5))
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    if n in E: c,s=E[n]; b.inputs['Base Color'].default_value=(*c,1); b.inputs['Emission Color'].default_value=(*c,1); b.inputs['Emission Strength'].default_value=s*.36; b.inputs['Roughness'].default_value=.4
    else:
        c,me,r=P[n]; b.inputs['Base Color'].default_value=(*c,1); b.inputs['Metallic'].default_value=me; b.inputs['Roughness'].default_value=r
        if n in('teal','red','yellow','orange','white','pink','blue','green','purple'): b.inputs['Coat Weight'].default_value=.6; b.inputs['Coat Roughness'].default_value=.06
        if n in('gun','gunl','steel','brass','copper'):   # a little wear, so big faces are not dead flat
            t=m.node_tree; ns=t.nodes.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=2.2; ns.inputs['Detail'].default_value=6; mr=t.nodes.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=r*.72; mr.inputs['To Max'].default_value=r*1.45; t.links.new(ns.outputs[0],mr.inputs[0]); t.links.new(mr.outputs[0],b.inputs['Roughness'])
    if n in('fur','furl','wool','wooll'):   # plush
        T=m.node_tree; ns=T.nodes.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=9 if n[0]=='f' else 5; ns.inputs['Detail'].default_value=8; bp=T.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.55 if n[0]=='f' else .9; bp.inputs['Distance'].default_value=.12; T.links.new(ns.outputs[0],bp.inputs['Height']); T.links.new(bp.outputs[0],b.inputs['Normal']); b.inputs['Sheen Weight'].default_value=.7
    if n=='glass': b.inputs['Transmission Weight'].default_value=.35; b.inputs['Coat Weight'].default_value=1
    M[n]=m; return m
def fin(o,m,bev=0,seg=3,smooth=True):
    o.data.materials.clear(); o.data.materials.append(mat(m) if isinstance(m,str) else m)
    if bev: q=o.modifiers.new('b','BEVEL'); q.width=bev; q.segments=seg; q.limit_method='ANGLE'; q.angle_limit=math.radians(40); q.harden_normals=False
    if smooth:
        for p in o.data.polygons: p.use_smooth=True
        try: bpy.context.view_layer.objects.active=o; o.select_set(True); bpy.ops.object.shade_smooth_by_angle(angle=math.radians(38)); o.select_set(False)
        except Exception: pass
    return o
AX=dict(x=(0,math.pi/2,0),y=(math.pi/2,0,0),z=(0,0,0))
def box(s,l,m,bev=.06,rot=(0,0,0)): bpy.ops.mesh.primitive_cube_add(size=1,location=l,rotation=rot); o=bpy.context.object; o.scale=s; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); return fin(o,m,bev)
def cyl(r,d,l,m,ax='x',bev=.04,r2=None,v=40,rot=None):
    R=rot or AX[ax]
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=d,location=l,rotation=R,vertices=v)
    else: bpy.ops.mesh.primitive_cone_add(radius1=r,radius2=r2,depth=d,location=l,rotation=R,vertices=v)
    return fin(bpy.context.object,m,bev)
def tor(R,r,l,m,ax='z',rot=None): bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,location=l,rotation=rot or AX[ax],major_segments=56,minor_segments=14); return fin(bpy.context.object,m)
def sph(r,l,m,s=(1,1,1),rot=(0,0,0)): bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=l,segments=40,ring_count=24,rotation=rot); o=bpy.context.object; o.scale=s; return fin(o,m)
def bolt(l,r=.075,m='steel'): return cyl(r,.10,l,m,'z',.02,v=6)
def bolts(R,n,z,r=.075,c=(0,0),m='steel',a0=0): return [bolt((c[0]+math.cos(a0+i/n*math.tau)*R,c[1]+math.sin(a0+i/n*math.tau)*R,z),r,m) for i in range(n)]
def tube(pts,rad,m,res=10):
    """a tube along points, each with its own thickness"""
    cu=bpy.data.curves.new('t','CURVE'); cu.dimensions='3D'; cu.bevel_depth=1; cu.bevel_resolution=8; cu.resolution_u=res; cu.use_fill_caps=True; sp=cu.splines.new('BEZIER'); sp.bezier_points.add(len(pts)-1)
    for b,p,r in zip(sp.bezier_points,pts,rad): b.co=p; b.radius=r; b.handle_left_type=b.handle_right_type='AUTO'
    o=bpy.data.objects.new('t',cu); bpy.context.collection.objects.link(o); cu.materials.append(mat(m)); return o
def poly(pts,d,l,m,bev=.02,rot=(0,0,0)):
    """a flat shape with some thickness"""
    me=bpy.data.meshes.new('p'); n=len(pts); v=[(x,y,-d/2) for x,y in pts]+[(x,y,d/2) for x,y in pts]; f=[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]; me.from_pydata(v,[],f); me.update()
    o=bpy.data.objects.new('p',me); o.location=l; o.rotation_euler=rot; bpy.context.collection.objects.link(o); bpy.context.view_layer.objects.active=o; return fin(o,m,bev,2,False)
def par(objs,at=(0,0,0)):
    e=bpy.data.objects.new('e',None); e.location=at; bpy.context.collection.objects.link(e); bpy.context.view_layer.update()
    for o in objs: w=o.matrix_world.copy(); o.parent=e; o.matrix_parent_inverse=e.matrix_world.inverted()
    return e
SH={}
def shot(name,w,h,cx=0,cy=0,edge=1.3,ink=(12,10,20),blur=None,tilt=0,cz=0,px=3):
    """render a w x h box (game units) centred on cx,cy, then ink the edge"""
    s=bpy.context.scene; s.render.resolution_x=int(w*K); s.render.resolution_y=int(h*K); s.camera.data.ortho_scale=max(w,h)/10; T=math.radians(tilt); s.camera.rotation_euler=(T,0,0); s.camera.location=(cx/10,-math.sin(T)*30+cy/10*math.cos(T),math.cos(T)*30+cy/10*math.sin(T)+cz/10); f=OUT+'_r.png'; s.render.filepath=f
    d=os.dup(1); n=os.open(os.devnull,os.O_WRONLY); os.dup2(n,1); bpy.ops.render.render(write_still=True); os.dup2(d,1); os.close(n); os.close(d)
    i=Image.open(f).convert('RGBA'); 
    if blur: i=blur(i)
    a=np.asarray(i).astype(float)/255
    if edge:
        A=i.split()[3]; r=int(round(edge*K)); q=A.point(lambda v:255 if v>90 else 0); 
        for _ in range(r): q=q.filter(ImageFilter.MaxFilter(3)) if _%2 else q.filter(ImageFilter.GaussianBlur(.9)).point(lambda v:255 if v>50 else 0)
        q=q.filter(ImageFilter.GaussianBlur(1.1)); e=np.asarray(q).astype(float)/255; al=a[...,3]; oa=al+e*(1-al); rgb=(a[...,:3]*al[...,None]+np.array(ink)/255*(e*(1-al))[...,None])/np.maximum(oa,1e-4)[...,None]; a=np.dstack([rgb,oa])
    i=Image.fromarray((np.clip(a,0,1)*255+.5).astype('uint8'),'RGBA').resize((int(w*px),int(h*px)),Image.LANCZOS); i.save(OUT+name+'.png'); SH[name]=(w,h,cx,cy); return i
