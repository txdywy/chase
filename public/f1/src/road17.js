// Two of the hot rods of the 1970 castings that the Red Line Club brought back in 2017, in the form of road26.js: no
// bonnet over a blown eight, big tyres behind, a lip across the tail. From photographs of the castings and published
// dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {SHAPES22} from './road22.js?v=1';
import {SHAPES18G,SEAM18G,features18g} from './road18g.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// The bay between the wings: where it begins and ends, half its width.
const KBAY=[.100,1.360],khalf=d=>.600+.030*smooth((d-.1)/1.0),HBAY=[.110,1.440],hhalf=d=>.600+.060*smooth((d-.1)/1.0);
const HSEAM=[[1.650,.920],[1.632,.830],[1.640,.480],[1.656,.360],[1.680,.330],[2.690,.330],[2.722,.360],[2.734,.500],[2.742,.930]];
const K=SHAPES18G.barracuda,H=SHAPES22.camaro67,{paint:_a,matt:_b,chrome:_c,...HCAB}=H.cabin;

export const SHAPES17={
 kingkuda:{...K,
  arches:[[.390,.012,0,1],[.435,.012,0,1]],trimming:['#dcd4be','#c3baa2'],
  lid:{start:KBAY[0],end:KBAY[1],half:khalf,open:.42},
  bonnet:(d,x,{yc,yh,t,f})=>yc+(yh-yc)*f*f,
 },
 heavychevy:{...H,cabin:HCAB,trimming:['#7a1a22','#58121a'],
  arches:[[.390,.012,0,1],[.435,.012,0,1]],
  lid:{start:HBAY[0],end:HBAY[1],half:hhalf,open:.42},
  bonnet:(d,x,{yc,yh,t,f})=>yc+(yh-yc)*f*f,
 },
};

