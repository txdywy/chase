// Twenty muscle cars of the 100% series on the hand-drawn bodies that the garage has for the same cars or their nearest relations: Chargers
// of 1971 and the funny car made from one, Challengers of 1970, the GTX of 1969, the winged car of 1970, Torinos of 1971, the big-engined
// sedans of 1963 and the AMX. Each in the trim of the casting. From photographs of the castings; no scans, no third-party meshes, no marks.
import {pack as charger71} from './road03.js?v=2';
import {donor as pony70} from './road14l.js?v=3';
import {donor as runner70} from './road07.js?v=3';
import {donor as fast71} from './road08j.js?v=4';
import {pack as sedan63} from './road14.js?v=2';
import {pack as amx} from './road14f.js?v=1';
import {birdShape,birdWheel,birdFeature} from './road100-fine-bird.js?v=3';
import {coupeBay} from './road13.js?v=4';
import {lin} from './mesh.js?v=5';
import {alike} from './road100-fine.js?v=1';
import {donorPack,inside} from './road100-donor.js?v=2';
import {mix,unit,smooth,INK,DEEP,seats,redLine,lip,hump,five,eight,six,onLid,foil,rings,iron} from './road100-trim.js?v=1';

const dark=seats('#1c1d1f','#2b2c2f'),pale=seats('#e9e6dd','#d6d2c8'),SATIN=[.42,.1,.35];
const whiteLine=(p,c)=>c[3]>0&&c[0]>.5&&c[1]>.5&&p.every(([x,y,d])=>x>.60&&y<.72)&&alike(c.slice(0,3),[.80,.80,.78]);

// Fewer lines along the body than on the donor: there is more to pay for in the open bay.
const FEW=[[0,.05,.11,.20,.31,.44,.58,.72,.86,1],[0,.09,.21,.37,.55,.73,.88,1]];
// ---- 1969: two slots in the bonnet, no blind scoop on the flank ----
const ring69=(p,c)=>alike(c.slice(0,3),[.80,.030,.028])&&p.every(q=>q[1]<.70),plain69=(p,c)=>p.every(([x,y,d])=>x>.88&&y>.695&&y<.775&&d>3.12&&d<3.38)||p.every(([x,y,d])=>x<.23&&x>.12&&d>.88&&d<1.05&&y>.86);
const vents69=hump(.860,1.300,.105,.036,{x:.305,k:.94}),flat69=hump(.780,1.300,.330,.030,{c:INK,m:SATIN,k:.94}),H69=[7,0,.876,1.690];
const level=end=>({bonnet:(d,x,{yc,yh,f})=>yc+(yh-yc)*f*f+.007*smooth((d-.10)/.4)*(1-smooth((d-end+.10)/.10))*(1-smooth(Math.abs(x)/.12))}),flat=level(1.690);


// ---- 1971, the fastback: no slats over the rear window, a bright scoop that looks out of the bonnet ----
const slats=(p,c)=>alike(c.slice(0,3),[.010,.011,.013])&&p.every(([x,y,d])=>d>3.60&&y>.90)||p.every(([x,y,d])=>x<.20&&d>.96&&d<1.06&&y>.85&&y<.90)||p.every(([x,y,d])=>x>.60&&Math.hypot(d-(d<2.4?.920:3.892),y-.325)<.285);
const shaker=hump(.780,1.340,.150,.066,{c:lin('#b9bcbe'),m:[.30,.80,.20],k:.90});

// ---- the funny car: an injector through the bonnet, pipes under the doors, a red blade on the tail; the donor's road gear stays behind ----
const road71=(p,c,kit)=>c[3]===kit.LIGHT[0]||p.every(([x,y,d])=>y<.345&&d>4.3)||p.every(([x,y,d])=>x>.80&&y>.86&&y<1&&d>1.84&&d<1.99)||p.every(([x,y,d])=>x>.90&&y>.62&&y<.74&&d>2.4&&d<2.7)||p.every(([x,y,d])=>x<.35&&d>.60&&d<1.94&&y>.86)||p.every(([x,y,d])=>x>.90&&d>1.8&&d<2&&y>.40&&y<.70);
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
const lamps71=(p,c,kit)=>p.every(([x,y,d])=>x>.10&&x<.82&&y>.52&&y<.78&&d>4.9)&&c[0]>.3&&c[1]<.12;

