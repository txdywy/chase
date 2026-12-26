// What the sports cars of the 100% series share (road100-fine-16.js and on): rolled flanks, round tail lamps, moulded aeroscreen frames,
// a nose or a tail that tips up over the engine, and the engine under it. No scans, no third-party meshes, no marks.
import {lin} from './mesh.js?v=5';
import {lipOver} from './road100-tailor.js?v=1';
import {mix,unit,smooth} from './road100-trim.js?v=1';

// A flank: c(d): the height where it is widest; soft(d): how much of its roll inwards above that stays; add(d, y): what stands out of it; edge(d): how sharp the
// step under it is.
export const flank=({c,soft=()=>1,add=()=>0,tuck=.060,lip=.012,skirt,roll=.026,edge=()=>1})=>(d,y,{w,t,top,axles})=>{const m=c(d);return w-.014-roll*unit((y-m)/.20)**1.7*soft(d)-.012*edge(d)*smooth((m-y)/.06)*(1-smooth((m-.18-y)/.16))+add(d,y)-tuck*smooth((.46-y)/.22)-.006*t+lipOver(skirt?axles.slice(0,1):axles,d,y,top,lip);};
export const hemOf=(L,mid=.262,nose=.350,tail=.390)=>(d,open)=>Math.max(open,d<.50?mix(nose,mid,smooth(d/.45)):d>L-.70?mix(mid,tail,smooth((d-L+.70)/.66)):mid);
// A curve through [distance, value] points, eased between them.
export const curve=p=>d=>{let i=1;while(i<p.length-1&&d>p[i][0])i++;const [a,b]=[p[i-1],p[i]];return mix(a[1],b[1],smooth((d-a[0])/(b[0]-a[0])));};
export const chromeWheel={polished:true,bright:true,hub:true,twist:0,tone:'#dcdee0',cap:'#e4e6e8',caliper:'#1c1d20'};
// the pane of a vent: from its foot ahead and behind (distance, height, across) up to a point q
export const vent=(t,a,b,q)=>{const {g,grid,range,mix,dz,glass,GLASS}=t,n=t.hero?6:t.close?5:3;grid(g,range(n,u=>range(n,v=>{const k=v*.94;return [mix(mix(a[2],b[2],u),q[0],k)-.002,mix(a[1],q[1],k),mix(dz(mix(a[0]+.02,b[0]-.01,u)),q[2],k)];})),glass,GLASS,false);};
// the frame of an open car's screen in one colour, up its side and over the top
export const frame=(t,c,m,w=.0150,k=.985)=>{const {close,range,screen,g,mix,twin,hi}=t;if(!hi)return;const e=[...range(close?9:5,u=>screen(0,mix(.02,.97,u),k)),...range(close?11:5,u=>screen(0,.985,mix(.97,0,u)))].map(p=>[p[0],p[1]+.004,p[2]]);twin(()=>g.tube(e,w,w*.9,{sides:close?6:4,c,m}));};
// Wipers at the foot of the screen.
export const wipers=(t,c,m)=>{const {close,screen,rod,dz}=t;if(!close)return;for(const [a,b] of [[-.62,-.06],[.04,.60]]){const p=screen(0,.05,Math.abs(a)),q=screen(0,.10,Math.abs(b));const at=(p,s)=>[Math.sign(s)*p[0],p[1]+.012,p[2]-dz(0)-.012];rod([at(p,a),at(q,b)],.0055,c,m,4);}};

