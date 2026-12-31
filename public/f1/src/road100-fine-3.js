// Twenty muscle cars of the 100% series on the hand-drawn bodies that the garage has for the same cars or their nearest relations: Chargers
// of 1971 and the funny car made from one, Challengers of 1970, the GTX of 1969, the winged car of 1970, Torinos of 1971, the big-engined
// sedans of 1963 and the AMX. Each in the trim of the casting. From photographs of the castings; no scans, no third-party meshes, no marks.
import {pack as charger71} from './road03.js?v=3';
import {donor as fast71} from './roadtorino71.js?v=1';
import {shapeG,partsG,bayG,LIDG,HIGHG,shapeD,partsD,shapeCH,partsCH,bayCH,dome,LIDCH,shapeA,partsA,bayA2,LIDA2} from './roadmopar.js?v=1';
import {pack as sedan63} from './road14.js?v=3';
import {birdShape,birdWheel,birdFeature} from './road100-fine-bird.js?v=4';
import {coupeBay} from './road13.js?v=5';
import {lin} from './mesh.js?v=5';
import {alike} from './road100-fine.js?v=1';
import {donorPack,inside} from './road100-donor.js?v=3';
import {mix,unit,smooth,INK,DEEP,seats,redLine,lip,hump,five,eight,six,onLid,rings,iron} from './road100-trim.js?v=1';

const dark=seats('#1c1d1f','#2b2c2f'),pale=seats('#e9e6dd','#d6d2c8'),SATIN=[.42,.1,.35];

// ---- 1969: two slots in the bonnet, no blind scoop on the flank ----
const vents69=hump(.600,1.200,.095,.034,{x:.360,k:.96}),flat69=hump(.560,1.260,.370,.030,{c:INK,m:SATIN,k:.96}),H69=[7,0,HIGHG,LIDG];
const gtx={shapes:{gtx:shapeG},wheels:{gtx:five},features:kit=>({gtx:ctx=>partsG()(ctx,kit)}),openers:(kit,api)=>({gtx:bayG(kit,api)})};


// ---- 1971, the fastback: a bright scoop that looks out of the bonnet ----
const shaker=hump(.780,1.340,.150,.066,{c:lin('#b9bcbe'),m:[.30,.80,.20],k:.90});

// ---- the funny car: an injector through the bonnet, pipes under the doors, a red blade on the tail; the donor's road gear stays behind ----
const blower=(ctx,kit)=>{
 const {C,CHROME,METAL,steel,range,grid}=kit,{g,hero,close,hi,far,bonnet,dz}=ctx,y=bonnet(1.50,0)[1],bright=lin('#d9dbda');
 g.loft([[-.150,.80,.020,.120],[-.140,1,.010,.140],[-.02,1.04,.006,.160],[.10,.96,.006,.150],[.17,.62,.010,.110],[.195,.20,.020,.060]].map(([o,k,b,t])=>({z:dz(1.50+o),x:0,w:.330*k,bot:y+b-.03,top:y+t,e:3.0})),{seg:far?8:hero?22:close?16:12,sub:1,c:bright,m:CHROME});
 if(hi)for(const x of [-.086,0,.086])grid(g,range(close?14:7,t=>[.0005,.034].map(r=>[x+r*Math.cos(t*2*Math.PI),y+.070+r*Math.sin(t*2*Math.PI),dz(1.346)])),INK,C(...SATIN),true);
 if(hi)for(const s of [-1,1]){g.lathe([s*.172,y+.060,dz(1.52)],[[.030,-.02],[.030,.012],[.018,.018],[.0005,.018]],{axis:'x',segs:hero?14:8,c:bright,m:METAL});}
};
const zoomies=(ctx,{CHROME,steel})=>{
 const {g,dz,twin,close,hi,hero}=ctx;if(!hi)return;
 twin(()=>{for(let j=0;j<(close?4:3);j++){const d=1.62+j*(close?.125:.17);g.tube([[.560,.330,dz(d-.10)],[.800,.225,dz(d-.03)],[.960,.205,dz(d+.05)],[1.045,.260,dz(d+.15)]],.028,.028,{sides:hero?12:close?8:5,c:steel,m:CHROME,up:[0,1,0]});}});
};
// The tail of the racer: eight bars, white and amber, in a dark slot on each side.
const bars=(ctx,{LENS,grille})=>{const {blob,twin,stern,close,hi,hero}=ctx;twin(()=>{blob(stern,[[.250,.590,.720],[.790,.590,.720],[.820,.604,.706]],DEEP,grille,.012,{n:close?12:6,across:3,r0:.010,r1:.018});
 if(hi)for(let j=0;j<8;j++){const x=.285+j*.063;blob(stern,[[x,.606,.704],[x+.042,.606,.704]],j<4?[.80,.80,.76]:[.86,.40,.05],LENS,.018,{n:hero?5:3,across:2,r0:.006,r1:.006});}});};

