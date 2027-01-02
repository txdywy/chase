// Two 1970 original Howard Rees concepts. Peeping Bomb: actual retractable
// black headlight covers and cockpit lever, low silver lower casting, wrap
// windshield and exposed engine. Mod Quad: four transverse zinc V8s around a
// single opening cockpit canopy. All contours derived independently from the
// physical toy photographs (Online Redline Guide in the source ledger).
import{tailor,shell,lipOver}from'./road100-tailor.js?v=2';
import{fit}from'./road100-sport.js?v=2';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=4';
import{lin,STRIDE}from'./mesh.js?v=5';
import{K}from'./car.js?v=7';
import{facing}from'./road21forms.js?v=1';
const PB='vintage-6419-us-aqua',MQ='vintage-6456-us-blue',Lp=4.18,Fp=.86,WBp=2.60,Zp=Fp+WBp,Lm=4.02,Fm=.78,WBm=2.40,Zm=Fm+WBm;
const P0=1.25,P1=2.70,M0=1.36,M1=2.72;
const ink=lin('#252923'),dark=lin('#313634'),cast=lin('#c7cac1'),glass=lin('#b6c5bd'),red=lin('#b92925'),chrome=lin('#e1e3dc');
function sideSil(d,y,{w,t,top,axles},d0=1.98){return w-.016-.035*t*t-.02*bump(d-d0,.61)*bump(y-.48,.20)+lipOver(axles,d,y,top,.014);}
const peep=fit({...shell,eliteCompactLOD:true,ownDoors:true,length:Lp,front:Fp,sill:.220,clearance:.025,fairing:.055,crisp:.012,shoulder:[.077,.051],sidewall:[.004,.005],columns:18,eye:.22,well:d=>.45+.13*bump(d-Fp,.44)+.19*bump(d-Zp,.48),arches:[[.29,.010,0,1],[.344,.015,0,1]],
 body:[[0,.417,.440,.744],[.055,.447,.477,.780],[.18,.499,.535,.810],[.42,.548,.584,.872],[.65,.600,.657,.925],[.86,.622,.720,.931],[1.08,.643,.721,.919],[1.25,.688,.692,.893],[1.45,.704,.686,.880],[1.72,.713,.687,.882],[1.97,.720,.694,.890],[2.22,.729,.704,.908],[2.48,.756,.744,.927],[2.70,.801,.777,.943],[2.92,.823,.812,.955],[3.18,.843,.880,.967],[3.46,.834,.925,.970],[3.72,.793,.863,.952],[3.98,.723,.749,.912],[4.18,.654,.678,.851]],
 nose:[[.220,.095],[.30,.047],[.40,.012],[.435,.005],[.462,.018]],tail:[[.26,.096],[.36,.050],[.48,.014],[.58,.004],[.67,.016]],sweep:[.055,.055],
 cabin:{a:P0,b:1.61,c:2.46,d:P1,base:.64,roof:.48,door:2.16,quarter:2.50,open:{opaqueCowl:true},solo:true,low:.12},seat:2.10,trimming:['#252923','#313634',true],
 lid:{start:P0,end:P1,half:d=>.54-.055*bump(d-P0,.21)-.03*bump(d-P1,.17),open:.29,c:'#252923',m:[.50,.03,.23]},
 bonnet(d,x,{yc,yh,f}){const hip=.027*bump(d-Zp,.48)*bump(Math.abs(x)-.65,.21);return mix(yc,yh,f*f)+hip+.014*bump(d-1.02,.50)*bump(x,.25);},
 sideWidth(d,y,o){return sideSil(d,y,o);},hem:(d,o)=>Math.max(.220,o),floor:()=>.222},[.29,.344])(WBp);
