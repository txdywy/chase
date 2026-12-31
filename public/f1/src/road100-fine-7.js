// Twelve Cadillacs of the 100% series on the hand-drawn bodies that the garage has for the same cars: the coupes and the open car of 1959,
// the long estate with wooden sides made from it, the coupe and the long coach of 1963. From photographs of the castings; no scans, no
// third-party meshes, no marks.
import {pack as open59} from './road09q.js?v=2';
import {pack as deville63} from './road07i.js?v=1';
import {pack as coach63} from './road07h.js?v=1';
import {lin} from './mesh.js?v=5';
import {clubTools} from './roadclub.js?v=5';
import {coupeBay} from './road13.js?v=4';
import {alike,recoat} from './road100-fine.js?v=1';
import {donorPack} from './road100-donor.js?v=2';
import {stretched} from './road100-shift.js?v=1';
import {mix,smooth,unit,seats,redLine,iron} from './road100-trim.js?v=1';

const all=(...f)=>(...a)=>{for(const g of f)g(...a);},any=(...f)=>(...a)=>f.some(g=>g(...a));
const FEW=[[0,.04,.10,.17,.26,.38,.52,.66,.80,.92,1],[0,.10,.24,.44,.68,.88,1]];
const ink=(...list)=>(p,c)=>list.some(q=>alike(c.slice(0,3),q));
const white=seats('#eeebe2','#d9d5ca'),black=seats('#1c1d1f','#2b2c2f'),red=seats('#8a1c24','#64141a'),grey=seats('#b9b8b4','#8f8f8d');

// ---- 1959, closed: the open car without its cockpit, under a thin roof and a broad glass behind ----
const inside59=(from,to)=>p=>p.every(([x,y,d])=>y>.32&&x<.885&&d>from&&d<to);
const shape59={lid:undefined,cuts:FEW,columns:14,fan:20,
 roof:[[1.520,1.010],[1.660,1.112],[1.820,1.218],[1.960,1.300],[2.070,1.342],[2.400,1.368],[2.900,1.374],[3.300,1.362],[3.450,1.336],[3.560,1.288],[3.700,1.206],[3.860,1.106],[4.010,1.010],[4.100,.965]],
 cabin:{open:undefined,a:1.470,b:2.010,c:3.440,d:4.130,base:.805,roof:.675,door:2.960,quarter:3.440,drop:.110,crown:.040,round:.090,blend:.18,margin:[.945,.940],trim:.010,header:.055,pillarless:true,frit:.970}};
// A bright band along [distance, height] on the side glass; T: the height just under the rail.
const onGlass=(ctx,drop)=>{const {pane,rail,line}=ctx,P=(d,y,l=0)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-drop;return {P,T,band:(L,w,c,m,l=.008)=>line(P,L,w,c,m,l)};};
const glass59=(ctx,kit)=>{
 const {CHROME,steel,range}=kit,{g,twin,close,hi,far,screen}=ctx,B=.992;
 twin(()=>{const {T,band}=onGlass(ctx,.032),run=(a,b,n)=>range(n,t=>{const d=mix(a,b,t);return [d,T(d)];});
  band([[1.700,B],[1.800,1.095],[1.920,1.190],[2.030,T(2.03)-.010],...run(2.12,3.36,close?9:3),[3.470,T(3.47)-.006],[3.560,1.180],[3.640,1.090],[3.680,B],[3.000,B],[2.300,B],[1.700,B]],hi?.0120:.018,steel,CHROME);
  if(hi)band([[2.180,B],[2.110,T(2.11)]],.0085,steel,CHROME);if(hi)band([[2.985,B],[2.960,T(2.96)]],.0070,steel,CHROME);
  if(far)return;
  // a slim edge all round both screens
  if(hi)for(const k of [0,2]){const e=k?.962:.968,p=[...range(close?8:4,t=>[mix(.03,.97,t),e]),...range(close?8:4,t=>[k?.03:.985,mix(e,0,t)])].map(([t,u])=>{const q=screen(k,t,u);return [q[0]+.002,q[1]+.005,q[2]];});g.tube(p,.0060,.0050,{sides:4,c:steel,m:CHROME});}
 });
};
const sill59=(ctx,{CHROME,steel})=>{const {twin,line,side,hi}=ctx;if(hi)twin(()=>{for(const y of [.322,.346])line(side,[[1.36,y],[2.40,y],[3.60,y]],.0100,steel,CHROME,.006);});};

