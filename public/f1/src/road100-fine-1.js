// Twenty-seven American cars of the fifties in the 100% series, on the hand-drawn bodies that the garage has for the same cars:
// the long Mercurys of 1951 and 1949, the Ford of 1949, the Chevrolets of 1955, 1956 and 1957 with their estates. Each in the trim of the
// casting: its wheels, side windows, bright strips and what stands on its bonnet. From photographs of the castings; no scans, no third-party
// meshes, no makers' marks.
import {pack as merc} from './road06b.js?v=1';
import {pack as box49} from './road02b.js?v=1';
import {trifive,bar55,wedge57} from './roadrlc-tri.js?v=1';
import {tower10} from './road10b.js?v=2';
import {alike} from './road100-fine.js?v=1';
import {donorPack,inside} from './road100-donor.js?v=2';

const mix=(a,b,t)=>a+(b-a)*t;
const turbine={count:12,width:.031,lip:.027,twist:0,dish:.014,polished:true,bright:true,hub:true,taper:[1.2,.96,1.08,1.25],tone:'#c9cdcf',cap:'#d6d9da'};
const seats=(a,b=a)=>({trimming:[a,b,true]});
const plated=(kit,c)=>alike(c.slice(3),kit.CHROME);

// ---- the parts that several castings share ----
// A plated blower through the bonnet: a low box with two mouths ahead, ribbed on top.
const blower=(d,w=.150,rise=.105)=>(ctx,{CHROME,METAL,lin,C})=>{
 const {g,hero,close,hi,far,bonnet,dz}=ctx,steel=lin('#dededb'),y=bonnet(d,0)[1],satin=C(.42,.1,.35);
 g.loft([[d-.200,.86,.30],[d-.190,.96,.96],[d-.150,1,1],[d+.150,1,1],[d+.185,.90,.80],[d+.200,.80,.30]].map(([v,k,t])=>({x:0,z:dz(v),w:w*2*k,top:y+rise*t,bot:y-.05-.17*(t===1),e:5})),{seg:far?8:hero?28:close?20:12,sub:1,c:steel,m:CHROME});
 if(!hi)return;
 for(const s of [-1,1])g.box(s*w*.46,y+rise*.56,dz(d-.196),w*.72,rise*.52,.014,[.010,.011,.013],satin);
 if(close)for(let j=0;j<7;j++)g.box(0,y+rise+.001,dz(d-.115+j*.040),w*1.80,.009,.012,steel,METAL);
};
// A post in the body's colour that parts the long side window in two, with a fine bright edge either side.
const post=(d0,d1,lean,foot,edges=true)=>(ctx,{range,grid,CHROME,steel})=>{
 const {g,paint,PAINT,pane,rail,twin,line,far,hi,close}=ctx,N=close?8:hi?5:3;
 const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.040;
 twin(()=>{grid(g,range(N,t=>[0,.02,.35,.65,.98,1].map((u,j)=>{const d=mix(d0,d1,u)-lean*t;return P(d,mix(foot-.03,T(d),t),j%5?.016:.004);})),paint,PAINT,false);
  if(!far&&edges)for(const d of [d0,d1])line(P,range(N,t=>[d-lean*t,mix(foot,T(d-lean),t)]),.0075,steel,CHROME,.016);});
};

// ---- 1949: no leaf on the flank; two windows a side, three bright teeth ahead of the covered wheel, a pipe along the sill ----
const plainMerc=(p,c,kit)=>plated(kit,c)&&(p.every(([x,y,d])=>x>.80&&y>.262&&y<.72&&d>1.14&&d<3.61)||inside([.90,2,1.0,1.2,1.5,1.8])(p));
const custom49=(ctx,kit)=>{
 post(2.800,3.030,.045,1.000)(ctx,kit);
 const {CHROME,steel}=kit,{hi,close,far,blob,side,twin,dz,g}=ctx;
 twin(()=>{const x=side(2.4,.24,0)[0];g.tube([[x-.10,.225,dz(1.34)],[x-.02,.205,dz(1.44)],[x-.01,.200,dz(1.60)],[x-.01,.200,dz(3.10)],[x,.206,dz(3.30)],[x+.035,.212,dz(3.44)]],.026,.026,{sides:close?12:hi?6:4,c:steel,m:CHROME});
  if(hi)for(const [d,y] of [[3.300,.545],[3.360,.465],[3.420,.385]])blob((u,v,l)=>side(u+(v-y)*.5,v,l),[[d-.045,y-.008,y+.008],[d-.030,y-.018,y+.018],[d+.030,y-.018,y+.018],[d+.045,y-.008,y+.008]],steel,CHROME,.022,{n:close?8:4,across:3,r0:.010,r1:.010});});
};

