// Muscle cars, drag racers and customs of the 100% series on the hand-drawn bodies that the garage has for the same cars or their nearest
// relations: the Barracudas of 1970, closed and open, four racers whose whole shell tips up, King Kuda, the Impala of 1965, the open Mustang of the same year, the custom Nomads
// and the Fury of 1957. From photographs of the castings; no scans, no third-party meshes, no marks.
import {donor as pony70} from './road14l.js?v=4';
import {pack as fish67} from './road18g.js?v=2';
import {pack as low64} from './road24d.js?v=2';
import {pack as pony65} from './road08h.js?v=3';
import {trifive} from './roadrlc-tri.js?v=5';
import {pack as tipper} from './road06e.js?v=3';
import {pack as tipper77} from './road14g.js?v=3';
import {lin} from './mesh.js?v=5';
import {clubTools} from './roadclub.js?v=5';
import {alike,recoat,slotted} from './road100-fine.js?v=1';
import {donorPack,inside} from './road100-donor.js?v=3';
import {mix,smooth,unit,bump,INK,DEEP,seats,redLine,lip,hump,five,onLid} from './road100-trim.js?v=1';
import {coupeBay} from './road13.js?v=5';
import {shapeFury,partsFury,bayFury,HINGEF} from './roadfins57.js?v=1';
import {all,within,strip,dye} from './road100-fine-9.js?v=3';
import {opened} from './road100-open.js?v=1';

const shop=(ctx,kit)=>clubTools(kit).shop(ctx),SATIN=[.42,.1,.35],any=(...f)=>(p,c,kit)=>f.some(q=>q(p,c,kit));
const bright=(p,c,kit)=>c[3]===kit.CHROME[0]&&c[5]>.5;

// ==== the Barracuda of 1970: one lamp a side, the mouth parted by a post, a short lamp at each end of a black tail panel ====
const whiteWall=(p,c)=>alike(c.slice(0,3),[.80,.80,.78])&&p.every(([x,y])=>x>.60&&y<.72);
const lamps70=any(whiteWall,inside([.460,.632,.535,.702,-.4,.45]),(p,c)=>p.every(([x,y,d])=>d>4.6&&y>.632&&y<.752&&x<.860)&&!alike(c.slice(0,3),[.010,.011,.013]),(p)=>p.every(([x,y,d])=>x<.23&&x>.07&&d>.85&&d<.93&&y>.84));
const face70=({gill,pipe,scoop,rocker}={})=>(ctx,kit)=>{
 const {prow,stern,blob,side,line,twin,hero,close,hi,far,paint,PAINT,dz}=ctx,{LIGHT,LENS,C,CHROME,steel,range,grille,seal}=kit,satin=C(...SATIN),{rod,drum}=shop(ctx,kit);
 twin(()=>{
  blob(prow,[[-.02,.544,.694],[.030,.544,.694],[.046,.556,.684]],paint,PAINT,.012,{n:5,across:4,r0:0,r1:.010});
  if(hi)blob(prow,[[.075,.566,.672],[.090,.560,.678],[.600,.560,.678],[.615,.570,.668]],DEEP,grille,.012,{n:close?8:5,across:3,r0:.010,r1:.010,rim:[.006,lin('#b4262a'),satin,.015]});
  if(hi)for(let j=0;j<(close?5:3);j++){const y=mix(.580,.660,j/(close?4:2));line(prow,[[.095,y],[.350,y],[.596,y]],.0034,[.10,.105,.112],satin,.018);}
  blob(stern,[[.430,.652,.730],[.444,.642,.740],[.800,.642,.740],[.830,.654,.730]],lin('#b3201c'),LIGHT,.010,{n:close?10:4,across:close?5:3,r0:.012,r1:.016,rim:!hi?null:[.006,steel,CHROME,.015]});
  if(hi)blob(stern,[[.560,.662,.720],[.566,.658,.724],[.640,.658,.724],[.646,.662,.720]],lin('#dfe2e2'),LENS,.017,{n:4,across:3,r0:.006,r1:.006});
  if(hi)blob(stern,[[-.02,.640,.742],[.190,.640,.742],[.210,.650,.732]],INK,satin,.008,{n:4,across:2,r0:0,r1:.006});
  // (a gilled plate along the sill, bright or black)
  if(gill&&hi)for(let j=0;j<(close?18:9);j++){const d=1.450+j*(close?.108:.216);line(side,[[d,.292],[d,.352]],close?.0100:.018,...gill(kit),.004);}
  if(rocker&&hi)line(side,range(close?12:6,t=>[mix(1.430,3.300,t),.268]),.0200,...rocker(kit),.005);
  // (the pipe of the one with the bars leaves under the door and ends before the rear wheel)
  if(pipe&&hi){rod([[.780,.250,2.560],[.930,.235,2.720],[.965,.232,2.860],[.970,.230,3.260]],.036,INK,satin,close?9:6);if(close)drum([.970,.230,3.262],'z',[[.0005,-.010],[.030,-.008],[.036,.002],[.038,.004]],DEEP,seal,10);}
 });
 if(scoop&&!far){/* a one-piece scoop over the engine */hump(.740,1.420,.255,.060,{c:INK,m:SATIN,k:1.04})(ctx,kit);}
 void rod;void dz;void hero;
};
const plain=kit=>[kit.steel,kit.CHROME],shaker=(ctx,kit)=>{hump(.800,1.330,.190,.088,{c:INK,m:SATIN,k:.96})(ctx,kit);if(ctx.close)ctx.twin(()=>ctx.line(ctx.bonnet,[[.790,.215],[1.330,.215],[1.350,.180],[1.352,0]],.0055,DEEP,kit.seal,.003));};
const calm70={bonnet:(d,x,{yc,yh,f})=>yc+(yh-yc)*f*f+.010*(1-smooth((d-1.42)/.09))*smooth((d-.10)/.40)*(1-smooth((x-.30)/.10))};
const ragtop70=opened(pony70,'challenger70',{foot:[1.700,.740],top:[2.170,.590,1.238],bow:.090,pit:[1.990,3.640],half:.690,seat:2.700,bench:3.520,x:.370,trim:['#1a1b1d','#17181a','#111214'],shape:{...calm70}});

