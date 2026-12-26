// Fifteen Corvettes of the 100% series on the hand-drawn bodies that the garage has for the same cars or their nearest relations: the coupes of
// 1967 and the two racers made from them, the open cars of 1958, the glass-backed coupes of 1982. From photographs of the castings; no
// scans, no third-party meshes, no marks.
import {pack as split63} from './road04.js?v=1';
import {pack as open65} from './road05d.js?v=1';
import {pack as solid62} from './road10o.js?v=3';
import {pack as shark68} from './road22b.js?v=1';
import {lin} from './mesh.js?v=5';
import {alike,recoat,sift,slotted} from './road100-fine.js?v=1';
import {donorPack} from './road100-donor.js?v=2';
import {mix,smooth,bump,DEEP,INK,seats,redLine,lip,hump,five,six,onLid,iron} from './road100-trim.js?v=1';

const dark=seats('#1c1d1f','#2b2c2f'),pale=seats('#e9e6dd','#d6d2c8'),SATIN=[.42,.1,.35];
const all=(...f)=>(...a)=>{for(const g of f)g(...a);},any=(...f)=>(...a)=>f.some(g=>g(...a));
const within=(x0,x1,y0,y1,d0,d1)=>p=>p.every(([x,y,d])=>x>=x0&&x<=x1&&y>=y0&&y<=y1&&d>=d0&&d<=d1);
const FEW=[[0,.05,.11,.20,.31,.44,.58,.72,.86,1],[0,.09,.21,.37,.55,.73,.88,1]];
const bright=(p,c,kit)=>c[3]===kit.CHROME[0]&&alike(c.slice(0,3),kit.steel);

// ---- 1967: one pane at the back, no grilles in the lid, five shallow gills in the wing ----
const ridge=p=>p.every(([x,y,d])=>x<.0625&&d>2.95&&d<4.12&&y>.80),grids=within(.12,.39,.80,1,.58,1.01),slits=within(.80,1,.51,.68,1.30,1.67),posts=(p,c)=>c[4]>.5&&within(.40,.80,.93,1.10,2.86,3.03)(p),slot=(p,c)=>c[0]<.02&&within(.80,1.1,.30,.36,1.40,2.72)(p);
const plain67=any(redLine,ridge,grids,slits,posts,slot);
const gills=(ctx,kit)=>{const {side,twin,hi,line}=ctx;if(!hi)return;twin(()=>{for(let j=0;j<5;j++){const d=1.335+j*.066;line(side,[[d+.030,.505],[d,.645]],.0135,ctx.paint.map(v=>v*.22+.002),kit.C(...SATIN),.002);line(side,[[d+.046,.505],[d+.016,.645]],.0085,ctx.paint,ctx.PAINT,.010);}});};
// The tall wedge on the lid, open ahead; the lid itself hangs on the nose.
const stinger=hump(.870,1.600,.200,.058,{k:1.06}),twinMouths=hump(.780,1.560,.130,.050,{x:.150,k:1.04}),H67=[7,0,.800,.175];