// ---- 1959, open: a white cockpit and a white cover, no rose ----
const paleCockpit=(ctx,{C})=>{for(const [c,to] of [[[.016,.016,.018],'#ebe7dd'],[[.74,.40,.38],'#cfcac0']])recoat(ctx,0,(p,q)=>alike(q,c),lin(to),C(.46,.03,.16));};

// ---- 1959, the estate: the same car .40 longer between the wheels, a long house of glass between the fins, two boards that look out behind ----
const GROW=.400,F=d=>d+GROW*unit((d-1.95)/1.75),I=d=>d<1.95?d:d>4.10?d-GROW:1.95+(d-1.95)*1.75/(1.75+GROW);
const S9=open59.shapes.eldo59,length59=S9.length+GROW;
const long59={...S9,length:length59,cuts:FEW,columns:14,fan:20,lid:undefined,
 body:S9.body.map(([d,...r])=>[F(d),...r]),shoulderAt:d=>S9.shoulderAt(I(d)),
 bonnet:(d,...r)=>S9.bonnet(I(d),...r),sideWidth:(d,...r)=>S9.sideWidth(I(d),...r),hem:(d,o)=>S9.hem(I(d),o),floor:d=>S9.floor(I(d)),
 roof:[[1.500,1.000],[1.600,1.066],[1.700,1.141],[1.800,1.217],[1.900,1.282],[2.000,1.322],[2.160,1.354],[2.500,1.383],[3.200,1.415],[4.200,1.425],[4.800,1.417],[5.140,1.392],[5.300,1.352],[5.400,1.282],[5.520,1.149],[5.640,1.025],[5.700,.960]],
 cabin:{a:1.430,b:1.930,c:5.290,d:5.720,base:.800,roof:.700,door:2.900,quarter:5.050,drop:.070,crown:.110,round:.150,blend:.22,margin:[.935,.930],wrap:2.050,wrapBack:5.090,trim:.010,header:.050,pillarless:true,frit:.960,pull:[.290,.150,-.250,-.060]}};
const LID59=1.370,EDGE59=d=>mix(.660,.715,unit((d-.10)/1.2));
const estate={shapes:{eldo59:long59},wheels:open59.wheels,features:kit=>({eldo59:stretched(open59.features(kit).eldo59,GROW,F)}),
 openers:(kit,api)=>({eldo59:coupeBay(kit,api,{LID:LID59,EDGE:EDGE59,half:.640,high:.936,lip:9,D:.020,Y:.005,start:.122,shelf:-.050})})};
