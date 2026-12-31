// The coupe of the A-body, a shell for each of its model years 1966, 1969 and 1970: what they share is the way the roof is drawn (a level top
// with a tight header, a window with an outline of its own, posts that sweep back to a real boot); the nose, the flank and the tail are each
// year's own. Measured off photographs of the castings laid over a grid in metres, and off side elevations of the full-size cars. No badges.
import {coupeBay} from './road13.js?v=5';
import {lin} from './mesh.js?v=5';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const range=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];

// ---- parts ----
// What the roof and its posts are painted with: the colour of the body, or that of a covered top.
const roofed=({S,paint,PAINT,kit:{C}})=>S.cabin.paint?[lin(S.cabin.paint),S.cabin.matt?C(.50,.04,.20):C(.2,.02,.85)]:[paint,PAINT];
export const dense=(p,gap=.06)=>p.flatMap((q,i)=>i?range(Math.max(1,Math.ceil(Math.hypot(q[0]-p[i-1][0],q[1]-p[i-1][1])/gap)),t=>p[i-1].map((v,k)=>mix(v,q[k],t))).slice(1):[q]);
// A bumper blade across an end of the car and round its corners: rows [across, foot, head, how far it stands out].
export const SOFT=[[0,-.2],[.03,.5],[.16,.92],[.40,1],[.62,.94],[.86,.70],[.97,.35],[1,-.2]],EDGED=[[0,-.2],[.04,.62],[.40,.84],[.50,.98],[.62,1],[.90,.92],[.97,.60],[1,-.2]];
export const blade=(ctx,face,rows,c,m,sec=SOFT)=>{
 const {g}=ctx,s=ctx.hi?sec:[[0,0],[.3,1],[1,0]],p=ctx.hi?dense(rows,ctx.close?.11:.2):rows.filter((_,i)=>i%2===0||i===rows.length-1);
 ctx.kit.grid(g,p.map(([x,a,b,h])=>s.map(([t,l])=>face(x,mix(a,b,t),h*l))),c,m,face===ctx.prow);
};
// A round lamp in a plated ring; l: how far it stands out.
export const lamp=(ctx,face,x,y,r,l,{ring=1.14,glass=[.84,.86,.88]}={})=>{
 const {g,hero,close,hi,kit}=ctx,{LENS,CHROME,steel,grid}=kit,n=close?hero?20:14:hi?10:6;
 const lay=(r0,r1,a,b,c,m)=>grid(g,range(n,t=>[[r0,a],[r1,b]].map(([k,q])=>face(x+r*k*Math.cos(t*2*Math.PI),y+r*k*Math.sin(t*2*Math.PI),l+q))),c,m,face!==ctx.prow);
 if(hi)lay(ring,.92,0,.012,steel,CHROME);lay(hi?.92:ring,.45,.008,.017,glass,LENS);lay(.45,.0005,.017,.020,glass,LENS);
};
export const seams=(ctx,pts,face,w=.0050)=>ctx.line(face,ctx.hi?dense(pts,ctx.close?.10:.2):pts,w,ctx.kit.tint(ctx.paint,.14),ctx.kit.seal,.004);
export const mirror=(ctx,d,x,y,s=1)=>{const {g,close,dz,kit}=ctx,c=kit.steel,m=kit.CHROME;g.tube([[x-.10*s,y-.055*s,dz(d+.03)],[x-.02*s,y-.02*s,dz(d+.01)],[x,y,dz(d)]],.010,.010,{sides:close?6:4,c,m});
 g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(d+v),x:x+.010,w:.125*s*k,top:y+.044*s*k,bot:y-.044*s*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c,m});};
