import {roadFinish} from './roadfinish.js?v=29';
import {ATLAS} from './liveries.js?v=2';
// GLSL ES 3.0 shaders: one physically based surface shader (car and circuit variants),
// a depth-only variant for the sun's shadow map, a sky pass and spark particles.
// Decal rectangles (pixels in the atlas) as GLSL constants.
const R=k=>'vec4('+ATLAS[k].map(v=>v.toFixed(1)).join(',')+')';
// The wall behind a car in the studio: a soft wash of light at floor level, dark overhead.
export const bayWall=`vec3 bayWall(float e){return mix(vec3(.052,.056,.066),vec3(.215,.228,.25),exp(-abs(e)*(e>0.?7.5:16.)));}`;
const common=`
uniform vec3 uCam,uSun,uSunCol,uSkyTop,uSkyHor,uGround,uFogCol;
uniform float uFogDen,uExposure,uHaze;
// Sky radiance: zenith-to-horizon gradient, ground below, and the sun's glow, which spreads
// wider in hazy air (uHaze 0 clear .. 1 hazy).
vec3 skyCol(vec3 d){
 vec3 c=mix(uSkyHor,uSkyTop,pow(clamp(d.y,0.,1.),.55));
 c=mix(c,uGround,smoothstep(.0,-.18,d.y));
 float s=max(dot(d,uSun),0.);
 return c+uSunCol*(pow(s,7.)*(.04+.05*uHaze)+pow(s,60.)*.2+s*s*.025*uHaze);
}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 finish(vec3 c,vec2 fc){
#ifdef CAR
 // Cars: half of the curve follows luminance, so bright liveries keep their hue and saturation
 // instead of drifting to pastel when the per-channel curve lifts the weak channels.
 c*=uExposure;float l=dot(c,vec3(.2126,.7152,.0722));
 c=pow(clamp(mix(aces(c),c*(aces(vec3(l)).x/max(l,1e-4)),.5),0.,1.),vec3(1./2.2));
#else
 c=pow(aces(c*uExposure),vec3(1./2.2));
#endif
 float n=fract(52.9829189*fract(dot(fc,vec2(.06711056,.00583715))));
 return c+(n-.5)/255.;
}
`;
export const surfaceVS=`#version 300 es
precision highp float;
layout(location=0) in vec3 aPos;layout(location=1) in vec3 aNrm;layout(location=2) in vec3 aCol;layout(location=3) in vec4 aMat;layout(location=4) in vec4 aExt;
uniform mat4 uVP;
#ifdef CAR
// uWheel: front spin, rear spin, front steer (rad), spoke blur 0..1. uAnim: steering-wheel angle, front-flap and
// rear-flap opening (0..1, scaled by each element's own amplitude), driver hidden (cockpit view).
uniform mat4 uModel;uniform vec4 uWheel,uAnim;
// Damage (crash.js / crashfx.js): uDmgA x lost parts (bits), y front and z rear crumple, w parts
// drawn alone (a piece of debris); uDmgB left / right side dents, left / right front wing bend;
// uSusp bent corners FL FR RL RR.
uniform vec4 uDmgA,uDmgB,uSusp;
vec3 rotX(vec3 v,float a){float c=cos(a),s=sin(a);return vec3(v.x,c*v.y-s*v.z,s*v.y+c*v.z);}
// One half of a truck that twists in the middle: about its length, lifted so that its lower wheel stays on the ground.
void twist(inout vec3 p,inout vec3 n,float way){
 float a=.1*uAnim.y,c=cos(a),s=sin(a)*way;
 p=vec3(c*p.x-s*(p.y-.8),s*p.x+c*(p.y-.8)+.8+1.04*abs(s)-.8*(1.-c),p.z);n.xy=vec2(c*n.x-s*n.y,s*n.x+c*n.y);
}
#if defined(STREET)||defined(DEPTH)
// The truck that stands up as a robot (roadbot.js). k: the part, s: its side (-1, 0, 1), z0: where its bumper is, t: 0..1.
// Each part first moves within the truck, then the whole pitches about its hips until the nose points down.
float leg(float t,float a,float b){t=clamp((t-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}
void turnX(inout vec3 p,inout vec3 n,vec2 c,float a){p.yz-=c;p=rotX(p,a);p.yz+=c;n=rotX(n,a);}
void turnY(inout vec3 p,inout vec3 n,vec2 c,float a){float q=cos(a),r=sin(a);p.xz-=c;p.xz=vec2(q*p.x+r*p.z,q*p.z-r*p.x)+c;n.xz=vec2(q*n.x+r*n.z,q*n.z-r*n.x);}
void robo(inout vec3 p,inout vec3 n,int k,float s,float z0,float t){
 p.z-=z0;
 float wide=leg(t,0.,.16),slide=leg(t,.12,.42),fall=leg(t,.44,.74),up=leg(t,.26,.80),ext=.68*fall;
 if(k==31){p.z+=2.76*slide;p.y-=.23*slide;}
 else if(k==32||k==33){
  if(k==33)p.y+=.40*leg(t,.68,.86);
  p.z-=ext;p.x+=s*.155*fall;turnY(p,n,vec2(s*.34,1.95),s*.060*fall);
 }else if(k==34)p.x+=s*.40*wide;
 else if(k>34&&k<38){ // the sleeper opens to the sides, its halves turn down and move up to the shoulders, the inner columns run out below the outer ones
  float turn=leg(t,.34,.68),out_=leg(t,.52,.76),rest=leg(t,.74,.92);
  if(k==37)p.y+=.42*leg(t,.78,.96);
  if(k>35){p.y+=1.24*out_;turnX(p,n,vec2(2.46,2.05),.40*rest);}
  else p.x-=s*.4825*out_;
  p.x+=s*1.04*wide;turnX(p,n,vec2(1.28,2.05),-1.570796*turn);p.yz+=vec2(-.03,2.33)*turn;
  turnY(p,n,vec2(s*1.27,4.38),s*.10*rest);
 }else if(k==38){p.z+=.70*leg(t,.78,1.);p.y+=.05*leg(t,.78,1.);}
 // the pitch; the lowest of the nose, the front and the rear tyres stays on the ground
 float a=-1.570796*up,c=cos(a),r=-sin(a);
 vec2 h=vec2(.74,1.95);
 float low=min(min(c*(.443-h.x)+r*(.72-ext-h.y)-.443,c*(.443-h.x)+r*(4.50-h.y)-.443),min(c*(.32-h.x)-r*(ext+.09+h.y),c*(1.38-h.x)-r*(ext+.09+h.y)));
 turnX(p,n,h,a);p.y-=low+h.x;
 p.z+=z0+.60*up;
}
#endif
#endif
#ifdef INST
// Instanced trees: aI0 = (x, z, turn, ground height), aI1 = (crown scale, height, tint, species);
// each tree's shape seed comes from where it stands.
// uTreeFar: distance where trees start to shrink away, where they are gone, time (wind).
layout(location=5) in vec4 aI0;layout(location=6) in vec4 aI1;
uniform vec3 uTintA,uTintB,uTreeFar,uCam;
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
#ifndef STREET
 // From the driver's seat two eyes see round the halo's centre pillar; one lens a hand's breadth away
 // shows it as a post across the road (a quarter of a phone's width). It is drawn slimmer there.
 if(uAnim.w>.5&&abs(p.x)<.04&&p.z>-.9&&p.z<-.5&&p.y>.68&&p.y<.925)p.x*=mix(1.,.42,smoothstep(.68,.75,p.y));
#endif
 // Moving parts rotate about the pivot in their vertex extras; the flag selects the motion.
 float id=floor(aExt.w+.02);
 // Parts that can come off: the wheels (bits 4 8 front, 16 32 rear) and the front wing halves
 // (1 2: its planes, flaps and endplates, the carbon footplates). Every triangle lies in one part
 // (car.js splits the main plane at the centre line), so a part folded onto one point vanishes.
 int part=id>.5&&id<2.5?(id>1.5?(aExt.x<0.?4:8):(aExt.x<0.?16:32)):aPos.z<-2.2&&(abs(aMat.x-10.)<.5||abs(aMat.x-2.)<.5&&abs(aPos.x)>.15)?(aPos.x<0.?1:2):0;
 int lost=int(uDmgA.x+.5),keep=int(uDmgA.w+.5);
 if(keep>0?(part&keep)==0:(part&lost)!=0){p=vec3(0.,-4.,0.);id=0.;}
 else if(uDmgA.y+uDmgA.z+uDmgB.x+uDmgB.y+uDmgB.z+uDmgB.w>0.){
  if(part==1||part==2){float b=part==1?uDmgB.z:uDmgB.w,k=smoothstep(.12,.95,abs(p.x));p.y-=b*.15*k;p.z+=b*.07*k*sin(p.x*7.);}
  if(id<.5||id>6.5){
   float f=uDmgA.y,r=uDmgA.z,d=p.x<0.?uDmgB.x:uDmgB.y;
   if(f>0.){float k=1.-smoothstep(-2.9,-1.35,p.z);p.z+=f*.32*k;p.y-=f*k*(.045+.035*sin(p.x*11.+p.z*6.));p.x*=1.-f*.1*k;}
   if(r>0.){float k=smoothstep(1.45,2.6,p.z);p.z-=r*.28*k;p.y-=r*.07*k*(1.+sin(p.x*9.));}
   if(d>0.){float k=smoothstep(.3,.8,abs(p.x))*(1.-smoothstep(.55,1.75,abs(p.z+.15)));p.x-=sign(p.x)*d*.17*k;p.y-=d*.03*k*sin(p.z*8.);}
  }
 }
 if(id>.5){
  vec3 c=aExt.xyz;p-=c;
  if(id<2.5){
   // Spokes (sub-flag .1) give way to a motion-blurred disc (.2) as the wheel speeds up.
   float sub=aExt.w-id,tw=step(.45,sub);sub-=.5*tw; // (tw: a wheel of the truck that twists in the middle)
   if(sub>.05)p*=sub>.15?uWheel.w:1.-uWheel.w;
   float a=id>1.5?uWheel.x:uWheel.y;p=rotX(p,a);n=rotX(n,a);
   if(id>1.5){float c2=cos(uWheel.z),s2=sin(uWheel.z);p=vec3(c2*p.x+s2*p.z,p.y,-s2*p.x+c2*p.z);n=vec3(c2*n.x+s2*n.z,n.y,-s2*n.x+c2*n.z);}
   // A bent corner: the wheel leans in at the top, toes out and sits lower and further in.
   float b=id>1.5?(c.x<0.?uSusp.x:uSusp.y):(c.x<0.?uSusp.z:uSusp.w);
   if(b>0.&&keep==0){
    float sg=sign(c.x),a=b*.42*sg,ca=cos(a),sa=sin(a),tt=b*.22*sg,ct=cos(tt),st=sin(tt);
    p=vec3(ca*p.x-sa*p.y,sa*p.x+ca*p.y,p.z);n=vec3(ca*n.x-sa*n.y,sa*n.x+ca*n.y,n.z);
    p=vec3(ct*p.x+st*p.z,p.y,-st*p.x+ct*p.z);n=vec3(ct*n.x+st*n.z,n.y,-st*n.x+ct*n.z);
    p+=vec3(-sg*b*.07,-b*.05,0.);
   }
   if(tw>.5){
    p+=c;
#if defined(STREET)||defined(DEPTH)
    if(uAnim.z>1.5)robo(p,n,id>1.5?32:30,sign(c.x),-2.36,.5*uAnim.y);else
#endif
    twist(p,n,id>1.5?1.:-1.);
    p-=c;
   }
  }else if(id<3.5){
#ifdef STREET
   // The street-car column is raked. Rotate in its own plane.
   p=rotX(p,.235545);n=rotX(n,.235545);
#endif
   mat2 r=mat2(cos(uAnim.x),sin(uAnim.x),-sin(uAnim.x),cos(uAnim.x));p.xy=r*p.xy;n.xy=r*n.xy;
#ifdef STREET
   p=rotX(p,-.235545);n=rotX(n,-.235545);
#endif
  }
  else if(id<5.5){float a=(aExt.w-id)*(id<4.5?uAnim.y:uAnim.z);p=rotX(p,a);n=rotX(n,a);}
  else if(id<6.5)p*=1.-uAnim.w;
#if defined(STREET)||defined(DEPTH)
  // Original 1970 Heavyweights: gate hinged at the bottom of a tipping
  // dump bed (compound parent-and-child hinge), and inclined rotating drum.
  // Dedicated unused IDs, no change to any existing model's motion.
  else if(id==39.){float a=.5*uAnim.y,b=.37*uAnim.y;vec3 h=vec3(0.,.055,.190);p=rotX(rotX(p-h,b)+h,a);n=rotX(n,a+b);}
  else if(id==40.){float a=uAnim.y;mat2 r=mat2(cos(a),sin(a),-sin(a),cos(a));p=rotX(p,.20);n=rotX(n,.20);p.xy=r*p.xy;n.xy=r*n.xy;p=rotX(p,-.20);n=rotX(n,-.20);}
  // The two original 1970 detachable Heavyweights trailers: their
  // back wheels retain the wheel subflags, both axles/panels share the
  // same rear-axle pivot and separation animation. First clear the cab,
  // then settle the nose of the disconnected body down, no hovering.
  else if(id==41.||id==42.){float t=clamp(uAnim.y/2.5,0.,1.),sl=smoothstep(.10,.70,t),pitch=smoothstep(.66,1.,t);
   if(id==41.){float sub=aExt.w-id;if(sub>.05)p*=sub>.15?uWheel.w:1.-uWheel.w;p=rotX(p,uWheel.y);n=rotX(n,uWheel.y);}
   p=rotX(p,-.176*pitch);n=rotX(n,-.176*pitch);p.z+=2.30*sl;p.y+=.32*sin(3.14159265*t);}
  // Original Whip Creamer orange rotor on its fixed central zinc bearing.
  else if(id==43.){float a=38.*uAnim.y;mat2 r=mat2(cos(a),sin(a),-sin(a),cos(a));p.xz=r*p.xz;n.xz=r*n.xz;}
  // US Power Pad snap-on camper: release the tab, lift clear then slide aft.
  else if(id==44.){float t=clamp(uAnim.y/1.8,0.,1.);p.y+=.48*smoothstep(0.,.25,t)-1.10*smoothstep(.80,1.,t);p.z+=2.92*smoothstep(.20,.80,t);}
  // US Sky Show Fleetside: the original detachable molded track ramp clears its two tabs and is set beside the car.
  else if(id==45.){float t=clamp(uAnim.y/1.8,0.,1.);p.y+=.50*smoothstep(0.,.25,t)-1.08*smoothstep(.78,1.,t);p.x+=2.65*smoothstep(.20,.78,t);}
  // 1971 Classic Cord: an actual removable molded roof, set on the studio floor.
  else if(id==46.){float t=clamp(uAnim.y/1.8,0.,1.),a=3.14159265*smoothstep(.66,.88,t);mat2 r=mat2(cos(a),sin(a),-sin(a),cos(a));p.xy=r*p.xy;n.xy=r*n.xy;p.y+=.48*smoothstep(0.,.23,t)-1.572*smoothstep(.83,1.,t);p.x+=2.28*smoothstep(.18,.68,t);}
  // Original 1971 Fuel Tanker toy: two captive pull-out dispensing hoses.
  else if(id==47.){float t=clamp(uAnim.y/1.8,0.,1.);p.z+=2.70*smoothstep(0.,1.,t);}
  // Original Jet Threat toy: its molded zinc cover turns up from a longitudinal outer edge.
  else if(id==48.){float a=-.5*uAnim.y*sign(c.x),co=cos(a),si=sin(a);p.xy=vec2(co*p.x-si*p.y,si*p.x+co*p.y);n.xy=vec2(co*n.x-si*n.y,si*n.x+co*n.y);}
  // Original 1971 Mongoose Fuel Rail Dragster: rear-axle-centred wheelie display.
  // The rear tires and the independent stabilizer stay on the studio floor;
  // front wheels and single rigid casting turn together around the real bearing.
  else if(id==49.||id==50.){float sub=aExt.w-id;if(id==50.&&sub>.05)p*=sub>.15?uWheel.w:1.-uWheel.w;p=rotX(p,.5*uAnim.y);n=rotX(n,.5*uAnim.y);}
  // Original 1971 Pit Crew Car: the tool tray extends only after the actual rear hatch rises.
  else if(id==51.){float t=clamp(uAnim.y/2.1,0.,1.);p.z+=.48*smoothstep(.50,1.,t);}
  // Original 1971 Racer Rig molded slide-out toy loading ramp.
  else if(id==52.){float t=clamp(uAnim.y/2.,0.,1.),a=.49*smoothstep(.69,1.,t);p=rotX(p,a);n=rotX(n,a);p.z+=2.60*smoothstep(.03,.73,t);}
  // Original 1971 Rocket Bye Baby cosmetic toy side panels and black rear plastic piece.
  else if(id==53.){float t=clamp(uAnim.y,0.,1.),a=.12*sign(c.x)*smoothstep(.15,1.,t),co=cos(a),si=sin(a);p.xz=vec2(co*p.x+si*p.z,-si*p.x+co*p.z);n.xz=vec2(co*n.x+si*n.z,-si*n.x+co*n.z);}
  else if(id==54.){p.z+=.23*smoothstep(0.,1.,clamp(uAnim.y,0.,1.));}
  // Original 1971 S’Cool Bus black molded crossed body prop, deployed from front base.
  else if(id==55.){float t=clamp(uAnim.y/1.1,0.,1.);p=rotX(p,-1.392316*t);n=rotX(n,-1.392316*t);}
  // Original 1971 Scooper toy: separate white arms rotate; yellow bucket remains upright on its own swivel.
  else if(id==56.||id==57.){float a=-.85*clamp(uAnim.y,0.,2.1);if(id==57.){vec3 h=vec3(0.,.42,2.04);p=rotX(p-h,-a)+h;n=rotX(n,-a);}p=rotX(p,a);n=rotX(n,a);}
  // Original 1971 Short Order sliding orange toy bed insert.
  else if(id==58.){p.z+=.66*smoothstep(0.,1.,clamp(uAnim.y/2.2,0.,1.));}
  // Original 1971 Snorkel: two articulated plastic links and a separately
  // pivoting, always upright work cage. The two actual pivots stay connected.
  else if(id==59.||id==60.||id==61.){float t=clamp(uAnim.y/2.2,0.,1.),a=1.68*smoothstep(.25,.98,t),q=-3.033185307*smoothstep(0.,.80,t),b=q-a;vec3 h=vec3(0.,.15,-1.72),e=vec3(0.,.23,-.02);if(id==61.){p=rotX(p-e,-a-b)+e;n=rotX(n,-a-b);}if(id>=60.){p=rotX(p-h,b)+h;n=rotX(n,b);}p=rotX(p,a);n=rotX(n,a);}
  // Original 1971 T-4-2 removable black plastic roof, lifted clear and
  // placed level beside the two-ended cast vehicle (not an invented hinge).
  else if(id==62.){float t=clamp(uAnim.y/2.,0.,1.);p.y+=.45*smoothstep(0.,.23,t)-2.31*smoothstep(.73,1.,t);p.x+=2.18*smoothstep(.18,.72,t);}
  // Original Team Trailer passenger door hinges on the actual lower floor
  // edge and follows the trailer rear axle through its separation display.
  else if(id==63.){float t=clamp(uAnim.y/2.5,0.,1.),sl=smoothstep(.10,.70,t),pitch=smoothstep(.66,1.,t),a=-1.32*smoothstep(.48,1.,t);vec3 h=vec3(1.02,.49,-1.51);vec3 q=p-h;float co=cos(a),si=sin(a);q.xy=vec2(co*q.x-si*q.y,si*q.x+co*q.y);n.xy=vec2(co*n.x-si*n.y,si*n.x+co*n.y);p=rotX(q+h,-.176*pitch);n=rotX(n,-.176*pitch);p.z+=2.30*sl;p.y+=.32*sin(3.14159265*t);}
  // Original 1971 The Hood captive plastic roof slides backward in its two molded rails.
  else if(id==64.){p.z+=.76*smoothstep(0.,1.,clamp(uAnim.y/2.,0.,1.));}
  else if(id==65.){p.y+=.28*smoothstep(0.,1.,clamp(uAnim.y/1.6,0.,1.));}
  else if(id==66.||id==67.){float a=1.20*smoothstep(0.,1.,clamp(uAnim.y/1.6,0.,1.))*(id==66.?-1.:1.);p=rotX(p,a);n=rotX(n,a);}
  // Original Funny Money rear-pivot lift body plus separate orange support.
  else if(id==68.||id==69.){float t=smoothstep(0.,1.,clamp(uAnim.y/1.85,0.,1.));float a=(id==68.?1.14:-.51)*t;p=rotX(p,a);n=rotX(n,a);}
  // C111 roof-hinged gull wings: each actual cast door and glass rotates in place.
  else if(id==70.){float a=1.45*smoothstep(0.,1.,clamp(uAnim.y/1.75,0.,1.))*sign(c.x),co=cos(a),si=sin(a);p.xy=vec2(co*p.x-si*p.y,si*p.x+co*p.y);n.xy=vec2(co*n.x-si*n.y,si*n.x+co*n.y);}
  // Original 1972 rear-engine dragsters: one front-pivot cast wedge.
  else if(id==71.){float a=-1.50*smoothstep(0.,1.,clamp(uAnim.y/1.9,0.,1.));p=rotX(p,a);n=rotX(n,a);}
  // Original Side Kick: black tail control pulls out and its captive metal cockpit slides to the right.
  else if(id==72.||id==73.){float t=smoothstep(0.,1.,clamp(uAnim.y/1.7,0.,1.));if(id==72.)p.x+=.73*t;else p.z+=.53*t;}
  else if(id>29.5){p+=c;robo(p,n,int(id+.5),c.x,c.z,.5*uAnim.y);p-=c;}
#endif
  else{
   // Opening bonnets, doors and bodies of the road cars (roadopen.js): about an axis across the
   // car (7), upright (8) or lengthwise (9). Those two swing outwards on both sides; (10) is like (7)
   // turning the other way, for a car that opens in two halves, and (11) like (8), for a leaf hung at its rear edge.
   // (12) is like (7) for a door that also stands off the car as it turns up; (13) turns a door about a line that
   // slants from the roof down and out to the foot of the windscreen. (14) goes straight up, a body on its springs,
   // and (15) with it while turning like (7). (16) and (17) are the front and rear half of a truck that twists in the
   // middle, (18) the leaves of its bonnet, which fold up from a hinge between them.
   float a=(aExt.w-id)*uAnim.y*(id<7.5||id>11.5&&id<17.5?1.:id>17.5?sign(c.x):id>10.5?-sign(c.x):id>9.5?-1.:sign(c.x)),co=cos(a),si=sin(a);
   // New collectible studio-only poses: 19 lifts the complete body; 20
   // extends a suspension linkage along the vertical between its two mounts.
   // 21 separates a physically removable hood instead of fabricating a hinge.
   // 23 is a separate toy nose module: lift it clear, set it beside the
   // car in front on the studio floor; no fake hinge or obscured engine.
   // Original Swingin' Wing motor moves only along its captive longitudinal slide.
   if(id==29.){float t=smoothstep(0.,1.50,uAnim.y);p.z+=.91*t;}
   else if(id==28.){float t=smoothstep(0.,.50,uAnim.y);p.z+=.405*t;p.y-=.142*t;}
   else if(id==27.){float t=smoothstep(0.,2.50,uAnim.y);p.x+=2.20*t;p.y+=1.02*sin(3.14159265*t)-1.275*t;}
   else if(id==23.){float t=smoothstep(0.,2.50,uAnim.y);p.x-=1.20*t;p.z-=1.80*t;p.y+=.52*sin(3.14159265*t)-.28*t;}
   else if(id==24.){float t=smoothstep(0.,2.50,uAnim.y);p.x-=1.32*t;p.z+=.30*t;p.y+=.46*sin(3.14159265*t)-.66*t;}
   else if(id==25.){float t=smoothstep(0.,2.50,uAnim.y);p.z+=1.15*t;p.y+=.36*sin(3.14159265*t)-.10*t;}
   else if(id==26.){float t=smoothstep(0.,2.50,uAnim.y);p.x+=1.36*t;p.z+=.44*t;p.y+=.55*sin(3.14159265*t)-.83*t;}
   else if(id>21.5){p=rotX(p,.235545);n=rotX(n,.235545);mat2 r=mat2(cos(uAnim.x),sin(uAnim.x),-sin(uAnim.x),cos(uAnim.x));p.xy=r*p.xy;n.xy=r*n.xy;p=rotX(p,-.235545);n=rotX(n,-.235545);p.y+=.48*sin(.5*uAnim.y);}
   else if(id>20.5){float h=sin(.5*uAnim.y);p.y+=.88*h;p.z-=.28*h;}
   else if(id>19.5){float lift=.48*sin(.5*uAnim.y),scl=1.+lift/.19;p.y*=scl;n.y/=scl;n=normalize(n);}
   else if(id>18.5)p.y+=.48*sin(.5*uAnim.y);
   else if(id>13.5&&id<14.5||id>15.5&&id<17.5);
   else if(id>17.5){p.xy=vec2(co*p.x-si*p.y,si*p.x+co*p.y);n.xy=vec2(co*n.x-si*n.y,si*n.x+co*n.y);}
   else if(id>12.5&&id<13.5){vec3 q=vec3(sign(c.x)*.477,-.375,-.795);a*=-sign(c.x);co=cos(a);si=sin(a);p=p*co+cross(q,p)*si+q*dot(q,p)*(1.-co);n=n*co+cross(q,n)*si+q*dot(q,n)*(1.-co);}
   else if(id<7.5||id>9.5&&id<10.5||id>11.5){p=rotX(p,a);n=rotX(n,a);if(id>11.5&&id<12.5)p.x+=sign(c.x)*.24*abs(si);}
   else if(id<8.5||id>10.5){p.xz=vec2(co*p.x+si*p.z,co*p.z-si*p.x);n.xz=vec2(co*n.x+si*n.z,co*n.z-si*n.x);}
   else{p.xy=vec2(co*p.x-si*p.y,si*p.x+co*p.y);n.xy=vec2(co*n.x-si*n.y,si*n.x+co*n.y);}
   if(id>13.5&&id<15.5)p.y+=.15*si; // (after the turn, so that the bonnet's hinge keeps to the body)
  }
  p+=c;
  if(id>15.5&&id<18.5)twist(p,n,id>16.5&&id<17.5?-1.:1.);
 }
 vec4 w=uModel*vec4(p,1.);vec3 wn=mat3(uModel)*n;
#else
#ifdef INST
 // Every tree bulges its crown its own way (low-frequency waves seeded per tree, the same at
 // every level of detail) and sways a little in the wind; then it is scaled, turned and
 // planted. Near the far limit it shrinks into the ground instead of popping out of view.
 vec2 hs=fract(aI0.xy*vec2(.1031,.1103));hs+=dot(hs,hs.yx+33.33);float seed=fract((hs.x+hs.y)*hs.x);
 float card=step(abs(aMat.x-26.),.5),fol=step(abs(aMat.x-17.),.5)+card,sd=seed*61.;
 // (the bulge is kept in proportion to the crown's girth there, or a slim spire top would balloon)
 p+=n*fol*.03*min(1.,length(p.xz)*4.)*(sin(p.x*9.+sd)+sin(p.y*7.3+sd*1.7)+sin(p.z*8.1-sd*2.3));
 p.xz+=fol*p.y*p.y*.005*vec2(sin(uTreeFar.z*1.1+sd),cos(uTreeFar.z*.83+sd*1.3));
 float cr=cos(aI0.z),sr=sin(aI0.z),fade=clamp((uTreeFar.y-distance(aI0.xy,uCam.xz))/(uTreeFar.y-uTreeFar.x),0.,1.);
 vec3 q=p*vec3(aI1.x,aI1.y,aI1.x)*fade,m=normalize(n/vec3(aI1.x,aI1.y,aI1.x));
 vec4 w=vec4(cr*q.x-sr*q.z+aI0.x,q.y+aI0.w,sr*q.x+cr*q.z+aI0.y,1.);vec3 wn=vec3(cr*m.x-sr*m.z,m.y,sr*m.x+cr*m.z);
 if(card>.5){
  // leaf cards face the camera round their centre (hanging sprays stay upright)
  vec3 f=normalize(uCam-w.xyz),R=normalize(cross(vec3(0.,1.,0.),f)+vec3(1e-4,0.,0.)),U=aCol.z>0.?cross(f,R):vec3(0.,1.,0.);
  w.xyz+=(R*aCol.x+U*aCol.y)*abs(aCol.z)*(aI1.x+aI1.y)*.5*fade;
 }
#else
 vec4 w=vec4(p,1.);vec3 wn=n;
#endif
#endif
 gl_Position=uVP*w;
#ifndef DEPTH
 vPos=w.xyz;vNrm=wn;vCol=aCol;vMat=aMat;vExt=aExt;
 vShadow=uShadowVP*vec4(w.xyz+normalize(wn+1e-6)*.04,1.);
#ifdef INST
 if(fol>.5){vCol=(card>.5?vec3(1.):aCol)*mix(uTintA,uTintB,aI1.z);vExt.x=fract(aExt.x+seed*.37);}
#endif
#ifdef CAR
 // Paint and decals follow the rest pose, so they stay glued to moving parts.
 vLocal=aPos;vLocalN=aNrm;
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
uniform vec3 uMain,uAccent,uTrim,uFront,uWing,uHelmetA,uHelmetB,uTyre;
uniform vec2 uFinish;uniform int uLivery;uniform float uRain,uStudio;uniform vec4 uDash;
// One team's build (view.js carProgram) has its livery id as a constant: the other teams' paint
// code folds away.
#ifdef LIVERY_ID
#define LIV LIVERY_ID
#else
#define LIV uLivery
#endif
uniform sampler2D uDecals;uniform mat4 uModel;
#else
uniform vec4 uCars[8];uniform float uStart,uStudio,uA2C;uniform sampler2D uSigns,uLeaves;uniform mediump sampler2DArray uForest;
#endif
uniform sampler2D uNoise;uniform sampler2DShadow uShadowMap;uniform float uShadowOn;uniform vec2 uTexel;
out vec4 outColor;
// Material groups: a circuit draw only compiles the surface code its triangles use (a smaller
// shader is faster wherever registers or code size limit the GPU): trees, the see-through
// fence and treeline, the road group (tarmac, lines, kerbs, grass, gravel, walls, plain
// surfaces; the ground field too), or everything (stands, lights, glazing, boards and the rest).
#if defined(INST)
#define K_TREE
#elif defined(CUTOUT)
#define K_CUTOUT
#elif defined(ROAD)
#define K_ROAD
#else
#define K_ROAD
#define K_TREE
#define K_CUTOUT
#define K_STAND
#endif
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
#ifdef CAR
// The photo bay round a Formula car, in the car's own frame so every angle gets the same light: one long
// softbox overhead, walls that fade from light at eye height to dark at the floor, a thin tube along each
// side (roadfinish.js lights the road cars the same way). The ray is followed to the wall of a room, so
// the bands of light run along the bodywork instead of sitting still on it.
vec3 studioEnv(vec3 r,float rough){
 vec3 d=vec3(dot(r,normalize(uModel[0].xyz)),r.y,dot(r,normalize(uModel[2].xyz))),p=vLocal-vec3(0.,.7,0.);
 vec3 far=(vec3(4.6,3.1,6.8)-sign(d)*p)/max(abs(d),vec3(1e-4));
 float t=min(far.x,min(far.y,far.z)),b=.05+t*rough*rough*.9;
 vec3 hit=p+d*t;float h=hit.y,x=abs(hit.x),z=abs(hit.z);
 float side=smoothstep(4.4-b,4.6+b,x),end=smoothstep(6.6-b,6.8+b,z),roof=smoothstep(2.95-b,3.1+b,h);
 float wall=smoothstep(-.6-b,1.+b,h)*(1.-.72*smoothstep(1.1,2.9,h));
 vec3 c=vec3(.012,.015,.02)+vec3(.74,.84,1.)*wall*(.36*side+.5*end);
 float box=smoothstep(1.35+b,1.2-b,x)*smoothstep(4.6+b,3.8-b,z);
 c+=roof*box*(3.1-.8*x*x)*vec3(1.,.99,.97);
 c+=side*smoothstep(.17+b,.1-b,abs(h-1.9))*smoothstep(5.2+b,4.4-b,z)*3.6*vec3(.94,.97,1.);
 c=mix(c,vec3(.026,.029,.034),smoothstep(.0-b,.12+b,-(h+.62)));
 return c*mix(1.,.6,rough);
}
#endif
#ifdef CAR
// Race-day reflections in car paint: the sky, deeper overhead; a ragged band of trackside scenery
// (trees, stands, barriers) a few degrees above the horizon; darker asphalt below. Cars on TV
// mirror their surroundings, so the bright horizon sky never washes a whole panel out. Rougher
// finishes see wider transitions and, finally, the soft average of the hemisphere.
vec3 carEnv(vec3 r,float rough){
 float a=atan(r.x,r.z+1e-6),y=r.y,e=.004+rough*rough*.7;
 float top=.11+.045*sin(a*5.+1.)+.022*sin(a*13.+.4)+.012*sin(a*37.+2.);
 vec3 sky=mix(uSkyHor*.8,uSkyTop*.88,pow(clamp(y,0.,1.),.45));
 vec3 scen=mix(uGround*1.4,uFogCol*.55,.35+.25*smoothstep(-.01,top,y));
 vec3 c=mix(sky,scen,smoothstep(top+e,top-e,y));
 c=mix(c,uGround*.85,smoothstep(.0,-.05-e,y));
 vec3 soft=mix(mix(uSkyHor,uSkyTop,.45)*.75,uGround,smoothstep(.15,-.35,y));
 c=mix(c,soft,clamp(rough*1.3-.15,0.,1.));
 float s=max(dot(r,uSun),0.);
 return c+uSunCol*pow(s,8.)*.04;
}
#endif
vec3 envCol(vec3 r,float rough){
#ifdef CAR
 if(uStudio>.5)return studioEnv(r,rough);
#ifdef LITE
 // lowest tier: the plain sky / ground split, as the circuit's surfaces get it, not the band of
 // trackside scenery (one call per lobe: base, clear coat and flakes)
 return mix(mix(uSkyHor,uSkyTop,clamp(r.y,0.,1.)),uGround*.85,smoothstep(.0,-.3,r.y));
#else
 return carEnv(r,rough);
#endif
#else
#ifdef LITE
 return mix(mix(uSkyHor,uSkyTop,clamp(r.y,0.,1.)),uGround,smoothstep(.0,-.3,r.y));
#endif
 vec3 c=skyCol(r);
 vec3 soft=mix(mix(uSkyHor,uSkyTop,.45),uGround,smoothstep(.15,-.35,r.y));
 return mix(c,soft,clamp(rough*1.25,0.,1.));
#endif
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
 vec4 r=rough*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);
 float a004=min(r.x*r.x,exp2(-9.28*nv))*r.x+r.y;vec2 AB=vec2(-1.04,1.04)*a004+r.zw;
 vec3 R=reflect(-V,N);
 vec3 irr=mix(uGround*.9,mix(uSkyHor,uSkyTop,.55),N.y*.5+.5);
 float so=ao*mix(.55,1.,sh);
#ifdef CAR
 // A painted base coat sits under the clear coat, which carries the gloss instead: its own
 // broad sun lobe and reflection would only lay a pale veil over the colour.
 float bc=1.-.85*cc*(1.-metal);
 vec3 col=(diff*(1.-F)/PI+min(D*vis,60.)*F*bc)*uSunCol*nl*sh+diff*irr*ao+envCol(R,rough)*(F0*AB.x+AB.y)*so*bc;
#else
 vec3 col=(diff*(1.-F)/PI+min(D*vis,60.)*F)*uSunCol*nl*sh;
 col+=diff*irr*ao+envCol(R,rough)*(F0*AB.x+AB.y)*so;
#endif
 if(cc>0.){
  float ca=.0049,dc=nh*nh*(ca-1.)+1.,Dc=ca/(PI*dc*dc);
#ifdef CAR
  // Roughness-aware Fresnel: orange peel and panel curvature keep a lacquer from turning into
  // a perfect mirror of the horizon at grazing angles (F90 ~ .7 rather than 1).
  float Fc=.04+.96*pow(1.-vh,5.),Fe=.04+.66*pow(1.-nv,5.);
#else
  float Fc=.04+.96*pow(1.-vh,5.),Fe=.04+.96*pow(1.-nv,5.);
#endif
  col*=1.-Fe*cc;
  col+=(min(Dc*.25/(vh*vh+1e-3),120.)*Fc*uSunCol*nl*sh+envCol(R,.04)*Fe*so)*cc;
 }
 return col;
}
float hash2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
#ifndef CAR
// Box-filtered pulse train (1 where fract(x) < duty) averaged over a footprint w, so painted
// stripes, kerb blocks and mowing bands blend instead of aliasing in the distance.
float pulseI(float x,float d){return floor(x)*d+min(fract(x),d);}
float pulse(float x,float duty,float w){w=max(w,1e-4);return clamp((pulseI(x+w*.5,duty)-pulseI(x-w*.5,duty))/w,0.,1.);}
// Crowd shirts per circuit: 0 Monza (tifosi red), 1 Silverstone (papaya, union blue),
// 2 Shanghai (mixed, some red), 3 Spa (Dutch orange); the rest varied.
vec3 crowd(float pal,float h){
 float k=fract(h*7.13);
 vec3 rnd=(.5+.5*cos(6.2832*(h*vec3(1.,.83,.71)+vec3(0.,.33,.67))))*.5+.04;
 vec3 team=pal<.5?vec3(.6,.015,.02):pal<1.5?(h<.5?vec3(.85,.25,.02):vec3(.03,.06,.3)):pal<2.5?vec3(.58,.02,.02):vec3(.9,.27,.0);
 float share=pal<.5?.48:pal<1.5?.28:pal<2.5?.2:.38;
 vec3 c=k<share?team*(.8+.4*h):rnd;
 return k>.92?vec3(.72):k>.85?vec3(.02):c;
}
// Average shirt of a palette (what crowd() gives over many seats), for the far-stand blend.
vec3 crowdMean(float pal){
 vec3 team=pal<.5?vec3(.6,.015,.02):pal<1.5?vec3(.44,.155,.16):pal<2.5?vec3(.58,.02,.02):vec3(.9,.27,.0);
 float share=pal<.5?.48:pal<1.5?.28:pal<2.5?.2:.38;
 return team*share+vec3((.85-share)*.29+.0592);
}
// A waved flag over a few seats: tricolore, union blue, red with gold, Dutch / Belgian.
vec3 flag(float pal,float x,float y,float h){
 if(pal<.5)return x<.33?vec3(0.,.3,.08):x<.66?vec3(.8):vec3(.6,0.,.02);
 if(pal<1.5)return abs(y-.62)<.08||abs(x-.5)<.06?vec3(.62,.02,.04):vec3(.01,.06,.3);
 if(pal<2.5)return length(vec2(x-.25,y-.75))<.1?vec3(.9,.7,0.):vec3(.65,.01,.01);
 return h<.02?(y>.7?vec3(.6,0.,.02):y>.45?vec3(.8):vec3(0.,.08,.4)):(x<.33?vec3(.01):x<.66?vec3(.9,.7,0.):vec3(.6,0.,.02));
}
#endif
#ifdef CAR
// Panel-aware paint masks in car-local metres (rest pose), shared by all three geometry LODs.
// bare: share of the panel a team leaves as exposed lacquered carbon.
float stripe(float d,float w){return 1.-smoothstep(w*.6,w,abs(d));}
float above(float d,float w){return smoothstep(-w,w,d);}
// Pixel footprint (m) of the current fragment, set once in main(); repeating livery bands use it
// to filter themselves instead of aliasing into sparkles at a distance.
float lpx;
// Box-filtered pulse train: 1 where fract(x) < duty, averaged over a footprint w (in periods).
float pulseI(float x,float d){return floor(x)*d+min(fract(x),d);}
float bars(float x,float duty,float w){w=max(w,1e-4);return clamp((pulseI(x+w*.5,duty)-pulseI(x-w*.5,duty))/w,0.,1.);}
#ifdef STREET
${roadFinish}
#endif
vec3 livery(vec3 p,vec3 nr,int panel,out float bare){
 float x=abs(p.x),y=p.y,z=p.z,tip=smoothstep(.42,.92,x);
 bare=0.;
 bool fw=panel==10,rw=panel==9,pod=panel==8,cover=panel==11,body=panel==0;
 bool fwMain=fw&&z<-2.49&&y<.118+.05*tip,fwPlate=fw&&x>.926,rwPlate=rw&&x>.467;
 bool halo=body&&(y>.80||x<.04&&y>.67&&z<-.5&&z>-.86||x>.2&&y>.69&&z>-.15&&z<.25);
 bool mirror=body&&x>.42&&y>.68&&z<-.55;
 // Wing undersides are bare carbon on every car (the steep rear flaps show their painted face).
 if(fw&&!fwPlate&&nr.y<-.35||rw&&!rwPlate&&nr.y<-.8)bare=1.;
 if(panel==1)return uAccent;
 vec3 c;
 if(LIV==0){ // McLaren: papaya nose, top and wings; anthracite flanks, sidepods and airbox.
  if(fw)return fwPlate?uAccent:fwMain?uWing:uFront;
  if(rw)return rwPlate?uAccent:uWing;
  if(cover)return mix(uAccent,uMain,above(y-(.93-.2*z),.008));
  if(halo||mirror)return uMain;
  if(pod)return mix(uAccent,uMain,above(y-(.585-.1*z),.006)*(1.-above(z-.42,.01)));
  return mix(uAccent,uMain,max(above(y-(.47+.06*z),.012),1.-smoothstep(-1.45,-1.15,z)));
 }
 if(LIV==1){ // Mercedes: darker silver top, black lower body, teal pinstripe and sidepod bars.
  if(fw)return fwPlate?uAccent:fwMain?uMain:uTrim;
  if(rw)return rwPlate?uMain:uWing;
  if(halo||mirror)return uAccent;
  float d=y-(.30+.15*z);
  c=mix(uAccent,uMain,above(d,.012));
  c=mix(c,uTrim,stripe(d-.035,.012));
  if(pod)c=mix(c,uTrim,step(.575,y)*step(-.25,z)*step(z,.28)*bars(z*12.-.55,.45,lpx*12.));
  if(cover)c=mix(uMain,uAccent,smoothstep(.35,.6,z));
  return c;
 }
 if(LIV==2){ // Red Bull: gloss metallic blue, yellow nose tip, navy lower edge, red pinstripe.
  if(fw)return fwPlate?uMain:uFront;
  if(rw)return rwPlate?uMain:uWing;
  float d=y-(.20+.06*z);
  c=mix(uAccent,uMain,above(d,.012));
  c=mix(c,vec3(.75,.02,.04),stripe(d-.022,.008));
  if(body)c=mix(c,uTrim,1.-smoothstep(-2.47,-2.43,z+.12*x));
  return c;
 }
 if(LIV==3){ // Ferrari: lighter red, white upper bodywork and airbox, black wings, red endplates.
  if(fw)return fwPlate?uMain:uFront;
  if(rw)return rwPlate?uMain:uWing;
  if(cover)return uAccent;
  if(halo||mirror)return uMain;
  return mix(uMain,uAccent,above(y-(.605-.06*z),.01)*smoothstep(-1.3,-1.,z)*(1.-smoothstep(1.2,1.5,z)));
 }
 if(LIV==4){ // Racing Bulls: white upper body, blue lower half and sweeping blue flourishes.
  if(fw)return fwPlate?uTrim:uFront;
  if(rw)return rwPlate?uTrim:uWing;
  float d=y-(.30+.08*z);
  c=mix(uAccent,uMain,above(d,.014));
  c=mix(c,uTrim,stripe(d-.05,.014));
  if(pod)c=mix(c,uAccent,stripe(y-(.50-.16*z),.03)*smoothstep(-.4,-.1,z));
  if(cover)c=mix(uMain,uAccent,smoothstep(.6,1.1,z));
  return c;
 }
 if(LIV==5){ // Haas: white over a red lower body, black nose sides and cockpit front.
  if(fw)return fwPlate?uTrim:uFront;
  if(rw)return rwPlate?uAccent:uWing;
  c=mix(uTrim,uMain,above(y-(.30+.10*z),.012));
  if(body&&z<-.62&&z>-2.5&&(abs(nr.x)>.6&&y<.5||nr.y>.75&&z>-1.1))c=uAccent;
  if(cover)c=mix(uMain,uAccent,smoothstep(.5,.9,z));
  return c;
 }
 if(LIV==6){ // Williams: gloss blue, black sweep to the rear, white cover and wings, light-blue pod panel.
  if(fw)return fwPlate||!fwMain?uMain:uFront;
  if(rw)return rwPlate?uMain:uWing;
  c=mix(uAccent,uMain,above(y-(.30+.13*z),.012));
  if(pod)c=mix(c,uTrim,stripe(y-(.415-.06*z),.07)*(1.-smoothstep(.75,1.,z)));
  if(cover||body&&z>.3&&y>.66)c=uWing;
  return c;
 }
 if(LIV==7){ // Aston Martin: racing green, dark lower body and a lime signature line.
  if(fw)return fwPlate?uTrim:uFront;
  if(rw)return rwPlate?uAccent:uWing;
  float d=y-(.28-.05*z);
  c=mix(uAccent,uMain,above(d,.02));
  if(cover)c=mix(uMain,uAccent,smoothstep(.9,1.3,z));
  return mix(c,uTrim,stripe(d,.013));
 }
 if(LIV==8){ // Audi: titanium front cut sharply into exposed carbon; lava-red inlets and edges.
  if(fw)return fwPlate?uTrim:uMain;
  if(rw){bare=1.;return uAccent;}
  bare=cover?smoothstep(.15,.17,z):smoothstep(-.006,.006,z-(.62-1.1*(y-.35)));
  if(pod&&(z<-.44||y<.25&&z>.5))return uTrim;
  return uMain;
 }
 if(LIV==9){ // Cadillac: white left, black right; the black side mists to white in chevrons.
  float L=1.-smoothstep(-.004,.004,p.x),fade=smoothstep(.45,1.55,z);
  vec3 right=mix(uAccent,uMain,bars(z*10.-abs(y-.45)*7.,fade,lpx*14.)*.92);
  if(rw)return rwPlate?mix(uAccent,uMain,L):uWing;
  if(fw)return mix(uAccent,uMain,L);
  return mix(right,uMain,L);
 }
 // Alpine: French blue front, BWT pink rear and nose tip.
 if(fw)return fwPlate?uTrim:uFront;
 if(rw)return rwPlate?uMain:uWing;
 c=mix(uMain,uAccent,smoothstep(-.02,.02,z-(.55+.9*(y-.4))));
 if(body&&z<-2.35)c=uAccent;
 return c;
}
// 2x2 twill carbon (~4 mm tows): each tow floats over two crossing tows, then dives under; the
// direction turns 90 degrees from float to float. prof is the tow's raised crown (0 in the gaps
// at its sides and at its ends), so the pattern is continuous across every cell edge and has no
// hard steps to alias. Returns the albedo factor, which settles on its mean (.85) as the cells
// shrink towards a couple of pixels; sheen is the crown weight for the fibre highlight, faded
// out with them; tow is the fibre direction in world space.
float twill(float px,out vec3 tow,out float sheen){
 vec3 an=abs(vLocalN);bool sx=an.x>an.y&&an.x>an.z,sy=!sx&&an.y>an.z;
 vec2 q=sx?vLocal.zy:sy?vLocal.xz:vLocal.xy;q*=240.;
 vec2 cell=floor(q),f=fract(q);float k=mod(cell.x+cell.y,4.);bool dy=k<2.;
 float fib=dy?f.x:f.y,al=(mod(k,2.)+(dy?f.y:f.x))*.5;
 float prof=4.*fib*(1.-fib)*smoothstep(0.,.25,al)*smoothstep(1.,.75,al);
 float blur=smoothstep(.12,.55,px*240.);
 vec3 ua=sx?vec3(0.,0.,1.):vec3(1.,0.,0.),ub=sx?vec3(0.,1.,0.):sy?vec3(0.,0.,1.):vec3(0.,1.,0.);
 tow=normalize(mat3(uModel)*(dy?ub:ua));
 sheen=prof*(1.-blur);
 return mix(.7+.3*prof,.85,blur);
}
// Fine shut lines between body panels, with quarter-turn fasteners on the engine cover.
// They fade into a slight tint once thinner than a pixel, so far cars stay clean.
float seams(vec3 p,int panel,float px){
 float w=.0028,k=0.;
 float fade=clamp(w*2.5/max(px,1e-5),0.,1.);
 if(panel==0){
  k=max(k,(1.-smoothstep(w,w+px,abs(p.z+1.56)))*step(.2,p.y));
  k=max(k,(1.-smoothstep(w,w+px,abs(p.z-.21)))*step(.5,p.y)*step(.1,abs(p.x)));
  vec2 b=vec2(p.z-.95,mod(p.y+.015,.07)-.035);
  k=max(k,(1.-smoothstep(.0065,.0065+px,length(b)))*step(.5,p.y)*.8);
 }
 if(panel==8)k=max(k,(1.-smoothstep(w,w+px,abs(p.z-.25)))*step(.2,p.y));
 if(panel==11)k=max(k,(1.-smoothstep(w,w+px,abs(p.z-1.12))));
 return k*fade;
}
// Premultiplied decal lookup; the mip level follows the decal's own texel density and the
// decal fades out once it would need levels beyond the padded atlas (no shimmer far away).
vec4 atl(vec4 r,vec2 uv,float texels){
 float l=log2(max(texels,1e-6));
 vec4 t=textureLod(uDecals,(r.xy+clamp(uv,0.,1.)*r.zw)*vec2(1./1024.,1./512.),clamp(l,0.,3.));
 return t*(1.-smoothstep(3.3,4.6,l));
}
// Where each decal sits on the bodywork (rest pose). Side decals read front-to-back on the
// left and back-to-front on the right, as painted logos do; only outward faces get ink.
vec4 mark(vec3 p,vec3 nr,int panel,float px){
 float x=abs(p.x),sx=p.x<0.?-1.:1.,out_=nr.x*sx;
 if(panel==0){
  // Race number on the nose top, sized to its flat crown so no digit wraps over the sides;
  // it reads from the front, as the rules ask.
  if(nr.y>.5&&p.z>-2.44&&p.z<-2.08&&x<.09)return atl(${R('number')},vec2(.5-p.x/.18,(-2.08-p.z)/.36),px*1067.);
  if(out_>.45&&p.z>-2.5&&p.z<-2.05&&p.y>.17&&p.y<.32)return atl(${R('nose')},vec2(.5-sx*(p.z+2.275)/.45,(.32-p.y)/.15),px*427.);
  if(out_>.55&&p.z>-1.15&&p.z<-.62&&p.y>.48&&p.y<.579)return atl(${R('code')},vec2(.5-sx*(p.z+.885)/.53,(.579-p.y)/.099),px*725.);
  if(nr.z<-.3&&x<.2&&p.y>.913&&p.y<.955&&p.z<-.38)return atl(${R('halo')},vec2(.5-p.x/.4,(.955-p.y)/.042),px*960.);
  if(nr.z<-.3&&x>.43&&x<.58&&p.y>.6975&&p.y<.75&&p.z<-.6)return atl(${R('mirror')},vec2(.5-(p.x-sx*.505)/.15,(.75-p.y)/.0525),px*1067.);
 }
 if((panel==0||panel==11)&&out_>.45&&p.z>.30&&p.z<1.25&&p.y>.6025&&p.y<.84)return atl(${R('cover')},vec2(.5-sx*(p.z-.775)/.95,(.84-p.y)/.2375),px*606.);
 if(panel==8&&out_>.5&&p.y>.30&&p.y<.525&&p.z>-.30&&p.z<1.0)return atl(${R('pod')},vec2(.5-sx*(p.z-.35)/1.30,(.525-p.y)/.225),px*640.);
 if(panel==9){
  if(x>.466&&out_>.5&&p.z>2.10&&p.z<2.60&&p.y>.67&&p.y<.951)return atl(${R('rearPlate')},vec2(.5-sx*(p.z-2.35)/.5,(.951-p.y)/.281),px*512.);
  if(x<.46&&p.y>.88&&nr.z>.3&&p.z>2.445)return atl(${R('rear')},vec2(.5+p.x/.92,(2.535-p.z)/.087),px*696.);
 }
 if(panel==10&&x>.928&&out_>.5&&p.z>-2.84&&p.z<-2.30&&p.y>.06&&p.y<.279)return atl(${R('frontPlate')},vec2(.5-sx*(p.z+2.57)/.54,(.279-p.y)/.219),px*474.);
 return vec4(0.);
}
// Steering-wheel display (rest-pose metres): 15 shift lights above a ~5-inch screen with the gear
// in 3x5 pixel digits, the battery's state of charge on the left and data fields on the right.
const int DIG[10]=int[10](31599,11415,29671,29647,23497,31183,31215,29257,31727,31695);
vec3 dash(vec2 q){
 if(q.y>.734){
  float i=floor((q.x+.075)/.01),f=fract((q.x+.075)/.01);
  vec3 led=i<5.?vec3(.05,1.,.1):i<10.?vec3(1.,.05,.03):vec3(.2,.35,1.);
  return led*(step(i+.5,uDash.x*15.)*step(.15,f)*step(f,.85)*3.+.03);
 }
 vec2 uv=vec2((q.x+.05)/.1,(.728-q.y)/.052);
 vec3 c=vec3(.008,.01,.016);
 // panel frames
 c+=vec3(.05,.06,.08)*(step(abs(uv.x-.3),.004)+step(abs(uv.x-.7),.004)+step(abs(uv.y-.12),.012)*step(.3,uv.x)*step(uv.x,.7));
 vec2 g=vec2((uv.x-.42)/.16*3.,(uv.y-.2)/.66*5.);
 if(g.x>=0.&&g.x<3.&&g.y>=0.&&g.y<5.){
  int gi=int(clamp(uDash.y,0.,8.)+.5),bits=gi==0?24557:DIG[gi];
  int b=(bits>>((4-int(g.y))*3+(2-int(g.x))))&1;
  c+=vec3(1.)*float(b)*1.6;
 }
 // state of charge: vertical bar, green above a third, amber below
 if(uv.x>.07&&uv.x<.15&&uv.y>.16&&uv.y<.9){
  float lv=(.9-uv.y)/.74;
  c+=(uDash.z>.33?vec3(.15,1.,.3):vec3(1.,.6,.05))*(step(lv,uDash.z)*step(.2,fract(lv*10.))*1.2+.04);
 }
 // data fields: delta bar, two rows of digits as dashes
 if(uv.x>.75&&uv.x<.95){
  if(uv.y>.18&&uv.y<.3)c+=vec3(.1,.9,.2)*step(uv.x,.75+.2*fract(uDash.x*3.7+.2))*.9;
  if(uv.y>.42&&uv.y<.52||uv.y>.64&&uv.y<.74)c+=vec3(.8)*step(.35,fract(uv.x*22.))*.5;
 }
 if(uv.y<.1)c+=vec3(.1,.3,1.)*.35*step(.3,uv.x)*step(uv.x,.7);
 return c;
}
#endif
#ifdef CAR
uniform float uGhost; // time-trial ghost (or a car just recovered): share of its pixels dithered away (0 = solid car)
#endif
${bayWall}
void main(){
 vec3 V=normalize(uCam-vPos);
 vec3 ng=normalize(cross(dFdx(vPos),dFdy(vPos)));if(dot(ng,V)<0.)ng=-ng;
 int kind=int(vMat.x+.5);
 // Two-sided surfaces shade the side facing the camera; closed foliage keeps its own normals
 // (folds in a lumpy crown would otherwise light from inside).
 vec3 N=normalize(vNrm);if(dot(N,ng)<0.&&kind!=17&&kind!=26)N=-N;
 vec3 base=vCol;float rough=vMat.y,metal=vMat.z,cc=vMat.w,ao=1.;vec3 emis=vec3(0.);
 float sh=shadowAt(),alpha=1.,haze=1.;
#ifdef CAR
 // Screen-space derivatives are taken once, outside any branch.
 float px=length(fwidth(vLocal));
#ifdef STREET
 float cone=length(fwidth(N));
 vec3 col=street(kind,N,V,sh,px,cone,alpha);
#else
 vec3 rn=normalize(vLocalN);
 float flake=0.,pearl=0.,weave=0.;vec3 tow=vec3(0.);
// (view.js draws the painted panels with a build that has only their branch (CBODY, one per team)
// and every other part of the car with one that has all but it (CPART); the shared build has both)
#ifndef CPART
 if(kind<=1||kind>=8&&kind<=11){
  float team;
  lpx=px;base=livery(vLocal,rn,kind,team);
  vec4 ink=mark(vLocal,rn,kind,px);
  vec3 ic=pow(ink.rgb/max(ink.a,1e-3),vec3(2.2));
  // Keep marks legible when a team's colour block runs under them (e.g. Cadillac's black side):
  // dark ink on dark paint turns white, light ink on light paint turns dark.
  float lb=dot(base,vec3(.2126,.7152,.0722)),li=dot(ic,vec3(.2126,.7152,.0722));
  if(lb<.03&&li<.03)ic=vec3(.86);else if(lb>.5&&li>.5)ic=vec3(.008,.01,.016);
  base=base*(1.-ink.a)+ic*ink.a;
  // Real pigments reflect at most ~85% of a channel; the showroom keeps its own exposure.
  base*=uStudio>.5?1.:.86;
  float lum=dot(base,vec3(.2126,.7152,.0722)),bare=1.-ink.a;
  // Metallic paint: a coloured base coat with aluminium flakes under the clear coat,
  // rather than a bare metal surface, so silver and titanium cars keep their colour.
  flake=uFinish.y*bare;
  rough=mix(uFinish.x,.38,ink.a);metal=0.;
  // Near-black panels are satin, as on most current cars; decals are flat ink under the lacquer.
  float satin=(1.-smoothstep(.012,.035,lum))*bare;
  rough=mix(rough,.5,satin);cc*=1.-.55*satin;
  pearl=smoothstep(.45,.75,lum)*bare;
  float lo=kind==8?.21:.16;
  float bare_c=max(kind==0||kind==8?(1.-smoothstep(lo-.005,lo+.005,vLocal.y))*smoothstep(-2.,-1.8,vLocal.z):0.,team*bare);
#ifndef LITE
  base*=1.-.62*seams(vLocal,kind,px);
  // Exposed lacquered carbon where real cars leave it unpainted (lower flanks, wing undersides).
  if(bare_c>0.){
   float w=twill(px,tow,weave);
   base=mix(base,vec3(.024,.026,.03)*mix(.4,1.15,w),bare_c);
   rough=mix(rough,mix(.4,.24,w),bare_c);cc=mix(cc,1.,bare_c);flake*=1.-bare_c;pearl*=1.-bare_c;
   weave*=bare_c;
  }
#else
  base=mix(base,vec3(.028),bare_c);
#endif
 }
#endif
#ifndef CBODY
#ifndef CPART
 else
#endif
 if(kind==2){
#ifdef LITE
  base=vCol*.94;rough=.34;
#else
  float w=twill(px,tow,weave);
  base=vCol*mix(.4,1.15,w);rough+=mix(.1,-.08,w);
#endif
 }
 else if(kind==3){
  // Tyre sidewall: the compound's coloured arcs and generic lettering on the outer face.
  vec3 q=vLocal-vExt.xyz;
  float hw=vExt.w>1.5?.14:.1875,side=q.x*sign(vExt.x),r=length(q.yz),s=(r-.236)/(vExt.y-.236);
  // Slick tread: scrubbed matte rubber, a shade lighter than the satin sidewalls.
  float tread=smoothstep(.86,.96,s)*(1.-smoothstep(hw*.8,hw*.97,abs(side)));
  base=mix(base,vec3(.026,.026,.028),tread);rough=mix(.64,.95,tread);
  if(vExt.w>.5&&side>hw*.7&&s>.05&&s<.9){
   float a=atan(q.z,q.y),off=a-(abs(a)>1.5708?sign(a)*3.14159:0.),sector=step(abs(off),.42);
   float band=(1.-sector)*step(.38,s)*step(s,.5);
   base=mix(base,uTyre*.8,band);rough=mix(rough,.55,band);
#ifndef LITE
   vec4 t=atl(${R('tyre')},vec2(.5-sign(vExt.x)*off/.84,(.64-s)/.3),px*768.)*sector;
   base=base*(1.-t.a)+vec3(.62)*t.a;
#endif
  }
 }
 // rear light: red LEDs, near-pure red emission so the tone curve keeps them deep red
 else if(kind==6){emis=vec3(9.,.03,.01)*uRain+vec3(.25,.0,.0);base=vec3(.12,.006,.004);}
 else if(kind>=14){
  // Brake discs glow from dull red to orange with heat (uDash.w; the rears run cooler). The
  // blurred spoke disc lets the glow and the rim's machined edge show through between spokes.
  vec3 q=vLocal-vExt.xyz;float r=length(q.yz),heat=uDash.w*(vExt.z<0.?1.:.7);
  vec3 glow=mix(vec3(.9,.07,.005),vec3(1.,.3,.04),heat)*heat*heat*2.6;
  if(kind==14)emis=glow*smoothstep(.1,.16,r);
  else{base=mix(base,vec3(.32,.33,.35),smoothstep(.2,.224,r)*.5);emis=glow*.4*smoothstep(.11,.15,r)*(1.-smoothstep(.155,.168,r));}
 }
 else if(kind==12){base=vec3(.004);emis=dash(vLocal.xy);}
 else if(kind==13){
  // Helmet: two-tone shell with a stripe over the crown.
  vec3 q=vLocal-vec3(0.,.80,-.17);
  base=mix(uHelmetB,uHelmetA,above(q.y-.01+.25*q.z,.006));
  base=mix(base,uHelmetB,stripe(q.x,.016)*step(.06,q.y));
  base=mix(base,uMain,stripe(q.y+.065+.2*q.z,.01));
 }
#endif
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
  vec3 env=envCol(R,.45);
  vec3 fl=tint*(min(a2/(PI*dd*dd),8.)*.25*uSunCol*nl*sh+env*ao*.55)*pow(nv,.35);
#ifndef LITE
  // Individual flakes glint in sunlight only when each covers a few pixels (sub-pixel glints
  // sparkle from frame to frame).
  vec3 fc=floor(vLocal*700.);float h=hash2(fc.xy+fc.z*7.13);
  vec3 fn=normalize(N+(vec3(h,fract(h*37.1),fract(h*91.7))-.5)*.6);
  float g=pow(max(dot(fn,Hs),0.),300.)*step(.55,h)*clamp(1.5-px*1100.,0.,1.);
  fl+=vec3(1.,.97,.92)*uSunCol*nl*sh*g*1.5;
#endif
  col+=fl*flake;
 }
#ifndef LITE
 if(weave>0.){
  // Fibre sheen: anisotropic GGX, smooth along the tows and rough across them, so sunlight
  // streaks across the fibres. Neighbouring floats (turned 90 degrees) catch it at different
  // angles, which is what shows the weave. Bounded by N.H and Fresnel like any lobe, and faint:
  // it lies under the clear coat, which carries the gloss.
  vec3 Hs=normalize(uSun+V),T=normalize(tow-N*dot(tow,N)+1e-5),B=cross(N,T);
  float th=dot(T,Hs)/.2,bh=dot(B,Hs)/.6,nh=max(dot(N,Hs),0.),d=th*th+bh*bh+nh*nh;
  float D=1./(PI*.12*d*d),Fr=.04+.96*pow(1.-max(dot(V,Hs),0.),5.);
  col+=vec3(.8,.82,.86)*uSunCol*max(dot(N,uSun),0.)*sh*min(D,20.)*Fr*.12*weave;
 }
#endif
#endif
#else
 vec2 wp=vPos.xz;
 vec4 n1=texture(uNoise,wp*.23);
#ifdef LITE
 vec4 n2=n1.gbar,n3=n1.barg;
#else
 vec4 n2=texture(uNoise,wp*.021),n3=texture(uNoise,wp*1.93);
#endif
#if defined(K_ROAD)
 if(kind==10||kind==22){
  // Asphalt: aggregate at three scales; tarmac reads darker and finer than plain grey.
  base=vCol*(.8+.4*(n1.r*.6+n1.g*.4))*(.86+.28*n2.b)*(.86+.28*n3.r);
  rough=.8+.14*n1.a;
  if(kind==10){
   // Rubbered racing line (ext.w = offset from it): a band a car wide, darkest under the tyres,
   // heavier where cars brake (ext.z); long skid streaks there; a rare, faint patch repair.
   float lat=vExt.w,brake=vExt.z;
   float rub=(exp(-lat*lat*.3)*.5+exp(-(abs(lat)-.82)*(abs(lat)-.82)*5.)*.5)*(.62+.38*n2.g)*(.55+.45*brake);
   base*=1.-.34*rub;rough-=.16*rub;
#ifndef LITE
   float sk=smoothstep(.58,.74,texture(uNoise,vec2(lat*.62,vExt.x*.0042)).r)*brake*smoothstep(3.6,1.2,abs(lat));
   base*=1.-.5*sk;rough-=.1*sk;
   // (resurfaced F1 tracks are nearly uniform: under 1% of the 8.5 x 3.2 m cells hold a patch,
   // a few per cent darker or lighter, inset by its own amount, with soft, slightly wavy edges)
   vec2 pc=vec2(vExt.x/8.5,(vExt.y+40.)/3.2),pm=fract(pc)*vec2(8.5,3.2);float ph=hash2(floor(pc));
   if(ph<.008){
    vec2 c=floor(pc),i0=.4+vec2(hash2(c+3.1),hash2(c+7.7))*vec2(2.,.5),i1=.4+vec2(hash2(c+5.3),hash2(c+9.9))*vec2(2.,.5);
    vec2 e=min(pm-i0,vec2(8.5,3.2)-i1-pm);
    float in_=smoothstep(-.2,.25,min(e.x,e.y)+(n3.g-.5)*.3);
    base*=mix(1.,ph<.005?.94:1.04,in_);
   }
#endif
  }else{
   // Run-off: plain tarmac; painted bands next to the kerbs (ext.w 2 / 3 = striped).
   float st=vExt.w;
   if(st>1.5){base=vCol*(.84+.3*n1.r)*(.9+.2*n2.g);rough=.62;
    if(st>2.5)base*=mix(.78,1.08,pulse(vExt.x/2.,.5,fwidth(vExt.x)/2.));}
   base*=mix(.86,1.,smoothstep(0.,.06,min(vExt.z,1.-vExt.z)));
  }
 }
#endif
#if defined(K_ROAD)
 if(kind==11){base=vCol*(.8+.22*n1.r)*(.92+.12*n3.g);rough=.5;}
#endif
#if defined(K_ROAD)
 if(kind==12){
  // Kerbs: 1 m red/white blocks (box-filtered so far kerbs blend instead of shimmering);
  // ext.w 0 raised sawtooth (ridged), 1 flat outer kerb, 2 yellow sausage with segment joints.
  float t=vExt.w,fw=fwidth(vExt.x);
  vec3 red=vec3(.56,.022,.018),wh=vec3(.76);
  base=mix(wh,red,pulse(vExt.x*.5,.5,fw*.5));
  if(t<.5)base*=mix(1.,.84+.3*pulse(vExt.x*2.4,.5,fw*2.4),clamp(1.-fw*6.,0.,1.));
  if(t>1.5){base=vec3(.78,.52,.01);base*=mix(1.,.25,1.-pulse(vExt.x/2.4+.02,.96,fw/2.4));}
  base*=(.84+.24*n1.r)*(.9+.2*n2.g);
  base*=mix(.7,1.,smoothstep(0.,.08,min(vExt.z,1.-vExt.z)));
  // worn edge: rubber picked up where tyres ride the kerb (next to the track), paint chipped
  float rubK=smoothstep(.55,.05,vExt.z)*smoothstep(.35,.7,n2.r*.6+n1.g*.4);
  base=mix(base,vec3(.05,.05,.055),rubK*.55);
  base=mix(base,vec3(.3,.3,.29),smoothstep(.8,.9,n3.g)*.5);
  rough=.45+.2*n3.r+.2*rubK;
 }
#endif
#if defined(K_ROAD)
 if(kind==13){
  // Grass with mowing stripes: bands along the track on verges, broad diagonals elsewhere.
  float q=vExt.w<.5?vExt.y/3.4:(wp.x*.71+wp.y*.71)/11.,mow=pulse(q,.5,fwidth(q));
  base=vCol*(.66+.36*n2.g)*(.86+.22*n1.r)*mix(.9,1.08,mow)*(.84+.3*n2.b);
#ifndef LITE
  float dry=smoothstep(.55,.85,texture(uNoise,wp*.0023).b);
  base*=mix(vec3(1.),vec3(1.18,1.08,.78),dry*.55);
  base*=.92+.16*n3.g;
#endif
  rough=.92;
 }
#endif
#if defined(K_ROAD)
 if(kind==14){
  // Gravel: pebbles from the fine white noise, raked tone, a darker edge where it meets tarmac.
  float peb=smoothstep(.3,.8,n3.a);
  base=vCol*(.66+.5*n1.r)*(.86+.28*n2.g)*(.78+.4*peb);
  base*=mix(.8,1.,smoothstep(0.,.1,min(vExt.z,1.-vExt.z)));rough=.96;
 }
#endif
#if defined(K_ROAD)
 if(kind==15){base=vCol*(.8+.3*n2.g)*(.86+.2*n1.r)*(.94+.1*n3.r)*mix(.5,1.,smoothstep(0.,.4,vExt.z));}
#endif
#if defined(K_CUTOUT)
 if(kind==16){
  vec2 q=vec2(vExt.x+vExt.z,vExt.x-vExt.z)/.13;
  vec2 gl=abs(fract(q-.5)-.5)/max(fwidth(q),vec2(1e-4));
  float wire=1.-min(min(gl.x,gl.y),1.);
  float distA=clamp(length(fwidth(q))*.12,0.,.38);
  float post=step(abs(fract(vExt.x/4.)-.5)*4.,.06)+step(2.75,vExt.z)+step(vExt.z,.05);
  float al=max(max(wire,distA),min(post,1.));
  float dith=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
#ifdef CUTOUT
  if(uA2C>.5){alpha=al;if(al<.01)discard;}else if(al<dith)discard;
#endif
 }
#endif
#if defined(K_TREE)
 if(kind==17||kind==26){
  // Foliage, shaded as one soft volume per crown (normals lean out from the crown's centre,
  // ext.y bakes its occlusion, ext.x a hue seed per tree). Lobes (17) break into leaf clumps
  // from noise in three planar projections (1.6 m clumps, 0.4 m sprigs, leaf grain); leaf
  // cards (26) show a cluster from the sprite atlas, alpha-to-coverage on its edges.
  vec3 hueC=mix(vec3(1.),vec3(1.12,1.07,.76),fract(vExt.x*3.7)*.5);
  if(kind==26){
   vec2 lt=vExt.zw*vec2(textureSize(uLeaves,0));
   vec4 lf=texture(uLeaves,vExt.zw);
#ifdef CUTOUT
   // coverage kept up in the coarse mip levels, so far clusters do not thin out to nothing
   float lm=max(.5*log2(max(dot(dFdx(lt),dFdx(lt)),dot(dFdy(lt),dFdy(lt)))),0.),a=lf.a*(1.+lm*.32);
   if(uA2C>.5){a=clamp((a-.5)/max(fwidth(a),.02)+.5,0.,1.);if(a<.02)discard;alpha=a;}else if(a<.5)discard;
#endif
   base=vCol*(.3+.85*lf.r)*hueC;
   N=normalize(N+vec3(lf.g-.5,lf.g+lf.b-1.,lf.b-.5)*1.1);
   ao=mix(.1,1.,vExt.y*vExt.y);
  }else{
#ifdef LITE
   // lowest tier (far tree blobs, hedges): the vertex colour, the baked occlusion and the
   // world noise already fetched; no triplanar clumps, no bent normals
   base=vCol*(.78+.44*n1.r)*hueC;ao=vExt.y>0.?mix(.1,1.,vExt.y*vExt.y):1.;
#else
   vec3 an=abs(N);an/=an.x+an.y+an.z;vec3 P=vPos*.08;
   vec4 c1=texture(uNoise,P.zy)*an.x+texture(uNoise,P.xz)*an.y+texture(uNoise,P.xy)*an.z;
   float clump=smoothstep(.32,.68,c1.b*.7+c1.g*.3);
   N=normalize(N+(c1.rgb-.5)*vec3(1.3,1.,1.3));
   base=vCol*mix(.6,1.08,clump)*(.82+.36*c1.r)*hueC;
   ao=(vExt.y>0.?mix(.1,1.,vExt.y*vExt.y):1.)*mix(.5,1.,clump);
#endif
  }
  rough=.82;
 }
#endif
#if defined(K_CUTOUT)
 if(kind==27){
  // Forest edge (circuit.js forest()): an impostor of the treeline painted by trees.js
  // forestAtlas(). ext = [u, v, row, direction of increasing u along cross(up, normal)]. Layer
  // 2 x row: albedo (sqrt-encoded) and coverage, cut out like the leaf cards; the next layer:
  // the normal along / up and the sun that reaches the texel (the leaves in front shade those
  // behind and below). Only the cutout program draws it.
#ifdef CUTOUT
#ifndef INST
  vec2 uv=vExt.xy,ts=uv*vec2(textureSize(uForest,0).xy);float lay=vExt.z*2.;
  vec4 al=texture(uForest,vec3(uv,lay));
  // coverage kept up in the coarse mip levels, so a far canopy does not thin out to nothing
  float lm=max(.5*log2(max(dot(dFdx(ts),dFdx(ts)),dot(dFdy(ts),dFdy(ts)))),0.),a=al.a*(1.+lm*.3);
  if(uA2C>.5){a=clamp((a-.5)/max(fwidth(a),.02)+.5,0.,1.);if(a<.02)discard;alpha=a;}else if(a<.5)discard;
  base=al.rgb*al.rgb*.25*vCol;
  // the strip faces the viewer (from across the infield too); u runs along T
  vec3 O=normalize(vec3(vNrm.x,0.,vNrm.z));if(dot(O,V)<0.)O=-O;
#ifdef LITE
  N=normalize(O+vec3(0.,.45,0.));sh*=.75;
#else
  vec4 nm=texture(uForest,vec3(uv,lay+1.));vec2 t=nm.xy*2.-1.;
  vec3 T=normalize(vec3(vNrm.z,0.,-vNrm.x))*vExt.w;
  N=normalize(O*sqrt(max(1.-dot(t,t),.04))+T*t.x+vec3(0.,t.y,0.));sh*=nm.b;
#endif
#endif
#endif
  // (a dark canopy is swamped by the bright airlight long before it is really far: a treeline
  // keeps more of its green, as it does on camera)
  rough=.9;haze=.6;
 }
#endif
#if defined(K_STAND)
 if(kind==18){
  // Spectators, one per seat (ext.x along the stand, ext.z up the strip, ext.w row + 100 x
  // palette): shirt, head, the odd empty seat and flag, an aisle of stairs every 16 seats.
  // Prefiltered by the pixel footprint: edges soften with it, and from about four pixels per
  // seat the pattern blends into the crowd's average colour, so far stands never shimmer.
  float row=mod(vExt.w,100.),pal=floor(vExt.w/100.+.01),u=vExt.x/.56,v=vExt.z;
  vec2 fw=max(vec2(fwidth(u),fwidth(v)),vec2(1e-3));float fp=max(fw.x,fw.y*1.4);
  vec2 cell=vec2(floor(u),row);float h=hash2(cell),h2=hash2(cell+17.3),fu=fract(u)-.5;
  vec3 shirt=crowd(pal,h),seat=vCol;
  float body=smoothstep(fw.x,-fw.x,abs(fu+(h2-.5)*.08)-(.37-.08*v))*smoothstep(fw.y,-fw.y,v-.64);
  float head=smoothstep(fw.x*1.3,-fw.x*1.3,length(vec2(fu*1.3+(h-.5)*.1,(v-.79)*1.9))-.27);
  vec3 c=mix(seat*.45,shirt,body);
  c=mix(c,mix(vec3(.5,.33,.23),vec3(.2,.12,.08),h2*h2),head);
  if(h2<.06)c=seat*(.8+.2*v);
  float fh=hash2(vec2(floor(u/5.),row+.5));
  if(fh<.035&&v>.25){float fx=fract(u/5.);c=flag(pal,fx,v,fh);}
  float aisle=1.-pulse(u/16.+.03,.875,fw.x/16.);
  vec3 stair=vec3(.36,.36,.35)*(.75+.25*pulse(v*2.,.5,fw.y*2.));
  vec3 mean=crowdMean(pal)*.45+vec3(.032,.02,.014)+seat*.2;
  c=mix(mix(c,mean,smoothstep(.12,.45,fp)),stair,aisle);
  base=c;rough=.8;
 }
#endif
#if defined(K_STAND)
 if(kind==19){
  // start lights: red LED lenses. Emission is almost pure red, as the per-channel tone curve
  // lifts weak green and blue towards peach; a lit lens outshines the sky it reflects and, like
  // the glare round it on camera, the haze in front of it.
  float on=step(vExt.w+.5,uStart);emis=vec3(7.,.018,.006)*on;base=mix(vec3(.05,.006,.005),vec3(.1,.004,.003),on);
  rough=mix(rough,1.,on);ao=1.-.9*on;haze=1.-.75*on;}
#endif
#if defined(K_STAND)
 if(kind==20){
  // glazing: mullions every 2.4 m, spandrels every 1.85 m, box-filtered so far facades blend
  float fx=fwidth(vExt.x/2.4),fz=fwidth(vExt.z/1.85),fr=max(pulse(vExt.x/2.4,.05,fx),pulse(vExt.z/1.85,.06,fz));
  fr=vExt.x==0.&&vExt.z==0.?1.:mix(fr,.08,smoothstep(.4,1.,max(fx,fz)));
  base=mix(vCol,vec3(.06),fr);rough=mix(.05,.5,fr);}
#endif
#if defined(K_ROAD)
 if(kind==21){float id=floor(vExt.x/1.3)+floor(vExt.z/.52)*3.;base=mod(id,2.)<1.?vCol:vec3(.72,.74,.78);
  float seam=step(fract(vExt.x/1.3),.03)+step(fract(vExt.z/.52),.05);base*=1.-.5*min(seam,1.);}
#endif
#if defined(K_STAND)
 if(kind==24){
  // Printed and LED sponsor boards from the sign atlas (ext.xy = atlas uv, ext.z = LED glow).
  // Past the mip level where a cell's gutter would bleed, the board fades to its mean colour.
  vec2 uv=vExt.xy,sz=vec2(textureSize(uSigns,0)),dx=dFdx(uv)*sz,dy=dFdy(uv)*sz;
  float a2=dot(dx,dx),b2=dot(dy,dy),lod=max(.5*log2(max(min(a2,b2),1e-10)),.5*log2(max(max(a2,b2),1e-10))-3.);
  float safe=log2(sz.x*6./2048.)-.4;
  base=mix(texture(uSigns,uv).rgb,vCol,smoothstep(safe,safe+1.5,lod));
  if(vExt.z>0.){emis=base*vExt.z*1.5;base*=.2;}
 }
#endif
#if defined(K_ROAD)
 if(kind==25){base=vCol*(.86+.2*n1.r);rough=.3+.25*n2.g;metal=.9;}
#endif
#if defined(K_ROAD)||defined(K_TREE)
 if(kind==23){base*=.94+.12*n1.r;}
#endif
#if !defined(LITE)&&defined(K_ROAD)
 if(kind>=10&&kind<=14||kind==22){
  for(int i=0;i<8;i++){
   vec4 c=uCars[i];if(c.x>1e5)break;vec2 dd=wp-c.xy;
   float f=dot(dd,c.zw),l=dot(dd,vec2(-c.w,c.z));
   float e=length(vec2(l/1.08,f/2.75));
   ao*=mix(.3,1.,smoothstep(.5,1.18,e));
  }
 }
#endif
 vec3 col=shade(base,rough,metal,cc,N,V,sh,ao)+emis;
 if(uStudio>.5){
  // Studio floor: a pool of light under the wide softbox, contact shadows beneath the car, and a faint
  // reflection of the mirrored car.
  vec2 xy=wp-uCars[0].xy;
  vec2 car=abs(vec2(dot(xy,vec2(-uCars[0].w,uCars[0].z)),dot(xy,uCars[0].zw)));
  // (uStudio 3: a Formula car, narrow between four wheels that stand further apart)
  bool open=uStudio>2.5;
  vec2 under=max(car-(open?vec2(.42,2.15):vec2(.67,1.73)),vec2(0.));
  vec2 tyre=(car-(open?vec2(.78,1.7):vec2(.79,1.29)))*vec2(5.8,4.)*(open?.8:1.);
  float aoFloor=.065+.935*smoothstep(.06,.98,length(under));
  aoFloor*=1.-.91*exp(-dot(tyre,tyre));
  float pool=.019+.095*exp(-dot(xy,xy)*.064)+.042*exp(-.64*(car.x-2.32)*(car.x-2.32)-.08*car.y*car.y);
  col=vec3(.84,.91,1.)*pool*aoFloor;
  alpha=1.-.15*smoothstep(.14,1.13,length(under));
 }
 // foliage: light scattered through the leaves (toward the sun) and wrapped round the crown
#if !defined(LITE)&&(defined(K_TREE)||defined(K_CUTOUT))
 if(kind==17||kind==26||kind==27){float bs=pow(max(dot(-V,uSun),0.),4.);col+=base*uSunCol*(bs*.35+(.5+.5*dot(N,uSun))*.1)*sh;}
#endif
#endif
 // The studio reflection (the car mirrored below the floor) fades with depth, like a satin floor.
#ifdef CAR
 if(uStudio>.5&&vPos.y<-.002)col*=exp(vPos.y*3.2);
#endif
 vec3 dv=vPos-uCam;float dist=length(dv);
 float f=(1.-exp(-pow(dist*uFogDen,1.35)))*haze;
 // aerial perspective: distance haze, brighter toward the sun (more so in hazy air)
 vec3 fc=uFogCol+uSunCol*pow(max(dot(dv/dist,uSun),0.),6.)*(.05+.1*uHaze);
 col=mix(col,fc,clamp(f,0.,1.));
 vec3 rgb=finish(col,gl_FragCoord.xy);
#ifndef CAR
 if(uStudio>.5)rgb=mix(rgb,bayWall((vPos.y-uCam.y)/dist),smoothstep(2.6,9.,length(wp-uCars[0].xy)));
#endif
#ifdef CAR
 // Time-trial ghost, or a car just put back on the track (uGhost 0 for every other car): 4x4 ordered dither.
 if(uGhost>0.){ivec2 q=ivec2(gl_FragCoord.xy);int b=q.x^q.y;if(float(((b&1)<<3)|((q.y&1)<<2)|(b&2)|((q.y>>1)&1))+.5<uGhost*16.)discard;}
#endif
 outColor=vec4(rgb,alpha);
}`;
export const bayFS=`#version 300 es
precision highp float;
in vec2 vNdc;uniform mat4 uInvVP;uniform vec3 uCam;out vec4 outColor;
${bayWall}
void main(){vec4 w=uInvVP*vec4(vNdc,1.,1.);vec3 c=bayWall(normalize(w.xyz/w.w-uCam).y);
 outColor=vec4(c+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.,1.);}`;
