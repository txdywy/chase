// Convention cars, set v: artwork and trim, from photographs of each car. The bodies that the garage did not have (EK9, E39, S15, S14,
// the winged 992) are drawn here anew, from measurements of the castings; no badges, logos or sponsors.
import {studio,glazed,several,sheets,overWing,uncover} from './roadconv-kit.js?v=2';
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {alike,recoat,sift} from './road100-fine.js?v=1';
import {S35,r35} from './roadr35.js?v=2';
import {STRIDE,lin} from './mesh.js?v=5';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
const bare=()=>true;
// Glazing in a colour, seen through as far as k lets it (over .8: dyed).
// (k above .8: the finish shader dyes the pane; below it the glass stays clear)
const smoke=(col,k)=>(ctx,{GLASS})=>{const {g}=ctx,c=lin(col);for(let i=0;i<g.v.length;i+=STRIDE)if(g.v[i+9]===GLASS[0]){for(let j=0;j<3;j++)g.v[i+6+j]=c[j];g.v[i+11]=k;}};
// The artist's desk for a car of these figures (the atlas is the usual one, see roadpaint.js).
const desk=(t,{L,H,front,wb,rake=0})=>studio(t,{front,wb,rake,half:Math.max(2.4,L*.56),y:Math.min(1,1.55/H)});
// A pennant of three tongues that streams back from x0: where the castings wear the maker's banner. The word on it is a plain one.
const pennant=(s,x0,x1,lo,hi,body,edge,w=.010,text,ink,size=.40)=>{
 const X=u=>mix(x0,x1,u),Y=v=>mix(lo,hi,v),path=(m,l,b)=>{m(X(0),Y(.34));
  for(const q of [[.03,.74,.20,.98,.44,.88],[.60,.80,.80,.80,1,.98],[.90,.78,.82,.66,.73,.60],[.80,.60,.88,.56,.96,.46],[.86,.44,.78,.40,.70,.36],[.75,.30,.82,.20,.89,.08],[.70,.08,.56,.14,.42,.08],[.26,.02,.07,.06,0,.34]])b(X(q[0]),Y(q[1]),X(q[2]),Y(q[3]),X(q[4]),Y(q[5]));};
 if(edge)s.trace(path,{line:edge,w:w*2});if(body)s.trace(path,{fill:body});
 if(text)s.cut(text,X(.36),Y(.49),(hi-lo)*size,ink,null,0,{slant:1,squash:.9});
};
// Weave of carbon under lacquer: two rows of dots out of step, laid over a dark field on the deck.
const weave=(s,d0,d1,half,c,p=.030)=>{for(let i=0,d=d0;d<d1;d+=p*.5,i++)for(let x=(i%2)*p*.5;x<half(d);x+=p)for(const q of x?[-1,1]:[1])s.fill(c,...rect(d,q*x-p*.17,d+p*.30,q*x+p*.17));};

// ---- the workbench: what the bodies below are fitted out with ----
const bench=(ctx,kit)=>{
 const {g,G,hero,hi,close,far,paint,PAINT,bonnet,side,dz,line,patch,twin,blob}=ctx,{C,CHROME,METAL,LENS,LIGHT,steel,seal,grille,rubber,enamel,range,grid,tint}=kit,{dense,blade}=forms26(kit),{tag}=parts26(kit),club=clubTools(kit),{letters,spin,turned}=club,{tip,box,rod,drum}=club.shop(ctx);
 const q={ink:[.012,.013,.015],deep:[.004,.005,.007],satin:C(.40,.08,.35),gloss:C(.16,.05,.89),silver:[.62,.64,.67],bright:[.80,.82,.84],cast:C(.24,.80,.35),shut:tint(paint,Math.max(...paint)<.02?3.2:.16),soft:tint(paint,Math.max(...paint)<.02?1.5:.45),ruby:lin('#c41420'),amber:lin('#f0843a')};
 const seam=(f,pts,w=.0040,c=q.shut)=>hi&&line(f,close?dense(pts,.09):pts,w,c,seal,.004);
 // a slat of the front: a dark ledge from the middle to u1, section [height, out]
 const ledge=(f,u1,sec,c,m,{n=24,fade=.08}={})=>grid(g,range(hero?n:close?n*.55|0:hi?8:2,t=>{const u=u1*t,k=smooth((u1+.02-u)/fade);return sec.map(([y,l],i)=>f(u,typeof y==='function'?y(u):y,i&&i<sec.length-1?l*k+.002:l));}),c,m);
 const skirt=(d0,d1,y0,y1,out,c=paint,m=PAINT)=>twin(()=>grid(g,range(hero?18:close?10:4,t=>{const d=mix(d0,d1,t),k=smooth(t/.05+.15)*smooth((1-t)/.05+.15),h=y1-y0;return [[y1,.002],[y1-h*.12,out*.55*k],[y1-h*.40,out*k],[y0+h*.16,out*k],[y0,out*.6*k],[y0+.004,-.06]].map(([v,l])=>side(d,v,l));}),c,m));
 const handle=(d0,d1,y,{c=paint,m=PAINT,well=true}={})=>{if(!hi)return;if(well)blob(side,[[d0,y-.018,y+.018],[(d0+d1)/2,y-.030,y+.026],[d1,y-.016,y+.018]],q.shut,PAINT,.002,{n:10,across:3,r0:.02,r1:.02});patch(side,[[d0+.010,y-.004,y+.010],[d0+.030,y-.008,y+.016],[d1-.030,y-.008,y+.016],[d1-.010,y-.004,y+.010]],c,m,.014,3,3);};
 const mirror=([x,y,d],w,h,foot,{c=paint,m=PAINT,e=2.8,l=1}={})=>{if(far)return;rod([foot,[x-w*.40,y-h*.45,d+.015]],.018,q.ink,q.satin);
  g.loft([[-.090,.30,.36],[-.058,.80,.80],[-.005,1,1],[.036,1,1],[.043,.92,.90]].map(([v,a,b])=>({z:dz(d+v*l),x,w:w*a,top:y+h*b,bot:y-h*b*.90,e})),{seg:close?18:8,sub:close?2:1,c,m});
  if(hi)grid(g,[-1,1].map(a=>[-1,1].map(b=>[x+a*w*.38,y+b*h*.62,dz(d+.0445*l)])),q.bright,CHROME);};
 // a blade from side to side: [x, front, rear, height, thickness], mirrored; from: the first station that stands on the car
 const wing=(st,{c=paint,m=PAINT,rise=.012,ends=false}={})=>{
  const full=[...st.map(([x,...r])=>[-x,...r]),...st.slice(0,-1).reverse()];if(st.at(-1)[0]!==0)full.splice(st.length-1,1,full[st.length-1],[st.at(-1)[0],...st.at(-1).slice(1)]);
  const sec=(f,b,y,h)=>[[f,y-h*.2],[f+(b-f)*.05,y+h*.35],[mix(f,b,.30),y+h*.55],[mix(f,b,.66),y+h*.50+rise*.55],[b-.010,y+h*.30+rise],[b,y+rise],[b-.008,y-h*.20+rise],[mix(f,b,.60),y-h*.35+rise*.3],[mix(f,b,.20),y-h*.50],[f,y-h*.2]].map(([d,v])=>[d,v]);
  grid(g,full.map(([x,f,b,y,h])=>(far?sec(f,b,y,h).filter((_,i)=>i%3===0):sec(f,b,y,h)).map(([d,v])=>[x,v,dz(d)])),c,m,true);
  if(!ends)for(const k of [0,full.length-1]){const [x,f,b,y,h]=full[k];grid(g,[[mix(f,b,.02),0],[mix(f,b,.35),1],[b-.004,.3]].map(([d,u])=>[-1,1].map(s=>[x,y+rise*unit((d-f)/(b-f))+s*h*.45*u,dz(d)])),c,m,k===0);}
 };
 // words that lie on a blade and are read from behind the car
 const words=(text,d,y,w,h,col=[.80,.80,.78])=>{if(close)letters(g,(x,v,l)=>[x,y+l-v*.10,dz(d-v)],text,0,0,w,h,col,enamel,{lift:.004,pen:.17,gap:1.35});};
 const plate=(y,text,c,t,{w=.290,h=.125,out=.012}={})=>tag(ctx,y,ctx.rear(0,y,out)[2],1,text,lin(c),lin(t),w,h);
 const ring=(f,x,y,r,l,rings)=>{const n=close?(hero?26:16):hi?10:6;for(const [r0,r1,o,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+r*k*Math.cos(t*2*Math.PI),y+r*k*Math.sin(t*2*Math.PI),l+o))),c,m);};
 const wipers=(d,x=.62)=>{if(hi)for(const [a,b] of [[.03,x*.46],[x*.50,x]])rod([[a,bonnet(d,a)[1]+.016,d],[b,bonnet(d,b)[1]+.018,d+.012]],.0060,q.ink,rubber);};
 const tray=(d0,d1,y0,y1,w=.62)=>{if(!far)grid(g,range(close?10:4,t=>{const x=mix(-w,w,t);return [0,.4,.8,1].map(u=>[x,mix(y0,y1,u**1.5)+.02*(x/w)**2,dz(mix(d0,d1,u))]);}),[.026,.027,.030],q.satin,true);};
 return {...q,...club,dense,blade,tag,tip,box,rod,drum,seam,ledge,skirt,handle,mirror,wing,words,plate,ring,wipers,tray,strip:(f,a,b,y,h,l,c,m,n=14)=>grid(g,range(hero?n:close?n*.6|0:hi?3:2,t=>{const u=mix(a,b,t);return (hi?[[-.5,.001],[-.42,l*.8],[0,l],[.42,l*.8],[.5,.001]]:[[-.5,l],[.5,l]]).map(([k,o])=>f(u,(typeof y==='function'?y(u):y)+k*h,o));}),c,m)};
};

// ---- 1993 Cobra R: skirts in the body's own colour, as every one of these three wears them ----
const FOX={L:4.562,H:1.340,front:.930,wb:2.553};
const SKIRT=[.040,.041,.046];
const HATCH={cabin:{trim:.042,margin:[.930,.890]}};
const cobra=({strip,wing,plate,ground,ink,tips})=>(ctx,kit)=>{
 const b=bench(ctx,kit),{paint,PAINT,G,bonnet,rear,hi,far,twin,side,line,close,stern,prow}=ctx,{seal,enamel}=kit;
 recoat(ctx,0,(p,c)=>alike(c,SKIRT)&&p[1]<.5,paint,PAINT);
 // the chrome bead on the strip goes; the strip itself in the show's colour
 sift(ctx,0,(p,c)=>p.every(([x,y,d])=>x>.70&&y>.462&&y<.486)&&c[0]>.25);
 // no lamps in the two round holes of the apron
 sift(ctx,0,(p,c)=>p.every(([x,y,d])=>x>.54&&x<.69&&y>.25&&y<.345&&d<.24)&&c[0]>.4);
 if(wing)recoat(ctx,0,([x,y,d],c,m)=>d>4.02&&d<4.56&&x<.82&&m[0]===PAINT[0]&&m[1]===PAINT[1]&&m[3]===PAINT[3]&&(y>(x<.755?bonnet(d,x)[1]+.004:.896)||x>.19&&x<.75&&y>bonnet(d,x)[1]-.014&&d>4.24&&d<4.52&&c[0]<0),lin(wing),b.satin);
 if(strip&&!far)twin(()=>{const s=lin(strip);for(const [a,e] of [[1.320,3.085],[3.885,4.440]])b.strip(side,a,e,.494,.044,.008,s,b.satin,20);b.strip(side,.260,.540,.494,.044,.008,s,b.satin,5);b.strip(prow,0,.98,.516,.044,.010,s,b.satin,20);b.strip(stern,0,.98,.516,.044,.010,s,b.satin,20);});
 if(hi)b.plate(.712,plate,ground,ink,{w:.280,h:.130,out:.018});
 if(wing&&close)b.words('LA 37',4.45,1.062,.300,.050);
};
// five spokes that fork at the hub, chromed: the wheel of the strip cars
const YS=o=>({matt:false,count:5,split:.268,width:.0125,lip:.030,twist:0,caliper:undefined,dish:.050,polished:true,bright:true,hub:true,cap:undefined,tone:'#dfe2e5',taper:[1.10,.94,.90,1.20],...o});
const ribs=o=>({matt:false,count:10,width:.0135,lip:.030,twist:0,caliper:undefined,dish:.050,polished:true,bright:true,hub:true,cap:undefined,taper:[.92,.86,1.30,2.10],...o});

// ---- 2022 GT500: its shell is told apart by its key in roadmodels.js, so what makes it is given here as functions of the shape ----
const GT={
 seat:2.91,columns:14,fan:34,thin:true,
 trimming:['#c01820','#141518',true],
 shoulderAt(d){const r=smooth((d-2.986)/.443)*smooth((4.591-d)/.365),f=smooth((d-.22)/.436)*smooth((1.709-d)/.438);return [.091+.099*r+.042*f,.077+.128*r+.041*f];},
 cabin:{crown:.051,taper:.50,pillarless:true,lean:-.06,trim:.026,header:.052,margin:[.880,.830]},
 clearance:.022,ownDoors:true,
 sideWidth(d,y,{w,t,axles}){
  const rear=d-axles[1][0],reach=.66,dist=Math.min(...axles.map(([a])=>Math.abs(d-a))),fl=.019*smooth((reach-dist)/(reach-.226));
  const arch=.027*smooth((.792+Math.min(0,rear)*.46*(y-.67)-Math.abs(rear))/.341),belt=smooth((d-1.30)/.62)*(1-smooth((d-2.72)/.62)),scallop=.022*Math.sin(t*Math.PI)**2,crease=.006*Math.exp(-(((t-.13)/.10)**2));
  return w+arch*smooth((1.002-y)/.49)*(1-smooth((rear+.615)/.436))+(d<2?fl*smooth(t*2.3):0)+.007*Math.sin(t*4.3)-.032*t**4+belt*(crease-scallop)-.043*smooth((.4-y)/.235)*smooth((rear-.32)/.265);
 },
 bonnet(d,x,{yc,yh,t,f}){const hood=smooth(d/.58)*(1-smooth((d-1.19)/.46)),cowl=.072*(1-smooth((t-.347)/.154))-.032*Math.sin(Math.PI*unit((t-.51)/.44))**2;return mix(yc,yh,f)+.006*Math.sin(t*Math.PI)**2+hood*cowl;},
 hem:(d,open)=>open+.06*smooth((d-4.19)/.48)+.044*smooth((d-4.165)/.192)*smooth((4.813-d)/.32),
};
// The donor's coiled emblems and the word across its tail stay out.
const gtdrop=(p,c)=>p.every(([x,y,d])=>x>.80&&y>.63&&y<.785&&d>1.52&&d<1.62)||p.every(([x,y,d])=>x<.032&&y>.50&&y<.63&&d<.25)||p.every(([x,y,d])=>x<.40&&y>.70&&y<.87&&d>4.6)&&c[0]>.1;
const code=(ctx,kit)=>{
 const b=bench(ctx,kit),{paint,PAINT,side,front,rear,twin,blob,hi,close,G}=ctx;
 // splitter, fences and the frame of the mouth are red here
 recoat(ctx,0,([x,y,d],c,m)=>d<.62&&y<.42&&m[0]===kit.CARBON[0]&&m[3]===kit.CARBON[3],paint,PAINT);
 twin(()=>{
  // silver panel between the lamps, black ends of the skirts, a slot of lamps
  blob((x,y,l)=>{const p=rear(x,.79);return [x,y,p[2]+.06+l-.73*(y-.789)**2];},[[-.02,.712,.858],[.340,.712,.858],[.386,.728,.846]],[.70,.72,.74],kit.CHROME,.016,{n:12,across:4,r0:0,r1:.02});
  if(hi)b.skirt(1.42,3.28,.150,.215,.020);
  if(hi)blob(side,[[3.02,.130,.200],[3.16,.128,.300],[3.270,.128,.350],[3.300,.140,.340]],b.ink,b.satin,.024,{n:12,across:4,r0:.03,r1:.02});
  if(hi)blob(side,[[1.440,.130,.300],[1.500,.130,.240],[1.60,.132,.180]],b.ink,b.satin,.024,{n:8,across:3,r0:.01,r1:.03});
  // a bar of the body's colour across the mouth, the two stripes running down over it
  b.strip(front,0,.470,.505,.066,.030,paint,PAINT,14);if(hi)b.strip(front,.020,.255,.505,.050,.034,[.90,.89,.86],kit.enamel,8);
  // a plain filler cap high on the quarter
  if(hi){const f=(d,y,l)=>{const q=ctx.pane(d,y);return [q[0]+l,q[1],q[2]];};b.ring(f,3.760,1.075,.046,.004,[[.72,1,0,kit.steel,kit.CHROME],[.0005,.74,.002,b.ink,b.satin]]);}
  // Door and lid lines, handle, mirrors.
  b.seam(side,[[1.667,.841],[1.691,.738],[1.677,.502],[1.696,.34],[1.749,.243],[1.802,.230],[2.81,.230],[2.894,.256],[2.977,.402],[3.038,.565],[3.091,.788],[3.038,.873]]);
  b.handle(2.800,3.030,.815,{well:false});
  b.mirror([.950,1.005,1.830],.185,.060,[.770,.930,1.870],{c:paint});
 });
 if(hi)b.plate(.468,'LA 39TH','#101216','#e8d020',{w:.330,h:.140,out:.026});
 if(close)b.words('39TH LA 2025',4.600,1.318,.80,.060);
};
const TEN=o=>({matt:true,unpolished:true,lace:undefined,count:10,width:.0115,lip:.018,twist:0,caliper:undefined,dish:.034,hub:false,cap:'#6a5a50',capRadius:.030,taper:[.90,.80,.86,1.30],...o});