// ==== King Kuda: three ribs on the lid, a small wing in the car's own colour, white spokes ====
const tongues=(p,c)=>p.every(([x,y,d])=>x>.07&&x<.27&&d>.32&&d<1.14&&y>.80);
const kuda=(ctx,kit)=>{for(const x of [0,.300])hump(.260,1.180,.030,.014,{x,k:1.0})(ctx,kit);};

// ==== the Impala of 1965: open wheels at the back, bright trim where the donor's is gilt, no show chassis ====
const wide64=low64.shapes.impala,GILT=[.66,.40,.05];
const wheels64=p=>p.every(([x,y,d])=>x>.60&&(Math.hypot(d-.730,y-.29)<.315||Math.hypot(d-3.753,y-.29)<.315)),under64=p=>p.every(([x,y,d])=>x<.735&&y<.62&&d>.10&&d<5.05);
const silver64=(ctx,kit)=>{recoat(ctx,0,(p,c)=>alike(c,GILT),kit.steel,kit.CHROME);recoat(ctx,0,(p,c)=>alike(c,[.86,.42,.03])&&p[1]>.44&&p[2]<.5,lin('#e3e6e6'),kit.LENS);recoat(ctx,0,(p,c)=>alike(c,[.92,.62,.12]),lin('#f4f5f4'),kit.LENS);recoat(ctx,0,(p,c,m)=>m[0]===kit.GLASS[0],lin('#1f5a56'),kit.GLASS);};

// ==== the open Mustang ====
const ragtop65=opened(pony65,'mustang65',{foot:[1.590,.690],top:[1.985,.585,1.262],bow:.090,pit:[1.790,3.290],half:.660,seat:2.500,bench:3.190,x:.340,trim:['#1b1c1e','#17181a','#111214'],cover:'#e9e7df'});
const sill65=(ctx,kit)=>{const {line,side,twin,hi,close}=ctx;if(hi)twin(()=>line(side,kit.range(close?10:5,t=>[mix(1.230,3.220,t),.246]),.0170,kit.steel,kit.CHROME,.005));};

const dark=seats('#1b1c1e','#2a2b2e'),cream=seats('#e9e3d3','#cfc7b4');
const injector=(d,h=.150)=>(ctx,kit)=>{const {g,bonnet,dz,hero,close,hi,far}=ctx,{C,CHROME,range,grid}=kit,y=bonnet(d,0)[1];
 g.loft([[-.150,.80,.020,.80],[-.140,1,.010,.92],[-.02,1.04,.006,1.05],[.10,.96,.006,1],[.17,.62,.010,.72],[.195,.20,.020,.40]].map(([o,k,b,t])=>({z:dz(d+o),x:0,w:.330*k,bot:y+Math.max(-.004,b-.03),top:y+t*h,e:3.0})),{seg:far?8:hero?22:close?16:12,sub:1,c:lin('#d9dbda'),m:CHROME});
 if(hi)for(const x of [-.086,0,.086])grid(g,range(close?14:7,t=>[.0005,.034].map(r=>[x+r*Math.cos(t*2*Math.PI),y+.070+r*Math.sin(t*2*Math.PI),dz(d-.154)])),INK,C(...SATIN),true);};