// ---- the racers: a hump with an injector through the lid, pipes under the doors, nothing bright at the ends ----
const road67=(p,c,kit)=>bright(p,c,kit)&&p.every(([x,y,d])=>d<.45||d>3.95||x>.80&&y<.40&&d>1.22&&d<2.86)||p.every(([x,y,d])=>d<.30&&y<.58);
const racer=(ctx,kit)=>{
 const {C,CHROME,steel,range,grid}=kit,{g,hero,close,hi,far,bonnet,dz,twin,prow,blob}=ctx,y=bonnet(1.05,0)[1];hump(.760,1.560,.235,.125,{k:1.02})(ctx,kit);
 g.loft([[-.120,.86,.110,.150],[-.108,1,.100,.172],[.02,1.02,.100,.185],[.10,.92,.100,.172],[.150,.50,.100,.135]].map(([o,k,b,t])=>({z:dz(1.02+o),x:0,w:.330*k,bot:y+b-.02,top:y+t,e:3.2})),{seg:!hi?6:hero?22:close?16:12,sub:1,c:lin('#d9dbda'),m:CHROME});
 if(hi)for(const x of [-.090,0,.090])grid(g,range(close?14:7,t=>[.0005,.032].map(r=>[x+r*Math.cos(t*2*Math.PI),y+.128+r*Math.sin(t*2*Math.PI),dz(.896)])),INK,C(...SATIN),true);
 if(hi)twin(()=>blob(prow,[[-.02,.392,.446],[.420,.396,.448],[.520,.410,.440]],DEEP,C(...SATIN),.003,{n:close?12:6,across:3,r0:0,r1:.020}));
 if(hi)twin(()=>{for(let j=0;j<(close?4:3);j++){const d=1.36+j*(close?.105:.14);g.tube([[.700,.400,dz(d-.06)],[.880,.330,dz(d)],[.955,.300,dz(d+.10)]],.026,.026,{sides:hero?12:close?8:5,c:steel,m:CHROME,up:[0,1,0]});}});
};
const holes=(ctx,kit)=>{const {blob,stern,twin,close,hi}=ctx;if(hi)twin(()=>{for(const x of [0,.155,.310,.465,.620])blob(stern,[[x-.036,.540,.580],[x-.022,.526,.594],[x+.022,.526,.594],[x+.036,.540,.580]],DEEP,kit.C(...SATIN),.003,{n:close?6:4,across:3,r0:.006,r1:.006});});};

// ---- 1958: the shell of 1962 without its roof, over the well, the seats and the screen of the open car of 1965 ----
const S62=solid62.shapes.vette62,S65=open65.shapes.vette65;
const shape58={...S62,roof:undefined,columns:S65.columns,fan:S65.fan,lid:S65.lid,seat:S65.seat,trimming:S65.trimming,cuts:S65.cuts,
 cabin:{...S65.cabin,open:{...S65.cabin.open,foot:[1.560,.660],top:[1.930,.560,1.205]},a:1.580,b:1.930},
 bonnet:(d,x,o)=>S62.bonnet(d,x,o)+.026*bump(x-.330,.170)*smooth((d-2.80)/.10)*(1-smooth((d-2.95)/.70))};
