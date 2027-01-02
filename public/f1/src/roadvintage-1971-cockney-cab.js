// Original 1971 Hong Kong 6466 Cockney Cab, built from its die-cast silhouette,
// including the fixed missing left front door, tinted roof glass, exposed
// zinc blower and original British flag rear decal. Not a modern London Cab.
import {tailor,shell} from './road100-tailor.js?v=2';
import {five,mix,unit,smooth} from './road100-trim.js?v=1';
import {parts26} from './road26f.js?v=4';
import {clubTools} from './roadclub.js?v=5';
import {lin,STRIDE} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {facing,undress} from './road21forms.js?v=1';
const key='vintage-6466-hk-red',L=4.11,A=.83,WB=2.48,Z=A+WB;
const shape={...shell,eliteCompactLOD:true,length:L,front:A,sill:.255,ownDoors:true,eye:.51,rhd:true,shoulder:[.035,.035],sidewall:[.002,.002],columns:3,fan:6,arches:[[.05,.2,0,1],[.05,.2,0,1]],body:[[0,.86,.83,.71],[1.40,1.04,1.02,.75],[2.5,1.12,1.10,.77],[L,.85,.83,.72]],nose:[[.3,.01],[.6,0],[.8,.004]],tail:[[.3,.01],[.6,0],[.8,.004]],sweep:[.01,.01],cabin:{a:1.41,b:1.82,c:3.42,d:3.78,base:.68,roof:.61,door:2.42,quarter:3.20,open:{opaqueCowl:true},solo:true},seat:2.25,trimming:['#34372c','#22251d',true],floor:()=>.255,hem:(d,o)=>Math.max(.255,o)};
const wheel={...five,count:5,width:.039,lip:.026,dish:.028,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d7d9d0',tone:'#c6c8bf',caliper:'#31332d'};
const dark=lin('#34372c'),shade=lin('#22251d'),cast=lin('#bbc1bc'),light=lin('#cfdbdc'),blue=lin('#338eaf'),cream=lin('#eee8cf'),red=lin('#d9382c'),navy=lin('#194fa3');
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hero,hi,close,pick,grid,range,rod,box,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.56,.03,.25),glz=[K.GLASS,.10,.95,.82],face=facing(g,grid),{letters}=clubTools(t.kit);
 const P=(x,y,d)=>[x,y,dz(d)],Kp=(n,a,b)=>range(n,q=>mix(a,b,q)),floor=.29,bodyW=.765;
 const capY=d=>2.025+.075*Math.sin(Math.PI*unit((d-1.76)/1.80))-.065,capW=d=>bodyW-.05*smooth((d-3.52)/.43)-.067*smooth((capY(d)-1.89)/.17);
 undress(g);
 // Original zinc casting floor and running gear, not a modern flat black bumper.
 box(0,.26,2.08,1.39,.06,3.86,cast,M);
 for(const [d,r]of[[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.031,cast,M,pick(12,8,6,4));
 // Independently formed rounded fenders arch over both cap wheels.
 for(const s of[-1,1]){
  for(const [d,r,half,inX,crest]of[[A,G.rF,.91,.42,.13],[Z,G.rR,.925,.66,.12]]){
   const R=r+.055,as=Kp(pick(34,22,12,7),-1.45,1.52),xs=[0,.09,.25,.45,.64,.83,.95,1].filter((_,i)=>hi||i%2===0||i===7);
   const at=(a,u,l=0)=>{const q=Math.sin(Math.PI*u),x=mix(inX,half,u),rr=R+crest*q**.8+.016*(1-u);return P(s*(x+l),r+rr*Math.cos(a)-.017*u*u,d+rr*Math.sin(a));};
   face(as.map(a=>xs.map(u=>at(a,u))),paint,PAINT,[s*.4,1,0]);
   face(as.map(a=>[at(a,1),at(a,1,-.022)]),paint,PAINT,[s,0,0]);
   if(hi)face(as.map(a=>[at(a,1,-.024),P(s*(half-.035),r+(R-.006)*Math.cos(a),d+(R-.006)*Math.sin(a))]),shade,mat,[0,-1,0]);
   const a0=-1.45,a1=1.52;for(const a of[a0,a1])face(xs.map(u=>[at(a,u),P(s*mix(inX,half,u),floor,d+R*Math.sin(a))]),paint,PAINT,[0,0,a<0?-1:1]);
  }
  // Rocker sill, exposed open doorway on the left but a complete fixed right door.
  face(Kp(pick(14,10,6,3),1.30,3.14).map(d=>[P(s*.75,.315,d),P(s*.775,.56,d)]),paint,PAINT,[s,0,0]);
  const sideAt=(d,y,l=0)=>{const x=bodyW-.05*smooth((d-3.52)/.43)-.067*smooth((y-1.89)/.17)-.027*smooth((.65-y)/.30)+.014*Math.sin(Math.PI*unit((y-.56)/.84));return P(s*(x+l),y,d);};
  const sidePanel=(d0,d1,y0,y1,c=paint,m=PAINT,l=0)=>face(Kp(pick(20,12,7,4),d0,d1).map(d=>Kp(pick(8,5,3,2),typeof y0==='function'?y0(d):y0,typeof y1==='function'?y1(d):y1).map(y=>sideAt(d,y,l))),c,m,[s,0,0]);
  sidePanel(1.36,1.60,.55,1.12);
  if(s>0)sidePanel(1.60,2.29,.55,1.39); // original missing front passenger door is left only.
  sidePanel(2.29,3.16,d=>.56+.38*smooth((d-2.70)/.41),1.40);
  sidePanel(3.16,3.84,d=>.83+.12*smooth((d-3.36)/.35),1.39);
  // Thick upright cabin surround, front A-pillar slopes back from hood and rear rounded D pillar.
  const a=y=>mix(1.40,1.77,smooth((y-1.08)/.81)),b=y=>mix(1.61,1.90,smooth((y-1.08)/.81));
  face(Kp(pick(18,12,7,4),1.08,1.94).map(y=>[sideAt(a(y),y),sideAt(b(y),y)]),paint,PAINT,[s,0,0]);
  sidePanel(2.28,2.39,1.37,1.94);
  sidePanel(3.12,3.24,1.39,1.94);
  sidePanel(1.79,3.56,1.93,capY);
  // Rear quarter glass aperture has rounded corners and one continuous
  // die-cast outer panel instead of two crossing decorated pillars.
  const rEdge=y=>mix(3.87,3.56,smooth((y-1.39)/.655)),qWin=y=>Math.sqrt(Math.max(0,1-((y-1.67)/.23)**2)),wFront=y=>3.25+.15*(1-qWin(y)),wRear=y=>Math.max(wFront(y)+.015,Math.min(rEdge(y)-.065,3.43+.19*qWin(y)));
  const wy0=1.44,wy1=1.90,winYs=Kp(pick(20,14,8,5),wy0,wy1);
  const stripe=(y0,y1,F,B,c=paint,m=PAINT,l=0)=>face(Kp(pick(16,11,7,4),y0,y1).map(y=>Kp(pick(8,6,4,2),F(y),B(y)).map(d=>sideAt(d,y,l))),c,m,[s,0,0]);
  stripe(1.39,wy0,()=>3.22,rEdge);stripe(wy1,1.94,()=>3.22,rEdge);stripe(wy0,wy1,()=>3.22,wFront);stripe(wy0,wy1,wRear,rEdge);
  stripe(wy0,wy1,wFront,wRear,blue,glz,-.005);
  // Seam-free rounded corner blending side and rear panels. The lower
  // quarter extends only behind the rear tire, never across its arch.
  const rearP=(x,y,l=0)=>P(x,y-.065*smooth((y-1.90)/.145)*(Math.abs(x)/.72)**3,mix(4.00,3.64,smooth((y-1.39)/.655))+.012*(1-smooth((Math.abs(x)-.60)/.12))+l);
  const outer=y=>y<1.39?mix(3.78,3.87,smooth((y-.49)/.9)):rEdge(y);
  const seam=(y,u)=>{const d=outer(y),a=sideAt(d,Math.min(y,capY(d))),b=rearP(s*.72,y);return a.map((n,j)=>mix(n,b[j],u)+(j===0?s*.025*Math.sin(Math.PI*u):0));};
  face(Kp(pick(28,18,10,6),.51,2.045).map(y=>Kp(pick(12,8,5,3),0,1).map(u=>seam(y,u))),paint,PAINT,[s*.7,0,.7]);
  stripe(.50,1.39,()=>3.73,outer);

  // The two genuine rectangular side lights have rounded molded corners
  // and a narrow recess under the painted door frame.
  const window=(d0,d1,y0,y1)=>{const radius=.058,extent=y=>{const a=Math.min(y-y0,y1-y);return radius-Math.sqrt(Math.max(0,radius**2-(Math.max(0,radius-a))**2));},lo=y=>d0+extent(y),up=y=>d1-extent(y);
   stripe(y0,y1,()=>d0,lo);stripe(y0,y1,up,()=>d1);stripe(y0,y1,lo,up,blue,glz,-.010);
   if(hi){const ys=Kp(pick(20,14,8,5),y0,y1),p0=ys.map(y=>sideAt(lo(y),y,.001)),p1=ys.slice().reverse().map(y=>sideAt(up(y),y,.001));g.tube([...p0,...p1,p0[0]],.006,.006,{sides:hi?6:4,c:shade,m:mat});}
  };
  if(s>0)window(1.68,2.28,1.40,1.91);
  window(2.40,3.11,1.43,1.91);
  if(hi){const seam=(d,y)=>sideAt(d,y,.006);for(const [d0,d1]of[[2.40,3.10],...(s>0?[[1.66,2.27]]:[])]){
    g.tube([seam(d0,1.40),seam(d0,.61),seam(d1,.66),seam(d1,1.40)],.005,.005,{sides:5,c:shade,m:mat});
    rod([[s*.77,1.31,d0+.11],[s*.786,1.31,d0+.23]],.014,cast,M,7);
   }}
 }
 // Fixed original bonnet painted sides around the exposed motor.
 for(const s of[-1,1]){
  face(Kp(pick(20,12,7,4),.13,1.41).map(d=>{const w=mix(.25,.47,smooth(d/1.41)),y=mix(.94,1.10,d/1.41);return[P(s*.26,y,d),P(s*w,y-.018,d)];}),paint,PAINT,[0,1,0]);
  face(Kp(pick(10,7,4,3),.96,1.43).map(d=>[P(s*.47,.52,d),P(s*.485,1.076,d)]),paint,PAINT,[s,0,0]);
 }
 face(Kp(pick(12,8,5,3),-.29,.29).map(x=>[P(x,.94,.10),P(x,.96,.33)]),paint,PAINT,[0,1,0]);
 face(Kp(pick(12,8,5,3),-.43,.43).map(x=>[P(x,1.09,1.21),P(x,1.10,1.41)]),paint,PAINT,[0,1,0]);
 // Prominent cast zinc radiator, two protruding original round zinc headlamps.
 g.loft([[.10,.44,.43,.96],[.15,.53,.40,.98],[.21,.54,.41,.98],[.28,.46,.43,.94]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4.6})),{seg:pick(22,15,9,5),sub:1,c:cast,m:M});
 for(let j=0;j<(hi?9:5);j++){const x=mix(-.22,.22,j/((hi?9:5)-1));rod([[x,.46,.091],[x,.92,.103]],.009,light,M,pick(8,6,4,4));}
 for(const s of[-1,1]){
  rod([[s*.27,.64,.30],[s*.47,.74,.26]],.048,cast,M,pick(10,8,5,4));
  drum([s*.48,.78,.27],'z',[[.0005,-.115],[.095,-.113],[.112,-.084],[.116,-.026],[.098,.030],[.0005,.058]],cast,M,pick(24,16,10,6));
  if(hi)drum([s*.48,.78,.27],'z',[[.095,-.115],[.087,-.120],[.0005,-.128]],light,M,pick(22,14,8,5));
  // Original cast exhausts rise beside the narrow bonnet, then dip behind front fender.
  for(let j=0;j<4;j++){const d=.71+j*.105;rod([[s*.28,.66,d],[s*.39,.77,d],[s*.53,1.10,d+.06]],.043,cast,M,pick(12,8,6,4));}
 }
 // One prominent zinc V8 and large molded blower with shallow ribs.
 g.loft([[.42,.35,.54,.76],[.54,.53,.51,.86],[1.06,.53,.51,.87],[1.17,.39,.54,.75]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4.3})),{seg:pick(18,12,8,5),sub:1,c:cast,m:M});
 g.loft([[.49,.34,.85,1.13],[.57,.42,.88,1.29],[.97,.42,.88,1.29],[1.04,.34,.86,1.15]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4.2})),{seg:pick(18,12,8,5),sub:1,c:cast,m:M});
 for(let j=0;j<(hi?6:3);j++){const d=.58+j*(hi?.066:.155);g.loft([[d-.017,.410,.915,1.280],[d-.008,.447,.912,1.306],[d+.008,.447,.912,1.306],[d+.017,.410,.915,1.280]].map(([z,w,bot,top])=>({x:0,z:dz(z),w,bot,top,e:4.4})),{seg:pick(16,10,6,4),sub:1,c:cast,m:M});}
 // Complete front cowl and original single rectangular blue windshield.
 const front=(x,u,l=0)=>P(x,mix(1.10,1.975,u)-.025*(x/.76)**2,mix(1.39,1.77,u)-l);
 // The exposed engine stops at a solid painted firewall. The missing door
 // is a documented left passenger aperture, not an open right-side firewall.
 face(Kp(pick(16,10,6,3),.52,1.10).map(y=>Kp(pick(20,14,8,5),-.748,.748).map(x=>P(x,y,1.39-.035*(1-Math.abs(x)/.748)))),paint,PAINT,[0,0,-1]);
 face(Kp(pick(12,8,5,3),-.748,.748).map(x=>[P(x,1.102,1.39),front(x,0)]),paint,PAINT,[0,1,0]);
 for(const s of[-1,1])face(Kp(pick(12,8,5,3),0,1).map(u=>[front(s*.57,u),front(s*.75,u)]),paint,PAINT,[0,0,-1]);
 face(Kp(pick(12,8,5,3),-.57,.57).map(x=>[front(x,0),front(x,.20)]),paint,PAINT,[0,0,-1]);
 face(Kp(pick(12,8,5,3),-.57,.57).map(x=>[front(x,.86),front(x,1)]),paint,PAINT,[0,0,-1]);
 face(Kp(pick(18,12,7,4),.20,.86).map(u=>Kp(pick(18,12,7,4),-.57,.57).map(x=>front(x,u,.001))),blue,glz,[0,0,-1]);
 // Roof rounded shoulders around a real rectangular skylight opening.
 const RW=capW,roof=(x,d,l=0)=>P(x,2.025+.075*Math.sin(Math.PI*unit((d-1.76)/1.80))-.065*(Math.abs(x)/RW(d))**3+l,d);
 const u0=2.02,u1=3.39,half=.58;
 for(const s of[-1,1])face(Kp(pick(26,18,10,6),1.76,3.56).map(d=>Kp(pick(9,6,4,2),half,RW(d)).map(x=>roof(s*x,d))),paint,PAINT,[0,1,0]);
 for(const [a,b]of[[1.76,u0],[u1,3.56]])face(Kp(pick(8,6,4,2),a,b).map(d=>Kp(pick(18,12,7,4),-half,half).map(x=>roof(x,d))),paint,PAINT,[0,1,0]);
 face(Kp(pick(24,16,9,5),u0,u1).map(d=>Kp(pick(18,12,7,4),-half,half).map(x=>roof(x,d,-.008))),blue,glz,[0,1,0]);
 box(0,2.096,1.885,.32,.065,.17,paint,PAINT);if(hi)box(0,2.134,1.815,.25,.041,.019,cast,M);
 // Rounded original upper rear cabin and vertical trunk tail.
 const rear=(x,y,l=0)=>P(x,y-.065*smooth((y-1.90)/.145)*(Math.abs(x)/.72)**3,mix(4.00,3.64,smooth((y-1.39)/.655))+.012*(1-smooth((Math.abs(x)-.60)/.12))+l);
 face(Kp(pick(22,14,8,5),-.70,.70).map(x=>Kp(pick(7,5,3,2),0,1).map(u=>{const a=roof(x,3.56),b=rear(x,2.045);return a.map((n,j)=>mix(n,b[j],u)+(j===1?.016*Math.sin(Math.PI*u):0));})),paint,PAINT,[0,1,.4]);
 const slab=(a,b,y0,y1,c,m,l=0)=>face(Kp(pick(17,11,7,4),y0,y1).map(y=>Kp(pick(16,10,6,3),a,b).map(x=>rear(x,y,l))),c,m,[0,0,1]);
 slab(-.72,.72,.51,1.45,paint,PAINT);slab(-.72,.72,1.89,2.045,paint,PAINT);
 const wi=y=>.55-.045*Math.abs((y-1.67)/.22)**7;
 for(const s of[-1,1])face(Kp(pick(18,12,7,4),1.45,1.89).map(y=>Kp(pick(9,6,4,2),wi(y),.72).map(x=>rear(s*x,y))),paint,PAINT,[0,0,1]);
 face(Kp(pick(18,12,7,4),1.45,1.89).map(y=>Kp(pick(22,14,8,5),-wi(y),wi(y)).map(x=>rear(x,y,-.006))),blue,glz,[0,0,1]);
 // Original fixed rear flag sticker: opaque white ground, blue corners, red cross and diagonals.
 const f=(x,y,l)=>rear(x,y,.009+l),flagY=1.08,h=.25,w=.56;
 const poly=(points,c,l=.003)=>{const a=points.map(([x,y])=>g.add(f(x,y,l),[0,0,1],c,mat));for(let i=1;i<a.length-1;i++)g.tri(a[0],a[i],a[i+1]);};
 poly([[-w,flagY-h], [w,flagY-h],[w,flagY+h],[-w,flagY+h]],cream);
 poly([[-w+.015,flagY-h+.014],[w-.015,flagY-h+.014],[w-.015,flagY+h-.014],[-w+.015,flagY+h-.014]],navy,.007);
 for(const s of[-1,1])poly([[-w,flagY+s*h],[-w,flagY+s*(h-.075)],[w,flagY-s*h],[w,flagY-s*(h-.075)]],cream,.011);
 for(const s of[-1,1])poly([[-w,flagY+s*(h-.015)],[-w,flagY+s*(h-.038)],[w,flagY-s*(h-.015)],[w,flagY-s*(h-.038)]],red,.014);
 for(const [x0,x1,y0,y1]of[[-.12,.12,flagY-h,flagY+h],[-w,w,flagY-.085,flagY+.085]])poly([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],cream,.017);
 for(const [x0,x1,y0,y1]of[[-.083,.083,flagY-h,flagY+h],[-w,w,flagY-.052,flagY+.052]])poly([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],red,.020);
 poly([[-w,.68],[w,.68],[w,.83],[-w,.83]],cream,.009);letters(g,f,'COCKNEY CAB',0,.756,1.04,.12,navy,mat,{lift:.022,pen:.16});
 // Original plated bumpers and simple rear bumperettes, no modern road lights.
 for(const d of[.035,4.075]){rod([[-.79,.39,d+.04],[-.60,.39,d],[0,.39,d],[.60,.39,d],[.79,.39,d+.04]],.045,cast,M,pick(12,8,6,4));for(const x of[-.46,.46])rod([[x,.33,d],[x,.49,d]],.027,cast,M,pick(10,7,5,4));}
 // Visible original dark molded bench seats and right-hand steering wheel.
 box(0,.36,2.55,1.35,.06,1.93,dark,mat);
 for(const d of[2.12,3.18]){
  g.loft([[d-.28,1.08,.42,.60],[d-.22,1.14,.42,.67],[d+.17,1.14,.43,.68],[d+.24,1.0,.45,.64]].map(([z,w,bot,top])=>({z:dz(z),w,bot,top,e:4.4})),{seg:pick(20,13,8,5),sub:1,c:dark,m:mat});
  g.loft([[d+.13,1.03,.61,.96],[d+.20,1.12,.62,1.04],[d+.29,1.0,.62,1.01]].map(([z,w,bot,top])=>({z:dz(z),w,bot,top,e:4.4})),{seg:pick(18,12,8,5),sub:1,c:dark,m:mat});
  if(hi)for(let j=0;j<7;j++){const x=-.48+j*.16;rod([[x,.676,d-.16],[x,.68,d+.11],[x,.85,d+.20],[x,1.00,d+.23]],.009,shade,mat,pick(8,5,4,3));}
 }
 box(0,1.06,1.65,1.12,.13,.13,dark,mat);
 if(hi){let start=g.n;g.tube(range(pick(30,22,12,7),u=>P(.32+.14*Math.cos(u*2*Math.PI),1.11+.11*Math.sin(u*2*Math.PI),1.85-.055*Math.sin(u*2*Math.PI))),.012,.012,{sides:hi?6:4,c:shade,m:mat});for(let j=start;j<g.n;j++){const i=j*STRIDE;g.v[i+13]=.32;g.v[i+14]=1.11;g.v[i+15]=dz(1.85);g.v[i+16]=3;}}
 const{hoop}=parts26(t.kit);for(let k=0;k<2;k++){const r=k?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},k,hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}
}});
