// The wedge-nosed coupe of 1985, one of the 2012 Red Line Club releases, in the form of road12e.js: a low sloping nose with
// four square lamps, skirts all round, a great curved back window between broad pillars, five-pointed wheels. From photographs
// of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {coupeBay} from './road13.js?v=5';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.690,.720,unit(d/1.5)),LID=1.600,L0=4.860;
const SEAM=[[1.840,.860],[1.768,.800],[1.752,.300],[1.772,.262],[3.060,.262],[3.090,.290],[3.108,.600],[3.110,.900]];

export const SHAPES12J={
 irocz:square({
  thin:true,front:1.090,length:L0,fairing:.10,crisp:.010,clearance:.034,ownDoors:true,eye:.10,
  shoulder:[.090,.070],sill:.180,flare:[0,.5,.6],sidewall:[.018,.032],
  shoulderAt(d){const e=1-smooth(d/.40),b=1-smooth((L0-d)/.34);return [.090-.045*e-.050*b,.070-.036*e-.034*b];},
  arches:[[.376,.016,0,1],[.392,.016,0,1]],
  body:[[0,.640,.624,.800],[.05,.668,.650,.826],[.20,.704,.686,.858],[.50,.752,.734,.888],[.90,.806,.790,.908],[1.30,.854,.834,.914],[1.70,.892,.858,.912],[2.10,.900,.868,.908],[2.70,.910,.884,.908],[3.20,.926,.910,.914],[3.70,.940,.934,.916],[4.10,.946,.942,.910],[4.50,.944,.936,.890],[4.74,.936,.924,.866],[L0,.920,.906,.844]],
  nose:[[.200,.100],[.270,.040],[.360,.010],[.440,0],[.520,.010],[.600,.036],[.640,.050]],
  tail:[[.220,.120],[.300,.050],[.400,.010],[.480,0],[.600,.026],[.760,.040],[.880,.020],[.930,.010]],
  sweep:[.170,.080],
  roof:[[1.760,.950],[1.960,1.062],[2.160,1.158],[2.320,1.216],[2.480,1.248],[2.720,1.264],[3.000,1.256],[3.260,1.226],[3.540,1.172],[3.840,1.102],[4.120,1.030],[4.320,.976],[4.440,.944]],pull:.110,
  cabin:{a:1.690,b:2.440,c:3.300,d:4.480,base:.770,roof:.560,door:3.060,quarter:3.090,taper:.250,crown:.024,round:.100,blend:.24,margin:[.930,.900],trim:.010,header:.080,frit:.940},
  seat:2.60,trimming:['#1b1c1f','#2a2b30'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a flat dome down the lid between two long hollows; at the tail a low spoiler that stands up from edge to edge
   const on=smooth((d-.20)/.40)*(1-smooth((d-LID)/.10));
   return yc+(yh-yc)*f*f+on*(.016*(1-smooth((x-.330)/.110))-.006*bump(x-.500,.07))+.052*smooth((d-4.560)/.150);
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.010*smooth((.070-q)/.050)*smooth((top-.010-y)/.09));});
   // one crease at the waist, a flat side under it, a skirt that stands out along the foot
   const c=y-mix(.600,.690,unit((d-.4)/4));
   return w-.004-.040*unit(c/.20)**1.5-.030*unit(-c/.24)+.022*smooth((.330-y)/.024)*(1-smooth((.205-y)/.05)*.5)+o;
  },
  hem:(d,open)=>Math.max(open,d<.50?mix(.205,.185,smooth(d/.50)):d>4.30?mix(.185,.250,smooth((d-4.30)/.50)):.180),floor:d=>d<.50?.210:d>4.4?.260:.180,
 },{nose:[.716,.720,.870],tail:[.900,.900,.880],sweep:[.090,.055],edge:[.070,.050]}),
};
export const WHEELS12J={
 // five-pointed stars, broad at the hub, in a polished rim
 irocz:{count:5,width:.0340,lip:.020,twist:0,caliper:'#2a2c30',dish:.020,polished:true,taper:[1.25,1.12,.98,.84],cap:'#b9bcc0'},
};