const mod=fit({...shell,eliteCompactLOD:true,ownDoors:true,length:Lm,front:Fm,sill:.245,clearance:.023,fairing:.061,crisp:.012,shoulder:[.073,.055],sidewall:[.005,.005],columns:18,eye:.20,well:d=>.44+.17*bump(d-Fm,.45)+.16*bump(d-Zm,.45),arches:[[.294,.011,0,1],[.294,.011,0,1]],
 body:[[0,.396,.575,.820],[.075,.430,.638,.875],[.23,.471,.714,.930],[.42,.545,.736,.947],[.62,.578,.795,.962],[.78,.605,.812,.960],[.98,.634,.793,.916],[1.15,.670,.751,.812],[1.36,.726,.728,.709],[1.58,.736,.721,.672],[1.86,.735,.724,.653],[2.11,.747,.734,.653],[2.37,.758,.738,.682],[2.57,.762,.746,.734],[2.72,.774,.768,.801],[2.92,.777,.813,.890],[3.18,.774,.828,.946],[3.42,.758,.808,.955],[3.67,.718,.764,.918],[3.87,.655,.714,.851],[4.02,.626,.667,.791]],
 nose:[[.245,.126],[.345,.064],[.42,.023],[.52,.013],[.62,.040]],tail:[[.255,.072],[.39,.044],[.49,.013],[.57,.006],[.65,.018]],sweep:[.048,.055],
 cabin:{a:M0,b:1.66,c:2.40,d:M1,base:.61,roof:.48,door:2.16,quarter:2.44,open:{opaqueCowl:true},solo:true,low:.12},seat:2.06,central:true,trimming:['#252923','#313634',true],
 lid:{start:M0,end:M1,half:d=>.53-.03*bump(d-M0,.22)-.015*bump(d-M1,.17),open:.32,c:'#252923',m:[.50,.03,.22]},
 relief(a,y,dir){return dir<0?-.165*(1-smooth((a-.12)/.56))+.083*smooth((a-.40)/.48):0;},
 bonnet(d,x,{yc,yh,f}){const front=smooth((d-.08)/.12)*(1-smooth((d-1.12)/.11)),rear=smooth((d-2.83)/.13)*(1-smooth((d-3.78)/.15));return mix(yc,yh,f*f)+.058*bump(d-.67,.53)*bump(x-.70,.17)+.035*bump(d-3.18,.43)*bump(x-.68,.18)-(.043*front+.033*rear)*(1-smooth((x-.53)/.105));},sideWidth(d,y,o){return sideSil(d,y,o,2.04);},hem:(d,o)=>Math.max(.245,o),floor:()=>.246},[.294,.294])(WBm);