export const draw=fn=>(ctx,kit,tools)=>{ctx.kit=kit;ctx.tools=tools;fn(ctx,kit,tools);};
// An outline with rounded corners: points [x, y, radius].
export const rounded=(pts,n=4)=>pts.flatMap(([x,y,r=0],i)=>{if(!r)return [[x,y]];const to=([a,b])=>{const l=Math.hypot(a-x,b-y),k=Math.min(.48,r/l);return [mix(x,a,k),mix(y,b,k)];},p=to(pts[(i+pts.length-1)%pts.length]),q=to(pts[(i+1)%pts.length]);return range(n,t=>[mix(mix(p[0],x,t),mix(x,q[0],t),t),mix(mix(p[1],y,t),mix(y,q[1],t),t)]);});
// The window of the side: everything of the pane outside its outline is painted, a line runs round it. pts: [distance, height, radius], from the
// foot of the front post up and round to the back and along the belt. The posts between the panes: [[foot, head], ..].
export const daylight=(ctx,pts,{c,m,w=.0095,posts=[],foot})=>{ // (foot: with a screen that runs round the corner, where the front post stands on the belt; what lies ahead of the post stays glass)
 const {g,hi,close,far,bonnet,rail,pane,line,kit}=ctx,[paint,PAINT]=roofed(ctx),o=rounded(pts,close?4:hi?3:1),at=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.003));return [q[0]+l,q[1],q[2]];};
 const a=o.reduce((p,q,i)=>q[0]<o[p][0]?i:p,0),z=o.reduce((p,q,i)=>q[0]>o[p][0]?i:p,0),run=(i,j)=>{const r=[];for(let k=i;;k=(k+1)%o.length){r.push(o[k]);if(k===j)break;}return r;},up=run(a,z),low=run(z,a).reverse();
 const y=(l,d)=>{let k=1;while(k<l.length-1&&d>l[k][0])k++;const [p,q]=l[k-1],[u,v]=l[k];return mix(q,v,unit((d-p)/Math.max(1e-6,u-p)));},belt=d=>bonnet(d,.76)[1]-.012;
 const d0=o[a][0]-.16,d1=o[z][0]+.10,ds=[...new Set([d0,d0+.08,...o.map(p=>p[0]),...range(close?9:5,t=>mix(o[a][0],o[z][0],t)),o[z][0]+.05,d1].map(v=>+v.toFixed(4)))].sort((p,q)=>p-q),n=close?2:1;
 const out=d=>d<=o[a][0]||d>=o[z][0],mid=d=>(y(up,Math.min(o[z][0],Math.max(o[a][0],d)))+y(low,Math.min(o[z][0],Math.max(o[a][0],d))))/2;
 const lift=d=>.0055*smooth((d-d0)/.07)*smooth((d1-d)/.06)+.0005;
 kit.grid(g,ds.filter(d=>!foot||d>=o[a][0]).map(d=>{const h=out(d)?mid(d):y(up,d),t=rail(d)[1]-.004;return range(n,u=>at(d,mix(Math.min(h,t),t,u),lift(d)));}),paint,PAINT,true);
 kit.grid(g,(foot?[foot,...ds.filter(d=>d>foot+.004)]:ds).map(d=>{const h=out(d)?mid(d):y(low,d),b=Math.min(belt(d),h);return range(n,u=>at(d,mix(b,Math.min(h,rail(d)[1]-.004),u),lift(d)));}),paint,PAINT,true);
 if(far)return;
 line(at,[...o,o[0]],hi?w:w*1.5,c,m,.0088);
 if(hi)for(const [p,q] of posts)line(at,[[p,y(low,p)],[q,y(up,q)]],w*.9,c,m,.0070);
};
// The hind window: the pane in a painted border with rounded corners and a bright line. t0, t1: where it begins and ends on the slope; u0, u1: its half
// width there, as a share of the cabin's; apron: in how many steps the border below it follows the slope; rise: how much further it stands off the pane there.
export const backlight=(ctx,{t0=.07,t1=.90,u0=.80,u1=.84,r=.10,c,m,w=.0105,apron=2,rise=0})=>{
 const {g,far,hi,close,hero,screen,bonnet,dz,twin,kit}=ctx;if(far)return;const [paint,PAINT]=roofed(ctx);
 const n=close?5:3,wide=t=>mix(u0,u1,unit((t-t0)/(t1-t0))),h=(t1-t0)*r*1.5;
 const on=(t,u,l)=>{const p=screen(2,t,u),e=screen(2,Math.min(1,t+.02),u),b=screen(2,Math.max(0,t-.02),u),k=Math.hypot(e[2]-b[2],e[1]-b[1])||1;return [p[0],p[1]+l*(e[2]-b[2])/k,p[2]-l*(e[1]-b[1])/k];};
 const edge=[...range(n,q=>{const a=q*Math.PI/2;return [t0+h*(1-Math.cos(a)),wide(t0)-r*(1-Math.sin(a))];}),...range(close?5:2,q=>{const t=mix(t0+h,t1-h,q);return [t,wide(t)];}).slice(1,-1),...range(n,q=>{const a=q*Math.PI/2;return [t1-h*(1-Math.sin(a)),wide(t1)-r*(1-Math.cos(a))];})];
 const k=close?3:2,lift=(t,u)=>(.0075+(.0045+rise)*smooth((t-.80)/.12))*smooth(t/.05)*smooth((1-u)/.05);
 const N=close?5:3,row=(t,u)=>[...range(N,q=>u*q/N).slice(0,-1),...range(k,q=>mix(u,1,q))].map(v=>on(t,v,lift(t,v)));
 twin(()=>{
  // above, beside and below it
  const col=(t,u)=>range(k,q=>{const v=mix(u,1,q);return on(t,v,lift(t,v));});
  kit.grid(g,[...edge.map(([t,u])=>col(t,u))],paint,PAINT,false);
  const u=edge[0][1],v=edge.at(-1)[1];kit.grid(g,range(2,q=>row(t0*q,u)),paint,PAINT,false);
  // (and an apron from its foot down to the boot, which lies lower in the middle)
  const foot=row(1,v);kit.grid(g,[...range(apron,q=>row(mix(t1,1,q),v)),foot.map(([x,y,z])=>{const q=bonnet(z-dz(0)+.050,x);return [q[0],Math.min(y,q[1]+.0015),q[2]];})],paint,PAINT,false);
  if(hi)g.tube([...range(4,q=>[t0,u*q]).slice(0,-1),...edge,...range(4,q=>[t1,v*(1-q)]).slice(1)].map(([t,x])=>on(t,x,.009)),w,w*.7,{sides:hero?6:4,c,m});
 });
};
export const windscreen=(ctx,c,m,w=.0095)=>{const {g,hero,close,screen}=ctx;if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.006,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],w,w*.7,{sides:hero?6:4,c,m});};
export const base={thin:true,crisp:.010,clearance:.044,ownDoors:true,relief:undefined,columns:16,dish:undefined,flare:[0,.5,.6],sidewall:[.004,.004],trimming:['#1c1d20','#111214'],cuts:FINE};
// boxes that stand out of a face or lie back in it: [from, to, foot, head, how far, softness across, softness up]
export const boxes=(...l)=>(a,y)=>l.reduce((s,[a0,a1,y0,y1,q,ra=.04,ry=.022])=>s+q*(a0<=0?1:smooth((a-a0)/ra))*smooth((a1-a)/ra)*smooth((y-y0)/ry)*smooth((y1-y)/ry),0);
// lips that stand out over the wheels: [amount, how wide, how far above the hub the opening's own centre lies]
export const lips=(axles,d,y,top,k,w,lift=0,grow=0)=>{let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r-lift))-r-grow;o=Math.max(o,k*smooth((w-q)/(w*.9))*smooth((top-y)/.10));});return o;};

