// Twenty-six cars of one maker's five divisions, of 1966 to 1971, in the 100% series: on the hand-drawn bodies that the garage has for the
// same cars or their nearest relations, each in the trim of the casting. The Chevelles of 1970 and 1971 and the Buicks share the shell of
// the Oldsmobile, as the cars did, and have their own faces and tails here; the Trans Am has a face of its own. From photographs of the
// castings; no scans, no third-party meshes, no marks.
import {pack as chevelle69} from './road18j.js?v=3';
import {donor as olds} from './road11.js?v=6';
import {pack as goat} from './road09g.js?v=4';
import {donor as nova} from './road06c.js?v=3';
import {pack as monte} from './road10q.js?v=4';
import {pack as firebird} from './road18f.js?v=2';
import {pack as hotbird} from './road08f.js?v=3';
import {coupeBay} from './road13.js?v=4';
import {lin} from './mesh.js?v=5';
import {alike,recoat,sift} from './road100-fine.js?v=1';
import {donorPack} from './road100-donor.js?v=2';
import {mix,unit,smooth,DEEP,seats,redLine,lip,hump,lamp,five,six,onLid,foil,rings,iron} from './road100-trim.js?v=1';

const dark=seats('#1c1d1f','#2b2c2f'),pale=seats('#e9e6dd','#d6d2c8'),SATIN=[.42,.1,.35];
const all=(...f)=>(...a)=>{for(const g of f)g(...a);},any=(...f)=>(...a)=>f.some(g=>g(...a));
const within=(x0,x1,y0,y1,d0,d1)=>p=>p.every(([x,y,d])=>x>=x0&&x<=x1&&y>=y0&&y<=y1&&d>=d0&&d<=d1);
// Fewer lines along the body than on the donor: there is more to pay for in the open bay.
const FEW=[[0,.05,.11,.20,.31,.44,.58,.72,.86,1],[0,.09,.21,.37,.55,.73,.88,1]];

// A bright line along the sill for the views from far off, where the donors carry none.
const sill=(y,near)=>(ctx,{range,CHROME,steel})=>{const {line,side,twin,hi,G,S}=ctx;if(hi&&!near)return;twin(()=>line(side,range(6,t=>[mix(S.front+.44,S.front+G.WB-.44,t),y]),.011,steel,CHROME,.005));};

// ---- pieces of a face: a dark opening with bars, a lamp in a plate ----
const mouth=(rows,{bars=0,y0,y1,x1,c=[.30,.31,.33],rim=.010,body}={})=>(ctx,kit)=>{const {blob,line,prow,twin,close,hi,hero,paint,PAINT}=ctx,{C,METAL,CHROME,steel}=kit;twin(()=>{
 blob(prow,rows,DEEP,C(...SATIN),.003,{n:hero?18:close?12:hi?8:4,across:4,r0:rows[0][0]<0?0:.014,r1:.014,rim:!hi?null:body?[rim,paint,PAINT,.024]:[rim,steel,CHROME,.018]});
 if(hi&&bars)for(let j=0;j<(close?bars:Math.ceil(bars/2));j++){const y=mix(y0,y1,j/((close?bars:Math.ceil(bars/2))-1));line(prow,[[Math.max(0,rows[0][0]+.012),y],[x1*.5,y],[x1,y]],close?.0036:.006,c,METAL,.011);}});};
// Lamps in the bumper at the tail, or over it. rows as for blob; the frame is bright.
const tail=(rows,l=.008,{plain,c=[.74,.030,.022]}={})=>(ctx,{LIGHT,CHROME,steel})=>{const {blob,stern,twin,close,hi}=ctx;twin(()=>blob(stern,rows,c,LIGHT,l,{n:close?10:5,across:3,r0:.010,r1:.012,rim:!hi||plain?null:[.009,steel,CHROME,l+.006]}));};
const bumper=(y0,y1,l=.034)=>(ctx,{CHROME,steel})=>{const {blob,stern,twin,close,hi,hero}=ctx;twin(()=>blob(stern,[[-.02,y0,y1],[.760,y0,y1],[.830,y0+.016,y1-.016]],steel,CHROME,l,{n:hero?20:close?14:hi?10:4,across:hi?6:3,r0:0,r1:.040,rim:!hi?null:[.016,steel,CHROME,.012]}));};