const redline={count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'};
export const WHEELS17={
 // five bright wedges, broad at the lip, over a dark well
 kingkuda:redline,heavychevy:redline,
};

export function bay17(kit){
 const {C,CHROME,METAL,steel,red,black,rubber,enamel,grille,range,grid}=kit,{shop}=clubTools(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME];
 // The bay in the body's own colour, with the wheels' round boxes standing in it, and a blown eight in the middle.
 // D, Y: how far it stands back from the place in the Kuda, and up; tall: one square intake, otherwise two in line.
 return (ctx,[b0,b1],half,{D=0,Y=0,tall=false})=>{
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,dz,twin}=ctx,T=shop(ctx),body=paint.map(v=>v*.62),A=S.front;
  const box=(x,y,d,...r)=>T.box(x,y+Y,d+D,...r),rod=(p,...r)=>T.rod(p.map(([x,y,d])=>[x,y+Y,d+D]),...r),drum=([x,y,d],...r)=>T.drum([x,y+Y,d+D],...r);
  const form=(x,rows,c,m,{e=4,seg=14}={})=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d+D),w,bot:bot+Y,top:top+Y,e})),{seg:far?6:hero?seg:close?10:hi?6:4,sub:1,c,m});
  const hose=(pts,r,c,m)=>{if(hi)g.tube(pts.map(([x,y,d])=>[x,y+Y,dz(d+D)]),r,r,{sides:hero?8:close?6:4,c,m});};
  twin(()=>{
   grid(g,range(hi?6:3,t=>{const d=mix(b0+.01,b1-.01,t),x=half(d)-.012;return [[x,bonnet(d,x)[1]-.012],[x-.014,.720],[x-.050,.600],[x-.070,.430]].map(([u,y])=>[u,y,dz(d)]);}),body,PAINT,true);
   // (a barrel of sheet metal over the wheel, a flat ledge with bolts round it)
   {const n=close?12:hi?7:3,R=.335,y=.400,x1=half(A)-.030,x0=x1-.170,at=(x,a,q)=>[x,y+q*Math.sin(a),dz(A+q*Math.cos(a))];
    grid(g,range(n,t=>{const a=Math.PI*mix(.02,.98,t);return [at(x1,a,R),at(x0+.020,a,R),at(x0,a,R-.020),at(x0,a,.10)];}),body,PAINT);
    if(close)for(const a of [.75,1.57,2.39])T.drum([x0-.001,y+(R-.055)*Math.sin(a),A+(R-.055)*Math.cos(a)],'x',[[.014,.002],[.010,-.008],[.0005,-.009]],...chrome,8);}
   // covers lying over on their banks, four bolts in each; leads, headers going down
   if(!far){const v=g.n;g.loft([[.540,.150],[.562,.185],[1.090,.185],[1.112,.150]].map(([d,w])=>({z:dz(d+D),x:0,w,top:.048,bot:-.048,e:3.6})),{seg:close?16:8,sub:1,c:steel,m:CHROME});
    const a=-.62,co=Math.cos(a),sn=Math.sin(a);for(let i=v;i<g.n;i++){const o=i*17,x=g.v[o],y=g.v[o+1],nx=g.v[o+3],ny=g.v[o+4];g.v[o]=.310+x*co-y*sn;g.v[o+1]=.704+Y+x*sn+y*co;g.v[o+3]=nx*co-ny*sn;g.v[o+4]=nx*sn+ny*co;}
    if(close)for(let j=0;j<4;j++){const d=.62+j*.137;drum([.338,.728,d],'y',[[.026,-.02],[.026,.026],[.018,.034],[.0005,.036]],...chrome,hero?14:8);rod([[.338,.762,d],[.300,.830,d+.02],[.150,.790,1.130]],.0062,ink,rubber,5);}
    if(hi)for(let j=0;j<(close?4:2);j++)rod([[.340,.600,.62+j*.150],[.430,.560,.65+j*.145],[.452,.440,.74+j*.120],[.430,.330,.98+j*.050]],.026,...chrome,close?9:5);}
  });
  box(0,.520,.84,.40,.30,.66,coal,satin);form(0,[[.540,.27,.620,.760],[.562,.31,.610,.772],[1.090,.31,.610,.772],[1.112,.27,.620,.760]],...chrome,{e:5,seg:16});
  // the blower: a case ribbed right round, its drive in front
  form(0,[[.580,.250,.760,.900],[.602,.295,.752,.915],[1.060,.295,.752,.915],[1.082,.250,.760,.900]],...chrome,{e:4,seg:hero?24:16});
  if(hi)for(let j=0;j<(close?7:4);j++){const d=.640+j*(close?.0635:.126);form(0,[[d-.014,.300,.756,.918],[d-.008,.325,.744,.930],[d+.008,.325,.744,.930],[d+.014,.300,.756,.918]],...chrome,{e:4,seg:hero?20:10});}
  drum([0,.845,.545],'z',[[.0005,-.046],[.044,-.046],[.074,-.040],[.074,.030]],...chrome,close?22:8);drum([0,.520,.530],'z',[[.0005,-.026],[.060,-.026],[.090,-.022],[.090,.045]],...chrome,close?22:8);
  if(!far){twin(()=>grid(g,[[.077,.850],[.093,.520]].map(([x,y])=>[[x,y+Y,dz(.504+D)],[x,y+Y,dz(.566+D)]]),ink,rubber));if(close)for(const x of [-.150,.155])drum([x,.670,.545],'z',[[.0005,-.034],[.040,-.032],[.046,-.024],[.046,.02]],...chrome,16);}
  // what it breathes through
  form(0,[[.640,.200,.915,.975],[.655,.230,.910,.985],[1.000,.230,.910,.985],[1.015,.200,.915,.975]],...chrome,{e:5,seg:14});
  const horn=(a,b,w,y0,y1)=>{form(0,[[a,w*.88,y0,y1-.012],[a+.014,w,y0-.004,y1],[mix(a,b,.6),w*.98,y0-.004,y1-.016],[b-.016,w*.78,y0,y1-.070],[b,w*.55,y0,y1-.095]],...chrome,{e:4.5,seg:16});
   if(!far){grid(g,[y0+.026,y1-.024].map(y=>[-w*.40,w*.40].map(x=>[x,y+Y,dz(a+D-.002)])),deep,grille,true);if(hi)for(const k of [.36,.68])rod([[-w*.40,mix(y0+.026,y1-.024,k),a-.004],[w*.40,mix(y0+.026,y1-.024,k),a-.004]],.0045,...chrome,5);}};
  if(tall)horn(.630,1.010,.270,.985,1.135);else for(const a of [.645,.825])horn(a,a+.165,.230,.985,1.095);
  if(far)return;
  // cooler between bright tanks, bulkhead, servo, distributor, battery, bottle, hoses
  T.box(0,.560,b0+.150,.80,.240,.060,ink,grille);T.box(0,.690,b0+.150,.70,.044,.078,...chrome);
  grid(g,[.420,.62,1].map(k=>range(6,u=>{const x=mix(-half(b1)+.02,half(b1)-.02,u);return [x,k===1?bonnet(b1,x)[1]-.012:k,dz(b1-.012)];})),body,PAINT,true);
  grid(g,[[b0+.004,.012],[b0+.060,.030],[b0+.075,.090]].map(([d,o])=>range(6,u=>{const x=mix(-half(b0)+.02,half(b0)-.02,u);return [x,bonnet(b0,x)[1]-o,dz(d)];})),body,PAINT);
  drum([0,.800,1.165],'y',[[.044,-.10],[.050,0],[.050,.046],[.034,.066],[.0005,.068]],[.50,.05,.02],enamel,close?16:8);
  if(hi){T.drum([-.360,.720,b1-.075],'z',[[.086,-.05],[.092,0],[.086,.04]],...chrome,close?20:10);T.drum([-.360,.720,b1-.150],'z',[[.0005,-.03],[.040,-.028],[.044,.03]],...chrome,close?16:8);
   hose([[-.150,.690,b0+.190-D],[-.190,.700,.400],[-.110,.650,.520]],.026,ink,rubber);
   T.box(.400,.640,b0+.265,.170,.150,.130,ink,satin);if(close)for(const x of [.350,.450])T.drum([x,.718,b0+.265],'y',[[.013,-.004],[.013,.010],[.0005,.012]],x<.4?red:black,enamel,10);
   T.box(-.420,.630,b0+.255,.120,.140,.110,[.70,.71,.72],satin);}
 };
}

