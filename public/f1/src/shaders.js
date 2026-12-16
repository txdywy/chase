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
 if(aExt.w>.5){
  vec3 c=aExt.xyz;p-=c;
  float cs=cos(uWheel.x),sn=sin(uWheel.x);
  p=vec3(p.x,cs*p.y-sn*p.z,sn*p.y+cs*p.z);n=vec3(n.x,cs*n.y-sn*n.z,sn*n.y+cs*n.z);
  if(aExt.w>1.5){float c2=cos(uWheel.y),s2=sin(uWheel.y);p=vec3(c2*p.x+s2*p.z,p.y,-s2*p.x+c2*p.z);n=vec3(c2*n.x+s2*n.z,n.y,-s2*n.x+c2*n.z);}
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
uniform vec3 uMain,uAccent,uTrim;uniform float uPattern,uRain;
#else
uniform vec4 uCars[8];uniform float uStart;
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
vec3 livery(vec3 p){
 float m;vec3 c;
 if(uPattern<.5){m=p.y-(.47-.1*p.z);c=m<0.?uAccent:uMain;}
 else if(uPattern<1.5){m=(.075+.05*smoothstep(-1.,1.5,p.z))-abs(p.x);c=(m>0.&&p.y>.5)?uAccent:uMain;if(p.y<.5)m=1.;}
 else{m=p.z-(.15+.8*(p.y-.45));c=m>0.?uAccent:uMain;}
 c=mix(c,uTrim,(1.-smoothstep(.007,.013,abs(m)))*.95);
 if(p.z<-2.3)c=mix(c,uAccent,smoothstep(-2.3,-2.36,p.z));
 return c;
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
 if(kind==0)base=livery(vLocal);
 else if(kind==1)base=uAccent;
 else if(kind==2){
  vec3 an=abs(vLocalN);vec2 q=an.x>an.y&&an.x>an.z?vLocal.zy:an.y>an.z?vLocal.xz:vLocal.xy;q*=95.;
  vec2 cell=floor(q);float dir=mod(cell.x+cell.y,4.)<2.?1.:0.;
  vec2 f=fract(q);float fib=dir>.5?f.x:f.y;
  float w=mix(.55+.45*sin(fib*PI),.75,clamp(length(fwidth(q))*.8,0.,1.));
  base=vCol*mix(.55,1.25,w);rough=mix(.42,.28,w);
 }
 else if(kind==6){emis=vec3(9.,.25,.12)*uRain+vec3(.25,.0,.0);base=vec3(.2,.01,.01);}
 ao=mix(.42,1.,smoothstep(.02,.42,vLocal.y));
 vec3 col=shade(base,rough,metal,cc,N,V,sh,ao)+emis;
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
 vec3 col=shade(base,rough,metal,cc,N,V,sh,ao)+emis;
 if(kind==17){float bs=pow(max(dot(-V,uSun),0.),4.);col+=base*uSunCol*bs*.35*sh;}
#endif
 vec3 dv=vPos-uCam;float dist=length(dv);
 float f=1.-exp(-pow(dist*uFogDen,1.35));
 vec3 fc=uFogCol+uSunCol*pow(max(dot(dv/dist,uSun),0.),8.)*.06;
 col=mix(col,fc,clamp(f,0.,1.));
 outColor=vec4(finish(col,gl_FragCoord.xy),1.);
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
