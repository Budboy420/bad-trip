/* ---------- Ground: roads, paddocks and the melt, painted by the graphics chip ---------- */
const RL=1500,RM=1900,ROAD=118;
const mod=(a,n)=>((a%n)+n)%n;
const wobX=y=>130*Math.sin(y*.0017)+60*Math.sin(y*.0041+1.3),wobY=x=>120*Math.sin(x*.0015+2)+50*Math.sin(x*.0037);
const roadD=(x,y)=>Math.min(Math.abs(mod(x-wobX(y)+RL/2,RL)-RL/2),Math.abs(mod(y-wobY(x)+RM/2,RM)-RM/2));
const VS=`#version 300 es
in vec2 p;out vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}`;
const FS=`#version 300 es
precision highp float;precision highp int;
in vec2 v;out vec4 o;
uniform sampler2D S;uniform vec2 cam,ext,res;uniform float T,melt,amb,px,split,world,hush;
uniform vec4 car,beam,bosses,flash,wave[3];
const float PI=3.14159265;
const vec3 A[7]=vec3[7](vec3(.93,.25,.53),vec3(.98,.53,.13),vec3(.99,.82,.24),vec3(.07,.62,.60),vec3(.42,.19,.62),vec3(.13,.11,.30),vec3(.60,.84,.16));
const vec3 H[7]=vec3[7](vec3(1.,.95,.80),vec3(.98,.78,.30),vec3(.55,.80,.95),vec3(1.,.90,.55),vec3(.94,.62,.20),vec3(.35,.55,.85),vec3(1.,.98,.92));
const vec3 D[7]=vec3[7](vec3(.86,.15,.12),vec3(.98,.42,.08),vec3(.30,.04,.10),vec3(.60,.07,.12),vec3(1.,.72,.16),vec3(.13,.05,.10),vec3(.78,.20,.05));
/* field, sugar, guilt and ego trips */
const vec3 F[6]=vec3[6](vec3(.16,.56,.26),vec3(.50,.78,.15),vec3(.08,.38,.32),vec3(.88,.84,.22),vec3(.14,.52,.50),vec3(.32,.68,.18));
const vec3 C[5]=vec3[5](vec3(1.,.60,.76),vec3(1.,.92,.84),vec3(.56,.92,.80),vec3(.80,.70,1.),vec3(1.,.84,.46));
const vec3 N[5]=vec3[5](vec3(.21,.13,.40),vec3(.07,.24,.34),vec3(.33,.10,.38),vec3(.10,.08,.21),vec3(.40,.07,.17));
const vec3 E[7]=vec3[7](vec3(1.,.10,.56),vec3(.05,.84,.96),vec3(1.,.78,.06),vec3(.38,.12,.96),vec3(.10,.96,.46),vec3(1.,.38,.10),vec3(.10,.08,.42));
const vec3 G0[5]=vec3[5](vec3(.105,.225,.205),vec3(.13,.33,.14),vec3(.90,.52,.66),vec3(.19,.17,.29),vec3(.13,.09,.29));
const vec3 G1[5]=vec3[5](vec3(.135,.275,.225),vec3(.19,.42,.16),vec3(.97,.80,.78),vec3(.25,.22,.36),vec3(.19,.11,.38));
const vec3 RB[5]=vec3[5](vec3(.150,.155,.235),vec3(.33,.23,.17),vec3(.29,.15,.13),vec3(.17,.14,.23),vec3(.14,.10,.27));
const vec3 R0[5]=vec3[5](vec3(.13,.11,.32),vec3(.36,.22,.14),vec3(.33,.16,.14),vec3(.13,.10,.22),vec3(.12,.06,.36));
const vec3 R1[5]=vec3[5](vec3(.24,.16,.46),vec3(.50,.33,.16),vec3(.47,.23,.19),vec3(.29,.08,.18),vec3(.06,.28,.48));
const vec3 DS[5]=vec3[5](vec3(.95,.92,.80),vec3(.78,.86,.36),vec3(1.,.72,.84),vec3(.95,.20,.20),vec3(.40,1.,.95));
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float seg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
float aa(float d){return smoothstep(px,-px,d);}
vec3 trip(vec2 p,vec2 w,float kal,out float ink){
  vec2 mc=(floor(p/1050.)+.5)*1050.,l=p-mc;float r=length(l),R=470.*kal,rim=0.;vec2 q=p;
  if(r<R){float a=atan(l.y,l.x)+.25*sin(T*.21+mc.x);a=abs(mod(a,PI/4.)-PI/8.);q=r*vec2(cos(a),sin(a))+mc*.37;rim=aa(R-r-7.);}
  q*=.0040;float t=T*.13;
  for(int i=0;i<4;i++)q+=.62*sin(q.yx*1.7+vec2(t*1.3,-t)+float(i)*1.9);
  float b=(q.x+q.y)*1.45+T*.22,f=fract(b),w1=max(fwidth(b),1e-4);
  int id=int(mod(floor(b),7.));
  vec3 c=A[id];
  if(split>0.){float s=distance(w,bosses.xy)-distance(w,bosses.zw);c=mix(c,s<0.?H[id]:D[id],split);}
  float e=min(f,1.-f)/w1,e2=abs(f-.5)/w1;
  ink=max(1.-smoothstep(1.4,2.8,e),.5*(1.-smoothstep(.5,1.5,e2)));
  c=mix(c,c*1.16+.03,step(.5,f));ink=max(ink,rim);return c;}
/* giant grass and giant daisies */
vec3 fieldP(vec2 p,out float ink){
  vec2 q=p*.0034;for(int i=0;i<3;i++)q+=.5*sin(q.yx*1.5+vec2(T*.10,-T*.08)+float(i)*2.1);
  float b=(q.x*.7+q.y)*2.1+T*.05,f=fract(b),w1=max(fwidth(b),1e-4);vec3 c=F[int(mod(floor(b),6.))];
  c=mix(c,c*1.22+.03,step(.5,fract((q.x-q.y*.7)*8.))*.6);ink=1.-smoothstep(1.4,2.8,min(f,1.-f)/w1);
  vec2 g=floor(p/330.),l=p-(g+.5)*330.;float h=h1(g+3.7);l-=(vec2(h1(g+1.7),h1(g+5.1))-.5)*120.;
  float r=length(l),a=atan(l.y,l.x)+T*(h-.5)*.5,R=(52.+70.*h)*(.94+.06*sin(T*1.3+h*20.)),n=6.+floor(h*5.),pt=abs(cos(a*n*.5)),d=r-R*(.62+.38*pt);
  vec3 pc=h<.3?vec3(1.,.96,.86):h<.55?vec3(.98,.36,.62):h<.8?vec3(1.,.74,.14):vec3(.56,.32,.92);pc=mix(pc,pc*.72,step(pt,.42));
  c=mix(c,vec3(.05,.04,.09),aa(d-5.));c=mix(c,pc,aa(d));ink*=1.-aa(d-5.);
  float e=r-R*.30;c=mix(c,vec3(.05,.04,.09),aa(e-4.));c=mix(c,h<.8&&h>.55?vec3(.86,.24,.20):vec3(1.,.62,.12),aa(e));return c;}
/* candy stripes and lollipops that never stop turning */
vec3 sugarP(vec2 p,out float ink){
  vec2 q=p+24.*sin(p.yx*.010+T*vec2(.7,.6));float b=(q.x+q.y*.8)/98.,f=fract(b),w1=max(fwidth(b),1e-4);vec3 c=C[int(mod(floor(b),5.))];
  ink=1.-smoothstep(1.2,2.4,min(f,1.-f)/w1);
  vec2 g=floor(p/430.),l=p-(g+.5)*430.;float h=h1(g+1.3);l-=(vec2(h1(g+2.7),h1(g+6.1))-.5)*150.;
  float r=length(l),R=78.+84.*h,s=fract(atan(l.y,l.x)/(2.*PI)*6.+r*.017-T*.24*(h<.5?1.:-1.)),d=r-R,sw=clamp(3.*px/max(r,8.),.004,.2);
  vec3 k=h<.36?vec3(1.,.20,.46):h<.68?vec3(.12,.70,.78):vec3(.60,.28,.90);k=mix(vec3(1.,.97,.92),k,smoothstep(.5-sw,.5+sw,s)*(1.-smoothstep(1.-sw,1.,s)));
  c=mix(c,vec3(.05,.04,.09),aa(d-5.));c=mix(c,k,aa(d));c=mix(c,vec3(1.),aa(length((l+R*vec2(.42,.5))*mat2(.8,.6,-.6,.8)*vec2(1.,2.2))-R*.20)*.7*step(d,0.));ink*=1.-aa(d-5.);return c;}
/* wood grain on the inside of a coffin, and somebody watching */
vec3 guiltP(vec2 p,vec2 w,out float ink){
  float n=ns(p*.0031+vec2(0.,T*.03))+.5*ns(p*.0074-vec2(T*.02,0.)),b=n*10.5-T*.10,f=fract(b),w1=max(fwidth(b),1e-4);vec3 c=N[int(mod(floor(b),5.))];ink=0.;
  c=mix(c,mix(vec3(.26,.96,.66),vec3(.96,.86,1.),step(.5,fract(floor(b)*.37)))*.78,(1.-smoothstep(.9,2.1,min(f,1.-f)/w1))*.9);
  vec2 g=floor(p/370.),l=p-(g+.5)*370.;float h=h1(g+9.1);l-=(vec2(h1(g+4.7),h1(g+8.1))-.5)*140.;
  if(h>.30){float sz=.8+h*.7,op=smoothstep(-1.,-.93,sin(T*.7+h*40.));vec2 e=l/sz;float d=max(abs(e.y)-op*27.*(1.-e.x*e.x/3600.),abs(e.x)-60.);
    vec2 lk=car.xy-w;lk=lk/max(length(lk),1.)*vec2(17.,7.);float ir=length(e-lk);vec3 z=mix(vec3(.93,.88,.80),vec3(.82,.10,.14),aa(ir-14.));z=mix(z,vec3(.04,.03,.07),aa(length((e-lk)*vec2(2.1,1.))-11.));
    c=mix(c,vec3(.03,.02,.06),aa(d-6.));c=mix(c,z,aa(d));}
  return c;}
/* the place with the beings in it: mandalas that open into each other */
vec3 egoP(vec2 p,out float ink){
  p+=16.*sin(p.yx*.008+T*vec2(.5,.4));vec2 z=abs(fract(p/900.+.25)*2.-1.);float sd=step(1.,z.x+z.y);vec2 o=sd>.5?1.-z.yx:z;
  float r=length(o),n=sd>.5?4.:6.,w=PI/n,sa=abs(mod(atan(o.y,o.x),2.*w)-w),k=.55+.35*sin(T*.27+sd*2.),d=r*(cos(sa)+k*sin(sa)),b=d*8.5+(sd>.5?1.:-1.)*T*.34,f=fract(b),w1=max(fwidth(d)*8.5,1e-4);
  float wd=step(sa,w*.5),id=floor(b);vec3 c=E[int(mod(id+wd*3.*step(.5,fract(id*.5+.25)),7.))];
  ink=1.-smoothstep(1.3,2.7,min(f,1.-f)/w1);float e2=abs(sa-w*.5)*r*450./px;ink=max(ink,(1.-smoothstep(1.,2.2,e2))*step(.5,fract(id*.5+.25))*.9);
  float sm=abs(z.x+z.y-1.)*318./px;ink=max(ink,1.-smoothstep(3.,5.,sm));c=mix(c,c*1.25+.05,step(.55,f));
  float ey=r*450.-34.;c=mix(c,vec3(1.,.97,.90),aa(ey));c=mix(c,vec3(.05,.03,.12),aa(length(o*450.)-15.));ink=ey<0.?0.:max(ink,aa(ey-5.));return c;}
void main(){
  int wi=int(world+.5);
  vec2 uv=v;
  vec2 as=vec2(ext.x/ext.y,1.);
  uv+=melt*.010*vec2(sin(v.y*8.+T*1.6)+.5*sin(v.y*17.-T*2.1),cos(v.x*as.x*8.+T*1.3)+.5*sin(v.x*as.x*15.+T*1.9));
  uv=.5+(uv-.5)*(1.-melt*.018*sin(T*1.1));
  vec2 w=cam+(uv-.5)*ext;
  for(int i=0;i<3;i++){if(wave[i].w>0.){vec2 d=w-wave[i].xy;float r=length(d)+.01,k=(r-wave[i].z)/34.;uv-=d/r*exp(-k*k)*wave[i].w/ext;}}
  w=cam+(uv-.5)*ext;
  vec2 rw=w+melt*20.*sin(w.yx*vec2(.013,.011)+T*vec2(1.1,.9));
  float wx=130.*sin(rw.y*.0017)+60.*sin(rw.y*.0041+1.3),wy=120.*sin(rw.x*.0015+2.)+50.*sin(rw.x*.0037);
  float dx=mod(rw.x-wx+${RL/2}.,${RL}.)-${RL/2}.,dy=mod(rw.y-wy+${RM/2}.,${RM}.)-${RM/2}.;
  float ax=abs(dx),ay=abs(dy),d=min(ax,ay),R=${ROAD}.;bool vert=ax<ay;float al=vert?rw.y:rw.x,oth=max(ax,ay);
  /* paddock */
  float st=step(.5,fract((w.x*.8+w.y*.6)/170.));
  vec3 c=mix(G0[wi],G1[wi],st);
  float n=ns(w*.013);c*=.86+.28*n;
  vec2 g=floor(w/62.),gl=w-g*62.-31.;float gh=h1(g);gl-=(vec2(h1(g+7.3),h1(g+3.1))-.5)*34.;
  float tf=min(min(seg(gl,vec2(-4,3),vec2(-9,-7)),seg(gl,vec2(0,3),vec2(0,-11))),seg(gl,vec2(4,3),vec2(9,-7)))-1.25;
  if(wi<2)c=mix(c,wi==0?vec3(.035,.07,.08):vec3(.05,.17,.07),step(wi==0?.42:.16,gh)*aa(wi==0?tf:tf-1.5));
  else if(wi==2){float sa=gh*6.28;vec2 sd=vec2(cos(sa),sin(sa))*7.;float sp=seg(gl,-sd,sd)-3.2;c=mix(c,vec3(.30,.10,.16),aa(sp-1.8)*.8);c=mix(c,C[int(gh*4.99)]*.35+E[int(gh*4.99)]*.75,aa(sp));}
  else if(wi==3){float ck=abs(ns(w*.012+5.)-.5);c=mix(c,vec3(.03,.02,.06),1.-smoothstep(.006,.016,ck));c+=vec3(.10,.09,.16)*smoothstep(.45,.95,ns(w*.004+vec2(T*.06,T*.02)))*.8;}
  else{vec2 q=abs(fract(w/108.)-.5)*108.;float gr=min(54.-q.x,54.-q.y);c=mix(c,vec3(.55,.18,.95),aa(gr-1.)*(.55+.45*sin(T*1.6+w.x*.006+w.y*.004)));c=mix(c,vec3(.10,.95,.95),aa(length(54.-q)-5.));}
  /* melt spreads through the paddocks in blobs */
  float k=melt*1.32-ns(w*.0035+3.7)*.98-.04;k=max(k,split*1.2-.1);
  float ink;
  if(k>-.05){vec3 q=wi==1?fieldP(w,ink):wi==2?sugarP(w,ink):wi==3?guiltP(w,w,ink):wi==4?egoP(w,ink):trip(w,w,smoothstep(.34,.8,melt),ink);if(split>0.&&wi>0){float s=distance(w,bosses.xy)-distance(w,bosses.zw);q=mix(q,s<0.?mix(q,H[3],.55):mix(q,D[0],.6),split);}q=mix(q,vec3(.05,.04,.09),ink*(1.-hush*.62));float kw=max(fwidth(k),2e-4);c=mix(c,q,smoothstep(-kw,kw,k));c=mix(c,vec3(.05,.04,.08),1.-smoothstep(1.6,3.2,abs(k)/kw));}
  /* road */
  float e=d-R;
  if(e<60.){
    vec3 r=RB[wi]*(.88+.24*ns(rw*.05));
    float ck=abs(ns(rw*.021+9.)-.5);r=mix(r,vec3(.06,.06,.11),(1.-smoothstep(.006,.014,ck))*step(.45,ns(rw*.006)));
    if(melt>.12){vec2 q=rw*.006;for(int i=0;i<3;i++)q+=.6*sin(q.yx*1.9+T*.25+float(i)*2.1);float b=(q.x+q.y)*1.6-T*.3,f=fract(b);
      vec3 z=mix(R0[wi],R1[wi],step(.5,f));if(wi==4)z+=.16*cos(6.28*(b*.14+vec3(0.,.33,.67)));z=mix(z,R0[wi]*.5,1.-smoothstep(1.,2.4,min(f,1.-f)/max(fwidth(b),1e-4)));r=mix(r,z,smoothstep(.12,.6,melt)*.85);}
    float dash=step(fract(al/104.),.56)*aa(d-4.2)*step(R+20.,oth);
    float edge=aa(abs(d-(R-13.))-2.)*step(R+4.,oth);
    r=mix(r,DS[wi],max(dash,edge*.8));
    c=mix(c,vec3(.045,.04,.075),aa(e-5.));c=mix(c,r,aa(e));
    float fd=abs(d-(R+38.));
    if(oth>R+62.){float ps=mod(al,86.)-43.;c=mix(c,vec3(.80,.78,.70),aa(fd-.9)*.75);float po=length(vec2(d-(R+38.),ps));c=mix(c,vec3(.05,.04,.08),aa(po-7.));c=mix(c,vec3(.62,.47,.33),aa(po-4.6));}
  }
  /* the trip backs off around you, so you can see what is coming */
  vec2 rel=w-car.xy;{float hs=hush*(.50+.45*(1.-smoothstep(150.,480.,length(rel))));float lm=dot(c,vec3(.30,.55,.15));vec3 dk=mix(vec3(lm),c,.95)*(.27/(.40+lm))+vec3(.022,.016,.060);c=mix(c,dk,hs);}
  /* light: a dark night that starts to glow by itself */
float fw=dot(rel,car.zw),sd=abs(dot(rel,vec2(-car.w,car.z)));
  float cone=step(20.,fw)*(1.-smoothstep(-6.,6.,sd-(26.+fw*.36)))*(1.-smoothstep(330.,520.,fw)),cone2=step(20.,fw)*(1.-smoothstep(-5.,5.,sd-(14.+fw*.19)))*(1.-smoothstep(230.,400.,fw));
  float L=amb+(1.-amb)*(.62*cone+.62*cone2+.42*(1.-smoothstep(40.,200.,length(rel))));
  c*=mix(vec3(.74,.86,1.2),vec3(1.06,1.,.88),clamp(L-(amb-.4),0.,1.)*(1.-amb*.6))*min(L,1.28);
  if(beam.w>0.){float bd=length(w-beam.xy);float in1=1.-smoothstep(beam.z-3.,beam.z+3.,bd);float ring=pow(.5+.5*sin(bd*.09-T*9.),6.);c=mix(c,vec3(.62,.93,.16)*(.55+.45*ring)+c*.4,in1*beam.w*.8);c=mix(c,vec3(.85,1.,.45),(1.-smoothstep(3.,7.,abs(bd-beam.z)))*beam.w);}
  /* everything drawn on the flat canvas */
  float ca=max(0.,melt-.45)*.0030;vec2 cd=vec2(ca,0.);
  vec4 s=texture(S,uv);if(ca>0.){vec4 s1=texture(S,uv+cd),s2=texture(S,uv-cd);s=vec4(s1.r,s.g,s2.b,max(s.a,max(s1.a,s2.a)*.999));}
  c=s.rgb+c*(1.-s.a);
  /* print dots creeping in from the edges */
  float vg=smoothstep(.60,1.02,length((v-.5)*vec2(1.18,1.1))*1.36);
  float ht=length(fract(gl_FragCoord.xy/(px*0.+max(4.,res.x/170.)))-.5);float dr=vg*.60;
  c=mix(c*vec3(.20,.18,.30),c,smoothstep(dr-.10,dr+.10,ht));
  c=mix(c,flash.rgb,flash.a);
  o=vec4(c,1.);}`;