// ---- 1970, the one with the small-block: a black scoop that stands off the bonnet, a tail that turns up, a pipe ahead of the rear wheel ----
const H70=[7,0,.902,LIDCH],pony=o=>({shapes:{pony:shapeCH},wheels:{pony:five},features:kit=>({pony:ctx=>partsCH(o)(ctx,kit)}),openers:(kit,api)=>({pony:bayCH(kit,api)})}),dome70=onLid(dome(.640,1.120,.235,.092),H70);
const snorkel=(ctx,kit)=>{
 const {C,range,grid,grille}=kit,{g,bonnet,dz,hero,close,hi,far}=ctx,mat=C(...SATIN),n=close?(hero?18:11):hi?7:3,sec=[[-1.03,-.05],[-1,.50],[-.94,.84],[-.74,1],[0,1.06],[.74,1],[.94,.84],[1,.50],[1.03,-.05]];
 const at=(u,[a,q],z=0)=>{const d=mix(.560,1.420,u),w=mix(.200,.275,smooth(u/.35))*(1-.10*u),x=a*w,H=.092*(1-.93*smooth((u-.35)/.65)),b=bonnet(d,Math.abs(x))[1];return [x,b+Math.max(q*H,q<0?-.004:0),dz(d+z)];};
 grid(g,range(n,u=>sec.map(s=>at(u,s))),INK,mat,true);if(!far)grid(g,[sec.map(s=>at(0,s)),sec.map(([a,q])=>at(0,[a*.90,q*.78+.06],.002)),sec.map(([a,q])=>at(0,[a*.86,q*.5],.05))],DEEP,grille,true);
};
const sidePipe=(ctx,{CHROME,steel})=>{const {g,dz,twin,close,hi,hero}=ctx;if(!hi)return;twin(()=>{for(const o of [0,.075])g.tube([[.640,.250,dz(2.88+o)],[.830,.215,dz(3.01+o)],[.955,.200,dz(3.09+o)]],.030,.030,{sides:hero?12:close?8:5,c:steel,m:CHROME,up:[0,1,0]});});};
const mount70=onLid(snorkel,H70);

// ---- 1963: the bright spear begins behind the front wheel; the racer carries none, its rocket lies there ----
const loop63=(p,c,kit)=>c[3]===kit.CHROME[0]&&p.every(([x,y,d])=>x>.84&&d<.66&&y>.62&&y<.81),spear63=(p,c,kit)=>c[3]===kit.CHROME[0]&&p.every(([x,y,d])=>x>.84&&d>.30&&d<5.3&&y>.770&&y<.830);
// The lid turns up at the cowl over a bay in the colour of the car ----
const EDGE63=d=>mix(.665,.735,unit(d/1.4));
const scoop63=p=>p.every(([x,y,d])=>x<.40&&d>.55&&d<1.45&&y>.90),H63=[7,0,.962,1.510],tray63=hump(.620,1.440,.330,.082);
// (fewer lines along the body than the donor's, whose doors open: there is a bay to pay for)
const LEAN=[[0,.05,.11,.19,.29,.40,.52,.64,.76,.88,1],[0,.09,.21,.37,.55,.73,.88,1]];
const wedge63={...sedan63,openers:(kit,api)=>({dodge330:coupeBay(kit,api,{LID:1.510,EDGE:EDGE63,half:.660,high:.962,lip:9,D:.020,Y:.010,start:.064})})};