// The flank of a road coupe: rolled in towards the sill, arches that swell over the wheels, a fold at the height fold(d), a skirt that turns out.
const panels=({arch=[.018,.020],spread=.21,roll=.026,waist=.012,fold,proud=.007,skirt=0,low=.24})=>(d,y,{w,t,top,axles})=>{
 let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot((d-a)/1.10,Math.max(0,y-r))-r-.026;o=Math.max(o,arch[k]*smooth((spread-q)/spread)*smooth((top+.012-y)/.12));o+=.005*bump(q-.010,.020)*smooth((y-.16)/.1);});
 const [f,b]=axles,mid=smooth((d-f[0]-.45)/.35)*(1-smooth((d-b[0]+.75)/.35)),c=fold?y-fold(d):9,on=d>f[0]&&d<b[0]?1:0;
 return w+.004*Math.sin(Math.PI*Math.min(1,t*1.1))-roll*t**2.8-waist*mid*bump(t-.62,.30)+o+(fold?(c>0?proud*Math.exp(-c/.05):proud*bump(c,.030)):0)+skirt*on*smooth((low-y)/.05);
};
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
const feet=(ctx,x,rows,c,m,e=4)=>ctx.twin(()=>ctx.g.loft(rows.map(([d,w,bot,top])=>({x,z:ctx.dz(d),w,bot,top,e})),{seg:ctx.close?12:6,sub:ctx.close?2:1,c,m}));
// what every shape below sets aside of its donor's
const CLEAR={shoulderAt:undefined,rake:undefined,crown:0,relief:undefined,thin:undefined,dash:undefined,eye:undefined,well:undefined,arches:undefined,cuts:FINE,valley:undefined,lid:undefined,hood:undefined,crease:undefined,ledge:undefined,stations:undefined,columns:undefined,fan:undefined,dish:undefined,mid:undefined,fold:undefined,hem:undefined,floor:undefined,bonnet:undefined,pull:.090,flare:[0,.5,.6],sidewall:[.004,.004],ownDoors:true,crisp:.010,fairing:.12,clearance:.028};
const CAB={drop:undefined,slant:undefined,oval:undefined,lean:0,plan:undefined,heel:undefined,closed:undefined,own:undefined,paint:undefined,chrome:undefined,wrap:undefined,pillars:undefined,pillarless:undefined,frame:undefined,cap:undefined,cover:undefined,flat:undefined,roofHole:undefined,targa:undefined,pull:undefined,outline:undefined,frit:.92};

// ---- Silvia of 1999: a round nose with slanted lamps, one bow of a roof, a short tail ----
const S15={L:4.350,H:1.285,front:.870,wb:2.525};
const S15S={...CLEAR,length:4.350,front:.870,sill:.092,shoulder:[.100,.080],
 shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((4.35-d)/.30);return [.100-.030*e-.020*b,.080-.030*e-.016*b];},
 body:[[0,.578,.548,.690],[.05,.610,.584,.748],[.14,.664,.644,.800],[.30,.730,.716,.836],[.55,.792,.782,.860],[.87,.838,.822,.872],[1.20,.862,.838,.868],[1.45,.874,.850,.860],[1.90,.882,.868,.856],[2.60,.908,.894,.862],[3.10,.936,.922,.874],[3.395,.946,.932,.880],[3.70,.946,.930,.872],[4.00,.930,.906,.846],[4.22,.902,.868,.806],[4.35,.872,.830,.752]],
 nose:[[.080,.040],[.110,.006],[.190,.010],[.330,.006],[.430,0],[.500,.006],[.560,.040],[.600,.070]],
 tail:[[.215,.130],[.270,.050],[.360,.014],[.480,0],[.570,.004],[.660,.034],[.780,.062],[.870,.084]],
 sweep:[.250,.150],
 roof:[[1.58,.962],[1.76,1.082],[1.92,1.170],[2.08,1.232],[2.30,1.272],[2.55,1.282],[2.82,1.264],[3.08,1.206],[3.34,1.112],[3.56,1.010]],
 cabin:{...CAB,a:1.410,b:2.030,c:2.980,d:3.720,base:.695,roof:.525,door:2.720,quarter:3.190,taper:.40,oval:.30,crown:.030,round:.080,blend:.26,margin:[.925,.860],trim:.022,header:.050,lean:-.03},
 seat:2.36,rhd:true,trimming:['#17181b','#2a2c30',true],
 bonnet(d,x,{yc,yh,t,f}){const on=smooth((d-.10)/.25)*(1-smooth((d-1.20)/.20));return yc+(yh-yc)*f+.012*on*(1-smooth((x-mix(.20,.46,unit(d/1.3)))/.090))-.004*on*bump(x,.10);},
 sideWidth:panels({arch:[.020,.024],fold:d=>mix(.340,.420,unit((d-.9)/2.6)),proud:.005,skirt:.016,low:.22}),
 hem:(d,open)=>Math.max(open,d>3.6?mix(.092,.262,smooth((d-3.62)/.62)):.080),floor:d=>d>3.5?mix(.090,.250,smooth((d-3.5)/.6)):.090,
};
const silvia=(ctx,kit)=>{
 const b=bench(ctx,kit),{g,paint,PAINT,front,rear,side,bonnet,prow,stern,twin,blob,dz,hi,close,hero,far}=ctx,{LENS,LIGHT,CHROME,METAL,steel,grille,range,grid}=kit;
 twin(()=>{
  // Two openings side by side in the bumper, a round duct beyond them, a turned-out lip below.
  blob(prow,[[.028,.262,.404],[.200,.256,.408],[.292,.270,.396]],b.deep,grille,.004,{n:14,across:4,r0:.014,r1:.030,rim:[.008,b.soft,PAINT,.007]});
  blob(prow,[[.430,.268,.352],[.520,.246,.376],[.630,.250,.372],[.690,.270,.352]],b.deep,grille,.004,{n:16,across:4,r0:.050,r1:.060,rim:[.009,b.soft,PAINT,.008]});
  if(close)for(const y of [.300,.352])ctx.line(front,[[.034,y],[.270,y]],.0040,[.05,.052,.056],b.satin,.009);
  b.ledge(prow,1.14,[[.150,.002],[.134,.024],[.110,.038],[.088,.034],[.082,-.02]],paint,PAINT);
  b.seam(prow,[[.700,.336],[1.180,.342]],.0050);
  // Slit under the edge of the lid; lamps that run back up the wing, a projector and an amber corner inside.
  blob(prow,[[-.02,.486,.512],[.300,.484,.514],[.360,.490,.508]],b.deep,grille,.005,{n:10,across:2,r0:0,r1:.020});
  blob(prow,[[.390,.474,.500],[.520,.462,.546],[.700,.470,.594],[.880,.500,.622],[1.010,.540,.626]],[.020,.021,.024],LENS,.007,{n:24,across:5,r0:.030,r1:.050,rim:[.006,b.ink,kit.seal,.008]});
  if(hi){b.ring(prow,.640,.520,.030,.012,[[.62,1,0,steel,CHROME],[.0005,.66,.004,[.86,.88,.90],LENS]]);b.ring(prow,.770,.548,.024,.012,[[.62,1,0,steel,CHROME],[.0005,.66,.004,[.70,.72,.75],LENS]]);
   blob(prow,[[.880,.528,.600],[.960,.546,.612]],b.amber,LENS,.012,{n:8,across:3,r0:.02,r1:.03});}
  // Door, handle, the round lamp of the wing, the seam of the skirt.
  b.seam(side,[[1.500,.860],[1.470,.760],[1.462,.520],[1.480,.330],[1.530,.262],[2.560,.252],[2.640,.290],[2.700,.410],[2.740,.620],[2.752,.900]]);
  b.handle(2.440,2.660,.742);
  if(hi)b.ring(side,1.342,.500,.030,.005,[[.70,1,0,b.shut,PAINT],[.0005,.72,.003,b.ruby,LENS]]);
  b.mirror([.900,.900,1.740],.175,.058,[.760,.850,1.790]);
  if(far)return;
  b.seam(bonnet,[[.105,0],[.110,.300],[.150,.420],[.280,.560],[.60,.660],[1.00,.715],[1.300,.720],[1.345,.660],[1.355,0]]);
  b.seam(bonnet,[[3.760,0],[3.760,.600],[3.800,.655],[4.050,.640],[4.240,.610]]);
  b.seam(side,[[4.060,.700],[4.050,.430]],.0036);b.seam(stern,[[0,.560],[1.02,.566]],.0044);
  if(hi)for(const x of [.32])b.box(x,bonnet(1.10,x)[1]+.008,1.10,.030,.014,.040,b.ink,b.satin);
 });
 b.wipers(1.420,.60);
 // Tail lamps carried round the corner, amber over red; the black tray and one wide pipe.
 twin(()=>{
  blob(stern,[[.330,.690,.800],[.520,.680,.826],[.800,.690,.832],[1.000,.712,.822]],b.ink,b.gloss,.006,{n:20,across:4,r0:.020,r1:.030,rim:[.005,b.shut,PAINT,.007]});
  blob(stern,[[.350,.700,.742],[.560,.692,.748],[.980,.722,.762]],b.ruby,LIGHT,.012,{n:14,across:3,r0:.012,r1:.02});blob(stern,[[.560,.758,.816],[.780,.764,.822],[.980,.772,.812]],b.ruby.map(v=>v*1.25),LIGHT,.012,{n:12,across:3,r0:.014,r1:.02});
  if(hi)b.ring(stern,.450,.776,.024,.012,[[.0005,1,0,[.80,.80,.80],LENS]]);
  blob(rear,[[-.02,.215,.325],[.440,.215,.325],[.660,.232,.312]],b.ink,b.satin,.012,{n:14,across:4,r0:0,r1:.050});
  if(!far)for(const x of [.14,.34])b.box(x,.225,4.210,.014,.070,.260,b.ink,b.satin);
 });
 if(!far)b.tip(-.460,.262,4.372,.056);
 b.tray(3.55,4.24,.105,.215,.60);
 b.plate(.420,'NATS 23','#101216','#b99a5a',{w:.270,h:.110,out:.010});
 // A black blade on two short feet over the edge of the boot.
 const c=lin('#141518'),m=b.satin;
 b.wing([[.690,4.030,4.300,1.035,.030],[.650,4.030,4.310,1.050,.034],[.420,4.040,4.330,1.062,.034],[0,4.045,4.340,1.066,.034]],{c,m,rise:.034});
 twin(()=>grid(g,[[4.010,.985,1.060],[4.10,.968,1.090],[4.300,.990,1.118]].map(([d,a,z])=>[[.696,a,dz(d)],[.696,z,dz(d)]]),c,m,false));
 feet(ctx,.560,[[3.960,.050,.900,.930],[4.040,.056,.890,1.030],[4.180,.050,.880,1.062],[4.230,.040,.880,1.066]],c,m);
};
// ---- 240SX of 1997: the same floor under a longer tail, a sharp nose with narrow lamps, a hoop of a wing ----
const S14={L:4.420,H:1.290,front:.870,wb:2.525};
const S14S={...S15S,length:4.420,sill:.120,
 shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((4.42-d)/.30);return [.090-.030*e-.018*b,.070-.028*e-.014*b];},
 body:[[0,.580,.556,.712],[.05,.606,.586,.764],[.14,.652,.636,.804],[.30,.714,.702,.832],[.55,.780,.772,.852],[.87,.832,.816,.864],[1.20,.862,.836,.862],[1.45,.880,.852,.856],[1.90,.892,.874,.852],[2.60,.914,.900,.856],[3.10,.936,.920,.864],[3.395,.946,.930,.868],[3.70,.948,.930,.862],[4.00,.940,.916,.846],[4.26,.924,.892,.818],[4.42,.900,.862,.772]],
 nose:[[.115,.034],[.150,.004],[.240,.004],[.400,0],[.470,.006],[.500,.034],[.560,.046],[.610,.080]],
 tail:[[.220,.120],[.270,.044],[.370,.010],[.520,0],[.580,.006],[.610,.040],[.760,.056],[.900,.080]],
 sweep:[.215,.130],
 roof:[[1.60,.975],[1.78,1.092],[1.94,1.182],[2.10,1.244],[2.34,1.280],[2.62,1.288],[2.90,1.266],[3.16,1.204],[3.42,1.104],[3.66,1.000]],
 cabin:{...S15S.cabin,a:1.430,b:2.050,c:3.060,d:3.800,base:.692,roof:.530,door:2.720,quarter:3.360,taper:.60,oval:.20,margin:[.925,.880]},
 bonnet(d,x,{yc,yh,t,f}){const on=smooth((d-.12)/.25)*(1-smooth((d-1.20)/.20));return yc+(yh-yc)*f+.010*on*(1-smooth((x-mix(.22,.50,unit(d/1.3)))/.080));},
 sideWidth:panels({arch:[.016,.018],fold:d=>mix(.660,.760,unit((d-.9)/3.0)),proud:.005,skirt:.014,low:.25}),
 hem:(d,open)=>Math.max(open,d>3.6?mix(.120,.300,smooth((d-3.62)/.66)):.112),floor:d=>d>3.5?mix(.118,.290,smooth((d-3.5)/.6)):.118,
};
const zenki=(ctx,kit)=>{
 const b=bench(ctx,kit),{g,paint,PAINT,front,rear,side,bonnet,prow,stern,twin,blob,dz,hi,close,hero,far}=ctx,{LENS,LIGHT,CHROME,METAL,steel,grille,range,grid}=kit;
 twin(()=>{
  // Two slits between narrow lamps; one long mouth below with a plinth for the plate, a small lamp at each end.
  blob(prow,[[.020,.508,.548],[.250,.508,.548],[.310,.514,.544]],b.deep,grille,.005,{n:12,across:3,r0:.008,r1:.020,rim:[.005,b.soft,PAINT,.007]});
  blob(prow,[[-.02,.206,.322],[.420,.206,.322],[.560,.224,.312]],b.deep,grille,.004,{n:16,across:4,r0:0,r1:.030,rim:[.007,b.soft,PAINT,.007]});
  if(hi)for(const y of [.240,.276])ctx.line(front,[[0,y],[.470,y]],.0050,[.046,.048,.052],b.satin,.009);
  blob(prow,[[.640,.236,.290],[.720,.232,.298],[.820,.240,.292]],b.deep,grille,.004,{n:10,across:3,r0:.02,r1:.03,rim:[.005,b.soft,PAINT,.007]});
  blob(prow,[[.660,.330,.352],[.860,.334,.356]],[.55,.16,.03],LENS,.006,{n:10,across:2,r0:.010,r1:.012});
  b.ledge(prow,1.12,[[.190,.002],[.176,.018],[.146,.026],[.120,.020],[.114,-.02]],paint,PAINT);
  blob(prow,[[.350,.500,.548],[.480,.496,.574],[.700,.498,.602],[.900,.512,.614],[1.030,.540,.606]],[.10,.105,.115],LENS,.007,{n:24,across:5,r0:.012,r1:.050,rim:[.006,b.ink,kit.seal,.008]});
  if(hi){blob(prow,[[.380,.512,.546],[.500,.508,.566],[.560,.508,.572]],[.62,.64,.66],LENS,.012,{n:8,across:3,r0:.01,r1:.01});blob(prow,[[.580,.510,.576],[.780,.512,.594]],b.bright,LENS,.012,{n:10,across:3,r0:.01,r1:.01});b.ring(prow,.690,.548,.028,.015,[[.0005,1,0,[.90,.92,.94],LENS]]);blob(prow,[[.810,.518,.598],[.960,.530,.600]],[.70,.71,.72],LENS,.012,{n:8,across:3,r0:.01,r1:.03});}
  b.seam(prow,[[0,.440],[1.150,.446]],.0042);
  b.seam(side,[[1.520,.870],[1.490,.760],[1.484,.420],[1.510,.280],[1.560,.262],[2.600,.262],[2.690,.300],[2.735,.440],[2.752,.640],[2.756,.905]]);
  b.handle(2.480,2.680,.770);b.mirror([.892,.930,1.760],.170,.056,[.755,.870,1.800]);
  if(hi)blob(side,[[1.330,.520,.546],[1.400,.520,.546]],b.amber,LENS,.006,{n:6,across:2,r0:.008,r1:.008});
  if(far)return;
  b.seam(bonnet,[[.070,0],[.074,.330],[.120,.480],[.240,.620],[.60,.690],[1.00,.725],[1.330,.726],[1.372,.660],[1.380,0]]);
  b.seam(bonnet,[[3.850,0],[3.850,.610],[3.890,.660],[4.120,.650],[4.300,.625]]);
  b.seam(side,[[4.130,.640],[4.110,.440]],.0036);b.seam(stern,[[0,.592],[1.05,.596]],.0044);
  // Tail: a dark band; from the middle outwards white, two reds, amber round the corner.
  blob(stern,[[-.02,.632,.786],[.700,.632,.786],[.950,.640,.780],[1.030,.654,.770]],b.ink,b.gloss,.004,{n:22,across:4,r0:0,r1:.030,rim:[.005,b.shut,PAINT,.006]});
  for(const [x0,x1,c,m] of [[.300,.390,[.72,.76,.80],LENS],[.402,.560,b.ruby,LIGHT],[.572,.740,b.ruby,LIGHT],[.752,.980,b.amber,LENS]])blob(stern,[[x0,.646,.772],[x1,.648,.770]],c,m,.011,{n:10,across:3,r0:.008,r1:x1>.9?.030:.008});
  blob(rear,[[-.02,.236,.330],[.560,.236,.330],[.740,.250,.318]],b.ink,b.satin,.010,{n:14,across:3,r0:0,r1:.030});
 });
 b.wipers(1.440,.60);
 if(!far)b.tip(-.500,.268,4.442,.050);
 b.tray(3.60,4.30,.130,.240,.60);
 b.plate(.450,'STL 25','#e6e8ee','#2a4aa0',{w:.280,h:.118,out:.010});
 if(hi)b.box(0,.420,ctx.front(0,.420,.012)[2]-dz(0),.270,.080,.014,[.030,.031,.034],b.satin);
 // The hoop: two swept feet at the edges of the boot, one blade across them.
 const c=paint,m=PAINT;
 b.wing([[.735,4.000,4.300,1.052,.034],[.700,4.010,4.330,1.082,.038],[.560,4.030,4.352,1.100,.038],[.280,4.040,4.362,1.108,.036],[0,4.042,4.364,1.110,.036]],{c,m,rise:.030});
 feet(ctx,.700,[[3.860,.050,.890,.925],[3.960,.070,.890,1.010],[4.080,.074,.880,1.084],[4.240,.064,.880,1.100],[4.310,.040,.980,1.096]],c,m);
 b.words('25TH NATIONALS',4.130,1.148,.900,.058);b.words('ST LOUIS 2025',4.235,1.150,.840,.052);
};