// ==== 1970 ====
// Square flanks with a swelling over each wheel, a blunt nose that stands upright under the edge of the lid, a grille parted by a bar between two
// pairs of lamps in square settings; the lamps of the tail lie in the ends of the hind bumper.
export const L70=4.76,LID70=1.430,EDGE70=d=>mix(.640,.700,unit(d/1.4));
// dome: how much the middle of the lid swells towards the cowl, where it ends in the open; h: how much higher (lower) the body rides than on the
// tall casting it was measured on; low cars have the opening drawn down over the tyre
export const LOW71=-.185;
export const shape70=(dome=.085,h=0)=>{const up=(l,...k)=>h?l.map(r=>r.map((v,i)=>k.includes(i)?+(v+h).toFixed(4):v)):l;return {
 ...base,front:.775,length:L70,fairing:.10,eye:.12,rake:0,
 shoulder:[.100,.078],sill:.325+h,
 shoulderAt(d){const e=1-smooth(d/.26),b=1-smooth((L70-d)/.26);return [.100-.040*e-.040*b,.078-.030*e-.034*b];},
 arches:h?[[.392,-.115,.02,.98],[.400,-.105,.02,.98]]:[[.408,.030,0,1],[.425,.034,0,1]],
 body:up([[0,.950,.940,.888],[.05,.992,.982,.912],[.14,1.018,1.008,.930],[.40,1.040,1.028,.944],[.76,1.056,1.040,.954],[1.20,1.072,1.048,.946],[1.55,1.084,1.058,.936],[2.10,1.086,1.070,.930],[2.55,1.088,1.082,.934],[2.90,1.096,1.108,.950],[3.25,1.108,1.132,.966],
  [3.62,1.114,1.134,.970],[3.98,1.112,1.112,.964],[4.30,1.094,1.086,.952],[4.54,1.074,1.064,.936],[4.68,1.046,1.034,.916],[L70,.986,.974,.892]],1,2),
 nose:up([[.440,.130],[.500,.070],[.580,.028],[.640,.012],[.668,.006],[.700,.004],[.760,.002],[.830,0],[.868,0],[.892,-.004],[.925,.006]],0),
 tail:up([[.440,.130],[.490,.070],[.560,.026],[.700,.008],[.800,0],[.870,.002],[.920,.010],[.965,.026]],0),
 sweep:[.060,.060],
 relief(a,y,dir){return dir<0?FACE70(a,y-h):0;},
 roof:up([[1.560,1.130],[1.720,1.262],[1.870,1.384],[1.975,1.452],[2.100,1.489],[2.280,1.506],[2.520,1.514],[2.780,1.513],[2.980,1.504],[3.170,1.484],[3.320,1.450],[3.470,1.392],[3.620,1.322],[3.770,1.248],[3.900,1.186],[4.000,1.138]],1),pull:.055,
 cabin:{a:1.500,b:1.990,c:3.270,d:4.030,base:.775,roof:.605,door:2.700,quarter:3.220,drop:.110,crown:.028,round:.090,blend:.18,margin:[.930,.860],trim:.012,header:.052,pillarless:true,frit:.90},
 seat:2.42,
 bonnet(d,x,{yc,yh,f}){
  const w=mix(.300,.345,unit(d/1.4)),end=1-smooth((d-LID70+.035)/.050);
  return yc+(yh-yc)*f*f+end*dome*smooth((d-.30)/1.05)**.8*(1-smooth((x-w)/.060));
 },
 sideWidth(d,v,{w,top,axles}){
  const y=v-h;
  // a hollow under the shoulder that deepens over the door, a swelling round each wheel, a foot that tucks in
  const door=smooth((d-1.20)/.25)*(1-smooth((d-2.75)/.35));
  return w-.012-.012*bump(y-.965,.050)*(.45+.55*smooth((d-2.2)/.5))+.004*bump(y-.880,.05)-.012*door*smooth((.90-y)/.10)-.050*smooth((.60-y)/.30)+lips(axles,d,v,top-.02,h?.018:.026,h?.130:.150,h?-.115:.03,h?.020:.040);
 },
 hem:(d,open)=>Math.max(open,h+(d<.42?mix(.480,.420,smooth(d/.30)):d>4.045?mix(.420,.500,smooth((d-4.045)/.45)):.330)),floor:d=>h+(d<.42?.470:d>4.1?.470:.315),
};};
const FACE70=boxes([0,.965,.660,.884,-.028,.04,.016]);
// o: plain (no bright trim, lamp of the corner left out), corner: the colour of that lamp, plate, bright (bumpers and handles plated), frame (colour and material of a broad band round the side window), h: as in the shape, year (71: one big lamp a side in
// a square housing, a grille with a bar on it, ribbed lamps round the corners of the nose, two round lamps in each half of the hind bumper)
export const parts70=(o={})=>draw((ctx,kit,tools)=>{
 const {h=0}=o,late=o.year===71,{g,hero,close,hi,far,paint,PAINT,bonnet,side,dz,twin,prow,stern}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,tint}=kit;
 // (all heights below are those of the tall casting)
 const blob=(f,pts,...r)=>ctx.blob(f,pts.map(([x,a,b])=>[x,a+h,b+h]),...r),line=(f,pts,...r)=>ctx.line(f,f===bonnet?pts:pts.map(([x,y])=>[x,y+h]),...r),bumper=(f,rows,...r)=>blade(ctx,f,rows.map(([x,a,b,l])=>[x,a+h,b+h,l]),...r);
 const satin=C(.42,.1,.35),deep=[.006,.007,.008],ink=[.012,.013,.015],chrome=[steel,CHROME],dull=o.bright?chrome:[[.66,.67,.68],C(.24,.84,.3)],ruby=[.74,.030,.022],n=hero?20:close?14:6,trim=o.plain?[paint,PAINT]:chrome;
 twin(()=>{
  if(late){
   // a square housing in the body's colour round one big lamp; between them a black grille with a bright bar along its middle
   blob(prow,[[-.02,.678,.862],[.560,.678,.862],[.590,.684,.856]],deep,grille,.004,{n,across:4,r0:0,r1:.006,rim:!hi?null:[.0085,...chrome,.012]});
   if(hi){for(let j=0;j<(close?8:4);j++){const y=mix(.694,.846,j/(close?7:3));line(prow,[[0,y],[.290,y],[.578,y]],close?.0030:.006,[.22,.23,.24],METAL,.009);}
    if(close)for(let j=0;j<13;j++)line(prow,[[.024+j*.044,.686],[.024+j*.044,.854]],.0020,[.16,.17,.18],METAL,.008);
    blob(prow,[[-.02,.757,.783],[.578,.757,.783]],...chrome,.017,{n:close?8:4,across:2,r0:0,r1:.004});blob(prow,[[-.095,.752,.788],[-.082,.742,.798],[.082,.742,.798],[.095,.752,.788]],ink,satin,.024,{n:5,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.026]});}
   if(hi)blob(prow,[[.614,.680,.862],[.822,.680,.862]],...chrome,.006,{n:hero?16:close?12:6,across:3,r0:.020,r1:.020});if(hi)blob(prow,[[.630,.694,.848],[.806,.694,.848]],[.030,.032,.036],satin,.010,{n:hero?16:close?12:6,across:3,r0:.020,r1:.020});lamp(ctx,prow,.718,.771+h,.074,.014,{ring:1.10});
   // the lamps of the corner: three amber bars over one another that run round on to the wing
   for(const y of [.700,.757,.814]){blob(prow,[[.858,y-.018,y+.018],[.890,y-.020,y+.020],[.958,y-.018,y+.018]],[.95,.22,.03],LENS,.007,{n:7,across:2,r0:.004,r1:.004,rim:!hi?null:[.0065,...chrome,.010]});}
  }else{
  // the grille in a bright edge, parted by a black bar with a bright line at its foot and head
  blob(prow,[[-.02,.674,.866],[.430,.674,.866],[.468,.682,.858]],deep,grille,.006,{n,across:4,r0:0,r1:.010,rim:!hi?null:[.0085,...chrome,.013]});
  if(hi){for(let j=0;j<(close?9:4);j++){const y=mix(.690,.850,j/(close?8:3));if(Math.abs(y-.770)>.03)line(prow,[[0,y],[.455,y]],close?.0030:.006,[.22,.23,.24],METAL,.009);}
   if(close)for(let j=0;j<11;j++)line(prow,[[.022+j*.042,.684],[.022+j*.042,.856]],.0020,[.16,.17,.18],METAL,.008);
   blob(prow,[[-.02,.748,.794],[.460,.748,.794]],ink,satin,.014,{n:close?8:4,across:2,r0:0,r1:0});for(const y of [.748,.794])line(prow,[[0,y],[.460,y]],.0036,...chrome,.018);}
  // the lamps, each in a square setting
  for(const x of [.592,.762]){if(hi)blob(prow,[[x-.080,.692,.852],[x+.080,.692,.852]],tint(paint,.55),PAINT,.004,{n:hero?16:close?12:6,across:3,r0:.022,r1:.022,rim:[.0060,...chrome,.010]});lamp(ctx,prow,x,.772+h,.067,.006);}
  }
  // the bumper, deep and a little pointed, with a slot under each pair of lamps
  bumper(prow,late?[[-.02,.500,.640,.082],[.080,.500,.640,.081],[.220,.502,.640,.077],[.420,.504,.640,.070],[.640,.506,.640,.062],[.830,.508,.640,.053],[.930,.512,.636,.042],[1.020,.520,.630,.027],[1.080,.534,.618,.008]]:[[-.02,.492,.650,.088],[.080,.492,.650,.087],[.220,.494,.650,.083],[.420,.498,.650,.074],[.640,.500,.650,.066],[.830,.502,.650,.056],[.930,.506,.646,.044],[1.020,.516,.638,.028],[1.080,.530,.626,.008]],...dull,EDGED);
  if(hi&&!late)for(const y of [.545,.578])blob(prow,[[.600,y-.010,y+.010],[.780,y-.010,y+.010]],deep,satin,.066,{n:5,across:2,r0:.006,r1:.006});
  if(hi)blob(prow,[[-.02,.448,.486],[.560,.448,.486],[.600,.456,.480]],deep,grille,.004,{n:6,across:2,r0:0,r1:.012});
  // the tail: a deep bumper with the lamps let into its ends, a dark slot between them
  bumper(stern,[[-.02,.508,.850,.048],[.300,.508,.850,.048],[.620,.510,.850,.048],[.810,.514,.848,.044],[.890,.522,.842,.036],[.965,.536,.826,.014]],...dull);
  if(late){
   // (two round lamps let into each half of the bumper, a dark strip between the halves)
   if(hi)blob(stern,[[-.02,.632,.742],[.300,.632,.742],[.322,.640,.734]],ink,satin,.050,{n:close?12:5,across:3,r0:0,r1:.010,rim:[.006,...chrome,.054]});
   const m=close?hero?22:14:hi?9:5;for(const x of [.500,.690])for(const [a,b,l,c,q] of far?[[.0005,.066,.052,ruby,LIGHT]]:[[.060,.074,.056,...chrome],[.0005,.062,.058,ruby,LIGHT],...close?[[.0005,.016,.062,[.80,.82,.84],LENS]]:[]])kit.grid(g,range(m,t=>[a,b].map(k=>stern(x+k*Math.cos(t*2*Math.PI),.688+h+k*Math.sin(t*2*Math.PI),l))),c,q,true);
  }else{
  blob(stern,[[-.02,.624,.748],[.460,.624,.748],[.486,.634,.740]],ink,satin,.050,{n:close?12:5,across:3,r0:0,r1:.010,rim:!hi?null:[.006,...chrome,.054]});
  blob(stern,[[.606,.606,.782],[.616,.600,.788],[.812,.602,.786],[.826,.610,.778]],ruby,LIGHT,.050,{n:close?10:5,across:3,r0:.008,r1:.010,rim:!hi?null:[.010,...chrome,.058]});
  if(hi)for(const y of [.648,.694,.740])line(stern,[[.612,y],[.820,y]],.0044,...chrome,.057);
  }
  if(!o.plain&&late){if(hi)for(let j=0;j<4;j++){const y=.665+j*.052;blob(side,[[4.590+j*.004,y,y+.030],[4.640+j*.004,y+.004,y+.034]],[.95,.93,.90],LENS,.008,{n:5,across:2,r0:.004,r1:.004,rim:[.004,[.74,.03,.02],LENS,.009]});}}
  else if(!o.plain)blob(side,[[4.588,.640,.850],[4.600,.632,.860],[4.655,.632,.866],[4.667,.640,.858]],o.corner||[.95,.22,.03],LENS,.008,{n:8,across:3,r0:.004,r1:.004,rim:!hi?null:[.006,...chrome,.010]});
  if(hi){g.tube([[.520,.470+h,dz(4.30)],[.520,.470+h,dz(4.73)]],.034,.034,{sides:close?10:6,c:steel,m:CHROME});g.lathe([.520,.470+h,dz(4.731)],[[.028,0],[.0005,0]],{axis:'z',segs:8,c:deep,m:satin});}
  // the window: a straight post in front, an upright end with round corners
  daylight(ctx,[[1.730,1.096],[2.050,1.440,.07],[2.560,1.448],[3.090,1.402,.10],[3.128,1.180,.09],[3.040,1.128,.06],[2.700,1.100],[2.200,1.090]].map(([d,y,r])=>[d,y+h,r]),{c:(o.frame||trim)[0],m:(o.frame||trim)[1],w:o.frame?.0190:.0115});
  if(far)return;
  line(bonnet,[...(hi?[[.110,0],[.115,.40],[.140,.600]]:[]),...range(close?12:4,t=>{const d=mix(.170,LID70-.03,t);return [d,EDGE70(d)+.012];}),[LID70,.660],[LID70+.004,0]],.0060,deep,seal,.004);
  if(hi)line(bonnet,dense([[4.075,.650],[4.300,.655],[4.600,.640],[4.625,.570],[4.625,0]],.14),.0044,tint(paint,.14),seal,.004);
  if(hi)seams(ctx,[[1.560,1.030],[1.500,.930],[1.480,.560],[1.500,.420],[2.660,.420],[2.700,.450],[2.712,.700],[2.690,.960],[2.670,1.050]].map(([d,y])=>[d,y+h]),side);
  blob(side,[[2.440,.985,1.030],[2.456,.978,1.038],[2.660,.978,1.038],[2.676,.985,1.030]],...(o.bright?chrome:[paint,PAINT]),.012,{n:8,across:3,r0:.012,r1:.012});if(close)blob(side,[[2.470,.992,1.006],[2.640,.992,1.006]],tint(paint,.25),satin,.015,{n:5,across:2,r0:.004,r1:.004});
  if(hi)mirror(ctx,1.590,.900,1.130+h,.85);
 });
 windscreen(ctx,...trim);backlight(ctx,{t0:.10,t1:.90,u0:.80,u1:.84,c:trim[0],m:trim[1]});
 if(!far&&o.plate)tools.tag(ctx,.690+h,stern(0,.690+h,.058)[2],1,o.plate,[.86,.87,.88],[.10,.18,.52],.300,.120);
 if(!far)g.box(0,.300+h,-.05,1.36,.05,2.0,ink,satin);
});
const bayAt=h=>(kit,api)=>coupeBay(kit,api,{LID:LID70,EDGE:EDGE70,half:.640,high:1.040+h,lip:9,D:-.020,Y:.070+h,start:.110,shelf:-.050,floor:.480+h});
export const bay70=bayAt(0),bay71=bayAt(LOW71);