const well=p=>p.every(([x,y,d])=>x<.72&&d>1.66&&d<2.95&&y>.35)||p.every(([x,y,d])=>x<.75&&y>.86&&d>1.45&&d<2.08);
const feature58=kit=>{
 const shell=solid62.features(kit).vette62,cockpit=open65.features(kit).vette65;
 return ctx=>{
  const {pane,rail}=ctx,from=ctx.g.i.length;ctx.rail=()=>[.5,1.2];ctx.pane=(d,y)=>[.2,y-9,ctx.dz(d)];
  try{shell(ctx);}finally{ctx.pane=pane;ctx.rail=rail;}
  sift(ctx,from,p=>p.some(q=>q[1]<-1)||within(0,.60,.88,1.10,1.40,2.00)(p));
  const mid=ctx.g.i.length;cockpit(ctx);sift(ctx,mid,p=>!well(p));
 };
};
const roadster={shapes:{v58:shape58},wheels:{v58:solid62.wheels.vette62},features:kit=>({v58:feature58(kit)}),openers:()=>({})};
const lamps62=(p,c,kit)=>p.every(([x,y,d])=>d>3.95&&y>.49&&y<.68&&x>.25&&x<.70)&&(c[3]===kit.LIGHT[0]||bright(p,c,kit));
const thin62=(p,c)=>alike(c.slice(0,3),[.80,.80,.78])&&p.every(([x,y])=>x>.6&&y<.72);
const fifties=(ctx,kit)=>{
 const {LIGHT,CHROME,steel}=kit,{g,blob,line,prow,bonnet,twin,close,hi,hero,dz}=ctx;
 twin(()=>{
  // teeth in the grille, bullets on the wings, two bright strips on the boot, four short pipes ahead of the rear wheel
  if(hi)for(let j=0;j<(close?5:3);j++){const x=close?j*.086:j*.172;blob(prow,[[x-.017,.412,.500],[x-.010,.402,.510],[x+.010,.402,.510],[x+.017,.412,.500]],steel,CHROME,.030,{n:close?6:3,across:close?5:3,r0:.012,r1:.012});}
  blob(bonnet,[[3.900,.585,.625],[3.930,.565,.645],[4.040,.555,.640],[4.085,.560,.620]],[.74,.030,.022],LIGHT,.016,{n:close?8:4,across:3,r0:.014,r1:.014,rim:!hi?null:[.008,steel,CHROME,.012]});
  if(hi)line(bonnet,Array.from({length:close?9:5},(_,i,a)=>{const t=i/((close?9:5)-1);void a;return [mix(3.10,4.02,t),mix(.265,.215,t)];}),.0085,steel,CHROME,.006);
  if(hi)for(let j=0;j<4;j++){const d=2.475+j*.090;g.tube([[.640,.270,dz(d-.05)],[.800,.215,dz(d)],[.895,.205,dz(d+.012)]],.034,.034,{sides:hero?14:close?9:6,c:steel,m:CHROME,up:[0,1,0]});}
 });
};
const hide=(a,b)=>(ctx,kit)=>{for(const [c,to] of [[[.050,.051,.056],a],[[.13,.132,.14],b]])recoat(ctx,0,(p,q)=>alike(q,c),lin(to),kit.C(.46,.03,.14));};

// ---- 1982: a pane of glass in place of the two sails, soft ends in the body's colour, a black sill ----
const face68=p=>p.every(([x,y,d])=>d<.45&&y<.545),gills68=within(.70,1,.42,.63,1.28,1.72),sill68=p=>p.every(([x,y,d])=>x>.70&&y<.262&&d>1.36&&d<3.06),sails=within(.47,.76,.70,1.25,2.73,4.10),slots68=within(.08,.42,.80,1,3.27,3.33);
const shape82={
 roof:[[1.72,.908],[1.84,.996],[1.96,1.076],[2.08,1.136],[2.26,1.172],[2.48,1.186],[2.68,1.180],[2.86,1.152],[3.06,1.108],[3.28,1.050],[3.50,.984],[3.68,.924],[3.80,.880]],
 cabin:{c:2.740,d:3.780,quarter:3.560,drop:.260,frame:true},bonnet:(d,x,{yc,yh,t,f})=>mix(yc,yh,f*f)-.010*Math.sin(t*Math.PI)**2+.010*smooth((d-.6)/.5)*(1-smooth((d-1.5)/.1))*(1-smooth((x-.24)/.12))-.012*smooth((d-3.75)/.10)*(1-smooth((d-4.20)/.10))*(1-smooth((x-.54)/.08)),nose:[[.200,.130],[.280,.060],[.340,.026],[.440,.010],[.520,.002],[.546,.004]],
};
const face82=(ctx,kit)=>{
 const {C,LENS,steel}=kit,{blob,prow,side,twin,close,hi,hero,far}=ctx,mat=C(...SATIN);
 twin(()=>{
  blob(prow,[[.050,.404,.452],[.075,.394,.462],[.520,.398,.462],[.560,.414,.450]],DEEP,mat,.003,{n:hero?16:close?11:hi?7:4,across:3,r0:.012,r1:.014,rim:!hi?null:[.011,ctx.paint,ctx.PAINT,.014]});
  if(!far)blob(prow,[[-.02,.236,.284],[.560,.240,.286],[.620,.252,.278]],DEEP,mat,.012,{n:close?10:5,across:3,r0:0,r1:.014});
  if(hi)for(const y of [.446,.476])blob(side,[[.300,y,y+.014],[.308,y-.003,y+.017],[.432,y+.001,y+.021],[.440,y+.004,y+.018]],[.86,.30,.03],LENS,.006,{n:5,across:2,r0:.005,r1:.005});
  if(hi)blob(side,[[1.420,.430,.520],[1.440,.420,.532],[1.560,.436,.536],[1.620,.480,.528]],ctx.paint.map(v=>v*.35),mat,.003,{n:close?9:5,across:3,r0:.010,r1:.004,rim:[.007,ctx.paint,ctx.PAINT,.010]});
   });
 recoat(ctx,0,([x,y,d],q)=>alike(q,steel)&&y>.86&&d>1.55&&d<2.15&&x<.72,INK,mat);
};
// (the painted post between the door's pane and the glass behind it)
const post82=(ctx,{range,grid})=>{const {g,pane,rail,paint,PAINT,twin,close,hi}=ctx,m=close?6:hi?4:2;twin(()=>grid(g,range(m,t=>{const d=mix(2.600,2.800,t);return range(m,q=>{const T=rail(d)[1],p=pane(d+.05*(1-q),Math.min(mix(.800,T+.004,q),T-.004));return [p[0]+.006,p[1],p[2]];});}),paint,PAINT,true));};
const finned={count:8,width:.050,lip:.030,twist:0,dish:.016,polished:true,bright:true,hub:true,taper:[.80,.92,1.10,1.25],tone:'#cfd2d3',cap:'#dcdedd'};
const shark=c=>({open:true,shape:{...c,...shape82,cabin:shape82.cabin}});