// A blade that stands off the boot on two feet; its ends turn up.
const wing=({d0=4.70,d1=4.93,x1=.74,h=.105,up=.030,ink,top}={})=>(ctx,{range,grid,C})=>{
 const {g,PAINT,bonnet,dz,twin,hero,close,hi,far}=ctx,c=ink||ctx.paint,m=ink?C(.30,.2,.5):PAINT,n=hero?14:close?9:hi?5:2,B=bonnet(mix(d0,d1,.4),.30)[1]+h;
 const at=(t,j)=>{const x=x1*t,u=up*smooth((t-.80)/.20),k=[[0,0],[.03,.012],[.40,.018],[.97,.022],[1,.014],[.60,-.006],[.10,-.008],[0,0]][j];return [x,B+u+k[1]*(1-.25*smooth((t-.9)/.1)),dz(mix(d0,d1,k[0]))];};
 twin(()=>{grid(g,range(n,t=>range(7,j=>at(t,Math.round(j*7)))),c,m,true);if(top)grid(g,range(n,t=>[1,2,3].map(j=>{const p=at(t*.985,j);return [p[0],p[1]+.002,p[2]];})),top,C(...SATIN),true);
  if(!far)grid(g,[range(7,j=>at(1,Math.round(j*7))),range(7,()=>at(1,5))],c,m,true);
  if(hi)for(const x of [.47]){const y=bonnet(d0+.10,x)[1]-.01;g.loft([[-.075,.8],[.075,1]].map(([o,k])=>({z:dz(mix(d0,d1,.50)+o),x,w:.030*k,bot:y,top:B+.004,e:4})),{seg:close?10:6,sub:1,c,m});}});
};

// ---- 1969, Chevelle: no vents in the lid ----
const vents69=(p,c)=>within(.09,.33,.84,1.05,1.17,1.43)(p);
// (the dark panel at the tail closes where the plate stood)
const blank=(y,h,l,own)=>(ctx,{C,tint})=>{const {blob,stern,close,hi,twin}=ctx;if(hi)twin(()=>blob(stern,[[-.02,y-h,y+h],[.150,y-h,y+h],[.170,y-h*.9,y+h*.9]],own?tint(ctx.paint,.14):[.010,.011,.013],C(...SATIN),l,{n:close?8:4,across:3,r0:0,r1:.002}));};
// ---- the shell of the Oldsmobile ----
const mouths=within(.08,.42,.70,1,.09,.42),grilles=within(0,.493,.525,.745,-.2,.42),panels=within(.470,.86,.525,.745,-.2,.45),stern71=p=>p.every(([x,y,d])=>d>4.85&&y>.41&&y<.765);
const scoops=hump(.370,1.420,.150,.070,{x:.178,k:.92}),high=onLid(scoops,[7,0,.898,1.600]);
// A calm lid with one long raised middle, for the cars that are no Oldsmobile.
const calm={bonnet:(d,x,{yc,yh,f})=>{const lie=1-smooth((d-1.55)/.09),w=mix(.330,.400,unit(d/1.5));return yc+(yh-yc)*f*f+lie*.022*(1-smooth((x-w)/.050))*smooth((d-.16)/.40);}};
const face69=(ctx,kit)=>{bumper(.440,.560)(ctx,kit);for(const x of [.600,.720])tail([[x,.500,.700],[x+.010,.490,.712],[x+.066,.490,.712],[x+.078,.500,.700]],.036)(ctx,kit);};
const face70=all(mouth([[-.02,.556,.722],[.800,.556,.722],[.832,.568,.710]],{bars:5,y0:.580,y1:.700,x1:.440}),lamp(.548,.640,.070,.012),lamp(.722,.640,.070,.012),bumper(.440,.610),tail([[.420,.485,.560],[.434,.478,.568],[.744,.478,.568],[.762,.486,.558]],.040,{plain:true}));
const face71=all(mouth([[-.02,.562,.716],[.500,.562,.716],[.532,.574,.704]],{bars:6,y0:.580,y1:.700,x1:.505}),(ctx,kit)=>{const {blob,prow,twin,close,hi,paint,PAINT}=ctx;twin(()=>blob(prow,[[.566,.552,.724],[.580,.544,.732],[.806,.546,.726],[.830,.560,.708]],paint,PAINT,.012,{n:close?8:4,across:3,r0:.014,r1:.016,rim:!hi?null:[.008,kit.steel,kit.CHROME,.018]}));},lamp(.700,.638,.078,.020),
 bumper(.440,.610),(ctx,kit)=>{const {twin,stern,close,hero,hi,far}=ctx,{range,grid,LIGHT,CHROME,steel}=kit,n=close?(hero?22:14):hi?9:5;twin(()=>{for(const x of [.490,.660])for(const [a,b,l,c,m] of far?[[.0005,.056,.044,[.74,.03,.022],LIGHT]]:[[.052,.064,.042,steel,CHROME],[.0005,.054,.046,[.74,.03,.022],LIGHT]])grid(ctx.g,range(n,t=>[a,b].map(k=>stern(x+k*Math.cos(t*2*Math.PI),.526+k*Math.sin(t*2*Math.PI),l))),c,m,true);});});