// ==== 1969 ====
// Rounded wings that close in towards a pointed nose, four round lamps in a mouth that runs from corner to corner and round them, with a bar along
// its middle; a flank without an edge that rises over the hind wheel; the window runs out to a point halfway up the post; tall lamps round the
// corners of the tail. h: how high the body rides.
export const L69=4.93,LID69=1.560,EDGE69=d=>mix(.640,.715,unit(d/1.5));
export const shape69=h=>{const up=(l,...k)=>l.map(r=>r.map((v,i)=>k.includes(i)?v+h:v));return {
 ...base,front:.890,length:L69,fairing:.10,eye:.10,
 shoulder:[.125,.095],sill:.185+h,
 shoulderAt(d){const e=1-smooth(d/.32),b=1-smooth((L69-d)/.30);return [.125-.050*e-.050*b,.095-.044*e-.046*b];},
 arches:h>.1?[[.387,-.018,.04,.99],[.394,-.012,.01,.99]]:h?[[.402,-.010,0,1],[.406,-.004,0,1]]:[[.390,-.200,.082,.96],[.412,-.245,.056,.944]],
 body:up([[0,.756,.744,.846],[.05,.786,.772,.878],[.15,.812,.798,.908],[.45,.838,.820,.934],[.89,.856,.832,.948],[1.40,.868,.836,.942],[1.75,.872,.838,.934],[2.30,.866,.840,.930],[2.80,.872,.858,.938],[3.20,.888,.894,.958],[3.55,.902,.916,.970],[3.90,.908,.914,.970],[4.20,.900,.898,.962],[4.50,.878,.872,.946],[4.72,.850,.842,.924],[4.85,.814,.806,.900],[L69,.752,.744,.866]],1,2),
 nose:up([[.250,.150],[.310,.104],[.390,.064],[.480,.046],[.545,.040],[.620,.028],[.690,.010],[.720,0],[.742,.002]],0),
 tail:up([[.300,.170],[.370,.080],[.440,.036],[.520,.014],[.620,.004],[.700,0],[.732,.008]],0),
 sweep:[.135,.090],
 relief(a,y,dir){return dir<0?-.026*smooth((y-.532-h)/.018)*smooth((.712+h-y)/.018):0;},
 roof:up([[1.780,.952],[1.930,1.074],[2.060,1.174],[2.160,1.230],[2.280,1.260],[2.460,1.278],[2.700,1.287],[2.950,1.285],[3.150,1.272],[3.320,1.246],[3.480,1.202],[3.640,1.142],[3.800,1.076],[3.950,1.012],[4.060,.966],[4.140,.936]],1),pull:.060,
 cabin:{a:1.680,b:2.170,c:3.330,d:4.170,base:.780,roof:.600,door:2.790,quarter:3.350,drop:.260,crown:.028,round:.100,blend:.20,margin:[.930,.850],trim:.012,header:.056,pillarless:true,frit:.90},
 seat:2.60,
 bonnet(d,x,{yc,yh,f}){
  // a broad swelling along the lid, blunt in front, that dies away at the cowl
  const lie=1-smooth((d-LID69+.10)/.10),w=mix(.270,.360,unit(d/1.5));return yc+(yh-yc)*f*f+lie*.036*(1-smooth((x-w)/.060))*smooth((d-.36)/.34);
 },
 sideWidth(d,y,{w,top,axles}){
  // round from the shoulder down, fullest at the height of the hubs' tops, drawn in between the wheels
  const v=y-h;return w-.010-.026*unit((v-.660)/.170)**1.8-.056*smooth((.46-v)/.28)-.016*bump(d-2.35,.62)*bump(v-.52,.20)+lips(axles,d,y,top-.01,.018,.110,h?0:-.20,h?0:.03);
 },
 hem:(d,open)=>Math.max(open,h+(d<.50?mix(.300,.225,smooth(d/.44)):d>4.35?mix(.300,.390,smooth((d-4.35)/.50)):.190)),floor:d=>h+(d<.50?.300:d>4.35?.370:.180),
};};
// o: dull (bumpers of bare metal), bar (colour and material of the bumpers), dark (the mouth without its bright edge and bar), frame (bright lines round the windows), plate
export const parts69=(h,o={})=>draw((ctx,kit,tools)=>{
 const {g,hero,close,hi,far,paint,PAINT,bonnet,side,dz,line,twin,blob,prow,stern}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,seal,grille,tint}=kit;
 const satin=C(.42,.1,.35),deep=[.006,.007,.008],ink=[.012,.013,.015],chrome=[steel,CHROME],ruby=[.74,.030,.022],amber=[.95,.30,.02],n=hero?22:close?16:6,U=l=>l.map(([x,a,b])=>[x,a+h,b+h]);
 const bar=o.bar||(o.dull?[[.52,.53,.54],C(.24,.86,.4)]:chrome),edge=o.dark?bar:chrome,trim=o.frame?chrome:[paint,PAINT];
 twin(()=>{
  // the mouth: from the middle round the corner of the wing, where it runs out to a point, in a bright edge
  blob(prow,U([[-.02,.538,.706],[.700,.538,.706],[.860,.544,.704],[.930,.560,.700],[.985,.596,.692]]),deep,satin,.007,{n:n+4,across:4,r0:0,r1:.004,rim:!hi?null:[.0090,...edge,.012]});
  if(hi){for(let j=0;j<(close?7:4);j++){const y=h+mix(.554,.690,j/(close?6:3));line(prow,[[0,y],[.250,y],[.455,y]],close?.0030:.006,[.24,.25,.27],METAL,.012);}
   if(close)for(let j=0;j<4;j++)line(prow,U([[.858+j*.006,.560+j*.036,0],[.930-j*.004,.574+j*.034,0]]).map(q=>q.slice(0,2)),.0026,[.24,.25,.27],METAL,.012);
   // the bar along the middle, broad and bright, with a dark plate at its centre
   blob(prow,U([[-.02,.607,.637],[.448,.607,.637]]),...edge,.018,{n:close?8:4,across:3,r0:0,r1:.004});line(prow,[[0,.622+h],[.446,.622+h]],.0040,ink,satin,.0225);
   blob(prow,U([[-.066,.592,.650],[-.058,.588,.654],[.058,.588,.654],[.066,.592,.650]]),ink,satin,.026,{n:5,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.028]});}
  for(const x of [.540,.734]){if(hi)blob(prow,U([[x-.090,.546,.698],[x+.090,.546,.698]]),ink,satin,.011,{n:hero?16:close?12:6,across:3,r0:.030,r1:.030,rim:[.0065,...chrome,.018]});lamp(ctx,prow,x,.622+h,.064,.014);}
  // slim blades, the front one pointed in the middle
  blade(ctx,prow,[[-.02,.376,.492,.103],[.080,.376,.492,.102],[.220,.377,.492,.097],[.420,.378,.492,.086],[.640,.379,.491,.074],[.820,.381,.489,.062],[.920,.385,.485,.048],[1.02,.394,.478,.032],[1.12,.410,.466,.010]].map(([x,a,b,l])=>[x,a+h,b+h,l]),...bar,EDGED);
  if(hi)blob(prow,U([[-.02,.398,.426],[.420,.398,.426],[.440,.403,.421]]),deep,satin,.092,{n:6,across:2,r0:0,r1:.010});
  if(hi)blob(prow,U([[.560,.398,.430],[.570,.393,.435],[.720,.395,.435],[.732,.402,.429]]),amber,LENS,.070,{n:6,across:2,r0:.008,r1:.008});
  blob(prow,U([[-.02,.275,.355],[.560,.275,.355],[.600,.285,.348]]),deep,grille,.003,{n:close?8:4,across:2,r0:0,r1:.014});
  // the tail
  blade(ctx,stern,[[-.02,.385,.500,.062],[.300,.385,.500,.062],[.620,.387,.500,.060],[.800,.390,.498,.052],[.900,.396,.494,.040],[1.000,.408,.484,.012]].map(([x,a,b,l])=>[x,a+h,b+h,l]),...bar,EDGED);
  blob(stern,U([[-.02,.540,.680],[.610,.540,.680],[.636,.548,.672]]),ink,satin,.003,{n:close?12:5,across:3,r0:0,r1:.010,rim:!hi?null:[.0065,...chrome,.008]});
  blob(stern,U([[.700,.530,.706],[.708,.523,.713],[.850,.525,.713],[.930,.530,.710],[.968,.538,.702]]),ruby,LIGHT,.011,{n:close?14:6,across:3,r0:.008,r1:.008,rim:!hi?null:[.0095,...chrome,.017]});
  if(hi){line(stern,[[.708,.622+h],[.800,.622+h],[.855,.622+h],[.910,.623+h],[.960,.624+h]],.0050,...chrome,.021);blob(stern,U([[.752,.578,.606],[.758,.574,.610],[.826,.574,.610],[.832,.578,.606]]),[.80,.83,.86],LENS,.018,{n:5,across:2,r0:.005,r1:.005});}
  if(hi)for(const [a,b,y,c] of [[.150,.290,.600,amber],[4.560,4.700,.600,ruby]])blob(side,U([[a,y-.018,y+.018],[a+.008,y-.021,y+.021],[b-.008,y-.021,y+.021],[b,y-.018,y+.018]]),c,LENS,.007,{n:6,across:2,r0:.005,r1:.005,rim:[.004,...chrome,.008]});
  // the window
  daylight(ctx,U69(h),{c:trim[0],m:trim[1],posts:o.frame?[]:[]});
  if(far)return;
  // shut lines, handle, mirror
  line(bonnet,[...(hi?[[.100,0],[.110,.38],[.140,.600]]:[]),...range(close?12:4,t=>{const d=mix(.170,LID69-.03,t);return [d,EDGE69(d)+.012];}),[LID69,.670],[LID69+.004,0]],.0060,deep,seal,.004);
  if(hi)for(let j=0;j<(close?14:7);j++){const x=.030+j*(close?.048:.096);line(bonnet,[[1.600,x],[1.632,x]],.0080,deep,seal,.003);}
  if(hi)line(bonnet,dense([[4.195,0],[4.195,.640],[4.300,.670],[4.760,.640],[4.785,.560],[4.785,0]],.14),.0044,tint(paint,.14),seal,.004);
  if(hi)seams(ctx,[[1.690,.800+h],[1.560,.690+h],[1.505,.560+h],[1.530,.280+h],[1.560,.250+h],[2.800,.258+h],[2.850,.300+h],[2.856,.560+h],[2.830,.720+h],[2.800,.815+h]],side);
  blob(side,[[2.600,.715+h,.748+h],[2.612,.708+h,.754+h],[2.780,.708+h,.754+h],[2.792,.715+h,.748+h]],...(o.frame?chrome:[paint,PAINT]),.010,{n:8,across:3,r0:.010,r1:.010});if(close)blob(side,[[2.625,.717+h,.732+h],[2.765,.717+h,.732+h]],deep,satin,.014,{n:5,across:2,r0:.005,r1:.005});
  if(hi)mirror(ctx,1.850,.905,.915+h,.85);
  if(hi){g.tube([[.500,.300+h,dz(4.40)],[.500,.300+h,dz(4.86)]],.032,.032,{sides:close?10:6,c:steel,m:CHROME});g.lathe([.500,.300+h,dz(4.861)],[[.026,0],[.0005,0]],{axis:'z',segs:8,c:deep,m:satin});}
 });
 windscreen(ctx,...trim);backlight(ctx,{t0:.10,t1:.90,u0:.78,u1:.80,r:.12,c:trim[0],m:trim[1]});
 if(!far){g.box(0,.180+h,-.05,1.36,.04,2.0,ink,satin);if(o.plate)tools.tag(ctx,.622+h,stern(0,.622+h,.012)[2],1,o.plate,[.86,.87,.88],[.10,.12,.18],.260,.090);}
});
const U69=h=>[[1.900,.848],[2.190,1.184,.06],[2.500,1.210],[2.820,1.196],[3.080,1.142,.12],[3.345,1.020,.022],[3.180,.924,.08],[2.980,.862,.08],[2.700,.850],[2.300,.848]].map(([d,y,r])=>[d,y+h,r]);
export const bay69=(h)=>(kit,api)=>coupeBay(kit,api,{LID:LID69,EDGE:EDGE69,half:.640,high:.845+h,lip:9,D:.080,Y:h-.125,start:.120,shelf:-.050,floor:.275+h});