// ---- the Chevrolets of 1955 to 1957, on the shells of roadrlc-tri.js ----
const cowl=(ctx,{C})=>{ // a scoop in the car's own colour, open ahead
 const {g,paint,PAINT,hero,close,hi,far,bonnet,dz}=ctx,at=d=>bonnet(d,0)[1];
 g.loft([[.430,.80,.030],[.440,.96,.074],[.520,1,.086],[.760,.98,.078],[.960,.86,.040],[1.080,.60,.004]].map(([d,k,h])=>({x:0,z:dz(d),w:.330*k,top:at(d)+h,bot:at(d)-.03,e:3.4})),{seg:far?8:hero?28:close?20:12,sub:close?2:1,c:paint,m:PAINT});
 if(hi)g.box(0,at(.43)+.036,dz(.428),.250,.044,.010,[.010,.011,.013],C(.42,.1,.35));
};
// 1956, the plain sedan: a line along the whole flank that falls behind the slash
const line210=(t,{Y,D,trim,silver})=>{trim([[.30,.768],[1.0,.780],[2.0,.768],[2.95,.742],[3.6,.716],[4.2,.668],[4.6,.620],[4.88,.572]].map(([d,y])=>[D(d),Y(y)]),.0125,silver);trim([[2.985,.742],[3.045,.830],[3.090,.930]].map(([d,y])=>[D(d),Y(y)]),.0125,silver);};
// 1957, the plain sedan: a level line from the middle of the door, a slash behind the door, plated tips on the fins
const line150=(t,{Y,D,trim,chrome,sheet})=>{trim([[2.540,.788],[2.70,.788],[3.30,.786],[4.00,.782],[4.93,.776]].map(([d,y])=>[D(d),Y(y)]),.0150,chrome);trim([[2.950,.790],[2.985,.860],[3.050,.945]].map(([d,y])=>[D(d),Y(y)]),.0140,chrome);
 sheet(D(4.62),D(4.965),()=>Y(1.010),d=>Y(1.060),chrome,.007);};
const plain57={year:57,length:5,front:.75,plain:true};
const s57=trifive('s57',{...plain57,sedan:true,up:.040,r:[.412,.420],wheel:turbine,trim:line150});
const s56=trifive('s56',{year:56,length:5,front:.75,sedan:true,up:.040,r:[.404,.406],wheel:turbine,trim:line210});
const s55=trifive('s55',{year:55,length:4.7,front:.79,sedan:true,up:.060,r:[.410,.424],wheel:turbine});
const b55=trifive('b55',{year:55,length:4.7,front:.79,up:.060,r:[.410,.424],wheel:turbine,trim:bar55});
const SPOKES={polished:true,count:5,width:.0340,lip:.034,twist:0,dish:.030,taper:[1.0,.92,.95,1.30],caliper:'#1c1d20',cap:'#e0e3e6'};
const e57=trifive('e57',{year:57,estate:true,length:5,front:.75,r:[.392,.400],wheel:SPOKES,trim:wedge57});
// (along each sill a plated pipe, on the raised estate of 1955)
const sills=t=>{const {rod,chrome,close,hi,twin}=t;twin(()=>rod([[.780,.330,1.330],[.860,.300,1.400],[.880,.296,1.480],[.880,.296,3.080],[.860,.300,3.160]],.040,...chrome,close?12:hi?8:5));};
const e55=trifive('e55',{year:55,estate:true,length:4.95,front:.79,up:.030,r:[.392,.440],wheel:SPOKES,hole:[.050,.262,.56],after:sills});
const top=(paint,...c)=>({...seats(...c),cabin:{paint}}),white=(...c)=>top('#f1f0ea',...c);
const lidHole={lid:{start:.698,end:1.102,half:()=>.156,open:.62}};

