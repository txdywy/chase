// The Sugar Caddy, a custom of the big front-driven coupe of 1967 that a toy maker cast in 1971, in its form for the 2009 Red Line Club: a
// clear canopy that runs over the seats as far as a painted hoop, eight open trumpets through the bonnet, wings that end in blades
// at both ends of the car, a brow over each wheel. In the form of road10o.js. From photographs of the casting and the drawings on its
// card; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {tower10} from './road10b.js?v=2';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.600,.690,unit(d/1.5)),LID=1.540,L0=5.360,HOLE=[.400,1.140],HALF=.330;
// The eight under its trumpets, as tower10 takes it.
const MILL={hole:HOLE,half:HALF,K:1.26,up:.600,mid:.775,horns:true,well:false};
const SEAM=[[1.790,1.100],[1.760,1.020],[1.750,.500],[1.775,.462],[3.100,.462],[3.128,.492],[3.140,.800],[3.140,1.140]];

export const SHAPES09I={
 sugarcad:{
  thin:true,front:.960,length:L0,fairing:.12,crisp:.012,clearance:.034,ownDoors:true,eye:.10,
  shoulder:[.075,.060],sill:.430,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((L0-d)/.40);return [.075-.045*e-.045*b,.060-.034*e-.030*b];},
  arches:[[.440,.014,0,1],[.480,.014,0,1]],
  body:[[0,.905,.935,.905],[.05,.915,.948,.912],[.20,.934,.966,.920],[.50,.962,.990,.930],[1.00,.996,1.018,.936],[1.50,1.022,1.040,.936],[2.00,1.036,1.056,.932],[2.60,1.040,1.066,.930],[3.10,1.044,1.076,.932],[3.60,1.054,1.088,.938],[4.10,1.062,1.096,.940],[4.60,1.050,1.090,.934],[5.00,1.040,1.086,.922],[5.20,1.046,1.098,.914],[L0,1.050,1.110,.904]],
  nose:[[.420,.070],[.500,.030],[.600,.010],[.720,0],[.900,0],[.950,.004]],
  tail:[[.460,.230],[.560,.110],[.660,.030],[.740,0],[.860,.020],[.980,.070],[1.100,.120]],
  sweep:[.010,.030],
  roof:[[1.920,1.130],[2.120,1.234],[2.340,1.332],[2.560,1.396],[2.760,1.424],[3.000,1.434],[3.300,1.436],[3.560,1.430],[3.700,1.414],[3.800,1.372],[3.920,1.290],[4.040,1.200],[4.140,1.126]],pull:.070,
  cabin:{a:1.800,b:2.560,c:3.720,d:4.200,base:.800,roof:.600,door:3.000,quarter:3.430,drop:.100,crown:.030,round:.090,blend:.22,margin:[.935,.860],trim:.010,header:.060,pillarless:true,frit:.950,pull:[.14,.09,-.10,-.10]},
  columns:10,seat:2.72,trimming:['#a8d4de','#86b8c6'],cuts:FINE,
  lid:{start:HOLE[0],end:HOLE[1],half:()=>HALF,open:.42},
  bonnet(d,x,{yc,yh,t,f}){
   // the bonnet lies a little below the wings and comes to a broad ridge; the boot is a shallow tray between its fins that turns up at the end
   const q=smooth((x-.560)/.110),lie=1-smooth((d-LID)/.12),tray=smooth((d-4.24)/.14)*(1-smooth((d-5.17)/.10)),edge=unit(d/1.5);
   return yc+(yh-yc)*f*f+lie*(.022*(1-smooth((x-mix(.180,.330,edge))/.075))-.006*bump(x-mix(.40,.52,edge),.05))-tray*.040*(1-smooth((x-.640)/.055))*1-0*q;
  },
  sideWidth(d,y,{w,t,top,axles}){
   // plain flanks with a thick brow round each wheel, the door sunk between the two brows
   let o=0;axles.forEach(([a,r],i)=>{const q=Math.hypot((d-a)*.94,Math.max(0,y-r))-r;o=Math.max(o,(i?.052:.044)*smooth(((i?.200:.170)-q)/.070)*smooth((top-.030-y)/.07));});
   return w-.010-.024*unit((y-(top-.120))/.13)**1.7-.022*smooth((.72-y)/.22)+o;
  },
  hem:(d,open)=>Math.max(open,d>4.60?mix(.430,.480,smooth((d-4.60)/.55)):.428),floor:d=>d>4.7?.470:.400,
 },
};
export const WHEELS09I={
 // six bright wedges, broad at the lip, over a dark well
 sugarcad:{polished:true,count:6,width:.0360,lip:.026,twist:0,dish:.014,taper:[.60,.95,1.40,1.95],caliper:'#1c1d20',cap:'#d9dcdf'},
};

