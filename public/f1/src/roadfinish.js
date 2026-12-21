// Only included in the STREET variant of surfaceFS. Reflectance, radiance and
// blending of pigments are linear until the common exposure and tone curve.
export const roadFinish=`
uniform int uRoad;
uniform bool uClub,uGlazing,uCapture;
uniform vec4 uAxles; // front & rear centres along z, radii
uniform vec4 uCabin; // windscreen foot, rear screen foot, half width, corner pull
uniform vec2 uRims;  // front and rear wheel metal radii
#ifndef LITE
uniform highp samplerCube uScene;
#endif
float panel(float x,float r,float blur){
 return 1.-smoothstep(r-blur,r+blur,abs(x));
}
// A finite studio. Reflecting into the walls rather than using a highlight stuck
// to the camera gives long, moving bands of light across curved sheet metal.
vec3 photoBay(vec3 ray,float blur){
 vec3 p=vLocal-vec3(0.,.78,0.);
 vec3 r=transpose(mat3(uModel))*ray;
 vec3 farSide=(vec3(4.6,3.4,5.8)-sign(r)*p)/max(abs(r),vec3(.0001));
 float dist=min(farSide.x,min(farSide.y,farSide.z));
 vec3 hit=p+r*dist;
 float b=.035+dist*blur;
 float h=hit.y,d=abs(hit.x),z=abs(hit.z);
 // Neutral sweep, black flags and a diffused graduated backdrop.
 vec3 env=vec3(.016,.021,.03)+vec3(.12,.145,.18)*smoothstep(-.3,2.8,h);
 float side=smoothstep(4.4-b,4.6+b,d);
 float end=smoothstep(5.6-b,5.8+b,z);
 float roof=smoothstep(3.23-b,3.4+b,h);
 float glow=exp(-.65*(h-1.)*(h-1.));
 env+=glow*(.15+.24*end)*vec3(.8,.87,1.);
 // Cool suspended diffusion fabric with a dark negative-fill stripe on one side.
 float key=panel(hit.x+.47,1.64,b)*panel(hit.z+.2,3.92,b);
 float strip=panel(hit.x-2.26,.24,b)*panel(hit.z-.28,3.48,b);
 env+=roof*(key*(3.15+.36*hit.z)+strip*5.6)*vec3(.96,.98,1.);
 // Tall edge cards and side strip boxes. Keep long, uninterrupted specular lines.
 float rail=panel(h-1.56-.075*hit.z,.23,b)*panel(hit.z,4.62,b);
 float low=panel(h+.13,.056,b*.76)*panel(hit.z-.14,3.25,b);
 float wall=panel(h-.67,.52,b*.85)*panel(hit.z+.7,3.75,b);
 float uprights=panel(z-4.52,.39,b)*panel(h-1.05,1.55,b);
 env+=side*((rail*4.6+low*1.45+wall*1.05)*vec3(.85,.935,1.)+uprights*2.9);
 env+=end*vec3(1.,.935,.82)*(panel(h-1.94,.61,b)*panel(hit.x+.42,3.3,b)*3.75
      +panel(d-2.83,.36,b)*panel(h-.81,1.24,b)*2.85);
 float floorLight=.045+.11*smoothstep(.05,.75,-r.y);
 return mix(env,vec3(floorLight),smoothstep(.12-blur,.38+blur,-r.y));
}
vec3 reflection(vec3 ray,float rough,float footprint){
 float blur=rough*rough+.5*min(footprint,.1);
 if(uStudio>.5)return photoBay(ray,blur);
 vec3 sky=mix(uSkyHor,uSkyTop,pow(max(ray.y,0.),.55));
#ifndef LITE
 float lod=clamp(log2(max(1.,blur*78.)),0.,6.);
 vec2 cloud=ray.xz/(.18+max(0.,ray.y));
 float cover=textureLod(uNoise,cloud*.36,lod*.55).b;
 sky=mix(sky,vec3(1.05,1.03,.99),smoothstep(.45,.8,cover)*.78);
#endif
 float edge=.014+blur;
 // Treeline between the buildings where the probe sees open sky.
 float ridge=.085+.04*sin(ray.x*34.)*cos(ray.z*23.)+.03*sin(ray.z*97.);
 sky=mix(vec3(.062,.093,.07),sky,smoothstep(ridge-edge,ridge+edge,ray.y));
 sky=mix(sky,uGround*.78,smoothstep(-edge,edge,-ray.y));
#ifndef LITE
 if(uCapture){
  vec4 scene=textureLod(uScene,ray,lod);
  sky=sky*(1.-scene.a)+scene.rgb*1.28;
 }
#endif
 return sky+uSunCol*.10*pow(max(dot(ray,uSun),0.),15.);
}
// Decal atlas, unpremultiply sRGB before moving to linear colour. Clamp each
// island to its gutter so mipmaps don't pick up a number from the opposite side.
vec4 clubInk(vec3 p,vec3 n,float px){
 if(!uClub||uRoad==5)return vec4(0.);
 float s=p.z/4.8+.5;
 vec3 a=abs(n);
 bool tail=p.z>1.78&&a.z>.55&&p.y<1.;
 bool side=!tail&&abs(p.x)>.665&&a.x>.16&&a.z<.82&&p.y<1.15;
 bool top=a.y>.36&&p.y>.34&&abs(p.x)<.8;
 if(uRoad==4&&abs(p.x)<.2)top=p.y>.885||(p.z<0.&&p.y>.59);
 if(!(tail||side||top))return vec4(0.);
 float h=clamp(p.y/4.8,.012,.238);
 vec2 uv=side?vec2(p.x>0.?1.-s:s,(p.x>0.?.5:.25)-h):vec2(s,.75-p.x/4.8);
 if(tail)uv=vec2(.5+p.x/4.8,1.25-h);
 uv.y*=.8;
 float lod=log2(max(1.,float(textureSize(uDecals,0).x)*px*.14));
 vec4 d=textureLod(uDecals,uv,min(lod,5.));
 if(side&&uRoad==4)d*=1.-smoothstep(1.79,2.04,p.z);
 return vec4(pow(d.rgb/max(d.a,.001),vec3(2.2)),d.a);
}
// GGX with correlated Smith visibility. Small lights broaden with the pixel's
// normal cone on a tightly curved rim or lamp instead of flashing on one pixel.
float specular(float r,float nl,float nv,float nh,float cone){
 float a2=max(.00008,r*r*r*r+min(.08,cone*cone*.24));
 float d=nh*nh*(a2-1.)+1.;
 float gv=nl*sqrt(nv*nv*(1.-a2)+a2),gl=nv*sqrt(nl*nl*(1.-a2)+a2);
 return min(115.,a2/(PI*d*d)*.5/(gv+gl+.00001));
}
float cavity(vec3 p){
 float d=min(length(vec2(p.y-uAxles.z,p.z-uAxles.x))-uAxles.z,
             length(vec2(p.y-uAxles.w,p.z-uAxles.y))-uAxles.w);
 float arch=smoothstep(.60,.87,abs(p.x))*(1.-smoothstep(-.024,.092,d));
 return (.36+.64*smoothstep(.018,.53,p.y))*(1.-.38*arch);
}
vec3 street(int kind,vec3 N,vec3 V,float sh,float px,float cone,inout float alpha){
 vec3 p=vLocal,n=normalize(vLocalN),base=vCol;
 float rough=vMat.y,metal=vMat.z,coat=vMat.w,flake=0.,pearl=0.;
 vec3 L=uSun,H=normalize(L+V),emission=vec3(0.);
 float nv=clamp(dot(N,V),.001,1.),nl=max(0.,dot(N,L)),vh=clamp(dot(V,H),0.,1.);
 float nv5=pow(1.-nv,5.),vh5=pow(1.-vh,5.);
 bool studio=uStudio>.5;
 if(studio)sh=mix(.68,1.,sh);
 float ao=cavity(p),clear=.123;
 bool paint=kind==7&&coat>.99;
 float tape=0.;
 if(paint){
  // The inner deck is the dash and parcel shelf under the glasshouse.
  float inset=uCabin.w*pow(abs(p.x)/uCabin.z,2.);
  bool inside=coat>1.01&&abs(p.x)<uCabin.z&&p.z>uCabin.x+inset&&p.z<uCabin.y-inset;
  if(inside)return vec3(.006,.008,.012)*(.54+.3*nv);
  coat=1.;metal=0.;
  // Separate colour and flake layers under dielectric clear. Strong colour
  // travel in blue mica, very little in the warm white and solid red finishes.
  if(uRoad==1){base*=vec3(1.48,.48,.32);clear=.132;}
  if(uRoad==2){base*=vec3(1.012,.965,.90);clear=.155;pearl=.45;flake=.065;}
  if(uRoad==3){base*=vec3(.19,1.88,1.41);flake=.84;pearl=.7;clear=.107;}
  if(uRoad==4){base*=vec3(1.48,.64,.18);flake=.32;clear=.115;}
  if(uRoad==5){
   // Translucent dye over a polished, plated base. Use the open bonnet's
   // rest coordinates so the two ribbons stay registered through the hinge.
   float aa=clamp(px*.75,.001,.038);
   float stripe=panel(abs(p.x)-.138,.115,aa);
   float rocker=panel(p.y-.285-.008*p.z,.043,aa)*panel(p.z+.18+.35*(p.y-.285),.751,aa)*smoothstep(.72,.83,abs(p.x));
   tape=uClub?rocker:stripe;
   vec3 dye=uClub?mix(vec3(.47,.413,.348),vec3(.68,.003,.009),rocker):
                      mix(vec3(.00032,.085,.99),vec3(.093,.677,.988),stripe);
   // Absorption through the clear colour coat increases at grazing angles.
   base=pow(dye,vec3(1.+.31*(1.-nv)));
   metal=.98;rough=.179;clear=.094;
  }
  vec4 ink=clubInk(p,n,px);
  base=mix(base,ink.rgb,ink.a);
  flake*=1.-ink.a;pearl*=1.-ink.a;
  clear+=.042*ink.a;
  if(uRoad==4&&ink.a>.01)clear+=.185*ink.a*(1.-smoothstep(.02,.13,ink.r));
  base*=mix(vec3(1.),vec3(.68,.85,1.15),pearl*(1.-nv));
  base*=1.-flake*.59*(1.-nv*.7);
#ifndef LITE
  // Orange peel and tiny flake glints in object space. The specular normal
  // drifts by a fraction of a degree; fade unresolved detail at race distance.
  vec2 uv=p.xz+vec2(.41,.86)*p.y;
  vec4 grain=textureLod(uNoise,uv*1.05,log2(max(1.,px*185.)));
  float detail=1.-smoothstep(.002,.012,px);
  float peel=uRoad==5?.16:1.;
  N=normalize(N+mat3(uModel)*(grain.rga-.5)*vec3(.008,.006,.009)*detail*peel);
  float glint=smoothstep(.71,.97,grain.a)*detail*flake*.67;
  emission+=glint*(.06+pow(max(0.,dot(N,H)),30.))*(studio?vec3(.56):uSunCol)*nl*sh;
#endif
 }else if(kind==5){
  // Real geometry is visible through both panes on the close mesh.
  float f=.041+.959*nv5;
  vec3 env=reflection(reflect(-V,N),.064,cone)*mix(.8,1.,sh);
  float heater=p.z>.94&&uRoad!=1&&uRoad!=5?bars(p.y*36.,.037,px*32.):0.;
  vec3 tint=mix(vec3(.009,.019,.024),vec3(.021,.043,.059),smoothstep(.77,1.31,p.y));
  if(uRoad==1&&p.z>.53)tint*=.26;
  float opacity=(uRoad==5?.68:uRoad==4?.48:.405)+.42*f;
  if(uRoad==5){
   tint*=.57;
   if(abs(n.x)<.48)env*=.46;
  }
  // The darker perimeter frit follows the rake of the glass.
  float rim=1.-smoothstep(.009,.047,p.y-(uRoad==1?.691:uRoad==2?.814:uRoad==3?.836:.866));
  opacity=mix(opacity,.83,rim);
  if(uGlazing)alpha=gl_FrontFacing?min(opacity,1.):.69;
  else alpha=1.;
  vec3 light=gl_FrontFacing?env*f:vec3(0.);
  if(studio&&gl_FrontFacing){
   vec3 ray=transpose(mat3(uModel))*reflect(-V,N);
   float softbox=smoothstep(.38,.96,ray.y-.24*ray.x);
   light+=vec3(.018,.029,.04)*softbox;
  }
  light+=uSunCol*(studio?.22:1.)*sh*nl*specular(.135,nl,nv,max(dot(N,H),0.),cone)*(.042+.958*vh5);
  if(uRoad==5)light*=.54;
  return tint+light/max(.48,alpha)+vec3(.02,.012,.006)*heater;
 }else if(kind==2){
  // Lacquered carbon. Filter the weave away before it falls below pixel size.
  float pattern=.5;
#ifndef LITE
  vec3 at=abs(n);
  vec2 uv=at.y>max(at.x,at.z)?p.xz:at.x>at.z?p.zy:p.xy;
  vec2 cell=uv*157.;
  float orientation=step(2.,mod(floor(cell.x)+floor(cell.y),4.));
  float thread=mix(fract(cell.x),fract(cell.y),orientation);
  float lit=mix(abs(dot(H,uModel[0].xyz)),abs(dot(H,uModel[2].xyz)),orientation);
  pattern=mix(.5,(1.-thread*.7)*(.32+lit),1.-smoothstep(.001,.007,px));
#endif
  base=vec3(.009,.011,.014)*(.6+1.45*pattern);metal=.32;coat=.62;clear=.235;
 }else if(kind==3){
  vec3 q=p-vExt.xyz;float r=length(q.yz),rim=vExt.w>1.5?uRims.x:uRims.y;
  float t=(r-rim)/max(.01,vExt.y-rim);
  float shoulder=smoothstep(.76,.97,t);
  float bead=panel(t-.19,.016,.018)+panel(t-.72,.012,.017);
  base=vec3(.017,.018,.02)*(.7+.55*shoulder+.26*bead);
  rough=.64+.24*shoulder;
#ifndef LITE
  float angle=atan(q.y,q.z+.000001);
  float grooves=bars(abs(q.x)*19.+.05,.11,px*16.);
  float cuts=bars(angle*12.41+abs(q.x)*4.,.13,px*28.);
  base*=1.-shoulder*.7*max(grooves,cuts);
#endif
  ao=mix(.42,1.,smoothstep(0.,.17,p.y))*(1.-.45*smoothstep(.55,1.,t)*smoothstep(.28,.62,p.y));
 }else if(kind==6){
  float prism=bars(p.y*147.,.41,px*118.)*bars(p.x*109.,.61,px*90.);
  base=vec3(.41,.0008,.002)*(.52+.56*prism);
  rough=.155;coat=1.;clear=.11;
  emission=vec3(1.,.006,.001)*(.19+uRain*4.2)*(.75+.59*prism);
 }else if(kind==7&&coat>.89){
  // Fluted light covers and polished reflectors.
  vec2 uv=abs(n.y)>.65?p.xz:p.xy;
  float prism=bars(uv.x*98.,.55,px*82.)*.56+bars(uv.y*133.,.53,px*107.)*.44;
  base*=.49+prism*.94;metal=.28;clear=.097;
 }else if(kind==7&&rough>.83){
  if(uRoad==5&&p.z< -2.08&&p.y>.149&&p.y<.726){
   // Regular hexagonal core with a narrow bevel along each stamped edge.
   vec2 uv=p.xy*26.;
   vec2 s=vec2(1.,1.73205),a=mod(uv,s)-s*.5,b=mod(uv+s*.5,s)-s*.5;
   vec2 cell=abs(dot(a,a)<dot(b,b)?a:b);
   float e=max(cell.x,dot(cell,vec2(.5,.866025)));
   // The recessed openings receive far less studio fill than their edges.
   float bevel=mix(smoothstep(.33,.48,e),.28,smoothstep(.004,.022,px));
   base=vec3(.001+.038*bevel);
   ao*=.12+.59*bevel;
   rough=.61-.2*bevel;metal=.28;
  }else{
   vec2 uv=vec2(abs(n.x)>.7?p.z:p.x,p.y)*79.;
   uv.x+=.5*mod(floor(uv.y),2.);
   float edge=smoothstep(.33,.51,length(fract(uv)-.5));
   base=base*.31+vec3(.045)*mix(edge,.25,smoothstep(.003,.014,px));
   ao*=.65;
  }
 }else if(kind==14||kind==15){
  vec3 q=p-vExt.xyz;
  float r=length(q.yz),heat=uDash.w*(vExt.z<0.?1.:.7);
  float rings=bars(r*173.,.52,px*120.);
  base*=.64+.33*rings;
#ifndef LITE
  if(kind==14&&(uRoad==1||uRoad==4||uRoad==5)&&r>.095){
   float row=floor(r*57.);
   vec2 hole=fract(vec2(r*57.,atan(q.y,q.z+.00001)*(14./PI)+row*.28))-.5;
   base*=mix(.17,1.,smoothstep(.125,.269+px*17.,length(hole)));
  }
#endif
  emission=vec3(1.,.23,.014)*heat*heat*smoothstep(.1,.16,r);
 }
 vec3 R=reflect(-V,N);
 float nh=clamp(dot(N,H),0.,1.);
 float side=abs(dot(N,uModel[0].xyz));
 // Broad diffuse lights, separated from the much sharper clear-coat reflection.
 vec3 irr=mix(uGround*.74,mix(uSkyHor,uSkyTop,.57),N.y*.5+.5);
 vec3 key=uSunCol*(nl*sh/PI);
 if(studio){
  irr=vec3(.11,.123,.145)+vec3(.22)*(.5+.5*N.y);
  irr+=vec3(.24,.245,.255)*side*smoothstep(.12,.83,p.y);
  irr+=vec3(.19)*max(0.,dot(N,uModel[2].xyz));
  key*=.86;
 }
 vec3 col=base*(irr*ao+key)*(.955*(1.-metal));
 vec3 env=reflection(R,coat>.5?clear:rough,cone);
 if(paint&&uRoad==5){
  if(studio){
   // The long softbox and the negative fill below it reflect in the chrome.
   // Their height changes with both incident angle and position in the bay.
   vec3 r=transpose(mat3(uModel))*R;
   float h=r.y+.198*(p.y-.64)-.035*r.z;
   float b=.023+min(.066,cone);
   float wall=smoothstep(.04,.54,abs(r.x));
   float band=panel(h+.046,.075,.036+b);
   float low=panel(h+.442,.062,.053+b);
   float gradient=mix(.65,1.65,smoothstep(-.15,.01,h));
   vec3 cards=vec3(.007+.89*gradient*band+.36*low+1.4*panel(h-.271,.033,b));
   env=env*.255+mix(vec3(.017),cards,wall);
  }else env=env*.73+vec3(.028);
  // Separate, tinted reflection from the plating and untinted dielectric
  // highlight. At the limits of the light panels the dye shifts toward cyan.
  float lum=dot(env,vec3(.22,.69,.09));
  if(!uClub){
   base.g*=mix(mix(.53,1.84,smoothstep(.12,1.37,lum)),1.,tape);
   base.b*=1.-.26*(1.-tape)*(1.-smoothstep(.08,.44,lum));
  }
  vec3 plated=base*(env+irr*(studio?.033:.093)+key*.019);
  // Printed stripes return more diffuse fill than bare plated metal.
  plated+=tape*(uClub?vec3(.045,.001,.001):vec3(.011,.14,.24))*(studio?1.:.48);
  float edge=.005+.38*nv5,fade=ao*mix(.51,1.,sh);
  vec3 gleam=specular(clear,nl,nv,nh,cone)*(.039+.84*vh5)*uSunCol*nl*sh*(studio?.28:1.);
  return (plated*(1.-edge)+env*(edge+.033*smoothstep(1.41,2.32,lum)))*fade+gleam;
 }
 // Vertical alloy surfaces pick up a wide fill card low on the studio wall.
 // Keep the black wheel's clear highlights separate from its dark substrate.
 if(vExt.w>.5&&vExt.w<2.5&&kind!=3){
  env+=vec3(studio?.31:.16)*(.62+.38*N.y);
  if(kind==7&&uRoad==4){coat=.68;clear=.19;}
 }
 if(kind==4)env+=vec3(.115,.123,.131);
 if(uRoad==5&&kind==2&&p.y>1.06)env*=.22;
 if(uRoad==5&&vExt.w<.5&&p.z<-.80&&p.z> -2.20&&abs(p.x)<.67&&p.y<.88){
  // The fenders and cowl block most of the light in the lower engine bay.
  float light=mix(.27,.94,smoothstep(.53,.85,p.y))*(1.-.47*smoothstep(.46,.67,abs(p.x)));
  env*=light;col*=light;
 }
 float so=ao*mix(.55,1.,sh);
 float spec=specular(rough,nl,nv,nh,cone);
 vec3 F0=mix(vec3(.039),base,metal);
 float weight=1.-.94*coat*(1.-metal);
 col+=weight*((F0+(1.-F0)*vh5)*spec*uSunCol*nl*sh
    +env*(F0+(1.-F0)*nv5*(1.-rough))*(1.-.6*rough)*so);
 if(flake>0.){
  vec3 pigment=mix(base,vec3(dot(base,vec3(.21,.72,.07))),uRoad==3?.052:.20);
  float glint=specular(.49,nl,nv,nh,cone);
  col+=pigment*flake*(glint*.43*uSunCol*nl*sh+reflection(R,.46,cone)*so*.43)*sqrt(nv);
 }
 if(coat>0.){
  float fe=.041+.84*nv5,fc=.041+.959*vh5;
  col*=1.-fe*coat;
  col+=coat*(env*fe*so+specular(clear,nl,nv,nh,cone)*fc*nl*sh*uSunCol*(studio?.27:1.));
 }
 return col+emission;
}
`;
