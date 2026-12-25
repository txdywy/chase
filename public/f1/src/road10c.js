// A little gold panel wagon of the 2010 Red Line Club cars, in the form of road12o.js: blind flanks with a raised field on them,
// eight trumpets standing through a short bonnet, a wedge of a cabin. From photographs of the casting; no scans, third-party
// meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {tower10} from './road10b.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const L0=4.200,HOLE=[.520,1.140],HALF=.360,BELT=1.040,GATE=[.600,.700,1.375];
const SEAM=[[1.480,1.060],[1.455,.960],[1.445,.470],[1.470,.440],[2.420,.440],[2.455,.470],[2.465,.700],[2.455,1.130]];

export const SHAPES10C={
 pinto:{
  thin:true,front:.745,length:L0,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.100,.075],sill:.360,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.26),b=1-smooth((L0-d)/.24);return [.100-.050*e-.045*b,.075-.035*e-.030*b];},
  arches:[[.334,.012,0,1],[.392,.012,0,1]],
  body:[[0,.740,.790,.838],[.05,.766,.816,.866],[.20,.800,.852,.908],[.50,.832,.888,.946],[.90,.846,.920,.984],[1.27,.850,.950,1.010],[1.70,.850,.990,1.026],[2.40,.852,1.034,1.050],[3.30,.858,1.052,1.056],[3.80,.850,1.050,1.050],[4.05,.828,1.036,1.030],[L0,.800,1.010,.996]],
  nose:[[.340,.080],[.440,.036],[.560,.008],[.660,0],[.740,.006],[.800,.022],[.850,.050]],
  tail:[[.430,.130],[.520,.060],[.620,.010],[.700,0],[.820,.010],[.940,.034],[1.010,.056]],
  sweep:[.120,.050],
  roof:[[1.240,1.036],[1.400,1.156],[1.580,1.282],[1.740,1.376],[1.880,1.422],[2.080,1.442],[2.500,1.452],[3.100,1.454],[3.500,1.450],[3.680,1.440],[3.790,1.408],[3.880,1.310],[3.980,1.180],[4.060,1.080],[4.100,1.046]],pull:.050,
  cabin:{a:1.200,b:1.830,c:3.700,d:4.110,base:.745,roof:.560,door:2.440,quarter:2.480,drop:.050,closed:true,flat:true,low:.30,crown:.034,round:.100,blend:.20,margin:[.930,.900],trim:.012,header:.080,frit:.780,pillarless:true,pull:[.080,.050,-.006,-.010]},
  seat:2.24,trimming:['#5a1210','#430d0c'],cuts:FINE,
  lid:{start:HOLE[0],end:HOLE[1],half:()=>HALF,open:.42},
  bonnet:(d,x,{yc,yh,t,f})=>yc+(yh-yc)*f*f,
  sideWidth(d,y,{w,t,top,axles}){
   // a brow over each wheel, a slim shelf low on the door between them
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.030*smooth((.190-q)/.130)*smooth((top-.010-y)/.08));});
   const k=smooth((d-1.180)/.080)*(1-smooth((d-2.760)/.100));
   return w-.014-.018*unit((y-.80)/.20)**2-.030*smooth((.58-y)/.20)+k*.016*(1-smooth((y-.690)/.030))+o;
  },
  hem:(d,open)=>Math.max(open,d<.40?mix(.350,.390,smooth(d/.40)):d>3.75?mix(.390,.470,smooth((d-3.75)/.40)):.385),floor:d=>d<.4?.340:d>3.8?.450:.360,
 },
};
export const WHEELS10C={
 // five bright wedges, broad at the lip, over a dark well
 pinto:{count:5,width:.0400,lip:.028,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
};

export function features10c(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit),tower=tower10(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 pinto(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,rear,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // Points of the tail over the crease of the body: (across, height).
  const back=(x,y,l=0)=>{if(y<=BELT-.070)return rear(x,y,l);let lo=0,hi=1;for(let k=0;k<16;k++){const m=(lo+hi)/2;if(screen(2,m,0)[1]>y)lo=m;else hi=m;}const w=screen(2,lo,1)[0],p=screen(2,lo,Math.min(1,Math.abs(x)/w));return [x,p[1],p[2]+l];};
  tower(ctx,{hole:HOLE,half:HALF,K:1.22,up:.900,mid:.850,foot:.60,horns:true});
  twin(()=>{
   // ---- nose: a mouth between two round lamps, a bright blade under it, a chin with a slot ----
   blob(prow,[[-.02,.660,.790],[.400,.660,.790],[.436,.676,.776]],deep,satin,.006,{n,across:4,r0:0,r1:.018,rim:!hi?null:[.012,...chrome,.018]});
   if(hi)for(let j=0;j<(close?5:3);j++){const y=mix(.678,.772,j/(close?4:2));line(prow,range(close?9:5,t=>[t*.418,y]),close?.0040:.006,[.42,.43,.45],METAL,.012);}
   if(hi)for(let j=0;j<(close?9:4);j++){const x=.024+j*(close?.048:.105);line(prow,[[x,.666],[x,.784]],close?.0036:.006,[.42,.43,.45],METAL,.010);}
   disc(prow,.582,.722,.008,!hi?[[.086,.0005,.012,clear,LENS]]:close?[[.098,.090,.004,ink,satin],[.090,.078,.020,...chrome],[.078,.044,.012,clear,LENS],[.044,.0005,.024,clear,LENS]]:[[.094,.078,.014,...chrome],[.078,.0005,.014,clear,LENS]]);
   blob(prow,[[-.02,.560,.618],[.640,.560,.618],[.790,.572,.612]],...chrome,.022,{n,across:hi?5:3,r0:0,r1:.020});
   if(hi)blob(prow,[[.500,.480,.520],[.512,.474,.526],[.650,.474,.526],[.664,.482,.518]],[.98,.36,.02],LENS,.010,{n:6,across:2,r0:.008,r1:.008,rim:[.005,...chrome,.012]});
   if(hi)blob(prow,[[-.02,.420,.500],[.360,.420,.500],[.390,.432,.488]],deep,grille,.004,{n:close?10:5,across:3,r0:0,r1:.010});
   // ---- tail: a wide lamp each side, a bright blade below, a dark window in the gate ----
   blob(stern,[[.440,.760,.880],[.456,.748,.892],[.690,.748,.892],[.710,.764,.876]],ruby,LIGHT,.014,{n:close?12:6,across:close?4:2,r0:.012,r1:.014,rim:far?null:[.009,...chrome,.018]});
   if(hi)blob(stern,[[.448,.800,.836],[.530,.800,.836]],clear,LENS,.019,{n:6,across:2,r0:.004,r1:.004});
   blob(stern,[[-.02,.580,.660],[.700,.580,.660],[.810,.594,.650]],...chrome,.022,{n,across:hi?5:3,r0:0,r1:.026});
   blob(back,[[-.02,1.130,1.330],[.440,1.130,1.330],[.486,1.150,1.310]],[.018,.022,.028],gloss,.004,{n:hero?16:close?10:5,across:close?5:3,r0:0,r1:.030,rim:far?null:[.012,ink,satin,.012]});
   // ---- the raised field on the quarter: a rolled bead right round it ----
   {const F=(d,y,l=.004)=>{const p=pane(d,Math.min(y,rail(d)[1]-.012));return [p[0]+l,p[1],p[2]-dz(0)];},R=[[2.560,1.120],[2.560,1.340],[2.600,1.374],[3.560,1.374],[3.640,1.350],[3.760,1.180],[3.755,1.135],[3.700,1.115],[2.590,1.092]];
    if(hi)rod(dense([...R,R[0],R[1]],close?.10:.3).map(([d,y])=>F(d,y)),.0110,paint,PAINT,close?6:4);}
   if(far)return;
   // ---- bright line round the side window ----
   {const F=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.030,B=1.074;
    line(F,[[1.500,B-.020],[1.620,1.190],[1.740,1.290],[1.840,T(1.84)-.010],...range(close?6:3,t=>{const d=mix(1.92,2.380,t);return [d,T(d)];}),[2.420,T(2.4)-.030],[2.424,B+.02],[2.400,B],[1.9,B-.006],[1.500,B-.020]],!hi?.012:.0075,...chrome,.006);}
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.955);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.94,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: its shut line, pins, wipers; the gate ----
   line(bonnet,[[.110,0],[.110,.520],...range(6,t=>[mix(.130,1.120,t),mix(.560,.660,t)]),[1.150,.600],[1.165,0]],.0060,deep,seal,.004);
   drum([.440,bonnet(.240,.44)[1]+.004,.240],'y',[[.018,-.004],[.018,.004],[.008,.008],[.0005,.009]],...chrome,close?14:7);
   if(close)rod([[.20,1.030,1.210],[.28,1.056,1.260],[.06,1.090,1.310]],.0050,ink,satin,5);
   {const [w,y0,y1]=GATE;line(back,dense([[0,y0],[w-.03,y0],[w,y0+.03],[w-.030,1.000],[w-.050,1.240],[w-.090,y1-.030],[w-.13,y1],[0,y1]],.08),.0055,shut,seal,.005);}
   // ---- flank: door, handle, sill, mirror ----
   line(side,dense(SEAM.map(([d,y])=>[d,Math.min(y,d<2?.975:1.040)]),close?.10:.18),.0055,shut,seal,.004);
   blob(side,[[2.250,.920,.948],[2.264,.915,.953],[2.360,.918,.956],[2.374,.923,.952]],...chrome,.008,{n:8,across:3,r0:.010,r1:.010});
   rod([[.740,.380,1.120],[.770,.380,1.900],[.740,.380,2.840]],.024,...chrome,close?9:6);
   rod([[.735,1.040,1.560],[.830,1.054,1.550],[.870,1.076,1.540]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.525+v),x:.880,w:.086*k,top:1.092+.042*k,bot:1.092-.042*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});
   drum([.420,.420,3.960],'z',[[.0005,-.40],[.034,-.40],[.034,.16],[.029,.164],[.026,.12],[.0005,.11]],...chrome,close?16:8);
  });
  if(!far){
   if(hi)drum([.0,1.066,back(0,1.06,.004)[2]-dz(0)],'z',[[.024,-.01],[.024,.010],[.016,.018],[.0005,.018]],...chrome,close?16:8);
   box(0,.350,2.000,1.20,.040,1.80,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.62,r,d],[.62,r,d]],.032,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.14],[.090,-.11],[.120,-.02],[.100,.06],[.0005,.11]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.012,.0010],[R-.014,.0060],[R-.032,.0060],[R-.034,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.500,stern(0,.500,.016)[2],1,'VENOM 10',[.012,.012,.013],[.86,.86,.84],.230,.066);
 },
 };
}

export function openers10c(kit,{doors}){
 return {
 // Two doors (the casting's are fixed).
 pinto(ctx,parts){doors(ctx,parts,{seam:SEAM,post:1.680,hinge:[8,.960,.62,1.485],wide:[.500,.940],shelf:.20,top:8.9,tub:{w:.68,y0:.400,d0:1.320,d1:2.620,cushion:.18,ty:.08,rug:[.060,.014,.012]}});},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES10C,wheels:WHEELS10C,features:features10c,openers:openers10c};
