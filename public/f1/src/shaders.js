// GLSL ES 3.0 shaders: one physically based surface shader (car and circuit variants),
// a depth-only variant for the sun's shadow map, a sky pass and spark particles.
const common=`
uniform vec3 uCam,uSun,uSunCol,uSkyTop,uSkyHor,uGround,uFogCol;
uniform float uFogDen,uExposure;
vec3 skyCol(vec3 d){
 vec3 c=mix(uSkyHor,uSkyTop,pow(clamp(d.y,0.,1.),.55));
 c=mix(c,uGround,smoothstep(.0,-.18,d.y));
 float s=max(dot(d,uSun),0.);
 return c+uSunCol*(pow(s,7.)*.05+pow(s,60.)*.2);
}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 finish(vec3 c,vec2 fc){
 c=pow(aces(c*uExposure),vec3(1./2.2));
 float n=fract(52.9829189*fract(dot(fc,vec2(.06711056,.00583715))));
 return c+(n-.5)/255.;
}
`;
export const surfaceVS=`#version 300 es
precision highp float;
layout(location=0) in vec3 aPos;layout(location=1) in vec3 aNrm;layout(location=2) in vec3 aCol;layout(location=3) in vec4 aMat;layout(location=4) in vec4 aExt;
uniform mat4 uVP;
#ifdef CAR
uniform mat4 uModel;uniform vec2 uWheel;
// Damage (crash.js / crashfx.js): x lost parts, y front and z rear crumple, w parts kept alone
// (a piece of debris); then left / right side dents, left / right front wing bend; bent corners.
uniform vec4 uDmgA,uDmgB,uSusp;
#endif
#ifndef DEPTH
uniform mat4 uShadowVP;
out vec3 vPos;out vec3 vNrm;out vec3 vCol;flat out vec4 vMat;out vec4 vExt;out vec4 vShadow;
#ifdef CAR
out vec3 vLocal;out vec3 vLocalN;
#endif
#endif
void main(){
 vec3 p=aPos,n=aNrm;
#ifdef CAR
 // Parts that can come off: wheels (bits 4 8 16 32) and the two front wing halves (1 2).
 // Every triangle lies in one part, so a part folded onto one point simply disappears.
 int part=aExt.w>1.5?(aExt.x<0.?4:8):aExt.w>.5?(aExt.x<0.?16:32):abs(aMat.x-10.)<.5?(aExt.x<0.?1:2):0;
 int lost=int(uDmgA.x+.5),keep=int(uDmgA.w+.5);
 if(keep>0?(part&keep)==0:(part&lost)!=0)p=vec3(0.,-4.,0.);
 else{
  if(part==1||part==2){float b=part==1?uDmgB.z:uDmgB.w,k=smoothstep(.12,.95,abs(p.x));p.y-=b*.15*k;p.z+=b*.07*k*sin(p.x*7.);}
  if(aExt.w<.5){
   float f=uDmgA.y,r=uDmgA.z,d=p.x<0.?uDmgB.x:uDmgB.y;
   if(f>0.){float k=1.-smoothstep(-2.85,-1.35,p.z);p.z+=f*.32*k;p.y-=f*k*(.045+.035*sin(p.x*11.+p.z*6.));p.x*=1.-f*.1*k;}
   if(r>0.){float k=smoothstep(1.45,2.5,p.z);p.z-=r*.28*k;p.y-=r*.07*k*(1.+sin(p.x*9.));}
   if(d>0.){float k=smoothstep(.3,.8,abs(p.x))*(1.-smoothstep(.55,1.75,abs(p.z+.15)));p.x-=sign(p.x)*d*.17*k;p.y-=d*.03*k*sin(p.z*8.);}
  }
 }
 if(aExt.w>.5){
  vec3 c=aExt.xyz;p-=c;
  float cs=cos(uWheel.x),sn=sin(uWheel.x);
  p=vec3(p.x,cs*p.y-sn*p.z,sn*p.y+cs*p.z);n=vec3(n.x,cs*n.y-sn*n.z,sn*n.y+cs*n.z);
  if(aExt.w>1.5){float c2=cos(uWheel.y),s2=sin(uWheel.y);p=vec3(c2*p.x+s2*p.z,p.y,-s2*p.x+c2*p.z);n=vec3(c2*n.x+s2*n.z,n.y,-s2*n.x+c2*n.z);}
  // A bent corner: the wheel leans in at the top, toes out and sits lower and further in.
  float b=aExt.w>1.5?(c.x<0.?uSusp.x:uSusp.y):(c.x<0.?uSusp.z:uSusp.w);
  if(b>0.&&keep==0){
   float a=b*.42*sign(c.x),ca=cos(a),sa=sin(a),t=b*.22*sign(c.x),ct=cos(t),st=sin(t);
   p=vec3(ca*p.x-sa*p.y,sa*p.x+ca*p.y,p.z);n=vec3(ca*n.x-sa*n.y,sa*n.x+ca*n.y,n.z);
   p=vec3(ct*p.x+st*p.z,p.y,-st*p.x+ct*p.z);n=vec3(ct*n.x+st*n.z,n.y,-st*n.x+ct*n.z);
   p+=vec3(-sign(c.x)*b*.07,-b*.05,0.);
  }
  p+=c;
 }
 vec4 w=uModel*vec4(p,1.);vec3 wn=mat3(uModel)*n;
#else
 vec4 w=vec4(p,1.);vec3 wn=n;
#endif
 gl_Position=uVP*w;
#ifndef DEPTH
 vPos=w.xyz;vNrm=wn;vCol=aCol;vMat=aMat;vExt=aExt;
 vShadow=uShadowVP*vec4(w.xyz+normalize(wn+1e-6)*.04,1.);
#ifdef CAR
 vLocal=p;vLocalN=n;
#endif
#endif
}`;
export const depthFS=`#version 300 es
precision mediump float;out vec4 o;void main(){o=vec4(1.);}`;
export const surfaceFS=`#version 300 es
precision highp float;precision highp sampler2DShadow;
in vec3 vPos;in vec3 vNrm;in vec3 vCol;flat in vec4 vMat;in vec4 vExt;in vec4 vShadow;
#ifdef CAR
in vec3 vLocal;in vec3 vLocalN;
uniform vec3 uMain,uAccent,uTrim,uFront,uWing;
uniform vec2 uFinish;uniform int uLivery;uniform float uRain,uRearVisible;
uniform sampler2D uDecals;uniform mat4 uModel;
#else
uniform vec4 uCars[8];uniform float uStart,uStudio;
#endif
uniform sampler2D uNoise;uniform sampler2DShadow uShadowMap;uniform float uShadowOn;uniform vec2 uTexel;
out vec4 outColor;
${common}
const float PI=3.14159265;
float shadowAt(){
 if(uShadowOn<.5)return 1.;
 vec3 p=vShadow.xyz/vShadow.w*.5+.5;
 if(p.x<0.||p.x>1.||p.y<0.||p.y>1.||p.z>1.)return 1.;
 vec2 t=uTexel*.75;
 float s=texture(uShadowMap,vec3(p.xy+vec2(-t.x,-t.y),p.z))+texture(uShadowMap,vec3(p.xy+vec2(t.x,-t.y),p.z))
  +texture(uShadowMap,vec3(p.xy+vec2(-t.x,t.y),p.z))+texture(uShadowMap,vec3(p.xy+vec2(t.x,t.y),p.z));
 vec2 e=smoothstep(0.,.06,p.xy)*smoothstep(1.,.94,p.xy);
 return mix(1.,s*.25,e.x*e.y);
}
vec3 envCol(vec3 r,float rough){
#ifdef LITE
 return mix(mix(uSkyHor,uSkyTop,clamp(r.y,0.,1.)),uGround,smoothstep(.0,-.3,r.y));
#endif
#ifdef CAR
 // Lacquer mirrors the world: a crisp horizon with darker ground below it.
 if(rough<.06){
  vec3 m=mix(uSkyHor,uSkyTop,pow(clamp(r.y,0.,1.),.55));
  m=mix(m,uGround*1.25,smoothstep(.012,-.045,r.y));
  float s=max(dot(r,uSun),0.);
  return m+uSunCol*(pow(s,7.)*.05+pow(s,60.)*.2);
 }
#endif
 vec3 c=skyCol(r);
 vec3 soft=mix(mix(uSkyHor,uSkyTop,.45),uGround,smoothstep(.15,-.35,r.y));
 return mix(c,soft,clamp(rough*1.25,0.,1.));
}
vec3 shade(vec3 base,float rough,float metal,float cc,vec3 N,vec3 V,float sh,float ao){
 rough=clamp(rough,.045,1.);
 vec3 L=uSun,H=normalize(L+V);
 float nl=max(dot(N,L),0.),nv=max(dot(N,V),1e-3),nh=max(dot(N,H),0.),vh=max(dot(V,H),0.);
 vec3 F0=mix(vec3(.04),base,metal);
 float a=rough*rough,a2=a*a,dd=nh*nh*(a2-1.)+1.,D=a2/(PI*dd*dd);
 float vis=.5/(nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2)+1e-5);
 vec3 F=F0+(1.-F0)*pow(1.-vh,5.);
 vec3 diff=(1.-metal)*base;
 vec3 col=(diff*(1.-F)/PI+min(D*vis,60.)*F)*uSunCol*nl*sh;
 vec4 r=rough*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);
 float a004=min(r.x*r.x,exp2(-9.28*nv))*r.x+r.y;vec2 AB=vec2(-1.04,1.04)*a004+r.zw;
 vec3 R=reflect(-V,N);
 vec3 irr=mix(uGround*.9,mix(uSkyHor,uSkyTop,.55),N.y*.5+.5);
 float so=ao*mix(.55,1.,sh);
 col+=diff*irr*ao+envCol(R,rough)*(F0*AB.x+AB.y)*so;
 if(cc>0.){
  float ca=.0049,dc=nh*nh*(ca-1.)+1.,Dc=ca/(PI*dc*dc);
  float Fc=.04+.96*pow(1.-vh,5.),Fe=.04+.96*pow(1.-nv,5.);
  col*=1.-Fe*cc;
  col+=(min(Dc*.25/(vh*vh+1e-3),120.)*Fc*uSunCol*nl*sh+envCol(R,.04)*Fe*so)*cc;
 }
 return col;
}
float hash2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
#ifdef CAR
// Panel-aware paint masks in car-local metres, shared by all three geometry LODs.
float stripe(float d,float width){return 1.-smoothstep(width*.65,width,abs(d));}
vec3 livery(vec3 p,int panel){
 float x=abs(p.x),z=p.z,y=p.y;
 if(panel==9)return uWing;
 if(panel==10){
  float lip=(uLivery==6?stripe(z+2.26,.042)*smoothstep(.5,.85,x):smoothstep(.82,.89,x));
  return mix(uFront,uTrim,lip*.94);
 }
 if(panel==1)return uAccent;
 if(uLivery==0){ // Papaya nose and prow, graphite sidepods and engine cover.
  float d=y-.52+.18*z;
  if(panel==8||panel==11)return mix(uAccent,uMain,smoothstep(.48,.55,y)*(1.-smoothstep(-.29,-.08,z)));
  return mix(uMain,uAccent,smoothstep(-.04,.04,z)*(1.-smoothstep(-.02,.09,d)));
 }
 if(uLivery==1){ // Silver arrow bodywork; teal PETRONAS sweep over black.
  float d=y-(.42-.11*z);
  vec3 c=panel==8?uAccent:mix(uAccent,uMain,smoothstep(-.013,.026,d));
  return mix(c,uTrim,stripe(panel==8?y-(.27-.1*z):d,.020));
 }
 if(uLivery==2){ // Gloss blue, yellow nose, red/yellow engine-cover motif.
  float d=z+2.36-.42*x;
  return mix(uMain,uTrim,(1.-smoothstep(-.011,.018,d))*smoothstep(.18,.3,y));
 }
 if(uLivery==3){ // Scuderia red, white shoulder band at the airbox/cockpit.
  float d=y-(.57-.12*z);
  if(panel==11)return uAccent;
  return mix(uMain,uAccent,smoothstep(-.015,.014,d)*smoothstep(-1.,-.65,z)*(1.-smoothstep(.85,1.06,z)));
 }
 if(uLivery==4){ // Racing Bulls blue lower edge, white upper body.
  float d=y-(.26+.09*z);
  if(panel==11)return mix(uMain,vec3(1.,.49,.01),smoothstep(.76,.89,y)*(1.-smoothstep(.51,.65,z)));
  return mix(mix(uAccent,uMain,smoothstep(-.026,.024,d)),uTrim,stripe(d,.019));
 }
 if(uLivery==5){ // Haas white side, black engine cover and fine red edge.
  float d=y-(.32+.11*z);
  if(panel==11)return mix(uAccent,uTrim,smoothstep(.77,.89,y));
  return mix(mix(uAccent,uMain,smoothstep(-.025,.023,d)),uTrim,stripe(d,.019));
 }
 if(uLivery==6){ // Williams gloss blue / white sidepod panel.
  float d=y-(.39-.16*z);
  if(panel==8)return mix(uMain,uTrim,(1.-smoothstep(.075,.10,abs(d))));
  return mix(uAccent,uMain,smoothstep(.19,.39,y));
 }
 if(uLivery==7){ // British racing green and the thin lime signature.
  float d=y-(.275-.065*z);
  return mix(mix(uAccent,uMain,smoothstep(-.04,.01,d)),uTrim,stripe(d,.015));
 }
 if(uLivery==8){ // Audi's titanium nose, black side and laser-red rear.
  float d=z-(.55-.83*x);
  if(panel==11)return mix(uMain,uTrim,smoothstep(.19,.72,z));
  return mix(mix(uMain,uAccent,smoothstep(-.75,-.30,d)),uTrim,smoothstep(.17,.37,d));
 }
 if(uLivery==9){ // Cadillac's intentional side-to-side black/silver contrast.
  return p.x<0.?mix(uAccent,uMain,smoothstep(.14,.2,y-.22*z)*.64):mix(uAccent,uMain,smoothstep(-.016,.022,y-.43-.14*z));
 }
 float d=y-(.41+.15*z); // Alpine blue / BWT pink.
 if(panel==0&&z<-1.05)return mix(uMain,uAccent,(1.-smoothstep(.10,.21,x))*smoothstep(-2.53,-2.34,z));
 return mix(panel==8?uTrim:uAccent,uMain,smoothstep(-.03,.025,d)*(1.-smoothstep(.50,1.32,z)));
}
// 2x2 twill carbon: tows alternate direction every two cells and catch the light along
// their length. Returns the weave brightness (0..1, flattened once cells are sub-pixel).
float twill(float px,out vec3 tow,out float blur){
 vec3 an=abs(vLocalN);bool sx=an.x>an.y&&an.x>an.z,sy=!sx&&an.y>an.z;
 vec2 q=sx?vLocal.zy:sy?vLocal.xz:vLocal.xy;q*=110.;
 vec2 cell=floor(q);float dir=mod(cell.x+cell.y,4.)<2.?1.:0.;
 vec2 f=fract(q);float fib=dir>.5?f.x:f.y;
 blur=clamp(px*110.*.8,0.,1.);
 vec3 ua=sx?vec3(0.,0.,1.):vec3(1.,0.,0.),ub=sx?vec3(0.,1.,0.):sy?vec3(0.,0.,1.):vec3(0.,1.,0.);
 tow=normalize(mat3(uModel)*(dir>.5?ub:ua));
 return mix(.55+1.8*fib*(1.-fib),.75,blur);
}
// Fine shut lines between body panels, with quarter-turn fasteners on the engine cover.
// They fade into a slight tint once thinner than a pixel, so far cars stay clean.
float seams(vec3 p,int panel,float px){
 float w=.0028,k=0.;
 float fade=clamp(w*2.5/max(px,1e-5),0.,1.);
 if(panel==0||panel==1)k=max(k,1.-smoothstep(w,w+px,abs(p.z+1.62))*step(.2,p.y));
 if(panel==11){
  k=max(k,1.-smoothstep(w,w+px,abs(p.z-1.06)));
  vec2 b=vec2(p.z-1.10,mod(p.y+.015,.075)-.0375);
  k=max(k,(1.-smoothstep(.007,.007+px,length(b)))*.8);
 }
 if(panel==8)k=max(k,(1.-smoothstep(w,w+px,abs(p.z-.24)))*step(.2,p.y));
 return k*fade;
}
vec4 mark(vec3 p,vec3 normal,int panel,float level){
 vec2 uv;float row;
 if(panel==0&&normal.y>.62&&p.z>-2.24&&p.z<-1.67&&abs(p.x)<.17){
  uv=vec2(.5-p.x/.34,(-1.67-p.z)/.57);row=0.;
 }else if(panel==8&&abs(normal.x)>.57&&p.y>.27&&p.y<.52&&p.z>-.38&&p.z<1.02){
  uv=vec2(.5-sign(p.x)*(p.z-.32)/1.40,(.52-p.y)/.25);row=1.;
 }else if(panel==9&&uRearVisible>.5&&abs(normal.x)<.42&&p.y>.94&&p.z>2.335&&abs(p.x)<.48){
  // Upper flap chord; the car is conventionally viewed from the rear.
  uv=vec2(.5+p.x/.96,(p.z-2.335)/.178);row=2.;
 }else if(panel==11&&abs(normal.x)>.61&&p.y>.69&&p.y<.92&&p.z>.26&&p.z<1.01){
  uv=vec2(.5-sign(p.x)*(p.z-.635)/.75,(.92-p.y)/.23);row=3.;
 }else return vec4(0.);
 // Gradients are taken before clamping so mip selection remains stable on edges.
 return textureLod(uDecals,vec2(clamp(uv.x,.017,.983),(clamp(uv.y,.02,.98)+row)*.25),level);
}
#endif
void main(){
 vec3 V=normalize(uCam-vPos);
 vec3 ng=normalize(cross(dFdx(vPos),dFdy(vPos)));if(dot(ng,V)<0.)ng=-ng;
 vec3 N=normalize(vNrm);if(dot(N,ng)<0.)N=-N;
 int kind=int(vMat.x+.5);
 vec3 base=vCol;float rough=vMat.y,metal=vMat.z,cc=vMat.w,ao=1.;vec3 emis=vec3(0.);
 float sh=shadowAt();
#ifdef CAR
 // Screen-space derivatives are taken once, outside any branch.
 float px=length(fwidth(vLocal));
 float decalLod=clamp(log2(max(1.,px*185.)),0.,3.);
 float flake=0.,pearl=0.,weave=0.;vec3 tow=vec3(0.);
 if(kind<=1||kind>=8){
  base=livery(vLocal,kind);
  vec4 ink=mark(vLocal,normalize(vLocalN),kind,decalLod);
  base=mix(base,ink.rgb,ink.a);
  float lum=dot(base,vec3(.2126,.7152,.0722)),bare=1.-ink.a;
  // Metallic paint: a coloured base coat with aluminium flakes under the clear coat,
  // rather than a bare metal surface, so silver and titanium cars keep their colour.
  flake=uFinish.y*bare;
  rough=mix(uFinish.x,.38,ink.a);metal=0.;
  // Near-black panels are satin, as on most current cars; decals are flat ink under the lacquer.
  float satin=(1.-smoothstep(.012,.035,lum))*bare;
  rough=mix(rough,.52,satin);cc*=1.-.55*satin;
  pearl=smoothstep(.45,.75,lum)*bare;
#ifndef LITE
  base*=1.-.62*seams(vLocal,kind,px);
  // Lower chassis and sidepod flanks are left as bare lacquered carbon, as on the real cars.
  float lo=kind==8?.2:.16;
  float bare_c=(kind==0||kind==8)?(1.-smoothstep(lo-.005,lo+.005,vLocal.y))*smoothstep(-2.,-1.8,vLocal.z):0.;
  if(bare_c>0.){
   float b;float w=twill(px,tow,b);
   base=mix(base,vec3(.024,.026,.03)*mix(.55,1.25,w),bare_c);
   rough=mix(rough,mix(.42,.26,w),bare_c);flake*=1.-bare_c;pearl*=1.-bare_c;
   weave=w*(1.-b)*bare_c;
  }
#endif
 }
 else if(kind==2){
#ifdef LITE
  base=vCol*.94;rough=.34;
#else
  float blur;weave=twill(px,tow,blur);
  base=vCol*mix(.55,1.25,weave);rough=mix(.42,.26,weave);
  weave*=1.-blur;
#endif
 }
 else if(kind==6){emis=vec3(9.,.25,.12)*uRain+vec3(.25,.0,.0);base=vec3(.2,.01,.01);}
 ao=mix(.6,1.,smoothstep(.02,.36,vLocal.y));
 float nv=max(dot(N,V),1e-3);
 // Pearl whites drift slightly cool at grazing angles; flake paint darkens off-axis (flop).
 base*=mix(vec3(1.),vec3(.95,.985,1.05),pearl*(1.-nv)*(1.-nv));
 vec3 col=shade(base*(1.-.45*flake*(1.-nv*.6)),rough,metal,cc,N,V,sh,ao)+emis;
 if(flake>0.){
  vec3 Hs=normalize(uSun+V),R=reflect(-V,N);
  float nl=max(dot(N,uSun),0.),nh=max(dot(N,Hs),0.),a2=.1296,dd=nh*nh*(a2-1.)+1.;
  vec3 tint=mix(base,vec3(dot(base,vec3(.333))),.25);
  // The flake lobe is broad, so a two-tone sky stands in for the full environment.
  vec3 env=mix(mix(uSkyHor,uSkyTop,clamp(R.y,0.,1.)),uGround,smoothstep(.05,-.25,R.y));
  vec3 fl=tint*(min(a2/(PI*dd*dd),8.)*.25*uSunCol*nl*sh+env*ao*.55)*pow(nv,.35);
#ifndef LITE
  // Individual flakes glint in sunlight when they are larger than a pixel.
  vec3 fc=floor(vLocal*700.);float h=hash2(fc.xy+fc.z*7.13);
  vec3 fn=normalize(N+(vec3(h,fract(h*37.1),fract(h*91.7))-.5)*.6);
  float g=pow(max(dot(fn,Hs),0.),300.)*step(.55,h)*clamp(1.-px*350.,0.,1.);
  fl+=vec3(1.,.97,.92)*uSunCol*nl*sh*g*1.5;
#endif
  col+=fl*flake;
 }
#ifndef LITE
 if(weave>0.){
  vec3 Hs=normalize(uSun+V);float th=dot(tow,Hs),sw=sqrt(max(1.-th*th,0.));
  col+=vec3(.8,.82,.86)*uSunCol*max(dot(N,uSun),0.)*sh*pow(sw,90.)*.22*weave;
 }
#endif
#else
 vec2 wp=vPos.xz;
 vec4 n1=texture(uNoise,wp*.23);
#ifdef LITE
 vec4 n2=n1.gbar;
#else
 vec4 n2=texture(uNoise,wp*.021);
#endif
 if(kind==10||kind==22){
  float g=n1.r*.6+n1.g*.4;
  base=vCol*(.74+.5*g)*(.84+.32*n2.b);
  if(kind==10){float lat=vExt.y,rub=exp(-lat*lat*.3)*(.55+.45*n2.g);base*=1.-.24*rub;rough=.7+.22*n1.a-.1*rub;}
  else rough=.66+.2*n1.a;
 }else if(kind==11){base=vCol*(.82+.25*n1.r);}
 else if(kind==12){float st=step(.5,fract(vExt.x*.5));base=mix(vec3(.55,.03,.025),vec3(.74),st)*(.84+.24*n1.r)*(.9+.2*n2.g);}
 else if(kind==13){
  float mow=step(.5,fract(vExt.x/12.));
  base=vCol*(.72+.42*n2.g)*(.86+.22*n1.r)*(vExt.x>0.?(mow>.5?1.08:.92):1.)*(.85+.3*n2.b);
 }else if(kind==14){base=vCol*(.62+.6*n1.r)*(.85+.3*n2.g);}
 else if(kind==15){base=vCol*(.8+.3*n2.g)*(.86+.2*n1.r)*mix(.5,1.,smoothstep(0.,.4,vExt.z));}
 else if(kind==16){
  vec2 q=vec2(vExt.x+vExt.z,vExt.x-vExt.z)/.13;
  vec2 gl=abs(fract(q-.5)-.5)/max(fwidth(q),vec2(1e-4));
  float wire=1.-min(min(gl.x,gl.y),1.);
  float distA=clamp(length(fwidth(q))*.12,0.,.38);
  float post=step(abs(fract(vExt.x/4.)-.5)*4.,.06)+step(2.75,vExt.z)+step(vExt.z,.05);
  float al=max(max(wire,distA),min(post,1.));
  float dith=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
#ifdef CUTOUT
  if(al<dith)discard;
#endif
 }else if(kind==17){base=vCol*(.65+.55*n1.g)*(.85+.3*n2.r);}
 else if(kind==18){
  // Spectators: one colour per seat, blended to the crowd's average once a seat is smaller than a pixel.
  vec2 cell=floor(vec2(vExt.x/.55,vExt.w));float h=hash2(cell);
  float blur=smoothstep(.12,.45,max(fwidth(vExt.x/.55),fwidth(vExt.z)*3.));
  if(vExt.z>.35){
   vec3 pc=h>.12?((.5+.5*cos(6.2832*(h*vec3(1.,.83,.71)+vec3(0.,.33,.67))))*.45+.05)*(step(.42,fract(vExt.x/.55))*.6+.4):vCol;
   base=mix(pc,vec3(.2,.18,.17),blur);
  }else base=vCol*(.8+.3*n1.r);
 }else if(kind==19){float on=step(vExt.w+.5,uStart);emis=vec3(14.,.35,.1)*on;base=mix(vec3(.08,.01,.01),vec3(.4,.02,.01),on);}
 else if(kind==20){float fr=step(fract(vExt.x/2.4),.05)+step(fract(vExt.z/1.85),.06);base=mix(vCol,vec3(.06),min(fr,1.));rough=mix(.05,.5,min(fr,1.));}
 else if(kind==21){float id=floor(vExt.x/1.3)+floor(vExt.z/.52)*3.;base=mod(id,2.)<1.?vCol:vec3(.72,.74,.78);
  float seam=step(fract(vExt.x/1.3),.03)+step(fract(vExt.z/.52),.05);base*=1.-.5*min(seam,1.);}
#ifndef LITE
 if(kind>=10&&kind<=14||kind==22){
  for(int i=0;i<8;i++){
   vec4 c=uCars[i];vec2 dd=wp-c.xy;
   float f=dot(dd,c.zw),l=dot(dd,vec2(-c.w,c.z));
   float e=length(vec2(l/1.08,f/2.75));
   ao*=mix(.3,1.,smoothstep(.5,1.18,e));
  }
 }
#endif
 if(uStudio>.5){
  vec2 xy=wp-uCars[0].xy;float r2=dot(xy,xy),f=dot(xy,uCars[0].zw),l=dot(xy,vec2(-uCars[0].w,uCars[0].z));
  base=mix(vec3(.021,.029,.047),vec3(.12,.144,.194),exp(-r2*.045));
  rough=.79;ao=mix(.21,1.,smoothstep(.52,1.6,length(vec2(l/1.13,f/2.61))));
 }
 vec3 col=shade(base,rough,metal,cc,N,V,sh,ao)+emis;
 if(kind==17){float bs=pow(max(dot(-V,uSun),0.),4.);col+=base*uSunCol*bs*.35*sh;}
#endif
 vec3 dv=vPos-uCam;float dist=length(dv);
 float f=1.-exp(-pow(dist*uFogDen,1.35));
 vec3 fc=uFogCol+uSunCol*pow(max(dot(dv/dist,uSun),0.),8.)*.06;
 col=mix(col,fc,clamp(f,0.,1.));
 vec3 rgb=finish(col,gl_FragCoord.xy);
#ifndef CAR
 if(uStudio>.5)rgb=mix(rgb,vec3(.13,.16,.21),smoothstep(9.,32.,length(wp-uCars[0].xy)));
#endif
 outColor=vec4(rgb,1.);
}`;
export const skyVS=`#version 300 es
const vec2 P[3]=vec2[3](vec2(-1.,-1.),vec2(3.,-1.),vec2(-1.,3.));
out vec2 vNdc;void main(){vNdc=P[gl_VertexID];gl_Position=vec4(vNdc,1.,1.);}`;
export const skyFS=`#version 300 es
precision highp float;
in vec2 vNdc;uniform mat4 uInvVP;uniform sampler2D uNoise;uniform float uTime,uHills;out vec4 outColor;
${common}
void main(){
 vec4 w=uInvVP*vec4(vNdc,1.,1.);vec3 d=normalize(w.xyz/w.w-uCam);
 vec3 c=skyCol(d);
 float az=atan(d.x,d.z)/6.2831853;
 if(d.y>0.){
  vec2 uv=d.xz/(d.y+.07)*.07+vec2(uTime*.0009,0.);
  float n=texture(uNoise,uv).b*.62+texture(uNoise,uv*3.1).g*.38;
  float cl=smoothstep(.52,.8,n)*smoothstep(.0,.22,d.y);
  vec3 lit=mix(vec3(1.),uSunCol*.45+.55,.5)*(.82+.25*max(dot(d,uSun),0.));
  c=mix(c,lit*mix(uSkyHor,vec3(1.),.6),cl*.78);
 }
 float h1=.006+uHills*(.022*texture(uNoise,vec2(az*3.,.31)).g+.012*texture(uNoise,vec2(az*11.,.62)).b);
 float h2=.002+uHills*(.012*texture(uNoise,vec2(az*5.,.13)).b+.006*texture(uNoise,vec2(az*17.,.83)).g);
 vec3 hillFar=mix(uGround,uFogCol,.72),hillNear=mix(uGround,uFogCol,.5);
 c=mix(c,hillFar,smoothstep(h1+.0015,h1-.0015,d.y));
 c=mix(c,hillNear,smoothstep(h2+.0012,h2-.0012,d.y));
 c=mix(c,uFogCol,smoothstep(.0,-.02,d.y));
 outColor=vec4(finish(c,gl_FragCoord.xy),1.);
}`;
export const sparkVS=`#version 300 es
layout(location=0) in vec4 aP;uniform mat4 uVP;uniform float uScale;out float vLife;
void main(){gl_Position=uVP*vec4(aP.xyz,1.);vLife=aP.w;gl_PointSize=clamp(uScale*(.5+aP.w)/gl_Position.w,1.,14.);}`;
export const sparkFS=`#version 300 es
precision mediump float;in float vLife;out vec4 o;
void main(){vec2 q=gl_PointCoord-.5;float a=smoothstep(.5,.1,length(q))*vLife;o=vec4(mix(vec3(1.,.35,.05),vec3(1.,.9,.6),vLife)*a,a);}`;
// Smoke from damaged and spinning cars (crashfx.js): soft grey puffs that grow and fade.
export const smokeVS=`#version 300 es
layout(location=0) in vec4 aP;layout(location=1) in vec2 aQ;uniform mat4 uVP;uniform float uScale;out float vLife;out float vShade;
void main(){gl_Position=uVP*vec4(aP.xyz,1.);vLife=aP.w;vShade=aQ.y;gl_PointSize=aP.w>0.?clamp(uScale*aQ.x/gl_Position.w,1.,160.):0.;}`;
export const smokeFS=`#version 300 es
precision mediump float;in float vLife;in float vShade;uniform vec3 uTint;out vec4 o;
void main(){vec2 q=gl_PointCoord-.5;float r=length(q);if(vLife<=0.||r>.5)discard;
 float a=(1.-smoothstep(0.,.5,r))*min(1.,vLife*2.)*vLife*.42;o=vec4(uTint*vShade*a,a);}`;