// ---- 1970, the one with the small-block: a black scoop that stands off the bonnet, a tail that turns up, a pipe ahead of the rear wheel ----
const H70=[7,0,.880,1.560],slots70=p=>p.every(([x,y,d])=>x<.30&&x>.05&&d>.74&&d<1.10&&y>.80);
const sill70=(p,c,kit)=>c[3]===kit.CHROME[0]&&p.every(([x,y,d])=>x>.80&&y<.32&&d>3.24&&d<3.45);
const snorkel=(ctx,kit)=>{
 const {C,range,grid,grille}=kit,{g,bonnet,dz,hero,close,hi,far}=ctx,mat=C(...SATIN),n=close?(hero?18:11):hi?7:3,sec=[[-1.03,-.05],[-1,.50],[-.94,.84],[-.74,1],[0,1.06],[.74,1],[.94,.84],[1,.50],[1.03,-.05]];
 const at=(u,[a,q],z=0)=>{const d=mix(.560,1.470,u),w=mix(.200,.275,smooth(u/.35))*(1-.10*u),x=a*w,H=.092*(1-.93*smooth((u-.35)/.65)),b=bonnet(d,Math.abs(x))[1];return [x,b+Math.max(q*H,q<0?-.004:0),dz(d+z)];};
 grid(g,range(n,u=>sec.map(s=>at(u,s))),INK,mat,true);if(!far)grid(g,[sec.map(s=>at(0,s)),sec.map(([a,q])=>at(0,[a*.90,q*.78+.06],.002)),sec.map(([a,q])=>at(0,[a*.86,q*.5],.05))],DEEP,grille,true);
};
const sidePipe=(ctx,{CHROME,steel})=>{const {g,dz,twin,close,hi,hero}=ctx;if(!hi)return;twin(()=>{for(const o of [0,.075])g.tube([[.640,.250,dz(2.92+o)],[.830,.215,dz(3.05+o)],[.965,.200,dz(3.13+o)]],.030,.030,{sides:hero?12:close?8:5,c:steel,m:CHROME,up:[0,1,0]});});};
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
const bird={shapes:{bird:birdShape},wheels:{bird:birdWheel},features:kit=>({bird:birdFeature(kit)}),openers:()=>({})};

const dressed=(part,red)=>{const m=onLid(part,H69),f=foil(red);return {bay:m.bay,after:(ctx,kit)=>{m.after(ctx,kit);f(ctx,kit);}};};
export const pack=donorPack([
 {pack:charger71,car:'charger71',drop:redLine,bay:iron,wheel:six,cars:{'100-29778-charger':{open:true,shape:dark},'hundred-54524':{open:true,shape:dark}}},
 {pack:charger71,car:'charger71',shape:{...dark,central:true,cabin:{solo:true},arches:[[.340,.000,0,1],[.440,.010,0,1]]},drop:(p,c,kit)=>road71(p,c,kit)||lamps71(p,c,kit),wheel:{count:5,width:.030,lip:.034,dish:.085,taper:[1.2,.95,.95,1.2],bright:true,tone:'#d3d5d4',cap:'#dddfde',front:{...eight,width:.016,dish:.010}},
  after:(ctx,kit)=>{cockpit(ctx,kit);blower(ctx,kit);zoomies(ctx,kit);bars(ctx,kit);lip(4.84,5.08,.70,.100,0,lin('#c4242a'))(ctx,kit);},cars:{'100-29703-chi-town':{}}},
 {pack:pony70,car:'challenger70',shape:level(1.560),drop:whiteLine,wheel:five,bay:iron,cars:{
  '100-54535':{open:true,shape:{...dark,cabin:{paint:'#1b1c1e',matt:true}}},'100-57344':{open:true,shape:dark},
  'hundred-m1683':{open:true,shape:dark,wheel:eight,drop:(p,c,kit)=>slots70(p)||sill70(p,c,kit),after:(ctx,kit)=>{mount70.after(ctx,kit);sidePipe(ctx,kit);lip(4.10,4.74,.86,.125)(ctx,kit);},bay:mount70.bay}}},
 {pack:runner70,car:'runner70',shape:{...flat,cuts:FEW},drop:(p,c)=>plain69(p,c)||ring69(p,c),wheel:five,cars:{
  '100-22856-gtx':{open:true,shape:dark,...dressed(vents69,true)},'100-26798-gtx-black':{open:true,shape:seats('#a01f26','#8a1a20'),...dressed(vents69,true)},'100-26798-gtx-green':{open:true,shape:dark,...dressed(vents69,true)},
  '100-26798-gtx-orange':{open:true,shape:dark,...dressed(flat69,false)}}},
 {pack:runner70,car:'runner70',drop:(p,c)=>plain69(p,c)||ring69(p,c),wheel:five,shape:{...dark,...flat,cabin:{paint:'#17181a',matt:true}},after:(...a)=>{vents69(...a);rings(...a);},cars:{'100-m3686':{}}},
 {pack:bird,car:'bird',shape:seats('#3c3b42','#55545c'),cars:{'hundred-m1681':{}}},
 {pack:fast71,car:'torino70',drop:slats,wheel:five,...onLid(shaker,[7,0,.864,1.700]),cars:{'hundred-54516':{open:true,shape:dark},'100-29778-torino':{open:true,shape:pale}}},
 {pack:wedge63,car:'dodge330',shape:{cuts:LEAN},drop:(p,c,kit)=>redLine(p,c)||loop63(p,c,kit)||scoop63(p),wheel:five,...onLid(tray63,H63),cars:{'100-26804':{open:true,shape:dark,drop:spear63},'100-26266-wedge':{open:true,shape:seats('#d4bc9a','#b89c78')},'100-22330-wedge':{open:true,shape:dark}}},
 {pack:amx,car:'customamx',shape:{arches:[[.352,.008,0,1],[.366,.008,0,1]]},drop:(p,c)=>redLine(p,c)||p.every(([x,y,d])=>x>.60&&x<.74&&y<.42&&Math.abs(d-(d<2?.870:3.334))<.06),wheel:five,bay:iron,cars:{'100-26789':{open:true,shape:dark},'100-56580':{open:true,shape:dark},'100-22856-amx':{open:true,shape:dark}}},
]);
