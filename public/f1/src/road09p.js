// The Deco Delivery, a streamlined van drawn for a toy maker in the nineties, in its form for the 2009 Red Line Club: a round nose with an
// oval mouth, two panes under a brow of small lamps, a tail that slopes down to the road, the rear wheels under long teardrops and a
// tongue of flame along the flank. In the form of road12t.js. From photographs of the casting and the drawings on its card; no scans,
// third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// The foot of the glass, the skin's end, the tail gate [half width, foot, top], the shut line of the side door, the teardrop [its middle, foot, how far it runs ahead, behind, up].
const BELT=1.370,L0=5.030,GATE=[.560,.520,1.560],DROP=[3.560,.262,.560,1.430,.868];
const SEAM=[[1.180,1.250],[1.170,1.100],[1.200,.700],[1.340,.340],[1.380,.310],[2.060,.310],[2.090,.340],[2.110,1.000],[2.110,1.250]];
const along=(l,d)=>{let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const [a,b]=[l[i],l[i+1]];return mix(a[1],b[1],unit((d-a[0])/(b[0]-a[0])));};
const HEM=[[0,.300],[.30,.260],[1.4,.235],[3.2,.225],[4.4,.235],[5.0,.290]];

export const SHAPES09P={
 decovan:{
  thin:true,front:.800,length:L0,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.100,.085],sill:.250,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.40),k=smooth((d-.70)/.60);return [mix(.170,.060,k)-.030*e,mix(.150,.060,k)-.030*e];},
  arches:[[.450,.004,0,1],[.200,-.330,.34,.66]],
  body:[[0,.900,.700,.760],[.03,.960,.756,.826],[.08,1.036,.830,.880],[.16,1.124,.910,.918],[.28,1.216,.980,.934],[.44,1.296,1.040,.940],[.60,1.346,1.082,.936],[.76,1.376,1.120,.922],[.92,1.392,1.170,.904],[1.08,1.396,1.216,.888],[1.30,1.392,1.250,.878],[1.70,1.384,1.266,.876],[2.40,1.376,1.268,.880],[3.40,1.374,1.268,.884],[4.20,1.372,1.262,.880],[4.60,1.370,1.250,.872],[4.90,1.364,1.236,.858],[L0,1.352,1.224,.836]],
  nose:[[.280,.090],[.380,.030],[.500,.004],[.620,0],[.740,.012],[.860,.040],[.960,.080]],
  tail:[[.260,.030],[.340,.004],[.440,0],[.560,.040],[.760,.160],[.980,.320],[1.180,.450],[1.300,.525],[1.400,.580]],
  sweep:[.110,.030],
  roof:[[.900,1.382],[.990,1.520],[1.090,1.630],[1.220,1.716],[1.400,1.768],[1.650,1.796],[2.100,1.816],[2.800,1.828],[3.500,1.824],[3.900,1.810],[4.080,1.786],[4.190,1.730],[4.270,1.640],[4.350,1.510],[4.430,1.376]],pull:.050,
  cabin:{a:.860,b:1.190,c:4.060,d:4.448,base:.812,roof:.700,door:2.100,quarter:2.130,drop:.030,closed:true,flat:true,low:.30,crown:.050,round:.130,blend:.20,margin:[.900,.880],trim:.014,header:.105,pillarless:true,pull:[.090,.060,-.010,-.010]},
  seat:1.66,trimming:['#1a1b1e','#2a2c30'],cuts:FINE,columns:26,
  bonnet(d,x,{w,yc,yh}){
   // a round lid that falls off to the wings on each side, a fine ridge down its middle
   const X=mix(mix(.40,.66,unit(d/.9)),.90,smooth((d-.60)/.46)),k=1-smooth((x-X+.170)/.300);
   return yh+(yc-yh)*k-.030*Math.min(1,x/X)**2*k+.008*bump(x,.024)*(1-smooth((d-.86)/.1));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // the front wing: a full round that dies back into the door
   const b=Math.min(w,mix(.846,.862,unit((d-1)/2))),W=.946,[a,r]=axles[0],arc=smooth((.780-Math.hypot((d-a)*(d>a?.86:1),Math.max(0,y-r)))/.230);
   const held=(w-b)/(W-b)*(1-smooth((d-.70)/.50)*smooth((top-.030-y)/.170)),o=(W-b)*(1-(1-held)*(1-arc*(d<.70?0:1)));
   const k=smooth((d-1.10)/.2)*(1-smooth((d-4.60)/.2));
   return b+o-.006-k*.006*bump(y-1.215,.016)-.024*smooth((.38-y)/.14)*(1-unit(o/.08));
  },
  hem:(d,open)=>Math.max(open,along(HEM,d)),floor:d=>along(HEM,d)+.004,
 },
};
export const WHEELS09P={
 // five red spokes inside a bright lip
 decovan:{count:5,width:.0400,lip:.034,twist:0,caliper:'#1c1d20',dish:.026,polished:false,hub:true,taper:[1.35,1.05,1.0,1.35],cap:'#c8ccd0'},
};