// What stands in the bay: rails, axle and drums, a cooler and a wall at its end, and an engine that stays under the skin.
// D: the middle of the engine; end: the wall; kind: 'v' (two covers), 'six' (one long cover, carburettors beside it), 'ram' (runners across the top)
export function motor(kit,api,ctx,{D,end,kind='v',cover,block=[.13,.135,.145],plain,len=.66,rad=.26,wall=true,trays=true}){ // (plain: no belt)
 const {C,CHROME,METAL,steel,red,rubber,enamel,grille,grid,range,pair}=kit,{g,G,S,bonnet,dz,paint,PAINT}=ctx,T=api.tools(ctx),{box,rod,pipe,drum,form,cap}=T;
 const satin=C(.42,.1,.35),cast=C(.36,.75,.1),ink=[.012,.013,.015],alloy=[.46,.47,.49],chrome=[steel,CHROME],lid=cover?[lin(cover),C(.30,.05,.70)]:chrome,F=S.floor(D)+.012;
 const top=(d0,d1,x)=>Math.min(...[0,.25,.5,.75,1].flatMap(t=>[0,x*.5,x].map(v=>bonnet(mix(d0,d1,t),v)[1]))),y=Math.min(.86,top(D-len/2,D+len/2,.34)-.052),a=D-len/2,b=D+len/2,W=d=>Math.max(...[0].concat(S.body.filter(r=>r[0]<=d+.3).map(r=>r[3])))-.16;
 if(trays){grid(g,range(6,t=>[-.52,-.26,0,.26,.52].map(x=>[x,F,dz(mix(rad+.03,end-.01,t))])),ink,satin,true);
  if(wall)grid(g,range(4,t=>range(10,u=>{const x=mix(-1,1,u)*W(end);return [x,mix(F,bonnet(end-.004,Math.abs(x))[1]-.030,t),dz(end-.004)];})),paint.map(v=>v*.62),PAINT,false);}
 box(0,mix(F,y,.40),D,.34,(y-F)*.66,len*.94,block,cast);box(0,F+.05,D+.02,.26,.09,len*.70,alloy,cast);
 if(kind==='six'){form(0,[[a,.19,y-.12,y-.010],[a+.02,.23,y-.125,y],[b-.02,.23,y-.125,y],[b,.19,y-.12,y-.012]],...lid,{e:4,seg:18});rod([[0,y+.002,a+.05],[0,y+.002,b-.05]],.008,...chrome,6);
  api.each(3,a+.14,b-.14,d=>{drum([-.215,y-.090,d],'y',[[.050,-.05],[.052,.030],[.040,.044],[.0005,.046]],...chrome,16);rod([[-.215,y-.10,d],[-.10,y-.11,d]],.030,alloy,cast,10);});
  api.each(6,a+.07,b-.07,d=>{rod([[.10,y-.075,d],[.22,y-.10,d+.01],[.30,y-.20,d+.05],[.30,y-.30,d+.12]],.022,...chrome,9);rod([[.02,y,d],[.055,y+.012,d+.01],[.115,y-.05,d+.03]],.0055,ink,rubber,4);});}
 else{pair(g,()=>{form(.205,[[a,.13,y-.150,y-.038],[a+.022,.165,y-.156,y-.012],[b-.022,.165,y-.156,y-.010],[b,.13,y-.150,y-.036]],...lid,{e:4,seg:16});for(const x of [.170,.205,.240])rod([[x,y-.0105,a+.06],[x,y-.0085,b-.06]],.0055,...lid,5);
   api.each(4,a+.09,b-.09,d=>{pipe([[.275,y-.145,d],[.350,y-.165,d+.01],[.370,y-.27,d+.06]],.027,...chrome,9);pipe([[.275,y-.09,d+.04],[.300,y-.02,d+.04],[.205,y-.004,d+.03],[.060,y-.05,b]],.0055,red,rubber,5);});});
  if(kind==='ram'){box(0,y-.050,D,.20,.075,len*.78,ink,satin);api.each(5,a+.08,b-.08,d=>rod([[-.180,y-.052,d],[-.06,y-.012,d],[.06,y-.012,d],[.180,y-.052,d]],.026,alloy,cast,10));pair(g,()=>form(.115,[[a+.02,.06,y-.075,y-.010],[a+.04,.08,y-.080,y-.002],[b-.04,.08,y-.080,y-.002],[b-.02,.06,y-.075,y-.010]],alloy,cast,{e:4,seg:12}));}
  else{drum([0,y-.050,D-.02],'y',[[.0005,-.03],[.150,-.028],[.156,-.020],[.156,.020],[.146,.034],[.050,.040],[.0005,.040]],...chrome,30);if(ctx.hero)drum([0,y-.010,D-.02],'y',[[.016,-.01],[.016,.010],[.0005,.012]],...chrome,10);drum([0,y-.10,b+.02],'y',[[.040,-.05],[.040,.030],[.030,.042],[.0005,.044]],[.50,.05,.02],enamel,14);}}
 // pulleys, belt and fan; the cooler ahead of them
 for(const [x,h,r] of [[0,y-.20,.060],[-.17,y-.13,.044],[.16,y-.14,.044],[0,F+.10,.066]])drum([x,h,a-.030],'z',[[.0005,-.020],[r*.8,-.018],[r,-.012],[r,.012]],...chrome,14);
 if(!plain)pipe([[-.17,y-.085,a-.035],[0,y-.138,a-.035],[.16,y-.095,a-.035],[.205,y-.14,a-.035],[.066,F+.10,a-.035],[-.066,F+.10,a-.035],[-.215,y-.13,a-.035],[-.17,y-.085,a-.035]],.007,ink,rubber,20);
 if(rad){const h=top(rad-.04,rad+.05,.30)-.050;if(h>F+.08){box(0,(F+h)/2,rad,.62,h-F,.050,ink,grille);form(0,[[rad-.045,.60,h-.022,h+.004],[rad-.030,.64,h-.026,h+.010],[rad+.030,.64,h-.026,h+.010],[rad+.045,.60,h-.022,h+.004]],alloy,cast,{e:4,seg:14});pipe([[.12,h-.03,rad+.02],[.12,h-.02,mix(rad,a,.5)],[.05,Math.min(h-.02,y-.10),a]],.022,ink,rubber,8);}}
 // battery, bottles, a servo, along the wall
 const q=end-.13,h=Math.min(y-.02,top(q-.09,q+.07,.46)-.07);if(wall&&trays){box(-.42,h-.09,q,.15,.18,.16,ink,satin);for(const d of [-.04,.04])cap(-.42,h+.008,q+d,.012,d<0?red:[.02,.02,.02],enamel);drum([.40,h-.09,q+.02],'z',[[.0005,-.075],[.085,-.055],[.092,0],[.085,.045]],...chrome,20);form(.40,[[q-.16,.06,h-.07,h+.01],[q-.15,.08,h-.075,h+.018],[q-.07,.08,h-.075,h+.018],[q-.06,.06,h-.07,h+.01]],...chrome,{e:4,seg:10});}
 pair(g,()=>rod([[.36,F+.03,rad+.05],[.36,F+.03,end-.01]],.034,ink,satin,8));void G;
}
// Axle and brakes seen once a nose or a tail is up: beam of r at the distance d, half the track x.
export const hubs=(kit,api,ctx,rear)=>{const {C,METAL,steel}=kit,{G,S}=ctx,{rod,drum}=api.tools(ctx),d=S.front+(rear?G.WB:0),r=rear?G.rR:G.rF,x=(rear?G.trackR:G.trackF)/2,ink=[.02,.021,.024],satin=C(.42,.1,.35);
 rod([[-x,r,d],[x,r,d]],.026,steel,METAL,8);kit.pair(ctx.g,()=>{rod([[.30,r-.06,d-.02],[x-.08,r-.05,d]],.018,ink,satin,6);rod([[.34,r+.16,d+.02],[x-.10,r-.03,d]],.026,ink,satin,8);drum([x-.09,r,d],'x',[[.0005,.03],[.10,.028],[.105,.01],[.105,-.03],[.0005,-.03]],ink,satin,18);});};