// ==== the racers: what is added to the shell tips up with it, and black tyres carry no line ====
// (where the donor's plate was cut out of the dark panel)
const patch=(ctx,kit)=>{if(ctx.hi)ctx.twin(()=>ctx.blob(ctx.stern,[[-.02,.696,.796],[.170,.696,.796],[.190,.702,.790]],INK,kit.C(...SATIN),.008,{n:4,across:2,r0:0,r1:.004}));};
const whole=ctx=>{ctx.frame=ctx.g.i.length;};
const thinLine=(p,c)=>alike(c.slice(0,3),[.70,.018,.022])||alike(c.slice(0,3),[.62,.62,.60]);
// the long nose of the Top Fuel car wears no white band; its own painted fin goes for a black blade between two riveted plates
const fin77=(p,c,kit)=>c[3]!==kit.GLASS[0]&&p.every(([x,y,d])=>d>3.97&&y>.835);
const plates=(ctx,kit)=>{const {g,twin,hero,close,hi,dz,bonnet}=ctx,{C,range,grid,METAL,steel}=kit,m=C(.34,.10,.55),{drum}=shop(ctx,kit),n=hero?24:close?14:hi?8:4;
 recoat(ctx,0,(p,c)=>alike(c,[.80,.80,.78])&&p[2]<.7&&p[1]<.45,ctx.paint,ctx.PAINT);
 const X=.815,top=t=>{const d=mix(3.930,4.900,t);return [d,mix(.930,1.352,smooth(t/.50))-.050*smooth((t-.86)/.14)];},foot=d=>bonnet(Math.min(d,4.60),.760)[1]-.030;
 twin(()=>{const row=(x)=>range(n,t=>{const [d,y]=top(t),f=foot(d);return [0,.5,1].map(k=>[x,mix(f,Math.max(f+.004,y),k),dz(d)]);});const a=row(X+.012),b=row(X-.012);
  grid(g,a,INK,m,true);grid(g,b,INK,m);grid(g,a.map((r,i)=>[r[2],b[i][2]]),INK,m,true);grid(g,[0,1,2].map(j=>[a.at(-1)[j],b.at(-1)[j]]),INK,m);
  if(close)for(let j=0;j<(hero?12:7);j++){const [d,y]=top(.24+.70*j/(hero?11:6));drum([X+.012,y-.030,d],'x',[[.0095,-.002],[.008,.004],[.0005,.006]],steel,METAL,hero?8:6);}
  const s=[[4.470,1.150],[4.480,1.166],[4.640,1.196],[4.840,1.262],[4.846,1.252],[4.640,1.176],[4.480,1.140],[4.470,1.150]];grid(g,range(hi?3:1,t=>s.map(([d,y])=>[X*t,y,dz(d)])),INK,m,true);
  if(hi)grid(g,range(1,t=>[[4.836,1.262],[4.846,1.292],[4.852,1.262]].map(([d,y])=>[X*t,y,dz(d)])),INK,m,true);});};
// the casting rests on one black wheelie bar in the middle
const oneBar=(ctx,kit)=>{const {g,dz}=ctx,{C,range}=kit;strip((p,c)=>p.every(([x,y,d])=>x>.055&&x<.245&&d>3.82&&y<.52))(ctx,kit);const c=lin('#161719'),m=C(...SATIN),{drum}=shop(ctx,kit);
 for(const [a,b] of [[.330,.120],[.470,.140]])g.tube(range(5,t=>[0,mix(a,b,t),dz(mix(3.92,4.930,t))]),.020,.020,{sides:ctx.close?8:5,c,m,up:[1,0,0]});drum([0,.094,4.950],'x',[[.0005,-.030],[.070,-.030],[.084,-.018],[.084,.018],[.070,.030],[.0005,.030]],c,m,ctx.close?18:8);};
const bar77={after:(ctx,kit)=>{if(!ctx.hero)oneBar(ctx,kit);},bay:oneBar};

const LESS=[[0,.05,.12,.22,.34,.47,.60,.73,.86,1],[0,.09,.21,.37,.55,.73,.88,1]];
// (the Fury's bonnet opens, not its doors)
// (the red one on the shell of roadfins57.js)
const gilded=(ctx,{C,CHROME,steel})=>{const G=lin('#a9864a'),m=C(.34,.55,.35);recoat(ctx,0,([x,y,d],c)=>alike(c,[.80,.81,.83])&&(y<.790||d>4.690)&&y>.50&&x>.80,G,m);recoat(ctx,0,([x,y,d],c)=>d<.16&&x<.55&&y>.569&&y<.700&&alike(c,steel),G,CHROME);};
const fury57={shapes:{fury57:shapeFury},wheels:{},features:kit=>({fury57:ctx=>partsFury(ctx,kit)}),openers:(kit,api)=>({fury57:bayFury(kit,api)})};
// (the castings carry no tail lamps: the panels are plain)
const blind=(ctx,kit)=>recoat(ctx,0,(p,c,m)=>m[0]===kit.LIGHT[0],lin('#1b1c1f'),kit.C(...SATIN));