const WOOD=lin('#e6cb95');
// (the seam of the open car's door, behind which the second pair of doors begins here)
const oldDoor=(p,c,kit)=>alike(c.slice(3),kit.seal)&&p.every(([x,y,d])=>x>.88&&y>.24&&y<.95&&d>2.96&&d<3.86);
const house=(ctx,kit)=>{
 const {range,C,steel,CHROME}=kit,{g,dz,hero,close,hi,far,twin,side,screen}=ctx,oak=C(.40,.03,.30),B=.985;
 twin(()=>{const {P,T,band}=onGlass(ctx,.052),run=(a,b,n)=>range(n,t=>{const d=mix(a,b,t);return [d,T(d)];}),w=hi?.0170:.024;
  // three windows a side, each in a frame of pale wood: two upright, the last drawn out to a point behind
  for(const [a,b] of [[2.130,2.830],[2.950,3.870]])band([[a,B],[a,T(a)-.02],[a+.02,T(a+.02)],...run(a+.06,b-.05,hero?6:close?3:2),[b-.02,T(b-.02)],[b,T(b)-.02],[b,B+.02],[b-.02,B],[(a+b)/2,B],[a,B]],w,WOOD,oak,.009);
  band([[3.980,B],[3.980,T(3.98)-.02],[4.000,T(4)],...run(4.05,4.760,hero?6:close?3:2),[4.880,T(4.88)-.014],[4.975,T(4.97)-.070],[4.930,1.150],[4.870,B+.05],[4.840,B+.02],[4.500,B-.004],[3.980,B]],w,WOOD,oak,.009);
  // (the car's own paint between the frames, and over the corner where the glass of the screen stops)
  if(!far)for(const [a,b] of [[2.848,2.932],[3.888,3.962]])kit.grid(g,range(hero?5:2,t=>[a,b].map(d=>P(d,mix(B-.03,T(d)+.030,t),.0075))),ctx.paint,ctx.PAINT,false);
  // the bright post of the screen, upright with a kick at its foot; the slanted one of the tail, that the glass runs on past
  const tube=(L,r)=>g.tube(L.map(([d,y])=>P(d,y,.010)),r,r*.6,{sides:close?6:4,c:steel,m:CHROME,up:[1,0,0]});
  tube([[1.930,.950],[1.950,1.010],[2.020,1.090],[2.045,1.180],[2.050,T(2.05)+.030]],.020);
  tube([[4.880,.960],[4.930,1.070],[4.985,1.190],[5.030,T(5.03)-.020],[5.046,T(5.04)+.030]],.022);
  if(!close)return;
  g.tube(range(hero?8:4,t=>{const p=screen(0,mix(.02,1,t),.965);return [p[0],p[1]+.005,p[2]];}),.012,.008,{sides:4,c:steel,m:CHROME});
  if(hero)g.tube(range(8,t=>{const p=screen(2,mix(.02,1,t),.965);return [p[0],p[1]+.005,p[2]];}),.012,.008,{sides:4,c:steel,m:CHROME});
  for(const d of [2.894,3.917])ctx.line(side,[[d,.940],[d,.392],[d-.030,.310]],.0050,ctx.paint.map(v=>v*.14),kit.seal,.004);
 });
};
const boards=(ctx,kit)=>{
 const {C,enamel}=kit,{g,dz,hero,close,hi}=ctx;
 for(const [x,y,c,s] of [[-.215,1.045,'#bd3433','#f3e9dc'],[.205,1.105,'#45293b','#e9e2ee']]){
  const L=[[3.55,.16],[3.62,.60],[3.90,.90],[4.60,1],[5.40,.92],[5.86,.64],[6.02,.36],[6.075,.08]].filter((_,i)=>hero||i%2===0||i===7),up=d=>.05*smooth((d-5.3)/.8);
  g.loft(L.map(([d,k])=>({x,z:dz(d),w:.400*k,bot:y+up(d)-.026*Math.sqrt(k),top:y+up(d)+.026*Math.sqrt(k),e:2.6})),{seg:hero?18:close?7:6,sub:hero?2:1,c:lin(c),m:C(.12,.05,.95)});
  if(hero)g.loft(L.slice(1,-1).map(([d,k])=>({x,z:dz(d),w:.026,bot:y+up(d),top:y+up(d)+.026*Math.sqrt(k)+.003,e:3})),{seg:6,sub:1,c:lin(s),m:enamel});
 }
};

// (black tyres and a plated tow hitch, for the one that pulls a trailer)
const tyre=(p,c)=>alike(c.slice(0,3),[.80,.80,.77])&&p.every(([,y])=>y<.72);
const hitch=(ctx,{CHROME,steel})=>{const {g,dz,hi,close}=ctx;if(!hi)return;g.tube([[0,.31,dz(5.76)],[0,.31,dz(6.02)],[0,.33,dz(6.07)]],.032,.022,{sides:close?8:5,c:steel,m:CHROME});g.lathe([0,.345,dz(6.07)],[[.0005,.075],[.030,.060],[.036,.036],[.028,.012],[.020,0],[.020,-.02]],{segs:close?14:7,c:steel,m:CHROME});};