// (keep: what stays where it is)
// The whole nose (or tail) tips up: what lies ahead of `end` (behind it, for a tail) and above `low` turns about pin [height, distance].
// (sills: what hangs under a door stays there)
export const sills=(c,t,parts)=>t>=parts.features&&c[1]<.40&&Math.abs(c[0])>.70&&c[2]>1.20;
export const clam=(kit,api,{end,low=.30,pin,tail,engine,lean=0,keep=()=>false})=>(ctx,parts)=>{const {S,paint,PAINT}=ctx,s=tail?-1:1,n=Math.hypot(1,lean),front=S.floor,r=tail?ctx.G.rR:ctx.G.rF,ax=S.front+(tail?ctx.G.WB:0); // (the tray and the axle under the body stay on the road)
 api.carve(ctx,[{pick:([x,y,d],t)=>t<parts.cabin&&Math.abs(x)<.80&&y<front(d)+(Math.abs(x)<.50?.030:.010)&&(tail?d>end-.02&&d<S.length-.16:d<end+.02&&d>.16)},
  {pick:(c,t)=>(t<parts.cabin||t>=parts.features)&&!(t>=parts.features&&Math.abs(c[0])<.74&&(c[1]<.345&&(tail?c[2]<end+.6:c[2]>1.15)||Math.hypot(c[1]-r,c[2]-ax)<.15&&Math.abs(c[0])<.71))&&!keep(c,t,parts),cut:[[0,lean*s/n,s/n,(end*s+lean*s*.6)/n],[0,-1,0,-low]],hinge:[7,0,...pin],back:(r,t)=>t<parts.cabin?[.012,paint.map(v=>v*.55),PAINT]:null}],kit);
 engine(ctx);};
// Slides an outline on the bonnet, [distance, inner edge, outer edge], in from the shoulder it would hang over: [outline, how far it moved].
export const seat=({S},pts)=>{const w=d=>{const b=S.body;let i=1;while(i<b.length-1&&d>b[i][0])i++;const [p,q]=[b[i-1],b[i]];return mix(p[3],q[3],unit((d-p[0])/(q[0]-p[0])));},s=Math.min(0,...pts.map(([d,,x])=>w(d)-S.shoulderAt(d)[0]*.86-x));return [pts.map(([d,a,b])=>[d,a+s,b+s]),s];};
// Keeps the roll of a shoulder clear of the wheel openings: over them it is no deeper than the skin above the opening. hubs: the radii of the tyres.
export const fit=(shape,hubs)=>{const {body,arches,shoulderAt,front}=shape,own=shoulderAt||(()=>shape.shoulder),yh=d=>{let i=1;while(i<body.length-1&&d>body[i][0])i++;const [p,q]=[body[i-1],body[i]];return mix(p[2],q[2],unit((d-p[0])/(q[0]-p[0])));};
 return wb=>({...shape,shoulderAt(d){const [rx,ry]=own(d);let k=ry;[front,front+wb].forEach((a,j)=>{const [R,lift]=arches[j],s=Math.abs(d-a)/R;if(s<1.25)k=Math.min(k,mix(yh(d)-hubs[j]-lift-R*Math.sqrt(Math.max(0,1-Math.min(1,s)**2))-.016,ry,smooth((s-.98)/.27)));});return [rx,Math.max(.030,k)];}});};
