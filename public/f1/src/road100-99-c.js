// Hand-authored sectional recreations of 2000 100% castings, not later retools.
// Body stations trace actual loose model proportions: see evidence notes.
import {CARS} from './road100-99-c-data.js?v=1';
import {clubTools} from './roadclub.js?v=5';
const clamp=t=>Math.min(1,Math.max(0,t)),s=t=>clamp(t)**2*(3-2*clamp(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const fine=[[0,.025,.05,.08,.12,.17,.24,.32,.40,.48,.56,.64,.72,.79,.85,.91,.96,1],[0,.07,.14,.22,.32,.43,.55,.68,.82,1]];
function form(id,{front,rows,roof,cab,sill,shoulder,nose,tail,sweep,extra={}}){
 const c=CARS.find(c=>c.id===id),{height:H,width:W}=c.dims,L=id===2065?4.67:c.dims.length,w=W/2;
 const [a,b,e,d,base,r,door,quarter]=cab;
 const S={front:front*L,length:L,fairing:.080,crisp:.011,clearance:.03,ownDoors:true,shoulder,sill,cuts:fine,flare:[0,.54,.64],
 body:rows.map(([x,y,yh,width])=>[x*L,y*H,yh*H,width*w]),
 nose:nose.map(([y,x])=>[y*H,x]),tail:tail.map(([y,x])=>[y*H,x]),sweep,
 roof:roof.map(([x,y])=>[x*L,y*H]),pull:.10,
 cabin:{a:a*L,b:b*L,c:e*L,d:d*L,base:base*w,roof:r*w,door:door*L,quarter:quarter*L,crown:.03,round:.075,blend:.22,margin:[.93,.82],trim:.018,chrome:true},seat:(b+e)*L*.5,
 trimming:[c.trim,c.trim,true],eye:.22, ...extra};
 return S;
}
function open(S,foot,screen,base,seat,end,trim){const L=S.length,H=CARS.find(c=>c.dims.length===L).dims.height;
 S.cabin={...S.cabin,open:{foot:[foot*L,base],top:[screen*L,base*.90,H-.012],bow:.105,plain:true},a:foot*L,b:screen*L,c:end*L,d:end*L,base,roof:base*.9,door:seat*L,quarter:end*L};S.seat=seat*L;
 S.lid={open:.30,start:foot*L+.06,end:end*L,half:d=>base*.96*Math.sqrt(Math.max(.12,1-(Math.max(0,d-(end-.06)*L)/(.06*L))**2)),c:trim,m:[.72,.01,.12]}; return S;}
const wide=(d,y,{w,t})=>w-.035*t*t+.016*bump(y-.72,.11);
const round=(d,y,{w,t})=>w-.05*t*t+.02*Math.sin(Math.PI*t);
const deckShape=(d,x,{yc,yh,f})=>yc+(yh-yc)*f*f;
export const shapes={
'100-26804':form(2062,{front:.20,sill:.20,shoulder:[.071,.057],sweep:[.065,.045],rows:[[0,.51,.53,.88],[.04,.56,.57,.95],[.12,.59,.61,.98],[.20,.61,.62,.99],[.29,.62,.63,.96],[.38,.63,.63,.94],[.48,.63,.64,.94],[.57,.63,.64,.96],[.65,.65,.67,.99],[.76,.65,.67,.99],[.88,.64,.65,.97],[.96,.61,.62,.94],[1,.60,.62,.91]],roof:[[.30,.65],[.345,.85],[.40,.97],[.48,.99],[.58,.99],[.65,.97],[.70,.83],[.75,.65]],cab:[.285,.395,.65,.77,.80,.68,.535,.70],nose:[[.13,.085],[.23,.02],[.44,0],[.54,.027]],tail:[[.13,.10],[.24,.03],[.48,0],[.60,.025]],extra:{sideWidth:wide}}),
'100-26789':form(2063,{front:.19,sill:.17,shoulder:[.12,.084],sweep:[.145,.13],rows:[[0,.46,.49,.78],[.04,.52,.55,.91],[.12,.57,.60,.97],[.20,.60,.63,1],[.29,.62,.63,.97],[.38,.63,.63,.94],[.47,.64,.65,.94],[.56,.65,.66,.95],[.64,.67,.70,.98],[.75,.69,.74,1],[.85,.67,.71,.96],[.94,.61,.65,.87],[1,.57,.59,.76]],roof:[[.33,.67],[.39,.88],[.45,.97],[.53,.98],[.61,.96],[.69,.84],[.79,.68]],cab:[.32,.44,.60,.81,.76,.61,.57,.73],nose:[[.13,.11],[.23,.03],[.43,0],[.49,.035]],tail:[[.13,.12],[.23,.04],[.47,0],[.58,.023]],extra:{bonnet(d,x,o){return deckShape(d,x,o)+.027*bump(d-1.07,.48)*bump(x,.28);},sideWidth:round}}),
'100-26797':form(2064,{front:.19,sill:.19,shoulder:[.085,.065],sweep:[.085,.075],rows:[[0,.50,.53,.86],[.04,.56,.58,.95],[.12,.59,.62,.98],[.20,.61,.64,1],[.29,.64,.65,.96],[.38,.65,.65,.94],[.48,.65,.66,.94],[.57,.66,.67,.95],[.65,.68,.70,.98],[.75,.69,.72,1],[.85,.68,.70,.98],[.94,.65,.67,.93],[1,.61,.65,.87]],roof:[[.32,.67],[.38,.87],[.45,.97],[.53,.98],[.62,.96],[.70,.84],[.80,.69]],cab:[.315,.44,.64,.82,.77,.60,.58,.74],nose:[[.13,.085],[.22,.025],[.44,0],[.53,.022]],tail:[[.13,.09],[.25,.03],[.50,0],[.60,.024]],extra:{sideWidth:wide}}),
'100-26796':form(2065,{front:.17,sill:.35,shoulder:[.046,.039],sweep:[.035,.025],rows:[[0,.49,.52,.90],[.04,.55,.57,.97],[.12,.57,.60,.99],[.18,.58,.62,1],[.26,.60,.63,.98],[.35,.64,.65,.96],[.45,.65,.65,.96],[.55,.65,.65,.96],[.65,.65,.66,.97],[.76,.65,.66,1],[.87,.65,.66,.99],[.96,.64,.65,.97],[1,.63,.65,.95]],roof:[[.31,.65],[.335,.96],[.38,.99],[.53,.99],[.68,.99],[.82,.99],[.94,.99],[.985,.65]],cab:[.30,.345,.94,.995,.94,.90,.52,.965],nose:[[.18,.06],[.27,.02],[.45,0],[.52,.015]],tail:[[.18,.06],[.27,.02],[.53,0],[.63,.02]],extra:{sideWidth(d,y,{w,t}){return w-.02*t*t;},well:.62}}),
'100-26790':form(2066,{front:.18,sill:.21,shoulder:[.087,.065],sweep:[.10,.055],rows:[[0,.42,.45,.79],[.04,.49,.52,.92],[.12,.53,.56,.98],[.20,.55,.58,.99],[.29,.56,.57,.97],[.38,.57,.58,.95],[.48,.57,.59,.96],[.57,.57,.59,.97],[.65,.58,.60,.99],[.75,.59,.60,1],[.86,.58,.60,.99],[.95,.56,.58,.94],[1,.55,.57,.90]],roof:[[.32,.59],[.35,.86],[.40,.98],[.47,.99],[.53,.99],[.57,.94],[.60,.60]],cab:[.30,.395,.56,.62,.79,.69,.53,.58],nose:[[.13,.10],[.23,.04],[.40,0],[.45,.025]],tail:[[.13,.10],[.23,.035],[.45,0],[.55,.025]],extra:{sideWidth:wide,
 // Actual flat moulded blue tonneau is part of the fixed diecast body, not a cargo cavity.
 lid:{start:3.06,end:4.69,half:d=>.73,c:'#214b9e',m:[.29,.055,.60]},
 bonnet(d,x,o){const t=s((d-3.08)/.10)*s((4.71-d)/.11);return deckShape(d,x,o)-.018*t*s((.73-x)/.08)+.008*t*Math.cos(x*53)*s((.28-x)/.06);}
 }}),
'100-24561':form(2067,{front:.19,sill:.15,shoulder:[.087,.065],sweep:[.11,.065],rows:[[0,.48,.51,.83],[.04,.53,.55,.95],[.12,.58,.59,.98],[.20,.60,.62,1],[.29,.63,.63,.97],[.38,.64,.64,.95],[.48,.64,.65,.94],[.57,.65,.66,.96],[.65,.67,.70,.99],[.76,.69,.72,1],[.85,.67,.70,.97],[.94,.63,.66,.92],[1,.60,.64,.87]],roof:[[.325,.68],[.38,.88],[.46,.97],[.55,.98],[.63,.95],[.71,.86],[.81,.69]],cab:[.315,.445,.65,.83,.76,.61,.58,.735],nose:[[.12,.11],[.22,.04],[.44,0],[.51,.03]],tail:[[.12,.10],[.23,.035],[.50,0],[.60,.02]],extra:{sideWidth:wide}})
};
const set=(id,opts)=>Object.assign(shapes['100-'+id].cabin,opts);
set('26804',{flat:true,round:.029,header:.067,margin:[.86,.70],chrome:true});
set('26789',{round:.062,header:.058,margin:[.85,.70],taper:.19});
set('26797',{round:.055,header:.068,margin:[.84,.66],taper:.22,pillarless:true});
set('26796',{flat:true,round:.024,header:.095,margin:[.90,.86],chrome:false,blend:.095,closed:true,trim:.048});
set('26790',{flat:true,round:.038,header:.064,margin:[.88,.70]});
set('24561',{round:.061,header:.080,margin:[.82,.66],taper:.23,pillarless:true});
const wheel=(count,width,extra={})=>({count,width,lip:.020,twist:0,bright:true,polished:true,dish:.018,...extra});
export const wheels={'100-26804':wheel(5,.025,{taper:[1.2,.92,.90,1.25]}),'100-26789':wheel(5,.024,{taper:[1.20,.9,.88,1.22]}),'100-26797':wheel(5,.028,{taper:[1.15,.94,.87,1.25]}),'100-26796':wheel(8,.044,{tone:'#dbc52a',matt:true,cap:'#e8d433',bright:false,unpolished:true,dish:.028,holes:[.105,.027]}),'100-26790':wheel(12,.014,{holes:[.144,.020],cap:'#c7c9c9'}),'100-24561':wheel(24,.009,{tone:'#c5a44f',cap:'#c9ad64',dish:.018,twist:.025})};
export function features(kit,{physicalAmxFace=false}={}){
 const {C,CHROME,METAL,RUBBER,LIGHT,LENS,lin,grid,range,tint}=kit,{shop,letters}=clubTools(kit);
 const dark=lin('#141519'),black=lin('#090b0e'),silver=lin('#bcbfc1'),ice=lin('#ebedf0'),red=lin('#b71918'),amber=lin('#e89520'),mat=C(.45,.07,.25),gloss=C(.24,.1,.75);
 const oval=(ctx,fn,x,y,w,h,c,m,l=.01)=>ctx.blob(fn,range(ctx.hi?12:6,t=>{const q=t*2-1,a=x+w*q,r=h*Math.sqrt(Math.max(.002,1-q*q));return [a,y-r,y+r]}),c,m,l,{n:ctx.hi?16:7,across:4,r0:.001,r1:.001});
 // Rectilinear die-cast grilles/panels follow surface with rounded casting
 // corners, not floating flat ovals.
 const rect=(ctx,fn,x,y,w,h,c,m,l=.012,r=.025)=>ctx.blob(fn,[[x-w,y-h,y+h],[x-w+r,y-h,y+h],[x+w-r,y-h,y+h],[x+w,y-h,y+h]],c,m,l,{n:ctx.hi?16:8,across:4,r0:r,r1:r});
 const deck=ctx=>(x,d,l)=>ctx.bonnet(d,x,l);
 const seam=(ctx,d0,d1,x)=>{if(ctx.far)return;ctx.line(ctx.bonnet,[[d0,0],[d0,x*.84],[d0+.09,x],[d1-.09,x],[d1,0]],.0045,tint(ctx.paint,.24),mat,.008);};
 const door=(ctx,a,b,top)=>{if(ctx.far)return;ctx.twin(()=>ctx.line(ctx.side,[[a,top],[a,.25],[b,.25],[b+.04,top]],.007,tint(ctx.paint,.34),mat,.008));};
 const bumper=(ctx,fn,w,y)=>ctx.line(fn,[[-w,y+.025],[0,y],[w,y+.025]],.035,silver,CHROME,.023);
 const lamps=(ctx,x,y,r,d=0)=>ctx.twin(()=>shop(ctx).lamp([x,y,d],[.08,.18,-1],r,{out:.012,ring:silver}));
 const pipes=(ctx,x,y,start,end)=>ctx.twin(()=>shop(ctx).drum([x,y,start],'z',[[.036,0],[.039,end-start],[.029,end-start+.008],[.025,end-start-.018]],silver,CHROME,ctx.hi?12:6));
 const tailbar=(ctx,x,y,w,h)=>oval(ctx,ctx.stern,x,y,w,h,red,LIGHT,.018);
 const doorSafe=(c,a,b,y,low=.27)=>{const [[f,rf],[r,rr]]=c.axles;const l=Math.max(a,f+rf+.06),h=Math.min(b,r-rr-.06);if(h<=l||c.far)return;c.twin(()=>c.line(c.side,[[l,y],[l,low],[h,low],[h,y]],.006,tint(c.paint,.40),mat,.009,true));};
 const rocker=(c,col=silver,y=.30)=>{const [[f,rf],[r,rr]]=c.axles,a=f+rf+.07,b=r-rr-.07;if(b>a)c.twin(()=>c.line(c.side,[[a,y],[b,y]],.014,col,METAL,.012,true));};
 const grate=(c,x,y,w,h,col=black,rim=silver)=>{rect(c,c.prow,x,y,w+.012,h+.012,rim,METAL,.014,.018);rect(c,c.prow,x,y,w,h,col,mat,.020,.016);for(let k=0;k<(c.hi?6:3);k++){const h0=y-h+(k+1)*2*h/(c.hi?7:4);c.line(c.prow,[[x-w+.015,h0],[x+w-.015,h0]],.004,rim,METAL,.025,true);}};
 const two=(c,x,y,r)=>c.twin(()=>{shop(c).lamp([x,y,.018],[0,0,-1],r,{ring:silver,out:.016});shop(c).lamp([x-.16,y,.018],[0,0,-1],r*.89,{ring:silver,out:.016});});
 const scoop=(c,d,w,z,l,h)=>{const {g,bonnet,dz,paint,PAINT}=c,y=bonnet(d,z)[1];g.loft([[-.5,.9,0,.17],[-.30,1,.02,.82],[.26,1,.04,1],[.50,.75,.0,.10]].map(([u,v,a,b])=>({x:z,z:dz(d+u*l),w:w*v,bot:y+h*a-.014,top:y+h*b,e:3.5})),{seg:c.hi?14:7,sub:c.hi?2:1,c:paint,m:PAINT});if(c.hi)c.line(bonnet,[[d-l*.3,z-w*.55],[d-l*.3,z+w*.55]],.016,black,mat,.052,true);};
 return {
 '100-26804'(c){
  c.line(c.prow,[[-.83,.385],[0,.36],[.83,.385]],.035,silver,CHROME,.016);c.line(c.stern,[[-.85,.395],[0,.37],[.85,.395]],.035,silver,CHROME,.016);
  c.twin(()=>{grate(c,.25,.68,.22,.10,dark);shop(c).lamp([.70,.68,.018],[0,0,-1],.082,{ring:silver,out:.018});shop(c).lamp([.55,.68,.018],[0,0,-1],.072,{ring:silver,out:.018});
   rect(c,c.stern,.73,.64,.08,.074,silver,CHROME,.015,.008);
   for(const x of [.69,.77])for(const y of [.61,.67])tailbar(c,x,y,.026,.023);
   if(c.hi)c.line(c.bonnet,[[.32,.48],[1.55,.48]],.008,tint(c.paint,.7),mat,.012,true);
  });rect(c,c.stern,0,.56,.23,.09,silver,CHROME,.018,.010);doorSafe(c,1.63,3.13,.90);
  if(c.hi)c.twin(()=>{const {rod}=shop(c);rod([[.61,.94,.63],[.61,1.04,.65]],.017,silver,CHROME,8);});
 },
 '100-26789'(c){
  rect(c,c.prow,0,.49,.59,.105,dark,mat,.016,.037);for(let j=0;j<(c.hi?5:3);j++)c.line(c.prow,[[-.54,.43+j*.12/(c.hi?4:2)],[.54,.43+j*.12/(c.hi?4:2)]],.006,tint(c.paint,.35),mat,.022,true);
  c.twin(()=>{if(physicalAmxFace){const p=c.prow(.675,.545,.012);shop(c).lamp([p[0],p[1],p[2]-c.G.z0],[0,0,-1],.083,{ring:silver,out:.008,bucket:.012});}else shop(c).lamp([.70,.56,.021],[0,0,-1],.092,{ring:silver,out:.016});rect(c,c.prow,.71,.36,.052,.03,amber,LENS,.018);tailbar(c,.65,.64,.12,.042);rect(c,c.stern,.65,.64,.128,.052,silver,CHROME,.012,.012);tailbar(c,.65,.64,.105,.036);});
  if(physicalAmxFace){for(const f of [c.prow,c.stern])c.g.tube(range(c.hi?23:9,t=>{const x=-.76+1.52*t;return f(x,.31+.025*(x/.76)**2,.038);}),.023,.023,{sides:c.hi?8:5,c:silver,m:CHROME,up:[0,1,0]});if(c.hi){for(const y of [.61,.39])c.g.tube(range(18,t=>c.prow(-.54+1.08*t,y,.043)),.008,.008,{sides:6,c:silver,m:CHROME,up:[0,1,0]});}}
  scoop(c,1.03,.20,0,.72,.09);doorSafe(c,1.53,2.68,.85);if(c.hi)c.twin(()=>c.line(c.side,[[2.37,.85],[2.49,.85]],.009,silver,METAL,.013,true));
 },
 '100-26797'(c){
  bumper(c,c.prow,.88,.33);bumper(c,c.stern,.86,.33);
  grate(c,0,.61,.80,.103,dark);two(c,.75,.67,.076);
  c.twin(()=>{rect(c,c.stern,.71,.68,.12,.063,silver,CHROME,.012,.009);rect(c,c.stern,.71,.68,.095,.045,red,LIGHT,.022,.007);rect(c,c.prow,.78,.36,.05,.024,amber,LENS,.018);});
  doorSafe(c,1.69,3.13,.94);rocker(c);if(c.hi)c.twin(()=>c.line(c.side,[[2.74,.91],[2.87,.91]],.010,silver,METAL,.014,true));
 },
 '100-26796'(c){
  const {g,G,dz,hi,far,paint,PAINT,screen,pane,rail,bonnet}=c,{box,rod}=shop(c),gun=lin('#242427');
  // Front and rear fascia are distinctly rectangular; chunky black guard remains on chassis.
  grate(c,0,.75,.47,.18,tint(paint,.43),paint);
  c.twin(()=>{shop(c).lamp([.61,.82,.018],[0,0,-1],.072,{ring:dark,out:.017});rect(c,c.prow,.84,.91,.13,.042,amber,LENS,.017);rect(c,c.stern,.84,.81,.07,.083,red,LIGHT,.022);rect(c,c.stern,.72,.68,.05,.035,ice,LENS,.019);});
  box(0,.57,.035,1.72,.11,.19,paint,PAINT);
  // Separate wraparound black steel guard, not part of front-hinge sheet metal.
  rod([[-1.04,.55,-.14],[-1.04,1.04,-.14],[1.04,1.04,-.14],[1.04,.55,-.14],[-1.04,.55,-.14]],.045,gun,mat,hi?12:6);
  for(const x of [-.52,.52])rod([[x,.56,-.14],[x,1.03,-.14]],.041,gun,mat,hi?10:6);
  rod([[-1.03,.75,-.14],[1.03,.75,-.14]],.029,gun,mat,hi?10:6);
  // Large yellow stamped hood grille remains on the moving hood.
  if(!far)for(let i=0;i<(hi?10:5);i++){const d=.35+i*.049;c.line(bonnet,[[d,-.21],[d,.21]],.018,tint(paint,.54),mat,.009,true);}
  // The real H1 is a four-door wagon with four separate small side windows.
  if(pane&&rail)c.twin(()=>{
   for(const d of [2.55,3.38,4.12]){const top=rail(d)[1],low=bonnet(d,.84)[1]-.012;
    grid(g,range(5,t=>range(3,u=>{const q=pane(d+(u-.5)*.105,mix(low,top,t));return [q[0]+.012,q[1],q[2]];})),paint,PAINT,true);
   }
   for(const [a,b] of [[1.65,2.53],[2.61,3.37]]){let rr=c.axles[1];const end=Math.min(b,rr[0]-rr[1]-.045);if(end>a)c.line(c.side,[[a,1.23],[a,.53],[end,.53],[end,1.23]],.006,tint(paint,.54),mat,.009,true);}
  });
  // Pair of square rear-door glazing panes upon the opaque tail shell.
  if(screen){c.twin(()=>grid(g,range(hi?8:3,t=>range(hi?10:4,u=>{const p=screen(2,mix(.31,.83,t),mix(.16,.66,u));p[2]+=.012;return p;})),kit.glass,kit.GLASS));grid(g,range(hi?10:4,t=>range(3,u=>{const p=screen(0,mix(.025,.975,t),mix(-.038,.038,u));p[2]-=.009;p[1]+=.004;return p;})),paint,PAINT);if(hi)for(const x of [-.12,0,.12])grid(g,range(2,t=>range(3,u=>{const p=screen(0,mix(.957,.99,t),x+(u-.5)*.065);p[2]-=.012;p[1]+=.006;return p;})),amber,LENS);}
  c.line(c.stern,[[0,.68],[0,1.19]],.008,tint(paint,.55),mat,.012,true);
  bumper(c,c.stern,.88,.52);rocker(c,dark,.48);
 },
 '100-26790'(c){
  bumper(c,c.prow,.81,.34);bumper(c,c.stern,.83,.34);
  if(c.hi)grate(c,0,.58,.57,.15,silver,dark);else{const p=(x,y,l)=>c.prow(x,y,l);grid(c.g,range(2,t=>range(2,u=>p(mix(-.57,.57,u),mix(.435,.725,t),.016))),silver,METAL);}two(c,.72,.75,.082);
  c.twin(()=>{rect(c,c.stern,.84,.67,.05,.047,silver,CHROME,.015,.010);if(c.hi)tailbar(c,.84,.67,.027,.027);else grid(c.g,range(1,t=>range(1,u=>c.stern(mix(.813,.867,u),mix(.643,.697,t),.018))),red,LIGHT);if(c.hi){c.line(c.side,[[3.13,.92],[4.59,.92]],.018,tint(c.paint,1.25),mat,.014,true);c.line(c.side,[[2.28,1.03],[2.40,1.03]],.010,silver,METAL,.018,true);}});
  doorSafe(c,1.56,2.92,1.03,.30);rect(c,c.stern,0,.43,.14,.047,silver,CHROME,.018,.008);
  // Dark blue, solid moulded tonneau, parallel center ribs; there is no opening bed.
  if(c.hi&&c.key!=='100-54540')for(let j=0;j<5;j++){let x=(j-2)*.068;c.line(c.bonnet,[[3.16,x],[4.59,x]],.007,lin('#214b9e'),mat,.010,true);}
 },
 '100-24561'(c){
  const bronze=lin('#c6aa57'),brass=lin('#9c803b'),pale=lin('#e8e7df'),purple=lin('#633790');
  for(let j=0;j<c.g.v.length;j+=17)if(c.g.v[j+9]===kit.GLASS[0])for(let k=0;k<3;k++)c.g.v[j+6+k]=purple[k];
  if(c.hi&&c.screen)letters(c.g,(x,y,l)=>{const p=c.screen(2,.55-y/.53,-x/.65);p[2]+=l+.005;p[1]+=(l+.005)*.4;return p;},'SLAMMED',0,0,.61,.105,pale,mat,{pen:.10,gap:1.20});
  // Distinct broad gold face and continuous sculpted horizontal tail lamp panel.
  rect(c,c.prow,0,.60,.82,.135,bronze,CHROME,.020,.025);
  c.twin(()=>{rect(c,c.prow,.46,.60,.29,.105,brass,METAL,.024,.014);for(let j=0;j<(c.hi?12:6);j++){const x=.185+j*.53/(c.hi?11:5);c.line(c.prow,[[x,.52],[x,.68]],.007,bronze,CHROME,.031,true);}for(let j=0;j<3;j++){const y=.54+j*.058;c.line(c.prow,[[.19,y],[.72,y]],.006,bronze,CHROME,.032,true);}
   rect(c,c.stern,.47,.66,.32,.073,bronze,CHROME,.018,.015);rect(c,c.stern,.47,.66,.29,.052,red,LIGHT,.024,.010);
  });
  c.line(c.prow,[[-.83,.45],[0,.43],[.83,.45 ]],.027,bronze,CHROME,.017);c.line(c.stern,[[-.83,.43],[0,.41],[.83,.43]],.027,bronze,CHROME,.017);
  doorSafe(c,1.73,3.17,.90);rocker(c,bronze,.25);
  // Original narrow white-wall rings belong to rotating tyre, not fixed body.
  c.twin(()=>{for(const [x,z,r,w,flag] of [[c.G.trackF/2,c.G.zf,c.G.rF,c.G.wF,2],[c.G.trackR/2,c.G.zr,c.G.rR,c.G.wR,1]]){const h=w/2,e=[x,r,z,flag];c.g.lathe([x,r,z],[[r-.035,h-.001],[r-.040,h+.002],[r-.063,h+.002],[r-.068,h-.001]],{segs:c.hi?42:18,c:pale,m:gloss,e});}});
 }
 };
}
export function openers(kit,{lid,tools,carve,beside,hull,each,moving,above,lacquer}){
 const {C,CHROME,METAL,lin,grid,range,pair,black,rubber}=kit;
 const iron=lin('#484a4d'),silver=lin('#bfbebe'),red=lin('#92221c'),satin=C(.45,.08,.24);
 const engine=(ctx,d0,d1,kind,y)=>{const {g}=ctx,{box,pipe,drum,form}=tools(ctx),d=(d0+d1)/2,l=d1-d0;
 // Models visibly contain contrasting black/silver cast engine panels; distinguish straight-six/V8/flat layout.
 if(kind==='flat4'||kind==='flat12'){
 box(0,y-.12,d,.30,.26,l*.76,iron,satin);
 pair(g,()=>{box(.30,y-.08,d,.30,.18,l*.78,silver,METAL);let n=kind==='flat12'?6:2;for(let i=0;i<n;i++){let q=d0+l*(i+.9)/(n+1);box(.31,y+.018,q,.26,.025,.050,iron,satin);pipe([[.18,y-.02,q],[.39,y-.04,q],[.43,y-.12,q+.04]],.021,silver,CHROME,8);}});
 drum([0,y+.04,d0+l*.22],'y',[[.12,-.04],[.12,.03],[.085,.06],[.001,.06]],silver,METAL,16);
 }else if(kind==='straight6'){
 box(0,y-.12,d,.28,.27,l*.82,red,satin);box(0,y+.025,d,.27,.09,l*.80,silver,METAL);
 pair(g,()=>{for(let i=0;i<6;i++){const q=d0+l*(i+.7)/7;pipe([[.15,y+.03,q],[.37,y+.015,q],[.39,y-.13,q+.06]],.025,silver,CHROME,8);}});
 }else{
 box(0,y-.12,d,.40,.28,l*.82,ctx.key==='100-26796'?iron:red,satin);
 pair(g,()=>{form(.19,[[d0,.19,y-.02,y+.07],[d0+.08,.23,y-.01,y+.09],[d1-.08,.23,y-.01,y+.09],[d1,.19,y-.02,y+.06]],silver,CHROME,{seg:12});for(let i=0;i<4;i++){const q=d0+l*(i+1)/5;pipe([[.17,y-.04,q],[.33,y-.03,q],[.40,y-.17,q+.03]],.025,iron,satin,7);}});
 drum([0,y+.11,d0+l*.4],'y',[[.15,-.06],[.15,0],[.10,.015],[.001,.015]],silver,CHROME,18);
 }
 };
 const hood=(ctx,parts,a,b,w,kind='v8',extra={})=>{
  const {bonnet,paint,PAINT,g}=ctx;
  lid(ctx,parts,{outline:[[0,a],[w*.85,a],[w,a+.13],[w,b-.02],[0,b]],hinge:[7,0,bonnet(b,0)[1],b],floor:.30,narrow:w*.85,depth:.07,carry:([x,y,d])=>d>a+.03&&d<b-.015&&Math.abs(x)<w-.02&&y>bonnet(d,x)[1]-.028,...extra});
  engine(ctx,a+.15,b-.13,kind,Math.min(.68,bonnet((a+b)/2,0)[1]-.28));
 };
 return {
 '100-26804'(ctx,parts){hood(ctx,parts,.14,1.57,.75);},
 '100-26789'(ctx,parts){hood(ctx,parts,.14,1.43,.67);},
 '100-26797'(ctx,parts){hood(ctx,parts,.15,1.58,.73);},
 '100-26796'(ctx,parts){const d0=.07,d1=1.34,y0=.73,{G}=ctx,{box}=tools(ctx),hinge=[7,0,.88,.10],cut=beside(hull([[d0,y0],[d1,y0],[d1,2],[d0,2]]));
  carve(ctx,[{pick:(c,t)=>t<parts.cabin&&c[2]>.02&&c[2]<d1+.05&&c[1]>y0-.03,cut,hinge,back:r=>lacquer(r)?[.01,ctx.paint.map(v=>v*.65),ctx.PAINT]:null},
  {pick:(c,t)=>t>=parts.features&&c[2]>.24&&c[2]<1.05&&c[1]>.87&&Math.abs(c[0])<.30,hinge}],kit);
  box(0,.61,.73,1.16,.07,1.16,black,rubber);engine(ctx,.28,1.19,'v8',.90);
 },
 '100-26790'(ctx,parts){hood(ctx,parts,.14,1.37,.70);}
 // 24561 rear suspension adjustment is catalogued but deliberately static until
 // the separate axle/linkage motion is supported; a fictitious bonnet is forbidden.
 };
}
export const pack={shapes,wheels,features,openers};