// the custom estate of 1957: a smooth roof in the car's colour, one leaning post behind the door, a line that runs into the panel of the hind wing
const wagon57=trifive('wagon57',{year:57,estate:true,length:5,front:.75,plain:true,ribs:false,posts:[[2.960,2.780,.036]],r:[.384,.420],wheel:{...five,width:.0400,lip:.034,dish:.030},
 trim:(t,{Y,D,trim,silver})=>trim([[.20,.812],[1.4,.806],[2.0,.800],[2.70,.788]].map(([d,y])=>[D(d),Y(y)]),.0110,silver)});
export const pack=donorPack([
 {pack:tipper,car:'barracudafc',shape:{well:.495},drop:thinLine,after:all(patch,whole),cars:{'100-snake-17824':{open:true},'hundred-54511':{open:true},'100-54543':{open:true,after:blind}}},
 {pack:tipper77,car:'firebirdfc',shape:{well:.495},drop:any(thinLine,fin77),cars:{'100-54533':{open:true,after:all(plates,blind,whole,bar77.after),bay:bar77.bay}}},
 {pack:pony70,car:'challenger70',drop:lamps70,shape:{...calm70},cars:{
  '100-56583-green':{wheel:slotted,shape:{...dark,cabin:{paint:'#141517'}},after:face70({pipe:true,scoop:true})},
  '100-56583-yellow':{wheel:slotted,shape:{...dark,cabin:{paint:'#141517'}},after:face70({pipe:true,scoop:true})},
  '100-85626':{wheel:slotted,shape:{...cream,cabin:{paint:'#2a1a20'}},after:face70({gill:plain,rocker:plain})}}},
 {pack:ragtop70,car:'challenger70',drop:any(lamps70,(p,c,kit)=>bright(p,c,kit)&&inside([.80,1.1,.23,.30,1.38,3.42])(p)),wheel:slotted,after:all(face70({rocker:plain,gill:kit=>[INK,kit.C(...SATIN)]}),shaker),cars:{'100-b2278-blue':{},'100-b2278-magenta':{}}},
 {pack:fish67,car:'barracuda',drop:any(redLine,tongues),cars:{'100-20282-gold':{open:true,wheel:{...five,tone:'#e9e8e2',cap:'#e9e8e2'},shape:{...dark,columns:13},after:all(kuda,lip(4.560,4.830,.700,.060))}}},
 {pack:low64,car:'impala',wheel:slotted,shape:{arches:[wide64.arches[0],[.345,-.060,0,1]],sideWidth:(d,y,{w})=>w-.010+.009*bump(y-.668,.040)-.007*bump(y-.560,.075)+.004*bump(y-.380,.09)-.034*smooth((.260-y)/.14),cabin:{paint:undefined}},
  drop:any(wheels64,under64),after:silver64,cars:{'100-b2271-purple':{shape:seats('#e8e4da','#cfcabd')},'100-b2271-white':{shape:dark}}},
 {pack:ragtop65,car:'mustang65',wheel:slotted,after:sill65,cars:{'100-56589-black':{open:true},'100-56589-silver':{open:true}}},
 {pack:wagon57,car:'wagon57',cars:{'100-24553-custom':{shape:cream},'100-29697-nomad-black':{shape:dark},'100-29697-nomad-aqua':{shape:cream}}},
 {pack:fury57,car:'fury57',shape:{cabin:{paint:'#f3f0ea'}},wheel:{...slotted,tone:'#d9dbda',cap:'#dfe0de'},cars:{'100-54663-fury':{open:true,...onLid(injector(.830,.130),HINGEF)}}},
 // (the dark one: gold between the bright lines of its moulding and on the ends of its fins, gold bars in its grille)
 {pack:fury57,car:'fury57',shape:{...seats('#cdb48a','#e4d8bd'),arches:[[.362,-.075,.03,.97],[.398,-.036,.02,.98]]},wheel:{...slotted,tone:'#d9dbda',cap:'#dfe0de'},after:gilded,cars:{'100-fury-16452':{open:true,...onLid(injector(.830,.130),HINGEF)}}},
]);
void unit;void within;void strip;void dye;