// ---- Civic Type R of 1999: a short nose, a high waist, a roof that ends in a spoiler over a small steep hatch ----
const EK9={L:4.150,H:1.355,front:.860,wb:2.620};
const EK9S={...CLEAR,length:4.150,front:.860,sill:.158,shoulder:[.080,.064],rhd:true,clearance:.030,
 shoulderAt(d){const e=1-smooth(d/.26),b=1-smooth((4.15-d)/.24);return [.080-.026*e-.030*b,.064-.022*e-.024*b];},
 body:[[0,.628,.604,.700],[.05,.662,.640,.756],[.14,.712,.698,.794],[.30,.768,.758,.820],[.55,.822,.812,.840],[.86,.864,.850,.852],[1.15,.892,.872,.852],[1.42,.914,.888,.848],[1.90,.930,.912,.846],[2.50,.956,.944,.846],[3.10,.990,.980,.852],[3.48,1.012,1.004,.858],[3.78,1.030,1.022,.848],[3.98,1.040,1.030,.822],[4.150,1.046,1.032,.768]],
 nose:[[.150,.050],[.185,.004],[.300,0],[.460,.004],[.530,.012],[.575,.036],[.640,.070]],
 tail:[[.240,.090],[.290,.030],[.420,0],[.620,.006],[.660,.040],[.700,.120],[.860,.160],[1.040,.190]],
 sweep:[.230,.150],
 roof:[[1.56,1.005],[1.74,1.120],[1.90,1.214],[2.06,1.288],[2.24,1.328],[2.50,1.346],[2.80,1.350],[3.10,1.342],[3.30,1.324],[3.44,1.286],[3.60,1.200],[3.78,1.095]],pull:.070,
 cabin:{...CAB,a:1.390,b:2.080,c:3.340,d:3.900,base:.705,roof:.545,door:2.640,quarter:3.520,taper:.42,oval:.14,crown:.026,round:.050,blend:.20,margin:[.925,.900],trim:.026,header:.052,lean:-.04},
 seat:2.36,trimming:['#b3161c','#7c1014',true],
 bonnet(d,x,{yc,yh,t,f}){const on=smooth((d-.12)/.25)*(1-smooth((d-1.15)/.20));return yc+(yh-yc)*f+.010*on*(1-smooth((x-mix(.30,.54,unit(d/1.2)))/.070));},
 sideWidth:panels({arch:[.022,.024],fold:d=>mix(.655,.780,unit((d-.8)/3.0)),proud:.005,skirt:.014,low:.27,roll:.020}),
 hem:(d,open)=>Math.max(open,d>3.6?mix(.158,.250,smooth((d-3.6)/.3)):.155),floor:d=>d>3.5?mix(.160,.260,smooth((d-3.5)/.5)):.160,
};
const civic=(ctx,kit)=>{
 const b=bench(ctx,kit),{g,paint,PAINT,front,rear,side,bonnet,prow,stern,twin,blob,dz,hi,close,hero,far,screen}=ctx,{LENS,LIGHT,CHROME,METAL,steel,grille,range,grid}=kit,W=lin('#eef0f2');
 twin(()=>{
  // Slit under the lid, a square mouth, small ducts at the corners, a rolled chin.
  blob(prow,[[-.02,.528,.566],[.225,.528,.564],[.262,.534,.558]],b.deep,grille,.005,{n:10,across:3,r0:0,r1:.018,rim:[.006,b.soft,PAINT,.007]});
  if(hi)ctx.line(front,[[0,.546],[.235,.546]],.0050,b.silver,CHROME,.010);
  blob(front,[[-.02,.268,.386],[.300,.268,.386],[.336,.276,.378]],b.deep,grille,.004,{n:12,across:4,r0:0,r1:.012,rim:[.007,b.soft,PAINT,.006]});
  if(hi)for(const y of [.305,.345])ctx.line(front,[[0,y],[.310,y]],.0045,[.045,.046,.050],b.satin,.009);
  blob(prow,[[.560,.310,.396],[.600,.306,.404],[.660,.340,.400]],b.deep,grille,.004,{n:10,across:3,r0:.014,r1:.030,rim:[.005,b.soft,PAINT,.006]});
  b.ledge(prow,1.12,[[.246,.002],[.228,.016],[.190,.026],[.160,.020],[.154,-.03]],paint,PAINT);
  // Lamps: a clear drop, dark at its edges, drawn back into the wing.
  blob(prow,[[.330,.540,.590],[.440,.510,.648],[.620,.504,.682],[.800,.520,.700],[.930,.560,.700],[.990,.600,.688]],[.20,.21,.22],LENS,.008,{n:26,across:5,r0:.050,r1:.060,rim:[.006,b.ink,kit.seal,.009]});
  if(hi){blob(prow,[[.390,.548,.626],[.560,.530,.664],[.700,.530,.676]],[.78,.80,.82],LENS,.013,{n:12,across:4,r0:.04,r1:.03});b.ring(prow,.590,.600,.046,.017,[[.0005,1,0,[.92,.94,.96],LENS]]);b.ring(prow,.760,.612,.040,.013,[[.55,1,0,steel,CHROME],[.0005,.6,.004,[.85,.87,.88],LENS]]);blob(prow,[[.840,.580,.680],[.930,.590,.690]],[.60,.61,.62],LENS,.013,{n:8,across:3,r0:.02,r1:.03});}
  b.seam(prow,[[0,.462],[1.140,.470]],.0030,b.soft);
  // Door, handle, side lamp, mirrors in white.
  b.seam(side,[[1.460,.905],[1.436,.800],[1.430,.420],[1.446,.230],[2.660,.230],[2.690,.420],[2.690,.930]],.0040,b.soft);
  b.handle(2.400,2.600,.800);if(hi)blob(side,[[1.270,.630,.662],[1.350,.632,.664]],b.amber,LENS,.007,{n:6,across:2,r0:.010,r1:.010});
  b.mirror([.892,.978,1.720],.165,.062,[.760,.920,1.760]);
  if(far)return;
  b.seam(bonnet,[[.070,0],[.074,.300],[.110,.420],[.230,.600],[.60,.680],[1.00,.715],[1.300,.722],[1.336,.660],[1.345,0]],.0036,b.soft);
  // Hatch: seams round it, lamps from waist to bumper, amber at the lower corner.
  b.seam(rear,[[0,.655],[.590,.655],[.606,.700],[.606,1.000]],.0040,b.soft);
  blob(stern,[[.610,.700,.985],[.700,.690,.985],[.860,.690,.975],[.985,.720,.930]],b.ink,b.gloss,.006,{n:16,across:6,r0:.010,r1:.040,rim:[.006,b.shut,PAINT,.008]});
  blob(stern,[[.622,.806,.976],[.720,.804,.975],[.860,.804,.962],[.965,.810,.922]],b.ruby,LIGHT,.012,{n:14,across:4,r0:.008,r1:.035});
  blob(stern,[[.700,.712,.790],[.860,.712,.790],[.960,.734,.788]],b.amber,LENS,.012,{n:10,across:3,r0:.008,r1:.03});blob(stern,[[.622,.712,.790],[.690,.712,.790]],[.10,.10,.11],LENS,.012,{n:5,across:2,r0:.006,r1:.006});
  // Black seam between roof and pillar, from the screen to the hatch.
  if(hi){const D=[2.080,3.340];grid(g,range(close?16:5,t=>[-.010,.010].map(e=>{const p=screen(1,t,.905+e);return [p[0],p[1]+.004,p[2]];})),b.ink,b.satin);}
 });
 b.wipers(1.420,.60);
 if(!far){b.tip(.420,.262,4.196,.046,[.05,.05,.055],b.satin);b.plate(.780,'LA CIV 25','#101216','#e6e02c',{w:.310,h:.120,out:.014});}
 b.tray(3.50,4.05,.165,.255,.60);
 // The spoiler carries the roof out over the glass and droops at its ends.
 const n=far?4:hero?22:close?12:6;
 grid(g,range(n,t=>{const x=mix(-.560,.560,t),a=Math.abs(x)/.56,y=1.336-.012*a*a-.060*a**6,f=3.300+.02*a*a,e=3.760-.075*a*a-.03*a**6;return [[f,y-.012],[f+.03,y+.010],[mix(f,e,.45),y+.014],[mix(f,e,.85),y+.006],[e,y-.014],[e-.012,y-.058],[mix(f,e,.70),y-.052],[f+.06,y-.044],[f,y-.012]].map(([d,v])=>[x,v,dz(d)]);}),paint,PAINT,true);
 twin(()=>{if(!far)grid(g,[[3.33,1.300,1.325],[3.50,1.215,1.312],[3.690,1.190,1.268]].map(([d,a,z])=>[[.562,a,dz(d)],[.562,z,dz(d)]]),paint,PAINT,false);});
 b.words('39TH LA CONVENTION',3.560,1.362,.78,.050,[.03,.03,.035]);b.words('OCT 1-5 2025',3.640,1.352,.56,.042,[.03,.03,.035]);
};