export function features12j(kit,{sister=false}={}){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022],smoke=[.060,.004,.005];
 return {
 irocz(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?13:4,A=S.front,Z=A+G.WB;
  twin(()=>{
   // ---- nose: two square lamps a side set deep in dark bays, a slot between, a lower mouth with fog lamps ----
   blob(prow,[[.330,.492,.598],[.350,.486,.604],[.770,.486,.600],[.800,.494,.590]],ink,satin,.003,{n:close?12:6,across:4,r0:.010,r1:.016,rim:!hi?null:[.008,tint(paint,.6),PAINT,.008]});
   for(const [a,b] of [[.352,.548],[.566,.764]]){blob(prow,[[a,.500,.588],[a+.010,.494,.594],[b-.010,.494,.592],[b,.500,.586]],clear,LENS,.010,{n:close?8:4,across:close?4:2,r0:.010,r1:.010,rim:!hi?null:[.007,...chrome,.014]});
    if(hero)for(let j=1;j<7;j++)line(prow,[[mix(a,b,j/7),.500],[mix(a,b,j/7),.588]],.0016,[.55,.56,.58],METAL,.0125);}
   blob(prow,[[-.02,.500,.560],[.280,.500,.560],[.306,.508,.552]],deep,grille,.003,{n,across:3,r0:0,r1:.010});
   if(close)for(let j=1;j<4;j++){const y=.500+j*.015;line(prow,[[0,y],[.150,y],[.290,y]],.0026,coal,satin,.008);}
   if(hi)line(prow,[[0,.452],[.400,.452],[.800,.454],[.930,.456]],.0090,ink,satin,.006);
   blob(prow,[[-.02,.262,.392],[.420,.262,.392],[.450,.272,.382]],deep,grille,.003,{n,across:4,r0:0,r1:.014});
   if(close)for(let j=1;j<6;j++){const y=.262+j*.0217;line(prow,[[0,y],[.210,y],[.430,y]],.0030,coal,satin,.009);}
   if(hi)blob(prow,[[.500,.292,.376],[.512,.284,.384],[.690,.284,.384],[.704,.292,.376]],amber,LENS,.008,{n:close?8:4,across:3,r0:.010,r1:.010,rim:!hi?null:[.008,ink,satin,.012]});
   // ---- tail: broad lamps in a grid of dark bars on each side of the plate, a bumper line, twin pipes ----
   blob(stern,[[.215,.612,.768],[.232,.602,.776],[.760,.602,.776],[.786,.612,.766]],ruby,LIGHT,.006,{n:close?14:6,across:close?5:3,r0:.014,r1:.014,rim:!hi?null:[.010,ink,satin,.012]});
   if(hi){for(const y of [.642,.690,.736])line(stern,[[.225,y],[.500,y],[.778,y]],.0050,ink,satin,.012);for(let j=1;j<(close?6:5);j++){const x=mix(.220,.780,j/(close?6:5));line(stern,[[x,.610],[x,.768]],.0045,ink,satin,.012);}
    blob(stern,[[.216,.652,.726],[.230,.650,.728],[.300,.650,.728],[.312,.652,.726]],clear,LENS,.011,{n:4,across:3,r0:.004,r1:.004});}
   if(hi)blob(stern,[[-.02,.590,.780],[.170,.590,.780],[.192,.600,.770]],ink,satin,.003,{n:5,across:3,r0:0,r1:.012});
   if(hi)line(stern,[[0,.452],[.400,.452],[.830,.452]],.0090,ink,satin,.006);
   // the dark edge of the spoiler
   if(hi)line(bonnet,dense([[4.600,0],[4.596,.400],[4.580,.760]],.12),.0050,shut,seal,.004);
   if(hi)for(const x of [.560,.640])drum([x,.230,4.780],'z',[[.0005,-.20],[.026,-.20],[.026,.08],[.022,.084],[.018,.05],[.0005,.04]],...chrome,close?16:8);
   // ---- side glass: a black seal round the window, the door's mirror ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.022,B=.916;
    if(hi)line(P,!sister?[[1.960,B-.006],[2.070,.985],[2.210,1.072],[2.360,1.136],[2.500,1.170],[2.700,1.182],[2.960,1.182],[3.030,1.176],[3.052,1.150],[3.056,1.060],[3.058,B+.004],[2.600,B],[1.960,B-.006]]:[[1.960,B-.006],[2.080,.985],[2.260,T(2.260)-.012],[2.400,T(2.400)],...range(close?6:3,t=>{const d=mix(2.52,2.960,t);return [d,T(d)];}),[3.020,T(3.02)-.020],[3.045,1.080],[3.060,B+.004],[2.600,B],[1.960,B-.006]],!hi?.016:.0085,ink,satin,.006);
    if(sister){
     // the broad painted pillar behind it
     if(hi)grid(g,range(hi?6:3,t=>{const d=mix(3.076,3.290,t);return range(hi?5:3,u=>P(d,mix(.930,T(d)+.014,u),.004));}),paint,PAINT,true);
     // the back window reaches round behind it, dark, down to the wing
     if(!far)grid(g,range(close?10:4,t=>{const d=mix(3.350,4.200,t),a=.950,b=Math.max(a+.004,T(d)+.004);return range(close?5:2,u=>P(d,mix(a,b,u),.005));}),ink,gloss,true);
    }else{
     // the broad painted hoop behind it, upright in front, leaning back behind; past it the great back window comes round the corner in a point
     const m=close?7:hi?6:2,top=d=>rail(d)[1];
     grid(g,range(m+2,t=>{const d=mix(3.070,3.760,t);return range(m,u=>P(d,mix(.930,top(d)+.016,u),.005));}),paint,PAINT,true);
     const low=d=>d<3.640?mix(top(d)-.012,.985,unit((d-3.390)/.250)):mix(.985,.945,unit((d-3.640)/.62));
     grid(g,range(close?12:hi?8:5,t=>{const d=mix(3.390,4.250,t);return range(hi?4:2,u=>P(d,mix(Math.min(low(d),top(d)-.006),top(d)-.002,u),.010));}),ink,gloss,true);
     // the tail lamps come round the corner, ribbed like the tail
     blob(side,[[4.560,.640,.700],[4.590,.606,.752],[4.660,.602,.768],[4.800,.602,.776]],ruby,LIGHT,.006,{n:close?8:4,across:3,r0:.012,r1:.004,rim:!hi?null:[.010,ink,satin,.010]});
     if(hi)for(const y of [.642,.690,.736])line(side,[[4.585,y],[4.690,y],[4.800,y]],.0050,ink,satin,.011);
    }}
   if(far)return;
   // ---- bonnet: shut line, two sets of slots on the dome, wipers ----
   line(bonnet,[...(hi?[[.186,0],[.196,.400],[.216,.640]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.250,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.690],[LID+.004,0]],.0062,deep,seal,.004);
   if(hi)for(let j=0;j<(close?8:4);j++){const d=.760+j*(close?.042:.084);line(bonnet,[[d,.130],[d+.004,.320]],.0085,deep,satin,.003);}
   if(hi)line(bonnet,[[1.648,0],[1.650,.300],[1.664,.640]],.0140,deep,satin,.003);
   if(close)rod([[.26,.905,1.690],[.32,.935,1.790],[.06,.975,1.890]],.0050,ink,satin,5);
   // ---- flank: door, handle, side lamps, the step above the skirt ----
   if(hi)line(side,dense(SEAM,close?.10:.18),.0045,shut,seal,.004);
   if(hi)blob(side,[[2.860,.772,.812],[2.874,.766,.818],[3.020,.766,.818],[3.034,.772,.812]],ink,satin,.006,{n:8,across:3,r0:.008,r1:.008});if(close)blob(side,[[2.880,.792,.806],[3.010,.792,.806]],coal,gloss,.012,{n:5,across:2,r0:.004,r1:.004});
   for(const [a,b,c] of sister?[[.300,.440,amber],[4.560,4.700,ruby]]:[[.300,.440,amber]])if(hi)blob(side,[[a,.486,.526],[a+.010,.482,.530],[b-.010,.482,.530],[b,.486,.526]],c,LENS,.006,{n:6,across:2,r0:.004,r1:.004,rim:hi?[.0045,ink,satin,.008]:null});
   if(hi)line(side,dense([[1.500,.332],[2.400,.332],[3.270,.332]],.2),.0040,shut,seal,.004);
   if(hi){rod([[.790,.900,2.030],[.900,.920,2.010]],.016,paint,PAINT);g.loft([[-.070,.40],[-.050,.82],[.020,1],[.038,.96]].map(([v,k])=>({z:dz(1.990+v),x:.930,w:.150*k,top:.962+.042*k,bot:.962-.044*k,e:2.6})),{seg:close?16:8,sub:close?2:1,c:paint,m:PAINT});}
  });
  if(!far){
   box(0,.170,2.420,1.24,.030,1.75,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.66,r,d],[.66,r,d]],.032,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.14],[.095,-.11],[.125,-.02],[.105,.06],[.0005,.11]],steel,METAL,close?20:8);}
  if(hero)tag(ctx,.685,stern(0,.685,.012)[2],1,'ZED 85',[.012,.012,.013],[.86,.86,.84],.260,.080);
 },
 };
}

export function openers12j(kit,api){
 return {
 // The sloping lid turns up at the cowl, over a painted bay.
 irocz:coupeBay(kit,api,{LID,EDGE,half:.690,high:.818,lip:9,D:.100,Y:-.150,start:.200,shelf:-.050}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12J,wheels:WHEELS12J,features:features12j,openers:openers12j};