// (the Buick: one wide grille of thin level bars, a long lamp let into each half of the bumper)
const faceGS=all(lamp(.572,.638,.068,.010),lamp(.736,.636,.068,.010),mouth([[-.02,.552,.722],[.452,.552,.722],[.480,.562,.712]],{bars:8,y0:.568,y1:.708,x1:.470,c:[.52,.53,.55]}),bumper(.430,.600),tail([[.300,.474,.556],[.314,.467,.563],[.750,.467,.563],[.770,.476,.554]],.040,{plain:true}));

// ---- 1966 and 1967 ----
const white67=(p,c)=>alike(c.slice(0,3),[.84,.83,.79])&&p.every(q=>q[1]<.72);
// ---- the plain one of 1970 ----
const plain70=any(redLine,within(0,.40,.80,1.2,.50,1.36),p=>p.every(([x,y,d])=>x>.85&&y>.5&&y<.8&&d>1.15&&d<1.62));

// ---- lowriders: wire wheels of thirteen inches in small openings ----
const wires={count:20,width:.0034,lip:.014,twist:0,dish:.012,lace:1,polished:true,bright:true,cap:'#d9dbdc',tone:'#d8dadb',wall:[.030,.018],holes:undefined,taper:undefined,hub:undefined};
const gold={...wires,cap:'#d5b96a',tone:'#c9a552'};
const low={arches:[[.318,-.016,0,1],[.318,-.016,0,1]],cuts:FEW};
const white70=(p,c)=>alike(c.slice(0,3),[.80,.80,.78])&&p.every(q=>q[1]<.70);
// The body goes up on its springs: wheels, axles and arms stay on the ground, everything else rises with the shell.
const bounce=(kit,{tools,moving})=>({monte70:c=>{
 const {C,CHROME,pair}=kit,{g,G,S}=c,{box,rod,drum}=tools(c),black=lin('#16191b'),steel=lin('#c6c8c7'),cast=lin('#4b4d50'),mat=C(.68,.12,.08);
 for(let i=0;i<g.n;i++){const o=i*17,f=g.v[o+16];if(f===3)g.v[o+16]=22.5;else if(f<.5){g.v[o+13]=g.v[o+14]=g.v[o+15]=0;g.v[o+16]=19.5;}}
 const link=(r,fn)=>{const v=g.n;fn();for(let i=v;i<g.n;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=r-.07;g.v[o+15]=0;g.v[o+16]=20.5;}};
 for(const [d,r,track] of [[S.front,G.rF,G.trackF],[S.front+G.WB,G.rR,G.trackR]]){rod([[-track*.44,r,d],[track*.44,r,d]],.048,cast,mat,12);drum([0,r,d],'x',[[.08,-.17],[.13,-.11],[.13,.11],[.08,.17]],black,mat,16);
  pair(g,()=>{const x=track*.39;rod([[x,r,d],[x-.15,r-.06,d-.26]],.036,black,mat,9);for(const o of [-.15,.15])link(r,()=>rod([[x,r-.07,d+o],[x-.22,r+.12,d+o*1.9]],.034,cast,mat,10));
   rod([[x-.10,r-.06,d],[x-.10,r+.04,d]],.078,black,mat,14);link(r,()=>rod([[x-.10,r+.03,d],[x-.10,r+.15,d]],.034,steel,CHROME,12));});}
 moving(c,[19,0,0,0],()=>{box(0,.23,S.length*.50,.88,.10,S.length*.69,black,mat);for(const x of [-.35,.35])box(x,.30,S.length*.49,.10,.12,S.length*.63,cast,mat);});
}});