export function features09i(kit){
 const {C,GLASS,glass,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 const tower=tower10(kit),screenLow=d=>d<2.62?mix(1.10,1.10,d):0;
 return {
 sugarcad(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  // ---- the canopy: everything of the roof ahead of the hoop is clear, and blue like the panes beneath it (whole triangles change) ----
  {const tinted=[.03,.26,.42],is=(o,c)=>Math.abs(g.v[o+6]-c[0])+Math.abs(g.v[o+7]-c[1])+Math.abs(g.v[o+8]-c[2])<.003,mine=new Map();
   for(let k=0;k<g.i.length;k+=3){const q=[0,1,2].map(j=>g.i[k+j]*17),m=[0,1,2].map(j=>q.reduce((a,o)=>a+g.v[o+j],0)/3-(j===2?G.z0:0)),e=1.076+.012*unit((m[2]-1.9)/1.4);
    if(q.every(o=>is(o,glass)&&g.v[o+9]===GLASS[0])){q.forEach(o=>{for(let j=0;j<3;j++)g.v[o+6+j]=tinted[j];g.v[o+11]=.9;});continue;}
    if(m[2]<1.86||m[2]>3.40||m[1]<e||m[1]<screenLow(m[2])||!q.every(o=>is(o,paint)))continue;
    q.forEach((o,j)=>{if(!mine.has(o)){mine.set(o,g.n);const c=g.v.slice(o,o+17);for(let k=0;k<3;k++)c[6+k]=tinted[k];for(let k=0;k<4;k++)c[9+k]=k===2?.9:GLASS[k];g.v.push(...c);g.n++;}g.i[k+j]=mine.get(o);});}}
  if(!hero)tower(ctx,MILL); // (up close the opener stands it in the bay, once the lid has been cut free)
  twin(()=>{
   // ---- nose: a dark face sunk between the ends of the wings, two steps in it, the bonnet's beak over it ----
   blob(prow,[[-.02,.440,.900],[.760,.440,.900],[.800,.452,.888]],ink,satin,.004,{n,across:6,r0:0,r1:.014});
   const step=(rows,c,m)=>grid(g,rows.map(([y,l])=>range(hero?14:hi?7:4,t=>{const x=t*.795;return [x,y,dz(-l+(l-.004)*smooth(x/.795)*.72)];})),c,m,false);
   step([[.800,.004],[.794,.050],[.784,.058],[.724,.066],[.712,.060],[.706,.010]],coal,gloss);
   step([[.640,.004],[.634,.082],[.622,.094],[.500,.100],[.486,.092],[.470,.010]],coal,gloss);
   if(hi)for(const y of close?[.655,.670,.685,.815,.830,.845]:[.670,.830])line(prow,[[0,y],[.40,y],[.780,y]],.0034,[.30,.31,.33],METAL,.008);
   // (two lamps a side behind the dark bars)
   if(hi)for(const x of [.500,.665])disc(prow,x,.675,.010,close?[[.030,.026,.004,...chrome],[.026,.0005,.008,clear,LENS]]:[[.030,.0005,.008,clear,LENS]]);
   // the beak: the bonnet's leading edge, longest at its middle
   {const xs=range(hero?14:hi?7:4,t=>t*.640),out=x=>.165*(1-x/.640)**.9+.006;
    grid(g,[[.040,.004,1],[0,.0035,1],[-.55,-.006,0],[-.94,-.020,0],[-1,-.030,0],[-.97,-.042,0],[-.5,-.050,0],[0,-.054,0]].map(([k,h,on])=>xs.map(x=>{const d=k>0?k:k*out(x),p=bonnet(Math.max(.002,d),x);return [x,p[1]+h,dz(d)];})),paint,PAINT,true);}
   // the blade each wing ends in: upright, square at its foot, a hair ahead of the face
   g.loft([[-.112,.040,.462,.896],[-.104,.056,.448,.910],[-.060,.082,.440,.924],[.040,.096,.436,.930],[.120,.080,.440,.900]].map(([d,w,b,t])=>({x:.850-(d<0?-d*.10:0),z:dz(d),w,bot:b,top:t,e:5})),{seg:hero?20:close?10:hi?6:5,sub:hero?2:1,c:paint,m:PAINT});
   // ---- tail: a fin each side with a tall lamp in it, a dark panel, a plated lip that runs right round under them ----
   blob(stern,[[-.02,.620,.900],[.640,.620,.900],[.680,.634,.886]],ink,satin,.004,{n,across:5,r0:0,r1:.018,rim:!hi?null:[.010,...chrome,.012]});
   if(hi)for(let j=0;j<(hero?9:close?6:3);j++){const y=mix(.650,.870,j/(hero?8:close?5:2));line(stern,range(hero?8:4,t=>[t*.655,y]),close?.0040:.007,[.36,.37,.39],METAL,.012);}
   blob(stern,[[.748,.640,1.010],[.756,.628,1.022],[.822,.628,1.022],[.832,.640,1.010]],ruby,LIGHT,.010,{n:close?6:3,across:close?7:4,r0:.012,r1:.012,rim:!hi?null:[.008,...chrome,.014]});
   if(hi)for(let j=1;j<(close?5:3);j++){const y=mix(.628,1.022,j/(close?5:3));line(stern,[[.752,y],[.826,y]],.0060,...chrome,.016);}
   g.loft([[4.960,.020,1.040,1.092],[5.120,.050,1.030,1.128],[5.300,.066,.990,1.150],[L0+.030,.060,.900,1.146],[L0+.062,.036,.930,1.130]].map(([d,w,b,t])=>({x:.858-.020*unit((d-5)/.4),z:dz(d),w,bot:b,top:t,e:3})),{seg:hero?16:close?8:hi?6:4,sub:hero?2:1,c:paint,m:PAINT});
   {const P=[[0,.555,.052],[.300,.555,.052],[.600,.552,.052],[.780,.545,.050],[.880,.536,.040]];loop(stern,hi?dense(P,hero?.07:.2).map(([x,y],i,a)=>[x,y,mix(.052,.036,smooth((i/(a.length-1)-.75)/.25))]):P.filter((_,i)=>i%2===0),.050,true);}
   if(hi)line(stern,[[0,1.010],[.42,1.010],[.690,1.006]],.0050,shut,seal,.004);
   // ---- the side glass: one bright line round it ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.022,B=d=>1.090+.012*unit((d-2)/1.3),m=close?10:3;
    line(P,[[2.060,B(2.06)],[2.200,1.170],[2.360,1.262],[2.500,T(2.5)-.012],[2.620,T(2.62)],...range(m,t=>{const d=mix(2.72,3.320,t);return [d,T(d)];}),[3.380,T(3.38)-.040],[3.404,1.200],[3.420,B(3.42)+.010],[3.360,B(3.36)],[2.700,B(2.7)],[2.060,B(2.06)]],!hi?.014:.0085,...chrome,.007);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(2,mix(.04,.95,t),.890);return [p[0]+.002,p[1]+.005,p[2]+.004];}),...range(6,t=>{const p=screen(2,.965,mix(.87,0,t));return [p[0],p[1]+.006,p[2]+.004];})],.0080,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   // (the front of the hoop, a rolled edge where the canopy ends)
   if(hi)rod([...range(5,t=>{const p=pane(3.405,mix(1.100,rail(3.4)[1]-.01,t));return [p[0]+.003,p[1],3.405];}),...range(close?9:5,t=>{const u=mix(.985,0,t),k=(3.405-2.560)/(3.720-2.560),p=screen(1,k,u);return [p[0],p[1]+.002,p[2]-dz(0)];})],.0100,paint,PAINT,close?7:5);
   // ---- bonnet: the lid's shut line, the edge of its opening, wipers; the boot's lid ----
   line(bonnet,[...(hi?[[.070,0],[.070,.540]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.080,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.660],[LID+.004,0]],.0062,deep,seal,.004);
   if(hi){const [a,b]=HOLE,r=.040,edge=[[a,0],[a,HALF-r],[a+.012,HALF-.012],[a+r,HALF],[b-r,HALF],[b-.012,HALF-.012],[b,HALF-r],[b,0]];line(bonnet,dense(edge,.08).map(([d,x])=>[d+(d<.7?-.006:.006),x+(x>HALF-.05?.006:0)]),.0120,ink,satin,.005);}
   if(hi)line(bonnet,dense([[4.300,0],[4.300,.600],[4.340,.636],[5.150,.612]],.14),.0050,shut,seal,.003);
   if(close)rod([[.28,1.106,1.860],[.34,1.150,1.960],[.06,1.190,2.030]],.0050,ink,satin,5);
   // ---- flank: door, handle, the plated skirt with eight stubs along it ----
   if(hi)line(side,dense(SEAM,close?.14:.20),.0050,shut,seal,.004);
   blob(side,[[2.930,.955,.978],[2.944,.950,.983],[3.070,.950,.983],[3.084,.955,.978]],...chrome,.012,{n:8,across:3,r0:.010,r1:.010});
   g.loft([[1.480,.150,.270,.420],[1.500,.176,.258,.436],[3.500,.176,.258,.436],[3.520,.150,.270,.420]].map(([d,w,b,t])=>({x:.846,z:dz(d),w,bot:b,top:t,e:6})),{seg:close?16:hi?8:5,sub:1,c:steel,m:CHROME});
   if(hi)for(let j=0;j<8;j++){const d=1.860+j*.180;rod([[.925,.372,d-.050],[.948,.352,d-.010],[.950,.316,d+.040],[.934,.290,d+.070]],.0190,...chrome,hero?9:close?6:4);if(hero)drum([.937,.296,d+.064],'x',[[.016,.004],[.0005,.006]],deep,satin,8);}
   if(hi){rod([[.800,1.080,2.000],[.880,1.094,1.985],[.935,1.120,1.970]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.955+v),x:.945,w:.110*k,top:1.136+.040*k,bot:1.136-.040*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
  });
  if(!far){
   box(0,.415,2.660,1.40,.030,2.00,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.036,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.014,.0010],[R-.016,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.760,stern(0,.760,.020)[2],1,'SWEET 09',[.012,.012,.013],[.86,.86,.84],.270,.080);
 },
 };
}

export function openers09i(kit,api){
 return {
 // The long lid turns up at the cowl and leaves the eight and its trumpets standing in the bay.
 sugarcad:coupeBay(kit,api,{LID,EDGE,half:.560,high:1.026,lip:9,D:.020,Y:.050,start:.076,shelf:-.030,floor:.420,plant:ctx=>tower10(kit)({...ctx,twin:f=>kit.pair(ctx.g,f)},MILL)}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES09I,wheels:WHEELS09I,features:features09i,openers:openers09i};