// (the funny car: one bucket in the middle, a plain wheel, a tin floor)
const cockpit=(ctx,kit)=>{
 if(!ctx.close)return;
 const {C,CHROME,METAL,steel,range,grid}=kit,{g,S,dz,hero}=ctx,s=S.seat,shell=lin('#222427'),cloth=C(.48,.04,.30),n=hero?26:16,[x,y,d]=[0,.75,s-.60];
 g.loft([[s-.36,.30,.36,.46],[s-.32,.40,.35,.50],[s-.06,.40,.35,.47],[s-.02,.36,.36,.46]].map(([q,w,b,t])=>({x:0,z:dz(q),w,bot:b,top:t,e:4.5})),{seg:hero?20:12,sub:hero?2:1,c:shell,m:cloth});
 g.loft([[s-.06,.36,.40,.92],[s-.01,.42,.38,.98],[s+.05,.42,.38,.99],[s+.09,.36,.40,.95]].map(([q,w,b,t])=>({x:0,z:dz(q),w,bot:b,top:t,e:4.5})),{seg:hero?20:12,sub:hero?2:1,c:shell,m:cloth});
 grid(g,[s-1.10,s+.70].map(q=>[-.60,0,.60].map(u=>[u,.320,dz(q)])),lin('#8d9195'),C(.40,.60,.20),true);
 const v=g.n,at=(r,a,h=0)=>[x+r*Math.cos(a),y+r*Math.sin(a)*.94+h*.34,dz(d+r*Math.sin(a)*.34-h*.94)];
 g.tube(range(n,t=>at(.145,t*2*Math.PI)),.012,.012,{sides:hero?8:6,c:lin('#17181a'),m:C(.46,.03,.16),up:[0,0,1]});
 for(const a of [.15,Math.PI-.15,Math.PI*1.5])g.tube([at(.02,a),at(.14,a)],.008,.006,{sides:5,c:steel,m:METAL,up:[0,0,1]});
 for(let k=v;k<g.n;k++){const o=k*17;g.v[o+13]=x;g.v[o+14]=y;g.v[o+15]=dz(d);g.v[o+16]=3;}
 g.tube([[0,.75,dz(d)],[0,.60,dz(d-.36)],[0,.52,dz(d-.62)]],.014,.014,{sides:6,c:steel,m:CHROME,up:[1,0,0]});
};
// (the shell of the coupe without its shut lines, slots and louvres)
const hustler={shapes:{hustler:{...shapeD,arches:[[.340,.000,0,1],[.440,.010,0,1]],cabin:{...shapeD.cabin,solo:true},sideWidth:(d,y,o)=>shapeD.sideWidth(d,y,o)+(d>1.7&&d<2.05&&y>.44&&y<.79?Math.max(0,shapeD.sideWidth(2.12,y,o)-shapeD.sideWidth(d,y,o)):0)}},wheels:{hustler:charger71.wheels.charger71},features:kit=>({hustler:ctx=>partsD({bare:true})(ctx,kit)}),openers:()=>({})};
const bird={shapes:{bird:birdShape},wheels:{bird:birdWheel},features:kit=>({bird:birdFeature(kit)}),openers:()=>({})};

// (a bright moulding on the lip of each wheel opening, down to the line that runs along the flank, a fine red line along the sill of all but the orange one)
const lip69=red=>(ctx,kit)=>{const {line,side,twin,hi,close}=ctx,{range,CHROME,enamel}=kit;if(!hi)return;
 twin(()=>{for(const [a,y,r] of [[.835,.330,.416],[3.781,.308,.410]])line(side,range(close?15:12,t=>{const e=Math.asin((.452-y)/r),q=Math.PI-e-(Math.PI-2*e)*t;return [a+r*Math.cos(q),y+r*Math.sin(q)];}),.0105,lin('#d7d8d2'),CHROME,.006);
  if(red)line(side,range(close?5:3,t=>[mix(1.290,3.330,t),.306]),.0060,lin('#a73737'),enamel,.004);});};
