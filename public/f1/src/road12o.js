// The panel van of 1955, one of the 2012 Red Line Club releases, in the form of road12e.js: a tall blind box behind two short
// doors, a high clamshell bonnet over a wide barred mouth, rear wheels tucked up under the sill line, chartreuse scallops.
// From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// The lid: its half width and rear edge. The foot of the glass, the skin's end, the tail doors [half width, foot, top].
const EDGE=d=>mix(.630,.745,unit(d/1.25)),LID=1.270,BELT=1.262,L0=4.620,GATE=[.655,.470,1.640];
const SEAM=[[1.480,1.200],[1.425,1.120],[1.392,1.000],[1.392,.310],[1.412,.284],[2.352,.284],[2.374,.310],[2.374,1.120],[2.360,1.200]];

export const SHAPES12O={
 panel55:{
  thin:true,front:.600,length:L0,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,
  shoulder:[.090,.075],sill:.225,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=1-smooth((L0-d)/.20),k=smooth((d-1.1)/.4);return [.090+.020*k-.040*e-.040*b,.075+.035*k-.030*e-.040*b];},
  arches:[[.412,.004,0,1],[.420,-.280,.092,.908]],
  body:[[0,1.030,.955,.900],[.04,1.066,.984,.926],[.12,1.140,1.014,.946],[.22,1.206,1.034,.956],[.34,1.248,1.050,.964],[.60,1.280,1.070,.970],[.90,1.302,1.086,.972],[1.20,1.314,1.096,.972],[1.40,1.314,1.150,.972],[1.70,1.280,1.165,.972],[2.60,1.262,1.168,.972],[4.10,1.260,1.166,.972],[4.40,1.246,1.156,.968],[4.54,1.220,1.134,.956],[L0,1.172,1.092,.934]],
  nose:[[.220,.060],[.300,.024],[.420,.004],[.560,0],[.760,.018],[.880,.040],[.960,.060],[1.020,.084]],
  tail:[[.240,.040],[.330,.010],[.450,0],[.620,.012],[.800,.036],[.950,.066],[1.050,.094],[1.160,.128]],
  sweep:[.060,.026],
  roof:[[1.400,1.290],[1.450,1.395],[1.510,1.520],[1.570,1.628],[1.650,1.690],[1.800,1.722],[2.100,1.742],[2.700,1.756],[3.400,1.758],[3.900,1.748],[4.060,1.728],[4.130,1.684],[4.200,1.580],[4.300,1.400],[4.400,1.235]],pull:.040,
  cabin:{a:1.370,b:1.610,c:4.080,d:4.440,base:.858,roof:.700,door:2.300,quarter:2.340,drop:.050,closed:true,flat:true,low:.30,crown:.040,round:.100,blend:.20,margin:[.930,.900],trim:.014,header:.105,pillarless:true,pull:[.080,.050,-.006,-.006]},
  seat:2.02,trimming:['#1d2320','#2c3430'],cuts:FINE,
  bonnet(d,x,{w,yc,yh}){
   // a high lid with round shoulders standing well above the wings, a low flat fold down its middle
   const X=EDGE(d)-mix(.030,0,unit(d/.4)),k=1-smooth((x-X+.075)/Math.min(.205,Math.max(.06,w-.060-X+.075)));
   return yh+(yc-yh)*k-.022*Math.min(1,x/X)**2*k;
  },
  sideWidth(d,y,{w,t,top,axles}){
   // a round ledge under the glass, a hollow below it, then a flat flank drawn in at the foot; a rolled lip round the arches
   let o=0;{const [a,r]=axles[0],q=Math.hypot(d-a,Math.max(0,y-r))-r;o=.010*smooth((.075-q)/.050)*smooth((.86-y)/.06);}
   {const q=Math.hypot(d-axles[1][0],Math.max(0,y-.110))-.410;o=Math.max(o,.008*smooth((.055-q)/.040));}
   const k=smooth((d-.14)/.2)*(1-smooth((d-4.44)/.12));
   return w-.008-k*.014*bump(y-1.052,.026)+k*.004*bump(y-.930,.040)-.012*smooth((.70-y)/.30)-.034*smooth((.40-y)/.18)+o;
  },
  hem:(d,open)=>Math.max(open,d<.30?mix(.270,.235,d/.3):d>4.0?mix(.230,.290,smooth((d-4.0)/.5)):.225),floor:d=>d<.4?.270:d>4.2?.310:.215,
 },
};
export const WHEELS12O={
 // bright five-spoke wheels, the spokes widening towards the rim
 panel55:{count:5,width:.0330,lip:.028,twist:0,caliper:'#1c1d20',dish:.018,polished:true,hub:true,taper:[.80,1.05,1.45,2.00],cap:'#d9dcdf'},
};