// ---- M5 of 2001: three boxes with four doors, twin nostrils between lamps under one brow, a lip on the boot ----
const E39={L:4.640,H:1.430,front:.820,wb:2.830};
const E39S={...CLEAR,length:4.600,front:.820,sill:.190,shoulder:[.085,.062],clearance:.026,fairing:.10,
 // the wings and doors roll over a soft shoulder; the bonnet and the boot stand up from it in the middle
 shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((4.60-d)/.28);return [.085-.030*e-.024*b,.062-.022*e-.018*b];},
 body:[[0,.722,.690,.752],[.05,.748,.716,.796],[.14,.782,.746,.830],[.32,.824,.784,.856],[.59,.876,.828,.872],[.82,.912,.862,.878],[1.15,.958,.902,.878],[1.45,.992,.934,.874],[1.75,1.000,.956,.872],[2.40,1.004,.966,.872],[3.10,1.016,.980,.876],[3.65,1.036,.994,.882],
  [4.00,1.052,.998,.872],[4.28,1.048,.990,.850],[4.48,1.036,.976,.818],[4.60,1.018,.958,.776]],
 nose:[[.170,.060],[.205,.012],[.300,.002],[.400,0],[.470,.004],[.505,.022],[.530,.036],[.720,.074]],
 tail:[[.260,.090],[.310,.030],[.430,.004],[.570,0],[.615,.004],[.640,.030],[.800,.044],[.960,.058],[1.018,.070]],
 sweep:[.215,.115],
 // a long low arch over four seats, the backlight laid down on a short high boot
 roof:[[1.64,1.074],[1.80,1.182],[1.95,1.276],[2.08,1.345],[2.22,1.385],[2.45,1.408],[2.75,1.414],[3.05,1.406],[3.28,1.380],[3.46,1.332],[3.66,1.243],[3.86,1.140],[3.98,1.080]],
 cabin:{...CAB,a:1.500,b:2.160,c:3.340,d:4.040,heel:1.022,base:.752,roof:.578,door:2.610,quarter:3.655,lean:.050,crown:.022,round:.085,blend:.22,margin:[.925,.890],trim:.020,frit:.93,
  // the side glass in one line: a long bow over both doors that comes round behind the rear seat and kicks forward at its foot
  outline:[[1.640,.976,.976],[1.690,.976,1.020],[1.800,.977,1.118],[1.930,.978,1.214],[2.060,.979,1.288],[2.200,.980,1.336],[2.400,.982,1.360],[2.700,.985,1.368],[3.000,.989,1.360],[3.200,.992,1.338],[3.350,.994,1.298],[3.480,.996,1.236],[3.575,.999,1.164],[3.620,1.012,1.112],[3.645,1.034,1.074],[3.655,1.052,1.054]]},
 seat:2.30,trimming:['#202126','#3a3c42',true],
 bonnet(d,x,{yc,yh,t,f}){
  // a broad raised middle that starts at the nostrils and widens to the screen, a crease along each edge of it
  const on=smooth((d-.10)/.25)*(1-smooth((d-1.30)/.16)),half=mix(.250,.560,unit(d/1.3)),lid=smooth((d-4.06)/.06);
  return mix(yc+(yh-yc)*f,mix(yc,yh,smooth((t-.70)/.30)),lid)+.013*on*(1-smooth((x-half+.05)/.110));
 },
 sideWidth:panels({arch:[.020,.022],spread:.17,fold:d=>mix(.795,.838,unit((d-.6)/3.6)),proud:.008,skirt:.020,low:.30,roll:.026,waist:.006}),
 hem:(d,open)=>Math.max(open,d>4.0?mix(.186,.262,smooth((d-4.0)/.3)):.186),floor:d=>d>3.9?mix(.190,.275,smooth((d-3.9)/.5)):.190,
};
const saloon=(ctx,kit)=>{
 const b=bench(ctx,kit),{g,paint,PAINT,front,rear,side,bonnet,prow,stern,nose,twin,blob,dz,hi,close,hero,far,pane}=ctx,{LENS,LIGHT,CHROME,METAL,steel,grille,range,grid}=kit;
 twin(()=>{
  // Nostrils in bright frames, broad and low, upright bars in them.
  blob(nose,[[.014,.560,.676],[.060,.538,.694],[.150,.532,.700],[.240,.540,.692],[.284,.574,.662]],b.deep,grille,.010,{n:18,across:4,r0:.030,r1:.034,rim:[.015,steel,CHROME,.014]});
  if(hi)for(let i=0;i<(close?7:3);i++)ctx.band(front,.050+i*(close?.031:.07),.058+i*(close?.031:.07),.552,.680,[.10,.105,.11],b.satin,.018,3);
  // Lamps: two rounds side by side behind one clear cover, the outer end of it the indicator.
  blob(nose,[[.400,.600,.622],[.430,.560,.690],[.520,.548,.716],[.680,.548,.728],[.725,.552,.730]],[.050,.053,.058],b.gloss,.006,{n:26,across:5,r0:.012,r1:0});
  blob(prow,[[.400,.600,.622],[.430,.560,.686],[.520,.548,.700],[.700,.548,.702],[.860,.556,.696],[.980,.580,.676]],[.10,.105,.115],LENS,.007,{n:26,across:5,r0:.012,r1:.050,rim:[.006,b.ink,kit.seal,.008]});
  if(hi)for(const [x,y,r] of [[.505,.626,.066],[.668,.628,.068]])b.ring(prow,x,y,r,.012,[[.78,1.02,.002,b.bright,CHROME],[.42,.80,.001,[.20,.215,.235],LENS],[.0005,.44,.007,[.92,.94,.96],LENS]]);
  blob(prow,[[.752,.564,.690],[.860,.566,.688],[.966,.588,.668]],[.86,.56,.20],LENS,.013,{n:10,across:3,r0:.010,r1:.04});
  // Bumper: a black strip let into it at each corner; below, one wide mouth and a scooped pocket with a lamp in it either side.
  b.strip(prow,.420,1.170,.478,.034,.008,b.ink,b.satin,16);
  blob(front,[[-.02,.262,.404],[.300,.262,.404],[.440,.284,.402],[.540,.352,.396]],b.deep,grille,.004,{n:16,across:4,r0:0,r1:.020,rim:[.008,b.soft,PAINT,.006]});
  if(hi)for(const y of [.296,.330,.364])ctx.line(front,[[0,y],[.300+.9*(y-.27),y]],.0044,[.045,.047,.050],b.satin,.010);
  blob(prow,[[.560,.300,.324],[.640,.270,.384],[.760,.268,.408],[.860,.282,.408],[.920,.310,.396]],b.deep,grille,.004,{n:16,across:4,r0:.014,r1:.030,rim:[.009,b.soft,PAINT,.007]});
  if(hi)b.ring(prow,.780,.338,.046,.010,[[.80,1,0,steel,CHROME],[.0005,.82,.004,b.bright,LENS]]);
  b.ledge(prow,1.16,[[.226,.002],[.214,.018],[.176,.030],[.146,.036],[.134,.030],[.140,-.04]],b.ink,b.satin);
  b.seam(prow,[[0,.512],[1.170,.514]],.0042);
  // Four doors: the rear one cut round the arch; handles in the fold, a slim moulding along the lot.
  b.seam(side,[[1.640,.945],[1.560,.880],[1.490,.760],[1.462,.560],[1.462,.310],[1.500,.284],[3.090,.284],[3.140,.330],[3.180,.480],[3.250,.640],[3.390,.760],[3.520,.840],[3.600,.920],[3.630,.985]]);
  b.seam(side,[[2.590,.955],[2.584,.700],[2.584,.284]]);
  for(const [d0,d1] of [[2.350,2.530],[3.260,3.430]])b.handle(d0,d1,mix(.795,.838,unit((d1-.7)/3.6))-.004);
  for(const [a,z] of [[1.250,3.170],[4.080,4.420]])b.strip(side,a,z,z>4?.560:.478,.034,.007,b.ink,b.satin,20);
  if(hi)blob(side,[[1.262,.606,.628],[1.340,.606,.628]],b.amber,LENS,.007,{n:6,across:2,r0:.010,r1:.010});
  b.mirror([.925,1.030,1.860],.180,.056,[.770,.965,1.900],{c:b.ink,m:b.gloss});
  // the small black corner the mirror stands on, the post between the doors, and the bar in the rear door's glass
  if(hi){const f=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];};
   blob(f,[[1.650,.974,.982],[1.770,.974,1.090],[1.800,.974,1.110]],b.ink,b.satin,.005,{n:6,across:3,r0:0,r1:0});
   grid(g,range(4,t=>{const y=mix(.984,1.368,t);return [-.042,.034].map(e=>f(mix(2.605,2.655,t)+e,y,.005));}),b.ink,b.gloss,true);
   grid(g,range(4,t=>{const y=mix(.992,1.330,t);return [-.013,.013].map(e=>f(mix(3.310,3.225,t)+e,y,.005));}),b.ink,b.gloss,true);}
  if(far)return;
  b.seam(bonnet,[[.110,.02],[.114,.280],[.150,.380],[.260,.520],[.60,.660],[1.00,.730],[1.340,.752],[1.400,.690],[1.410,0]]);
  b.seam(bonnet,[[4.090,0],[4.090,.560],[4.120,.590],[4.340,.560],[4.590,.520]]);
  b.seam(stern,[[.505,.980],[.500,.890]]);b.seam(stern,[[.500,.725],[.490,.690],[.440,.664],[0,.660]]);
  {const sq=[[3.720,.860],[3.720,.950],[3.880,.950],[3.880,.860],[3.720,.860]];b.seam(side,sq,.0036);}
  // Tail lamps: a block on the corner between the boot and the wing, clear along the top, in the red below two bent tubes of light.
  blob(stern,[[.506,.722,.866],[.560,.704,.888],[.760,.700,.892],[.900,.704,.888],[1.020,.728,.862]],b.ink,b.gloss,.006,{n:20,across:5,r0:.010,r1:.030,rim:[.005,b.shut,PAINT,.008]});
  blob(stern,[[.516,.728,.836],[.566,.712,.842],[.760,.708,.844],[.900,.712,.842],[1.006,.734,.832]],[.42,.012,.018],LIGHT,.012,{n:18,across:5,r0:.008,r1:.026});
  blob(stern,[[.520,.846,.862],[.566,.848,.880],[.760,.850,.884],[.900,.848,.880],[1.002,.840,.858]],[.78,.74,.72],LENS,.012,{n:14,across:3,r0:.008,r1:.020});
  if(hi){for(const k of [0,1]){const q=k*.034;ctx.line(stern,[[.560,.822-q],[.760,.824-q],[.905-q,.822-q],[.925-q,.800-q],[.928-q,.722+q*.2]],.0060,[.95,.10,.07],LIGHT,.017);}
   blob(stern,[[.530,.732,.780],[.640,.722,.780]],[.62,.50,.50],LENS,.016,{n:7,across:3,r0:.010,r1:.006});}
  // Bumper: black strips at the corners, a lower edge cut up into a flat arch, two pairs of round pipes under its ends.
  b.strip(stern,.560,1.120,.560,.034,.008,b.ink,b.satin,14);
  b.seam(stern,[[0,.628],[1.150,.630]],.0044);
  blob(rear,[[-.02,.256,.368],[.560,.256,.366],[.640,.262,.330]],b.ink,b.satin,.008,{n:14,across:3,r0:0,r1:.040,rim:[.008,b.soft,PAINT,.006]});
  for(const x of [.420,.532])b.tip(x,.292,4.630,.043);
 });
 b.wipers(1.470,.62);b.tray(3.92,4.44,.195,.262,.60);
 b.plate(.780,'LAX 37','#101216','#e0b03a',{w:.330,h:.118,out:.012});
 // The lip: the end of the boot lid turned up a little, all across.
 const n=far?4:hero?20:close?12:6;
 grid(g,range(n,t=>{const x=mix(-.560,.560,t),a=Math.abs(x)/.56,e=a**10,h=.036*(1-.8*e),y=bonnet(4.42,x)[1],z=bonnet(4.57,x)[1];return [[4.400,bonnet(4.40,x)[1]-.003],[4.460,y+h*.30],[4.530,y+h*.72],[4.580,y+h],[4.588,y+h-.010],[4.570,z-.006]].map(([d,v])=>[x,v,dz(d-.034*a*a)]);}),paint,PAINT,true);
 b.words('LA 2023',4.500,1.076,.420,.034,[.62,.64,.70]);
};