const view=document.getElementById('view'),scene=document.createElement('canvas'),g=scene.getContext('2d');
const gl=view.getContext('webgl2',{alpha:false,antialias:false,depth:false,powerPreference:'high-performance'});
const U={};let flat=null;
if(gl){const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));return x};
  const P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const a=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  for(const n of['cam','ext','res','T','melt','amb','px','split','world','hush','car','beam','bosses','flash','wave'])U[n]=gl.getUniformLocation(P,n);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true)}
else flat=view.getContext('2d');
/* for phones with no WebGL: the same roads, painted the plain way */
const PLAIN=[['#2f7d4e','#3c9159','#33324d','#f4ecd2'],['#4a9a3c','#62b04a','#7a5f45','#e8d9a8'],['#f29ac4','#ffb9d9','#8a5a7d','#fff6fb'],['#241c48','#33285f','#15122c','#8a7fd0'],['#1f1a5a','#2c2580','#0f0c30','#25f4ee']];
function plain(f){const c=flat,k=view.width/f.ew,x0=f.cx-f.ew/2,y0=f.cy-f.eh/2,x1=x0+f.ew,y1=y0+f.eh,Q=PLAIN[f.world||0];
  c.setTransform(1,0,0,1,0,0);c.fillStyle=Q[0];c.fillRect(0,0,view.width,view.height);c.setTransform(k,0,0,k,-x0*k,-y0*k);
  c.fillStyle=Q[1];for(let i=Math.floor(x0/420)-1;i<=x1/420+1;i++)for(let j=Math.floor(y0/420)-1;j<=y1/420+1;j++){const a=Math.abs(Math.sin(i*12.9+j*78.2)*43758.5)%1,b=Math.abs(Math.sin(i*39.3+j*11.1)*24634.6)%1;c.beginPath();c.ellipse((i+a)*420,(j+b)*420,90+110*b,60+90*a,a*3,0,TAU);c.fill()}
  c.beginPath();for(let n=Math.floor((x0-400)/RL);n<=(x1+400)/RL;n++)for(let y=y0-90,s=1;y<y1+160;y+=70,s=0)c[s?'moveTo':'lineTo'](n*RL+wobX(y),y);
  for(let m=Math.floor((y0-400)/RM);m<=(y1+400)/RM;m++)for(let x=x0-90,s=1;x<x1+160;x+=70,s=0)c[s?'moveTo':'lineTo'](x,m*RM+wobY(x));
  c.lineJoin='round';c.lineWidth=ROAD*2+16;c.strokeStyle=INK;c.stroke();c.lineWidth=ROAD*2;c.strokeStyle=Q[2];c.stroke();c.lineWidth=9;c.strokeStyle=Q[3];c.setLineDash([64,72]);c.stroke();c.setLineDash([]);
  c.setTransform(1,0,0,1,0,0);const dk=Math.max((1-f.amb)*.62,(f.hush||0)*.44);if(dk>.01){c.fillStyle=`rgba(8,6,30,${dk.toFixed(2)})`;c.fillRect(0,0,view.width,view.height)}
  c.drawImage(scene,0,0);const F=f.flash;if(F&&F[3]>.01){c.fillStyle=`rgba(${F.slice(0,3).map(v=>Math.round(v*255)).join()},${F[3].toFixed(2)})`;c.fillRect(0,0,view.width,view.height)}}
/* paints the finished frame: f holds camera, melt, light and effects */
function present(f){
  if(!gl)return plain(f);
  gl.viewport(0,0,view.width,view.height);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,scene);
  gl.uniform2f(U.cam,f.cx,f.cy);gl.uniform2f(U.ext,f.ew,f.eh);gl.uniform2f(U.res,view.width,view.height);
  gl.uniform1f(U.T,f.t);gl.uniform1f(U.melt,f.melt);gl.uniform1f(U.amb,f.amb);gl.uniform1f(U.px,f.ew/view.width);gl.uniform1f(U.split,f.split);gl.uniform1f(U.world,f.world||0);gl.uniform1f(U.hush,f.hush||0);
  gl.uniform4fv(U.car,f.car);gl.uniform4fv(U.beam,f.beam);gl.uniform4fv(U.bosses,f.bosses);gl.uniform4fv(U.flash,f.flash);gl.uniform4fv(U.wave,f.wave);
  gl.drawArrays(gl.TRIANGLES,0,3)}
