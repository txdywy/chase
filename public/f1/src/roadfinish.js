// Only included in the STREET variant of surfaceFS. Reflectance, radiance and
// blending of pigments are linear until the common exposure and tone curve.
export const roadFinish=`
uniform int uRoad;
uniform bool uClub,uGlazing,uCapture; // uClub: artwork on the paint (GT500: the rocker stripe)
uniform vec3 uPaint,uStripe;  // body colour over the mesh's own (GT500: dye and stripe)
uniform vec4 uCoat; // flake (below zero on the later cars: solid enamel, no plating), pearl, clear-coat roughness, satin film
uniform vec4 uAxles; // front & rear centres along z, radii
uniform vec4 uCabin; // windscreen foot, rear screen foot, half width, corner pull
uniform vec4 uCollectorAtlas; // half length, height scale, side width, rear plane (in metres); x=0 preserves legacy mapping
uniform vec2 uRims;  // front and rear wheel metal radii
uniform float uFrit; // height of the dark band along the bottom of the glass
#ifndef LITE
uniform highp samplerCube uScene;
#endif
float panel(float x,float r,float blur){
 return 1.-smoothstep(r-blur,r+blur,abs(x));
}
// A finite studio, lit the way cars are photographed: one softbox longer than the car overhead,
// walls that fade from light at eye height to dark at the floor, and one thin tube along each side.
// Reflecting into the walls of a room, rather than using a highlight stuck to the camera, gives long
// bands of light that travel along the sheet metal as the car turns: one clean line down each shoulder.
vec3 photoBay(vec3 ray,float blur){
 vec3 p=vLocal-vec3(0.,.78,0.);
 vec3 r=transpose(mat3(uModel))*ray;
 vec3 farSide=(vec3(4.6,3.1,6.2)-sign(r)*p)/max(abs(r),vec3(.0001));
 float dist=min(farSide.x,min(farSide.y,farSide.z));
 vec3 hit=p+r*dist;
 float b=.04+dist*blur,h=hit.y,d=abs(hit.x),z=abs(hit.z);
 float side=smoothstep(4.4-b,4.6+b,d),end=smoothstep(6.-b,6.2+b,z),roof=smoothstep(2.95-b,3.1+b,h);
 // graduated walls: dark at the floor, light at the height of the glass, darker again above
 float wall=smoothstep(-.62-b,.95+b,h)*(1.-.72*smoothstep(1.1,2.9,h));
 vec3 env=vec3(.013,.016,.021)+vec3(.74,.84,1.)*wall*(.5*side+.66*end);
 // overhead softbox, brightest down the middle and falling off towards its long edges
 float box=panel(hit.x,1.42,.16+b)*panel(hit.z,3.7,.45+b);
 env+=roof*box*(3.5-.95*d*d)*vec3(1.,.99,.97);
 // a tube light along each wall and a tall soft card beyond each corner
 env+=side*panel(h-1.98,.13,.03+b)*panel(hit.z,4.5,.5+b)*4.6*vec3(.94,.97,1.);
 env+=end*panel(d-2.1,.95,.3+b)*panel(h-.95,.8,.25+b)*1.5*vec3(1.,.96,.9);
 // satin floor: a little of the softbox comes back up beside the car
 float ground=smoothstep(.0,.9,-r.y);
 return mix(env,vec3(.028,.031,.037)+vec3(.06,.064,.07)*ground,smoothstep(.02-blur,.10+blur,-(h+.70)));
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
 // JCP47's offset roundel shares a footprint with the stationary frame.
 // Suppress the print on the inside of the hinged skin and on the chassis.
 if(uRoad==4023){
  if(p.z>1.34&&(p.y<.69||n.y<.12))return vec4(0.);
  if(abs(p.x)>.66&&p.z>-.58&&p.z<.76&&p.x*n.x<0.)return vec4(0.);
 }
 // HRX26 and HWW86 carry the wordmark on the wing. The deck below
 // shares its plan coordinates but must not receive a second print.
 if((uRoad==921||uRoad==930)&&p.z>1.83&&abs(p.x)<.66&&p.y>.70&&p.y<1.01)return vec4(0.);
 // The 962's cast endplates have gold inner faces.
 if(uRoad==936&&p.z>1.7&&p.y>.69&&p.x*n.x<0.)return vec4(0.);
 // Independent collector packs may be wider, shorter or taller than legacy
 // models. Keep real metres and choose the correct decal island from normals.
 if(uCollectorAtlas.x>0.){
  float unit=2.*uCollectorAtlas.x,s=p.z/unit+.5,h=clamp(p.y*uCollectorAtlas.y/unit,.012,.238);
  vec3 a=abs(n);
  bool tail=p.z>uCollectorAtlas.w&&a.z>.55&&p.y*uCollectorAtlas.y<1.5;
  bool side=!tail&&abs(p.x)>uCollectorAtlas.z&&a.x>.16&&a.z<.82&&p.y*uCollectorAtlas.y<1.48;
  bool top=a.y>.36&&p.y>.26&&abs(p.x)<uCollectorAtlas.z*1.52;
  // (the redrawn 100% castings: what looks down takes nothing from above, so that a stripe over the bonnet ends at its edge; a face that looks forward takes what the flank has at the nose, so that flames begin at the grille)
  // (the wings of the cars of the thirties, marked in their material, take none; the flanks of those cars stand close together, their decks do not)
  if(uRoad==1999||uRoad==1998){if(vMat.z>.055&&vMat.z<.075)return vec4(0.);top=a.y>.36&&p.y>.26&&abs(p.x)<max(.75,uCollectorAtlas.z*1.52)&&n.y>0.;if(!top&&n.z<-.55&&p.z<0.)side=true;}
  if((uRoad==240||uRoad==242)&&!top&&n.z<-.55&&p.z<0.)side=true; // (two sleds whose flames begin at the grille)
  if(uRoad==244&&p.z<-.60){side=false;top=a.y>.30&&n.y>0.;} // (the free-standing front wings of 244 are marked from above right out to their edges)
  if(uRoad==5002&&p.y<.926&&((p.z< -2.09&&n.z<-.48)||(p.z>1.87&&n.z>.48))){
   tail=true;side=false;top=false;
  }
  if(uRoad==5001&&abs(p.x)>.924&&p.y>1.21&&p.y<1.64&&p.z>-.68&&p.z<2.54){
   side=true;top=false;tail=false;
  }
  // HWR94 uses the unused upper tail strip for the wraparound front apron.
  bool apron=(uRoad==4004||uRoad==4015)&&p.z< -1.53&&p.y<.472;
  if(uRoad==4004){
   // Continuous HWR94 side decals around the round fender shoulders; the roof and bonnet retain their top art.
   if(p.z> -1.58&&p.z<1.54&&abs(p.x)>.66&&p.y<1.03&&n.y<.94){side=true;top=false;tail=false;}
   if(p.z>1.54&&p.y>.68){tail=false;side=false;top=true;}
   if(p.z>1.57&&p.y<.68&&(a.z>.48||(p.y>.58&&abs(p.x)<.34&&n.z>.08))) {tail=true;top=false;side=false;}
  }
  if(uRoad==4015){
   // The physical red front lip and cyan-blue rear are exclusive paint panels; never reuse their atlas position on the deck.
   if(apron&&p.y<.235)return vec4(pow(vec3(.90,.16,.11),vec3(2.2)),1.);
   if(p.z>1.55&&p.y<.265)return vec4(pow(vec3(.07,.47,.86),vec3(2.2)),1.);
   if(p.z> -1.58&&p.z<1.54&&abs(p.x)>.66&&p.y<1.03&&n.y<.94){side=true;top=false;tail=false;}
   if(p.z>1.54&&p.y>.72){tail=false;side=false;top=true;}
   if(p.z>1.54&&p.y>.83&&p.y<1.225&&abs(p.x)>.50&&a.x>.45){tail=false;side=true;top=false;}
   if(p.z>1.52&&p.y<.70&&(a.z>.38||(p.y>.58&&abs(p.x)<.36&&n.z>.08))){tail=true;top=false;side=false;}
  }
  if(uRoad==4024){
   if(p.z< -1.83&&p.y<.443&&a.z>.48){apron=true;tail=false;side=false;top=false;}
   else if(p.z>2.08&&a.z>.56){tail=true;side=false;top=false;}
   else if(abs(p.x)>.691&&p.y<.903&&a.x>.18){side=true;tail=false;top=false;}
   if(p.z>1.76&&p.y>.846)return vec4(0.);
   if(p.z>2.08&&p.y>.712&&a.z>.56)return vec4(0.);
   if(p.y>.852&&p.z>-.74&&p.z<1.25&&abs(p.x)>.57&&a.x>.38){side=true;top=false;tail=false;}
  }
  if(uRoad==4023&&p.z>1.34&&p.y>.69&&n.y>.12){side=false;tail=false;top=true;}
  if(uRoad==4020){
   // HNJ60: projected side stripes end at the belt; no spill onto roof or
   // backlight. Apply the hood fan only to upper hood, and rear plate to hatch.
   if(p.z>1.10&&p.y>.855&&p.y<1.50)return vec4(0.);
   if(p.z>1.12&&abs(p.x)>.66&&p.y>.47&&p.y<.865&&a.x>.13){side=true;top=false;tail=false;}
   if(p.z>1.91&&abs(p.x)<.22&&p.y>.46&&p.y<.77){tail=true;top=false;side=false;}
  }
  if(!(apron||tail||side||top))return vec4(0.);
  vec2 uv=side?vec2(p.x>0.?1.-s:s,(p.x>0.?.5:.25)-h):vec2(s,.75-p.x/unit);
  if(tail)uv=vec2(.5+(p.x+(uRoad==5002?(p.z<0.?1.22:-1.22):0.))/unit,1.25-h);
  // The blade and its vented pedestal share a footprint, but only the blade is lettered.
  if(uRoad==4004&&p.z>1.54&&p.y>.58&&p.y<1.225&&!tail)uv=vec2(.5,1.25-.27/unit);
  if(uRoad==4015&&p.z>1.54&&p.y>.70&&p.y<1.225&&!tail&&!side)uv=vec2(.5,1.25-.82/unit);
  if(apron)uv=vec2(.5+p.x/unit,1.25-(p.y+(uRoad==4024?.676:.527))/unit);
  uv.y*=.8;
  float lod=log2(max(1.,float(textureSize(uDecals,0).x)*px*.14));
  vec4 d=textureLod(uDecals,uv,min(lod,5.));
  return vec4(pow(d.rgb/max(d.a,.001),vec3(2.2)),d.a);
 }
 bool pods=uRoad==36||uRoad==60;if(uRoad==59||uRoad==60||uRoad>61&&uRoad<65||uRoad==918||uRoad==920||uRoad==926||uRoad==948||uRoad==955||uRoad==956)p/=1.25;else if(pods||uRoad>46&&uRoad<50||uRoad==61||uRoad==927||uRoad==928||uRoad==935||uRoad==937||uRoad==944)p/=1.125; // (a car longer than the atlas)
 float s=p.z/4.8+.5;
 vec3 a=abs(n);
 bool nftTall=uRoad==920||uRoad==926||uRoad==935||uRoad==937||uRoad==948||uRoad==956;
 float sy=nftTall?.70:1.;
 bool tall=uRoad==8||uRoad==12||nftTall;
 bool tail=p.z>1.78&&a.z>.55&&p.y<(tall?1.2/sy:1.);
 bool side=!tail&&(abs(p.x)>(uRoad==16?.56:uRoad==63?.53:uRoad==65?.54:.665)||pods&&p.y>.66&&a.y<.55)&&a.x>.16&&a.z<(uRoad==20&&p.z<0.?.60:.82)&&p.y<(nftTall?1.19/sy:1.15)&&(uRoad!=47||n.x*p.x>0.);
 bool top=a.y>.36&&p.y>.34&&abs(p.x)<(tall?.99:.8);
  if(uRoad==4023&&p.z>1.34&&p.y>.69&&n.y>.12){side=false;tail=false;top=true;}
  if(!(tail||side||top))return vec4(0.);
 float h=clamp(p.y*sy/4.8,.012,.238);
 vec2 uv=side?vec2(p.x>0.?1.-s:s,(p.x>0.?.5:.25)-h):vec2(s,.75-p.x/4.8);
 if(tail)uv=vec2(.5+p.x/4.8,1.25-h);
 uv.y*=.8;
 float lod=log2(max(1.,float(textureSize(uDecals,0).x)*px*.14));
 vec4 d=textureLod(uDecals,uv,min(lod,5.));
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
             length(vec2(p.y-uAxles.w,p.z-uAxles.y))-uAxles.w+(uRoad==1998||uRoad==59||uRoad==2000||uRoad==2004||uRoad==2011||uRoad==2012||uRoad==2201||uRoad==2607||uRoad==2609||uRoad==2020||uRoad==2022||uRoad==2218||uRoad==2223||uRoad==2622||uRoad==108||uRoad==115||uRoad==187||uRoad==204||uRoad==206||uRoad==227||uRoad==234||uRoad==240||uRoad==242||uRoad==246||uRoad==261||uRoad==263||uRoad==265||uRoad==295?9.:0.)); // (physical rear wheel skirts hide the arch)
 // (the wings of the pick-up on air springs come down over the tyres: its openings are flatter and wider)
 if(uRoad==265)d=9.; // (nor does the front one show)
 if(uRoad==61)d=length(vec2(p.y-uAxles.z+.226,abs(p.z-(uAxles.x+uAxles.y)*.5)-(uAxles.y-uAxles.x)*.5))-.455;
 float arch=smoothstep(.60,.87,abs(p.x))*(1.-smoothstep(-.024,uRoad==61?.030:.092,d));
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
 bool eliteMetal=(uRoad==4006||uRoad==4008||uRoad==4009||uRoad==4014||uRoad==4034);
 bool paint=kind==7&&coat>.99,plated=uRoad>4&&!eliteMetal&&uRoad!=4021;
 float tape=0.,print=0.,two=0.,seam=0.;
 if(paint){
  // The inner deck is the dash and parcel shelf under the glasshouse.
  float inset=uCabin.w*pow(abs(p.x)/uCabin.z,2.);
  bool inside=coat>1.01&&abs(p.x)<uCabin.z&&p.z>uCabin.x+inset&&p.z<uCabin.y-inset&&uRoad!=25&&uRoad!=30; // (not on an open car)
  if(uRoad==5002)inside=inside&&p.z>uCabin.x+.075+inset*2.5;
  if(uRoad==4021&&coat>1.01){
   // HWR93's exposed painted scuttle/hatch deck is the actual body mesh.
   // The former generic cabin mask scattered a wide black stripe outside
   // the real swept window foot. Match the independently re-fitted outline
   // and taper the under-glass parcel tray to the actual rear body station.
   float d=p.z-uCabin.x+1.46;
   float w=uCabin.z-.025*smoothstep(2.95,3.75,d)-.035*smoothstep(3.63,4.11,d)-.045*smoothstep(4.10,4.52,d);
   float q=clamp(abs(p.x)/w,0.,1.);
   inside=abs(p.x)<w&&p.z>uCabin.x+.226*q*q-.012&&p.z<uCabin.y-.040-.105*q*q;
  }
  if(uRoad==4020&&coat>1.01){
   // HNJ60: the photo-fitted screen inserts now stop short of the nominal
   // cabin feet. Keep the exposed painted front cowl and lower hatch deck
   // white; mask only the tray underneath the real inset glass perimeter.
   // Registered opening stations: front a+0.042 before glass recess,
   // rear d-0.044 before recess; curved screen corners pull 0.034/0.053m.
   float q=clamp(abs(p.x)/uCabin.z,0.,1.);
   inside=abs(p.x)<uCabin.z&&p.z>uCabin.x+.055+.034*q*q&&p.z<uCabin.y-.064-.053*q*q;
  }
  if(inside)return vec3(.006,.008,.012)*(.54+.3*nv);
  coat=1.;seam=step(.2,metal);metal=0.;
  // Separate colour and flake layers under dielectric clear. Strong colour
  // travel in blue mica, very little in the warm white and solid red finishes.
  base*=uPaint;flake=uCoat.x;pearl=uCoat.y;clear=uCoat.z;
  // A satin film over the paint: no lacquer gloss building up at grazing angles, a soft sheen instead.
  coat=1.-.45*uCoat.w;rough=mix(rough,.46,uCoat.w);
  if(uRoad==5){
   // Translucent dye over a polished, plated base. Use the open bonnet's
   // rest coordinates so the two ribbons stay registered through the hinge.
   float aa=clamp(px*.75,.001,.038);
   float stripe=panel(abs(p.x)-.138,.115,aa);
   float rocker=panel(p.y-.285-.008*p.z,.043,aa)*panel(p.z+.18+.35*(p.y-.285),.751,aa)*smoothstep(.72,.83,abs(p.x));
   tape=uClub?rocker:stripe;
   vec3 dye=mix(uPaint,uStripe,tape);
   // Absorption through the clear colour coat increases at grazing angles.
   base=pow(dye,vec3(1.+.31*(1.-nv)));
   metal=.98;rough=.179;clear=.094;
  }else if(plated){
   // The other plated cars: the same dye over chrome, in the paint baked into the mesh.
   // (colour travel: some dyes turn to a second colour as the panel curves away)
   base=mix(base,uStripe,max(flake,0.)*smoothstep(.15,.85,1.-nv));flake=0.;
   if(uRoad==22){
    // Sprayed fade: the second colour along the sills, rising towards the tail, the paint above it.
    float t=smoothstep(-2.1,.6,p.z),lo=mix(.225,.330,t);
    base=mix(uStripe,base,smoothstep(lo,lo+mix(.165,.400,t),p.y));
   }
   if(uRoad==24){
    // The two-tone truck: solid enamel above the ledge, but for the tailgate, the roof and the back of the cab.
    float aa=clamp(px*.75,.001,.02);
    two=smoothstep(.786-aa,.786+aa,p.y);
    two*=1.-smoothstep(2.55-aa,2.55+aa,p.z)*(1.-smoothstep(.800-aa,.800+aa,abs(p.x)))*(1.-smoothstep(.45,.6,n.y));
    two=max(two,smoothstep(2.50,2.51,p.z)*smoothstep(.792-aa,.792+aa,abs(p.x))*smoothstep(.640-aa,.640+aa,p.y));
    float back=smoothstep(-aa,aa,p.z-(.31-.21*(p.y-.98)))*(1.-smoothstep(.48,.50,p.z))*smoothstep(.978-aa,.978+aa,p.y);
    float lid=smoothstep(1.352,1.358,p.y)*smoothstep(.80,.88,n.y)*(1.-smoothstep(.565-aa,.565+aa,abs(p.x)))*step(-.42,p.z);
    two*=1.-max(back,lid);
    base=mix(base,uStripe,two);
   }
   if(uRoad==26&&uClub&&uCoat.w>0.){
    // Three colours along the coupe, divided by two slanting lines: the paint, the second colour, red.
    float aa=clamp(px*.75,.001,.02),d=p.z+2.31;
    float a=p.y>1.21?2.035:2.27+(1.19-p.y)*.376,b=3.17+(1.587-p.y)*.742;
    vec3 tail=vec3(.42,.006,.012);
    two=smoothstep(a-aa,a+aa,d);
    float rest=smoothstep(b-aa,b+aa,d),rib=panel(p.x,.060,aa)*step(1.49,p.y)*step(2.03,d);
    base=mix(base,uStripe,two);base=mix(base,tail,max(rest,rib*two));two*=1.-rest;
   }
   if(uRoad==27){
    // Roof and boot in the second colour above the belt; the wings fade warmer towards their edges.
    float aa=clamp(px*.75,.001,.02),d=p.z+2.058;
    float belt=d<2.6?mix(.884,.872,(d-1.47)/1.13):d<3.18?mix(.872,.853,(d-2.6)/.58):d<3.64?mix(.853,.814,(d-3.18)/.46):d<4.03?mix(.814,.736,(d-3.64)/.39):mix(.736,.42,(d-4.03)/.40);
    two=smoothstep(belt-aa,belt+aa,p.y)*max(step(1.02,p.y),step(1.47,d));
    {float half_=mix(.508,.625,clamp((4.43-d)/.43,0.,1.))-.10*smoothstep(.45,.28,p.y);two=max(two,step(3.9,d)*(1.-smoothstep(half_-aa,half_+aa,abs(p.x)))*step(.28,p.y));}
    float warm=smoothstep(.70,.34,p.y)*max(1.-smoothstep(.7,1.80,d),smoothstep(3.0,3.9,d))*.75+(1.-smoothstep(-.02,.22,d))*.45;
    base*=mix(vec3(1.),vec3(1.02,.52,.35),clamp(warm,0.,1.)*step(.005,uCoat.w));
    base=mix(base,uStripe,two);two=0.;
   }
   if(uRoad==28){
    // The off-roader's hard top.
    float aa=clamp(px*.75,.001,.02);
    two=max(smoothstep(1.390-aa,1.390+aa,p.y)*smoothstep(.655,.657,p.z),smoothstep(1.765-aa,1.765+aa,p.y)*smoothstep(-.22,-.215,p.z));
    // and the arches, whatever stands within a ring round each wheel
    vec2 q=vec2(min(abs(p.z+1.275),abs(p.z-1.275)),max(p.y-.623,0.));
    two=max(two,(1.-smoothstep(.533-aa,.533+aa,length(q)))*step(p.y,1.2));
    base=mix(base,uStripe,two);
   }
   if(uRoad==46){
    // The estate's satin cladding: everything below the lamps, and a ring round each wheel.
    float aa=clamp(px*.75,.001,.02),q=min(length(vec2(p.z-uAxles.x,max(0.,p.y-uAxles.z))),length(vec2(p.z-uAxles.y,max(0.,p.y-uAxles.z))));
    two=1.-smoothstep(.531-aa,.531+aa,p.y);
    two=max(two,(1.-smoothstep(.486-aa,.486+aa,q))*step(.74,abs(p.x))*step(p.y,.95));
    base=mix(base,uStripe,two);
   }
   if(uRoad==48&&min(uStripe.r,uStripe.b)>.4){
    // The tall pick-up's second colour: bonnet and wings down to a line, screen pillars and roof; the
    // flares keep the body's.
    float aa=clamp(px*.75,.001,.02),d=p.z+1.897;vec2 q=vec2(d-1.256,.905-p.y)+.06;
    two=1.-smoothstep(-aa,aa,length(max(q,0.))+min(max(q.x,q.y),0.)-.06);
    two*=max(step(abs(p.x),.72),smoothstep(.511-aa,.511+aa,length(vec2(p.z-uAxles.x,max(0.,p.y-uAxles.z-.170)))));
    if(p.y>1.283)two=max(1.-smoothstep(-aa,aa,d-mix(1.214,1.507,(p.y-1.285)/.377)),step(1.658,p.y)*step(d,2.215));
    base=mix(base,uStripe,two);
   }
   if(uRoad==47){
    // The pick-up's bumpers and sill mouldings, in plain enamel.
    float aa=clamp(px*.75,.001,.02),d=p.z+2.246;
    two=1.-smoothstep((d<.36?.488:.431)-aa,(d<.36?.488:.431)+aa,p.y);
    two*=max(step(.80,abs(p.x)),max(step(d,.36),step(4.86,d)));
    base=mix(base,uStripe,two);
   }
   if(uRoad==115){
    // The tanker's hull and wings, drawn darker than its shell to tell them apart: the second colour; in the livery
    // the wings and the band round the foot of the shell are cream.
    float k=vCol.g/.314;two=1.-step(.90,k);base=mix(base,uStripe,two);
    if(uClub){float band=max(step(k,.82),step(.90,k)*step(k,.97));two=max(two,band);base=mix(base,vec3(.80,.77,.66),band);}
   }
   if(uCoat.x>=0.)base=pow(max(base,vec3(.0001)),vec3(1.+.31*(1.-nv)));
   metal=.98;rough=.179;clear=uCoat.z;
   if(uRoad==37&&clear<.11)rough=.055; // bare chrome under the lacquer, a clean mirror
  }
  vec4 ink=clubInk(p,n,px);
  if(uRoad==48)ink.a*=max(step(abs(p.x),.72),step(.509,length(vec2(p.z-uAxles.x,max(0.,p.y-uAxles.z-.170))))); // (none on the flares)
  ink.rgb*=1.-.86*seam; // (a shut line runs on through the artwork)
  float mask=two;
  if(uRoad==25&&uClub){
   // The roadster's pair of ribbons, from the chin over both lids to the tail.
   float aa=clamp(px*.75,.001,.02);
   mask=panel(abs(p.x)-.124,.094,aa);base=mix(base,uStripe,mask);
  }
  if(uRoad==16){
   // The hatchback's bolt-on arches and sills wear the second colour, printed over the plating.
   float aa=clamp(px*.75,.001,.03);
   float q=min(length(p.yz-uAxles.zx)-uAxles.z,length(p.yz-uAxles.wy)-uAxles.w);
   mask=(1.-smoothstep(.139-aa,.139+aa,q))*step(.70,abs(p.x));
   mask=max(mask,(1.-smoothstep(.345-aa,.345+aa,p.y))*step(uAxles.x,p.z)*step(p.z,uAxles.y)*step(.60,abs(p.x)));
   base=mix(base,uStripe,mask);
  }
  // 54517 So-Cal red nose on the exact white Orange Crate body.
  if(uRoad==2224&&uClub){
   float d=p.z+1.79,front=1.-smoothstep(1.47,1.50,d);
   float hoodtip=.45+.18*pow(clamp(abs(p.x)/.34,0.,1.),2.); float hoodWhite=smoothstep(hoodtip-.018,hoodtip+.018,d)*smoothstep(.99,1.065,p.y)*(1.-smoothstep(.27,.33,abs(p.x)));
   float sideWhite=1.-smoothstep(.94,1.03,length(vec2((d-1.50)/.46,(p.y-.72)/.22)));
   front*=1.-max(hoodWhite,sideWhite);base=mix(base,vec3(.72,.028,.024)*(1.-.80*seam),front);mask=max(mask,front);
  }
  // 54531 exact orange upper-rear and roof with black lower/front, independent
  // of the 29705 turquoise edition of the same casting.
  if(uRoad==2225&&uClub){
   float d=p.z+2.44,aa=clamp(px*.75,.001,.018);
   float roof=smoothstep(1.04-aa,1.06+aa,p.y)*smoothstep(1.47,1.69,d);
   float cut=3.16+.42*(.95-p.y),quarter=smoothstep(cut-aa,cut+aa,d)*smoothstep(.69-aa,.72+aa,p.y);
   float tail=smoothstep(4.73,4.89,d);float orange=max(roof,max(quarter,tail));
   base=mix(base,vec3(.83,.16,.026)*(1.-.80*seam),orange);mask=max(mask,orange);
  }
  // 54533 white lower and rear shell. The large printed Hot Wheels logo
  // overlays the exact shell rather than the mechanical chassis.
  if(uRoad==2226&&uClub){
   float d=p.z+2.325;float wh=smoothstep(2.40,3.15,d)*(1.-smoothstep(.78,.90,p.y));
   wh=max(wh,smoothstep(4.87,5.03,d));base=mix(base,vec3(.93,.92,.89)*(1.-.80*seam),wh);mask=max(mask,wh);
  }
  // 54537 and 54538 exact continuous blue/red centre gaps between white stripes.
  if((uRoad==2228||uRoad==2229)&&uClub){
   float aa=clamp(px*.75,.001,.018),w=uRoad==2228?.205:.133,r=uRoad==2228?.168:.108;
   float stripes=panel(abs(p.x)-w,r,aa);base=mix(base,vec3(.93,.92,.89)*(1.-.80*seam),stripes);mask=max(mask,stripes);
  }
  // M3689 actual black rocker and bumper fascia of the individual red Mustang.
  if(uRoad==2624&&uClub){
   float d=p.z+2.435,aa=clamp(px*.75,.001,.018);
   float blk=(1.-smoothstep(.34-aa,.34+aa,p.y))*step(.65,abs(p.x))*step(.28,d)*step(d,4.58);
   base=mix(base,vec3(.015,.016,.019)*(1.-.80*seam),blk);mask=max(mask,blk);
  }
  // M1682 exact pink body: two tapered white panels on forward hood.
  if(uRoad==2618&&uClub){
   float d=p.z+1.885,aa=clamp(px*.75,.001,.018),w=mix(.07,.31,smoothstep(.11,.80,d));
   float inserts=(1.-smoothstep(w-aa,w+aa,abs(p.x)))*smoothstep(.042-aa,.042+aa,abs(p.x))*step(.10,d)*step(d,1.05)*smoothstep(.50,.79,n.y);
   float flank=smoothstep(.53,.60,abs(p.x))*step(.99,d)*step(d,3.13)*smoothstep(.24,.29,p.y)*(1.-smoothstep(.91,.96,p.y));
   float arch=min(length(vec2(p.z-uAxles.x,p.y-uAxles.z))-uAxles.z,length(vec2(p.z-uAxles.y,p.y-uAxles.w))-uAxles.w);flank*=smoothstep(.055,.085,arch);
   float white=max(inserts,flank);base=mix(base,vec3(.92,.91,.87)*(1.-.80*seam),white);mask=max(mask,white);
  }
  // M3686 black rocker on exact GTX, retained stock red tyre rings are geometry.
  if(uRoad==2621&&uClub){
   float low=(1.-smoothstep(.36,.40,p.y))*smoothstep(.66,.74,abs(p.x));base=mix(base,vec3(.019,.019,.021),low);mask=max(mask,low);
  }
  // 54519 genuine yellow front clip, flame gradient into pearlescent white tail.
  if(uRoad==2218&&uClub){
   float d=p.z+2.675,front=1.-smoothstep(2.56,3.56,d);
   vec3 yellow=mix(vec3(.94,.72,.027),vec3(.81,.041,.019),smoothstep(1.72,2.15,d));
   base=mix(base,yellow*(1.-.80*seam),front);mask=max(mask,front);
  }
  // 54529 Buick GSX: genuine black dual hood insets, thin red centre strip.
  if(uRoad==2220&&uClub){
   float d=p.z+2.495,aa=clamp(px*.75,.001,.02);
   float twins=(1.-smoothstep(.60-aa,.60+aa,abs(p.x)))*smoothstep(.031-aa,.031+aa,abs(p.x))*step(.15,d)*step(d,1.76)*smoothstep(.65,.9,n.y);
   base=mix(base,vec3(.014,.015,.018)*(1.-.80*seam),twins);mask=max(mask,twins);
  }
  // 54534 bright yellow nose blended to hot pink rear in object rest-space.
  if(uRoad==2223&&uClub){
   float d=p.z+2.245,front=1.-smoothstep(1.18,2.56,d);
   vec3 yellow=mix(vec3(.95,.83,.02),vec3(.98,.38,.06),smoothstep(1.47,2.48,d));
   base=mix(base,yellow*(1.-.80*seam),front);mask=max(mask,front);
  }
  // 23787 Toyota #11: black body cap, silver side panel, red edging,
  // white cowl/roof centre panels. Rest-space stock-only paint, decals over it.
  if(uRoad==2019&&uClub){
   float aa=clamp(px*.75,.001,.021),d=p.z+2.55;
   float side=smoothstep(.73,.81,abs(p.x))*(1.-smoothstep(1.35-aa,1.37+aa,p.y))*step(.58,p.y);
   float arch=min(length(vec2(p.z-uAxles.x,p.y-uAxles.z))-uAxles.z,length(vec2(p.z-uAxles.y,p.y-uAxles.w))-uAxles.w);
   side*=smoothstep(.115-aa,.15+aa,arch);
   base=mix(base,vec3(.54,.57,.58),side);
   float hood=step(.08,d)*step(d,1.65)*smoothstep(1.16,1.21,p.y)*smoothstep(.23,.45,abs(n.y));
   float roof=step(2.05,d)*step(d,3.08)*smoothstep(2.08,2.16,p.y);
   float panelShape=max(hood,roof),inner=1.-smoothstep(.395-aa,.395+aa,abs(p.x)),edge=1.-smoothstep(.425-aa,.425+aa,abs(p.x));
   base=mix(base,vec3(.67,.023,.025),panelShape*edge);
   base=mix(base,vec3(.91,.90,.87),panelShape*inner);
   mask=max(mask,max(side,panelShape*edge));base*=1.-.80*seam;
  }
  // 24060 physical Camaro yellow nose beneath the white/red flame print.
  if(uRoad==2023&&uClub){
   float d=p.z+2.165,fade=1.-smoothstep(.48,.80,d);
   base=mix(base,vec3(.94,.72,.019)*(1.-.80*seam),fade);mask=max(mask,fade);
  }
  // 23400 Viper: vehicle-left red, right blue, one broad white central band.
  // Signed rest-space ensures front/rear faces and actual hinged panels align.
  // Only the documented stock art uses this; simulated colors remain independent.
  if(uRoad==2069&&uClub){
   float aa=clamp(px*.75,.001,.018),wide=.325;
   vec3 red=vec3(.6795,.0176,.0222),white=vec3(.9301,.9047,.8399),blue=vec3(.0185,.0528,.3419);
   float mid=1.-smoothstep(wide-aa,wide+aa,abs(p.x));
   base=mix(mix(red,blue,smoothstep(-aa,aa,p.x)),white,mid)*(1.-.80*seam);
   mask=1.;ink.a=0.;
  }
  // Exact stock fades/two-tone sections from the physical 2000/01 castings.
  // Shader is local to the selected physical edition and stock art only.
  if(uRoad==2068&&uClub){
   float d=p.z+2.445;
   vec3 white=vec3(.91,.90,.87),yellow=vec3(.95,.73,.025);
   float front=1.-smoothstep(.31,.92,d);
   vec3 fade=mix(white,yellow,smoothstep(.055,.46,d));
   base=mix(base,fade*(1.-.80*seam),front);mask=max(mask,front);
  }
  if(uRoad==2070&&uClub){
   float d=p.z+2.05;
   float wing=max(1.-smoothstep(1.00,1.37,d),smoothstep(2.90,3.40,d));
   float low=1.-smoothstep(.45,.57,p.y);
   float fender=max(low*step(.49,abs(p.x)),wing*smoothstep(.48,.65,abs(p.x))*(1.-smoothstep(.69,.82,p.y)));
   base=mix(base,vec3(.22,.025,.043)*(1.-.80*seam),fender);mask=max(mask,fender);
  }
  if(uRoad==2071&&uClub){
   float d=p.z+2.17;
   float front=1.-smoothstep(1.08,1.56,d);
   vec3 yellow=mix(vec3(.95,.73,.018),vec3(.98,.32,.012),smoothstep(.60,1.30,d));
   base=mix(base,yellow*(1.-.80*seam),front);mask=max(mask,front);
  }
  if(uRoad==2072&&uClub){
   float d=p.z+2.44,aa=clamp(px*.75,.001,.018);
   float roof=smoothstep(1.05-aa,1.06+aa,p.y)*smoothstep(1.47,1.69,d);
   float cut=3.16+.42*(.95-p.y);
   float quarter=smoothstep(cut-aa,cut+aa,d)*smoothstep(.69-aa,.72+aa,p.y);
   float tail=smoothstep(4.73,4.89,d);
   float white=max(roof,max(quarter,tail));
   base=mix(base,vec3(.94,.93,.90)*(1.-.80*seam),white);mask=max(mask,white);
  }
  if(uRoad==2073&&uClub){
   // Exact 54656 double blue ribbons, narrow exposed silver center line.
   float aa=clamp(px*.75,.001,.018);
   mask=panel(abs(p.x)-.133,.108,aa);
   base=mix(base,vec3(.019,.063,.375)*(1.-.80*seam),mask);
  }
  // Hard Knocks 53543 has a continuous yellow cast nose, across both
  // atlas islands (not jagged blue gaps at the front/side projection seam).
  if(uRoad==2244&&uClub){float d=p.z+2.165;float nose=1.-smoothstep(.45,.61,d);base=mix(base,vec3(1.,.686,.016)*(1.-.80*seam),nose);ink.a*=1.-nose;}
  // The front bumper of the 993 GT2's two-tone livery faces dead ahead, where the atlas has no island.
  if(uRoad==102&&uClub){float d=p.z+1.856;float bumper=(1.-smoothstep(.14,.22,d))*(1.-smoothstep(.476,.482,p.y));base=mix(base,vec3(.807,.127,.010)*(1.-.80*seam),bumper);ink.a*=1.-bumper;}
  // 54659 black/yellow Oldsmobile: yellow includes integrated fin crowns and the rear fascia.
  if(uRoad==2488&&uClub){float d=p.z+2.59,aa=clamp(px*.75,.001,.022);
   float rear=smoothstep(3.26-aa,3.42+aa,d)*smoothstep(.72-aa,.83+aa,p.y);
   float deck=smoothstep(3.32-aa,3.49+aa,d)*smoothstep(.34,.64,n.y);
   float tail=smoothstep(5.17,5.29,d)*smoothstep(.31,.43,p.y);
   float yellow=max(rear,max(deck,tail));base=mix(base,vec3(.82,.65,.02)*(1.-.80*seam),yellow);mask=max(mask,yellow);
  }
  // 54652: continuous yellow nose reaches both side islands.
  if(uRoad==2484&&uClub){float d=p.z+1.71,aa=clamp(px*.8,.001,.025);float nose=1.-smoothstep(.92,1.09,d),side=smoothstep(.22,.55,abs(n.x)),fire=0.;
   for(int f=0;f<4;f++){float j=float(f),end=3.58-.25*j,t=clamp((d-.78)/(end-.78),0.,1.);float cy=.49+.14*j+.095*sin(6.28318*t+j*.45)*sin(3.14159*t);float w=.095*pow(1.-t,.74);float b=(1.-smoothstep(w-aa,w+aa,abs(p.y-cy)))*(1.-smoothstep(end-aa,end+aa,d));fire=max(fire,b);}
   vec3 heat=mix(vec3(.93,.79,.022),vec3(.92,.17,.018),smoothstep(1.65,3.56,d));float shape=max(nose,fire*side);base=mix(base,heat*(1.-.80*seam),shape);ink.a*=1.-max(nose,side); }
  // 54655 Design Center's real rear wing is black; retain the top printed emblem.
  if(uRoad==2487&&uClub){float d=p.z+2.49;float wing=smoothstep(4.79,4.91,d)*smoothstep(1.14,1.19,p.y);base=mix(base,vec3(.018,.019,.023)*(1.-.70*seam),wing);}
  // 29215 Pierson tricolour and So-Cal white nose are physical continuous
  // masks, not disconnected atlas islands at the panel seams.
  if(uRoad==2494&&uClub){float d=p.z+1.985;float white=smoothstep(1.03,1.10,d)*(1.-smoothstep(2.64,2.76,d)),blue=smoothstep(2.64,2.76,d);base=mix(base,vec3(.91,.90,.86)*(1.-.80*seam),white);base=mix(base,vec3(.015,.10,.51)*(1.-.80*seam),blue);float panel=smoothstep(1.81,1.86,d)*(1.-smoothstep(2.45,2.50,d))*(1.-smoothstep(.25,.28,abs(p.x)))*smoothstep(1.39,1.45,p.y)*smoothstep(.48,.62,n.y);base=mix(base,vec3(.015,.015,.017),panel);ink.a*=1.-panel;}
  if(uRoad==2497&&uClub){float d=p.z+1.78;float white=1.-smoothstep(1.65+p.x*p.x*.35,1.76+p.x*p.x*.35,d);base=mix(base,vec3(.92,.91,.87)*(1.-.80*seam),white);}
  // 54664 pearl-white pickup bed is undecorated; side flames stay on outer panels.
  if(uRoad==2509&&uClub){float d=p.z+2.49;float tray=smoothstep(3.16,3.29,d)*(1.-smoothstep(.56,.73,abs(p.x)));ink.a*=1.-tray;}
  // The bonnet decals stay on the opening stock 427 lid, not the engine bay.
  if(uRoad==2243&&uClub&&studio&&vExt.w<6.5&&p.z<-.65&&abs(p.x)<.49)ink.a*=smoothstep(.64,.70,p.y);
  if(uRoad==2477&&uClub&&studio&&vExt.w<6.5&&p.z<-.70&&abs(p.x)<.54)ink.a*=smoothstep(.77,.83,p.y);
  // HPH63's cyan nose is a continuous solid panel over the upper bumper and
  // hood, including the forward face outside the standard atlas islands.
  if(uRoad==5000&&uClub){
   float d=p.z+2.24;
   float nose=(1.-smoothstep(.31,.62,d))*smoothstep(.30,.35,p.y);
   float chin=(1.-smoothstep(.394,.46,d))*(1.-smoothstep(.311,.326,p.y));
   base=mix(base,vec3(.004,.40,.70)*(1.-.80*seam),nose);
   base=mix(base,vec3(.92,.91,.88)*(1.-.7*seam),chin);
   mask=max(mask,max(nose,chin));
   ink.a*=(1.-nose*(1.-smoothstep(.3,.60,n.y)))*(1.-chin);
  }
  if(uRoad==4015&&uClub){float d=p.z+2.04;float chin=smoothstep(.12,.15,p.y)*(1.-smoothstep(.228,.25,p.y))*(1.-smoothstep(.27,.48,d));base=mix(base,vec3(.78,.039,.025)*(1.-.8*seam),chin);ink.a*=1.-chin;mask=max(mask,chin);}
  if(uRoad==4006&&uClub){float d=p.z+2.35;float fade=smoothstep(3.05,4.35,d);base=mix(base,vec3(.013,.016,.021)*(1.-.55*seam),fade);flake*=1.-fade*.8;}
  if(uRoad==4007&&uClub){float d=p.z+2.484;float nose=(1.-smoothstep(.11,.27,d))*smoothstep(.235,.285,p.y)*(1.-smoothstep(.35,.68,n.y));base=mix(base,vec3(.88,.87,.84)*(1.-.8*seam),nose);ink.a*=1.-nose;if(d<.23&&abs(p.x)<.51&&p.y<.25){float chin=1.-smoothstep(.19,.25,p.y);base=mix(base,vec3(.013,.014,.016),chin);ink.a*=1.-chin;}}
  base=mix(base,ink.rgb,ink.a);print=plated?max(ink.a,uCoat.x<0.?1.:mask):0.;
  if(uCoat.w<0.)print*=1.-ink.a*(1.-smoothstep(.010,.030,distance(ink.rgb,vec3(.584,.623,.665)))); // (#c9cfd5 in the artwork of a convention car is bare plating)
  flake*=1.-ink.a;pearl*=1.-ink.a;
  // These exact Elite physical editions use metallic or pearl paint, not Spectraflame chrome plating.
  if(eliteMetal){metal=mix(uRoad==4014?.72:uRoad==4006?.59:.34,0.,ink.a);rough=mix(uRoad==4014?.44:.28,.39,ink.a);clear=max(clear,uRoad==4014?.075:.19);}
  if(uRoad==4034){
   // The two camper configurations replace the metallic pickup box
   // behind the rear screen with a satin black utility body.
   float boxMask=step(.001,uStripe.r)*smoothstep(uCabin.y-.006,uCabin.y+.006,p.z);
   base=mix(base,uStripe,boxMask);
   metal=mix(.49,.09,boxMask);rough=mix(.34,.47,boxMask);
   clear=mix(.183,.32,boxMask);flake=.32*(1.-boxMask);
  }
  // JCP44 clear-coated twill. Fade diagonal tows before pixel aliasing.
  if(uRoad==4027&&uClub){
   metal=.17;rough=.31;clear=.17;
#ifndef LITE
   vec2 cloth=vec2(p.z,abs(p.x)+p.y*.83);
   float tow=cos(298.*(cloth.x+cloth.y))*.34+cos(561.*(cloth.x-cloth.y))*.11;
   base*=1.+tow*(1.-smoothstep(.003,.016,px))*(1.-ink.a);
#endif
  }
  // HWR93 physical Frozen Portimao: fine metallic flake under a satin clear, not mirror chrome.
  if(uRoad==4021){rough=max(rough,.48);clear=max(clear,.35);metal=.16;coat*=.74;}
  if(uRoad==4013){rough=max(rough,.54);clear=.058;metal=0.;coat*=.45;if(uClub&&p.z<-.65&&n.y>.38&&ink.a>.03){rough=max(rough,.64);clear=.032;coat*=.5;}}
  clear+=.042*ink.a;
  // 29778 lime Charger has a satin-black inset hood, not a colored metalflake decal.
  if(uRoad==2474&&uClub&&p.z<-.60&&n.y>.42&&ink.a>.02&&max(max(ink.r,ink.g),ink.b)<.15){rough=mix(rough,.68,ink.a);clear=mix(clear,.032,ink.a);coat*=1.-.53*ink.a;metal*=1.-ink.a;}
  // Lost Treasures 53540 has actual matte corrosion printing, not gloss vinyl.
  if(uRoad==2242&&uClub){rough=mix(rough,.94,ink.a);clear=mix(clear,.91,ink.a);coat*=1.-.83*ink.a;metal*=1.-.78*ink.a;}
  if(plated)pearl=0.;
  base*=mix(vec3(1.),vec3(.68,.85,1.15),pearl*(1.-nv));
  base*=1.-flake*.59*(1.-nv*.7);
#ifndef LITE
  // Orange peel and tiny flake glints in object space. The specular normal
  // drifts by a fraction of a degree; fade unresolved detail at race distance.
  vec2 uv=p.xz+vec2(.41,.86)*p.y;
  vec4 grain=textureLod(uNoise,uv*1.05,log2(max(1.,px*185.)));
  float detail=1.-smoothstep(.002,.012,px);
  float peel=plated?.16:1.-uCoat.w;
  N=normalize(N+mat3(uModel)*(grain.rga-.5)*vec3(.008,.006,.009)*detail*peel);
  float glint=smoothstep(.71,.97,grain.a)*detail*flake*.67;
  emission+=glint*(.06+pow(max(0.,dot(N,H)),30.))*(studio?vec3(.56):uSunCol)*nl*sh;
#endif
 }else if(kind==5){
  // Real geometry is visible through both panes on the close mesh.
  float f=.041+.959*nv5;
  vec3 env=reflection(reflect(-V,N),.064,cone)*mix(.8,1.,sh);
  float heater=p.z>.94&&uRoad!=1&&uRoad!=5&&uRoad<10?bars(p.y*36.,.037,px*32.):0.;
  vec3 tint=mix(vec3(.009,.019,.024),vec3(.021,.043,.059),smoothstep(.77,1.31,p.y));
  if(uRoad==1&&p.z>.53)tint*=.26;
  float opacity=(uRoad==900?.77:uRoad==5?.68:uRoad==4?.48:.405)+.42*f;
  if(uRoad==900){tint*=.57;env*=.82;} // light smoke glazing on HXV27 diecast
  if(uRoad==5){
   tint*=.57;
   if(abs(n.x)<.48)env*=.46;
  }
  // Some physical ID releases have visibly dyed transparent plastic. Only
  // exact-edition vertices explicitly marked by the pack opt into color.
  if((uRoad>=1200||uRoad==922||uRoad==929||uRoad==939||uRoad==950||uRoad==953||uRoad==197||uRoad==198||uRoad==207||uRoad==229||uRoad==262||uRoad==270)&&vMat.z>.8){tint=mix(tint,vCol*.62,.86);opacity=max(opacity,.69);}
  if(uRoad==4021&&vMat.z>.8){tint=mix(tint,vec3(.030,.027,.024),.55);opacity=abs(n.x)>.5?max(opacity,.65):max(opacity,.56);env*=.82;} // smoke glazing with warm ivory interior
  if(uRoad==1999&&vMat.z>.9)opacity=max(opacity,.90); // smoked right through
  // HNJ60's actual touring windows are dark smoked inserts, not pale acrylic.
  if(uRoad==4020){if(p.z< -1.87&&p.y>.49&&p.y<.70){opacity=.28+.46*f;tint=vec3(.020,.019,.016);env*=.72;}else if(p.z>2.02&&abs(p.x)>.26&&p.y>.46&&p.y<.70){opacity=.18+.37*f;tint=vCol*.16;env*=.84;}else{opacity=max(opacity,abs(n.x)>.45?.81:.87);tint=mix(tint,vec3(.020,.019,.018),.52);env*=abs(n.x)>.45?1.16:.93;}}
  // The darker perimeter frit follows the rake of the glass.
  float rim=1.-smoothstep(.009,.047,p.y-uFrit);
  if(uRoad==4020&&((p.z< -1.87&&p.y>.49&&p.y<.70)||(p.z>2.02&&abs(p.x)>.26&&p.y>.46&&p.y<.70)))rim=0.; // no windshield frit over HNJ60 optical covers
  if((uRoad==235||uRoad==183||uRoad==222||uRoad==224)&&vMat.z>.8){rim=0.;tint=vCol*.16;opacity=.13+.42*f;} // a lid of clear plastic over the engines
  if((uRoad==6040||uRoad==6042||uRoad==6043||uRoad==6044)&&vMat.z>.8){rim=0.;tint=vCol*.06;opacity=.15+.32*f;env*=.68;} // exact original clear Nomad glazing and US Sand Crab visor
  // The original 1971 Bye Focal uses clear molded lenses over twin chrome engines.
  // Only the hood's explicit .84 material marker opts in: retain normal cabin glazing.
  bool focalLens=uRoad==6078&&vMat.z>.80&&vMat.z<.90;
  if(focalLens){rim=0.;bool edge=vMat.z>.85;tint=vCol*(edge?.25:.16);opacity=(edge?.37:.23)+.35*f;env*=edge?1.10:1.03;}
  opacity=mix(opacity,.83,rim);
  if(uGlazing)alpha=gl_FrontFacing?min(opacity,1.):(focalLens?.27:.69);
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
  base=vec3(.009,.011,.014)*(.6+1.45*pattern);metal=.10;rough=max(rough,.42);clear=mix(.30,.13,smoothstep(.3,.85,coat));
  if(uRoad==4013){rough=max(rough,.79);clear=.045;metal=.035;coat=.38;}
 }else if(kind==3){
  vec3 q=p-vExt.xyz;float r=length(q.yz),rim=vExt.w>1.5?uRims.x:uRims.y;
  float t=(r-rim)/max(.01,vExt.y-rim);
  float shoulder=smoothstep(.76,.97,t);
  float bead=panel(t-.19,.016,.018)+panel(t-.72,.012,.017);
  base=(uRoad==5002&&vExt.w>.5&&vExt.w<2.1?vCol:vec3(.017,.018,.02))*(.7+.55*shoulder+.26*bead);
  if((uRoad==5015||uRoad==5016)&&vExt.w>.5&&vExt.w<2.1)base=vCol*(.7+.55*shoulder+.26*bead);
  if((uRoad==5018||uRoad==5019||uRoad==5020||uRoad==5021)&&vExt.w>.5&&vExt.w<2.1)base=vCol*(.7+.55*shoulder+.26*bead);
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
  // HWW84's clear unlit lenses show the plated reflectors in the studio.
  // Opt-in is edition- and material-local; every conventional red lamp is unchanged.
  if(uRoad==4020&&p.z>2.02&&p.y>.46&&p.y<.70){base=vCol*(.84+.18*prism);metal=.025;rough=.145;coat=.92;clear=.075;if(!studio)emission=vCol*(.06+uRain*2.8);}
  else if(uRoad==929&&metal>.9&&coat>.9&&studio){base=vCol*(.52+.56*prism);metal=.62;rough=.155;coat=.92;clear=.11;}
  else if(uRoad==950&&studio){base=vCol*(.68+.40*prism);metal=.12;rough=.19;coat=.85;clear=.11;} // JHG80 unlit dark-red physical optics
  else{base=vec3(.41,.0008,.002)*(.52+.56*prism);rough=.155;coat=1.;clear=.11;
  emission=vec3(1.,.006,.001)*(.19+uRain*4.2)*(.75+.59*prism);}
 }else if(kind==7&&coat>.89){
  // Fluted light covers and polished reflectors.
  vec2 uv=abs(n.y)>.65?p.xz:p.xy;
  float prism=bars(uv.x*98.,.55,px*82.)*.56+bars(uv.y*133.,.53,px*107.)*.44;
  if(uRoad==4020&&p.z>2.02&&p.y>.46&&p.y<.70){base*=.82+.20*prism;metal=.025;rough=.14;clear=.075;}
  else{base*=.49+prism*.94;metal=.28;clear=.097;}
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
  if(kind==14&&uRoad!=2&&uRoad!=3&&uRoad!=8&&uRoad<9&&r>.095){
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
  // What the same softbox, walls and floor give a matt surface: form from above, dark towards the sill.
  float up=.5+.5*N.y;
  irr=vec3(.045,.05,.06)+vec3(.86,.855,.84)*up*up*up;
  irr+=vec3(.27,.285,.31)*(1.-up*up)*smoothstep(-.35,.55,N.y+.55*(p.y-.35));
  key*=.72;
 }
 vec3 col=base*(irr*ao+key)*(.955*(1.-metal));
 vec3 env=reflection(R,coat>.5?clear:rough,cone);
 if(paint&&plated){
  if(uRoad>5){
   env=env*(studio?.78:.9)+vec3(studio?.055:.03);
   // The less fill under the dye, the more it is a mirror: deep darks between hot lights.
   env*=mix(1.,min(2.1,.12+2.2*dot(env,vec3(.22,.69,.09))),clamp(1.-uCoat.y*3.,0.,1.));
  }
  else if(studio){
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
  if(uRoad==5&&uPaint.b>uPaint.r*2.){
   base.g*=mix(mix(.53,1.84,smoothstep(.12,1.37,lum)),1.,tape);
   base.b*=1.-.26*(1.-tape)*(1.-smoothstep(.08,.44,lum));
  }
  vec3 plated=base*(env+irr*(studio?.033:.093)+key*.019);
  // Candy over bright metal: light scattered back by the sheet under the dye keeps it glowing in the shade.
  if(uRoad>5)plated+=base*(irr*ao+key*1.15)*uCoat.y;
  // Printed stripes return more diffuse fill than bare plated metal.
  plated+=tape*uStripe*vec3(.10,.2,.24)*(studio?1.:.48);
  float edge=(uRoad>5?.032:.005)+.38*nv5,fade=ao*mix(.51,1.,sh);
  vec3 gleam=specular(clear,nl,nv,nh,cone)*(.039+.84*vh5)*uSunCol*nl*sh*(studio?.28:1.);
  // Tampo print on the plating is an opaque enamel: matt colour under the same clear coat.
  if(print>0.)plated=mix(plated,base*((irr*ao+key)*.955+env*.42),print);
  // Simulate an opaque white underprint beneath the JHG80 graphics.
  // Preserve the clear reflection, while lifting the ink in the studio's side fill.
  if(uRoad==950&&studio)plated+=base*print*.32*(1.-abs(N.y));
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
  vec3 pigment=mix(base,vec3(dot(base,vec3(.21,.72,.07))),uCoat.y>.5?.052:.20);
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