// ---- 911 GT3 RS of 2022: raised wings round a vented lid, a blade of a wing on two goose necks, black ends to every corner ----
const RS={L:4.480,H:1.322,front:1.020,wb:2.457};
const RSS={...CLEAR,length:4.390,front:1.020,sill:.175,shoulder:[.120,.095],clearance:.030,crown:-.012,
 shoulderAt(d){const e=smooth(d/.45),b=smooth((4.39-d)/.45),m=smooth((d-1.5)/.4)*(1-smooth((d-2.75)/.4));return [mix(.070,mix(.150,.100,m),e)*mix(.55,1,b),mix(.052,mix(.125,.072,m),e)*mix(.55,1,b)];},
 body:[[0,.572,.602,.770],[.05,.602,.652,.830],[.14,.642,.722,.874],[.30,.698,.798,.906],[.55,.766,.862,.930],[.80,.810,.890,.938],[1.02,.840,.896,.940],[1.30,.866,.884,.930],[1.55,.882,.868,.912],[1.95,.892,.872,.900],[2.50,.906,.892,.902],[2.90,.920,.916,.926],[3.20,.930,.934,.948],[3.477,.936,.944,.958],[3.80,.926,.928,.952],[4.05,.898,.890,.930],[4.26,.856,.832,.888],[4.39,.812,.776,.820]],
 nose:[[.130,.040],[.170,.004],[.330,0],[.460,.004],[.520,.026],[.570,.054],[.610,.084]],
 tail:[[.180,.120],[.240,.040],[.400,.006],[.560,0],[.640,.014],[.700,.020],[.760,.052],[.812,.080]],
 sweep:[.225,.170],
 roof:[[1.66,.978],[1.84,1.090],[2.00,1.184],[2.16,1.250],[2.36,1.292],[2.58,1.300],[2.86,1.278],[3.16,1.216],[3.46,1.124],[3.74,1.022]],
 cabin:{...CAB,a:1.500,b:2.120,c:2.860,d:3.900,base:.715,roof:.530,door:2.780,quarter:3.440,taper:.66,crown:.030,round:.095,blend:.26,margin:[.930,.800],trim:.024,header:.046,pillarless:true},
 seat:2.44,trimming:['#17181b','#2a2c30',true],
 bonnet(d,x,{yc,yh,t}){return mix(yc,yh,smooth((t-.40)/.58));},
 sideWidth(d,y,{w,t,top,axles}){let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot((d-a)/1.10,Math.max(0,y-r))-r-.028;o=Math.max(o,(k?.026:.022)*smooth((.20-q)/.20)*smooth((top+.02-y)/.14));});const m=smooth((d-1.42)/.30)*(1-smooth((d-2.70)/.40));return w+.006*Math.sin(Math.PI*Math.min(1,t*1.1))-.040*t**2.6-m*.030*bump(t-.60,.34)+o;},
 hem:(d,open)=>Math.max(open,.140),floor:d=>d>3.7?mix(.110,.210,smooth((d-3.7)/.6)):.110,
};
const rs=(ctx,kit)=>{
 const b=bench(ctx,kit),{g,paint,PAINT,front,rear,side,bonnet,prow,stern,twin,blob,dz,hi,close,hero,far,screen}=ctx,{LENS,LIGHT,CHROME,METAL,steel,grille,range,grid}=kit,K=b.ink,Q=b.satin;
 twin(()=>{
  // One wide mesh across the bumper, over a splitter that turns up at both ends.
  blob(prow,[[-.02,.190,.346],[.480,.190,.342],[.700,.200,.322],[.780,.216,.300]],b.deep,grille,.005,{n:18,across:5,r0:0,r1:.030,rim:[.010,K,Q,.012]});
  if(hi)for(let j=0;j<(close?5:2);j++){const y=.216+j*(close?.026:.06);ctx.line(front,[[0,y],[.640,y]],.0042,[.055,.057,.062],Q,.011);}
  b.ledge(prow,1.24,[[.186,.002],[.170,.026],[.130,.052],[.100,.058],[.084,.050],[.090,-.06]],K,Q);
  blob(prow,[[.820,.330,.480],[.900,.300,.500],[1.180,.180,.470],[1.240,.170,.440]],K,Q,.012,{n:14,across:5,r0:.02,r1:.02});
  if(hi)blob(front,[[-.02,.392,.412],[.560,.392,.412]],b.deep,grille,.004,{n:8,across:2,r0:0,r1:.010});
  // Oval lamps lying back in the wings, dark behind clear covers.
  const at=b.turned([.655,bonnet(.330,.655)[1]-.012,dz(.330)],[.16,.86,-1]),n=close?(hero?34:22):hi?12:7,ov=(r,h,a)=>at(r*(1+.10*Math.cos(2*a)),h,a);
  if(!far)b.spin(g,ov,[[.142,-.06],[.140,-.002],[.130,.008]],n,b.shut,PAINT);b.spin(g,ov,[[.130,.006],[.100,.024],[.050,.034],[.0005,.037]],n,[.030,.032,.036],LENS);
  // Behind the front wheel and round the rear corners: black cuffs; a black board along the sill.
  blob(side,[[1.470,.100,.520],[1.560,.100,.530],[1.640,.110,.500],[1.690,.120,.300]],K,Q,.026,{n:14,across:6,r0:.004,r1:.03});
  b.skirt(1.440,3.080,.070,.190,.046,K,Q);
  blob(side,[[3.880,.170,.560],[4.050,.176,.530],[4.250,.190,.480],[4.380,.200,.450]],K,Q,.016,{n:14,across:5,r0:.004,r1:.01});
  blob(stern,[[-.02,.180,.440],[.600,.180,.450],[.900,.185,.480],[1.120,.190,.500]],K,Q,.014,{n:18,across:5,r0:0,r1:.02});
  // The scoop in the haunch, a black blade on its upper lip; the filler cap; louvres on top of the wing.
  blob(side,[[2.950,.700,.820],[3.040,.600,.800],[3.130,.530,.690],[3.170,.520,.590]],b.deep,grille,.004,{n:14,across:4,r0:.02,r1:.02,rim:[.012,K,b.gloss,.012]});
  if(hi){const c=[];for(let i=0;i<=16;i++){const a=i*Math.PI/8;c.push([1.430+.066*Math.cos(a),.785+.050*Math.sin(a)]);}b.seam(side,c,.0044);}
  blob(bonnet,[[.880,.690,.800],[.960,.680,.830],[1.200,.690,.832],[1.290,.700,.800]],K,Q,.004,{n:10,across:4,r0:.02,r1:.02});
  if(close)for(let j=0;j<4;j++)grid(g,[[0,.006],[.030,.022],[.052,.008]].map(([o,l])=>[.700,.820].map(x=>bonnet(.930+j*.085+o,x,l))),[.045,.047,.052],Q);
  // The lid: two nostrils that breathe out of the cooler, ribs across them.
  blob(bonnet,[[.760,.060,.200],[.860,.050,.300],[1.050,.060,.340],[1.120,.090,.320]],b.deep,grille,.004,{n:12,across:4,r0:.03,r1:.03,rim:[.009,K,Q,.010]});
  if(hi)for(let j=0;j<3;j++)grid(g,[[0,.006],[.020,.020],[.040,.006]].map(([o,l])=>[.070,.300].map(x=>bonnet(.850+j*.085+o,x,l))),K,Q);
  b.seam(bonnet,[[.300,0],[.300,.300],[.420,.420],[.80,.500],[1.20,.560],[1.480,.600]],.0040);
  b.seam(side,[[1.650,.870],[1.640,.700],[1.650,.420],[1.700,.270],[2.420,.250],[2.560,.320],[2.700,.500],[2.800,.720],[2.850,.900]]);
  if(hi)blob(side,[[2.500,.744,.762],[2.720,.748,.766]],b.shut,PAINT,.003,{n:8,across:2,r0:.012,r1:.012,rim:[.004,b.soft,PAINT,.006]});
  b.mirror([.912,.985,1.880],.170,.050,[.760,.915,1.900],{c:K,m:b.gloss});
  if(far)return;
  // Tail: a thread of light under the edge, mesh above it, two pipes in the middle.
  blob(stern,[[-.02,.700,.722],[.700,.704,.728],[1.020,.712,.742]],b.ruby,LIGHT,.010,{n:18,across:2,r0:0,r1:.02,rim:[.006,K,b.gloss,.010]});
  for(const [x0,x1] of [[.03,.30],[.33,.56]])if(hi)blob(bonnet,[[4.060,x0,x1],[4.150,x0,x1]],b.deep,grille,.004,{n:6,across:3,r0:.01,r1:.01});
  b.seam(stern,[[0,.540],[1.140,.560]],.0040);
  if(close)for(const x of [.20,.40,.60])b.box(x,.205,4.330,.014,.090,.160,K,Q);
  b.tip(.070,.262,4.405,.052);
  // Goose necks: they rise ahead of the blade and hold it from above.
  const neck=[[3.860,.910,.030],[3.900,1.060,.024],[3.960,1.190,.022],[4.040,1.262,.022],[4.120,1.274,.018],[4.200,1.252,.014]];
  grid(g,neck.map(([d,y,w],i)=>{const [p,q]=[neck[Math.max(0,i-1)],neck[Math.min(neck.length-1,i+1)]],l=Math.hypot(q[0]-p[0],q[1]-p[1]),nd=-(q[1]-p[1])/l,ny=(q[0]-p[0])/l,W=mix(.090,.030,i/5);return [[-.012,-W],[-.012,W],[.012,W],[.012,-W],[-.012,-W]].map(([x,o])=>[.360+x,y+ny*o,dz(d+nd*o)]);}),K,Q,false);
 });
 b.wipers(1.500,.60);
 // The blade: a broad plane dipped in the middle, a flap behind it, plates at the ends.
 b.wing([[.905,3.960,4.330,1.206,.040],[.60,3.950,4.330,1.206,.044],[.30,3.980,4.330,1.190,.042],[0,3.990,4.330,1.186,.042]],{c:K,m:Q,rise:.020});
 b.wing([[.905,4.300,4.462,1.244,.022],[.50,4.300,4.462,1.240,.022],[0,4.300,4.462,1.226,.022]],{c:K,m:Q,rise:.030});
 twin(()=>grid(g,[[3.940,1.110,1.235],[4.080,1.070,1.262],[4.300,1.070,1.284],[4.474,1.100,1.294]].flatMap(([d,a,z],i,L)=>[[.906,d,a,z]]).map(([x,d,a,z])=>[[x-.008,a,dz(d)],[x+.010,a,dz(d)],[x+.010,z,dz(d)],[x-.008,z,dz(d)]]),K,Q,false));
 if(!far)b.plate(.462,'LA 40 26','#e9ebee','#1c3c8c',{w:.300,h:.085,out:.010});
 if(close){const w=(text,t,W,h)=>b.letters(g,(x,v,l)=>{const p=screen(0,t+v*.85,x/.55);return [x,p[1]+l,p[2]];},text,0,0,W,h,[.84,.84,.82],kit.enamel,{lift:.006,pen:.17,gap:1.35});w('40TH LA CONVENTION',.930,.70,.030);w('OCT 7-11 2026',.875,.48,.026);}
 b.tray(3.80,4.35,.120,.200,.60);
};