// ---- 1963, the coach: curtains, dancers and the bar of bone go; plated posts, a plated S on the quarter, ribs under it ----
const IVORY=[.78,.76,.70],BONE=[.82,.80,.73];
const curtains=ink([.115,.018,.240],[.80,.78,.70],[.030,.004,.060],BONE);
const quarter63=({glass,lamps,words,plain}={})=>(ctx,kit)=>{
 const {CHROME,steel,range,GLASS,enamel}=kit,{g,twin,hero,close,hi,side}=ctx,{letters}=clubTools(kit);
 recoat(ctx,0,(p,c)=>alike(c,IVORY),steel,CHROME);
 if(glass)recoat(ctx,0,(p,c,m)=>m[0]===GLASS[0],lin(glass),[GLASS[0],GLASS[1],.95,...GLASS.slice(3)]);
 if(lamps)recoat(ctx,0,([x,y,d],c)=>d<.10&&y>.70&&y<.90&&alike(c,[.80,.83,.86]),lin(lamps),kit.LENS);
 twin(()=>{
  const {P,band}=onGlass(ctx,.05);
  // the S: it curls at both ends and swells in the middle
  const n=hero?24:close?13:hi?10:6,S=t=>{const a=t*2-1,q=plain?.62:1;return [5.130+.400*Math.sign(a)*Math.abs(a)**.95-.05*Math.sin(a*Math.PI)*q,1.345-.085*q*Math.sin(a*Math.PI*.98)-.075*a];};
  g.tube(range(n,t=>{const [d,y]=S(t);return P(d,y,.022);}),.020,.014,{sides:hero?8:hi?5:4,c:steel,m:CHROME,up:[1,0,0]});
  if(hi)for(const e of [0,1]){const [d,y]=S(e),o=P(d,y,.022);g.loft([[-1,.1],[-.7,.72],[0,1],[.7,.72],[1,.1]].map(([a,k])=>({x:o[0],z:o[2]+a*.036,w:.040*k,top:o[1]+.036*k,bot:o[1]-.036*k,e:2.1})),{seg:hero?12:7,sub:1,c:steel,m:CHROME});}
  if(!plain)for(let j=0;j<(hi?4:1);j++)band(range(hero?6:3,t=>[mix(4.470,5.780-.02*j,t),1.072+j*.024]),hi?.0078:.040,steel,CHROME,.012);
  if(hi)line2(ctx,side,range(close?7:3,t=>[mix(.34,6.06,t),.868]),.0085,steel,CHROME);
  if(hi)for(const y of [.340,.372])line2(ctx,side,[[1.420,y],[2.9,y],[4.300,y]],.0085,steel,CHROME);
 });
 if(hi&&words){const {pane}=ctx;for(const s of [-1,1]){const at=(u,y,l=0)=>{const p=pane(3.700-s*u,y);return [(p[0]+.012+l)*s,p[1],p[2]];};words.forEach((t,j)=>letters(g,at,t,0,1.330-j*.105,j?.62:.70,.066,lin('#e9ebe6'),enamel,{pen:.16,lift:.002}));}}
};
const line2=(ctx,f,L,w,c,m)=>ctx.line(f,L,w,c,m,.005);
// (broad whitewalls)
const walls=(ctx,kit,{hoop})=>{for(const k of [0,1]){const R=k?ctx.G.rR:ctx.G.rF;hoop(ctx,k,[[R-.030,.0010],[R-.034,.0060],[R-.094,.0060],[R-.100,.0010]],[.80,.80,.77],kit.enamel,ctx.hero?32:ctx.close?18:12);}};
const wire63={count:16,width:.0030,lip:.020,twist:0,dish:.012,lace:1,polished:true,cap:'#d9dcdf',taper:undefined,caliper:undefined};

export const pack=donorPack([
 {pack:open59,car:'eldo59',wheel:{count:18},shape:shape59,drop:inside59(1.475,4.265),bay:iron,cars:{
  '100-27835-cad59-hardtop':{open:true,shape:red,after:glass59},'100-29699-cad-black':{open:true,shape:red,after:glass59},'100-29699-cad-purple':{open:true,shape:grey,after:all(glass59,sill59)},'100-m3687':{open:true,shape:white,after:all(glass59,sill59)}}},
 {pack:open59,car:'eldo59',wheel:{count:18},shape:{trimming:['#ebe7dd','#ebe7dd',true],cuts:FEW},drop:any(ink([.80,.36,.38]),redLine),after:paleCockpit,bay:iron,cars:{'100-27835-cad59-drop':{open:true}}},
 {pack:estate,car:'eldo59',wheel:{count:16},drop:any(inside59(1.475,4.70),oldDoor),after:house,bay:iron,cars:{'100-29216-eldorado-woody':{open:true,shape:seats('#24262b','#1c1d21'),drop:tyre,after:hitch},'100-24560':{open:true,shape:seats('#d9b27c','#b98f58'),after:boards},'100-20977-woodie':{open:true,shape:seats('#e2e0cf','#c9c6b2'),after:boards}}},
 {pack:deville63,car:'deville63',bay:iron,wheel:{taper:[.62,.80,1.06,1.40]},cars:{'100-54665-cad63':{open:true,shape:seats('#eeeae3','#dedad5')},'100-27835-cad63':{open:true,shape:seats('#3d2f63','#2b2148')}}},
 {pack:coach63,car:'coach63',shape:{cuts:FEW,columns:8,fan:18},drop:any(curtains,ink([.80,.79,.75])),bay:iron,wheel:wire63,after:walls,cars:{
  '100-20977-hearse':{shape:grey,after:quarter63({plain:true})},
  '100-29707-hearse-black':{open:true,shape:white,after:quarter63({glass:'#3a983d',lamps:'#e2c33a',words:['PHANTOM','COACHES']})},
  '100-29707-hearse-white':{open:true,shape:black,after:quarter63({glass:'#76706f',lamps:'#e2c33a',words:['PHANTOM','COACHES']})}}},
]);