// ---- 1968, the open one: two rows of three bright vents behind the door ----
const gills=(ctx,{CHROME,steel,grid})=>{
 const {g,dz,twin,hi}=ctx;if(!hi)return;const R=(d,h)=>mix(.904,.924,unit((d-3.10)/.35))+.010*Math.exp(-(((h-.70)/.045)**2))-.060*unit((.70-h)/.36)**1.7;
 twin(()=>{for(const y of [.545,.660])for(let j=0;j<3;j++){const d=3.075+j*.046;grid(g,[0,.25,.75,1].map((u,i)=>[0,1].map(v=>{const h=y+v*.082;return [R(d,h)+(i%3?.013:-.002),h,dz(d+u*.028-v*.012)];})),steel,CHROME,false);}});
};

// The hide of the donor, sky blue, in the casting's own colour; plain walls on the tyres of the later two.
const hide=(a,b)=>(ctx,kit)=>{for(const [c,to] of [[[.215,.455,.720],a],[[.120,.290,.500],b]])recoat(ctx,0,(p,q)=>alike(q,c),lin(to),kit.C(.55,.03,.05));};
// (the lid of the donor is a run of vertices; it is marked here, before the parts left out are cleared away and the count shifts)
const mark=ctx=>{const [a,b]=ctx.frame,{g,G}=ctx;if(ctx.hero)for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=.950;g.v[o+15]=G.z0+1.640;g.v[o+16]=7.5;}ctx.frame=[0,0];
 // (from far off the linings of the openings, a few flat pieces there, would cut through the tyre)
 if(!ctx.close)sift(ctx,0,(p,c)=>c[0]<.03&&c[2]<.03&&p.every(([x,y,d])=>x>.55&&x<.93&&y>.34&&y<.72&&(d>.45&&d<1.32||d>3.10&&d<4.20)));};
const thread=(p,c)=>alike(c.slice(0,3),[.50,.022,.012])&&p.every(([x,y])=>x>.60&&y<.72);
// ---- 1970, the Trans Am: two openings in the painted nose, one round lamp a side ----
const nose77=p=>p.every(([x,y,d])=>d<.60&&y<.665),deck77=p=>p.every(([x,y,d])=>d>4.66&&y>.765),slats77=within(.80,1.2,.54,.72,1.46,1.71);
const faceTA=all(mouth([[.058,.412,.606],[.084,.396,.622],[.420,.402,.612],[.446,.420,.592]],{bars:5,y0:.432,y1:.586,x1:.430,rim:.017,body:true}),
 (ctx,kit)=>{const {twin,prow,blob,side,hi,close,paint,PAINT,line}=ctx,{C,LENS,CHROME,steel}=kit,amber=[.98,.36,.02];
  if(hi)twin(()=>{blob(prow,[[.200,.326,.366],[.212,.320,.372],[.530,.322,.370],[.545,.328,.364]],DEEP,C(...SATIN),.003,{n:close?10:5,across:3,r0:.010,r1:.010});
   for(const y of [.500,.535])blob(side,[[.215,y,y+.016],[.225,y-.004,y+.020],[.335,y-.004,y+.020],[.345,y,y+.016]],amber,LENS,.008,{n:5,across:2,r0:.005,r1:.005,rim:[.004,steel,CHROME,.010]});
   // (a scalloped vent low on the wing)
   blob(side,[[1.480,.440,.580],[1.494,.432,.590],[1.560,.460,.580],[1.600,.510,.560]],DEEP,C(...SATIN),.004,{n:close?9:5,across:3,r0:.008,r1:.004,rim:[.007,paint,PAINT,.014]});});
  },lamp(.628,.512,.088,.014),
 // (the split bumper: a bright corner on each side of the tail)
 (ctx,{CHROME,steel})=>{const {twin,stern,line,hi,close}=ctx;if(!hi)return;twin(()=>{line(stern,[[.200,.545],[.300,.520],[.600,.512],[.800,.520]],close?.020:.018,steel,CHROME,.030);});});