export const skyVS=`#version 300 es
const vec2 P[3]=vec2[3](vec2(-1.,-1.),vec2(3.,-1.),vec2(-1.,3.));
out vec2 vNdc;void main(){vNdc=P[gl_VertexID];gl_Position=vec4(vNdc,1.,1.);}`;
export const skyFS=`#version 300 es
precision highp float;
in vec2 vNdc;uniform mat4 uInvVP;uniform sampler2D uNoise;uniform float uTime;
// uSkyA: distant hills, forest edge, city skyline, cloud cover. uSkyB: haze, cloud darkness.
uniform vec4 uSkyA,uSkyB;out vec4 outColor;
${common}
float h1(float n){return fract(sin(n*91.345)*43758.5453);}
void main(){
 vec4 w=uInvVP*vec4(vNdc,1.,1.);vec3 d=normalize(w.xyz/w.w-uCam);
 vec3 c=skyCol(d);
 float az=atan(d.x,d.z)/6.2831853+.5,s=max(dot(d,uSun),0.);
 // a whiter band of haze along the horizon
 c=mix(c,uFogCol*1.04,exp(-max(d.y,0.)*(22.-10.*uSkyB.x))*(.35+.4*uSkyB.x));
 c+=uSunCol*smoothstep(.99955,.9998,s)*(5.-3.*uSkyB.x);
 if(d.y>0.){
  // Clouds on a plane above: two warped noise octaves; cover sets the threshold, darkness the
  // grey of thick bases; the side toward the sun is lit, edges catch a silver lining.
  vec2 uv=d.xz/(d.y+.06)*.055+vec2(uTime*.0008,uTime*.0002);
  vec4 A=texture(uNoise,uv),B=texture(uNoise,uv*2.9+A.gb*.11);
  float nn=A.b*.58+B.g*.3+texture(uNoise,uv*8.1+B.rg*.05).r*.12;
  float cv=uSkyA.w,lo=.8-cv*.5;
  float cl=smoothstep(lo,lo+.16,nn)*smoothstep(0.,.12,d.y),thick=smoothstep(lo+.05,lo+.34,nn);
  vec3 lit=mix(vec3(1.02),uSunCol*.34,.3)*(.9+.35*pow(s,6.));
  vec3 grey=mix(uSkyHor*.86,vec3(.46,.49,.54),.55);
  vec3 cc=mix(lit,grey,thick*(.25+.75*uSkyB.y))+uSunCol*pow(s,10.)*(1.-thick)*.25;
  c=mix(c,cc*mix(uSkyHor,vec3(1.),.7),cl*.92);
 }
 // Horizon: rolling hills, then a forest edge of round crowns and a hazy city skyline, each
 // fading into the haze; nearer layers are darker.
 float n1=texture(uNoise,vec2(az*2.,.31)).g,n2=texture(uNoise,vec2(az*5.,.62)).b,n0=texture(uNoise,vec2(az*.7,.11)).b;
 // long rolling ridges: low-frequency noise, the finer octave only nudging the outline
 float hills=.003+uSkyA.x*(.016*n0*n0+.008*n1+.003*n2);
 vec3 far=mix(uGround,uFogCol,.84),mid=mix(uGround*.85,uFogCol,.62),near=mix(uGround*.7,uFogCol,.45);
 c=mix(c,far,smoothstep(hills+.0015,hills-.0015,d.y));
 if(uSkyA.z>0.){
  float col=floor(az*720.),hb=h1(col),sector=smoothstep(.12,.0,abs(fract(az-.62+.5)-.5)-.1);
  float bh=(.003+.016*hb*hb*hb+(hb>.93?.012:0.))*sector*uSkyA.z;
  c=mix(c,mix(vec3(.32,.35,.4),uFogCol,.72),step(d.y,bh)*step(.15,fract(az*720.))*step(.0,d.y)*sector);
 }
 if(uSkyA.y>0.){
  float x=az*560.,k=floor(x),f=fract(x)-.5,hk=h1(k+7.),r=.45;
  float tree=.0035+.0045*n1+.002*hk+sqrt(max(r*r-f*f,0.))*.006;
  float x2=az*900.,f2=fract(x2)-.5,t2=.002+.0025*n2+sqrt(max(.2-f2*f2,0.))*.004;
  c=mix(c,mid,smoothstep(tree*uSkyA.y+.0008,tree*uSkyA.y-.0008,d.y)*step(.01,uSkyA.y));
  c=mix(c,near,smoothstep(t2*uSkyA.y+.0006,t2*uSkyA.y-.0006,d.y)*step(.5,uSkyA.y));
 }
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