const MILL={hole:[.700,1.060],half:.150,K:.70,up:.790,mid:.875,well:false};
export const pack=donorPack([
 {pack:merc,car:'merc51',shape:seats('#efe6cf','#d8c9a4'),cars:{
  '100-17632-merc51':{shape:seats('#f1ead4','#2a6d50')},'hundred-j2816':{}}},
 {pack:merc,car:'merc51',drop:plainMerc,after:custom49,cars:{
  '100-mercury-14641':{shape:seats('#e8ded1','#3a2c58')},'100-17632-merc49':{shape:seats('#eee1c9','#b42b2a')},'100-57347':{shape:seats('#202125','#2d2e30')},
  '100-27009-merc':{shape:seats('#f2ead8','#e2d9c2')},'hundred-j0409':{shape:seats('#f5e5cb','#e7d0ae')}}},
 {pack:box49,car:'shoebox',shape:seats('#eae6da','#c7c5be'),wheel:{wall:undefined,lip:.034,dish:.040},after:(ctx,kit)=>{if(ctx.hero)tower10(kit)(ctx,MILL);},cars:{'100-56568-black':{},'100-56568-mint':{}}},
 {pack:s57,car:'s57',cars:{'hundred-54521':{open:true,shape:top('#17181a','#b8a541','#2c2926')},'100-54651-chevy150':{open:true,shape:top('#1f9eae','#e8e6dc','#329eb2')}}},
 {pack:s56,car:'s56',shape:lidHole,after:(ctx,kit)=>{if(!ctx.hero)blower(.900)(ctx,kit);},bay:(ctx,kit)=>blower(.900)(ctx,kit),cars:{
  '100-29705':{open:true,shape:white('#e7e5e0','#8fc9d2')},'100-54531':{open:true,shape:top('#e2501e','#202020')},'100-57350':{open:true,shape:seats('#d3b98c','#c2a87d')},
  '100-22330-chevy210':{open:true,shape:seats('#28292b','#dedede')},'100-29785-chevy210':{open:true,shape:seats('#b9242c')},'100-m3696-210':{open:true,shape:seats('#94303b','#762431')}}},
 {pack:e57,car:'e57',cars:{
  '100-24553-nomad':{open:true,shape:white('#e6e4dc','#5fb4c4')},'100-57346':{open:true,shape:white('#f0ece1','#c9c5ba'),wheel:{wall:[.010,.085]}},
  '100-29785-nomad':{open:true,shape:white('#e6d3ae','#c22a2e')},'100-54653-nomad':{open:true,shape:seats('#f0ede3','#ded5bc')},'100-m3696-nomad':{open:true,shape:white('#f0ece1','#8dbbd0')}}},
 {pack:e55,car:'e55',shape:{...seats('#f1eee4','#dfdcd5'),cabin:{paint:'#f3f0e5'}},cars:{'100-56591-aqua':{},'100-56591-red':{}}},
 {pack:s55,car:'s55',cars:{'100-19025-belair':{open:true,shape:seats('#1c1d1f','#272829'),after:(ctx,kit)=>{if(!ctx.hero)cowl(ctx,kit);},bay:(ctx,kit,{moving})=>moving(ctx,[7,0,1.130,1.400],()=>cowl(ctx,kit))},'100-22052':{open:true,shape:seats('#f4eee6','#d8d4ca')}}},
 {pack:b55,car:'b55',cars:{'100-29785-belair':{open:true,shape:top('#efe8d6','#e9e0ce','#9ac8bd')}}},
]);