export function features17(kit){
 const {C,LIGHT,CHROME,METAL,steel,red,enamel,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{blade,dense}=forms26(kit),{hoop,tag}=parts26(kit),cuda=features18g(kit,{open:true}).barracuda,bay=bay17(kit);
 const satin=C(.42,.1,.35),deep=[.004,.005,.007],chrome=[steel,CHROME];
 return {
 kingkuda(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,bonnet,stern,dz}=ctx,m=hero?30:close?20:hi?12:6;
  cuda(ctx);bay(ctx,KBAY,khalf,{D:.015,Y:.030});
  // The lip across the tail: the deck swept up into it, its ends drawn down over the corners.
  {const at=x=>{const u=Math.abs(x)/.822,e=smooth((u-.86)/.14);return [[4.600,.0015],[4.700,.016],[4.790,.048],[4.850,.082],[4.884,.098],[4.900,.092],[4.892,.060],[4.868,.010],[4.850,-.030]].map(([d,l])=>{const q=bonnet(Math.min(d,4.80),x,0);return [x*(1+.012*e),q[1]+l*(1-.42*e)-(d>4.80?.004:0),dz(d-.030*u**4)];});};
   grid(g,range(m,t=>at(mix(-.822,.822,t))),paint,PAINT,true);
   if(!far)for(const s of [-1,1]){const r=at(s*.822),mid=[r[4][0],r[8][1],r[4][2]-.02];grid(g,[r,r.map(()=>mid)],paint,PAINT,s>0);}}
  if(hero)tag(ctx,.645,stern(0,.645,.018)[2],1,'REIGN 3',[.012,.012,.013],[.86,.86,.84],.180,.066);
 },
 heavychevy(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx),shut=tint(paint,.12),A=S.front,Z=A+G.WB,m=hero?30:close?20:hi?12:6;
  bay(ctx,HBAY,hhalf,{D:.060,Y:.055,tall:true});
  twin(()=>{
   // One dark grille from wing to wing, a mesh of bright wire, in a slim frame; its ends lean out with the wings.
   blob(prow,[[-.02,.500,.712],[.760,.500,.722],[.822,.522,.712]],...chrome,.008,{n:hero?24:close?16:8,across:4,r0:0,r1:.024});
   blob(prow,[[-.02,.516,.698],[.752,.516,.708],[.804,.534,.698]],deep,satin,.014,{n:hero?24:close?16:8,across:4,r0:0,r1:.018});
   if(hi)for(let j=1;j<(close?5:3);j++){const y=mix(.516,.702,j/(close?5:3));line(prow,range(close?14:6,t=>[t*.785,y+t*.003]),close?.0042:.007,[.42,.43,.45],METAL,.021);}
   if(hi)for(let i=0;i<(hero?21:close?14:7);i++){const x=.019+i*(hero?.0380:close?.0570:.115);grid(g,[.520,.700].map(y=>[-.0030,.0030].map(k=>prow(x+k,y,.022))),[.42,.43,.45],METAL,true);}
   // The painted lip of the nose over it, drawn to a slight point in the middle.
   grid(g,range(close?10:5,t=>{const x=mix(0,.800,t),q=bonnet(.060,x,.002);return [q,[x,q[1]-.012,dz(.020)-.010*(1-t)],[x,.752,prow(x,.735,.026)[2]],[x,.728,prow(x,.728,.024)[2]],[x,.716,prow(x,.716,.004)[2]]];}),paint,PAINT);
   // Bumper: a slim blade turned round the corners; a deep plated apron raked back under it.
   blade(ctx,prow,0,far?[[.440,0],[.474,.056],[.506,0]]:[[.434,-.02],[.440,.028],[.456,.048],[.474,.056],[.490,.050],[.504,.030],[.510,-.02]],...chrome,{end:1.03,tuck:.024});
   grid(g,(far?[.442,.300]:[.444,.430,.400,.350,.312,.296]).map((y,k,all)=>range(close?14:5,t=>prow(mix(0,.815,t),y,k?(k===all.length-1?.004:.020):.008))),...chrome,true);
   // Tail: a bright dish in a rim, one slim lamp a side; blade and apron under it.
   blob(stern,[[-.02,.614,.812],[.740,.614,.812],[.784,.630,.796]],...chrome,.010,{n:hero?22:close?14:8,across:5,r0:0,r1:.024,rim:far?null:[.012,...chrome,.022]});
   blob(stern,[[.310,.676,.752],[.690,.676,.758],[.722,.686,.748]],red,LIGHT,.018,{n:12,across:close?4:2,r0:.012,r1:.016,rim:far?null:[.0070,...chrome,.026]});
   blade(ctx,stern,0,far?[[.500,0],[.545,.048],[.590,0]]:[[.498,-.02],[.504,.034],[.522,.040],[.548,.048],[.572,.040],[.584,.030],[.588,-.02]],...chrome,{end:1.04,back:true,tuck:.024});
   grid(g,(far?[.504,.330]:[.504,.490,.450,.390,.344,.330]).map((y,k,all)=>range(close?12:5,t=>stern(mix(0,.800,t),y,k?(k===all.length-1?.004:.018):.008))),...chrome,false);
   if(far)return;
   // ---- cowl, doors, bright edges of the glass ----
   if(hi)for(let j=0;j<(close?12:6);j++){const x=.060+j*(close?.0480:.095);line(bonnet,[[1.505,x],[1.555,x-.002]],.0070,shut,seal,.004);}
   if(hi)line(side,close?dense(HSEAM,.12):HSEAM,.0046,shut,seal,.003);
   blob(side,[[2.480,.772,.794],[2.500,.768,.798],[2.620,.774,.792],[2.640,.776,.790]],...chrome,.020,{n:10,across:3,r0:.008,r1:.006});
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(0,.97,t),.985);return [p[0]+.003,p[1]+.006,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.97,0,t));return [p[0],p[1]+.006,p[2]];})],.0085,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   line(bonnet,dense([[3.930,0],[3.930,.620],[3.965,.662],[4.360,.655]],.1),.0044,shut,seal,.003);
   // The plated chassis along the sill, four pipes diving out of it behind the front wheel.
   box(.785,.286,2.150,.130,.050,1.900,...chrome);
   for(let j=0;j<(hi?4:3);j++){const d=1.330+j*(hi?.080:.120);rod([[.700,.318,d-.06],[.830,.286,d],[.896,.248,d+.046]],.030,...chrome,close?9:hi?7:5);if(close)drum([.899,.246,d+.048],'x',[[.029,-.004],[.018,.008],[.0005,.010]],deep,satin,9);}
  });
  // The lip across the tail: a blade that rises off the deck, closed at its ends.
  {const at=x=>{const u=Math.abs(x)/.830;return [[4.330,.0015],[4.440,.022],[4.540,.066],[4.606,.104],[4.640,.116],[4.654,.106],[4.640,.070],[4.604,.010],[4.590,-.030]].map(([d,l])=>{const q=bonnet(Math.min(d,4.54),x,0);return [x,q[1]+l*(1-.12*u**6),dz(d-.030*u**4)];});};
   grid(g,range(m,t=>at(mix(-.830,.830,t))),paint,PAINT,true);
   if(!far)for(const s of [-1,1]){const r=at(s*.830),mid=[r[4][0],r[8][1],r[4][2]-.03];grid(g,[r,r.map(()=>mid)],paint,PAINT,s>0);}}
  if(!far){
   drum([0,.712,stern(0,.712,.010)[2]-dz(0)],'z',[[.058,-.02],[.058,.012],[.048,.020],[.036,.014],[.0005,.018]],...chrome,close?26:12);
   box(0,.262,2.150,1.36,.030,1.90,...chrome);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.032,...chrome,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);if(hi)box(0,.292,1.020,.40,.150,.62,...chrome);
  }
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.012,.0010],[R-.014,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.452,stern(0,.510,.016)[2]+.004,1,'HEAVY 4',[.012,.012,.013],[.86,.86,.84],.180,.060);
 },
 };
}

export function openers17(kit,{doors}){
 return {
 // Two long doors (the castings' are fixed).
 kingkuda(ctx,parts){doors(ctx,parts,{seam:SEAM18G,post:1.880,hinge:[8,.870,.62,1.748],wide:[.450,.850],tub:{w:.74,y0:.330,d0:1.470,d1:3.200,cushion:.18,ty:.08,rug:[.060,.056,.046]}});},
 heavychevy(ctx,parts){doors(ctx,parts,{seam:HSEAM,post:1.930,hinge:[8,.880,.62,1.660],wide:[.440,.880],tub:{w:.74,y0:.310,d0:1.540,d1:3.150,cushion:.19,ty:.08,rug:[.040,.012,.014]}});},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES17,wheels:WHEELS17,features:features17,openers:openers17};