const dressed=(part,red)=>{const m=onLid(part,H69),f=lip69(red);return {bay:m.bay,after:(ctx,kit)=>{m.after(ctx,kit);f(ctx,kit);}};};
// ---- the two-seater: bumpers in the car's colour, a scoop on the lid with its mouth forward ----
const amx={shapes:{amx:shapeA},wheels:{amx:five},features:kit=>({amx:ctx=>partsA({bar:[ctx.paint,kit.C(ctx.PAINT[1],ctx.PAINT[2],.85)]})(ctx,kit)}),openers:(kit,api)=>({amx:bayA2(kit,api)})},ram=onLid(hump(.580,1.300,.215,.082,{k:.94}),[7,0,.920,LIDA2]);
export const pack=donorPack([
 {pack:charger71,car:'charger71',drop:redLine,bay:iron,wheel:six,cars:{'100-29778-charger':{open:true,shape:dark},'hundred-54524':{open:true,shape:dark}}},
 {pack:hustler,car:'hustler',shape:{...dark,central:true},wheel:{count:5,width:.030,lip:.034,dish:.085,taper:[1.2,.95,.95,1.2],bright:true,tone:'#d3d5d4',cap:'#dddfde',front:{...eight,width:.016,dish:.010}},
  after:(ctx,kit)=>{cockpit(ctx,kit);blower(ctx,kit);zoomies(ctx,kit);bars(ctx,kit);lip(4.84,5.08,.70,.100,0,lin('#c4242a'))(ctx,kit);},cars:{'100-29703-chi-town':{}}},
 {pack:pony(),car:'pony',cars:{
  '100-54535':{open:true,shape:{...dark,cabin:{paint:'#1b1c1e',matt:true}},...dome70},'100-57344':{open:true,shape:dark,...dome70}}},
 {pack:pony({pipe:false}),car:'pony',cars:{'hundred-m1683':{open:true,shape:dark,wheel:eight,after:(ctx,kit)=>{mount70.after(ctx,kit);sidePipe(ctx,kit);lip(4.300,4.720,.860,.105)(ctx,kit);},bay:mount70.bay}}},
 {pack:gtx,car:'gtx',cars:{
  '100-22856-gtx':{open:true,shape:dark,...dressed(vents69,true)},'100-26798-gtx-black':{open:true,shape:seats('#a01f26','#8a1a20'),...dressed(vents69,true)},'100-26798-gtx-green':{open:true,shape:dark,...dressed(vents69,true)},
  '100-26798-gtx-orange':{open:true,shape:dark,...dressed(flat69)}}},
 {pack:gtx,car:'gtx',shape:{...dark,cabin:{paint:'#17181a',matt:true}},after:(...a)=>{vents69(...a);rings(...a);},cars:{'100-m3686':{}}},
 {pack:bird,car:'bird',shape:seats('#3c3b42','#55545c'),cars:{'hundred-m1681':{}}},
 {pack:fast71,car:'torino70',wheel:five,...onLid(shaker,[7,0,.864,1.700]),cars:{'hundred-54516':{open:true,shape:dark},'100-29778-torino':{open:true,shape:pale}}},
 {pack:wedge63,car:'dodge330',shape:{cuts:LEAN},drop:(p,c,kit)=>redLine(p,c)||loop63(p,c,kit)||scoop63(p),wheel:five,...onLid(tray63,H63),cars:{'100-26804':{open:true,shape:dark,drop:spear63},'100-26266-wedge':{open:true,shape:seats('#d4bc9a','#b89c78')},'100-22330-wedge':{open:true,shape:dark}}},
 {pack:amx,car:'amx',...ram,cars:{'100-26789':{open:true,shape:dark},'100-56580':{open:true,shape:dark},'100-22856-amx':{open:true,shape:dark}}},
]);