// ---- C8.R: a cabin set right over the front wheels, a beak between two crested wings, the arrow of a scoop behind the door, a plank of a splitter ----
const C8={L:4.630,H:1.205,front:.980,wb:2.720};
// where the mouth of the scoop stands at each height: its edge runs down and forward from the shoulder to the sill
const gill=y=>mix(2.700,3.020,unit((y-.300)/.480));
const ledgeC8=d=>mix(.650,.790,unit((d-1.45)/1.45));
const C8S={...CLEAR,length:4.560,front:.980,sill:.150,shoulder:[.110,.075],clearance:.026,crisp:.006,fairing:.09,columns:20,
 stations:hero=>Array.from({length:hero?19:8},(_,i)=>2.70+i*(hero?.0194:.045)),
 // rows of the flank that keep to the fold over the door
 cuts:(d,y1,y0,hero)=>{const F=ledgeC8(d),up=hero?4:2,low=hero?7:4,on=y0<F-.14&&y1>F+.03,f=on?F:mix(y1,y0,.34);return [...Array.from({length:up},(_,i)=>mix(y1,f+.004,i/up)),f+.004,f-.012,f-.026,...Array.from({length:low},(_,i)=>mix(f-.026,y0,(i+1)/low))];},
 shoulderAt(d){const e=smooth(d/.40),b=smooth((4.56-d)/.40),m=smooth((d-1.50)/.4)*(1-smooth((d-2.75)/.4));return [mix(.050,mix(.105,.080,m),e)*mix(.45,1,b),mix(.030,mix(.070,.050,m),e)*mix(.45,1,b)];},
 body:[[0,.536,.540,.800],[.04,.556,.572,.880],[.12,.584,.622,.945],[.24,.622,.682,.984],[.40,.668,.746,1.000],[.60,.718,.812,1.006],[.80,.760,.856,1.008],[.98,.794,.876,1.006],[1.16,.822,.876,1.000],[1.36,.846,.866,.984],[1.60,.862,.858,.966],[2.00,.880,.872,.960],[2.40,.900,.902,.966],[2.80,.924,.944,.986],[3.20,.944,.984,1.004],[3.60,.956,1.004,1.012],[3.80,.958,1.002,1.012],[4.10,.956,.990,1.004],[4.36,.948,.968,.976],[4.50,.940,.950,.930],[4.560,.930,.934,.880]],
 nose:[[.130,.050],[.165,.012],[.205,.004],[.250,.030],[.330,.040],[.420,.034],[.470,.018],[.500,.002],[.522,0]],
 relief:(a,y,dir)=>dir<0?-.085*a+.030*smooth((a-.55)/.3)*smooth((.46-y)/.05):-.030*bump(a,.26)*smooth((y-.42)/.04)*smooth((.84-y)/.05)+.012*bump(y-.560,.030),
 tail:[[.300,.150],[.360,.070],[.420,.030],[.540,.004],[.565,0],[.590,.012],[.680,.034],[.700,.050],[.860,.080],[.900,.062]],
 sweep:[.170,.150],
 roof:[[1.28,.944],[1.46,1.018],[1.66,1.092],[1.86,1.148],[2.06,1.180],[2.28,1.192],[2.52,1.186],[2.80,1.160],[3.10,1.112],[3.42,1.048],[3.68,.994]],
 cabin:{...CAB,a:1.060,b:1.980,c:2.780,d:3.900,base:.790,roof:.575,door:2.560,quarter:2.990,taper:.42,slant:true,crown:.024,round:.150,blend:.16,margin:[.945,.60],trim:.018,header:.046,closed:true,pillarless:true,heel:.936},
 seat:2.02,trimming:['#8f9294','#6f7274',true],
 bonnet(d,x,{yc,yh,w}){
  // a raised blade down the lid, a hollow on either side of it, then the wing with its crest in one sharp line
  const fore=smooth((d-.04)/.25)*(1-smooth((d-1.20)/.30)),aft=smooth((d-3.05)/.35)*(1-smooth((d-4.30)/.22)),u=unit((x-.300)/(w-.130-.300));
  return yc+(yh-yc)*mix(smooth(u),u**1.7,fore)+fore*(.020*(1-smooth((x-mix(.15,.27,unit(d/1.2)))/.050))-.012*bump(u-.40,.28))
   +aft*.026*bump(x-.500,.075)-.022*smooth((d-3.86)/.12)*(1-smooth((d-4.30)/.22))*bump(x-.700,.10);},
 sideWidth(d,y,{w,t,top,axles}){
  let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot((d-a)/1.06,Math.max(0,y-r))-r-.026;o=Math.max(o,(k?.020:.022)*smooth((.13-q)/.13)*smooth((top+.01-y)/.10));});
  // the wing ends behind the wheel in a step; a fold runs back from it, and under the fold the door is scooped out, ever deeper, to the mouth of the duct
  const step=.030*smooth((1.455-d)/.030)*smooth((d-1.10)/.2)*smooth((y-.20)/.1)*smooth((top+.02-y)/.12),fold=ledgeC8(d),
   on=smooth((d-1.46)/.10)*(1-smooth((d-gill(y)+.026)/.046)),deep=mix(.018,.118,unit((d-1.55)/1.25)**1.4);
  return w-.030*t**2.4+step+o+.010*smooth((fold+.09-y)/.09)*smooth((d-1.5)/.2)*(1-smooth((d-3.0)/.3))-on*deep*smooth((fold-y)/.022)*smooth((y-.222)/.09);
 },
 hem:(d,open)=>Math.max(open,d>3.9?mix(.150,.330,smooth((d-4.0)/.30)):.150),floor:d=>d>3.7?mix(.130,.310,smooth((d-3.7)/.6)):.130,
};
const racer=(ctx,kit)=>{
 const b=bench(ctx,kit),lay=sheets(ctx,kit),wing=overWing(ctx),{g,paint,PAINT,front,rear,side,bonnet,prow,stern,twin,blob,dz,hi,close,hero,far,screen,line}=ctx,{LENS,LIGHT,CHROME,METAL,steel,grille,range,grid,CARBON,seal}=kit,K=b.ink,Q=b.satin,wv=[.062,.064,.070],rim=[.006,K,seal];
 twin(()=>{
  // The face: a wide mouth that narrows to the splitter, a great duct at each corner behind two blades, a painted arm between them.
  lay(prow,[[0,.150],[.400,.150],[.500,.172]],[[0,.336],[.440,.352],[.565,.262]],b.deep,grille,.006,{n:16,across:5,rim:[.006,K,Q]});
  if(hi)for(let j=0;j<4;j++){const y=.186+j*.042;line(front,[[0,y],[.470,y+.006]],.0040,[.034,.035,.040],grille,.012);}
  lay(prow,[[.660,.186],[.800,.170],[1.040,.176]],[[.560,.372],[.800,.418],[1.080,.440]],[.022,.023,.027],Q,.007,{n:16,across:5,rim:[.006,K,Q]});
  if(hi)for(const [y,h] of [[.350,.016],[.262,.012]])b.strip(prow,.590+(.350-y)*.5,1.050,u=>y+.060*(u-.60),h,.016,[.030,.031,.035],grille,8);
  // The splitter: a flat board that stands well out, two fins on the corner above it.
  b.ledge(prow,1.30,[[.150,.002],[.146,.060],[.126,.088],[.100,.084],[.098,-.10]],K,kit.rubber,{fade:.05});
  for(const [y0,y1,a,z] of [[.215,.275,.980,1.300],[.330,.372,1.060,1.290]])if(hi)grid(g,range(close?8:3,t=>{const u=mix(a,z,t),y=mix(y0,y1,t);return [prow(u,y+.010,.002),prow(u,y+.014,.046*smooth(t*4)),prow(u,y,.050*smooth(t*4)),prow(u,y-.006,.002)];}),paint,PAINT);
  // Lamps: a dark blade from beside the lid up to the crest of the wing, a white line along its two edges.
  lay(wing,[[.120,.475],[.250,.560],[.420,.690],[.690,.920]],[[.150,.560],[.180,.900],[.400,.985],[.700,.965]],[.030,.031,.036],LENS,.006,{n:22,across:7,rim:[.005,K,seal]});
  if(hi){line(wing,b.dense([[.150,.515],[.262,.596],[.430,.728],[.630,.898]],.05),.0046,b.bright,LENS,.012,true);line(wing,b.dense([[.205,.890],[.300,.930],[.470,.958]],.05),.0060,b.bright,LENS,.012,true);
   blob(wing,[[.225,.700,.830],[.300,.690,.850],[.370,.750,.860]],[.20,.21,.23],LENS,.011,{n:8,across:3,r0:.02,r1:.03});}
  // Black vents that lead the air out of the lid ahead of the screen.
  lay(bonnet,[[.780,.360],[.930,.360],[1.120,.300]],[[.780,.372],[.930,.470],[1.085,.590]],b.deep,grille,.006,{n:10,across:4,rim:[.005,K,Q]});
  // Shut lines of the lid and the door, the slot behind the front wing.
  b.seam(bonnet,[[.075,0],[.110,.230],[.300,.480],[.62,.720],[.90,.760],[1.160,.700]],.0036);
  b.seam(side,[[1.560,.850],[1.500,.720],[1.480,.420],[1.520,.215],[2.480,.215],[2.640,.330],[2.900,.690],[2.930,.860]],.0040);
  // The scoop: a black mouth, and the arrow round it in woven black, its upper arm along the fold, the lower one back down to the sill.
  grid(g,range(close?12:4,t=>{const y=mix(.232,.776,t),p=side(gill(y)-.115,y,.007),q=side(gill(y)+.030,y,.010);return range(2,u=>p.map((v,i)=>mix(v,q[i],u)));}),b.deep,grille);
  {const arm=(pts)=>{const [lo,hi_]=pts;lay(side,lo,hi_,wv,CARBON,.020,{n:16,across:3});for(const e of [lo,hi_])if(close)line(side,b.dense(e,.05),.0050,K,Q,.018,true);};
   arm([[[2.330,.738],[2.700,.700],[2.975,.700]],[[2.330,.746],[2.720,.792],[3.125,.824]]]);
   arm([[[2.680,.230],[2.752,.420],[2.965,.704]],[[2.728,.230],[2.856,.420],[3.125,.824]]]);}
  // The board along the sill.
  grid(g,range(close?12:4,t=>{const d=mix(1.400,3.290,t),k=smooth(t/.03+.3)*smooth((1-t)/.03+.3);return [[.186,-.010],[.180,.060*k],[.160,.078*k],[.116,.076*k],[.108,.058*k],[.112,-.08]].map(([y,l])=>side(d,y,l));}),K,Q);
  b.mirror([1.000,.965,1.520],.185,.050,[.800,.880,1.590],{e:2.4});
  if(far)return;
  // Tail: a black lamp of two chevrons on each side, the air vent under it, the black undertray below.
  lay(stern,[[.430,.700],[.700,.712],[.985,.724],[1.080,.752]],[[.470,.838],[.700,.846],[.985,.842],[1.080,.806]],K,b.gloss,.014,{n:16,across:7,rim:[.005,b.shut,PAINT]});
  for(const x of [.480,.750]){const R=b.ruby.map(v=>v*1.25);lay(stern,[[x,.722],[x+.180,.726],[x+.236,.770],[x+.206,.830]],[[x+.012,.744],[x+.166,.748],[x+.198,.774],[x+.176,.826]],R,LIGHT,.022,{n:12,across:2});if(hi)lay(stern,[[x+.022,.762],[x+.160,.766]],[[x+.030,.826],[x+.150,.826]],[.16,.16,.17],LENS,.019,{n:5,across:3});}
  lay(stern,[[.760,.510],[1.040,.490]],[[.720,.655],[1.060,.668]],[.020,.021,.024],Q,.006,{n:8,across:4,rim:[.006,K,Q]});
  if(hi)for(const y of [.545,.605])b.strip(stern,.750,1.030,y,.010,.012,[.040,.042,.048],grille,6);
  // the hollow that holds the plate
  b.seam(stern,[[0,.768],[.240,.768],[.310,.640],[.270,.590],[0,.590]],.0040);
  b.seam(bonnet,[[3.960,0],[3.960,.40],[4.020,.62],[4.200,.70],[4.470,.70]],.0036);
  line(stern,b.dense([[0,.560],[.640,.560],[.720,.480],[1.04,.480]],.08),.0036,b.shut,seal,.004);
  // The undertray: everything under the bumper black, two pipes high in the middle, a deep floor with fins that stands out behind.
  lay(stern,[[0,.290],[.720,.290],[1.000,.330]],[[0,.420],[.660,.420],[1.030,.440]],K,Q,.006,{n:14,across:4});
  b.tip(.215,.384,4.640,.052);
  grid(g,range(close?10:4,t=>{const x=.960*t;return [[4.00,.250],[4.30,.250],[4.590,.236],[4.602,.226],[4.602,.180],[4.590,.172],[4.30,.130],[4.00,.120]].map(([d,y])=>[x,y,dz(d-.10*(x/.96)**4)]);}),K,Q,true);
  if(hi)for(const x of [.12,.36,.60,.84])g.plateX(x,[[4.18,.150],[4.60,.130],[4.624,.150],[4.624,.262],[4.40,.330],[4.18,.280]].map(([d,y])=>[dz(d-.07*x*x),y]),.018,K,Q);
  // the stays of the wing
  feet(ctx,.430,[[4.060,.050,.900,.952],[4.150,.050,.900,1.020],[4.260,.046,.910,1.100],[4.380,.042,.960,1.130],[4.450,.036,1.040,1.132]],paint,PAINT);
 });
 // The engine under glass: a dark six-sided pane from the edge of the roof to the deck, on its spine an air scoop, slats at its sides.
 {const f=(u,t,l=0)=>{const p=screen(2,t,u);return [p[0],p[1]+l,p[2]+l*.35];},E=(t0,t1,w0,w1,c,m,l,n=8)=>grid(g,range(close?n:2,t=>{const v=mix(t0,t1,t),w=mix(w0,w1,t);return range(close?8:2,k=>f(mix(-w,w,k),v,l));}),c,m);
  const J=[.020,.021,.025],N=b.gloss;E(-0,.10,.62,.80,J,N,.006,3);E(.10,.62,.80,.62,J,N,.006,10);E(.62,.93,.62,.30,J,N,.006,5);
  if(close){for(let i=0;i<5;i++){const v=.17+i*.095;twin(()=>grid(g,[0,1].map(q=>[.44,.70-.03*i].map(u=>f(u,v+q*.034,.016+q*.012))),[.05,.052,.058],Q));}
   grid(g,range(8,t=>{const v=mix(.02,.52,t),h=.022*smooth((1-t)/.6);return [[-.13,.008],[-.10,.012+h],[.10,.012+h],[.13,.008]].map(([u,l])=>f(u*mix(1,.5,t),v,l));}),[.035,.036,.040],N);}}
 b.wipers(1.090,.60);
 // The wing: a flat blade, woven on top, square plates in the body's colour at its ends.
 b.wing([[.935,4.220,4.560,1.150,.036],[.50,4.220,4.570,1.154,.038],[0,4.220,4.570,1.156,.038]],{rise:.030});
 grid(g,range(close?8:3,t=>{const x=mix(-.800,.800,t);return [[4.245,1.180],[4.370,1.190],[4.540,1.199]].map(([d,y])=>[x,y,dz(d)]);}),wv,CARBON,true);
 twin(()=>g.plateX(.952,[[4.180,1.110],[4.560,1.080],[4.596,1.110],[4.596,1.222],[4.560,1.236],[4.200,1.196]].map(([d,y])=>[dz(d),y]),.040,paint,PAINT));
 b.words('25TH NATIONALS',4.315,1.196,.900,.056);b.words('ST LOUIS 2025',4.440,1.202,.960,.056);
 b.plate(.690,'STL 25','#e6e8ee','#2a4aa0',{w:.300,h:.120,out:.016});
};