const W={...five,count:5,width:.039,lip:.026,dish:.028,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d7d9d0',tone:'#c6c8bf',caliper:'#31332d'};
const normal=r=>{const l=Math.hypot(r[3],r[4],r[5])||1;for(let k=3;k<6;k++)r[k]/=l;return r;};
const split=(poly,fn)=>{const a=[],b=[];for(let i=0;i<poly.length;i++){const p=poly[i],q=poly[(i+1)%poly.length],x=fn(p),y=fn(q);if(x>=-1e-8)a.push(p);if(x<=1e-8)b.push(p);if(x*y<-1e-16){const t=x/(x-y),r=p.map((v,k)=>k>8?v:mix(v,q[k],t));a.push(normal(r.slice()));b.push(normal(r.slice()));}}return[a,b];};
function editBody(ctx,kit,cutouts,zincCut){const{g,G,paint,bonnet}=ctx,idx=g.i.slice(),out=[],cache=new Map(),metal=kit.METAL,col=r=>r[9]===K.COLOR&&paint.every((v,j)=>Math.abs(v-r[6+j])<1e-6);
 const emit=(p,m=false)=>{if(p.length<3)return;const js=[];for(const row of p){const r=row.slice();normal(r);if(m){for(let j=0;j<3;j++)r[j+6]=cast[j];for(let j=0;j<4;j++)r[j+9]=metal[j];}const key=r.map(x=>Math.round(x*1e7)).join(',');let j=cache.get(key);if(j===undefined){j=g.n;cache.set(key,j);g.v.push(...r);g.n++;}js.push(j);}for(let j=1;j<p.length-1;j++){const a=p[0],b=p[j],c=p[j+1],u=b.slice(0,3).map((v,k)=>v-a[k]),w=c.slice(0,3).map((v,k)=>v-a[k]);if(Math.hypot(u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0])>1e-9)out.push(js[0],js[j],js[j+1]);}};
 for(let i=0;i<idx.length;i+=3){const ids=idx.slice(i,i+3),p=ids.map(j=>g.v.slice(j*STRIDE,(j+1)*STRIDE));if(!p.every(r=>r[16]===0&&col(r))){out.push(...ids);continue;}let changed=false,polys=[p];
 // Two actual deck holes cut into top skin, never through lower chassis.
 if(p.every(r=>r[4]>.40&&r[2]-G.z0<1.05)){for(const[x0,x1,d0,d1]of cutouts){if(!p.some(r=>r[0]>x0-.13&&r[0]<x1+.13&&r[2]-G.z0>d0-.14&&r[2]-G.z0<d1+.14))continue;const rest=[];for(let q of polys){for(const fn of[r=>r[0]-x0,r=>x1-r[0],r=>r[2]-G.z0-d0,r=>d1-r[2]+G.z0]){if(!q.length)break;const [inside,outside]=split(q,fn);if(outside.length>=3)rest.push(outside);q=inside;}if(q.length>=3)changed=true;}polys=rest;}}
 if(zincCut){for(const q of polys){const v=q.map(r=>r[1]-zincCut(r[2]-G.z0));if(v.every(a=>a<0)){emit(q,true);changed=true;}else if(v.some(a=>a<0)){const[upper,lower]=split(q,r=>r[1]-zincCut(r[2]-G.z0));emit(upper);emit(lower,true);changed=true;}else if(q===p&&!changed)out.push(...ids);else emit(q);} }
 else if(changed)for(const q of polys)emit(q);else out.push(...ids);
 }g.i=out;
 // Compact all discarded original and intermediate vertices so the five
 // LOD upper bounds still count actual visible mesh data.
 const remap=new Map(),v=[],i=[];for(const j of g.i){let k=remap.get(j);if(k===undefined){k=v.length/STRIDE;remap.set(j,k);for(let h=0;h<STRIDE;h++)v.push(g.v[j*STRIDE+h]);}i.push(k);}g.v=v;g.i=i;g.n=v.length/STRIDE;
}
const slots=[[-.34,-.12,.46,.695],[.12,.34,.46,.695]];
const mark=(ctx,start,id,center)=>{if(ctx.hero)for(let k=start;k<ctx.g.n;k++){const i=k*STRIDE;ctx.g.v[i+13]=center[0];ctx.g.v[i+14]=center[1];ctx.g.v[i+15]=ctx.dz(center[2]);ctx.g.v[i+16]=id;}};
function rings(t){const{ctx,G,hi}=t,{hoop}=parts26(t.kit);for(let k=0;k<2;k++){let r=k?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},k,hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}}
function base(t,L,front,rear,w){const{g,G,dz,pick,rod,box}=t,metal=t.kit.METAL;
 g.loft([[.10,w*.40,.223,.260],[.28,w*.77,.215,.258],[.68,w,.210,.256],[front,w,.210,.255],[front+.40,w*.86,.211,.255],[rear-.50,w*.87,.213,.255],[rear,w,.214,.258],[L-.21,w*.91,.214,.257],[L-.06,w*.60,.220,.259]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4.7})),{seg:pick(18,12,8,5),sub:1,c:cast,m:metal});for(const[d,r]of[[front,G.rF],[rear,G.rR]])rod([[-.65,r,d],[.65,r,d]],.031,cast,metal,pick(12,8,6,4));}