const shakerTA=c=>ctx=>recoat(ctx,0,([x,y,d],q)=>x<.215&&y>.80&&d>1.02&&d<1.575&&alike(q,ctx.paint),lin(c),ctx.PAINT);
const lipTA=lip(4.60,4.90,.80,.062,.016);
const bird77=(c,more)=>({open:true,after:all(faceTA,lipTA,shakerTA(c)),...more});

const own=(face,cars)=>({pack:olds,car:'olds442',shape:{plain:true,cuts:FEW,...calm},drop:any(redLine,mouths,stern71,grilles,panels),wheel:five,after:face,bay:iron,cars});
const goats={pack:goat,car:'goat67',drop:white67,wheel:five,bay:iron};
export const pack=donorPack([
 {pack:chevelle69,car:'chevelle69',shape:dark,drop:any(redLine,vents69),wheel:five,bay:iron,after:all(blank(.668,.056,.0062),sill(.262)),cars:{'100-26797':{open:true},'100-54541':{open:true,shape:{cabin:{paint:'#17181a',matt:true}}},'hundred-m1678':{open:true,shape:seats('#ece4d2','#c8611f')}}},
 // (the one with a slot in its lid, and the two whose lid carries a pair of tall scoops; each with its blade)
 {pack:olds,car:'olds442',shape:{plain:true,...dark,cuts:FEW},drop:any(redLine,mouths,stern71),wheel:six,bay:high.bay,cars:{
  '100-24559':{open:true,after:all(face69,high.after,wing({ink:lin('#141517')}),foil(false))},'100-26266-olds':{open:true,after:all(face69,sill(.268),high.after,wing())},'100-20795-442':{open:true,after:all(face69,sill(.268),high.after,wing())}}},
 own(faceGS,{'100-54529':{open:true,shape:dark,after:all(wing({h:.085,up:0,top:lin('#17181a')}),foil(false))},'100-29778-gsx':{open:true,shape:dark,after:all(wing({h:.085,up:0,ink:lin('#17181a')}),foil(false))}}),
 own(face70,{'100-b2277-green':{shape:dark,after:foil(false)},'100-b2277-red':{shape:dark,after:foil(false)}}),
 own(face71,{'100-57339':{open:true,shape:dark},'100-29778-chevelle':{open:true,shape:pale}}),
 {...goats,cars:{'hundred-j2811':{open:true,shape:pale},'100-b2276-aqua':{shape:dark,after:rings},'100-b2276-black':{shape:dark,after:rings}}},
 {pack:nova,car:'nova68',shape:dark,after:sill(.256,true),drop:plain70,wheel:five,bay:iron,cars:{'hundred-m1679':{open:true}}},
 {pack:{...monte,openers:bounce},car:'monte70',shape:low,drop:white70,after:blank(.705,.048,.0058,true),cars:{'100-24053':{wheel:wires,shape:seats('#a9b23c','#8c9340')},
  '100-20973-monte':{open:true,wheel:gold,shape:{...seats('#dfdfd4','#8eaa92'),cabin:{paint:'#a9542d'}}},'100-26778-monte-purple':{open:true,wheel:gold,shape:seats('#b59668','#9d815f')},'100-26778-monte-yellow':{open:true,wheel:gold,shape:seats('#486e36','#395928')}}},
 {pack:firebird,car:'firebird',after:all(mark,gills),wheel:five,bay:iron,cars:{'100-firebird-22055-green':{open:true,after:hide('#e2dcbe','#c3ba90')},'100-56579-blue':{open:true,after:hide('#232427','#17181a'),drop:thread},'100-56579-green':{open:true,after:hide('#232427','#17181a'),drop:thread}}},
 {pack:hotbird,car:'hotbird',shape:{cuts:FEW},drop:any(redLine,nose77,deck77,slats77),wheel:five,bay:iron,cars:{'100-29691-firebird':bird77('#eceae2',{shape:pale}),'100-29692-firebird':bird77('#c9a63c',{shape:dark}),'hundred-j2819':bird77('#2f74c4',{shape:pale})}},
]);