// ---- The 2018 strip car: a long blunt lid with a scoop raised on it, a brow over one thin slot from lamp to lamp, a belt as high as the
// bonnet and a slit of glass that kicks up at its end, haunches that swell over the rear wheels, a short high tail with twin-hooked lamps ----
const COPO={L:4.784,H:1.375,front:.900,wb:2.811};
const COPOS={...CLEAR,length:4.784,front:.900,sill:.225,shoulder:[.130,.100],clearance:.030,crisp:.006,fairing:.09,
 shoulderAt(d){const e=smooth(d/.40),f=1-smooth((d-1.20)/.50),r=smooth((d-2.85)/.60),b=smooth((4.784-d)/.30);return [mix(.055,.090+.060*f+.105*r,e)*mix(.60,1,b),mix(.030,.052+.070*f+.140*r,e)*mix(.30,1,b)];},
 body:[[0,.748,.736,.796],[.05,.790,.774,.858],[.12,.828,.812,.896],[.30,.898,.880,.922],[.52,.952,.936,.936],[.80,.988,.968,.942],[1.15,1.004,.984,.938],[1.50,1.012,.994,.926],[1.90,1.014,1.000,.914],[2.40,1.016,1.006,.912],[2.80,1.020,1.018,.920],[3.10,1.026,1.052,.938],[3.40,1.034,1.092,.946],[3.70,1.042,1.100,.948],[4.00,1.048,1.082,.940],[4.30,1.052,1.060,.926],[4.55,1.052,1.050,.892],[4.70,1.050,1.044,.862],[4.784,1.046,1.036,.836]],
 nose:[[.190,.060],[.255,.010],[.290,0],[.318,.006],[.350,.042],[.480,.030],[.555,.012],[.585,.014],[.612,.040],[.668,.044],[.690,.030],[.736,.052]],
 tail:[[.290,.130],[.345,.080],[.480,.050],[.690,.012],[.775,0],[.815,.014],[.850,.050],[.965,.064],[.990,.046],[1.036,.040]],
 sweep:[.230,.150],pull:.060,
 roof:[[1.66,1.106],[1.84,1.190],[2.02,1.268],[2.18,1.322],[2.38,1.352],[2.62,1.364],[2.90,1.360],[3.18,1.336],[3.46,1.278],[3.76,1.192],[4.04,1.108],[4.22,1.064]],
 cabin:{...CAB,a:1.470,b:2.170,c:3.130,d:4.300,base:.742,roof:.545,door:3.020,quarter:3.500,taper:.340,slant:false,crown:.026,round:.080,blend:.20,margin:[.920,.860],trim:.020,header:.088,pillarless:true},
 seat:2.62,trimming:['#1a1b1e','#2c2e33',true],
 cuts:(d,y1,y0,hero)=>{const F=foldC6(d),up=hero?4:2,low=hero?8:5,on=y0<F-.10&&y1>F+.02,f=on?F:mix(y1,y0,.30);return [...Array.from({length:up},(_,i)=>mix(y1,f+.006,i/up)),f+.006,f-.006,...Array.from({length:low},(_,i)=>mix(f-.006,y0,(i+1)/low))];},
 bonnet(d,x,{yc,yh,w}){
  const rx=COPOS.shoulderAt(d)[0],u=unit(x/(w-rx)),k=smooth((d-.10)/.30)*(1-smooth((d-1.46)/.10)),e=mix(.330,.500,unit(d/1.4)),v=unit((x-e)/(w-rx-e)),
   // the middle of the lid stands on two lines; the scoop that rises on it is a shell of its own
   lid=mix(yc,yh,u**3),pan=x<e?yc+.012:yc+.012-.022*Math.sin(Math.PI*Math.min(1,v*1.15))-(yc+.012-yh)*v**1.5,
   rear=smooth((d-3.0)/.4);
  return mix(mix(lid,pan,k),mix(yc,yh,smooth((u-.45)/.55)),rear);},
 sideWidth(d,y,{w,t,top,axles}){
  let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot((d-a)/1.08,Math.max(0,y-r))-r-.030;o=Math.max(o,(k?.014:.014)*smooth((.140-q)/.140)*smooth((top+.01-y)/.10));o+=.004*bump(q,.014)*smooth((y-.24)/.1);});
  const fold=foldC6(d),c=y-fold,door=smooth((d-1.45)/.25)*(1-smooth((d-2.75)/.45)),hip=smooth((d-2.85)/.55)*smooth((4.60-d)/.50),low=smooth((mix(.370,.420,unit((d-1.4)/1.6))-y)/.030);
  return w-(c>0?mix(.20,.10,hip)*(Math.sqrt(c*c+.0001)-.004)*smooth((d-.4)/.5):0)-door*(.026*smooth(-c/.06)-.028*low*smooth((y-.24)/.05))+hip*.010*bump(y-.760,.160)-.026*t**4+o;
 },
 hem:(d,open)=>Math.max(open,d>3.9?mix(.225,.290,smooth((d-4.0)/.4)):d<.50?.180:.225),floor:d=>d>3.8?mix(.190,.270,smooth((d-3.8)/.6)):.190,
};
function foldC6(d){return mix(.800,.815,unit((d-1.2)/1.6));}
const strip18=(ctx,kit)=>{
 const b=bench(ctx,kit),lay=sheets(ctx,kit),wing=overWing(ctx),{g,paint,PAINT,front,rear,side,bonnet,prow,stern,nose,twin,blob,dz,hi,close,hero,far,screen,line}=ctx,{LENS,LIGHT,CHROME,METAL,steel,grille,range,grid,seal}=kit,K=b.ink,Q=b.satin,rim=[.006,K,seal];
 twin(()=>{
  // Under the brow one thin slot that runs into the lamps; the lamps narrow, their upper edge drawn down towards the middle.
  lay(front,[[0,.586],[.440,.594]],[[0,.644],[.440,.664]],b.deep,grille,.008,{n:12,across:3,rim:[.005,K,Q]});
  if(hi)for(const y of [.603,.624])b.strip(front,0,.430,u=>y+.036*u*u,.008,.014,[.050,.052,.058],Q,10);
  if(!far)b.strip(front,0,.440,u=>.648+.10*u*u,.007,.012,b.silver,CHROME,10);
  lay(prow,[[.445,.594],[.560,.578],[.740,.588],[.900,.644]],[[.445,.664],[.560,.682],[.740,.704],[.955,.738]],[.050,.052,.060],LENS,.007,{n:20,across:4,rim:[.006,K,seal]});
  if(hi){b.ring(prow,.790,.652,.036,.014,[[.70,1,0,steel,CHROME],[.0005,.72,.004,[.86,.88,.90],LENS]]);lay(prow,[[.560,.602],[.722,.612]],[[.560,.660],[.722,.680]],[.46,.47,.49],LENS,.012,{n:5,across:3});line(prow,b.dense([[.470,.658],[.700,.688],[.930,.724]],.06),.0050,b.bright,LENS,.013,true);}
  // The lower mouth, wide at its foot, slatted; a light standing on end at each corner.
  lay(front,[[0,.236],[.440,.250],[.640,.290]],[[0,.446],[.460,.452],[.600,.436]],b.deep,grille,.007,{n:16,across:7,rim:[.008,K,Q]});
  if(hi)for(let j=0;j<4;j++){const y=.276+j*.044;b.strip(front,0,.570-.02*Math.abs(j-1),u=>y+.04*u*u,.018,.018,[.040,.042,.048],Q,12);}
  lay(prow,[[.800,.262],[.885,.262]],[[.800,.470],[.905,.470]],b.deep,grille,.006,{n:4,across:4,rim:[.007,b.shut,PAINT]});
  if(!far)lay(prow,[[.850,.285],[.876,.285]],[[.856,.452],[.888,.452]],b.bright,LENS,.014,{n:2,across:6});
  // The lip under it all, black, broken off before the wheel; the box of the sill between the wheels.
  b.ledge(prow,1.180,[[.196,.002],[.188,.026],[.170,.036],[.154,.030],[.160,-.05]],K,kit.rubber);
  g.loft([[1.390,.6],[1.420,1],[3.230,1],[3.260,.6]].map(([d,k])=>({x:.800,z:dz(d),w:.150*k,bot:.110,top:.240,e:6})),{seg:close?14:8,sub:1,c:K,m:Q});
  // Door, handle, mirror.
  b.seam(side,[[1.560,.965],[1.520,.880],[1.510,.560],[1.545,.300],[2.820,.300],[2.905,.400],[2.985,.640],[2.960,.880],[2.880,1.010]]);
  b.handle(2.620,2.850,.880);b.mirror([.900,1.085,1.930],.175,.056,[.760,1.020,1.960],{e:2.6});
  if(hi){lay(side,[[.365,.420],[.425,.420]],[[.415,.570],[.470,.570]],b.amber,LENS,.007,{n:3,across:4,rim:[.004,K,seal]});lay(side,[[4.190,.500],[4.240,.500]],[[4.110,.650],[4.150,.650]],b.ruby,LENS,.007,{n:3,across:4,rim:[.004,K,seal]});}
  if(far)return;
  // The lid: its shut line under the brow and along the wings; the mouth of the scoop.
  b.seam(bonnet,[[.130,0],[.150,.420],[.230,.640],[.52,.735],[1.00,.770],[1.420,.790]]);
  {const W=d=>mix(.250,.330,unit((d-.6)/.9)),H=d=>mix(.050,.060,unit((d-.6)/.8)),n=hero?14:close?8:3,at=(d,x,h)=>{const p=bonnet(d,x);return [x,p[1]+h,p[2]];},ds=range(n,t=>mix(.600,1.500,t));
   grid(g,ds.map(d=>range(close?6:2,t=>at(d,t*(W(d)-.012),H(d)))),paint,PAINT);
   grid(g,ds.map(d=>[[-.012,1],[-.003,.93],[.002,.80]].map(([x,h])=>at(d,W(d)+x,H(d)*h))),paint,PAINT);grid(g,ds.map(d=>[[.002,.80],[.022,-.04]].map(([x,h])=>at(d,W(d)+x,H(d)*h))),paint,PAINT);
   grid(g,[0,1].map(k=>range(close?6:2,t=>{const x=t*(W(.6)+(k?-.010:.016)),p=bonnet(.600,x);return [x,p[1]+k*H(.6),p[2]];})),paint,PAINT,true);
   grid(g,[.006,.044].map(h=>range(close?8:3,t=>{const x=t*(W(.6)-.018),p=bonnet(.600,x);return [x,p[1]+h,p[2]-.004];})),b.deep,grille,true);
   grid(g,[1,-.02].map(k=>range(close?6:2,t=>at(1.500+(k>0?0:.030),t*(W(1.5)-.004),H(1.5)*Math.max(0,k)-(k<0?.004:0)))),paint,PAINT);}
  b.seam(bonnet,[[4.330,0],[4.330,.560],[4.400,.640],[4.640,.640]]);
  // Tail: long lamps in black that wrap the corner, two red hooks in each; under them the bumper stands out in a ridge.
  lay(stern,[[.400,.866],[.660,.860],[.870,.868],[1.020,.888]],[[.430,.962],[.660,.968],[.880,.968],[1.050,.962]],K,b.gloss,.007,{n:18,across:4,rim:[.006,b.shut,PAINT]});
  for(const [x,w] of [[.440,.220],[.680,.260]]){const R=b.ruby.map(v=>v*1.2);lay(stern,[[x,.876],[x+w,.878]],[[x+.012,.896],[x+w-.012,.900]],R,LIGHT,.014,{n:6,across:2});lay(stern,[[x,.876],[x+.012,.896]],[[x+.028,.956],[x+.052,.952]],R,LIGHT,.0145,{n:2,across:4});lay(stern,[[x+.034,.938],[x+w-.010,.940]],[[x+.030,.956],[x+w,.957]],R,LIGHT,.014,{n:6,across:2});if(hi)lay(stern,[[x+.056,.904],[x+w-.020,.906]],[[x+.058,.930],[x+w-.020,.932]],[.42,.42,.44],LENS,.013,{n:4,across:2});}
  b.seam(stern,[[0,.842],[.380,.842],[.400,.880]],.0040);
  b.seam(stern,[[0,.640],[.260,.640],[.330,.480],[0,.480]],.0040);
  lay(stern,[[0,.300],[.700,.300],[.940,.330]],[[0,.440],[.620,.440],[.960,.420]],K,Q,.010,{n:14,across:4});
  b.tip(.620,.330,4.720,.046);
 });
 // The lip on the boot.
 const n=far?4:hero?18:close?12:6;
 grid(g,range(n,t=>{const x=mix(-.800,.800,t),a=Math.abs(x)/.80,h=.030*(1-.5*a**8),y=bonnet(4.70,x*.98)[1],q=rear(x,1.02)[2]-dz(0);return [[q-.200,bonnet(4.58,x)[1]-.004],[q-.100,y+h*.6],[q+.004,y+h],[q+.012,y+h-.012],[q-.010,y-.030]].map(([d,v])=>[x,v,dz(d)]);}),paint,PAINT,true);
 // The parachute in its pack on two arms.
 if(!far){b.box(0,.745,4.840,.250,.120,.110,K,kit.rubber);b.box(0,.745,4.898,.180,.070,.016,[.030,.032,.036],kit.rubber);for(const x of [-.085,.085])b.box(x,.700,4.780,.026,.030,.090,K,Q);if(hi)b.rod([[.10,.700,4.905],[.13,.640,4.920],[.115,.590,4.910]],.005,b.ruby,kit.rubber);}
 b.wipers(1.480,.60);b.tray(3.95,4.55,.190,.270,.60);
 b.plate(.545,'ATL 24','#e6e4dc','#1c3c8c',{w:.280,h:.108,out:.016});
};

// Tiger stripes: brown ground, short tan scratches along it, black streaks with frayed lower edges, all climbing a little to the tail.
const tiger=(s,box,{seed=7,ground='#584836',mid='#836a4a',tan='#c8ae7e',K='#0f1012'}={})=>{
 const [x0,y0,x1,y1]=box;let q=seed;const R=()=>(q=(q*16807)%2147483647)/2147483647,{fill,line,trace}=s;
 fill(ground,...rect(...box));
 for(let i=0;i<110;i++){const x=mix(x0,x1,R()),y=mix(y0,y1,R()),l=.10+.22*R(),a=.10+.55*R(),h=.010+.018*R();trace((m,L,b)=>{m(x,y);b(x+l*.3,y+h+l*a*.2,x+l*.6,y+h*.4+l*a*.5,x+l,y+l*a);b(x+l*.6,y-h*.6+l*a*.4,x+l*.3,y-h+l*a*.1,x,y);},{fill:mid});}
 for(let i=0;i<460;i++){const x=mix(x0,x1,R()),y=mix(y0,y1,R()),l=.03+.10*R(),a=.15+.75*R();line(tan,.0035+.0035*R(),[x,y],[x+l*.45,y+l*a*.30+.006],[x+l,y+l*a]);}
 // the big streaks, laid by hand from the flank of the casting: [x, y, length, climb, height]
 return (list)=>{for(const [x,y,l,up,h] of list){const n=9,top=[],low=[];for(let i=0;i<=n;i++){const t=i/n,b=Math.sin(Math.PI*Math.min(1,t*.95+.03))**.7,w=.020*Math.sin(t*7+x*9);top.push([x+l*t,y+up*t+h*.5*b+w]);low.push([x+l*t+.02*(i%2),y+up*t-h*.5*b*(i%2?1.15:.62)+w]);}
  fill(K,...top,...low.reverse());}};
};

// The pennant laid on the roof, its tails to the front; plan: distance from the nose, across.
const pennantTop=(s,x0,x1,z0,z1,c)=>{const X=u=>mix(x0,x1,u),Z=v=>mix(z0,z1,v);s.trace((m,l,b)=>{m(X(1),Z(.15));for(const q of [[.86,.95,.55,1.1,.30,.72],[.20,.56,.10,.60,0,.90],[.05,.40,.16,.22,.26,.26],[.18,.10,.10,.08,.04,.12],[.16,-.20,.40,-.10,.62,.14],[.80,.32,.92,.20,1,.15]])b(X(q[0]),Z(q[1]),X(q[2]),Z(q[3]),X(q[4]),Z(q[5]));},{fill:c});};