function steering(t,x,d,y){const{g,ctx,dz,range,pick,hi,close,hero,rod,C}=t;if(!hi)return;const mat=C(.54,.04,.20);rod([[x,y-.15,d-.13],[x,y,d]],.018,ink,mat,7);const s=g.n;g.tube(range(pick(30,22,15,8),u=>[x+.106*Math.cos(u*Math.PI*2),y+.079*Math.sin(u*Math.PI*2),dz(d-.044*Math.sin(u*Math.PI*2))]),.012,.012,{sides:hero?7:5,c:ink,m:mat});for(let k=s;k<g.n;k++){const i=k*STRIDE;g.v[i+13]=x;g.v[i+14]=y;g.v[i+15]=dz(d);g.v[i+16]=3;}}
const p=tailor(PB,{shape:peep,wheel:W,parts:t=>{const{ctx,g,G,dz,hero,hi,close,pick,grid,range,bonnet,side,stern,twin,rod,box,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.52,.02,.21),glz=[K.GLASS,.07,.47,.78],face=facing(g,grid);
 // Original clear headlight apertures and gray zinc lower shell are
 // material regions of the body itself, not overlapping decorative stickers.
 editBody(ctx,t.kit,slots,d=>.333+.083*smooth(d/.85)+.012*smooth((d-2.85)/.80));
 for(const[x0,x1,d0,d1]of slots){const panel=(x,d,h)=>bonnet(d,x,h);const X=x0+.010,Y=x1-.010,A=d0+.010,B=d1-.010;
 const ring=[[x0,d0],[x1,d0],[x1,d1],[x0,d1],[x0,d0]];
 // The return faces look into the recess. Leave a slot under the
 // trailing lip for the shutter to travel into the body.
 const inward=[[0,0,1],[-1,0,0],[0,0,-1],[1,0,0]];
 for(let j=0;j<4;j++)face(range(pick(10,7,4,2),u=>{
  const a=ring[j],b=ring[j+1],x=mix(a[0],b[0],u),d=mix(a[1],b[1],u);
  return[panel(x,d,.001),panel(x,d,j===2?-.004:-.065)];
 }),ink,mat,inward[j]);
 // Rolled shoulders around the three cast flutes in each chrome face.
 const ribs=hi?[[0,0],[.12,.001],[.19,.005],[.27,.007],[.39,.007],[.48,.004],[.56,.001]]:[[0,0],[.33,.005]];
 const profile=Array.from({length:3},(_,j)=>ribs.map(([u,h])=>[(j+u)/3,h])).flat();
 profile.push([1,0]);
 face(profile.map(([u,h])=>range(pick(10,6,3,1),v=>
  panel(mix(X,Y,v),mix(A,B,u),-.053+h+.003*4*v*(1-v)))),chrome,M,[0,1,0]);
 const start=g.n;
 const outline=hi?[[0,-.019],[.009,-.013],[.026,-.010],[.055,-.009],[.5,-.009],
  [.945,-.009],[.974,-.010],[.991,-.013],[1,-.019]]:[[0,-.014],[.5,-.009],[1,-.014]];
 const xs=range(pick(10,6,3,1),v=>mix(X-.001,Y+.001,v));
 const row=(u,h)=>xs.map(x=>panel(x,mix(A-.001,B+.001,u),h));
 face(outline.map(([u,h])=>row(u,h)),dark,mat,[0,1,0]);
 for(const edge of [0,1]){
  const x=edge?xs.at(-1):xs[0];
  face(outline.map(([u,h])=>[h,-.032].map(l=>panel(x,mix(A-.001,B+.001,u),l))),dark,mat,[edge?1:-1,0,0]);
  face([row(edge,outline[0][1]),row(edge,-.032)],dark,mat,[0,0,edge?1:-1]);
 }
 face(outline.map(([u])=>row(u,-.032)),dark,mat,[0,-1,0]);
 mark(ctx,start,28.5,[0,0,0]);
 }
 base(t,Lp,Fp,Zp,1.36);
 // Original black two-place molded cockpit; open top with a clear wrap
 // windshield and two side wings, no invented closed bubble roof.
 box(0,.304,1.97,1.06,.04,1.33,ink,mat);
 for(const x of[-.245,.245]){g.loft([[1.74,.25,.325,.43],[1.86,.40,.325,.49],[2.12,.40,.325,.51],[2.30,.30,.335,.56]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:4.1})),{seg:pick(16,10,7,5),sub:1,c:ink,m:mat});g.loft([[2.18,.35,.45,.71],[2.26,.35,.46,.755],[2.35,.31,.47,.73]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3.5})),{seg:pick(16,10,7,5),sub:1,c:ink,m:mat});if(hi)for(let j=0;j<4;j++)box(x,.518,1.88+j*.076,.29,.012,.034,dark,mat);}
 const f=(u,v)=>{const q=mix(-1,1,v);return[q*mix(.478,.53,u),mix(.71,.942,u)-.024*q*q,dz(mix(P0-.06,1.65,u)+.06*q*q)];};
 face(range(pick(16,10,6,3),u=>range(pick(26,16,9,5),v=>f(u,v))),glass,glz,[0,0,-1]);
 for(const s of[-1,1]){const at=(u,v)=>{const a=f(u,s>0?1:0),e=Math.sin(Math.PI*v);return[s*mix(Math.abs(a[0]),mix(.49,.53,u),v)+s*.012*e*u,mix(a[1],mix(.735,.812,u),v)+.025*e*u,mix(a[2],dz(P1-.10),v)];};face(range(pick(16,10,6,3),u=>range(pick(18,12,7,4),v=>at(u,v))),glass,glz,[s,0,0]);g.tube(range(pick(24,16,8,4),v=>at(1,v)),.006,.006,{sides:hi?6:4,c:dark,m:mat});}
 twin(()=>{face(range(pick(30,18,10,5),u=>{const d=mix(P0-.06,P1+.075,u),a=.51-.018*bump(d-P0,.20);return range(pick(8,6,4,3),v=>bonnet(d,mix(a,.69,v),.009));}),paint,PAINT,[1,1,0]);});
 face(range(pick(30,18,10,5),u=>{const x=mix(-.59,.59,u);return[[x,bonnet(P1-.035,x)[1]+.013,dz(P1-.035)],bonnet(P1+.088,x,.011)];}),paint,PAINT,[0,1,0]);
 steering(t,-.245,1.66,.81);
 // The actual central retract lever, fixed base and moving actuator.
 box(0,.495,1.86,.16,.04,.39,ink,mat);const lever=g.n;
 rod([[0,.510,1.86],[0,.694,1.82]],.026,ink,mat,pick(12,8,5,4));box(0,.700,1.82,.135,.060,.065,dark,mat);mark(ctx,lever,7.90,[0,.51,1.86]);
 // Fixed bright engine plate and high original twin longitudinal exhausts.
 g.loft([[2.88,.56,.784,.895],[3.00,.73,.784,.925],[3.19,.84,.78,.951],[3.40,.85,.785,.958],[3.55,.74,.79,.93]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:4.1})),{seg:pick(24,16,9,5),sub:1,c:cast,m:M});
 g.loft([[2.91,.27,.904,.985],[2.98,.46,.907,1.034],[3.12,.48,.915,1.051],[3.34,.43,.920,1.026],[3.42,.31,.917,.987]].map(([d,w,b,t])=>({x:0,z:dz(d),w,bot:b,top:t,e:4.2})),{seg:pick(20,14,8,5),sub:1,c:cast,m:M});
 if(hi){for(let j=0;j<4;j++)box(0,1.047,3.06+j*.067,.35,.018,.031,chrome,M);for(let j=0;j<3;j++)box(0,.975,2.96+j*.04,.26,.026,.017,dark,C(.47,.36,.15));}
 twin(()=>{const x=.26;for(let j=0;j<4;j++){const d=3.03+j*.088;drum([x,.977,d],'y',[[.071,-.020],[.074,.023],[.060,.046],[.010,.048]],cast,M,pick(14,10,7,5));}
 rod([[.28,.94,3.20],[.38,.965,3.48],[.41,1.027,3.76],[.41,1.052,hi?3.97:4.09]],.091,cast,M,pick(22,14,9,5));
 if(hi){
  const pipe=(profile,c,m)=>drum([.41,1.052,4.09],'z',profile,c,m,pick(28,18,10,5));
  pipe([[.091,-.124],[.091,-.011],[.090,.004],[.086,.010],[.080,.013],[.071,.012],[.064,.005]],cast,M);
  pipe([[.064,.005],[.062,-.075],[.0005,-.075]],ink,mat);
 }
 // Original side intake is a single blue cast panel: parallel molded
 // ribs and four recessed slots, not three silver applied decals.
 for(let j=0;j<4;j++){const d=2.79+j*.092;t.line(side,[[d,.659],[d+.018,.797]],.025,paint.map(v=>v*.48),mat,.010);}
 for(let j=0;j<5;j++){const d=2.746+j*.092;t.line(side,[[d,.648],[d+.018,.807]],.014,paint,PAINT,.018);}
 t.line(side,[[2.746,.648],[3.114,.648]],.012,paint,PAINT,.015);
 t.line(side,[[2.764,.807],[3.132,.807]],.012,paint,PAINT,.015);});
 face(range(pick(36,20,12,5),u=>{const x=mix(-.75,.75,u);return[stern(x,.398,.008),stern(x,.466,.016),stern(x,.493,.008)];}),cast,M,[0,0,1]);
 face(range(pick(28,18,10,5),u=>{const x=mix(-.74,.74,u);return[stern(x,.594,.013),stern(x,.624,.014)];}),red,mat,[0,0,1]);
 rings(t);
}});
const m=tailor(MQ,{shape:mod,wheel:W,parts:t=>{const{ctx,g,G,dz,hero,hi,close,pick,grid,range,bonnet,side,stern,twin,rod,box,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.53,.03,.21),glz=[K.GLASS,.06,.53,.78],face=facing(g,grid);
 base(t,Lm,Fm,Zm,1.35);
 // Separate four original transverse V8 cast blocks (two in front, two
 // behind), with ribbed valve covers, stepped air scoops, no fake chrome
 // bumpers or post-1970 sponsor stickers.
 for(const d of[.65,3.34]){const yc=bonnet(d,0)[1];
  g.loft([[-.35,.85,.035,.12],[-.26,1.12,.015,.134],[.22,1.12,.015,.134],[.31,.88,.035,.126]].map(([z,w,b,h])=>({x:0,z:dz(d+z),w,bot:yc+b,top:yc+h,e:4.3})),{seg:pick(20,13,8,5),sub:1,c:cast,m:M});
  for(const x of[-.30,.30]){const y=bonnet(d,Math.abs(x))[1],at=z=>dz(d+z);
   g.loft([[-.28,.34,.022,.100],[-.18,.48,.015,.151],[.06,.49,.015,.160],[.23,.37,.027,.13]].map(([z,w,bot,top])=>({x,z:at(z),w,bot:y+bot,top:y+top,e:4.0})),{seg:pick(20,13,8,5),sub:1,c:cast,m:M});
   for(const b of[-.145,.145]){
    const z=d+b;g.loft([[-.075,.38,.125,.181],[-.04,.45,.120,.204],[.04,.45,.120,.204],[.075,.37,.128,.18]].map(([q,w,l,h])=>({x,z:dz(z+q),w,bot:y+l,top:y+h,e:3.3})),{seg:pick(16,10,7,5),sub:1,c:cast,m:M});
    if(hi)for(let i=0;i<5;i++){const a=x-.17+i*.085;rod([[a,y+.207,z-.056],[a,y+.220,z],[a,y+.207,z+.056]],.013,chrome,M,pick(9,6,4,3));}
   }
   // Sculpted carburetor / supercharger neck and original transverse ribs.
   g.loft([[-.098,.18,.184,.248],[-.064,.245,.180,.283],[.06,.245,.180,.286],[.098,.18,.185,.252]].map(([z,w,b,h])=>({x,z:at(z),w,bot:y+b,top:y+h,e:3.5})),{seg:pick(18,12,7,5),sub:1,c:cast,m:M});
   if(hi){for(let j=0;j<4;j++)rod([[x-.088,y+.273,d-.064+j*.043],[x+.088,y+.283,d-.064+j*.043]],.011,chrome,M,pick(10,7,4,3));for(const k of[-1,1])for(let j=0;j<3;j++){const e=d-.16+j*.145;rod([[x+k*.18,y+.16,e],[x+k*.25,y+.12,e+.035],[x+k*.23,y+.10,e+.075]],.020,cast,M,pick(10,7,4,3));}}
  }
 }
 // Original central single seat molded in black, with ribbed backrest,
 // steering in the center and no passenger cushion.
 box(0,.340,2.04,.95,.050,1.20,ink,mat);
 g.loft([[1.73,.36,.36,.48],[1.89,.53,.36,.522],[2.10,.53,.36,.555],[2.30,.42,.37,.62]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:4.3})),{seg:pick(22,14,9,5),sub:1,c:ink,m:mat});
 g.loft([[2.16,.48,.47,.77],[2.28,.48,.47,.85],[2.39,.41,.50,.82]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:4})),{seg:pick(20,12,8,5),sub:1,c:ink,m:mat});
 if(hi){for(let j=0;j<5;j++)box(0,.56,1.91+j*.068,.42,.013,.040,dark,mat);for(let j=0;j<3;j++)box(0,.62+j*.066,2.25+j*.024,.38,.024,.025,dark,mat);box(.34,.49,1.90,.12,.12,.36,ink,mat);}
 steering(t,0,1.67,.80);
 // One genuine side-hinged canopy: curved clear wrap window, die-cast
 // blue perimeter and rear cross rail. The hinge is along the right sill.
 // A small fixed rim supports the closed canopy; fill the actual cutout's
 // outer edge without adding any floating overlapping black panel.
 twin(()=>face(range(pick(32,20,12,6),u=>{const d=mix(M0-.04,M1+.04,u),w=.555+.012*Math.sin(Math.PI*u);return range(pick(6,4,3,2),v=>bonnet(d,mix(w,.65,v),.008));}),paint,PAINT,[1,1,0]));
 const h=.748,hingeX=.548,openStart=g.n;
 const top=(u,v,l=0)=>{const d=mix(M0+.14,M1-.17,u),q=mix(-1,1,v),curve=Math.sin(Math.PI*u**1.20)**.60,w=mix(.22,.432,smooth(u/.73))+.026*curve-.035*smooth((u-.91)/.09),y=mix(.758,.805,u)+(.271*curve)*Math.pow(Math.max(0,1-q*q),.44);return[q*w,y+l,dz(d)];};
 const outer=(u,s)=>{const d=mix(M0-.024,M1+.027,u),w=.553+.021*Math.sin(Math.PI*u)-.022*bump(u,.09)-.022*bump(u-1,.09),y=bonnet(d,w)[1]+.020;return[s*w,y,dz(d)];};
 face(range(pick(36,24,14,7),u=>range(pick(26,17,9,5),v=>top(u,v))),glass,glz,[0,1,0]);
 for(const s of[-1,1]){face(range(pick(32,20,12,6),u=>{const a=outer(u,s),b=top(u,s>0?1:0,.007);return[a,[mix(a[0],b[0],.4),mix(a[1],b[1],.4)+.008,mix(a[2],b[2],.4)],b];}),paint,PAINT,[s,1,0]);g.tube(range(pick(32,20,12,6),u=>top(u,s>0?1:0,.006)),.010,.010,{sides:hi?7:4,c:paint,m:PAINT});
 face(range(pick(32,20,12,6),u=>{const a=outer(u,s);return[a,[a[0],a[1]-.066,a[2]]];}),paint,PAINT,[s,0,0]);}
 for(const u of[0,1]){face(range(pick(26,18,10,5),v=>{const a=outer(u,1),b=outer(u,-1),q=mix(-1,1,v);return[[mix(b[0],a[0],v),mix(b[1],a[1],v),a[2]],top(u,v,.007)];}),paint,PAINT,[0,1,0]);g.tube(range(pick(26,16,10,5),v=>top(u,v,.006)),.010,.010,{sides:hi?7:4,c:paint,m:PAINT});}
 mark(ctx,openStart,9.5,[hingeX,h,2.03]);if(hi)rod([[hingeX,h,1.54],[hingeX,h,2.56]],.016,paint,PAINT,pick(10,7,5,4));
 // Molded four nose/rear grooves plus period red/orange cast tail inserts.
 twin(()=>{for(let j=0;j<2;j++)t.line(bonnet,[[.14,.54+j*.087],[.61,.58+j*.087]],.010,paint.map(c=>c*.48),mat,.007);t.line(side,[[1.28,.55],[1.58,.49],[2.40,.51],[2.68,.61]],.007,paint.map(c=>c*.52),mat,.008);
 face(range(pick(14,10,6,3),u=>[stern(mix(.60,.76,u),.43,.010),stern(mix(.645,.705,u),.61,.015)]),red,mat,[0,0,1]);});
 rings(t);
}});
export const pack={shapes:{...p.shapes,...m.shapes},wheels:{...p.wheels,...m.wheels},features:kit=>({...p.features(kit),...m.features(kit)}),openers:()=>({[PB]:()=>{},[MQ]:()=>{}})};