// ==== 1966 ====
// Wings whose front edges lean forward over a mouth set far back beneath them, tight shoulders with an edge that dips along the door and climbs over the
// hind wheel, a slab side; the roof ends level and two posts run down from it to the boot, with the hind window set upright between them.
export const L66=5.040;
const HIP66=d=>.600-.016*bump(d-2.35,.60)+.026*smooth((d-2.9)/.6)-.020*smooth((d-4.2)/.7); // the edge along the flank
export const SHAPE66={
 ...base,front:.880,length:L66,fairing:.10,eye:.10,rake:0,
 shoulder:[.070,.050],sill:.130,
 shoulderAt(d){const e=1-smooth(d/.26),b=1-smooth((L66-d)/.26);return [.070-.030*e-.030*b,.050-.024*e-.022*b];},
 arches:[[.375,-.175,.042,1],[.385,-.235,.034,.965]],
 body:[[0,.704,.708,.900],[.05,.728,.732,.920],[.18,.750,.748,.936],[.50,.774,.760,.946],[.88,.790,.768,.950],[1.35,.804,.772,.944],[1.70,.810,.774,.936],[2.30,.806,.776,.930],[2.80,.808,.790,.936],[3.20,.818,.818,.952],[3.55,.826,.836,.966],[3.90,.826,.836,.968],[4.30,.812,.818,.960],[4.68,.788,.792,.944],[4.92,.752,.756,.922],[L66,.712,.714,.900]],
 nose:[[.180,.300],[.260,.268],[.350,.232],[.430,.196],[.500,.156],[.580,.104],[.640,.058],[.676,.018],[.700,0]],
 tail:[[.220,.130],[.290,.070],[.380,.034],[.470,.012],[.560,.004],[.640,0],[.690,.006]],
 sweep:[.030,.040],
 relief(a,y,dir){return dir<0?-.034*smooth((y-.436)/.020)*smooth((.652-y)/.020)*smooth((.955-a)/.035):-.022*smooth((y-.408)/.018)*smooth((.600-y)/.018)*smooth((.90-a)/.03);},
 ledge:y1=>[.030,.012,-.012,-.034].map(k=>Math.min(y1-.012-(.030-k)*.3,.602+k)),
 roof:[[1.700,.876],[1.860,1.010],[2.000,1.116],[2.100,1.172],[2.230,1.202],[2.420,1.218],[2.700,1.228],[2.980,1.227],[3.200,1.214],[3.360,1.190],[3.470,1.158],[3.560,1.106],[3.660,1.030],[3.760,.950],[3.840,.886],[3.890,.846]],pull:.050,
 cabin:{a:1.610,b:2.120,c:3.440,d:3.930,base:.785,roof:.610,door:2.800,quarter:3.330,drop:.460,crown:.026,round:.090,blend:.18,margin:[.930,.800],trim:.012,header:.046,pillarless:true,frit:.90},
 seat:2.60,
 bonnet(d,x,{yc,yh,f}){const lie=1-smooth((d-1.44)/.10);return yc+(yh-yc)*f*f+lie*.022*(1-smooth((x-.300)/.050))*smooth((d-.30)/.40);},
 sideWidth(d,y,{w}){const c=y-HIP66(d);return w-.006-(c>0?.020*smooth(c/.13)+.006*smooth(c/.02):.014*smooth(-c/.09))-.060*smooth((.40-y)/.28);},
 hem:(d,open)=>Math.max(open,d<.46?mix(.280,.190,smooth(d/.40)):d>4.20?mix(.190,.270,smooth((d-4.20)/.60)):.135),floor:d=>d<.46?.250:d>4.2?.260:.125,
};
// The two posts that run on from the roof down to the boot: from z0, where they leave it, to z1; thick: how broad their top is.
export const buttress=(ctx,z0,z1,thick=.085)=>{
 const {g,far,hero,close,hi,bonnet,rail,pane,dz,paint,PAINT,twin,kit}=ctx,m=far?3:hero?16:close?9:6,q=hero?5:hi?3:2;
 const r=rail(z0),top=r[1]+.002,foot=d=>bonnet(d,.74)[1]-.020,last=foot(z1);
 twin(()=>{kit.grid(g,range(m,t=>{const d=mix(z0,z1,t),y=mix(top,last+.024,t**.96)-.012*Math.sin(Math.PI*t),a=foot(d),e=pane(d,y)[0]+.007,k=thick*mix(1.05,.70,t);
  return [...range(q,u=>{const v=mix(Math.min(a,y-.004),y-.010,u);return [pane(d,v)[0]+.007,v,dz(d)];}),[e-.012,y,dz(d)],[e-k*.5,y+.004,dz(d)],[e-k+.012,y-.002,dz(d)],[e-k,y-.014,dz(d)],[e-k-.004,Math.min(a,y-.016)-.02,dz(d)]];}),paint,PAINT);});
};
// o: metal (colour and material of the bright parts), frame (what runs round the side window), post (of the front, broad), pipe
export const parts66=(o={})=>draw((ctx,kit)=>{
 const {g,hero,close,hi,far,paint,PAINT,bonnet,side,pane,rail,dz,line,twin,blob,prow,stern}=ctx,{C,LIGHT,LENS,CHROME,steel,enamel,grille,seal,tint}=kit;
 const satin=C(.42,.1,.35),deep=[.006,.007,.008],ink=[.012,.013,.015],bare=[[.62,.63,.64],C(.26,.86,.3)],ruby=[.74,.030,.022],white=[[.86,.86,.83],enamel],n=hero?22:close?16:6;
 twin(()=>{
  // the mouth lies under the leaning edges of the wings: a bright frame that follows them, thin bars, two big lamps a side
  blob(prow,[[-.02,.440,.650],[.780,.440,.650],[.862,.444,.650],[.892,.456,.646]],deep,grille,.004,{n,across:4,r0:0,r1:.008,rim:!hi?null:[.0110,...bare,.013]});
  if(hi)for(let j=0;j<(close?6:3);j++){const y=mix(.470,.620,j/(close?5:2));line(prow,[[0,y],[.250,y],[.460,y]],close?.0038:.007,...bare,.008);}
  if(hi)blob(prow,[[-.070,.520,.580],[-.062,.515,.585],[.062,.515,.585],[.070,.520,.580]],ink,satin,.014,{n:5,across:2,r0:.006,r1:.006,rim:[.0045,...bare,.016]});
  if(hi)blob(prow,[[.478,.450,.642],[.874,.452,.642]],[.030,.032,.036],satin,.004,{n:close?12:5,across:3,r0:.014,r1:.014,rim:[.0050,...bare,.008]});
  for(const x of [.572,.768])lamp(ctx,prow,x,.546,.078,.010);
  blade(ctx,prow,[[-.02,.310,.425,.070],[.300,.310,.425,.066],[.620,.311,.425,.060],[.800,.313,.423,.054],[.910,.318,.419,.044],[1.02,.330,.410,.028],[1.12,.345,.398,.008]],...bare,EDGED);
  if(hi)blob(prow,[[-.02,.330,.362],[.460,.330,.362],[.480,.336,.356]],deep,satin,.060,{n:6,across:2,r0:0,r1:.010});
  if(hi)blob(prow,[[.600,.328,.360],[.608,.324,.364],[.740,.326,.364],[.750,.332,.359]],[.95,.40,.04],LENS,.052,{n:6,across:2,r0:.008,r1:.008});
  // the tail: a blade, a dark field with a bright edge, a tall lamp at the end of each wing that shows from the side
  blade(ctx,stern,[[-.02,.285,.390,.060],[.300,.285,.390,.060],[.620,.286,.390,.058],[.800,.290,.387,.050],[.910,.296,.382,.036],[1.010,.306,.372,.010]],...bare,EDGED);
  blob(stern,[[-.02,.418,.590],[.690,.418,.590],[.712,.426,.582]],ink,satin,.008,{n:close?12:5,across:3,r0:0,r1:.010,rim:!hi?null:[.0070,...bare,.012]});
  blob(stern,[[.770,.404,.632],[.778,.398,.640],[.880,.400,.642],[.950,.408,.640],[.985,.420,.632]],ruby,LIGHT,.012,{n:close?14:6,across:3,r0:.008,r1:.008,rim:!hi?null:[.0110,...bare,.018]});
  if(hi)for(const y of [.480,.556])line(stern,[[.778,y],[.840,y],[.885,y+.001],[.915,y+.002],[.945,y+.003],[.978,y+.004]],.0060,...bare,.019);
  // the window, with a white line round it, broad on the front post
  daylight(ctx,[[1.720,.850],[2.150,1.158,.09],[2.440,1.178],[2.800,1.170],[3.020,1.128,.16],[3.215,.980,.08],[3.300,.846],[2.80,.842],[2.300,.842]],{c:white[0],m:white[1],w:.0135});
  if(!far){const at=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];};line(at,[[1.790,.862],[1.990,1.012],[2.140,1.118]],.024,...white,.0078,true);
   if(hi)line(at,[[2.780,.846],[2.772,1.00],[2.764,1.160]],.0110,[.34,.35,.36],satin,.0060);}
 });
 buttress(ctx,3.330,4.020);
 if(far)return;
 twin(()=>{
  line(bonnet,[...(hi?[[.110,0],[.115,.45],[.140,.640]]:[]),...range(close?10:4,t=>{const d=mix(.18,1.50,t);return [d,mix(.665,.735,t)];}),[1.545,.690],[1.550,0]],.0048,deep,seal,.004);
  if(hi)line(bonnet,dense([[4.110,0],[4.110,.660],[4.260,.700],[4.900,.670],[4.930,.580],[4.930,0]],.14),.0044,tint(paint,.10),seal,.004);
  if(hi){line(side,dense([[1.440,.715],[1.405,.560],[1.420,.200]],.1),.0065,deep,seal,.004);line(side,dense([[2.800,.735],[2.822,.560],[2.815,.180]],.1),.0065,deep,seal,.004);}
  blob(side,[[2.600,.658,.690],[2.612,.652,.696],[2.760,.652,.696],[2.772,.658,.690]],paint,PAINT,.010,{n:8,across:3,r0:.010,r1:.010});
  if(hi){
   // the pipe that comes out ahead of the hind wheel
   const p=side(2.880,.155,0);g.tube([[p[0]-.10,.130,dz(2.70)],[p[0]-.020,.128,dz(2.86)],[p[0]+.012,.122,dz(2.96)]],.030,.030,{sides:close?10:6,c:bare[0],m:bare[1]});g.lathe([p[0]+.012,.122,dz(2.965)],[[.024,0],[.0005,0]],{axis:'z',segs:8,c:deep,m:satin});}
 });
 windscreen(ctx,steel,CHROME,.0075);backlight(ctx,{t0:.10,t1:.88,u0:.78,u1:.74,r:.10,c:steel,m:CHROME,w:.0075});
 g.box(0,.128,-.05,1.40,.03,2.1,ink,satin);
});