export const TRIM={
 // Orange over silver, one black line round the car, a black wing; bright wheels in a white ring.
 'cv-hnl10':{shape:{...HATCH,trimming:['#141518','#2b2d31',true]},wheel:YS({wall:[-.004,.036]}),
  after:several(cobra({strip:'#121316',wing:'#15161a',plate:'LA 37TH',ground:'#101216',ink:'#f0b030'}),smoke('#26292b',.60)),art(t){
  const s=desk(t,FOX),{flank,cut}=s;
  flank(()=>{pennant(s,3.930,4.330,.600,.735,'#e2581c','#f3ece4',.006,'NO 37','#f3ece4',.36);cut('5.0',3.300,.952,.034,'#c9ccce',null,0,{slant:1,squash:1.2});cobraMark(s,1.420,.690);});
 }},
 // Pink dye over plate; a silver sill panel under two fine lines between the wheels, pearl seats.
 'cv-hwf29':{shape:{...HATCH,trimming:['#e4d8d2','#c9b9b4',true]},wheel:{matt:false,count:5,width:.0310,lip:.026,twist:0,caliper:undefined,dish:.050,polished:true,bright:true,hub:true,tone:'#c3c6c9',cap:undefined,taper:[.86,.78,.82,1.10]},
  after:several(cobra({plate:'PNKFOX',ground:'#e9e6ec',ink:'#2a4aa8'}),smoke('#3a3a3c',.55)),art(t){
  const s=desk(t,FOX),{flank,cut,line,fill}=s,S='#c7c8cb';
  flank(()=>{fill(S,...rect(1.300,.300,3.120,.385));line(S,.009,[1.300,.402],[3.120,.402]);line(S,.007,[1.300,.424],[3.120,.424]);cut('5.0',3.300,.952,.034,'#e6e6e6',null,0,{slant:1,squash:1.2});cobraMark(s,1.420,.690);});
 }},
 // Teal flake from end to end, not a stripe on it; black fans in white rings.
 'cv-hgk61':{shape:{...HATCH,trimming:['#1a1b1e','#8d959b',true]},wheel:ribs({tone:'#15161a',matt:true,bright:false,polished:false,unpolished:true,width:.0150,wall:[-.006,.036]}),
  after:several(cobra({plate:'22 NATS',ground:'#101216',ink:'#e9e6df'}),smoke('#2a2f31',.62)),art(t){
  const s=desk(t,FOX);s.flank(()=>cobraMark(s,1.420,.690));
 }},

 // Red with two white bars from end to end and one along the foot of the door; black wing, vents and five-spoke wheels, a silver tail panel.
 'cv-jcp36':{shape:GT,wheel:{matt:true,unpolished:true,count:5,width:.0290,lip:.016,twist:0,caliper:undefined,dish:.034,hub:true,tone:'#131417',cap:'#9a9c9f',capRadius:.018,taper:[.92,.86,.90,1.10]},
  drop:gtdrop,after:several(code,smoke('#1c1e21',.62)),art(t){
  const s=desk(t,{L:4.813,H:1.364,front:1.018,wb:2.72}),{flank,plan,rear,fill,cut}=s,W='#f5f4f1',R='#d8101a';
  const bars=f=>{for(const q of [-1,1])f(q);};
  plan(()=>bars(q=>fill(W,...rect(-.2,q*.020,5.0,q*.255))));
  rear(()=>bars(q=>fill(W,...rect(q*.020,0,q*.255,1.2))));
  flank(()=>{fill(W,[1.40,.268],[2.890,.268],[2.990,.352],[1.40,.352]);s.line(R,.006,[1.40,.336],[2.955,.336]);s.line(R,.005,[1.40,.282],[2.890,.282]);
   cut('CODE RED',2.600,.310,.044,W,R,.007,{slant:1,squash:1.5});
   pennant(s,4.480,4.700,.560,.655,'#15161a',null,0,'NO 2',W,.40);cobraMark(s,1.575,.705);});
 }},
 // Bright yellow: a black word along the foot of the door, ten thin grey spokes, the lid open or shut in the same yellow.
 'cv-hwf35':{shape:{trimming:['#17181b','#2a2c30',true]},wheel:TEN({tone:'#95989c'}),drop:(p,c)=>p.every(([x,y,d])=>x>.70&&y>.05&&y<.66&&Math.abs(Math.hypot(d-(d<2?.819:3.091),y-.316)-.236)<.016)&&c[0]>.3,
  after:several((ctx,kit)=>{const b=bench(ctx,kit);b.plate(.396,'LA 38TH','#101216','#f0c020',{w:.290,h:.112,out:.014});},smoke('#26282b',.60)),art(t){
  const s=desk(t,{L:4.11,H:1.23,front:.819,wb:2.272}),{flank,cut,fill}=s,K='#15161a';
  flank(()=>{cut('RACING',1.860,.400,.082,K,null,0,{squash:2.1});pennant(s,3.480,3.800,.620,.700,'#d3221c','#f4f1ea',.004,'NO 38','#f4f1ea',.40);});
 }},

 // Tiger-stripe camouflage below, black above; black wheels with an orange nut.
 'cv-hnl02':{open:false,shape:S15S,wheel:{matt:true,unpolished:true,lace:undefined,metal:undefined,count:6,width:.0230,lip:.018,twist:0,caliper:undefined,dish:.030,hub:false,tone:'#141518',cap:'#ee5a24',capRadius:.030,taper:[.95,.90,1.05,1.30]},
  drop:bare,after:several(silvia,smoke('#101214',.86)),art(t){
  const s=desk(t,S15),{flank,plan,rear,fill}=s,K='#0f1012';
  const big=[[.02,.30,.42,-.02,.050],[.10,.42,.46,.02,.045],[.05,.53,.36,.05,.040],[.30,.66,.50,.10,.050],[.62,.76,.60,.02,.045],[1.24,.18,.62,.02,.050],[1.30,.34,.70,.05,.060],[1.20,.55,.42,.16,.060],[1.36,.72,.50,-.04,.055],[1.62,.44,.60,.02,.050],[1.70,.60,.55,.12,.070],[1.95,.22,.70,.03,.055],[2.05,.40,.62,.30,.095],[2.30,.70,.55,.05,.050],[2.40,.30,.62,.22,.070],[2.62,.18,.42,.05,.045],[2.75,.55,.40,.22,.070],[2.85,.76,.60,-.02,.040],[3.05,.88,.55,-.03,.035],[3.42,.78,.62,.03,.045],[3.72,.55,.50,.05,.050],[3.80,.40,.50,.02,.050],[3.75,.68,.45,.02,.035],[3.86,.29,.42,.05,.035]];
  flank(()=>{tiger(s,[-.1,.0,4.5,.90])(big);
   // black from the shoulder up, its edge torn like the streaks
   fill(K,[-.1,.640],[.30,.700],[.62,.800],[1.10,.826],[1.45,.850],[1.80,.848],[2.20,.872],[2.60,.868],[2.95,.890],[3.20,.872],[3.50,.898],[3.90,.880],[4.10,.858],[4.5,.830],[4.5,1.5],[-.1,1.5]);
   s.cut('23',1.300,.255,.070,K,'#8d7448',.004,{slant:1,squash:1.2});});
  plan(()=>fill(K,...rect(-1,-2,6,2)));
  rear(()=>{tiger(s,[-1.1,.0,1.1,.90],{seed:91})([[-.95,.36,.8,.04,.05],[.1,.30,.8,.05,.05],[-.6,.50,.9,-.03,.05],[.35,.58,.6,.03,.04],[-1,.62,.5,.0,.04]]);fill(K,...rect(-1.2,.690,1.2,1.5));});
 }},
 // The square-cut coupe in metallic green-grey, dark blue panels broken by orange and turquoise lines at forty-five degrees; yellow glass.
 'cv-jcp33':{open:false,shape:{...S35,trimming:['#1a1b1e','#3a3c40']},wheel:{matt:true,unpolished:true,hub:true,twist:0,caliper:undefined,count:6,width:.0260,lip:.020,dish:.034,tone:'#85745c',cap:'#b9bbbd',capRadius:.022,taper:[.92,.92,1.05,1.25]},
  drop:bare,after:several(r35({year:2009,plate:'NATS 25',ink:'#d8cc40',lamp:'#c2a01c',flake:'#3a3c40'}),smoke('#f6de19',.84)),art(t){
  const s=desk(t,{L:4.655,H:1.370,front:.965,wb:2.780}),{flank,plan,fill,line,trace,cut,curve}=s,D='#1b5876',T='#2fb0a6',O='#eda33a',W='#e6eef1',Y='#dcdc3a',G='#5d93a8';
  const path=(c,w,...p)=>trace((m,l)=>{m(...p[0]);for(const q of p.slice(1))l(...q);},{line:c,w,join:'miter'});
  // the foot of the tail is the dark grey of the sills
  s.rear(()=>fill('#3e4045',...rect(-1.2,0,1.2,.405)));
  flank(()=>{
   // the dark field: from the tail over the wheel, down in steps to the sill
   fill(D,[4.46,.940],[3.480,.990],[3.160,1.030],[2.780,1.010],[2.420,.640],[2.050,.640],[1.700,.270],[4.46,.270]);
   fill(D,[2.62,1.05],[2.44,1.05],[2.12,.72],[2.28,.72]);path(G,.022,[2.360,1.05],[2.060,.735]);path(G,.018,[2.70,1.05],[2.400,.735]);
   // long lines: orange, turquoise, from the tail and down to the sill
   path(O,.048,[4.46,.860],[3.420,.860],[2.880,.300],[2.660,.300]);path(T,.050,[4.46,.745],[3.440,.745],[2.960,.255]);path(G,.022,[4.30,.655],[3.60,.655]);
   path(O,.040,[2.250,.292],[1.800,.292]);path(T,.036,[2.360,.625],[2.040,.625],[1.660,.250]);path('#39718f',.030,[2.36,.555],[2.10,.555]);
   path(W,.050,[3.360,.520],[3.120,.270]);path(D,.030,[3.26,.52],[3.02,.27]);
   path(W,.040,[3.180,.960],[2.740,.520]);
   // the ring with a tail
   const cx=2.560,cy=.600;trace((m,l)=>{for(let i=0;i<=36;i++){const a=i*Math.PI/18;(i?l:m)(cx+.185*Math.cos(a),cy+.185*Math.sin(a));}},{line:W,w:.062});path(W,.050,[2.640,.440],[2.460,.262]);
   const k=t.flipped()?1:-1;
   cut('NATS',3.150,.600,.150,Y,D,.010,{turn:k*.80,squash:.92});cut('2025',3.080,.395,.062,W,null,0,{turn:k*.80,squash:1.2});cut('ST LOUIS',3.010,.800,.046,D,null,0,{turn:k*.785,squash:1.0});
   cut('R35',1.930,.500,.092,Y,null,0,{turn:k*.60,squash:1.15});cut('NO 25',2.240,.418,.040,O,null,0,{squash:1.3});cut('2025',4.290,.530,.048,O,null,0,{squash:1.6});
   cut('25',4.010,.800,.140,Y,D,.014,{slant:1,squash:1.45});
   line(Y,.026,[1.500,.765],[1.690,.765]);fill('#3e4045',[4.10,.0],[4.12,.250],[4.30,.360],[4.42,.405],[4.80,.405],[4.80,0]);
  });
  plan(()=>{
   // the lid: a dark wedge ahead of the screen, lines that slant out from it, a white arc round a disc on the left corner
   fill(D,[1.62,-.62],[.98,-.62],[.52,-.10],[.60,.28],[1.00,.62],[1.62,.62]);
   path(O,.040,[1.62,-.46],[1.10,-.46],[.80,-.10]);path(T,.044,[1.62,-.58],[1.05,-.58],[.62,-.12]);path(T,.026,[1.62,.34],[1.20,.34],[1.05,.20]);path(O,.030,[1.62,.52],[1.34,.52],[1.20,.42]);path(G,.022,[1.62,.10],[.92,.10]);
   trace(curve([[.34,.06],[.52,.28],[.80,.44],[1.10,.56],[1.40,.68]]),{line:W,w:.040});
   trace((m,l)=>{for(let i=0;i<=30;i++){const a=i*Math.PI/15;(i?l:m)(.530+.125*Math.cos(a),.320+.140*Math.sin(a));}},{fill:'#5f97a5',line:W,w:.028});cut('25',.530,.320,.120,W,null,0,{turn:-Math.PI/2,slant:1,squash:1.1});
   cut('NATIONALS',1.200,.215,.036,W,null,0,{squash:1.3});
   // the roof
   fill(D,...rect(2.16,-.60,3.10,.60));path(O,.044,[2.10,-.10],[2.34,-.28],[2.62,-.28],[2.90,-.60]);path(T,.044,[2.10,-.20],[2.30,-.36],[2.52,-.36],[2.76,-.60]);path(O,.040,[3.12,.36],[2.80,.36],[2.56,.60]);path(T,.040,[3.12,.26],[2.72,.26],[2.40,.60]);path(G,.024,[2.16,.12],[2.70,.12]);
   pennantTop(s,2.300,3.060,-.130,.060,W);cut('2025',2.480,.190,.060,O,null,0,{squash:1.6});
   path(O,.026,[4.06,-.30],[4.40,-.30]);path(T,.030,[4.06,-.22],[4.40,-.22]);fill(D,...rect(4.10,-.10,4.30,.40));
  });
 }},

 // Gloss black from bumper to bumper, five bronze spokes; white words on the wing alone.
 'cv-jcp29':{open:false,shape:S14S,wheel:{matt:false,unpolished:true,lace:undefined,count:5,width:.0300,lip:.024,twist:0,caliper:undefined,dish:.044,hub:false,tone:'#94743a',cap:'#c9c4b8',capRadius:.024,taper:[.90,.80,.86,1.14]},
  drop:bare,after:several(zenki,smoke('#2a2d30',.58)),art(t){
  const s=desk(t,S14),{flank}=s;flank(()=>{pennant(s,2.560,2.940,.215,.300,'#dfe6ea',null,0,'NO 25','#15161a',.44);});
 }},
 // White with a torch-red field from the wing to the hatch, two black lines and grey letters below it, a woven black lid, red seats.
 'cv-jcp34':{open:false,shape:EK9S,wheel:{matt:false,unpolished:true,lace:undefined,count:6,width:.0250,lip:.022,twist:0,caliper:undefined,dish:.040,hub:false,tone:'#a88a3c',cap:'#b9b6ae',capRadius:.026,taper:[.92,.88,1.02,1.30]},
  drop:bare,after:several(civic,smoke('#2b2628',.55)),art(t){
  const s=desk(t,EK9),{flank,plan,rear,fill,line,cut,trace}=s,R='#dd2420',K='#121316';
  flank(()=>{
   // the red field: a point ahead of the door, its edges a finger under the glass and over the line; clear of the arch
   trace((m,l,b)=>{m(1.010,.775);l(1.50,.798);l(2.00,.862);l(2.70,.886);l(3.30,.905);l(3.92,.928);l(4.30,.930);l(4.30,.655);l(3.960,.655);b(3.880,.740,3.700,.800,3.480,.800);b(3.280,.800,3.120,.690,3.060,.570);l(1.270,.545);b(1.240,.660,1.150,.750,1.010,.775);},{fill:R});
   line(K,.030,[1.300,.492],[3.090,.520]);line(K,.032,[1.320,.268],[3.080,.290]);
   cut('TYPE-39',1.950,.386,.120,'#9da0a3',null,0,{squash:1.32});pennant(s,2.700,3.030,.350,.460,R,null,0,'LA 25','#f4f1ea',.38);
  });
  rear(()=>{fill(R,...rect(-.98,.660,.98,.930));});
  plan(()=>{const H=d=>mix(.44,.735,smooth((d-.05)/.45));trace((m,l)=>{const P=[[.068,0],[.074,.300],[.110,.420],[.230,.596],[.60,.676],[1.00,.712],[1.330,.720],[1.390,.690],[1.400,0]];m(...P[0]);for(const p of P.slice(1))l(...p);for(const [d,x] of [...P].reverse())l(d,-x);},{fill:K});
   weave(s,.085,1.385,d=>d<.23?mix(.30,.58,(d-.07)/.16):mix(.585,.705,unit((d-.23)/.9)),'#7d8086',.034);
   fill('#c9161c',...rect(.105,-.026,.150,.026));});
 }},

 // Deep blue dye over plate, almost black in the shade; ten silver spokes and one small orange pennant on the bumper.
 'cv-hnl08':{open:false,shape:E39S,wheel:TEN({tone:'#c3c6c9',width:.0120,matt:false,cap:'#5b4a42'}),drop:bare,after:several(saloon,smoke('#1a1c20',.86)),art(t){
  const s=desk(t,E39),{flank}=s;flank(()=>pennant(s,4.110,4.480,.350,.450,'#e8541e','#f2c22c',.007,'NO 3','#f6d23c',.42));
 }},
 // Ruby over silver with woven black on the lid and the roof, a black bar with the name cut out of it, white wheels of six forked spokes.
 'cv-jkc02':{open:false,shape:RSS,wheel:{matt:true,unpolished:true,lace:undefined,count:6,split:.150,width:.0105,lip:.020,twist:0,caliper:undefined,dish:.032,hub:false,tone:'#e6e7e6',cap:'#8d8f92',capRadius:.036,taper:[1.0,.92,.90,1.30]},
  drop:bare,after:several(rs,smoke('#1a1c20',.86)),art(t){
  const s=desk(t,RS),{flank,plan,fill,cut,line}=s,K='#121316',V='#3f4147';
  flank(()=>{fill(K,[1.620,.290],[2.900,.290],[2.985,.405],[1.620,.405]);cut('GT3 RS',2.180,.347,.100,'#a50f62',null,0,{slant:1,squash:1.45});
   pennant(s,2.060,2.360,.700,.800,K,null,0,'NO 1','#c33a86',.42);});
  plan(()=>{
   // a woven panel up the nose, forked round the vents to the screen; the roof the same, a body-coloured line down each side
   for(const q of [-1,1]){fill(K,[.06,0],[.06,q*.150],[.76,q*.265],[1.130,q*.370],[1.520,q*.440],[1.520,q*.270],[1.140,q*.130],[1.140,0]);fill(K,...rect(2.080,q*.030,2.980,q*.440));}
   fill(K,...rect(2.080,-.030,2.980,.030));
   weave(s,.07,.76,d=>mix(.145,.255,(d-.06)/.70),V,.032);weave(s,2.10,2.96,()=>.430,V,.032);
   for(const q of [-1,1])line('#8f1257',.012,[2.080,q*.200],[2.980,q*.200]);
  });
 }},

 // Metallic orange, twin black bars from the beak over the roof to the tail; ten fine plated spokes with an orange nut.
 'cv-jcp30':{open:false,shape:C8S,wheel:{matt:false,unpolished:false,lace:undefined,count:10,width:.0100,lip:.018,twist:0,caliper:undefined,dish:.036,polished:true,bright:true,hub:false,tone:'#dfe1e3',cap:'#ee5a18',capRadius:.030,taper:[1.05,.90,.80,1.10]},
  drop:bare,after:several(racer,uncover,smoke('#17181b',.70)),art(t){
  const s=desk(t,C8),{flank,plan,fill}=s,K='#121316';
  plan(()=>{for(const q of [-1,1]){fill(K,[.110,q*.016],[1.150,q*.016],[1.150,q*.175],[.110,q*.050]);fill(K,...rect(1.80,q*.016,2.82,q*.175));fill(K,...rect(3.86,q*.016,4.60,q*.165));}});
  flank(()=>pennant(s,2.900,3.250,.250,.370,'#15161a',null,0,'NO 1','#ee6410',.40));
 }},
 // Blue flake with the wide white-lined pennant of the show over the rear wheel; bright forked wheels, black sills.
 'cv-hwf26':{open:false,shape:COPOS,wheel:YS({lace:undefined,matt:false,unpolished:false,cap:'#b9bbbd'}),drop:bare,after:several(strip18,smoke('#2a2822',.86)),art(t){
  const s=desk(t,COPO),{flank,cut}=s,W='#e9ecf2';
  flank(()=>{pennant(s,3.200,4.480,.730,.985,'#1b49cc',W,.009,'ATLANTA 24',W,.40);cut('COPO',1.405,.735,.040,'#c9cfd5',null,0,{squash:1.9});});
 }},
};
// a small upright flourish on the front wing, where the maker's snake would be
function cobraMark(s,x,y){const p=(m,l,b)=>{m(x-.016,y-.062);b(x+.040,y-.056,x+.034,y-.016,x,y-.004);b(x-.032,y+.010,x-.022,y+.056,x+.018,y+.058);};s.trace(p,{line:'#15161a',w:.034});s.trace(p,{line:'#c9cfd5',w:.018});}