// The skin of the box: the side below and above the crease, the tail likewise.
const outside=ctx=>{
 const {side,rear,pane,screen}=ctx;
 const wall=(d,y,l=0)=>{if(y<=BELT-.060)return side(d,y,l);const p=pane(d,Math.min(y,ctx.rail(d)[1]-.004));return [p[0]+l,p[1],p[2]];};
 const back=(x,y,l=0)=>{
  if(y<=BELT-.070)return rear(x,y,l);
  let lo=0,hi=1;for(let k=0;k<16;k++){const m=(lo+hi)/2;if(screen(2,m,0)[1]>y)lo=m;else hi=m;}
  const w=screen(2,lo,1)[0],p=screen(2,lo,Math.min(1,Math.abs(x)/w));return [x,p[1],p[2]+l];
 };
 return {wall,back};
};

export function features09p(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022],amber=[.98,.36,.02],red=[.62,.014,.018];
 return {
 decovan(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum,lamp}=shop(ctx),{back}=outside(ctx);
  const shut=tint(paint,.14),n=hero?24:close?14:hi?16:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?28:18):hi?14:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  twin(()=>{
   // ---- face: an upright oval mouth in a thick painted ring, a mesh of bars in it, a lamp high in each wing and one low beside the mouth ----
   {const o=[0,.830],q=(k,a,l)=>prow(Math.max(0,k*.235*Math.cos(a)),o[1]+k*.360*Math.sin(a),l),m=hero?32:close?18:hi?8:5,fan=(rows,c,mm)=>grid(g,range(m,t=>{const a=mix(-Math.PI/2,Math.PI/2,t);return rows.map(([k,l])=>q(k,a,l));}),c,mm);
    fan([[.0005,.004],[.45,.004],[.80,.004]],deep,satin);
    if(hi)fan(close?[[.76,.004],[.79,.034],[.84,.046],[.93,.046],[.98,.032],[1.01,-.006]]:[[.76,.004],[.84,.046],[1.01,-.006]],red,enamel);else fan([[.78,.010],[1,.010]],red,enamel);
    if(hi)for(let j=0;j<(close?6:3);j++){const x=.012+j*(close?.029:.060),h=.360*.76*Math.sqrt(Math.max(0,1-(x/(.235*.78))**2));line(prow,range(close?8:4,t=>[x,o[1]+mix(-h,h,t)]),.0046,...chrome,.014);}}
   for(const [x,y,r,l] of [[.690,.800,.088,.020],[.420,.500,.068,.020]]){const c0=x>.5?[.055,.060,.064]:null;if(!far){const p=prow(x,y,0),z0=p[2]-dz(0);
     g.loft([[r*.6,.22],[r*1.10,.12],[r*1.22,.04],[r*1.20,-.010],[r*1.06,-.020]].map(([q,d])=>({x,z:p[2]+d,w:2*q,bot:y-q,top:y+q,e:2})),{seg:close?22:10,sub:1,c:paint,m:PAINT});lamp([x,y,z0-.024],[.05,.02,-1],r,{ring:steel,c:[.82,.82,.80],out:.022,bucket:.04});}
    else disc(prow,x,y,.040,[[r,.0005,0,clear,LENS]]);}
   if(hi)disc(prow,.800,.600,.008,[[.030,.024,.006,...chrome],[.024,.0005,.012,amber,LENS]]);
   // ---- bumpers: a flat plated blade at each end ----
   for(const [f,y,l] of [[prow,.330,.075],[stern,.340,.070]])grid(g,(hi?[[.066,0],[.064,l-.012],[.054,l],[-.054,l],[-.064,l-.012],[-.066,0]]:[[.066,0],[.056,l],[-.056,l],[-.066,0]]).map(([o,q])=>range(hero?18:close?12:hi?6:4,t=>{const u=t*1.040,k=smooth((u-.80)/.24);return f(u,y+o,q*mix(1,.62,k));})),...chrome,f===prow);
   for(const x of [.560,.700])blob(stern,[[x-.050,.316,.364],[x-.040,.310,.370],[x+.040,.310,.370],[x+.050,.316,.364]],ruby,LIGHT,.078,{n:close?6:3,across:3,r0:.010,r1:.010});
   if(hi)disc(stern,.100,.340,.072,[[.036,.028,.016,...chrome],[.028,.0005,-.006,deep,satin]]);
   // ---- tail: two small panes high up in the gate ----
   blob(back,[[.040,1.440,1.510],[.052,1.428,1.520],[.270,1.428,1.516],[.286,1.440,1.500]],[.030,.036,.042],gloss,.008,{n:hero?14:close?8:4,across:close?4:2,r0:.012,r1:.016,rim:far?null:[.008,...chrome,.012]});
   // ---- the teardrop over the rear wheel: a dome on a long outline, cut off level at its foot ----
   {const [c,f,l0,l1,h]=DROP,out=a=>{const q=Math.cos(a),e=q>0?1.45:2.1;return [q>0?l1*q**(2/e):-l0*(-q)**(2/e),h*Math.sin(a)**(2/e)];},as=range(hero?64:close?30:hi?12:8,t=>Math.PI*(1-t)),ss=hero?[0,.012,.035,.07,.12,.19,.28,.40,.54,.70,.86,1]:close?[0,.03,.10,.24,.42,.65,1]:hi?[0,.08,.30,1]:[0,.12,1];
    const at=(a,k,sc=1)=>{const [u,v]=out(a),d=c+u*(1-k),y=f+v*(1-k),q=unit(k/.42),z=Math.min(y,1.20);return [side(d,z,0)[0]+sc*(.098*Math.sqrt(q*(2-q))*(1-.30*unit(u/l1)*(1-k))-.004),y,dz(d)];};
    grid(g,ss.map(k=>as.map(a=>at(a,k))),paint,PAINT,true);
    for(const e of [0,1])grid(g,[1,0].map(sc=>ss.map(k=>at(as[e?as.length-1:0],k,sc))),paint,PAINT,!!e);
    if(hi)g.tube(as.map(a=>{const p=at(a,0,0);return [p[0]+.001,p[1],p[2]];}),.0055,.0045,{sides:4,c:shut,m:seal});}
   // ---- a round scoop on the flank, that points at the teardrop ----
   {const c=.560,X=side(2.900,c,0)[0];g.loft([[2.700,.050,.040],[2.720,.080,.068],[2.780,.092,.078],[2.980,.100,.084],[3.080,.090,.076]].map(([d,w,h])=>({x:X-.006,z:dz(d),w:w*1.5,bot:c-h,top:c+h,e:2.8})),{seg:hero?22:close?14:hi?8:5,sub:close?2:1,c:red,m:enamel});
    if(hi)g.loft([[2.700,.066,.050],[2.690,.086,.068],[2.700,.100,.080],[2.716,.100,.080]].map(([d,w,h])=>({x:X-.006,z:dz(d),w:w*1.5,bot:c-h,top:c+h,e:2.8})),{seg:close?22:8,sub:1,c:steel,m:CHROME});}
   if(far)return;
   // ---- the windscreen: a post down its middle, a bright frame; wipers; the bonnet's shut line ----
   if(hi){g.tube([...range(6,t=>{const p=screen(0,mix(.03,.92,t),.940);return [p[0]+.003,p[1]+.006,p[2]];}),...range(8,t=>{const p=screen(0,.930,mix(.92,0,t));return [p[0],p[1]+.006,p[2]];})],.0085,.0065,{sides:hero?6:4,c:steel,m:CHROME});
    g.tube(range(6,t=>{const p=screen(0,mix(.0,.93,t),0);return [.0005,p[1]+.004,p[2]-.004];}),.018,.018,{sides:close?6:4,c:paint,m:PAINT});}
   line(bonnet,[[.200,0],[.200,.240],[.240,.360],...range(close?10:hi?7:4,t=>{const d=mix(.320,.800,t);return [d,mix(.450,.680,smooth(t))];}),[.850,.640],[.856,0]],.0062,deep,seal,.004);
   if(close)rod([[.30,1.420,.870],[.34,1.450,.920],[.08,1.510,.985]],.0050,ink,satin,5);
   // ---- flank: door, side glass that is round at its top, handle, a fine groove at the belt ----
   if(hi)line(side,dense(SEAM.slice(1,-1),close?.12:.18),.0050,shut,seal,.003);
   const G0=[[1.040,1.410],[1.070,1.500],[1.130,1.580],[1.220,1.640],[1.340,1.668],[1.700,1.680],[1.800,1.650],[1.870,1.570],[1.920,1.450],[1.910,1.404],[1.500,1.398],[1.060,1.398],[1.040,1.410]],gl=(d,y,l=0)=>{const p=pane(d,Math.min(y,rail(d)[1]-.02));return [p[0]+l,p[1],p[2]];};
   if(hi)g.tube(dense(G0,close?.10:.14).map(([d,y])=>gl(d,y,.004)),.0085,.006,{sides:close?6:4,c:steel,m:CHROME});
   blob(side,[[1.900,1.120,1.142],[1.916,1.116,1.146],[2.034,1.116,1.146],[2.050,1.122,1.140]],...chrome,.018,{n:10,across:3,r0:.010,r1:.008});
   // (the painted skin round the door glass: everything of the pane outside that line)
   if(hi){const lo=1.300,top=d=>rail(d)[1]-.02,hiY=d=>along([[1.040,1.410],[1.070,1.500],[1.130,1.580],[1.220,1.640],[1.340,1.668],[1.700,1.680],[1.800,1.650],[1.870,1.570],[1.920,1.450]],d),m=close?26:10;
    grid(g,range(m,t=>{const d=mix(1.045,1.916,t);return [Math.min(top(d),hiY(d)-.004),top(d)].map(y=>gl(d,y,.003));}),paint,PAINT,true);
    grid(g,range(m,t=>{const d=mix(.985,2.150,t);return [lo,1.350,1.402].map(y=>gl(d,y,t>.99?-.004:.003));}),paint,PAINT,true);
    grid(g,range(4,t=>{const d=mix(.965,1.050,t);return range(3,u=>gl(d,mix(1.380,top(d),u),.003));}),paint,PAINT,true);
    grid(g,range(4,t=>{const d=mix(1.910,2.155,t);return range(3,u=>gl(d,mix(1.380,top(d),u),t>.9?-.004:.003));}),paint,PAINT,true);}
   if(hi)line(side,range(close?24:12,t=>[mix(1.080,4.420,t),1.215]),.0050,shut,seal,.004);
   // ---- five small lamps on the brow; the pod along the roof, two grilles and a hatch in it ----
   const roof=(d,x,l=0)=>{const p=screen(1,unit((d-1.190)/(4.060-1.190)),Math.min(1,Math.abs(x)/.70));return [x,p[1]+l,dz(d)];};
   for(const x of [.0005,.200,.400]){const p=roof(1.300,x);g.loft([[-.060,.3],[-.040,.8],[.010,1],[.070,.5]].map(([v,k])=>({z:p[2]+v,x,w:.080*k,top:p[1]+.040*k,bot:p[1]-.02,e:2.2})),{seg:close?12:6,sub:1,c:amber,m:LENS});}
   {const X=d=>.300*Math.sqrt(unit((d-1.560)/.36)*(2-unit((d-1.560)/.36))),ds=[...range(close?9:4,t=>1.560+.36*t*t),...range(close?10:4,t=>mix(1.92,3.920,t)).slice(1)],H=.075;
    grid(g,ds.map(d=>[[0,1],[.55,1],[.86,.96],[.97,.80],[1,.30],[1.01,-.3]].map(([k,h])=>{const x=X(d)*k,p=roof(d,x);return [x,p[1]+H*h*unit((d-1.555)/.12),p[2]];})),paint,PAINT);
    grid(g,[[0,1],[.55,1],[.86,.96],[.97,.80],[1,.30],[1.01,-.3]].map(([k,h])=>[0,1].map(q=>{const x=.300*k,p=roof(3.920+q*.10,x);return [x,q?p[1]-.004:p[1]+H*h,p[2]];})),paint,PAINT,true);
    const at=(d,x,l)=>{const p=roof(d,x,H+l);return p;};
    for(const [a,b] of [[1.960,2.420],[2.980,3.780]]){grid(g,range(4,t=>range(2,u=>at(mix(a,b,t),u*.210,.003))),deep,satin);if(hi)for(let j=0;j<(close?Math.round((b-a)/.05):4);j++){const d=mix(a+.02,b-.02,j/((close?Math.round((b-a)/.05):4)-1));rod([[.0005,at(d,0,.006)[1],d],[.200,at(d,.2,.006)[1],d]],.0065,ink,gloss,5);}}
    const p=at(2.700,0,0);if(hi){const n=close?20:8;grid(g,[[.0005,.040],[.060,.036],[.100,.022],[.120,-.004]].map(([r,l])=>range(n,t=>[r*Math.sin(t*Math.PI),p[1]+l,p[2]+r*Math.cos(t*Math.PI)])),coal,gloss,true);if(close)for(let j=0;j<7;j++){const a=(j+.5)*Math.PI/7;rod([[.030*Math.sin(a),p[1]+.040,2.700+.030*Math.cos(a)],[.108*Math.sin(a),p[1]+.018,2.700+.108*Math.cos(a)]],.0050,...chrome,5);}}}
   // ---- the gate's shut line, its hinges, a round badge plate without a badge ----
   {const [w,y0,y1]=GATE;line(back,dense([[0,y0],[w-.05,y0],[w,y0+.05],[w,y1-.08],[w-.07,y1],[0,y1]],.08),.0060,shut,seal,.005);}
   if(hi)blob(back,[[-.02,.836,.868],[.090,.836,.868],[.104,.844,.860]],...chrome,.022,{n:6,across:3,r0:0,r1:.010});
   if(hi)for(const x of [.260])blob(back,[[x-.03,1.540,1.590],[x+.03,1.540,1.590]],...chrome,.014,{n:4,across:3,r0:.006,r1:.006});
  });
  if(!far){
   box(0,.245,2.45,1.40,.030,2.40,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.090,-.12],[.110,-.02],[.090,.06],[.0005,.12]],steel,METAL,close?20:8);
  }
  // A bright lip on each wheel, one fine white line on its tyre.
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF,r=k?.222:.222;hoop(ctx,k,[[r+.014,.0040],[r+.010,.0150],[r-.004,.0160],[r-.012,.0060]],...chrome);hoop(ctx,k,[[R-.040,.0010],[R-.042,.0060],[R-.050,.0060],[R-.052,.0010]],[.84,.83,.79],enamel);}
  if(hero)tag(ctx,.480,stern(0,.480,.012)[2],1,'DECO 9',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers09p(kit,{tools,moving,carve,lacquer}){
 const {C,CHROME,METAL,steel,black,rubber,enamel,range,grid}=kit;
 const cloth=C(.70,.03,.10),sheen=C(.38,.30,.30),grey=[.34,.35,.37],wood=[.36,.17,.060],chrome=[steel,CHROME],glass=C(.10,.05,.95),red=[.62,.014,.018],card=[.52,.36,.20],dull=C(.80,.02,.05),tape=[.74,.68,.52];
 return {
 // The sloping gate swings up about its top edge; behind it a planked floor, shelves of parcels, a sack barrow.
 decovan(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,form,rod,drum}=tools(ctx),{wall,back}=outside(ctx),[w,h0,h1]=GATE;
  const T=.030,lining=[grey,sheen],end=(x,y)=>back(x,y)[2]-dz(0),hinge=[7,0,h1+.012,end(0,h1)+.004],skin=r=>lacquer(r)&&r[5]>.2?[T,...lining]:null;
  // The flat deck at the height of the belt, which closes the body under a glazed cabin, has no place in a van.
  carve(ctx,[{pick:([x,y,d],t)=>t<parts.cabin&&y>BELT-.120&&Math.abs(x)<(d>4.30?.60:.790)&&d>1.10&&d<4.420&&y<BELT+.02}],kit);
  carve(ctx,[{pick:([x,y,d])=>d>4.10&&Math.abs(x)<w+.10&&y>h0-.2&&y<h1+.10&&Math.abs(dz(d)-back(x,y)[2])<.060,cut:[[1,0,0,w],[-1,0,0,w],[0,1,0,h1],[0,-1,0,-h0]],hinge,back:skin,jamb:([x,y,d])=>[x,y,d-.050]}],kit);
  moving(ctx,hinge,()=>{
   for(const [v0,v1,c,m] of [[.600,1.300,grey,sheen],[1.400,1.525,[.030,.036,.042],glass]])grid(g,range(14,t=>range(8,u=>{const x=mix(-w+.050,w-.050,t),y=mix(v0,v1,u),e=Math.min(1,8*t,8*(1-t),6*u,6*(1-u)),o=back(x,y);return [x,y,o[2]-T-.004-.014*e];})),c,m,true);
   for(const y of [.700,1.340])rod(range(8,t=>{const x=mix(-w+.05,w-.05,t);return [x,y,end(x,y)-T-.022];}),.012,...chrome,8);});
  // two gas struts from the corners
  for(const s of [-1,1])rod([[s*(w+.030),1.080,end(w,1.080)-.16],[s*(w+.026),1.440,end(w,1.440)-.14]],.012,...chrome,8);
  const F=.500,Z0=2.240,at=(x,y,d)=>[x,y,dz(d)],Z1=y=>end(0,y)-.075,inner=(d,y)=>Math.min(.800,wall(Math.min(d,4.30),y)[0]-.050);
  for(let j=0;j<12;j++){const x=-.750+j*.125;grid(g,range(2,t=>[.004,.121].map(o=>at(x+o,F,mix(Z0,Z1(F),t)))),wood.map(v=>v*(j%2?1:.82)),sheen,true);if(j)box(x,F+.001,(Z0+Z1(F))/2,.008,.006,Z1(F)-Z0,steel,METAL);}
  grid(g,range(4,u=>{const x=mix(-w,w,u);return [at(x,F,Z1(F)),[x,h0-.001,back(x,h0)[2]-.004]];}),steel,METAL,true);
  for(const s of [-1,1]){const m=44;
   grid(g,range(m,t=>{const r=(Math.round(t*m)%2)*.010;return [[F,.780],[.900,.780],[1.240,inner(3.0,1.24)]].map(([y,x])=>at(s*(x-r),y,mix(Z0,Z1(y),t)));}),grey.map(v=>v*.72),sheen,s>0);
   grid(g,range(16,t=>range(5,v=>{const d0=mix(Z0,4.24,t),y=mix(1.240,Math.max(1.25,ctx.rail(Math.min(d0,4.05))[1]-.070),v),d=mix(Z0,Math.min(Z1(y),4.30),t);return at(s*Math.max(.58,inner(Math.min(d,4.05),y)),y,d);})),grey,sheen,s>0);
   box(s*.770,1.244,(Z0+4.3)/2,.016,.022,4.3-Z0-.04,...chrome);
   grid(g,range(10,t=>{const y=mix(h0,h1-.02,t);return [w,mix(w,.79,.5),.785].map(x=>{const q=Math.min(x,inner(4.0,y)+.01);return [s*q,y,back(w,y)[2]-.056];});}),grey,sheen,s<0);}
  grid(g,range(10,t=>range(6,u=>{const d=mix(Z0,4.080,t),x=mix(-.660,.660,u);return at(x,ctx.rail(d)[1]-.030-.012*(x/.66)**2,d);})),grey,cloth,true);
  grid(g,range(5,u=>[F,1.20,1.70].map(y=>at(mix(-.770,.770,u)*(y>1.4?.88:1),y,Z0))),grey.map(v=>v*.5),sheen);
  // shelves along both walls, parcels on them, each with a strip of tape and a label
  const parcel=(x,y,d,W,H,D,c=card)=>{box(x,y+H/2,d,W,H,D,c,dull);box(x,y+H/2,d,.030,H+.004,D+.004,tape,sheen);box(x-W*.22,y+H*.6,d+D/2+.002,W*.26,H*.28,.003,[.80,.80,.77],dull);};
  for(const s of [-1,1]){for(const y of [.840,1.180]){const z1=Z1(y+.10)-.10;box(s*.610,y,(Z0+.06+z1)/2,.32,.018,z1-Z0-.06,steel,METAL);rod([[s*.455,y+.045,Z0+.08],[s*.455,y+.045,z1]],.008,...chrome,6);}
   for(const d of [2.340,3.200,4.060])rod([[s*.458,F,d],[s*.458,d>4?1.30:1.500,d]],.011,...chrome,6);
   for(const [y,d,W,H,D] of [[F,4.300,.27,.26,.34],[F,3.860,.27,.22,.40],[F,3.400,.26,.28,.36],[.850,4.020,.27,.20,.32],[.850,3.640,.25,.25,.30],[.850,3.260,.27,.18,.36],[1.190,3.760,.24,.18,.34],[1.190,3.360,.25,.22,.30]])parcel(s*.610,y,d+s*.03,W,H,D,(d*10|0)%3?card:s>0?red:[.10,.16,.30]);}
  parcel(-.02,F+.002,3.250,.50,.42,.44);parcel(.04,F+.424,3.230,.34,.24,.32,red);
  // the barrow lies against the pile
  for(const x of [-.150,.150])rod([[x,F+.050,3.660],[x,F+.300,3.600],[x,F+.820,3.500],[x*.7,F+.900,3.480]],.013,red,enamel,8);for(const h of [.16,.40,.66])rod([[-.150,F+h,3.655-h*.19],[.150,F+h,3.655-h*.19]],.010,red,enamel,6);box(0,F+.040,3.740,.34,.012,.17,steel,METAL);for(const x of [-.190,.190])drum([x,F+.070,3.650],'x',[[.0005,-.022],[.040,-.022],[.068,-.018],[.070,.018],[.040,.022],[.0005,.022]],black,rubber,20);
  // cab: floor
  grid(g,range(3,u=>[1.100,Z0].map(d=>at(mix(-.700,.700,u),.450,d))),black,rubber);void paint;void PAINT;void form;
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES09P,wheels:WHEELS09P,features:features09p,openers:openers09p};
