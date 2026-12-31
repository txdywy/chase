// The winged hardtop of 1970, one drawing for the club's car of 2007 and the castings of the 100% series: a long nose let on in front that slopes to a
// low blunt tip, lids over its lamps, a flat short roof on broad hind posts with the hind window flush between them, a side window that runs out to a
// point at the belt, a hip over the hind wheel, a plain blade on two tall swept fins. Measured off photographs of the castings (side, front, rear)
// and the published dimensions of the full-size car. No badges.
import {coupeBay} from './road13.js?v=4';
import {base,blade,backlight,daylight,dense,draw,lips,seams} from './roadchevelle.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const range=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
const EDGED=[[0,-.2],[.04,.62],[.40,.84],[.50,.98],[.62,1],[.90,.92],[.97,.60],[1,-.2]];
export const LB=5.560,LIDB=2.110,NOSEB=.640,EDGEB=d=>mix(.630,.730,unit((d-NOSEB)/1.4));
// (dims.height is the top of the blade; the roof lies this much lower)
const ROOF=-.214;
export const shapeBird={
 ...base,front:1.390,length:LB,crown:ROOF,fairing:.10,eye:.10,
 shoulder:[.105,.080],sill:.196,
 shoulderAt(d){const e=1-smooth(d/.90),b=1-smooth((LB-d)/.36);return [.105+.030*e-.045*b,.080-.012*e-.036*b];},
 arches:[[.386,-.012,0,1],[.386,-.040,0,1]],
 body:[[0,.474,.458,.690],[.05,.522,.502,.742],[.20,.612,.584,.812],[.45,.706,.674,.876],[.80,.784,.750,.924],[1.10,.824,.788,.948],[1.39,.848,.810,.958],[1.75,.870,.828,.952],[2.15,.886,.840,.943],[2.60,.890,.848,.936],[3.10,.892,.862,.936],[3.50,.896,.888,.948],
  [3.90,.904,.924,.966],[4.336,.910,.942,.974],[4.70,.906,.930,.967],[5.05,.892,.906,.950],[5.35,.872,.878,.924],[LB,.840,.844,.890]],
 nose:[[.250,.300],[.290,.190],[.330,.100],[.370,.036],[.405,.008],[.440,0],[.474,.016]],
 tail:[[.310,.170],[.390,.100],[.460,.062],[.560,.044],[.680,.026],[.780,.010],[.842,0]],sweep:[.170,.110],
 roof:[[2.190,.944],[2.330,1.052],[2.470,1.158],[2.580,1.230],[2.680,1.274],[2.840,1.300],[3.080,1.314],[3.320,1.316],[3.520,1.306],[3.690,1.276],[3.860,1.220],[4.050,1.146],[4.240,1.068],[4.400,1.002],[4.520,.952]],pull:.045,
 cabin:{a:2.110,b:2.610,c:3.660,d:4.570,base:.790,roof:.610,door:3.420,quarter:3.980,drop:undefined,crown:.028,round:.080,blend:.18,margin:[.930,.730],trim:.010,header:.052,pillarless:true,frit:.90},
 seat:3.000,trimming:['#1b1b1e','#101012'],
 bonnet(d,x,{yc,yh,f}){
  // a low swelling along the lid, wider towards the glass, that dies away at the cowl
  const w=mix(.120,.330,smooth((d-NOSEB)/1.2)),on=smooth((d-.72)/.4)*(1-smooth((d-LIDB+.10)/.10));return yc+(yh-yc)*f*f+on*.022*(1-smooth((x-w)/.060));
 },
 sideWidth(d,y,{w,top,axles}){
  // round under the shoulder, a soft edge through the door, a hip over the hind wheel
  const c=.655;return w-.010-.056*smooth((.44-y)/.24)-.034*unit((y-c)/.24)**1.6-.012*smooth((c-y)/.060)*smooth((d-1.6)/.4)+.016*bump(d-4.30,.46)*bump(y-.790,.12)+lips(axles,d,y,top-.01,.016,.090,-.012,.010);
 },
 hem:(d,open)=>Math.max(open,d<.85?mix(.250,.206,smooth(d/.80)):d>4.80?mix(.206,.330,smooth((d-4.80)/.66)):.196),floor:d=>d<.50?.245:d>5.0?.320:.186,
};
// o: ring [colour, material]: the lines round the windows, thick: how broad; lids [colour, material]: what lies over the lamps, frame [..]: the line of
// the lids themselves; bumper, handle, lamps: [colour, material]; chin: a black lip under the nose; mark: lamps low on the corners; post: a dark post between the panes
export const partsBird=(o={})=>draw((ctx,kit)=>{
 const {g,S,G,hero,close,hi,far,paint,PAINT,bonnet,side,rail,pane,screen,dz,line,twin,blob,prow,stern}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,grille,seal,tint,grid}=kit;
 const satin=C(.42,.1,.35),deep=[.006,.007,.008],ink=[.012,.013,.015],chrome=[steel,CHROME],P=[paint,PAINT],shut=tint(paint,.18),ring=o.ring||chrome,lids=o.lids||[[.016,.017,.020],C(.16,.05,.89)],A=S.front;
 const deck=(x,d,l)=>bonnet(d,x,l),n=hero?18:close?12:6;
 twin(()=>{
  // ---- the nose: on its slope a black field on each side with the lid of the lamps in it, a slot under the tip ----
  blob(deck,[[.085,.070,.300],[.105,.060,.312],[.440,.078,.322],[.600,.112,.330],[.672,.172,.300]],...lids,.005,{n,across:close?5:3,r0:.004,r1:.030,rim:!hi?null:[.0050,...(o.frame||[shut,PAINT]),.007]});
  if(hi){line(deck,dense([[.180,.098],[.440,.108],[.545,.134],[.545,.272],[.440,.292],[.180,.286],[.180,.098]],.07),.0045,...(o.line||[[.30,.31,.33],METAL]),.0085,true);line(deck,[[.362,.106],[.362,.288]],.0034,...(o.line||[[.30,.31,.33],METAL]),.0085,true);}
  blob(prow,[[-.02,.322,.376],[.480,.322,.376],[.560,.330,.368]],deep,grille,.004,{n,across:3,r0:0,r1:.016,rim:!hi?null:[.0050,shut,PAINT,.006]});
  if(hi)line(prow,[[0,.349],[.250,.349],[.540,.349]],.0050,...P,.008);
  // the scoop that lets the hot air out above each front wheel
  grid(g,range(close?8:4,t=>range(close?6:3,u=>{const x=mix(.690,.855,u),d=A-.165+.330*t,p=bonnet(d,x);return [p[0],p[1]+.004+.034*smooth(t*1.15)*(1-smooth((Math.abs(u-.5)-.36)/.14)),p[2]];})),...P,true);
  if(hi)grid(g,range(4,u=>[.002,.034].map(k=>{const p=bonnet(A+.167,mix(.712,.834,u));return [p[0],p[1]+k,p[2]];})),deep,grille,false);
  if(o.chin&&!far)grid(g,range(close?10:5,t=>{const x=.600*t,d=.190+.110*t**2.4;return [[x,.292,dz(d)],[x,.170,dz(d-.050)],[x,.166,dz(d-.040)],[x,.286,dz(d+.030)]];}),ink,satin,true);
  // ---- the tail: a long lamp in each half that comes to a point towards the middle, in a pressed field; a plain bumper round the corners ----
  blob(stern,[[.390,.660,.676],[.470,.612,.724],[.770,.608,.726],[.812,.624,.712]],...(o.lamps||[[.62,.016,.022],LIGHT]),.011,{n:close?14:6,across:close?4:3,r0:.004,r1:.014,rim:!hi?null:[.0075,...ring,.016]});
  if(close)for(const y of [.640,.668,.696])line(stern,[[.450+Math.abs(y-.668)*.9,y],[.800,y]],.0026,[.30,.010,.010],satin,.019);
  if(hi)line(stern,dense([[0,.594],[.810,.592],[.850,.630],[.844,.736],[0,.748]],.10),.0040,shut,seal,.004);
  blade(ctx,stern,[[-.02,.392,.566,.074],[.300,.392,.566,.074],[.640,.396,.566,.070],[.800,.402,.564,.060],[.900,.412,.560,.044],[.985,.428,.552,.018],[1.030,.440,.542,.004]],...(o.bumper||chrome),EDGED);
  // ---- the wing ----
  {const f=t=>({y:mix(.880,1.530,t),a:mix(4.800,5.350,t**.94),b:mix(5.400,5.545,t**1.3),x:mix(.800,.772,t),w:mix(.034,.021,t)}),rows=range(close?8:hi?6:3,t=>f(t));
   const sec=hi?[[0,0],[.05,.55],[.16,.94],[.40,1],[.75,.62],[1,.10],[1,-.10],[.75,-.62],[.40,-1],[.16,-.94],[.05,-.55],[0,0]]:[[0,0],[.3,1],[1,0],[.3,-1],[0,0]];
   grid(g,rows.map(r=>sec.map(([u,v])=>[r.x+v*r.w,r.y,dz(mix(r.a,r.b,u))])),...P,false);
   const all=[[0,0],[.08,.55],[.30,1],[.65,.75],[1,.10],[1,-.10],[.65,-.45],[.30,-.55],[.08,-.35],[0,0]],B=hi?all:all.filter((_,i)=>i%2===0||i===9);
   grid(g,range(hi?4:2,t=>B.map(([u,v])=>[.802*t,1.534+.026*v+.012*u,dz(mix(5.325,5.550,u))])),...P,true);
   grid(g,[0,1].map(k=>B.map(([u,v])=>[.802+.002*k,1.534+(.026*v+.012*u)*(1-k)+.004*k,dz(mix(5.325,5.550,k?.5:u))])),...P,true);
   if(hi)grid(g,range(3,t=>[-1,1].map(s=>[.800+s*mix(.054,.044,t),.886+.003*t,dz(mix(4.770,5.420,t))])),shut,seal,true);}
  // ---- the windows ----
  daylight(ctx,[[2.390,.902],[2.660,1.196,.05],[2.860,1.236,.05],[3.130,1.248],[3.420,1.240,.10],[3.900,1.004,.03],[3.955,.930,.020],[3.600,.908],[3.000,.900]],{c:ring[0],m:ring[1],w:o.thick||.0100,posts:[]});
  if(far)return;
  if(hi){const at=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];};line(at,[[3.455,.914],[3.430,1.08],[3.405,1.236]],.0150,ink,satin,.0075);}
  // ---- shut lines ----
  line(bonnet,[...(hi?[[NOSEB,0],[NOSEB,.300],[NOSEB+.004,.590]]:[]),...range(close?12:4,t=>{const d=mix(NOSEB+.030,LIDB-.035,t);return [d,EDGEB(d)+.010];}),[LIDB,.690],[LIDB+.004,0]],.0062,deep,seal,.004);
  if(close)line(bonnet,range(9,t=>[mix(.560,.530,t**2),mix(0,.770,t)]),.0050,shut,seal,.004);
  if(hi)seams(ctx,[[.535,.640],[.530,.500],[.500,.290]],side);
  if(hi)for(let j=0;j<(close?11:6);j++){const x=.026+j*(close?.052:.095);line(bonnet,[[2.140,x],[2.166,x]],.0070,shut,seal,.003);}
  if(hi)line(bonnet,dense([[4.650,0],[4.655,.560],[4.700,.640],[5.480,.660]],.14),.0044,shut,seal,.004);
  if(hi)seams(ctx,[[2.255,.860],[2.210,.800],[2.170,.560],[2.180,.240],[2.205,.212],[3.400,.212],[3.432,.240],[3.446,.560],[3.440,.900]],side);
  blob(side,[[3.200,.772,.798],[3.214,.766,.804],[3.330,.766,.804],[3.344,.772,.798]],...(o.handle||chrome),.010,{n:8,across:3,r0:.012,r1:.012});
  // the blind scoop ahead of the hip
  if(o.scoop){blob(side,[[3.600,.700,.742],[3.616,.690,.750],[3.740,.694,.744],[3.780,.708,.730]],deep,satin,.004,{n:8,across:3,r0:.012,r1:.016});if(hi)line(side,[[3.600,.756],[3.750,.750],[3.800,.722]],.0080,...P,.012);}
  else if(hi)line(side,[[3.620,.600],[3.626,.712],[3.750,.716],[3.786,.700],[3.782,.612],[3.620,.600]],.0048,shut,seal,.004);
  if(hi&&o.sill)line(side,[[1.800,.214],[2.80,.212],[3.900,.214]],.0100,...o.sill,.004);
  if(o.mark&&hi)for(const [d,y,c] of [[.640,.452,[.98,.36,.02]],[5.330,.578,[.74,.030,.022]]])blob(side,[[d-.062,y-.016,y+.016],[d-.052,y-.022,y+.022],[d+.052,y-.022,y+.022],[d+.062,y-.016,y+.016]],c,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.010]});
  if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.006,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0085,.0070,{sides:hero?6:4,c:ring[0],m:ring[1]});
 });
 backlight(ctx,{t0:.10,t1:.92,u0:.70,u1:.73,r:.07,c:ring[0],m:ring[1],w:.0095});
});
export const bayBird=(kit,api)=>coupeBay(kit,api,{LID:LIDB,EDGE:EDGEB,half:.620,high:.886,lip:9,D:.600,Y:-.058,start:NOSEB,shelf:-.075,nose:.560});