export function features12o(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 panel55(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,rear,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?24:close?14:hi?12:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?28:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // Points of the tail over the crease of the body: (across, height).
  const back=(x,y,l=0)=>{if(y<=BELT-.070)return rear(x,y,l);let lo=0,hi=1;for(let k=0;k<16;k++){const m=(lo+hi)/2;if(screen(2,m,0)[1]>y)lo=m;else hi=m;}const w=screen(2,lo,1)[0],p=screen(2,lo,Math.min(1,Math.abs(x)/w));return [x,p[1],p[2]+l];};
  twin(()=>{
   // ---- face: a wide mouth with round upper corners in a bright frame, barred both ways ----
   blob(prow,[[-.02,.490,.838],[.420,.490,.836],[.520,.490,.806],[.580,.490,.720],[.624,.500,.560]],deep,satin,.003,{n:hero?18:close?12:6,across:close?5:3,r0:0,r1:.020});
   {const P=[[0,.850],[.300,.850],[.440,.842],[.525,.806],[.575,.730],[.610,.600],[.626,.510],[.604,.482],[.400,.480],[0,.480]];
    line(prow,hi?dense(P,close?.07:.16):P.filter((_,i)=>![1,3,5].includes(i)),hi?.026:.034,...chrome,.012);if(close)line(prow,dense(P,.07),.014,...chrome,.026);}
   const half=y=>y>.806?mix(.520,.420,(y-.806)/.030):y>.720?mix(.578,.520,(y-.720)/.086):mix(.622,.578,(y-.490)/.230);
   if(hi)for(let j=1;j<(close?6:4);j++){const y=mix(.490,.838,j/(close?6:4));line(prow,[[0,y],[half(y)*.5,y],[half(y)-.012,y]],close?.0042:.007,[.50,.52,.55],METAL,.012);}
   if(hi)for(let j=0;j<(close?9:5);j++){const x=(close?.034:.060)+j*(close?.067:.12),y=x<.42?.834:x<.52?mix(.834,.80,(x-.42)/.1):mix(.80,.60,(x-.52)/.07);line(prow,[[x,.494],[x,(y+.494)/2],[x,y]],close?.0036:.006,[.50,.52,.55],METAL,.010);}
   // Lamps in the ends of the wings under a painted brow, small round lamps below them.
   disc(prow,.760,.820,.010,!hi?[[.098,.0005,.012,clear,LENS]]:close?[[.112,.100,.004,ink,satin],[.100,.086,.018,...chrome],[.086,.050,.014,clear,LENS],[.050,.0005,.028,clear,LENS]]:[[.106,.088,.014,...chrome],[.088,.0005,.016,clear,LENS]]);
   if(hi)disc(prow,.752,.585,.010,[[.044,.034,.010,...chrome],[.034,.0005,.020,ruby,LENS]]);
   // Plain bright bumpers that turn the corner.
   beam(ctx,prow,0,1.200,n,(far?[[.452,.004],[.380,.070],[.262,-.02]]:[[.452,-.01],[.448,.050],[.432,.070],[.390,.076],[.340,.070],[.300,.052],[.272,.030],[.262,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.86)/.32);return [y,l>0?l*mix(1,.50,k)*(.25+.75*smooth((1.21-u)/.05)):l];});
   beam(ctx,stern,0,1.180,n,(far?[[.452,.004],[.390,.070],[.292,-.02]]:[[.452,-.01],[.448,.050],[.432,.068],[.394,.074],[.350,.066],[.320,.048],[.302,.028],[.292,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.86)/.32);return [y,l>0?l*mix(1,.50,k)*(.25+.75*smooth((1.19-u)/.05)):l];});
   // ---- tail: two doors with a window across them, tall lamps at the corners ----
   blob(stern,[[.800,.630,.830],[.812,.614,.846],[.868,.614,.846],[.880,.630,.830]],ruby,LIGHT,.020,{n:8,across:close?5:2,r0:.010,r1:.010,rim:far?null:[.010,...chrome,.024]});
   blob(back,[[-.02,1.310,1.520],[.330,1.310,1.520],[.372,1.330,1.500]],[.018,.022,.028],gloss,.004,{n:hero?16:close?10:5,across:close?5:3,r0:0,r1:.030,rim:far?null:[.012,ink,satin,.012]});
   if(far)return;
   // ---- bonnet: its shut line, a vent across the cowl, wipers, the frame of the glass ----
   line(bonnet,[[.128,0],[.128,.560],...range(close?12:hi?9:4,t=>{const d=mix(.150,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.700],[LID+.004,0]],.0068,deep,seal,.004);
   if(hi)for(let j=0;j<(close?13:6);j++){const x=.030+j*(close?.0500:.108);line(bonnet,[[1.306,x],[1.336,x]],.0085,deep,seal,.003);}
   if(close)rod([[.26,1.320,1.370],[.32,1.350,1.410],[.06,1.400,1.440]],.0050,ink,satin,5);
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(.01,.97,t),.970);return [p[0]+.003,p[1]+.006,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.95,0,t));return [p[0],p[1]+.006,p[2]];})],.0085,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- flank: door, side glass in a bright frame, handle, the filler flap, the line of the wing ----
   if(hi){line(side,dense(SEAM.slice(1,-1),close?.14:.18),.0050,shut,seal,.003);if(close)line(side,dense([[1.270,1.060],[1.262,.900],[1.262,.300]],.12),.0045,shut,seal,.003);}
   {const at=(d,y,l=0)=>{const p=pane(d,Math.min(y,rail(d)[1]-.02));return [p[0]+l,p[1],p[2]];};
    if(hi)g.tube(dense([[1.560,1.284],[1.630,1.440],[1.690,1.580],[1.730,1.606],[2.220,1.622],[2.264,1.590],[2.268,1.296],[2.244,1.272],[1.580,1.270],[1.560,1.284]],close?.12:.3).map(([d,y])=>at(d,y,.004)),.0085,.006,{sides:close?6:4,c:steel,m:CHROME});}
   blob(side,[[2.190,1.050,1.070],[2.212,1.046,1.074],[2.330,1.046,1.074],[2.346,1.052,1.068]],...chrome,.020,{n:10,across:3,r0:.010,r1:.008});
   // (the painted post and sill round the door glass, over the edges of the pane)
   if(hi){const at=(d,y)=>{const p=pane(d,Math.min(y,rail(d)[1]-.012));return [p[0]+.003,p[1],p[2]];},edge=y=>y<1.440?mix(1.560,1.630,(y-1.284)/.156):mix(1.630,1.694,(y-1.440)/.140),lead=y=>y<1.395?mix(1.405,1.450,(y-1.29)/.105):mix(1.450,1.566,(y-1.395)/.233);
    grid(g,range(close?10:5,t=>{const y=mix(1.215,1.600,t);return range(3,u=>at(mix(lead(y)+.006,edge(y),u),y));}),paint,PAINT);
    grid(g,range(close?10:5,t=>{const d=mix(1.500,2.330,t);return [1.200,1.235,1.274].map(y=>at(d,y));}),paint,PAINT,true);
    grid(g,range(4,t=>[2.264,2.320].map(d=>at(d,mix(1.215,1.620,t)))),paint,PAINT);}
   if(hi)line(side,[[2.690,.640],[2.690,.810],[2.710,.826],[2.890,.826],[2.910,.810],[2.910,.640],[2.890,.622],[2.710,.622],[2.690,.640]],.0045,shut,seal,.003);
   // ---- the tail doors' lines, hinges and handle ----
   {const [w,y0,y1]=GATE;line(back,dense([[0,y0],[w-.03,y0],[w,y0+.03],[w,1.12],[w-.020,1.25],[w-.060,y1-.05],[w-.11,y1],[0,y1]],.08),.0060,shut,seal,.005);line(back,dense([[0,y0],[0,1.29]],.08),.0060,shut,seal,.005);if(hi)line(back,[[0,1.54],[0,y1]],.0060,shut,seal,.005);}
   if(hi)for(const y of [.660,1.060])blob(back,[[.640,y-.014,y+.014],[.700,y-.014,y+.014]],paint,PAINT,.016,{n:5,across:3,r0:.006,r1:.006});
   if(hi)drum([.600,.215,4.480],'z',[[.0005,-.30],[.034,-.30],[.034,.14],[.029,.144],[.026,.10],[.0005,.09]],...chrome,close?16:8);
  });
  if(!far){
   if(hi)blob(back,[[.030,.960,.988],[.046,.956,.992],[.170,.956,.992],[.186,.962,.986]],...chrome,.024,{n:8,across:3,r0:.008,r1:.008});
   box(0,.225,2.10,1.34,.030,1.86,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);
  }
  // One fine yellow line on each tyre.
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.036,.0010],[R-.038,.0060],[R-.054,.0060],[R-.056,.0010]],[.95,.70,.030],enamel);}
  if(hero)tag(ctx,.560,stern(0,.560,.018)[2],1,'PANEL 1',[.012,.012,.013],[.70,.86,.14],.260,.084);
 },
 };
}

export function openers12o(kit,api){
 return {
 // The high lid turns up at the cowl, over a painted bay.
 panel55:coupeBay(kit,api,{LID,EDGE,half:.590,high:1.312,lip:9,D:-.020,Y:.300,start:.130,shelf:-.060}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12O,wheels:WHEELS12O,features:features12o,openers:openers12o};
