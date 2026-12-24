// Hand-authored sectional recreations of 1999 100% castings, not later retools.
// Body stations trace actual loose model proportions: see evidence notes.
import {CARS} from './road100-99-b-data.js?v=1';
import {clubTools} from './roadclub.js?v=5';
const clamp=t=>Math.min(1,Math.max(0,t)),s=t=>clamp(t)**2*(3-2*clamp(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const fine=[[0,.025,.05,.08,.12,.17,.24,.32,.40,.48,.56,.64,.72,.79,.85,.91,.96,1],[0,.07,.14,.22,.32,.43,.55,.68,.82,1]];
function form(id,{front,rows,roof,cab,sill,shoulder,nose,tail,sweep,extra={}}){
 const c=CARS.find(c=>c.id===id),{length:L,height:H,width:W}=c.dims,w=W/2;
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
const wide=(d,y,{w,t})=>w-.045*t*t+.018*bump(y-.71,.12);
const round=(d,y,{w,t})=>w+.018*Math.sin(t*Math.PI)-.045*t*t;
const deckShape=(d,x,{yc,yh,f})=>yc+(yh-yc)*f*f;
const truckBed=(id,start,end,black=false)=>{
 const c=CARS.find(c=>c.id===id),L=c.dims.length,W=c.dims.width,ax=.19*L+c.dims.wheelbase;
 const tire=c.tyres.rear.split('/'),r=c.tyres.rimR*.0254/2+parseFloat(tire[0])*parseFloat(tire[1])*.00001,inner=c.dims.trackR/2-.5*parseInt(c.tyres.rear)/1000;
 return {well:d=>.53+.135*s((d-start)/.36)*s((end-d)/.38),bonnet(d,x,{yc,yh,f,w}){const bed=s((d-start)/.10)*s((end-d)/.12),rail=yc+(yh-yc)*f*f;
 const floor=rail-.20*bed*s((w-.10-x)/.12)+.007*bed*Math.cos(x*43)*s((inner-.10-x)/.055);
 const arch=r+Math.sqrt(Math.max(0,(r+.044)**2-(d-ax)**2))+.016;
 return Math.min(rail,floor+bed*Math.max(0,arch-floor)*s((x-inner+.19)/.11));},
 ...(black?{lid:{start,end,half:d=>W*.39,c:'#202023',m:[.52,.09,.32]}}:{}),sideWidth:wide};
};
export const shapes={
'100-22320-xj13':open(form(2056,{front:.195,sill:.16,shoulder:[.155,.105],sweep:[.235,.19], rows:[[0,.32,.38,.60],[.04,.39,.47,.78],[.11,.46,.59,.94],[.20,.48,.67,.99],[.28,.54,.65,.94],[.35,.59,.61,.87],[.44,.61,.60,.84],[.54,.62,.63,.86],[.62,.62,.68,.94],[.72,.63,.72,.99],[.81,.61,.70,1],[.89,.55,.62,.92],[.96,.46,.52,.75],[1,.40,.45,.61]], roof:[[.35,.72],[.43,.97],[.59,.97],[.69,.75]],cab:[.33,.42,.57,.72,.67,.55,.58,.69],nose:[[.14,.14],[.25,.04],[.38,0],[.45,.025]],tail:[[.14,.12],[.25,.035],[.40,0],[.47,.027]],extra:{valley:true,bonnet:deckShape,sideWidth:round}}),.34,.425,.58,.50,.57,'#202022'),
'100-22320-xke':form(2057,{front:.19,sill:.17,shoulder:[.17,.11],sweep:[.24,.19],rows:[[0,.37,.44,.58],[.04,.40,.50,.73],[.10,.47,.58,.86],[.19,.52,.65,.96],[.28,.56,.66,.97],[.36,.60,.65,.93],[.44,.63,.64,.88],[.53,.64,.64,.84],[.62,.64,.67,.90],[.73,.66,.71,.98],[.82,.61,.69,.98],[.91,.52,.60,.91],[.97,.45,.51,.74],[1,.39,.44,.61]],roof:[[.43,.66],[.48,.86],[.54,.96],[.60,.98],[.67,.94],[.75,.84],[.83,.69]],cab:[.425,.52,.68,.86,.72,.62,.62,.75],nose:[[.14,.18],[.23,.06],[.37,0],[.43,.024]],tail:[[.14,.16],[.23,.06],[.36,0],[.44,.025]],extra:{valley:true,bonnet(d,x,o){return deckShape(d,x,o)+.035*bump(d-1.16,.52)*bump(x,.23);},sideWidth:round}}),
'100-22320-xkr':form(2058,{front:.20,sill:.17,shoulder:[.12,.086],sweep:[.145,.10],rows:[[0,.43,.46,.77],[.035,.48,.51,.88],[.10,.54,.58,.95],[.20,.59,.62,.98],[.28,.62,.63,.95],[.37,.65,.65,.92],[.45,.66,.66,.91],[.55,.66,.66,.92],[.66,.67,.69,.96],[.75,.68,.71,.99],[.85,.65,.68,.96],[.94,.61,.63,.90],[1,.58,.60,.83]],roof:[[.33,.69],[.40,.90],[.47,.97],[.55,.98],[.63,.94],[.73,.82],[.81,.70]],cab:[.31,.435,.65,.82,.77,.57,.59,.72],nose:[[.14,.095],[.23,.04],[.40,0],[.46,.02]],tail:[[.14,.11],[.25,.03],[.48,0],[.57,.02]],extra:{bonnet(d,x,o){return deckShape(d,x,o)+.037*bump(d-1.12,.52)*bump(x-.27,.11);},sideWidth:wide}}),
'100-21694-el59':form(2059,{front:.19,sill:.19,shoulder:[.105,.07],sweep:[.09,.025],rows:[[0,.47,.52,.85],[.035,.52,.56,.95],[.12,.57,.59,.98],[.19,.58,.61,.99],[.27,.59,.61,.97],[.38,.59,.61,.96],[.47,.59,.61,.96],[.56,.60,.62,.97],[.66,.61,.63,.98],[.73,.61,.66,1],[.83,.56,.73,1],[.92,.525,.755,.985],[1,.50,.745,.945]],roof:[[.33,.62],[.365,.85],[.40,.975],[.46,.986],[.52,.977],[.55,.94],[.58,.75],[.60,.63]],cab:[.315,.395,.54,.605,.80,.68,.52,.57],nose:[[.13,.055],[.22,.02],[.42,0],[.48,.023]],tail:[[.13,.25],[.22,.17],[.35,.10],[.46,.044],[.58,.07],[.67,0],[.73,.016]],extra:{...truckBed(2059,3.19,5.17,true),dish:true,sideWidth(d,y,{w,t}){return w-.045*t*t+.018*bump(y-.71,.12)+.022*bump(y-1.025,.10)*s((d-4.15)/.8)-.065*s((d-4.53)/.50)*t*t;}}}),
'100-21694-el70':form(2060,{front:.19,sill:.19,shoulder:[.085,.065],sweep:[.055,.052],rows:[[0,.50,.52,.87],[.04,.55,.56,.95],[.12,.57,.60,.98],[.19,.60,.62,.99],[.28,.62,.63,.97],[.36,.62,.63,.96],[.45,.62,.63,.96],[.54,.62,.64,.97],[.63,.63,.66,.99],[.73,.64,.67,1],[.84,.64,.67,.98],[.94,.61,.64,.94],[1,.59,.62,.90]],roof:[[.34,.65],[.375,.83],[.405,.98],[.46,.986],[.525,.984],[.548,.96],[.577,.83],[.61,.65]],cab:[.325,.398,.548,.615,.80,.68,.432,.555],nose:[[.13,.085],[.23,.025],[.42,0],[.52,.025]],tail:[[.14,.10],[.24,.034],[.49,0],[.59,.025]],extra:{...truckBed(2060,3.20,5.10)}}),
'100-20795-442':form(2061,{front:.19,sill:.19,shoulder:[.089,.065],sweep:[.10,.075],rows:[[0,.50,.52,.81],[.04,.56,.57,.94],[.12,.60,.61,.97],[.20,.62,.64,.99],[.29,.63,.64,.97],[.38,.64,.64,.94],[.47,.64,.64,.93],[.56,.65,.66,.94],[.64,.67,.69,.96],[.74,.69,.72,.99],[.84,.68,.71,.98],[.94,.62,.67,.92],[1,.61,.64,.86]],roof:[[.33,.67],[.39,.86],[.46,.96],[.53,.98],[.60,.92],[.68,.85],[.76,.74],[.82,.68]],cab:[.315,.455,.65,.83,.77,.58,.58,.735],nose:[[.13,.10],[.23,.026],[.43,0],[.52,.023]],tail:[[.14,.10],[.24,.03],[.47,0],[.58,.02]],extra:{sideWidth:wide,bonnet(d,x,o){return deckShape(d,x,o)+.045*bump(d-1.09,.40)*bump(x-.31,.145);}}})
};
const xj=shapes['100-22320-xj13'];xj.rhd=true;xj.cabin.open.top=[1.85,.50,1.095];xj.cabin.open.bow=.18;
shapes['100-22320-xke'].cabin.margin=[.83,.60];shapes['100-22320-xke'].cabin.chrome=false;shapes['100-22320-xke'].cabin.round=.045;shapes['100-22320-xke'].cabin.trim=.025;shapes['100-22320-xke'].cabin.header=.075;shapes['100-22320-xke'].cabin.taper=.23;shapes['100-22320-xke'].cabin.oval=.14;
shapes['100-22320-xkr'].cabin.margin=[.83,.60];shapes['100-22320-xkr'].cabin.header=.077;shapes['100-22320-xkr'].cabin.trim=.023;shapes['100-22320-xkr'].cabin.taper=.28;shapes['100-22320-xkr'].cabin.chrome=false;shapes['100-21694-el59'].cabin.cap='#202024';shapes['100-21694-el59'].cabin.own=true;shapes['100-21694-el59'].cabin.flat=true;shapes['100-21694-el59'].cabin.round=.046;shapes['100-21694-el59'].cabin.header=.062;shapes['100-21694-el70'].cabin.flat=true;shapes['100-21694-el70'].cabin.round=.027;shapes['100-21694-el70'].cabin.header=.073;shapes['100-21694-el70'].cabin.margin=[.86,.65];shapes['100-21694-el70'].cabin.taper=.17;
shapes['100-20795-442'].cabin.pillarless=true;shapes['100-20795-442'].cabin.oval=.13;shapes['100-20795-442'].cabin.header=.080;shapes['100-20795-442'].cabin.trim=.018;shapes['100-20795-442'].cabin.margin=[.85,.62];shapes['100-20795-442'].cabin.taper=.24;
const wheel=(count,width,extra={})=>({count,width,lip:.020,twist:0,bright:true,polished:true,dish:.018,...extra});
export const wheels={'100-22320-xj13':wheel(5,.021,{holes:[.135,.039],cap:'#c9cac8'}),'100-22320-xke':wheel(12,.012,{holes:[.14,.017],cap:'#c8c7c0'}),'100-22320-xkr':wheel(10,.015,{holes:[.146,.023],cap:'#d7d7d4'}),'100-21694-el59':wheel(5,.025,{taper:[1.2,.91,.88,1.2]}),'100-21694-el70':wheel(5,.027,{taper:[1.2,.91,.88,1.2]}),'100-20795-442':wheel(5,.029,{holes:[.133,.032],cap:'#c3c1bc'})};
export function features(kit){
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
 const cabin=(ctx,bucket,start,end,steer)=>{const {g,hi,dz}=ctx,{box,rod,drum}=shop(ctx),h=ctx.G.H;
 const z0=start,z1=end,seatD=mix(start,end,.65),q=ctx.S.cabin.base*.50;
 // Independent pair of cast seat pans and curved bolsters, not a blank cockpit.
 ctx.twin(()=>{g.loft([[seatD-.26,.17,.33,.43],[seatD-.11,.19,.34,.48],[seatD+.06,.19,.34,.50],[seatD+.16,.17,.34,.55]].map(([d,w,b,t])=>({z:dz(d),x:q,w,bot:b,top:t,e:3.5})),{seg:hi?12:6,sub:hi?2:1,c:bucket,m:mat});g.loft([[seatD+.08,.19,.43,h*.61],[seatD+.19,.20,.45,h*.77],[seatD+.30,.17,.46,h*.78]].map(([d,w,b,t])=>({z:dz(d),x:q,w,bot:b,top:t,e:3.2})),{seg:hi?12:6,sub:hi?2:1,c:bucket,m:mat});});
 box(0,h*.51,start+.12,ctx.S.cabin.base*1.7,.09,.14,bucket,mat);
 // Actual left-hand drive wheel: 986 tan molded rim/hub; 550 thin red
 // rim with metallic spoke structure. Flag every moving wheel vertex about
 // the centre so the studio steering matches the closed-cabin animation.
 const vintage=ctx.key==='100-19486-550',st=[.27,h*(vintage?.64:.67),start+.26];
 const stem=g.n,r=vintage?.115:.125,thick=vintage?.010:.014,n=ctx.hero?32:hi?18:10;
 const around=(a,r0)=>[st[0]+r0*Math.cos(a),st[1]+r0*Math.sin(a),st[2]-.20*r0*Math.sin(a)];
 rod(range(n+1,t=>around(2*Math.PI*t,r)),thick,steer,gloss,hi?8:5);
 const spoke=vintage?silver:bucket;
 for(let j=0;j<3;j++){let a=j*2*Math.PI/3+Math.PI*.17;rod([around(a,.011),around(a,r-.006)],vintage?.008:.013,spoke,vintage?METAL:mat,hi?7:5)}
 drum(st,'z',[[vintage?.027:.042,-.016],[vintage?.028:.043,.006],[vintage?.017:.035,.014],[.001,.014]],vintage?silver:bucket,vintage?METAL:mat,hi?18:8);
 for(let j=stem*17;j<g.n*17;j+=17){g.v[j+13]=st[0];g.v[j+14]=st[1];g.v[j+15]=dz(st[2]);g.v[j+16]=3;}
 box(0,.42,mix(start,end,.51),.13,.08,.28,bucket,mat);
 };
const rocker=(c,y=.29,col=silver)=>{const [[zf,rf],[zr,rr]]=c.axles,reach=r=>Math.sqrt(Math.max(0,(r+.06)**2-Math.max(0,y-r-.01)**2));let a=zf+reach(rf),b=zr-reach(rr);if(b>a)c.twin(()=>c.line(c.side,[[a,y],[b,y]],.014,col,METAL,.012,true));};
const frontBand=(c,w,y1,y2)=>{rect(c,c.prow,0,(y1+y2)/2,w,(y2-y1)/2,black,mat,.012,.025);if(c.hi)for(let i=1;i<=3;i++)c.line(c.prow,[[-w*.95,mix(y1,y2,i/4)],[w*.95,mix(y1,y2,i/4)]],.004,silver,METAL,.018);};
const sideDoor=(c,a,b,y)=>{const [[f,rf],[r,rr]]=c.axles;door(c,Math.max(a,f+rf+.07),Math.min(b,r-rr-.07),y);};
// At the two far driving levels these small Jaguars need only the actual
// lamp/duct silhouette. No off-screen pipe drum or dense bezel geometry.
const lowJag=(c,xke)=>{
 const patch=(face,x,d,w,h,col,m,lift=.012)=>grid(c.g,range(1,t=>range(1,u=>face(x+w*(2*u-1),d+h*(2*t-1),lift))),col,m);
 const front=deck(c);
 c.twin(()=>{
  if(xke){patch(front,.52,.20,.075,.075,ice,LENS,.016);patch(c.prow,.43,.27,.042,.020,amber,LENS);patch(c.stern,.48,.51,.060,.026,red,LIGHT,.015);}
  else{patch(front,.63,.20,.11,.075,ice,LENS,.014);patch(c.prow,.62,.29,.074,.040,black,mat);patch(c.stern,.68,.68,.14,.045,red,LIGHT,.015);}
  patch(c.stern,xke?.26:.58,.19,.033,.018,silver,METAL);
 });
 patch(c.prow,0,xke?.275:.29,xke?.23:.29,.061,black,mat);
 if(xke){patch(c.prow,0,.24,.59,.014,silver,CHROME,.014);patch(c.stern,0,.27,.59,.014,silver,CHROME,.014);}
};
return {
'100-22320-xj13'(c){
 const {g,G,hi,far,dz,bonnet,side,paint,PAINT}=c,{box,rod}=shop(c);
 c.twin(()=>{
  c.blob(deck(c),[[.39,.095,.115],[.45,.065,.205],[.51,.062,.265],[.57,.095,.255],[.62,.135,.220],[.65,.175,.186]],lin('#d0bb7f'),LENS,.015,{n:hi?18:9,across:5,r0:.011,r1:.012,rim:[.01,lin('#8b754c'),METAL,.018]});
  tailbar(c,.57,.45,.075,.036);
  if(hi){const d=2.54;for(let j=0;j<7;j++)c.line(side,[[d+j*.046,.55],[d+j*.046,.68]],.018,tint(paint,.60),mat,.010);for(let y of [.42,.48])c.line(side,[[2.21,y],[2.30,y]],.018,tint(paint,.62),mat,.011);}
 });
 oval(c,c.prow,0,.25,.33,.070,black,mat,.015);c.line(c.prow,[[-.27,.25],[.27,.25]],.006,silver,METAL,.021);
 // Paired physical front-lid grille lattice follows its contoured bonnet.
 c.twin(()=>{const n=hi?8:4;for(let j=0;j<n;j++){const d=.76+j*.081;c.line(bonnet,[[d,.12],[d+.035,.20],[d+.025,.43]],.016,tint(paint,.48),mat,.008,true);c.line(bonnet,[[d+.027,.12],[d+.062,.20],[d+.052,.43]],.005,tint(paint,1.25),mat,.018,true);}
 if(!far)c.line(bonnet,[[.61,.06],[.61,.39],[.75,.49],[1.42,.40],[1.43,.06]],.006,tint(paint,.64),mat,.010);});
 sideDoor(c,1.42,2.37,.63);cabin(c,lin('#202022'),1.53,2.37,lin('#202022'));
 const N=c.hero?20:hi?12:6,M=c.hero?14:hi?7:4;
 const worldRod=(pts,...args)=>rod(pts.map(([x,y,z])=>[x,y,z-G.z0]),...args);
 // Continuous painted lower shoulder / upper glass fairing, sharing the same edge vertices.
 const stations=[[2.37,.56,.781,1.105],[2.48,.58,.79,1.10],[2.65,.58,.81,1.065],[2.84,.565,.825,1.012],[3.04,.515,.82,.955],[3.25,.43,.805,.895],[3.45,.31,.79,.83],[3.62,.14,.77,.782]];
 const at=(t,u)=>{const f=t*(stations.length-1),j=Math.min(stations.length-2,Math.floor(f)),k=f-j,a=stations[j],b=stations[j+1],d=mix(a[0],b[0],k),w=mix(a[1],b[1],k),low=bonnet(d,w)[1]+.003,high=mix(a[3],b[3],k);return [u*w,low+(high-low)*Math.sqrt(Math.max(0,1-u*u)),dz(d+.025*u*u)];};
 const panel=(t0,t1,u0,u1,col,m)=>grid(g,range(N,t=>range(M,u=>at(mix(t0,t1,t),mix(u0,u1,u)))),col,m);
 c.twin(()=>{
   panel(0,.10,0,1,paint,PAINT);panel(.10,.93,0,.72,kit.glass,kit.GLASS);panel(.10,.93,.72,1,paint,PAINT);panel(.93,1,0,1,paint,PAINT);
   const q0=[.58,bonnet(1.66,.58)[1]-.008,dz(1.66)],q1=[.50,1.065,dz(2.03)],q2=[.52,1.066,dz(2.36)],q3=[.60,.80,dz(2.40)],q=(t,u)=>q0.map((v,i)=>mix(mix(v,q3[i],t),mix(q1[i],q2[i],t),u));
   grid(g,range(N,t=>range(M,u=>q(t,u))),kit.glass,kit.GLASS,true);
   const rail=(a,b,w)=>grid(g,range(N,t=>range(3,u=>{const p=a.map((v,i)=>mix(v,b[i],t));return [p[0]+w*(u-.5),p[1]+.016*Math.sin(u*Math.PI),p[2]];})),paint,PAINT,true);
   rail(q1,q2,.065);worldRod([q0,q3],.021,paint,PAINT,hi?10:6);worldRod([q1,q2],.025,paint,PAINT,hi?10:6);worldRod([q2,q3],.035,paint,PAINT,hi?10:6);
   worldRod(range(M,u=>at(.10,u)),.017,paint,PAINT,hi?10:6);worldRod(range(N,t=>at(mix(.10,.93,t),.72)),.011,paint,PAINT,hi?10:6);
   if(hi){for(let i=0;i<6;i++)box(.19,.797,2.68+i*.079,.11,.050,.042,silver,METAL);}
 });
},
'100-22320-xke'(c){const {G,hi,bonnet,side}=c;if(!hi){lowJag(c,true);return;}c.twin(()=>{c.blob(deck(c),[[.42,.07,.16],[.52,.06,.27],[.60,.11,.37],[.66,.19,.34]],ice,LENS,.016,{n:c.hero||c.close?15:32,across:hi?4:2,r0:.015,r1:.013,rim:hi?[.006,silver,METAL,.018]:undefined});if(hi)oval(c,c.prow,.43,.27,.060,.026,amber,LENS,.013);tailbar(c,.48,.51,.071,.03);c.line(c.prow,[[.23,.26],[.51,.25],[.64,.28]],.025,silver,CHROME,.024);c.line(c.stern,[[.20,.27],[.48,.28],[.63,.31]],.024,silver,CHROME,.024);if(hi)for(let j=0;j<7;j++){let d=1.04+j*.057;c.line(bonnet,[[d,.22],[d,.36]],.009,tint(c.paint,.57),mat,.008);}});oval(c,c.prow,0,.275,.23,.085,black,mat,.016);const b=1.92; if(!c.far&&!c.hero){c.line(bonnet,[[b,0],[b,.58]],.0045,dark,mat,.008);c.twin(()=>c.line(side,[[b,.78],[b,.33]],.006,dark,mat,.006));}sideDoor(c,2.02,3.10,.72);pipes(c,.26,.19,G.L-.35,G.L+.01);},
'100-22320-xkr'(c){const {G,hi,bonnet,side}=c;if(!hi){lowJag(c,false);return;}c.twin(()=>{c.blob(deck(c),[[.49,.11,.23],[.62,.07,.29],[.73,.11,.27],[.80,.18,.22]],ice,LENS,.012,{n:hi?14:5,across:hi?4:2,r0:.02,r1:.02});oval(c,c.prow,.62,.29,.09,.051,black,mat,.014);if(hi)oval(c,c.prow,.62,.29,.045,.026,ice,LENS,.020);tailbar(c,.68,.68,.155,.055);c.line(c.stern,[[.56,.705],[.79,.705]],.012,ice,LENS,.023);if(hi)oval(c,side,3.54,.83,.058,.049,tint(c.paint,.83),mat,.006);});oval(c,c.prow,0,.29,.29,.075,black,mat,.015);if(hi)c.line(c.prow,[[-.25,.29],[.25,.29]],.006,silver,METAL,.021);rect(c,c.stern,0,.51,.22,.07,dark,mat,.012);sideDoor(c,1.58,3.04,.87);pipes(c,.58,.21,G.L-.30,G.L+.035);},
'100-21694-el59'(c){const {G,hi,side}=c;frontBand(c,.82,.40,.64);bumper(c,c.prow,.86,.30);bumper(c,c.stern,.83,.30);c.twin(()=>{shop(c).lamp([.70,.69,.018],[0,0,-1],.083,{ring:silver,out:.018});shop(c).lamp([.52,.69,.018],[0,0,-1],.071,{ring:silver,out:.018});c.line(c.prow,[[.18,.75],[.56,.73],[.83,.69]],.021,silver,CHROME,.02);c.blob(c.stern,[[.28,.665,.685],[.40,.635,.735],[.57,.633,.79],[.74,.70,.835],[.86,.80,.82]],red,LIGHT,.019,{n:hi?18:9,across:5,r0:.012,r1:.012,rim:[.011,silver,CHROME,.022]});if(hi)c.line(side,[[3.28,.86],[4.55,.93],[5.11,1.02]],.008,silver,METAL,.01);});sideDoor(c,1.84,3.05,.86);rocker(c,.29);},
'100-21694-el70'(c){rect(c,c.prow,0,.59,.835,.15,silver,METAL,.012,.027);rect(c,c.prow,0,.59,.805,.122,lin('#33373a'),mat,.018,.027);for(let j=0;j<(c.hi?6:3);j++){const y=.48+j*.20/(c.hi?5:2);c.line(c.prow,[[-.78,y],[.78,y]],.008,silver,METAL,.024);}c.line(c.prow,[[0,.47],[0,.71]],.025,silver,CHROME,.026);bumper(c,c.prow,.86,.31);bumper(c,c.stern,.85,.32);c.twin(()=>{shop(c).lamp([.73,.66,.018],[0,0,-1],.087,{ring:silver,out:.016});shop(c).lamp([.53,.66,.018],[0,0,-1],.072,{ring:silver,out:.016});rect(c,c.stern,.73,.49,.12,.075,red,LIGHT,.018);rect(c,c.stern,.56,.49,.047,.056,ice,LENS,.019);});sideDoor(c,1.84,3.05,.91);rocker(c,.29);if(c.hi)c.twin(()=>c.line(c.bonnet,[[.65,.22],[1.52,.22]],.012,tint(c.paint,.7),mat,.01));},
'100-20795-442'(c){const {g,G,dz,hi,paint,PAINT}=c,{box}=shop(c);c.twin(()=>{rect(c,c.prow,.42,.63,.34,.13,black,mat,.012,.035);if(hi)for(let i=0;i<4;i++)c.line(c.prow,[[.14,.55+i*.045],[.66,.55+i*.045]],.004,silver,METAL,.017);shop(c).lamp([.72,.69,.016],[0,0,-1],.077,{ring:silver,out:.015});shop(c).lamp([.54,.69,.016],[0,0,-1],.063,{ring:silver,out:.014});rect(c,c.stern,.74,.69,.06,.105,red,LIGHT,.018,.01);rect(c,c.stern,.63,.69,.031,.105,red,LIGHT,.018,.01);});bumper(c,c.prow,.83,.32);bumper(c,c.stern,.84,.31);sideDoor(c,1.72,3.00,.97);rocker(c,.30,lin('#ad8d43'));const d=G.L-.31,y=c.bonnet(d,0)[1];c.twin(()=>box(.64,y+.06,d,.085,.14,.12,paint,PAINT));g.wing({x0:-.76,x1:.76,z:dz(d),y:y+.16,chord:.27,aoa:.05,th:.04,camber:.01,te:.018,steps:hi?5:2,c:paint,m:PAINT});}
};}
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
 box(0,y-.12,d,.28,.27,l*.82,iron,satin);box(0,y+.025,d,.27,.09,l*.80,silver,METAL);
 pair(g,()=>{for(let i=0;i<6;i++){const q=d0+l*(i+.7)/7;pipe([[.15,y+.03,q],[.37,y+.015,q],[.39,y-.13,q+.06]],.025,silver,CHROME,8);}});
 }else{
 box(0,y-.12,d,.40,.28,l*.82,iron,satin);
 pair(g,()=>{form(.19,[[d0,.19,y-.02,y+.07],[d0+.08,.23,y-.01,y+.09],[d1-.08,.23,y-.01,y+.09],[d1,.19,y-.02,y+.06]],silver,CHROME,{seg:12});for(let i=0;i<4;i++){const q=d0+l*(i+1)/5;pipe([[.17,y-.04,q],[.33,y-.03,q],[.40,y-.17,q+.03]],.025,iron,satin,7);}});
 drum([0,y+.11,d0+l*.4],'y',[[.15,-.06],[.15,0],[.10,.015],[.001,.015]],silver,CHROME,18);
 }
 };
 const clip=(ctx,parts,d0,d1,hinge,ymin)=>{const {g,G,dz}=ctx,{box}=tools(ctx);const cut=beside(hull([[d0,ymin],[d1,ymin],[d1,2],[d0,2]])),on=([x,y,d])=>d>d0-.06&&d<d1+.10&&y>ymin-.06;
 carve(ctx,[{pick:(c,t)=>t<parts.cabin&&on(c),cut,hinge,back:r=>lacquer(r)?[.01,ctx.paint.map(v=>v*.65),ctx.PAINT]:null},{pick:(c,t)=>t>=parts.features&&on(c)&&c[2]<d1+.012,hinge}],kit);
 // The XKSS has a tapered, rounded nose with no black air-dam/flat tray.
 // Recess the fixed floor behind its visible grille and between its rails.
 // Retain a wider rear chassis floor for the 917 clamshell.
 if(ctx.key==='100-22320-xke'){
  const first=.28,last=d1-.03;
  box(0,.225,mix(first,last,.5),Math.min(G.W*.47,.80),.035,last-first,black,rubber);
 }else box(0,.19,mix(d0,d1,.5),Math.min(G.W*.70,1.15),.035,d1-d0-.05,black,rubber);
 };
 const conventional=(ctx,parts,a,b,w,kind)=>{
  const {bonnet,paint,PAINT,g}=ctx;
  lid(ctx,parts,{outline:[[0,a],[w*.85,a],[w,a+.16],[w,b-.02],[0,b]],hinge:[7,0,bonnet(b,0)[1],b],floor:.28,narrow:w*.85,depth:.08});
  engine(ctx,a+.16,b-.14,kind,Math.min(.58,bonnet((a+b)/2,0)[1]-.28));
 };
 return {
 '100-22320-xke'(ctx,parts){clip(ctx,parts,-.045,1.92,[7,0,.43,.08],.30);engine(ctx,.47,1.76,'straight6',.49);},
 '100-22320-xkr'(ctx,parts){conventional(ctx,parts,.14,1.47,.68,'v8');},
 '100-21694-el59'(ctx,parts){conventional(ctx,parts,.19,1.64,.74,'v8');},
 '100-21694-el70'(ctx,parts){conventional(ctx,parts,.19,1.69,.73,'v8');},
 '100-20795-442'(ctx,parts){conventional(ctx,parts,.18,1.61,.72,'v8');}
 };
}
export const pack={shapes,wheels,features,openers};