const lid67=part=>{const m=onLid(part,H67);return {after:all(m.after,gills),bay:m.bay};};
export const pack=donorPack([
 {pack:split63,car:'vette63',shape:{cuts:FEW},drop:plain67,hinge:H67,cars:{
  '100-20440-c67':{open:true,shape:seats('#8d9096','#6f7278'),wheel:slotted,...lid67(stinger)},
  '100-53543-stock':{open:true,shape:dark,wheel:{...five,count:16,width:.010,taper:[1.3,1,1,1.2]},...lid67(twinMouths)},
  '100-20284-black':{open:true,shape:seats('#a5202c','#7c1621'),wheel:six,...lid67(stinger)},'100-20284-white':{open:true,shape:seats('#b9bdbf','#94999c'),wheel:slotted,...lid67(stinger)},
  'hundred-j2818':{open:true,shape:dark,wheel:five,...lid67(stinger)}}},
 {pack:split63,car:'vette63',shape:{...dark,arches:[[.330,.004,0,1],[.424,-.002,0,1]]},drop:any(plain67,road67),wheel:{...five,front:{...five,width:.020}},after:racer,cars:{
  'hundred-54526':{},'100-53543-prostreet':{after:holes,drop:(p,c,kit)=>c[3]===kit.LIGHT[0]||p.every(([x,y,d])=>d>4.0&&y>.49&&y<.65&&x>.30)}}},
 {pack:roadster,car:'v58',drop:lamps62,wheel:slotted,after:all(fifties,hide('#ece9e1','#cfcbc0')),cars:{'100-56593-magenta':{drop:thin62},'100-56593-yellow':{drop:thin62},'100-85628':{},'100-b2265-black':{drop:thin62},'100-b2265-red':{drop:thin62}}},
 {pack:shark68,car:'vette',drop:any(redLine,(p,c)=>alike(c.slice(0,3),[.66,.020,.016])&&p.every(q=>q[1]<.72),face68,gills68,sill68,sails,slots68),wheel:finned,bay:iron,after:all(face82,post82,lip(4.30,4.575,.62,.050)),cars:{
  '100-corvette-c3-23401-yellow':shark(dark),'100-19028-c82':shark(dark),'100-54547':shark(pale)}},
]);
